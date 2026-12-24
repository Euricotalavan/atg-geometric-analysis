# An actual three-pass binary icosahedral trace forces trivial or equal order-five return words

Keep the genuine [three-pass zero-sphere ribbon trace](poincare-r03-an-actual-three-pass-zero-sphere-forces-a-ribbon-group-injection-and-a-strict-floer-rank-drop.md) and its actual capped manifold \(F\). Assume the original group is finite and \(\pi_1(F)\ne1\), so the two boundary groups and trace group are abstractly \(2I\), with both actual inclusions isomorphisms. Orient and start the genuine inverse attaching word at the three sphere passages so it is
\[
                      t a t^{-1} b t c .
\]
Here \(t\) is the one actual sphere-handle letter and \(a,b,c\) are the real sector words in the capped \(F\), with \(a,b\) the same-side return words. Then **either \(a=1\), \(b=1\), or \(c^{-1}ac=b\) has order five**, all statements in the actual marked group of \(F\). If one supplies a nontrivial capped group and neither of these three alternatives holds, the original group is infinite. No converse realization and no claim that a nullhomotopic return bounds an embedded disk are asserted.

## 1. Read the actual universal relative handle chain

Choose the direction of \(t\) and the orientation and cyclic start of the actual attaching circle so its signs are \(+,-,+\), possible because there are just three passes and their algebraic total is a unit. One may keep the real sector word without free reduction, even when some coefficient is trivial. Set \(z=tc\). Then the same attaching relation reads \(z A z^{-1} B z\), with \(A=c^{-1}ac\) and \(B=b\). This change of generator just chooses the access through the connecting sector; one could equivalently differentiate the original \(t\) word and use the same two group elements. In the actual trace group put
\[
                 U=zAz^{-1},\qquad V=UB=z^{-1}.
\]

Lift the genuine relative 1- and 2-handles of \((W,F)\) to the universal cover of \(W\). The preimage of \(F\) is its connected universal cover because its actual group inclusion is an isomorphism. In particular both covers are connected and \(H_1(\widetilde W)=0\), so the homology sequence gives \(H_1(\widetilde W,\widetilde F)=0\). Give both relative handles based lifts, and use the left deck action, writing the coefficients on the left in the cellular basis. Each positive occurrence of \(z\) contributes the prefix before the step, and a negative one subtracts the prefix after that step, as is seen by lifting its actual traversal of the 1-handle. Thus the genuine relative differential in the two rank-one group-ring groups is right multiplication by
\[
                           1-U+V.
\]
The three summands are the first positive prefix, the endpoint of the middle negative crossing, and the last positive prefix, respectively. Rechoosing cells by a deck translation or changing orientation multiplies by a signed group unit and cannot change invertibility. The same result follows in the original \(t\)-basis because the extra paths in \(c\) lie in \(F\).

The differential is onto since the above relative \(H_1\) vanishes and there are no relative 0-handles. As an integral map it is square of size 120 and therefore bijective. Consequently the differential element is a group-ring unit: there is a left inverse by surjectivity and it is also a right inverse by injectivity.

## 2. The exact signed unit test in \(2I\)

Use \(G=\mathrm{SL}_2(\mathbb F_5)\) for the full binary group, not its order-60 central quotient. For \(H=\langle U,V\rangle\), right multiplication by \(1-U+V\) has identical integer blocks on the left cosets of \(H\). Its full determinant is a unit exactly when the determinant of its \(H\)-block is \(\pm1\). This block has row at \(g\in H\) equal to \(+1\) at \(g\), \(-1\) at \(gU\), and \(+1\) at \(gV\), adding coincident entries.

The exact unit pairs are \(U=1\); \(V=U\); and \(U\) of order five with \(V=U^2\). For the positive checks the first two elements are respectively \(V\) and \(1\), and the order-five inverse is \(U+U^2-U^4\), as direct multiplication using \(U^5=1\) verifies. For completeness the replay rejects every other signed pair by one of the five prime determinants. It visits one \(U\) per conjugacy class, then one \(V\) per centralizer orbit, weighting by the product of the two orbit sizes. This recovers all 14,400 ordered pairs from 296 orbits. The first failing primes \(2,3,5,7,11\) remove respectively 10,400, 1,585, 1,120, 792, and 240 ordered pairs; the three disjoint listed types (excluding repeats) have sizes 120, 119 and 24. The modulus tests ask only for determinant \(+1\) or \(-1\), not for a chosen sign of the attaching map.

In each unit case \(U\) commutes with \(V\). Since \(z=V^{-1}\), it follows that \(A=U\). If \(U=1\) then \(a=1\); if \(V=U\) then \(b=1\). In the order-five case \(B=U^{-1}V=U\), giving exactly \(c^{-1}ac=b\) of order five in the simultaneous actual capped marking.

~~~js
const md=(x,p)=>((x%p)+p)%p;
const mul=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h].map(x=>md(x,5));
const inv=([a,b,c,d])=>[d,md(-b,5),md(-c,5),a], key=a=>a.join("");
const G=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)
 if(md(a*d-b*c,5)===1)G.push([a,b,c,d]);
const idx=new Map(G.map((a,i)=>[key(a),i])), at=a=>idx.get(key(a)), I=at([1,0,0,1]);
const M=G.map(a=>G.map(b=>at(mul(a,b)))), V=G.map(a=>at(inv(a)));
const conj=(g,h)=>M[M[g][h]][V[g]];
function power(x,n){let a=I;while(n--)a=M[a][x];return a;}
function subgroup(u,v){
 const q=[I], seen=new Set(q);
 for(let i=0;i<q.length;i++)for(const x of [u,v]){
   const r=M[q[i]][x];if(!seen.has(r)){seen.add(r);q.push(r);}
 }
 return q;
}
function reg(u,v){
 const H=subgroup(u,v), ix=new Map(H.map((a,i)=>[a,i])), n=H.length;
 const A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++){
   const a=H[i];A[i][i]++;A[i][ix.get(M[a][u])]--;A[i][ix.get(M[a][v])]++;
 }
 return A;
}
function detMod(A,p){
 const Q=A.map(r=>r.map(x=>md(x,p))), n=Q.length;
 const inv=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>j).find(j=>i*j%p===1));
 let dt=1;
 for(let j=0;j<n;j++){
   let q=j;while(q<n&&!Q[q][j])q++;if(q===n)return 0;
   if(q!==j){[Q[q],Q[j]]=[Q[j],Q[q]];dt=p-dt;}
   const a=Q[j][j];dt=md(dt*a,p);
   for(let i=j+1;i<n;i++)if(Q[i][j]){
     const t=md(Q[i][j]*inv[a],p);
     for(let k=j+1;k<n;k++)Q[i][k]=md(Q[i][k]-t*Q[j][k],p);
     Q[i][j]=0;
   }
 }
 return dt;
}
const all=G.map((_,i)=>i), first=new Set(), bad={}, good=[0,0,0];
const visited=[0,0];let exactOrbits=0;
for(const u of all)if(!first.has(u)){
 const U=new Set(all.map(g=>conj(g,u)));U.forEach(g=>first.add(g));
 const C=all.filter(g=>conj(g,u)===u), second=new Set();
 for(const v of all)if(!second.has(v)){
   const B=new Set(C.map(g=>conj(g,v)));B.forEach(g=>second.add(g));
   const weight=U.size*B.size,A=reg(u,v);
   visited[0]++;visited[1]+=weight;
   const kind=u===I?0:v===u?1:power(u,5)===I&&v===power(u,2)?2:-1;
   const p=[2,3,5,7,11].find(p=>{const d=detMod(A,p);return d!==1&&d!==p-1;});
   if((kind>=0)===(p!==undefined))throw Error("unexpected determinant class");
   if(p===undefined){good[kind]+=weight;exactOrbits++;}
   else bad[p]=(bad[p]||0)+weight;
 }
}
const out={visited,exactOrbits,good,bad};
const expected={visited:[296,14400],exactOrbits:19,good:[120,119,24],
 bad:{2:10400,3:1585,5:1120,7:792,11:240}};
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error(JSON.stringify(out));
console.log(out);
~~~