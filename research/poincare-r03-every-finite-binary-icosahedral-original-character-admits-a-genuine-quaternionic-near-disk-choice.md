# Every finite binary icosahedral original character admits a genuine quaternionic near-disk choice

Let \(M=A\cup_S B\) be an actual genus-three Heegaard splitting of an oriented integral homology sphere. If a genuine original \(SU(2)\) representation has nontrivial finite image, then there is an actual old nonseparating disk \(a\subset A\) for which the restriction to the actual \(H=A\setminus\!\setminus a\) is quaternionic. Relative to any initial true complete system of the known handlebody \(A\), this disk can be obtained using a sequence of at most **21 elementary Nielsen basis moves**, each realized in that same actual \(A\), then taking the actual disk dual to the third generator in the resulting system.

Thus for an actual strong genus-three splitting the collection of [genuine fixed-\(H\) matching tests](poincare-r03-all-chosen-product-curves-at-one-actual-old-disk-have-the-same-quaternionic-original-matching-test.md), with the old disk permitted to vary over those physical choices, detects the **whole finite-image sector** of the original. For the resulting \(a\) every chosen-product curve, whatever its supplied Alexander coefficient, gives the same quaternionic predicate. This does not say that any prescribed \(a\) succeeds, that any finite character of the original exists, or that a dense original character can be put in this form.

## 1. A complete finite Nielsen graph, not a sample of triples

Use the certified binary icosahedral quaternion group \(\Gamma=\Gamma_+\) of the [actual finite matching screen](poincare-r03-the-fixed-actual-quaternionic-match-has-a-twenty-four-point-finite-image-screen.md), and \(Q_8=\langle\mathbf i,\mathbf j\rangle\subset\Gamma\). In the exact coordinates used there, use the fixed seed
\[
          (\mathbf i,\mathbf j,z_0),\qquad
          z_0=\big(1+(1-\varphi)\mathbf i+\varphi\mathbf j\big)/2 .
\]
The raw check uses the quotient \(\Gamma/\{\pm I\}\cong A_5\), formed by the actual opposite-coordinate identifications, and starts from the trivial subgroup of that finite quotient. For every computed subgroup and every further element it re-closes the subgroup with that element adjoined. This yields **all** subgroups, since any subgroup has a generating sequence and each step is included. The exact quotient has 59 subgroups, with 10 maximal proper subgroups of size 6, six of size 10 and five of size 12. Marking every ordered triple lying in one of those maximal proper subgroups leaves exactly \(200160\) generating triples of the projective quotient.

Every one of their eight binary lifts generates \(\Gamma\): a subgroup projecting onto \(A_5\) would otherwise project isomorphically and contain a nontrivial involution above an involution of \(A_5\). The only nontrivial involution of \(SU(2)\) is \(-I\), whose projection is trivial. Thus there are exactly \(1601280\) ordered generating triples of \(\Gamma\). This count is independent of the ensuing connected-graph traversal, and the seed is checked to be one of them.

Use the reversible moves
\[
 (12),\quad(23),\quad
 x_1\longmapsto x_1^{-1},\quad
 x_1\longmapsto x_1x_2,\quad x_1\longmapsto x_1x_2^{-1}.
\]
The traversal is breadth-first on the exact multiplication table of \(\Gamma\), with the other entries of a triple unchanged for the last three moves. Every traversed vertex is a generating triple since each move is reversible and preserves the generated group. It reaches exactly \(1601280\) triples from the normalized seed, and the greatest shortest distance from the seed in this particular move graph is 21. Comparing with the independently counted total proves that **every** generating triple reaches the normalized quaternionic one in at most 21 such moves.

## 2. Realize the basis changes inside the genuine old bank

The old \(A\) is a genuine genus-three handlebody and its inclusion surjects onto the original group (the actual opposite complete system attaches as three real 2-handles and a capping ball). Every nontrivial finite image of the original perfect group is binary icosahedral by the [finite-sector argument](poincare-r03-the-fixed-actual-quaternionic-match-has-a-twenty-four-point-finite-image-screen.md#2-the-genuine-finite-match-and-its-remaining-alternative). Conjugate the supplied finite image to the above \(\Gamma\). An actual handlebody structure on \(A\) therefore gives a genuine old free basis whose images are one of the generating triples just counted.

The elementary moves are actual moves of a standard handlebody basis. Permutations exchange the chosen 1-handles, inversion reverses the selected handle direction, and the right multiplication is the real handle slide of a foot along the indicated second core, with its two choices of direction. Equivalently, [McCullough–Wanderley, *Free actions on handlebodies*, physical p. 7](https://math.ou.edu/~dmccullough/research/pdffiles/freeactions.pdf#page=7) records the orientation-preserving diffeomorphism realization of every elementary Nielsen move on the standard basis of a genuine handlebody and, in particular, the resulting actual handlebody structure for the changed free basis. Apply these maps to the actual old complete system **inside the same \(A\)**; the old \(B\) and the original level gluing are not replaced. A common based conjugation if using a different access is harmless. The inverse breadth-first sequence gives a true free basis whose images are \((\mathbf i,\mathbf j,z_0)\) up to the common ambient rotation. Choose the actual disk dual to its third 1-handle. Its cut has the real first two generators as its free group, so its restriction is the asserted quaternionic near character. The length bound is in these elementary basis moves, not a bound on geometric curve contacts.

In the strong setting this is exactly the restriction whose original matching is detected by the true odd-zero criterion. Running the finite screen at a single chosen \(a\) still tests only its own near group; the conclusion here uses the freedom to select the actual old disk from a bounded family of real moves. Dense original representations are not modeled by this finite graph.

## 3. Raw replay

Run the following with no input. The first portion is the exact two-copy integer quaternion arithmetic and candidate check from the preceding finite screen; the second independently counts all projective generating triples and traverses the binary Nielsen graph. The positive opposite-word fixture in the first portion is algebraic only. Neither fixture purports to describe a physical original Heegaard manifold. The absolute distances are counted from the actual quaternionic seed displayed in §1.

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
const N=120, Q=Gamma[0], ids=new Map(Q.map((v,i)=>[qkey(v),i]));
const M=Array.from({length:N},(_,i)=>Uint8Array.from(Q,v=>ids.get(qkey(mul(Q[i],v)))));
const IV=Uint8Array.from(Q,v=>ids.get(qkey(inv(v))));
const pairId=new Map(), reps=[];
for(let i=0;i<N;i++){
 const q=Math.min(i,ids.get(qkey(neg(Q[i]))));
 if(!pairId.has(q)){pairId.set(q,reps.length);reps.push(q);}
}
chk(reps.length===60,'A5 quotient size');
const pr=i=>pairId.get(Math.min(i,ids.get(qkey(neg(Q[i])))));
const PM=reps.map(i=>Uint8Array.from(reps,j=>pr(M[i][j])));
const e=pr(ids.get(qkey(U))), bbit=Array.from({length:60},(_,i)=>1n<<BigInt(i));
function sub(gen){
 let seen=bbit[e],V=[e];
 for(let k=0;k<V.length;k++)for(const g of gen){
  const y=PM[V[k]][g],b=bbit[y];
  if((seen&b)===0n){seen|=b;V.push(y);}
 }
 return {seen,V,gen};
}
const ss=[sub([])], known=new Set([ss[0].seen]);
for(let k=0;k<ss.length;k++)for(let j=0;j<60;j++)if((ss[k].seen&bbit[j])===0n){
 const t=sub(ss[k].gen.concat(j));if(!known.has(t.seen)){known.add(t.seen);ss.push(t);}
}
const maximal=ss.filter(a=>a.V.length<60&&!ss.some(b=>b.V.length<60&&a.V.length<b.V.length&&(a.seen&b.seen)===a.seen));
const bad=new Uint8Array(60**3);
for(const {V} of maximal)for(const i of V)for(const j of V)for(const k of V)bad[(i*60+j)*60+k]=1;
const total=(60**3-bad.reduce((s,v)=>s+v,0))*8;
// Projective generation implies full binary since a subgroup surjecting A5 has size 60 or 120, and index-2 is impossible.
const start=[1,0,1,-1,0,1,0,0];
chk(ids.has(qkey(start)),'fixed third seed');
let f=pr(ids.get(qkey(I))),g=pr(ids.get(qkey(J))),h=pr(ids.get(qkey(start)));
chk(!bad[(f*60+g)*60+h],'start generates projective group');
const vis=new Int16Array(N**3),Qb=new Uint32Array(N**3);
const pack=(a,b,c)=>(a*N+b)*N+c;
const seed=pack(ids.get(qkey(I)),ids.get(qkey(J)),ids.get(qkey(start)));
let last=1,max=0;Qb[0]=seed;vis[seed]=1;
const push=(y,e)=>{if(!vis[y]){vis[y]=e;Qb[last++]=y;if(e>max)max=e;}};
for(let k=0;k<last;k++){
 const t=Qb[k],c=t%N,b=((t/N)|0)%N,a=(t/(N*N))|0,d=vis[t]+1;
 push(pack(b,a,c),d);push(pack(a,c,b),d);push(pack(IV[a],b,c),d);push(pack(M[a][b],b,c),d);push(pack(M[a][IV[b]],b,c),d);
}
chk(ss.length===59&&total===1601280,'independent generating count');
chk(last===total&&max-1===21,'all generating triples in one Nielsen orbit, radius 21 from seed');
console.log({maximal:maximal.map(a=>a.V.length).sort((a,b)=>a-b),subgroups:ss.length,genA5:total/8,gen2I:total,reachable:last,maxmoves:max-1});
~~~
