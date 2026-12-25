# Three actual theta ribbon homeomorphisms transport the mixed cap ends and cuff labels

Use only the supplied **local** mixed three-contact block \(Q\) of the [genuine theta construction](poincare-r03-the-no-two-contact-twenty-nine-branch-has-a-marked-three-contact-theta-block.md#2-recognize-the-actual-marked-theta-complement), with its actual two compressed pants ends and three true annular cuffs. Name the two bigon cuffs by their genuine crossing pairs \(02,12\) and the octagon by \(e\), and number the actual \(a\)-traversal \(0,1,2\) with sign \((+,+,-)\). There are genuine homeomorphisms of these **marked blocks**, not necessarily of a closed original:
\[
\begin{array}{l|l|l|l}
 &\text{traversal in }b&\text{true compressed ends}&\text{actual cuffs}\\\hline
 Q\text{ bank exchange}&012\to012&\text{swapped}&02,12,e\text{ fixed}\\
 Q\text{ bigon exchange}&012\to012&\text{fixed}&02\leftrightarrow12,\ e\text{ fixed}\\
 Q\text{ traversal exchange}&012\to021&\text{fixed}&02,12,e\text{ fixed}.
\end{array}
\]
The first two preserve the local three-dimensional orientation, and the third reverses it. For this statement "fixed" or "swapped" describes labelled target pieces, not a pointwise fixed subset. No assertion is made here that any individual operation extends across a specified complementary cap, or about the phase origins for any closed gluing.

## 1. Real ribbon maps, with exactly tracked old annular sides

Draw the actual selected graph on \(N\), with its **real** band labels \(a,b\), its signed four slots at each vertex, and their actual circuit orders. A notation \(a^\pm,b^\pm\) here means the outgoing/incoming darts of the respective oriented rim, not the signs of the local crossings. If \(E\) pairs the two ends of each real band and \(K\) is the positive cyclic successor on a true vertex disk, a ribbon isomorphism preserves \(E\) exactly; it conjugates \(K\) to the target \(K\) or \(K^{-1}\) depending on whether it preserves or reverses surface orientation. Such an isomorphism is realized by a true homeomorphism of the actual \(N\): map each vertex disk with its four designated attaching intervals in the corresponding cyclic order or its reversal, then each actual rectangular band respecting its two end intervals. These maps can be chosen product at the true cuff collars and carry the actual smoothed tracks \(a,b\) as simple curves. In particular the construction is not recognition of a graph or group without its oriented thickened bank.

- For the **bank exchange** in traversal \(012\), keep all three vertices and exchange the two names \(a,b\) on the darts, keeping outgoing versus incoming. Both actual edge circuits have this traversal, so it preserves \(E\). At each crossing it reverses the real vertex rotation. Each of the physical two-corner boundary circles consequently retains its vertex pair, and the octagon is the only remaining physical boundary circle. It swaps the actual \(a,b\) track classes.
- For the **bigon exchange** in traversal \(012\), swap the two positive vertices and fix \(2\); reverse the incoming and outgoing labels of **both** tracks. Both physical edges then match, as the vertex transposition reverses each original circuit. The simultaneous reversal of the two track directions preserves the oriented vertex rotation at these sign-preserving vertices. The physical bigon pairs \(02,12\) are exchanged, the octagon retained, and neither of the two track names is swapped.
- For the **traversal exchange**, keep the vertices fixed and retain the \(a\)-darts, but exchange each \(b\)-incoming dart with its \(b\)-outgoing mate. This matches each true \(b\)-edge of \(012\) with the same pair of vertices on \(021\), and reverses the actual local rotation at **every** sign, fixing the actual track names and all three named cuffs. The two signed mixed ribbon surfaces are compared by an orientation-reversing map, not by an orientation-preserving commuting map on paths.

In the standalone check the face successor in the positive reading convention is \(K E\). If vertex rotation is reversed, the direction of face reading is reversed too; in this convention the same transported band-side boundary is represented on the target by the dart image of \(E(d)\) rather than \(d\). Thus the check verifies the entire target cuff orbit, not just a match of unordered crossing counts. The two two-corner cuffs are independently identified by their genuine vertex pairs from the theta construction, and the unique eight-corner cuff by its orbit length.

## 2. Extension over the real opposite disk 2-handles

In the supplied local block thicken the actual selected \(N\) to \(N\times[-1,1]\); its real \(a\)-disk handle attaches along the annulus of \(a\) on one horizontal end, and its real \(b\)-disk handle attaches along the annulus of \(b\) on the other. The true cuffs on \(Q\) are the vertical circles times this interval, outside both handle attachments. This is precisely the physical marked local decomposition in the cited construction, which applies without the two retained meridian systems or the exterior pieces.

For the bank exchange use the first surface map times reversal of the interval. The actual annular handle feet are interchanged because the \(a,b\)-tracks are interchanged **and** their genuine horizontal ends are interchanged. For bigon or traversal exchange use the corresponding surface map times the identity on the interval. The actual annular feet now go to the same track types on the same ends. In each case the annular attaching maps are matched as homeomorphisms onto the real target annuli, not just by matching the core isotopy classes: the collars can be straightened on the underlying \(N\) maps or taken as their image collars. An annular map between the lateral walls of two genuine \(D^2\times I\) handles extends over those handles: on the two complementary circles fill in the two actual disk faces, respecting any indicated face interchange, and extend the resulting sphere homeomorphism over its ball. This includes any annulus shear, so does not silently change a relative handle framing. The two independent extensions give the reported physical homeomorphism of \(Q\), carrying the exact compressed pants and the actual labelled cuff annuli in the table. The orientation statements follow from the ribbon sign times the interval sign and agree with the extensions.

These local maps say nothing about where the old exterior arcs on the other side of the collars must be. If subsequently used in a gluing comparison, the indicated permutations concern the **real** end and cuff labels. Any adjustment of genuine collar phases or of the common direction in a comparison with a second compatible reference remains a separate marked gluing argument.

## 3. Standalone exact small ribbon check

The two orbit indices \(02,12\) are the ordered strings of the genuine unordered vertex pairs, and \(e\) is the length-eight orbit. Slot numbers at a vertex are \(a_{\rm out},a_{\rm in},b_{\rm out},b_{\rm in}\). This replays only the prescribed three maps and their actual boundary orbits.

~~~js
const need=(z,m)=>{if(!z)throw Error(m);};
function ribbon(B){
const K=Array(12),E=Array(12),F=[],face=new Map;
for(let v=0;v<3;v++){
const local=v===2?[0,3,1,2]:[0,2,1,3];
for(let k=0;k<4;k++)K[4*v+local[k]]=4*v+local[(k+1)%4];
}
for(const [circ,o,i] of [[[0,1,2],0,1],[B,2,3]])for(let j=0;j<3;j++){
const u=4*circ[j]+o,v=4*circ[(j+1)%3]+i;E[u]=v;E[v]=u;
}
for(let i=0;i<12;i++)if(!face.has(i)){
let j=i,S=[];do{need(!face.has(j),"face disjoint");face.set(j,F.length);S.push(j);j=K[E[j]];}while(j!==i);
F.push(S);
}
return {K,E,F,face,KI:K.map((_,i)=>K.indexOf(i))}
}
const r0=ribbon([0,1,2]),r1=ribbon([0,2,1]);
const witnesses=[
 {label:"exchange banks",A:r0,B:r0,v:[0,1,2],d:[2,3,0,1],orientation:-1},
 {label:"exchange bigons",A:r0,B:r0,v:[1,0,2],d:[1,0,3,2],orientation:1},
 {label:"exchange traversal orders",A:r0,B:r1,v:[0,1,2],d:[0,1,3,2],orientation:-1}
];
const out=[];
for(const w of witnesses){
 const {A,B,orientation}=w,map=i=>4*w.v[i>>2]+w.d[i%4];
 for(let i=0;i<12;i++){
 need(map(A.E[i])===B.E[map(i)],"physical edge involution");
 need(map(A.K[i])===(orientation===1?B.K:B.KI)[map(i)],"oriented physical vertex rotation");
 }
 const names=R=>R.F.map(C=>C.length===8?"e":[...new Set(C.map(i=>i>>2))].sort().join(""));
 const n1=names(A),n2=names(B);
 // Reversing orientation exchanges the two directed side conventions;
 // map(E d) rather than map(d) represents the same transported boundary side.
 const faceMap=A.F.map(C=>{
   const ix=C.map(d=>B.face.get(map(orientation===1?d:A.E[d])));
   need(ix.every(i=>i===ix[0]),"same marked boundary under transported side");
   return n2[ix[0]];
 });
 out.push([w.label,Object.fromEntries(n1.map((n,i)=>[n,faceMap[i]]))]);
}
return out;
~~~
