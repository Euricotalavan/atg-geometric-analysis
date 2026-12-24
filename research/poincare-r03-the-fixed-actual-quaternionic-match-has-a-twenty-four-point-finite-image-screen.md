# The fixed actual quaternionic match has a twenty-four-point finite-image screen

Keep the [genuine one-quaternion matching presentation](poincare-r03-the-fixed-near-quaternionic-match-is-three-genuine-one-variable-words-with-a-free-sign-register.md) on the same actual original integral homology sphere: \(x=\mathbf i,\ y=\mathbf j\) on the actual fixed near \(H\), and the single remaining generator \(z\) is the true loop across the original near handle. The three equations are the **actual marked opposite disk words** \(b_i(\mathbf i,\mathbf j,z)=I\). For these data, every **finite-image** match lies in a fixed exact 192-element set of unit quaternions. By the actual even-sign register, one can test just **24** points, permitting central output values there and correcting their three signs by the genuine exponent matrix. This decides exactly the finite-image sector of the fixed-\(H\) matching criterion, and returns the actual normalized third-generator values.

If no candidate passes, any successful actual match would necessarily have **dense** image. This does not assert either existence or nonexistence of a dense match. The replay here certifies the universal candidate list and two algebraic controls; no particular original chart is inferred from those controls.

## 1. Exactly two embedded binary icosahedral groups contain the fixed quaternion group

Write \(Q_8=\{\pm1,\pm\mathbf i,\pm\mathbf j,\pm\mathbf k\}\) and \(\varphi=(1+\sqrt5)/2\). Let \(H_{24}\) consist of \(Q_8\) and the 16 half-unit quaternions \((\pm1,\pm1,\pm1,\pm1)/2\) in ordered real coordinates \(1,\mathbf i,\mathbf j,\mathbf k\). Let \(\Gamma_+\) be \(H_{24}\) together with the 96 even permutations of
\[
                    (0,\ \pm1,\ \pm\varphi,\ \pm(\varphi-1))/2,
\]
using independent signs on the three nonzero entries. Let \(\Gamma_-\) use the odd permutations instead. In each case the four absolute coordinates of an exceptional point are distinct, so the two exceptional lists do not overlap. All coordinates belong to \(\tfrac12\mathbb Z[\varphi]\).

The standalone multiplication replay below checks exactly that each \(\Gamma_\pm\) is a group of 120 unit quaternions. It also verifies that \(H_{24}\) is the union of the three \(Q_8\) cosets represented by \(1,h,h^2\), where \(h=(1+\mathbf i+\mathbf j+\mathbf k)/2\) cyclically conjugates \(\mathbf i,\mathbf j,\mathbf k\) and has \(h^3=-1\). Thus \(H_{24}\) is solvable. In the [classical finite subgroup classification of \(SU(2)\), e.g. Falbel, physical p. 2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/0706487FC6DD9D91B34E6E55D8C6C55B/S0008439500015009a.pdf/div-class-title-finite-groups-generated-by-involutions-on-lagrangian-planes-of-span-class-bold-c-span-class-sup-2-span-div.pdf#page=2), a group of order 120 is cyclic, binary dihedral or binary icosahedral. The displayed groups are not cyclic (they contain \(Q_8\)), nor binary dihedral: a cyclic subgroup of index two in such a group would meet \(H_{24}\) in a cyclic subgroup of order at least 12, but the actual coordinate list of \(H_{24}\) has no element of order greater than six. Thus \(\Gamma_\pm\) are binary icosahedral.

The normalizer of the **fixed actual** \(Q_8\) in \(SU(2)\) acts by the orientation-preserving signed permutations of the three imaginary coordinate axes, and fixes the real coordinate. Indeed conjugation must permute the three axis pairs of imaginary units, and every such rotation lifts to \(SU(2)\). An even permutation preserves \(\Gamma_+\); an odd one interchanges the two lists (signs on exceptional coordinates were already independent). Both possibilities occur, for example the latter by conjugation by \((\mathbf i+\mathbf j)/\sqrt2\). Every binary icosahedral copy containing this fixed \(Q_8\) is in that normalizer orbit: the usual classification gives conjugacy of binary icosahedral subgroups, since their projections are rotation groups of an icosahedron in \(SO(3)\) and they are their full binary lifts. Inside a fixed copy, the given \(Q_8\) is a Sylow two subgroup, and Sylow conjugacy corrects the first conjugating map to normalize \(Q_8\) itself. Hence there are exactly these two copies containing the normalized near group, with actual intersection \(H_{24}\).

## 2. The genuine finite match and its remaining alternative

The group of the actual original is perfect, so every image of it is perfect. A match in the fixed near normalization contains \(Q_8\) and is nontrivial. Among finite subgroups of \(SU(2)\), only the binary icosahedral group can be perfect and nontrivial: cyclic, binary dihedral, binary tetrahedral, and binary octahedral groups are solvable (for the last two, see their central extensions of \(A_4,S_4\)). Thus the image of a finite match is one of the two actual groups above. The actual third generator \(z\) cannot lie in their common \(H_{24}\), since then the full image of the actual three generators would lie in that solvable group. This gives exactly the 192 candidates in the two disjoint exceptional sets.

The even coordinate sign flips of the genuine one-variable matching test preserve each exceptional list and act freely on it (there is exactly one zero absolute coordinate). The first three nonzero coordinates positive is exactly one representative of each orbit; equivalently, for each of the 24 absolute permutation patterns, there is one representative. Thus there are exactly 24 chamber tests, 12 from each embedded binary icosahedral copy. If all three word outputs at a representative are central, the actual invertible mod-two exponent matrix determines the unique even flip making all three \(+I\), by the true conjugation and sign identities in the one-variable theorem. Conversely every genuine finite match arises this way. All those word products and sign flips stay in the corresponding finite group, so the computation is exact in \(\mathbb Q(\sqrt5)\) and every returned value gives a genuine finite image of the supplied presentation.

If there is no hit, any actual matching representation must be infinite and therefore dense. Indeed a proper infinite closed subgroup of \(SU(2)\) has positive-dimensional identity component of dimension one: the three-dimensional Lie algebra of \(SU(2)\) has no two-dimensional Lie subalgebra (the cross product of two independent pure axes is perpendicular), and dimension zero for a compact Lie group gives a finite group. The dimension-one connected component is a circle, normalized by the whole closed subgroup. Its circle normalizer is solvable, so cannot contain the nontrivial perfect image of the actual original. This exhausts the proper closed subgroup possibilities for a matching image, but does not produce a dense solution.

## 3. Standalone exact arithmetic replay

The input to \(\texttt{screen}\) is the three genuine marked disk words as arrays of signed labels \(1,2,3\) in the actual ordered free basis \((x,y,z)\). The program checks their unimodular exponent register. Each quaternion coordinate is stored as two integers \((m,n)\) denoting \((m+n\varphi)/2\); multiplication uses \(\varphi^2=\varphi+1\). The small coordinate carriers in the two certified finite groups make every arithmetic entry an exact integer; exponents and the determinant use BigInt. The positive fixture is strictly an **algebraic** word-list control constructed from the standard balanced binary-icosahedral relators, not a chart asserted to be realized by a genuine old disk system. The negative fixture is likewise a word test. No actual original chart is guessed by either fixture.

~~~js
const eq=(a,b)=>a.every((x,i)=>x===b[i]), neg=a=>a.map(x=>-x);
const U=[2,0,0,0,0,0,0,0], I=[0,0,2,0,0,0,0,0], J=[0,0,0,0,2,0,0,0];
const qkey=a=>a.join(',');
const qpairs=[
 [[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],
 [[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],
 [[0,2,1],[1,3,-1],[2,0,1],[3,1,1]],
 [[0,3,1],[1,2,1],[2,1,-1],[3,0,1]]
];
const chk=(v,msg)=>{if(!v)throw Error(msg)};
function mul(a,b) {
 return qpairs.flatMap(T=>{
  let m=0,n=0;
  for(const [i,j,s] of T){
   const x=a[2*i],y=a[2*i+1],u=b[2*j],v=b[2*j+1];
   m+=s*(x*u+y*v);n+=s*(x*v+y*u+y*v);
  }
  chk(m%2===0&&n%2===0,'outside half-integer register');
  return [m/2,n/2];
 });
}
const inv=a=>a.map((x,k)=>k<2?x:-x);
const Q8=Array.from({length:4},(_,k)=>Array.from({length:8},(_,i)=>i===2*k?2:0)).flatMap(a=>[a,neg(a)]);
const H24=Q8.concat(Array.from({length:16},(_,i)=>Array.from({length:4},(_,k)=>[(i>>k)&1?-1:1,0]).flat()));
function perms(a){return !a.length?[[]]:a.flatMap((v,k)=>perms(a.filter((_,i)=>i!==k)).map(t=>[v,...t]));}
const parity=a=>a.reduce((s,v,i)=>s+a.slice(i+1).filter(w=>w<v).length,0)%2;
const abs=[[0,0],[1,0],[0,1],[-1,1]];
const clouds=[[],[]];
for(const p of perms([0,1,2,3])) for(let s=0;s<8;s++){
 const a=p.flatMap(j=>j===0?[0,0]:abs[j].map(v=>((s>>(j-1))&1)?-v:v));
 clouds[parity(p)].push(a);
}
const Gamma=clouds.map(t=>H24.concat(t));
const zero=(a,k)=>a[2*k]===0&&a[2*k+1]===0;
// Exact sign on these coordinate carriers (0, +/-1, +/-phi, +/- (phi-1)).
const coordSign=(m,n)=>n===0?Math.sign(m):Math.sign(n);
const chamber=a=>[0,1,2,3].filter(k=>!zero(a,k)).slice(0,3).every(k=>coordSign(a[2*k],a[2*k+1])>0);
const candidates=clouds.flat().filter(chamber);
function evenFlip(a,mask){
 return a.map((u,i)=>mask&(1<<Math.floor(i/2))?-u:u);
}
const masks=Array.from({length:16},(_,i)=>i).filter(i=>i.toString(2).split('1').length%2===1);
function certify(){
 chk(new Set(H24.map(qkey)).size===24,'H24 size');
 for(let e=0;e<2;e++){
  const T=Gamma[e],ks=new Set(T.map(qkey));chk(ks.size===120,'group size');
  for(const a of T){
   chk(eq(mul(a,inv(a)),U)&&ks.has(qkey(inv(a))),'unit and inverse');
   for(const b of T)chk(ks.has(qkey(mul(a,b))),'closure');
  }
  chk(clouds[e].filter(chamber).length===12,'12 representatives');
 }
 const h=[1,0,1,0,1,0,1,0],h2=mul(h,h);
 const K=mul(I,J);
 chk(eq(mul(mul(h,I),inv(h)),J)&&eq(mul(mul(h,J),inv(h)),K)&&eq(mul(mul(h,K),inv(h)),I)&&eq(mul(h2,h),neg(U)),'tetrahedral generator');
 const tcosets=new Set([U,h,h2].flatMap(x=>Q8.map(q=>qkey(mul(x,q)))));
 chk(tcosets.size===24&&H24.every(q=>tcosets.has(qkey(q))),'solvable 24 cosets');
 chk(new Set(Gamma.flat().map(qkey)).size===216,'distinct icosahedral copies');
 chk(candidates.length===24&&new Set(candidates.flatMap(a=>masks.map(m=>qkey(evenFlip(a,m))))).size===192,'exact 24 chambers and 192 exceptional elements');
}
function value(word,z){
 const gens=[I,J,z]; let q=U;
 for(const u of word){
  chk(Number.isInteger(u)&&u!==0&&Math.abs(u)<=3,'signed letters must be +/-1,2,3');
  const a=gens[Math.abs(u)-1];q=mul(q,u>0?a:inv(a));
 }
 return q;
}
const central=a=>eq(a,U)||eq(a,neg(U));
function screen(words){
 chk(words.length===3&&words.every(Array.isArray),'three real marked words required');
 const E=words.map(w=>w.reduce((r,x)=>{
  chk(Number.isInteger(x)&&x!==0&&Math.abs(x)<=3,'invalid signed letter');
  r[Math.abs(x)-1]+=x>0?1n:-1n;return r;
 },[0n,0n,0n]));
 const [[a,b,c],[d,e,f],[g,h,i]]=E;
 const det=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
 chk(det===1n||det===-1n,'marked exponent matrix must be unimodular');
 const out=[];
 for(const q of candidates){
  const t=words.map(w=>value(w,q));if(!t.every(central))continue;
  // Generator order: Ad_i, Ad_j, negation. Coordinate masks are 12,10,15.
  const target=t.map(a=>eq(a,U)?0n:1n);let good=[];
  for(let m=0;m<8;m++){
   const bit=[m&1?1n:0n,m&2?1n:0n,m&4?1n:0n];
   if(E.every((row,k)=>((bit[0]*row[1]+bit[1]*row[0]+bit[2]*row[2])&1n)===target[k])){
    const mask=(m&1?12:0)^(m&2?10:0)^(m&4?15:0);
    good.push(evenFlip(q,mask));
   }
  }
  chk(good.length===1&&words.every(w=>eq(value(w,good[0]),U)),'actual central sign correction');
  out.push(good[0]);
 }
 chk(new Set(out.map(qkey)).size===out.length,'one solution per orbit');
 return out;
}
certify();
chk(screen([[1],[2],[3]]).length===0,'negative algebra-only fixture');
const conjugate=w=>w.slice().reverse().map(x=>-x);
function fixture(){
 let W=Gamma[0].find(q=>q[0]===1&&q[1]===0&&q[2]===1&&q[3]===-1&&q[6]===0&&q[7]===0);
 chk(!!W,'known 2I fixture z');
 const right=mul(I,W), C=neg(inv(right));
 chk(eq(mul(right,C),neg(U)),'ABC is -1');
 const pow=(q,n)=>Array.from({length:n}).reduce(x=>mul(x,q),U);
 chk(eq(pow(I,2),neg(U))&&eq(pow(W,3),neg(U))&&eq(pow(C,5),neg(U)),'balanced fixture powers');
 const goal=mul(inv(C),J), queue=[[U,[]]],seen=new Set([qkey(U)]);
 let u;
 for(let k=0;k<queue.length;k++){
  const [a,w]=queue[k];if(eq(a,goal)){u=w;break;}
  for(const s of [1,-1,3,-3]){
   const x=(Math.abs(s)===1?I:W),q=mul(a,s>0?x:inv(x));
   if(!seen.has(qkey(q))){seen.add(qkey(q));queue.push([q,w.concat(s)]);}
  }
 }
 chk(!!u,'fixture BFS');
 const A=[1],B=[3],Cw=[2,...conjugate(u)],D=conjugate([...A,...B,...Cw]);
 const words=[[...A,...A,...D],[...B,...B,...B,...D],[...Array.from({length:5},()=>Cw).flat(),...D]];
 chk(words.every(w=>eq(value(w,W),U)),'positive algebra-only fixture');
 const P=screen(words);chk(P.some(q=>eq(q,W)),'fixture recovered');
 return {u,W,counts:P.length};
}
console.log({tetrahedral:H24.length,copies:Gamma.map(t=>t.length),overlap:240-new Set(Gamma.flat().map(qkey)).size,candidates:clouds.flat().length,chamber:candidates.length,fixture:fixture()});
~~~
