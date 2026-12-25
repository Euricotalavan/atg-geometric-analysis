"use strict";
const assert=(p,s)=>{if(!p)throw Error(s);};
const z=[0,0],o=[1,0],phi=[0,1],K=(a)=>[a,0];
const plus=([a,b],[c,d])=>[a+c,b+d],neg=([a,b])=>[-a,-b];
const mul=([a,b],[c,d])=>[a*c+b*d,a*d+b*c+b*d];
const eq=([a,b],[c,d])=>a===c&&b===d;
const dot=(v,w)=>v.map((a,i)=>mul(a,w[i])).reduce(plus,z);
const rot=(v,j)=>v.map((_,i)=>v[(i+j)%3]);
const vs=[];
for(let j=0;j<3;j++)for(const s of [-1,1])for(const t of [-1,1])
  vs.push(rot([z,K(s),mul(K(t),phi)],j));
const tr=M=>M[0].map((_,i)=>M.map(r=>r[i]));
const mat=(A,B)=>A.map(r=>tr(B).map(c=>dot(r,c)));
const smul=(k,A)=>A.map(r=>r.map(x=>mul(k,x)));
const minus=(a,b)=>plus(a,neg(b));
const det2=(a,b,c,d)=>minus(mul(a,d),mul(b,c));
const adj=A=>A.map((_,i)=>A.map((_,j)=>{
  const rs=[0,1,2].filter(s=>s!==j),cs=[0,1,2].filter(s=>s!==i);
  const v=det2(A[rs[0]][cs[0]],A[rs[0]][cs[1]],A[rs[1]][cs[0]],A[rs[1]][cs[1]]);
  return (i+j)%2?neg(v):v;
}));
const det=A=>dot(A[0],adj(A).map(r=>r[0]));
const I=A=>[0,1,2].map(i=>[0,1,2].map(j=>i===j?K(A):z));
const matEq=(A,B)=>A.every((r,i)=>r.every((v,j)=>eq(v,B[i][j])));
const B=tr([[z,o,phi],[z,neg(o),phi],[o,phi,z]]);
assert(eq(det(B),[0,2]),"reference basis determinant");
const exact=[];
for(let i=0;i<12;i++)for(let j=0;j<12;j++)for(let k=0;k<12;k++){
  if(i===j||i===k||j===k)continue;
  const M=smul([-1,1],mat(tr([vs[i],vs[j],vs[k]]),adj(B))); // twice R
  if(!matEq(mat(tr(M),M),I(4))||!eq(det(M),K(8)))continue;
  if(vs.every(v=>{const w=M.map(r=>dot(r,v));
    return vs.some(u=>u.every((c,j)=>eq(mul(K(2),c),w[j])));
  }))exact.push(M);
}
const key=M=>M.flat(2).join(",");
const ix=new Map(exact.map((M,i)=>[key(M),i]));
assert(exact.length===60&&ix.size===60,"exact icosahedral group size");
const id=ix.get(key(I(2)));
const product=exact.map(M=>exact.map(N=>{
  const raw=mat(M,N).map(r=>r.map(([a,b])=>{
    assert(a%2===0&&b%2===0,"exact denominator");return [a/2,b/2];
  }));
  const j=ix.get(key(raw));assert(j!==undefined,"exact closure");return j;
}));
const inv=product.map(r=>r.indexOf(id));
assert(inv.every(x=>x>=0),"exact inverses");
const closure=(a,b)=>{
  const list=[id],seen=new Set(list);
  for(let i=0;i<list.length;i++)for(const j of [a,b]){
    const q=product[list[i]][j];if(!seen.has(q)){seen.add(q);list.push(q);}
  }
  return list.length;
};
const r1=[1,2,1,-2,-1,-2],ell=[1,2,1,2,1,2,-1,-1,-1,-1,-1,-1];
const word=(w,ab)=>w.reduce((p,l)=>product[p][l>0?ab[l-1]:inv[ab[-l-1]]],id);
const pow=(a,n)=>{let q=id;for(let i=0;i<n;i++)q=product[q][a];return q;};
const pass=[];
for(let a=0;a<60;a++)for(let b=0;b<60;b++){
  const ab=[a,b];
  if(word(r1,ab)!==id||closure(a,b)!==60)continue;
  const h=word(ell.slice(0,6),ab),l=word(ell,ab);
  assert(h===id,"central fibre in full projective image");
  assert((product[a][l]===id)===(pow(a,5)===id),"base filling equivalence");
  if(product[a][l]!==id)continue;
  assert(a!==id&&l!==id&&pow(l,5)===id,"order-five actual longitude");
  pass.push(ab);
}
assert(pass.length===120,"complete 120 projective tuples");
const reps=[];
const seen=new Set();
for(const [a,b] of pass){
  if(seen.has(a*60+b))continue;
  reps.push([a,b]);let n=0;
  for(let q=0;q<60;q++){
    const c=product[product[q][a]][inv[q]],d=product[product[q][b]][inv[q]];
    if(!seen.has(c*60+d)){seen.add(c*60+d);n++;}
  }
  assert(n===60,"conjugation orbit size");
}
assert(reps.length===2&&seen.size===120,"two exact projective orbits");
const r2=s=>{
  const n=1+5*s;
  const E=n<0?ell.slice().reverse().map(x=>-x):ell;
  return [1,...Array(Math.abs(n)).fill(E).flat()];
};
const zero=(n,m)=>Array.from({length:n},()=>Array(m).fill(z));
const addBlock=(D,row,col,E,sgn)=>{
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)D[row+i][col+j]=
     plus(D[row+i][col+j],sgn===1?E[i][j]:neg(E[i][j]));
};
const differential=(ab,s)=>{
  const D=zero(6,6);
  for(const [k,w] of [r1,r2(s)].entries()){
    let p=id;
    for(const l of w){
      const j=Math.abs(l)-1,a=ab[j];
      // For invariant coefficient u at the identity deck lift:
      // positive step gets R(prefix)^(-1); negative step -R(letter)R(prefix)^(-1).
      const q=l>0?inv[p]:product[a][inv[p]];
      addBlock(D,3*j,3*k,exact[q],Math.sign(l)); // twice the Reynolds based map
      p=product[p][l>0?a:inv[a]];
    }
    assert(p===id,"actual relation closes");
  }
  return D;
};
const boundary=ab=>{
  const D=zero(3,6);
  for(const [j,a] of ab.entries()){
    addBlock(D,0,3*j,exact[inv[a]],1);
    addBlock(D,0,3*j,I(2),-1);
  }
  return D;
};
const pencil=(A,B,s)=>A.map((r,i)=>r.map((x,j)=>plus(x,mul(K(s),minus(B[i][j],x)))));
const mod=(a,p)=>(a%p+p)%p;
const reduce=(M,p,h)=>M.map(r=>r.map(([a,b])=>mod(a+b*h,p)));
const erank=(input,p)=>{
  const A=input.map(r=>r.slice()),pivots=[];
  let j=0;
  for(let i=0;i<A[0].length;i++){
    let k=j;while(k<A.length&&!A[k][i])k++;
    if(k===A.length)continue;
    [A[k],A[j]]=[A[j],A[k]];
    let u=1;while(mod(u*A[j][i],p)!==1)u++;
    for(let k=j+1;k<A.length;k++){
      const v=mod(u*A[k][i],p);
      A[k]=A[k].map((x,l)=>mod(x-v*A[j][l],p));
    }
    pivots.push(i);j++;
  }
  return pivots;
};
const results=[];
const specs=[
  {ab:[6,7],rows:[0,1,3],cols:[0,1,3],constant:[-24,8]},
  {ab:[13,14],rows:[0,1,3],cols:[0,2,3],constant:[-8,16]}
];
assert(JSON.stringify(reps)===JSON.stringify(specs.map(x=>x.ab)),"projective representatives");
for(const ab of reps){
  const d1=boundary(ab),A=differential(ab,0),B=differential(ab,1);
  const LL=mat(d1,A),LT=mat(d1,B); // denominator four is harmless
  assert([LL,LT].every(M=>M.every(r=>r.every(c=>eq(c,z)))),"exact chain composition");
  for(const s of [-2,-1,2])assert(
     matEq(differential(ab,s),pencil(A,B,s)),"signed pencil cross-check");
  const spec=specs[results.length],{rows,cols,constant}=spec;
  const minor=M=>det(rows.map(i=>cols.map(j=>M[i][j])));
  const a0=minor(A),a1=minus(minor(B),a0);
  assert(cols.filter(j=>j>=3).length===1,"minor is affine in parameter");
  assert(eq(a0,constant)&&eq(a1,mul(K(6),constant)),"exact nonvanishing minor pencil");
  const moduli=[];
  for(const [p,h] of [[11,4],[11,8],[19,5],[19,15]]){
    assert(mod(h*h-h-1,p)===0,"number field reduction");
    const a=reduce(d1,p,h);
    assert(erank(a,p).length===3,"full incoming cycle codimension");
    const phase=[];
    for(let s=0;s<p;s++){
      const c=erank(reduce(pencil(A,B,s),p,h),p);
      assert(c.length<=3,"cycle map rank cap");
      assert(c.length===(mod(1+6*s,p)===0?2:3),"finite field rank phase");
      phase.push(c.length);
    }
    moduli.push([p,h,phase]);
  }
  results.push({ab,twiceRotations:ab.map(i=>exact[i]),minor:{rows,cols,constant:a0,slope:a1},moduli});
}
console.log(JSON.stringify({group:exact.length,tuples:pass.length,orbits:reps,results}));
