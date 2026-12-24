# Thirty-eight actual charge-zero phase residues force infinite group by binary quotient multiplicity

Keep any of the 32 marked convention rows of the [actual charge-zero two-phase binary register](poincare-r03-the-actual-charge-zero-mixed-cap-has-an-exact-two-phase-binary-icosahedral-register.md), in its genuine two-cuff reference coordinates. The exact count of onto maps of the actual filled group to \(2I\) is periodic modulo \(15\) in each phase. In each marked row, of the \(15^2\) residues the counts of residues with \(0,120,240,360\) onto maps, respectively, are
\[
                           82,\quad105,\quad36,\quad2.
\]
Thus \(38\) residues in every actual marked row necessarily have infinite group; \(34\) already exhibit witnesses with different orders of the same true \(x\) and need no numerical automorphism bound. No assertion is made that any specified residue is forced by the old geometric \(29\)-contact diagram, that a \(120\) residue is finite, or that a zero residue has trivial group.

## 1. Count distinct maps, not choices of a marked spanning path

Use the actual pants/collar equations of the cited two-phase register. An assignment of matrices on \(x,y,t\) in the true old parent and on the rank-two true \(Q\) basis is one representation of the genuine pushout precisely when it obeys the ambient one old relation and those based equalities. Distinct satisfying assignments for a **fixed** phase give distinct homomorphisms, because the pushout homomorphism is uniquely determined on both actual pieces. Conversely every homomorphism gives one such tuple. This remains true if some labels are redundant generators. Since the actual \(P\to M\) group map is onto, surjectivity is tested exactly on \(x,y,t\), as before.

For each successful tuple the previous code produced the two first exponents and the orders of the two actual lower cuff values. Increment the count of **each** residue pair congruent to those exponents modulo those two orders, instead of just recording occupancy. Distinct lifts from one tuple are distinct phase pairs; a fixed phase is counted exactly once per tuple. Start with the verified common period dividing \(60\), then check actual equality of counts at \((a,b)\) and \((a\bmod15,b\bmod15)\) over the full \(60^2\) grid in each marked row. This checks the smaller period for **multiplicities**, not just for occupancy. The executable below retains the prior lower/upper/final geometrically based tests and explicitly produces eight \(15\times15\) marked multiplicity matrices, encoding the four counts by digits \(0,1,2,3\) in units of \(120\).

For example in the first named marked row (the same \((0,0,1,0,1)\) as before), \((a,b)=(1,2)\) has \(240\) onto maps but all have binary \(x\)-order \(10\); \((1,7)\) has \(360\) onto maps. Both phases therefore give infinite groups. The first illustrates the extra information beyond the order distinction alone.

## 2. Convert the multiplicity only where it actually rules out finiteness

The [actual finite group-only homology-sphere classification](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md) applies because all our genuine labelled regluings are integral homology spheres. A group with an onto map to \(2I\) is nontrivial. If it were finite, it would itself be isomorphic to \(2I\). Any two onto maps in that case differ by an automorphism of \(2I\), preserving the order of the true \(x\). This proves the order obstruction for the \(34\) true double-typed residues without needing to count the automorphisms.

In fact \(|\operatorname{Aut}(2I)|=120\). An automorphism induces one on the characteristic central quotient \(A_5\). The induced map of automorphism groups is injective: an automorphism acting trivially on that quotient differs from the identity on each element by a central sign, and those signs form a homomorphism \(2I\to\{\pm1\}\), trivial by perfectness. Here perfectness follows since the commutator image surjects onto \(A_5\) and a subgroup projecting isomorphically onto \(A_5\) cannot lie in \(SU(2)\), which has only one involution. The automorphism group of \(A_5\) acts faithfully on its five Sylow Klein-four subgroups: an automorphism fixing each of them intertwines every inner permutation action with itself, and the inner permutation action is faithful because \(A_5\) is simple and the action is nontrivial. This gives the upper bound \(120\). The \(60\) inners of \(SL_2(\mathbb F_5)\) acquire an additional coset by conjugation by an invertible matrix of nonsquare determinant. That conjugation cannot be inner: a supposed inner comparison would give a nonsquare-determinant matrix centralizing \(SL_2(\mathbb F_5)\), whereas commuting with both elementary transverse unipotent matrices forces a scalar, whose determinant is a square. This proves equality.

As a result a finite filled group with a witness must have exactly \(120\) onto maps, so both the \(240\) and \(360\) cases are infinite. Equivalently these numbers detect two or three distinct genuine quotient kernels, because for a fixed kernel the onto maps differ freely by the \(120\) automorphisms. The zero and \(120\) cases do not give corresponding recognition conclusions.

## 3. Exact standalone replay

The body below returns the marked matrices and row counts. The input row labels, actual cuff span computations, and oriented phase convention are exactly those of the preceding binary register. No contact diagrams or hypothetical old cap identifications are enumerated by the following finite-target calculation.

~~~js

const ck=(x,l)=>{if(!x)throw Error(l)};
const rev=c=>c===c.toLowerCase()?c.toUpperCase():c.toLowerCase();
const iw=w=>[...w].reverse().map(rev).join('');
const rw=w=>[...w].reduce((s,c)=>s.at(-1)===rev(c)?s.slice(0,-1):s+c,'');
const raw=[
 [['YxYXX','XYxYX','x'],['xxyX','yx','xx'],['y','xyX','X']],
 [['YXYxyx','YxyxYX','YX'],['X','YXy','xy'],['YXyxy','xyX','YXYX']]
];
const mod=x=>(x%5+5)%5;
const G=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)if(mod(a*d-b*c)===1)G.push([a,b,c,d]);
const id=new Map(G.map((g,i)=>[g.join(''),i])),one=id.get('1001'),minus=id.get('4004'),N=G.length;
ck(N===120,'SL2F5 order');
const mul=G.map(([a,b,c,d])=>G.map(([e,f,g,h])=>id.get([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)].join(''))));
const inv=mul.map(R=>R.indexOf(one)),m=(...v)=>v.reduce((a,b)=>mul[a][b],one),con=(a,b)=>m(a,b,inv[a]);
const powers=G.map((_,x)=>{const a=[one];for(let q=x;q!==one;q=m(q,x))a.push(q);return a});
const ord=x=>powers[x].length;
for(let x=0;x<N;x++)ck(inv[x]>=0&&m(x,inv[x])===one&&60%ord(x)===0,'matrix order');
const gen=(...a)=>{const H=new Set([one]),L=[one]; for(let j=0;j<L.length;j++)for(const g of a){const h=mul[L[j]][g];if(!H.has(h)){H.add(h);L.push(h);}}return H.size;};
const ev=(w,x,y)=>m(...Array.from(w,c=>({x,y,X:inv[x],Y:inv[y]})[c]));
const slots=x=>Array.from({length:x},(_,i)=>i), all=slots(N);
const P=[];
for(const x of all)for(const y of all){
 const h=m(y,y),U=m(x,y,x,inv[y]),H=m(h,x,inv[y]),C=inv[m(x,h,inv[x],inv[h])];
 const L=[x,con(h,inv[x]),C],B=[U,con(H,inv[U]),C];
 ck(m(...L)===one&&m(...B)===one,'P pants');
 for(const t of all)if(con(t,x)===U&&gen(x,y,t)===120){
  const S=[inv[t],m(h,inv[t],inv[H])];
  ck(con(S[0],B[0])===L[0]&&con(S[1],B[1])===L[1],'true P span');
  P.push({x,y,t,L,B,S});
 }
}
const tally=new Map;for(const p of P){const o=ord(p.x);tally.set(o,(tally.get(o)||0)+1);}
const R=[];
for(const rot of [0,1])for(const swap of [0,1])for(const c of [1,2])for(const dLip of [0,1])for(const sign of [1,-1]){
 const dd=3-c, q=dLip===0?[dd,0,c]:[0,dd,c];
 const A=q.map(i=>raw[rot][i][swap]),B=q.map(i=>raw[rot][i][1-swap]),V=q.map(i=>swap?iw(raw[rot][i][2]):raw[rot][i][2]);
 if(sign<0)for(let i=0;i<3;i++){A[i]=iw(A[i]);B[i]=iw(B[i]);}
 for(const end of [0,1]){
  const O=end?B:A;
  if(rw(O[2]+O[0]+O[1])!==''){
   ck(rw(O[2]+O[1]+O[0])==='','actual pre-slide order');
   O[1]=rw(iw(O[0])+O[1]+O[0]);
   V[1]=end?rw(V[1]+O[0]):rw(iw(O[0])+V[1]);
  }
  ck(rw(O[2]+O[0]+O[1])==='','actual post-slide order');
 }
 for(let i=0;i<3;i++)ck(rw(V[i]+B[i]+iw(V[i]))===A[i],'Q collar equality');
 const T=B.map(w=>rw(V[2]+w+iw(V[2]))),S=V.slice(0,2).map(v=>rw(v+iw(V[2])));
 const ix=new Map;
 for(const x of all)for(const y of all){
  const L=A.map(w=>ev(w,x,y)),key=N*L[0]+L[1];
  const z={B:T.map(w=>ev(w,x,y)),S:S.map(w=>ev(w,x,y)),x,y};
  ix.set(key,[...(ix.get(key)||[]),z]);
 }
 let lower=0,upper=0,finish=0;
 const occupied=new Set,W=[],orders=new Map,lambda=new Map,counts=new Map;
 for(const p of P){
  const bs=ix.get(N*p.L[0]+p.L[1])||[];
  lower+=bs.length;
  for(const q of bs){
   const ep=1-dLip, cPow=m(inv[q.S[ep]],p.S[ep]);
   if(!powers[p.L[2]].includes(cPow))continue;
   if(!p.B.every((a,i)=>con(cPow,a)===q.B[i]))continue;
   upper++;
   const dPow=m(q.S[dLip],cPow,inv[p.S[dLip]]);
   if(!powers[p.L[dLip]].includes(dPow))continue;
   ck(m(p.S[ep],inv[cPow])===q.S[ep]&&m(dPow,p.S[dLip],inv[cPow])===q.S[dLip],'actual phase equations');
   finish++;const ok=[ord(p.x),ord(p.y),ord(p.t),ord(p.L[2])].join();orders.set(ok,(orders.get(ok)||0)+1);
   const i=powers[p.L[2]].indexOf(cPow),j=powers[p.L[dLip]].indexOf(dPow);
   for(let a=i;a<60;a+=ord(p.L[2]))for(let b=j;b<60;b+=ord(p.L[dLip])){const k=a*60+b;occupied.add(k);counts.set(k,(counts.get(k)||0)+1);const h=lambda.get(k)||0;lambda.set(k,h|(ord(p.x)===6?1:2));}
   if(!W.length)W.push({x:G[p.x],y:G[p.y],t:G[p.t],r:G[q.x],s:G[q.y],exponents:[i,j],orders:[ord(p.L[2]),ord(p.L[dLip])],cutWord:[A,T,S]});
  }
 }
 R.push({rot,swap,c,dLip,sign,lower,upper,finish,occupied:occupied.size,W,orders:[...orders],counts:slots(60).map(a=>slots(60).map(b=>counts.get(a*60+b)||0)),mat:slots(60).map(a=>slots(60).map(b=>lambda.get(a*60+b)||0).join(""))});
}
const out=[],grids=[],index=new Map;
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ck(R.length===32&&P.length===25440,'old exact roster');
for(const r of R){
 ck(r.lower===37920&&r.upper===4800&&r.finish===4800&&r.occupied===2288,'retained provenance');
 const hist=[0,0,0,0],rows=[];
 let both=0;
 for(let a=0;a<60;a++){
  let row='';
  for(let b=0;b<60;b++){
   const N=r.counts[a][b],j=N/120;
   ck(N===r.counts[a%15][b%15]&&[0,1,2,3].includes(j),'period or multiplicity');
   const t=Number(r.mat[a][b]);
   ck((t===0)===(j===0) && (t!==3||j>=2),'automorphism-invariant order check');
   if(a<15&&b<15){hist[j]++;row+=j;if(t===3)both++;}
  }
  if(a<15) rows.push(row);
 }
 ck(same(hist,[82,105,36,2])&&both===34,'one marked 15 by 15 count');
 const k=rows.join('');if(!index.has(k)){index.set(k,grids.length);grids.push(rows);}
 out.push({row:[r.rot,r.swap,r.c,r.dLip,r.sign],grid:index.get(k),counts:hist,both});
}
ck(grids.length===8,'eight exact multiplicity grids');
const j=grids[out[0].grid];
ck(j[1][2]==='2'&&j[1][7]==='3','specified witness count at true first reference');
return {grids,out};

~~~
