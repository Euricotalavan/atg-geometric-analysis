"use strict";

// Exact coefficients [a,b] stand for a+b*phi, phi^2=phi+1.
// The four entries of a stored quaternion are numerators over 2.
function check() {
  const Z=[0n,0n], O=[1n,0n], T=[2n,0n], P=[0n,1n];
  const A=([a,b],[c,d])=>[a+c,b+d];
  const N=([a,b])=>[-a,-b];
  const S=(u,v)=>A(u,N(v));
  const M=([a,b],[c,d])=>[a*c+b*d,a*d+b*c+b*d];
  const E=(u,v)=>u[0]===v[0]&&u[1]===v[1];
  const J=(u,sgn)=>sgn===1?u:N(u);
  const key=q=>q.flat().join(",");
  const project=q=>q.flat().find(x=>x!==0n)<0n?q.map(N):q;
  const insist=(b,msg)=>{if(!b)throw Error(msg);};
  const exactHalf=u=>{
    insist(u.every(a=>a%2n===0n),"not in the expected numerator lattice");
    return u.map(a=>a/2n);
  };
  const total=(...r)=>r.reduce(A,Z);
  function product(q,r) {
    const [w,x,y,z]=q,[W,X,Y,U]=r;
    return [
      total(M(w,W),N(M(x,X)),N(M(y,Y)),N(M(z,U))),
      total(M(w,X),M(x,W),M(y,U),N(M(z,Y))),
      total(M(w,Y),N(M(x,U)),M(y,W),M(z,X)),
      total(M(w,U),M(x,Y),N(M(y,X)),M(z,W))
    ].map(exactHalf);
  }
  function permutations(a) {
    if(a.length===0)return [[]];
    return a.flatMap(v=>permutations(a.filter(w=>w!==v)).map(p=>[v,...p]));
  }
  const even=p=>p.reduce((n,v,i)=>n+p.slice(i+1).filter(w=>w<v).length,0)%2===0;
  const quaternions=[];
  for(let i=0;i<4;i++)for(const s of [-1,1])
    quaternions.push(Array.from({length:4},(_,j)=>i===j?J(T,s):Z));
  for(let m=0;m<16;m++)
    quaternions.push(Array.from({length:4},(_,i)=>J(O,(m>>i)&1?1:-1)));
  for(const p of permutations([0,1,2,3]).filter(even))for(let m=0;m<8;m++){
    const u=[Z,J(O,m&1?1:-1),J(P,m&2?1:-1),J(S(P,O),m&4?1:-1)];
    quaternions.push(p.map(i=>u[i]));
  }
  const one=[T,Z,Z,Z], all=new Set(quaternions.map(key));
  insist(all.size===120,"120 distinct quaternions");
  for(const q of quaternions) {
    insist(key(product(q,[q[0],...q.slice(1).map(N)]))===key(one),"unit norm");
    for(const r of quaternions)insist(all.has(key(product(q,r))),"binary closure");
  }
  const projective=[...new Map(quaternions.map(q=>{const r=project(q);return [key(r),r];})).values()];
  const idx=new Map(projective.map((q,i)=>[key(q),i]));
  const id=idx.get(key(one));
  insist(projective.length===60,"60 projective classes");
  const table=projective.map(q=>projective.map(r=>idx.get(key(project(product(q,r))))));
  insist(table.every(row=>row.every(Number.isInteger)),"projective closure");
  const orders=projective.map((_,i)=>{
    let j=i,n=1;
    while(j!==id){j=table[j][i];n++;insist(n<=60,"finite order");}
    return n;
  });
  const histogram={};
  for(const o of orders)histogram[o]=(histogram[o]??0)+1;
  insist(JSON.stringify(histogram)===JSON.stringify({1:1,2:15,3:20,5:24}),"A5 order histogram");
  function generates(i,j) {
    const reached=[id], seen=new Set(reached);
    for(let t=0;t<reached.length;t++)for(const g of [i,j]) {
      const x=table[reached[t]][g];if(!seen.has(x)){seen.add(x);reached.push(x);}
    }
    return seen.size===60;
  }
  const K=[S(P,O),N(P)];
  function test(a,b,z) {
    for(const k of K)for(const x of [-1,1])for(const y of [-1,1]){
      const u=J(a,x),v=J(b,y),w=J(z,x*y),uv=M(u,v);
      if(E(total(w,O,uv),M(k,S(total(M(u,u),M(v,v),uv),O))))return true;
    }
    return false;
  }
  // In the (5,5,3) row, same conjugacy class means equal squared traces.
  // Both real embeddings of the possible positive products are positive
  // iff the algebraic product is phi+1 or 2-phi, not their negatives.
  const positiveSame=[A(P,O),S(T,P)];
  const counts={}, sameClass={same:0,samePositive:0,different:0};
  let generating=0,forbidden=0;
  for(let i=0;i<60;i++)for(let j=0;j<60;j++)if(generates(i,j)){
    const q=projective[i],r=projective[j],s=product(q,r);
    const ords=[orders[i],orders[j],orders[table[i][j]]];
    const profile=ords.join(",");
    const hit=test(q[0],r[0],s[0]);
    counts[profile]??=[0,0];
    counts[profile][0]++;
    if(hit){counts[profile][1]++;forbidden++;}
    generating++;
    if(profile==="5,5,3"){
      const same=E(M(q[0],q[0]),M(r[0],r[0]));
      const signPositive=positiveSame.some(u=>E(u,M(M(q[0],r[0]),s[0])));
      if(same){sameClass.same++;if(signPositive)sameClass.samePositive++;}
      else sameClass.different++;
      insist(hit===(same&&signPositive),"signed 5,5,3 criterion");
    }
  }
  const expected={
    "2,3,5":[120,0],"2,5,3":[120,0],"2,5,5":[120,0],
    "3,2,5":[120,0],"3,3,5":[120,0],"3,5,2":[120,120],
    "3,5,3":[120,120],"3,5,5":[240,0],"5,2,3":[120,0],
    "5,2,5":[120,0],"5,3,2":[120,120],"5,3,3":[120,120],
    "5,3,5":[240,0],"5,5,2":[120,0],"5,5,3":[240,120],
    "5,5,5":[120,0]
  };
  const sorted=x=>JSON.stringify(Object.entries(x).sort());
  insist(sorted(counts)===sorted(expected),"full ordered table");
  insist(generating===2280&&forbidden===600,"full generating and forbidden totals");
  return {binary:120,projective:60,histogram,generating,forbidden,sameClass,counts};
}
console.log(JSON.stringify(check(),null,2));
