# An actual width-nine old theta bank has a complete marked double-coset intersection register

Keep the real connected mixed light theta hypotheses on one old bank measured at opposite width nine. For its actual injected old pants \(P=P_a\) and \(S\), the [same-cuff theorem](poincare-r03-the-actual-octagon-is-a-common-exact-same-cuff-intersection-in-every-connected-nine-nine-mixed-theta-chart.md) checks three marked intersections inside the old cut genus-two handlebody group \(F\). Here one checks **every double coset** for these two pants, and all nontrivial off-diagonal self-intersections of each one. In either physical traversal the 2000 local rows split into the six exact types below. In every nonmarked cyclic return its generator is freely conjugate, up to inversion, to one of the actual cuff words; this is a free-group conclusion, not by itself an embedded annulus for an arbitrary chosen double coset.

## 1. The complete products with the actual three marked vertices

Use the very folded graphs of the two actual pants in their common two-letter old basis. Retain all vertices, and mark the same three vertex pairs read at the actual common cuff corners. The chosen bases can vary by cuff; the vertices of the underlying folded graphs do not, since the folding operations are independent of the basepoint. In addition to the product of the two graphs, take both self-products, with the original diagonal component distinguished in each.

For completeness, each nontrivial conjugating double coset occurs in exactly one positive-rank component of the corresponding finite product. Complete each folded graph to its cover of the rose by attaching only trees at the missing transitions. This preserves the subgroup and adds no reduced closed path without cyclic backtracking; a finite graph into which one completes in this fashion may retain its original tree tails. On the complete covers the product components are the orbits of simultaneous right multiplication on pairs \((P u,S v)\). Their invariant is \(P u v^{-1} S\), and two pairs with equal invariant differ by such simultaneous multiplication. The stabilizer at that pair is \(u^{-1}Pu\cap v^{-1}Sv\), conjugate to \(P\cap(uv^{-1})S(uv^{-1})^{-1}\). Any nontrivial component has a cyclically reduced closed loop at some vertex, whose projections remain in the two original folded graphs; conversely a reduced path joining two pairs of original vertices stays in both original graphs, because an added tree would force backtracking. Thus neither a positive-rank component nor the distinction between any two such components is lost by restricting to the finite product. This is also the [folded intersection construction of Kapovich–Myasnikov, Lemma 9.3 and Propositions 9.7–9.8, physical pp. 25–27](https://arxiv.org/pdf/math/0202285#page=25). The same argument with \(P=S\) gives the self-products. Simultaneous labelled transitions preserve the diagonal and its complement. The diagonal therefore gives precisely the trivial double coset, not an off-diagonal return.

For every component a genuine graph spanning tree gives its rank. If it has rank one, take either direction of its non-tree edge, go to it along the tree and return through the tree: the resulting label generates this component's subgroup at its chosen vertex, up to inverse. Compare that label up to free conjugacy and inversion to the three actual cuff words by cyclic reduction, maximal repeated block, and cyclic permutation. The remaining marked components already have their ranks and cuff access fixed by the same-cuff proof. This computation does not replace the actual cuff marks with arbitrary graph pairings.

## 2. Exact rows and a further hyperbolic-parent veto

Denote the actual two bigons by \(0,1\) and the actual octagon by \(e\). Rank triples use those three labelled corners in that order. “Joint bigons” means the two true corner pairs lie in the **same** component of the cross product; in all other rows the three marked components are distinct. All counted extra components are rank one. The following table is per traversal order.
\[
\begin{array}{c|c|l|c|c|c|r}
d_e&\text{ranks}&\text{freely conjugate actual cuffs}
 &\text{joint bigons}&\text{extra cross}&
  \text{extra in each self}&\text{rows}\\\hline
1&111&\text{none}&\text{no}&0&0&1408\\
1&111&0,1&\text{no}&2&2&48\\
1&121&0,e&\text{no}&0&2&40\\
1&211&1,e&\text{no}&0&2&40\\
2&221&\text{none}&\text{yes}&0&1&224\\
3&221&\text{none}&\text{yes}&1&2&240
\end{array}
\]
Cuff conjugacy here and below is considered up to inversion, as appropriate for undirected geometric cuff slopes. In the three rows with a conjugate pair, every extra cyclic generator is conjugate up to inversion to either of that **one** pair of actual cuffs. Its cyclically reduced length is one or two; at length two its two signed letters use different old names, so the shared class is primitive in the actual old free group. The length-one/length-two counts are \(32/16\) for pair \(0,1\), and \(16/24\) for each of pairs \(0,e\) and \(1,e\). In the rows \(d_e=2,3\) every extra cyclic generator is freely conjugate up to inversion to \(e\) **itself**, not merely to its primitive root. In those rows the two marked bigon intersections both have rank two because both read the same rank-two cross component. These data identify the nontrivial double-coset **component** types in the labelled local atlas; they do not enumerate infinitely many representatives of a double coset.

In any **supplied full actual** chart falling into one of the three primitive-conjugate-cuff rows, the genuine triangle drill cannot be complete finite-volume hyperbolic. The two selected cuff slopes are nontrivial in their two **distinct** real \(\mathbb Z^2\) cusp groups by the [injected-triangle theorem](poincare-r03-a-connected-actual-three-contact-interface-gives-an-injected-marked-triangle-drill.md). They are conjugate up to inversion by a word in that same injected old bank. Under complete finite-volume hyperbolic holonomy their distinct cusp-end horoballs would have conjugate nontrivial parabolics, so take lifts related by that conjugating deck map. The two resulting ideal centres coincide, forcing the open lifted horoballs to intersect, impossible for lifts of disjoint neighborhoods of **distinct** ends. Combined with the earlier [genuine proper-root cusp obstruction](poincare-r03-the-actual-width-nine-mixed-theta-octagon-has-a-short-root-register-and-a-hyperbolic-cusp-obstruction.md), this leaves only the clean 1408 local rows on any width-nine side of a supplied full hyperbolic drill. In them each actual old pants image is malnormal in that bank, and the only nontrivial mutual double cosets are the three marked, cyclic cuff ones. No converse hyperbolicity and no realization or restoration is claimed.

## 3. Exact checked extension of the root replay

Keep all preceding same-cuff, Whitehead, and signed-root checks. Apply the following replacements to the final nested replay in §3 of the linked width-nine root register. For each rank-one component the code uses a fundamental loop of its breadth-first spanning tree and reads its original rose letters. The conjugacy test checks both primitive-free-root keys and full exponents, so it does not silently replace a cuff with its shortest root.

1. Replace the unique occurrence of `return {start,go,rank:D.size/2-new Set(parent.map((_,i)=>f(i))).size+1,` by:

~~~js
return {start,go,vertices:[...new Set(parent.map((_,i)=>f(i)))],
         rank:D.size/2-new Set(parent.map((_,i)=>f(i))).size+1,
~~~

2. Replace the unique occurrence of `function cuffCase(B,base,bSlot,parts,s,names,match,outside){` by:

~~~js
const doubles={};
const flip=w=>w.slice().reverse().map(k=>-k);
function reducedNonempty(w){
 const v=[];for(const k of w){if(v.at(-1)===-k)v.pop();else v.push(k);}return v.length>0;
}
function cyclicKey(w){
 const [d,h]=maximalRoot(w),rev=flip(h),rot=[];
 for(let j=0;j<h.length;j++){
   rot.push(h.slice(j).concat(h.slice(0,j)).join());
   rot.push(rev.slice(j).concat(rev.slice(0,j)).join());
 }
 return {d,n:h.length,key:rot.sort()[0]};
}
function allProducts(A,B){
 const seen=new Map,comps=[];
 for(const u of A.vertices)for(const v of B.vertices){
   const start=u+","+v;if(seen.has(start))continue;
   const L=[[u,v,[]]],pi=new Map([[start,[]]]),ind=comps.length;
   let edges=0,loop=null;seen.set(start,ind);
   for(let i=0;i<L.length;i++)for(const g of [1,-1,2,-2]){
     const [x,y,path]=L[i],j=A.go(x,g),k=B.go(y,g);
     if(j==null||k==null)continue;
     edges++;const id=j+","+k,q=path.concat(g);
     if(!seen.has(id)){seen.set(id,ind);pi.set(id,q);L.push([j,k,q]);}
     else{
       assert(seen.get(id)===ind,"components disjoint");
       const w=q.concat(flip(pi.get(id)));if(reducedNonempty(w))loop=w;
     }
   }
   comps.push({r:edges/2-L.length+1,loop});
 }
 return {comps,seen};
}
function cuffCase(B,base,bSlot,parts,s,names,match,outside){
~~~

3. Replace the unique occurrence of `const ans=Array(3);` by:

~~~js
const ans=Array(3),pair=[],wordKey=[];let A0=null,B0=null;
~~~

4. Replace the unique occurrence of `assert(ans[where]===1||ans[where]===2,"same-cuff intersection rank");` by:

~~~js
assert(ans[where]===1||ans[where]===2,"same-cuff intersection rank");
   pair[where]=PP.start+","+SS.start;wordKey[where]=cyclicKey(word);A0=PP;B0=SS;
~~~

5. Replace the unique occurrence of `return ans;` by:

~~~js
const cross=allProducts(A0,B0),aa=allProducts(A0,A0),bb=allProducts(B0,B0);
 const marked=pair.map(x=>cross.seen.get(x));
 assert(marked.every((j,i)=>cross.comps[j].r===ans[i]),"same actual based component ranks");
 const code=marked.map(i=>marked.indexOf(i)).join("");
 const pun=aa.seen.get(A0.start+","+A0.start),sun=bb.seen.get(B0.start+","+B0.start);
 assert(aa.comps[pun].r===2&&bb.comps[sun].r===2,"actual diagonals");
 const X=cross.comps.filter(({r},i)=>r>0&&!marked.includes(i));
 const Y=aa.comps.filter(({r},i)=>r>0&&i!==pun), Z=bb.comps.filter(({r},i)=>r>0&&i!==sun);
 const matchLabel=g=>{
   assert(g.r===1&&g.loop,"only cyclic extra components");
   const q=cyclicKey(g.loop);
   const labels=wordKey.flatMap((x,i)=>q.key===x.key&&q.d===x.d?[i]:[]).join("");
   assert(labels.length,"literal ambient generator conjugate to a physical cuff");
   return {labels,q};
 };
 const all=[...X,...Y,...Z].map(matchLabel);
 const [d0,d1,de]=wordKey.map(w=>w.d);assert(d0===1&&d1===1,"actual root-free bigons");
 const eq=(p,q)=>p.key===q.key&&p.d===q.d;
 const conj=[[0,1],[0,2],[1,2]].filter(([i,j])=>eq(wordKey[i],wordKey[j])).map(v=>v.join("")).join(",");
 let lens=0;
 if(de===1&&conj){
   const ref=wordKey[Number(conj[0])];
   assert(all.length&&all.every(z=>z.labels===conj&&z.q.d===1&&z.q.n===ref.n),"actual conjugate pair");
   lens=ref.n;assert(lens===1||lens===2,"primitive return length");
   const [d,h]=maximalRoot(all[0].q.key.split(",").map(Number));
   assert(d===1&&(h.length===1||(h.length===2&&Math.abs(h[0])!==Math.abs(h[1]))),"primitive signed root");
 }else if(de>1){
   assert(!conj&&all.every(z=>z.labels==="2"&&z.q.d===de),"extras read the true e power");
 }else assert(!all.length,"clean root-free row");
 const row=[de,ans.join(""),conj||"-",code,X.length,Y.length,Z.length].join(":");
 const box=doubles[B.join()]??={table:{},lens:{}};
 box.table[row]=(box.table[row]??0)+1;
 if(lens){const a=box.lens[conj]??=[0,0];a[lens-1]++;}
 return ans;
~~~

6. Replace the unique final `return cuffRoots;` by:

~~~js
const douExpected={"1:111:-:012:0:0:0":1408,"1:111:01:012:2:2:2":48,
                "1:121:02:012:0:2:2":40,"1:211:12:012:0:2:2":40,
                "2:221:-:002:0:1:1":224,"3:221:-:002:1:2:2":240};
const douLengths={"01":[32,16],"02":[16,24],"12":[16,24]};
for(const b of ["0,1,2","0,2,1"]){
 const canon=x=>JSON.stringify(Object.entries(x).sort());
 assert(canon(doubles[b].table)===canon(douExpected),"full active canonical double-coset table");
 assert(canon(doubles[b].lens)===canon(douLengths),"actual conjugate cuff generator lengths");
}
return doubles;
~~~
