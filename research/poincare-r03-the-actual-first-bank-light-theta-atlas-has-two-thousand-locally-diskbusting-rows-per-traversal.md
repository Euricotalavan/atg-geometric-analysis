# The actual first-bank light theta atlas has exactly two thousand locally diskbusting rows per traversal

In the [genuine marked first-bank width-nine atlas](poincare-r03-the-actual-first-bank-of-a-connected-light-mixed-theta-chart-has-a-finite-marked-ribbon-atlas.md), use the actual old first complete meridian system \((a,A_1,A_2)\) and the one genuine opposite selected rim \(b\). For **each** of the two real traversal orders, the 2848 complete first-bank rows consist of
\[
\begin{array}{c|r}
\text{disconnected physical }b\text{ scar graph}&0\\
\text{connected physical }b\text{ scar graph with a bridge}&848\\
\text{connected physical }b\text{ scar graph without a bridge}&2000 .
\end{array}
\]
Here a bridge is one individual edge whose removal disconnects its connected graph; parallel edges are retained separately. In this register the last class consists exactly of the rows where **the one actual curve \(b\) meets every essential disk in the actual first bank**. The 848 rejected rows per order have an actual first-bank meridian disjoint from \(b\), so cannot extend to a strongly irreducible chart with this \(b\) a real opposite meridian. No condition sufficient for strong irreducibility of a full splitting is asserted.

## 1. Actual disjoint meridians from the physical cut sphere

Cut the real first-bank handlebody \(A\) to its marked ball. The six genuine signed disk spots are the vertices of the scar graph after shrinking each spot, and its nine edges are the actual \(b\)-arcs between consecutive contacts. Given the physically oriented cyclic crossing word, each edge connects the exit scar of its letter to the entrance scar (the opposite signed scar of the next letter). Thus this is also the usual Whitehead graph with one edge per occurrence. Each old rim meets \(b\) three times, contributing three ends to each of its two scars; the atlas's actual same-scar filter prevents loops, but not parallel edges.

If the graph were disconnected, a thin connected regular neighbourhood in the actual cut sphere of one real graph component, including its scars, would have a frontier circle separating a nonempty set of scars from another nonempty set and missing \(b\). Indeed the neighbourhood is disjoint from all other components; take a frontier of a complementary disk containing some other scar. Push a sphere disk of that true frontier into the actual ball. After restoring the old handles its boundary remains essential: a split scar pair makes the complement of that circle on the level connected; if no pair is split, each nonempty side then has a restored full pair and thus positive genus. This gives an actual essential meridian disjoint from \(b\).

If the graph is connected with a bridge, take the same thin connected neighbourhood of a whole component after deleting that one real edge. Include its true scars and its internal arcs. The outgoing strand of the bridge contributes exactly one intersection with the entire frontier and no other arc meets it. In particular one real frontier circle meets \(b\) precisely once. Push its sphere disk into the actual ball and restore the old handles, obtaining a genuine disk \(D\) of \(A\). The mod-two boundary intersection one with \(b\) makes \(D\) essential and nonseparating. Concretely its cut handlebody is obtained from the two balls cut by the pushed disk by restoring the old handles; some scar pair is split because its boundary is nonseparating. Thus \(A\) cut on \(D\) is a connected genus-two handlebody. The cut \(b\) is now **one genuine arc between the two scars of \(D\)**. A small neighbourhood of those two scar disks and that arc in the cut boundary is an embedded disk. Peel off its collar ball by a parallel disk \(E\) with boundary disjoint from both scars and the arc. When the true \(D\)-handle is put back over these same two scars, it is entirely on the collar-ball side of \(E\), making that side a genuine solid torus. The other side is the cut genus-two handlebody with a boundary ball peeled off. Thus \(E\) has two positive-genus sides, is essential, and misses the actual \(b\) in the original because the real \(b\)-arc and its reconnecting span stay on one side. The bridge itself gives a once-dual disk; the separating spot disk is what gives the required **disjoint** disk.

## 2. The converse only for this actual single curve and cubic graph

In a connected cubic multigraph a cut vertex would distribute its three incident edges among at least two components after deletion, one of which receives a single edge. That edge would be a bridge. Thus connected and bridgeless here implies no cut vertex. This criterion is unchanged by suppressing parallel copies when using the cut-vertex statement, although the bridge test itself must not suppress them.

If there were any essential actual meridian disjoint from \(b\), cutting on it exhibits the \(b\)-class, up to conjugacy, in a proper free factor of \(\pi_1(A)\). For a separating disk, the two cut components are positive-genus handlebodies, with the whole \(b\) on one side. For a nonseparating disk it lies in the cut handlebody before the single true handle is restored. The usual elementary disk-cut fact used here follows by extending the essential disk to a disk system cutting into balls: remove circle intersections with a complete system by innermost disks, and then cut the old disks along their remaining intersections; in the old spotted ball the cut disk pieces are properly embedded disks and cut it to balls. Van Kampen over the actual disk, or across the restored 1-handle, gives the corresponding proper free factor. The actual same-scar-free crossing word is cyclically reduced in the fixed complete-disk basis. The [Stallings–Stong cut vertex theorem, Heusener–Weidmann Corollary 3.5, physical p. 6](https://d-nb.info/1364519550/34#page=6) then makes its Whitehead graph disconnected or gives it a cut vertex. This contradicts the connected bridgeless result. The converse does not assert diskbusting for either remaining opposite rim, much less strong irreducibility for the unknown opposite handlebody.

## 3. Exact insertion into the unchanged physical atlas

Use the literal standalone JavaScript body of §3 of the atlas. Make precisely these five insertions/replacements, leaving every original geometric and old expected-count assertion in place. Vertex number \(2i\) means the positive scar of name \(i\) in the signed exit convention; number \(2i+1\) its negative mate. The bridge indices below are consecutive physical \(b\)-interval indices for the nine-hit word, starting at the genuine vertex zero (not the three old selected-vertex interval indices).

1. Replace the unique occurrence of `function fillOne(B){` by:

~~~js
const whAll=[];
function fillOne(B){
~~~

2. Replace the unique occurrence of `const total=[0,0,0,0,0,0],first={};` by:

~~~js
const total=[0,0,0,0,0,0],first={},wcounts=[0,0,0],wf=[];
~~~

3. Replace the unique occurrence of `total[5]++;keep("complete",result);` by:

~~~js
total[5]++;keep("complete",result);
     const W=full.map(v=>2*letter[v]+(s[v]<0?1:0));
     const edges=W.map((u,i)=>[u,W[(i+1)%9]^1]);
     const degree=Array(6).fill(0);
     for(const [u,v] of edges){
       assert(u!==v,"same signed scar already prohibited");
       degree[u]++;degree[v]++;
     }
     assert(degree.every(d=>d===3),"actual three contacts per name give each scar degree three");
     const connected=conn(6,edges);
     const bridges=connected?edges.flatMap((_,i)=>conn(6,edges.filter((_,j)=>i!==j))?[]:[i]):[];
     const noCutVertex=Array.from({length:6},(_,u)=>{
       const vs=edges.filter(([i,j])=>i!==u&&j!==u)
                     .map(([i,j])=>[i-(i>u?1:0),j-(j>u?1:0)]);
       return conn(5,vs);
     }).every(Boolean);
     if(connected)assert(noCutVertex===(bridges.length===0),"actual cubic cut-vs-bridge equivalence");
     const kind=!connected?0:bridges.length?1:2;
     wcounts[kind]++;if(!wf[kind])wf[kind]={...result,edges,bridges};
~~~

4. Replace the unique occurrence of `return {B,bigons,total,first};` by:

~~~js
whAll.push({B,wcounts,wf});
 return {B,bigons,total,first};
~~~

5. Replace the unique occurrence of `return out;` by:

~~~js
const whExpected=[{"B":[0,1,2],"wcounts":[0,848,2000],"wf":[null,{"counts":[0,1,5],"names":[1,1,2,2,2,1],"signs":[1,-1,1,1,1,1],"A":[3,4,8],"C":[5,6,7],"faceSizes":[6,16,4,6,4],"edges":[[0,1],[0,3],[2,0],[1,2],[3,5],[4,5],[4,5],[4,3],[2,1]],"bridges":[1]},{"counts":[0,1,5],"names":[2,2,1,2,1,1],"signs":[1,1,1,1,1,1],"A":[5,8,7],"C":[3,6,4],"faceSizes":[10,6,6,10,4],"edges":[[0,1],[0,5],[4,0],[1,5],[4,3],[2,5],[4,3],[2,3],[2,1]],"bridges":[]}]},{"B":[0,2,1],"wcounts":[0,848,2000],"wf":[null,{"counts":[1,1,4],"names":[2,1,2,2,1,1],"signs":[1,1,1,1,1,1],"A":[4,7,8],"C":[3,5,6],"faceSizes":[4,16,4,6,6],"edges":[[0,5],[4,0],[1,3],[2,1],[0,5],[4,5],[4,3],[2,3],[2,1]],"bridges":[6]},{"counts":[1,1,4],"names":[2,1,2,1,2,1],"signs":[1,1,1,1,1,1],"A":[4,6,8],"C":[3,5,7],"faceSizes":[4,12,4,12,4],"edges":[[0,5],[4,0],[1,3],[2,1],[0,5],[4,3],[2,5],[4,3],[2,1]],"bridges":[]}]}];
assert(JSON.stringify(whAll)===JSON.stringify(whExpected),"exact Whitehead row counts and true bridge controls");
return whAll;
~~~
