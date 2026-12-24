# All four actual twenty-eight-contact cut survivors have two exact large projective quotients

Each of the four exact marked physical terminal records of the [\(28\)-contact geometry](poincare-r03-twenty-eight-actual-genus-three-contacts-cannot-support-a-strong-su2-cyclic-original.md), with the same \(56\) labelled darts, signed matrices and genuine original meridian words as the [real \(SU(2)\) witnesses](poincare-r03-four-actual-twenty-eight-contact-cut-survivors-have-exact-nonabelian-su2-witnesses.md), has genuine surjections onto \(PSL_2(\mathbb F_7)\) and \(PSL_2(\mathbb F_{17})\). In fact the maps have exact determinant-one lifts onto both full \(SL_2\) groups. In particular **all four originals have infinite fundamental group**, independently of their compact unitary witnesses. This tests just the four supplied physical records. It does not exclude other \(28\)-contact finite-original branches unless the true topological hypotheses used to reach these four records are verified separately.

## 1. The two exact binary evaluations of each real original presentation

Keep the actual data in the order of the previous raw terminal row. The standalone below includes its same physical marking checker: it reconstructs the other words and true signed matrix from the original cyclic order and true labelled opposite scar matching, and also checks the Euler rotation and actual two-contact complement gates. Thus \(x,y,z\) in this calculation are the actual free basis dual to the named original bank, not generators after a substituted presentation, and its three \(w\)-words are the genuine original attaching relators.

For each record and each field use the three written determinant-one matrices in \((x,y,z)\) order, with each matrix in row-major order. The raw product for a relator is a scalar \((-1)^{e_i}I\). If one negates the generator matrices according to a sign vector \(s\in\mathbb F_2^3\), the resulting relator exponents are \(e+Ms\), where \(M\) is the exact actual signed exponent-sum matrix, reduced modulo two. The code checks \(M\) from the literal words, finds the unique \(s\) by trying eight choices, and independently multiplies all these adjusted relators to check **equality to \(I\)** in the determinant-one group. The exact bits are:

| Record | Raw \(e\) at \(7\) | Negate at \(7\) | Raw \(e\) at \(17\) | Negate at \(17\) |
|---:|:---:|:---|:---:|:---|
| 1 | \((1,1,1)\) | \(x\) | \((0,0,0)\) | none |
| 2 | \((1,1,1)\) | \(x\) | \((0,0,1)\) | \(z\) |
| 3 | \((0,0,1)\) | \(z\) | \((0,1,1)\) | \(y\) |
| 4 | \((0,0,0)\) | none | \((0,1,0)\) | \(y,z\) |

The subgroup closure in exact residues has \(336\) elements at \(7\) and \(4896\) at \(17\) on every row. These are the full determinant-one orders \(p(p^2-1)\): the first column is any nonzero vector and for it the determinant-one second-column equation has \(p\) solutions. The closure is a subgroup since positive powers of an element of the finite matrix group already contain its inverse. Modding out by the central signs therefore gives exactly \(168\) and \(2448\) elements, namely the full two projective target groups. All arithmetic is small exact integer residue arithmetic. No assertion about possible images at any other prime is needed.

## 2. Why either target rules out a finite original group

Use the [actual degree-four periodic subgroup obstruction](poincare-r03-a-large-characteristic-projective-simple-quotient-forces-the-actual-original-group-infinite.md), whose short argument in this setting is as follows. If an original group \(G\) were finite, its actual universal cover would be a closed simply connected orientable \(3\)-manifold, so by Poincaré duality it is an integral **homology** sphere; no standard-sphere recognition is required. Its deck action is free and orientation-preserving. For any subgroup \(H\le G\), the mod-\(p\) Borel fibration of this actual cover has fibre cohomology only in degrees 0 and 3 and total space homotopy equivalent to the genuine \(3\)-dimensional quotient. Thus \(H^4(BH;\mathbb F_p)\) is spanned by the orientation transgression and has dimension at most one. It excludes \(C_p^2\), whose degree-four cohomology has dimension five. For the odd primes at hand the Sylow \(p\)-subgroup \(P\) is therefore cyclic (the elementary cyclic-Sylow argument is in the cited result).

For nontrivial cyclic \(P\), that natural orientation transgression is a nonzero class in \(H^4(BP;\mathbb F_p)\), invariant under the actual normalizer \(N_G(P)\). A normalizer scalar \(u\) on \(P/pP\) acts on this class by \(u^2\), since the integral degree-four cyclic generator is the square of the degree-two character class. Only \(\pm1\) can act on \(P/pP\). If \(G\) surjects to the actual \(PSL_2(\mathbb F_p)\) target, \(P\) surjects onto its cyclic unipotent Sylow \(U\) and identifies \(P/pP\) with \(U\). Every target normalizer action on \(U\) lifts to \(N_G(P)\): adjust a lift by an element of the full preimage of \(U\) to return its conjugate Sylow to \(P\), using Sylow conjugacy there. That adjustment acts trivially on \(U\) because \(U\) is abelian. But the diagonal classes in \(PSL_2(\mathbb F_p)\) act on \(U\) by all square scalars, a group of order \((p-1)/2\), equal to \(3\) or \(8\) here. This contradicts the allowed two scalars and proves infiniteness for each of the four exact original groups.

~~~js
function physical(R){
 const A="xyzXYZ", mate=[],rot=[],color=[],sign=[],which=[],slot=[],deg=Array(3).fill(0),lens=R.w.map(w=>w.length);let base=0;
 const N=Array(9).fill(0),M=Array(9).fill(0);
 for(let r=0;r<3;r++){
  const w=R.w[r];for(let i=0;i<w.length;i++){
   const k=base+i,j=A.indexOf(w[i])%3,s=A.indexOf(w[i])<3?1:-1;
   const a=2*k,b=2*(base+(i+w.length-1)%w.length)+1;
   mate[a]=b;mate[b]=a;color[a]=color[b]=r;sign[a]=s;sign[b]=s;which[a]=which[b]=j;slot[a]=slot[b]=k;
   N[3*r+j]++;M[3*r+j]+=s;deg[j]++;
  }
  base+=w.length;
 }
 if(N.join()!=="3,2,4,3,5,2,3,3,3"||M.join()!==R.M.join())throw Error("wrong signed chart");
 const V=R.J.flat();if(V.length!==28||new Set(V).size!==28)throw Error("chart size");
 for(let j=0;j<3;j++)for(const d of R.J[j])if(which[d]!==j||(d%2? -1:1)!==sign[d])throw Error("wrong matched positive spot");
 const BW=R.J.map(a=>a.map(d=>A[color[d]+(d%2?3:0)]).join(""));
 if(BW.join()!==R.bw.join())throw Error("wrong true opposite word");
 const inv=j=>(j+3)%6;
 const profile=w=>{const a=[...w].map(x=>A.indexOf(x));const e=a.map((x,i)=>[x,inv(a[(i+1)%a.length])]);if(e.some(([u,v])=>u===v))throw Error("same-spot arc");
  return Array.from({length:32},(_,m)=>e.reduce((s,[u,v])=>s+((m>>u^m>>v)&1),0));};
 for(const [bank,d] of [[R.w,deg],[R.bw,lens]]){
  const P=bank.map(profile);
  for(let m=1;m<32;m++){
   if(P.some(p=>p[m]<2))throw Error("individual cut");
   const need=Math.max(...d.map((d,j)=>((m>>j^m>>(j+3))&1)?d:0));
   if(P.reduce((s,p)=>s+p[m],0)<need)throw Error("combined cut");
  }
 }
 function faces(P,D){
  const next=[];
  for(const a of P)for(let i=0;i<a.length;i++){
   const d=a[i],e=a[(i+1)%a.length];next[d]=e;next[mate[e]]=mate[d];
  }
  const F=[];let f=0;for(const d of D)if(F[d]===undefined){let e=d;do{F[e]=f;e=next[e^1];if(e===undefined)throw Error("broken face");}while(e!==d);f++;}
  return [f,F];
 }
 const darts=Array.from({length:56},(_,i)=>i);
 if(faces(R.J,darts)[0]!==24)throw Error("needs spherical Euler");
 for(let r=0;r<3;r++){
  const P=R.J.map(a=>a.filter(d=>color[d]===r)),[f,F]=faces(P,darts.filter(d=>color[d]===r));
  if(f!==lens[r]-4)throw Error("single actual planar cut");
  for(let omit=0;omit<3;omit++)if(N[3*r+omit]===2){
   if(M[3*r+omit]!==0)throw Error("coherent pair");
   const G=Array.from({length:f},(_,i)=>i);
   for(let j=0;j<3;j++)if(j!==omit)for(let k=0;k<P[j].length;k++){
    const a=G[F[P[j][k]^1]],b=G[F[mate[P[j][(k+1)%P[j].length]]^1]];
    for(let x=0;x<f;x++)if(G[x]===b)G[x]=a;
   }
   if(new Set(G).size!==1)throw Error("disconnected interface");
  }
 }
 return true;
}

const P=[{"w":["XYzyZxZxZ","XYzyXyZyxY","XyxYZyzXz"],"bw":["XyzYZxZxY","XyzyxyZYzY","xyZXzXzXY"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,34,42,25,55,10,51,14,37],[1,32,40,28,6,24,43,35,48,19],[4,22,45,15,50,11,54,7,29]]},{"w":["XZxZxZyzY","XYxyZyXyzY","XzXzyZYxy"],"bw":["XYxZxZYzy","xyzyXYzYZy","XZyxYXzXz"],"M":[1,0,-2,-1,1,0,-1,1,1],"J":[[17,37,4,41,8,55,29,52,22],[12,28,54,24,15,35,46,19,49,32],[1,47,34,14,25,9,40,5,44]]},{"w":["XyxZZZxYz","XZyxzXyyyy","XYzYzXzxY"],"bw":["XYxyZYzxZ","xyZZXZyyyy","XyxzzYzXX"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,27,4,24,55,37,52,12,47],[2,22,39,43,13,53,36,34,32,30],[5,26,16,46,42,19,50,9,7]]},{"w":["XzYxZZZxy","XyyyyXzxyZ","XYxzXzYzY"],"bw":["XZxzYZyxY","XZZyxyyyyZ","xyXXXzYzz"],"M":[1,0,-2,-1,5,0,-1,-3,3],"J":[[17,45,6,42,37,55,32,14,27],[3,49,53,34,16,26,24,22,20,39],[2,30,11,9,7,44,35,52,48]]}], certificateData=[{"p":7,"g":[[[0,1,6,3],[0,1,6,1],[3,2,0,5]],[[0,1,6,3],[0,1,6,1],[3,0,5,5]],[[0,1,6,3],[0,2,3,1],[0,2,3,2]],[[0,1,6,3],[0,2,3,1],[1,4,6,4]]]},{"p":17,"g":[[[0,1,16,5],[1,12,4,15],[1,3,16,15]],[[0,1,16,5],[1,12,4,15],[7,8,1,11]],[[0,1,16,8],[0,4,4,4],[7,16,14,3]],[[0,1,16,8],[0,4,4,4],[5,10,6,2]]]}];
const alphabet="xyz", id=[1,0,0,1];
function verify(r,index,p,g){
 const mod=x=>((x%p)+p)%p;
 const neg=A=>A.map(x=>mod(-x));
 const mul=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]].map(mod);
 const inv=A=>[A[3],mod(-A[1]),mod(-A[2]),A[0]];
 const eq=(A,B)=>A.every((x,j)=>x===B[j]);
 const det=A=>mod(A[0]*A[3]-A[1]*A[2]);
 function word(w,S){return [...w].reduce((A,c)=>{
  const l=c.toLowerCase(), M=S[alphabet.indexOf(l)];
  return mul(A,c===l?M:inv(M));
 },id);}
 if(g.some(A=>det(A)!==1))throw Error("determinant");
 const sums=r.w.flatMap(w=>[...alphabet].map(c=>[...w].filter(x=>x===c).length-[...w].filter(x=>x===c.toUpperCase()).length));
 if(JSON.stringify(sums)!==JSON.stringify(r.M))throw Error("mismarked homology table");
 const signs=r.w.map(w=>{const A=word(w,g);if(eq(A,id))return 0;if(eq(A,neg(id)))return 1;throw Error("missing exact projective relator");});
 const G=[];
 for(let b=0;b<8;b++)if(signs.every((s,i)=>((s+r.M.slice(3*i,3*i+3).reduce((a,m,j)=>a+m*((b>>j)&1),0))&1)===0))G.push({b,h:g.map((A,j)=>b>>j&1?neg(A):A)});
 if(G.length!==1||r.w.some(w=>!eq(word(w,G[0].h),id)))throw Error("literal signed lift");
 const k=A=>A.join(",");
 const seen=new Set([k(id)]), next=[id];
 for(let n=0;n<next.length;n++)for(const A of G[0].h){
   const B=mul(next[n],A), t=k(B);
   if(!seen.has(t)){seen.add(t);next.push(B);}
 }
 if(next.length!==p*(p*p-1))throw Error("literal SL order");
 return {row:index+1,relatorCenterBits:signs,negate:G[0].b,SL:next.length,PSL:next.length/2};
}
for(const R of P) if(!physical(R))throw Error('physical record');
const ans=certificateData.map(({p,g})=>({p,rows:P.map((r,i)=>verify(r,i,p,g[i]))}));
console.log(ans);

~~~
