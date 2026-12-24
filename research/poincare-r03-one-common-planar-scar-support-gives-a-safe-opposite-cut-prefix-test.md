# One common planar scar support gives a safe opposite cut prefix test

Keep the actual opposite-bank two-color partial register of a genuine genus-three physical diagram. Before the third color is placed, a **necessary** cut test is obtained by using one common labelled maximal planar simple support for all three complete opposite words and for every tested cut. The possible common supports form an exact list of 195 masks on the six genuine scar labels. The resulting test is at least as strong as the unconstrained two-color cut bound, and can be strictly stronger on input registers; it is not asserted to speed up a complete physical enumeration or to replace any genuine topology test.

## 1. Why all three completed opposite words have one common planar support

On the actual opposite cut sphere, contract each of the six physical scar disks to its corresponding labelled vertex and collapse parallel edges in the embedded arc graph. There are no loops in an actual one-slot contact minimum, so this is a planar simple graph. Every edge of every complete physical opposite word is in its same support, irrespective of the color of the rim that supplies it. Signed letters \(u,v\) next to one another in a physical cyclic word give the edge \(u-\bar v\), not \(u-v\), where \(\bar v\) is the actual opposite scar of that name. The cyclic closing pair is included. This is exactly the convention in the [unconstrained actual cut-prefix test](poincare-r03-two-actual-rim-colors-give-a-safe-opposite-minimum-cut-bound-before-the-third-color.md).

Any planar simple graph on these labelled vertices lies in a maximal planar simple graph on the same vertices. One can see this directly by adding edges in the sphere: connect components across a face, and if there is a cut vertex join two consecutive neighbors from different components of its deletion through their common face. In a two-connected plane graph every face boundary is a simple cycle. In a face of length at least four, at least one of the two alternating diagonals of four successive distinct vertices is absent: if both edges existed outside that face, their arcs in the complementary disk would cross. Add the absent diagonal inside the face. Thus a maximal graph triangulates the sphere and has twelve edges, each with two distinct endpoints. Every vertex has degree at least three: two incident edges would put the same triangle on both sides, leaving no further vertices in a simple triangulation.

There are exactly two cases. If all degrees are at least four they are all four, hence the graph is an octahedral graph: the complementary edges on six vertices form a perfect matching. There are \(15\) labelled choices. Otherwise, deleting a degree-three vertex gives a five-vertex triangulation, necessarily \(K_5\) with one missing edge. Its two degree-three vertices are the apices on the two sides of the triangle of the other three vertices. Its six faces are exactly an apex together with two vertices of that triangle. Inserting the deleted vertex in one such face gives degrees \(3,3,4,4,5,5\); the chosen apex's degree becomes four, and the other remains three. There are \(6\cdot10\cdot6\) insertions (deleted vertex, missing edge, chosen face), counting each graph twice because exactly two vertices have degree three. This gives \(180\) nonoctahedral masks and \(195\) in total. The replay independently checks the union of their subgraph masks: of all \(2^{15}=32768\) masks, \(32071\) are included. Each of the other \(697\) has an explicit \(K_{3,3}\) or \(K_5\) subgraph, or a \(K_5\) after one edge contraction; none of the included masks has any such obstruction. This finite crosscheck does not require Kuratowski's theorem.

## 2. The safe common-support upper bound and its limits

For one listed support \(G\), keep the anchored old cyclic subsequence in each opposite word and the two prescribed counts of the unplaced signed letter. In the usual order-preserving shuffle recurrence, after last letter \(u\), allow a proposed next letter \(v\) only if \(u-\bar v\) is an edge of \(G\). Apply the identical check to the closing edge. This prevents immediate inverses as well (there is no loop in \(G\)). For each cut, store the maximal count under these allowed transitions, with an impossible tag if there are no legal completions. The state is just the next index in the anchored old subsequence, the two remaining signed counts and the last letter; storing coordinatewise maxima permits a different maximizing completion for each cut.

For the one actual completion, all three true words are allowed by at least one common \(G\) from §1, and their genuine cut entries are bounded above by the corresponding three maxima. Consequently the actually required opposite cut minima imply that **some single** \(G\) has (i) each individual word maximum at least two at each nontrivial cut (the actual absence of an individual disconnected or bridge scar graph), and (ii) the sum of the three maxima at least the greatest old degree of a mate pair separated by the cut. If no such \(G\) exists the physical prefix cannot complete. Maximizing with all edges allowed gives the old unconstrained necessary bound, so each passing \(G\) passes the old bound too. The new test still relaxes simultaneous choices across cuts and does not fix any planar rotation or any exact labelled physical continuation.

The standalone replay checks every graph mask by the independent obstruction test, compares the support-restricted dynamic program with direct anchored shuffles on 4,000 short inputs, and retains all 12 possible two-color deletions from the [four actual N28 physical records](poincare-r03-four-actual-twenty-eight-contact-cut-survivors-have-exact-nonabelian-su2-witnesses.md). It also supplies one strictly stronger example on an arithmetic prefix register: it passes the old bound but has no common support. This is not asserted to be the prefix of an actual paired embedding. A separate bounded run through the first 256 distinct old-cut-passing prefixes in the known N28 terminal shape retained all four exact final physical records and happened to reject none of those 256 early prefixes. Thus the result is a safe optional obstruction, not an empirical promise of a useful speed gain. No N29 physical enumeration is done here.

~~~js

const V=[0,1,2,3,4,5], bar=x=>(x+3)%6;
const B=V.map(()=>Array(6).fill(0));let ix=0;
for(let a=0;a<6;a++)for(let b=a+1;b<6;b++) B[a][b]=B[b][a]=1<<ix++;
const full=(1<<15)-1;
const G=new Set;
function match(a,removed=0){
 if(!a.length){G.add(full^removed);return;}
 for(let i=1;i<a.length;i++)match(a.slice(1).filter((_,j)=>j!==i-1),removed|B[a[0]][a[i]]);
}
match(V);
const countOct=G.size;
for(const v of V){
 const L=V.filter(x=>x!==v);
 let all=0;for(const a of L)for(const b of L)all|=B[a][b];
 for(const a of L)for(const b of L)if(a<b){
   const base=L.filter(x=>x!==a&&x!==b);
   for(const at of [a,b])for(let j=0;j<3;j++){
    const e=base.filter((_,i)=>i!==j);
    G.add((all^B[a][b])|B[v][at]|B[v][e[0]]|B[v][e[1]]);
   }
 }
}
const TRI=[...G].sort((a,b)=>a-b);
const maxPlan=new Int8Array(1<<15);
for(const g of TRI)for(let s=g;;s=(s-1)&g){maxPlan[s]=1;if(!s)break;}
function forbidden(m){
 for(const v of V){
  const L=V.filter(x=>x!==v);
  if(L.every(a=>L.every(b=>a===b||(m&B[a][b]))))return true;
 }
 for(let mask=1;mask<32;mask++)if(V.filter(x=>mask>>x&1).length===3){
  const U=V.filter(x=>mask>>x&1), T=V.filter(x=>!(mask>>x&1));
  if(U.every(a=>T.every(b=>m&B[a][b])))return true;
 }
 for(const a of V)for(const b of V)if(a<b&&(m&B[a][b])){
  const rest=V.filter(x=>x!==a&&x!==b);
  if(rest.every(x=>((m&(B[x][a]|B[x][b]))!==0)&&rest.every(y=>x===y||(m&B[x][y]))))return true;
 }
 return false;
}
let countPlan=0;
for(let m=0;m<=full;m++){
 if(Boolean(maxPlan[m])===forbidden(m))throw Error("failed independent topology certificate on "+m);
 countPlan+=maxPlan[m];
}
function profile(w){
 const P=new Int8Array(32);
 let mask=0;
 for(let i=0;i<w.length;i++){
  const a=w[i],b=bar(w[(i+1)%w.length]);mask|=B[a][b];
  for(let m=1;m<32;m++)P[m]+=((m>>a)^(m>>b))&1;
 }
 return [P,mask];
}
function maxFixed(old,sym,pos,neg,support=full){
 const z=old[0], BAD=-100;
 if(!old.length)throw Error("anchored prefix needed");
 const memo=new Map();
 function lap(i,a,b,last){
  const key=((i*(pos+1)+a)*(neg+1)+b)*6+last;
  if(memo.has(key))return memo.get(key);
  const q=new Int8Array(32);q.fill(BAD);memo.set(key,q);
  if(i===old.length&&!a&&!b){
   const v=bar(z);if(support&B[last][v])for(let m=1;m<32;m++)q[m]=((m>>last)^(m>>v))&1;
   return q;
  }
  function add(y,t,c,d){
   const v=bar(y);if(!(support&B[last][v]))return;
   const p=lap(t,c,d,y);
   for(let m=1;m<32;m++)if(p[m]!==BAD)q[m]=Math.max(q[m],p[m]+(((m>>last)^(m>>v))&1));
  }
  if(i<old.length)add(old[i],i+1,a,b);
  if(a)add(sym,i,a-1,b);
  if(b)add(sym+3,i,a,b-1);
  return q;
 }
 return lap(1,pos,neg,z);
}
function exactFixed(old,sym,pos,neg,support=full){
 const q=new Int8Array(32);q.fill(-100);
 function go(w,i,a,b){
  if(i===old.length&&!a&&!b){
   if(w.some((c,j)=>!(support&B[c][bar(w[(j+1)%w.length])])))return;
   const [p]=profile(w); for(let m=1;m<32;m++)q[m]=Math.max(q[m],p[m]);return;
  }
  if(i<old.length)go([...w,old[i]],i+1,a,b);
  if(a)go([...w,sym],i,a-1,b);
  if(b)go([...w,sym+3],i,a,b-1);
 }
 go([old[0]],1,pos,neg);return q;
}
function pass(profiles,threshold){
 return profiles.every(p=>p[1]>=0)&&threshold.every((v,i)=>!i||profiles.reduce((s,p)=>s+p[i],0)>=v);
}
function threshold(deg){
 return Array.from({length:32},(_,m)=>Math.max(0,...deg.map((d,i)=>((m>>i)^(m>>bar(i)))&1?d:0)));
}
function common(reg,tr,reduced=TRI,calc=maxFixed){
 for(const support of reduced){
  const P=reg.map(({old,sym,pos,neg})=>calc(old,sym,pos,neg,support));
  if(P.every(p=>p.slice(1).every(x=>x>=2))&&pass(P,tr))return support;
 }
 return null;
}
if(countOct!==15||TRI.length!==195||countPlan!==32071)throw Error("support graph count");

let seed=777;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
let D=0;
for(let i=0;i<4000;i++){
 const sym=rand(3), old=Array.from({length:1+rand(6)},()=>rand(6));
 if(i%2)for(let j=0;j<old.length;j++)while(old[j]%3===sym)old[j]=rand(6);
 const a=rand(4),b=rand(4),g=i%10===0?full:TRI[rand(TRI.length)];
 const P=maxFixed(old,sym,a,b,g),Q=exactFixed(old,sym,a,b,g);
 if(P.some((v,j)=>v!==Q[j]))throw Error("shuffle discrepancy "+JSON.stringify({sym,old,a,b,g}));
 D++;
}
const W=[["XyzYZxZxY","XyzyxyZYzY","xyZXzXzXY"],["XYxZxZYzy","xyzyXYzYZy","XZyxYXzXz"],["XYxyZYzxZ","xyZZXZyyyy","XyxzzYzXX"],["XZxzYZyxY","XZZyxyyyyZ","xyXXXzYzz"]].map(R=>R.map(w=>[...w].map(c=>"xyzXYZ".indexOf(c))));
let physical=0, support4=[];
for(const R of W){
 const deg=[0,0,0];R.flat().forEach(x=>deg[x%3]++);
 const tr=threshold(deg);
 const ms=R.reduce((x,w)=>x|profile(w)[1],0);
 const sup=TRI.filter(g=>(g&ms)===ms);
 if(!sup.length)throw Error("lost genuine full support");
 support4.push([ms,sup.length]);
 const P=R.map(w=>profile(w)[0]);if(!pass(P,tr))throw Error("old known final cuts");
 for(const sym of [0,1,2]){
  const reg=R.map(w=>({old:w.filter(x=>x%3!==sym),sym,pos:w.filter(x=>x===sym).length,neg:w.filter(x=>x===sym+3).length}));
  if(common(reg,tr,sup)===null||common(reg,tr)===null)throw Error("lost genuine two-color physical prefix");
  physical++;
 }
}
console.log(countOct,TRI.length,countPlan,D,physical,support4);
const data={"total":1,"pre":1,"N":[3,2,3,2,5,3,3,5,3],"M":[1,0,-1,0,3,-1,-1,-1,1],"d":[8,10,11],"reg":[{"old":[5,5,3,2,0,0],"sym":1,"pos":1,"neg":1},{"old":[5,2,5,2,3,0,5],"sym":1,"pos":4,"neg":1},{"old":[5,2,0,3,3,2],"sym":1,"pos":1,"neg":2}],"baseline":true,"common":false};
const bound=threshold(data.d), reg=data.reg, base=reg.map(({old,sym,pos,neg})=>maxFixed(old,sym,pos,neg));
if(!base.every(p=>p.slice(1).every(x=>x>=2))||!pass(base,bound)||common(reg,bound)!==null)throw Error("strict example");
console.log('strict arithmetic prefix',data.d,common(reg,bound));
~~~
