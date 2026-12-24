# Canonical actual contact-minimum search can prune by the one-bank Whitehead plateau

Consider a search for the **existence** of a genuine strongly irreducible complete meridian diagram at a known global contact minimum of its actual Heegaard splitting. One may require any property of that fixed splitting or original manifold which survives replacing complete disk systems. On one ordered side read the signed cyclic word tuple of the other side in its genuinely dual basis. There exists an actual minimum diagram whose normalized tuple key is no larger than the key after any one length-preserving Whitehead move. This is a safe canonical-representative restriction before scar rotations. It does not preserve a raw diagram-by-diagram census, and makes no assertion that any open contact threshold is excluded.

## 1. Select a genuine minimum representative, not one representative in each shape

A tuple key means any fixed total order on the finitely many tuples of the stated contact total, after the permissible actual relabellings: permuting or inverting the fixed opposite rim words as changes of labels or orientations, independently reordering or reorienting the moving disk generators, and choosing the cyclic start of each word. A concrete key is the least sorted list of cyclic words under these allowed changes, using a fixed alphabet order. It is computed **before** imposing any choice of perfect odd matching or shape normalization. Relabels are actual but a hidden mapping class is not assumed.

At a global contact minimum the true same-scar wave replacement rules out cancellation arcs and the two full actual cut tests hold. In the ordered side chosen for the test, the [actual one-bank plateau theorem](poincare-r03-the-entire-one-bank-whitehead-minimum-plateau-lifts-to-actual-disk-exchanges.md) applies with the opposite system fixed. The collection of keys occurring among actual minimal diagrams of this one splitting is nonempty and finite: there are finitely many words of the given total length. Choose a genuine diagram attaining its least key, allowing both true systems to vary for this initial choice. If a type-II move gives the same total length but a smaller key, the plateau theorem realizes it by a literal exchange in its moving bank, fixing the other bank, the actual splitting and the manifold. Its total is still the global minimum and its keys are therefore included in the collection we minimized over. This is a contradiction. Type-I moves have unchanged key by definition.

In particular, apply the test to a proposed first tuple before enumerating its actual scar rotations. For each signed multiplier \(a\) and each shore \(U\) with \(a\in U\), \(\bar a\notin U\), compute the literal cut size of its complete **word** graph and compare to the occurrence degree of \(a\). A smaller cut already fails the real minimum condition; a larger cut is irrelevant here. In the equality case compute the new cyclic words by the exact \((U,a)\) rule of the plateau theorem, and reject if their normalized key is smaller. At genus three this is just \(6\cdot2^4=96\) cuts. One can additionally search the whole equality plateau for the least key, but the one-neighbor test already preserves at least one genuine representative. The plateau graph modulo these relabellings is well defined: opposite word permutations and inversions commute with every simultaneous automorphism, while signed generator relabelling conjugates each Whitehead move to another such move.

The changed actual matrix can have a different unsigned shape and a different possible initial odd matching. This is harmless **only** because the representative was selected across all actual minimum diagrams, and after any valid orientation, bank choice, or odd-diagonal normalization its key is still computed with the same independent labels for the tested side. When a search canonicalizes by transposing the actual banks, either include the two banks as allowed initial choices of the least-key minimization, or minimize the key of the two computed bank tuples consistently; in the latter route this filter is applied to the bank where that smaller key is achieved, not to an arbitrarily transposed first bank without a separate check. In particular an optimized search that dynamically chooses a first bank must allow the minimizing bank to be the tested one. The assertion does not justify choosing a least key separately within each unsigned shape, discarding the witness data in an already finished raw search, or using it for a diagram-specific hypothesis that changes under disk exchange.

## 2. Exact bounded controls, including a genuine shape change

Retain the [four known actual N28 terminal records](poincare-r03-four-actual-twenty-eight-contact-cut-survivors-have-exact-nonabelian-su2-witnesses.md) as raw controls, not as inputs to a new N28 census. Their literal first-bank words have actual one-slot minimality with respect to the opposite system (their first-bank genuine cut tests pass); this suffices for exercising the physical plateau even if a particular control is not a global two-bank minimum. Modulo the stated word symmetries, their exact plateau sizes are \(2,2,1,1\). The first two have a strict improvement by the true positive multiplier \(y\) and shore \(\{x,y,z\}\), and the same improvement under its complementary signed choice. The actual unsigned matrix of that move changes from
\[
 \begin{pmatrix}3&2&4\\3&5&2\\3&3&3\end{pmatrix}
 \quad\text{to}\quad
 \begin{pmatrix}3&3&4\\3&4&2\\3&3&3\end{pmatrix}.
\]
The genuine cut and word marking therefore give actual nonvacuity of a shape change in this rule. The last two controls have no smaller key. No raw witness is removed; these are tests of the optional representative filter.

The standalone replay counts the 96 signed cuts per tuple, reproduces those four plateau controls, and separately compares the signed substitution with direct two-vertex cyclic reading on 192,000 test moves. Direct reading inserts the new spanning-edge letter according to which shore each old arc crosses, then deletes the old multiplier edge; it checks both the full directed cyclic words and the cut degree length difference. There is no full N29 physical enumeration in this note.

~~~js

const g=3,L=[0,1,2,3,4,5], flip=x=>(x+g)%(2*g);
const perms=a=>a.length<2?[a]:a.flatMap((x,j)=>perms(a.filter((_,k)=>k!==j)).map(b=>[x,...b]));
const signs=perms([0,1,2]).flatMap(p=>Array.from({length:8},(_,s)=>L.map(x=>p[x%g]+g*((x>=g?1:0)^((s>>(x%g))&1)))));
const inv=w=>[...w].reverse().map(flip);
const len=W=>W.reduce((n,w)=>n+w.length,0);
function reduced(w){
 const r=[];
 for(const x of w){if(r.length&&r.at(-1)===flip(x))r.pop();else r.push(x);}
 let a=0,b=r.length;
 while(b-a>1&&r[a]===flip(r[b-1])){a++;b--;}
 return r.slice(a,b);
}
function bestCyc(w){
 if(!w.length)return "";
 const s=w.join("");let best=s;
 for(let i=1;i<s.length;i++){const t=s.slice(i)+s.slice(0,i);if(t<best)best=t;}
 return best;
}
function key(W){
 let best=null;
 for(const f of signs){
  const t=W.map(w=>{const v=w.map(x=>f[x]),p=bestCyc(v),q=bestCyc(inv(v));return p<q?p:q;}).sort().join("|");
  if(best===null||t<best)best=t;
 }
 return best;
}
function geometry(W){
 const rootDeg=new Int16Array(2*g),caps=new Int16Array(1<<(2*g));
 for(const w of W)for(let i=0;i<w.length;i++){
   const x=w[i],y=flip(w[(i+1)%w.length]);rootDeg[x]++;rootDeg[y]++;
   for(let m=1;m<caps.length;m++)caps[m]+=((m>>x)^(m>>y))&1;
 }
 return [caps,rootDeg];
}
function move(W,a,m){
 const S=x=>((m>>x)&1)!==0;
 return W.map(w=>reduced(w.flatMap(x=>{
  if(x===a||x===flip(a)) return [x];
  return [...(S(flip(x))?[flip(a)]:[]),x,...(S(x)?[a]:[])];
 })));
}
function prune(W){
 const K=key(W),[caps,deg]=geometry(W),n=len(W);
 let eq=0;const lower=[];
 for(const a of L)for(let m=1;m<caps.length;m++)if((m>>a&1)&&!(m>>flip(a)&1)&&caps[m]===deg[a]){
   eq++; const Z=move(W,a,m);
   if(len(Z)!==n)throw Error("actual equal-cut length check");
   const k=key(Z); if(k<K)lower.push([a,m,k]);
 }
 return {K,eq,lower};
}

function direct(W,a,m){
 const S=x=>((m>>x)&1)!==0;
 return W.map(w=>{
  const r=[];
  for(let j=0;j<w.length;j++){
   const u=w[j],v=flip(w[(j+1)%w.length]);
   if(u!==a&&u!==flip(a))r.push(u);
   if(S(u)!==S(v))r.push(S(u)?a:flip(a));
  }
  return r;
 });
}
function matrix(W){return W.map(w=>[0,1,2].map(i=>w.filter(x=>x%3===i).length));}
function orbit(W){
 const seen=new Map([[key(W),W]]),todo=[W];
 for(let i=0;i<todo.length;i++){
  const w=todo[i],[caps,d]=geometry(w);
  for(const a of L)for(let m=1;m<caps.length;m++)if((m>>a&1)&&!(m>>flip(a)&1)){
   if(caps[m]<d[a])throw Error("physical minimum control unexpectedly shortens");
   if(caps[m]!==d[a])continue;
   const v=move(w,a,m),k=key(v);if(!seen.has(k)){seen.set(k,v);todo.push(v);}
  }
 }
 return {size:seen.size,min:[...seen.keys()].sort()[0]};
}
const inputs=[[[3,4,2,1,5,0,5,0,5],[3,4,2,1,3,1,5,1,0,4],[3,1,0,4,5,1,2,3,2]],[[3,5,0,5,0,5,1,2,4],[3,4,0,1,5,1,3,1,2,4],[3,2,3,2,1,5,4,0,1]],[[3,1,0,5,5,5,0,4,2],[3,5,1,0,2,3,1,1,1,1],[3,4,2,4,2,3,2,0,4]],[[3,2,4,0,5,5,5,0,1],[3,1,1,1,1,3,2,0,1,5],[3,4,0,2,3,2,4,2,4]]];
const z=inputs.map(W=>({q:prune(W),orbit:orbit(W)}));
const expected=[[2,14,2],[2,14,2],[1,12,0],[1,12,0]];
if(JSON.stringify(z.map(e=>[e.orbit.size,e.q.eq,e.q.lower.length]))!==JSON.stringify(expected))throw Error("known physical first-bank controls");
const newMatrix=matrix(move(inputs[0],1,7));
if(JSON.stringify(newMatrix)!=="[[3,3,4],[3,4,2],[3,3,3]]"||!z[0].q.lower.some(([a,m])=>a===1&&m===7))throw Error("lost the actual shape-changing move");
let seed=2003;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed>>>16)+seed)%n;};
let checks=0;
for(let i=0;i<2000;i++){
 const W=Array.from({length:3},()=>reduced(Array.from({length:3+rand(9)},()=>rand(6))));
 const [caps,d]=geometry(W);
 for(const a of L)for(let m=1;m<caps.length;m++)if((m>>a&1)&&!(m>>flip(a)&1)){
  const r=direct(W,a,m),s=move(W,a,m);
  if(r.some((w,j)=>bestCyc(w)!==bestCyc(s[j]))||len(s)-len(W)!==caps[m]-d[a])throw Error("mismarked signed two-edge comparison");
  checks++;
 }
}
console.log(z.map(e=>[e.orbit.size,e.q.eq,e.q.lower.length]),matrix(inputs[0]),newMatrix,checks);

~~~
