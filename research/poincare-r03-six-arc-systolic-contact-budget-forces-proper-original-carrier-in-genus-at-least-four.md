# Six short systolic arcs force a proper original carrier in genus at least four

## 1. The actual borderline graph and forced rotations

Use the actual strongly irreducible integral-homology-sphere Heegaard splitting, with nontrivial common kernel and any smooth nonpositively curved metric on its original surface. Let \(L\) be the genuine common-kernel systole and \(\sigma\) the ordinary original surface systole. If \(g\ge4\) and \(L\le3\sigma\), there is an actual proper essential subsurface supporting a genuine original meridian on each side, and the original Heegaard distance is at most two. No meridian systolic ratio, disjoint opposite pair, or metric forcing is asserted.

Indeed [the short-arc budget](poincare-r03-five-arc-systolic-contact-budget-forces-an-actual-original-proper-carrier.md), §1, divides the real projected systole cyclically into six equal arcs of length \(L/6\le\sigma/2\), with actual seam parameters away from crossing visits. An arc is embedded, adjacent arcs do not otherwise meet, and each of the nine nonadjacent pairs intersects at most once, giving at most nine unordered parameter contacts \(q\). If there are multiple image points, perturb them in their actual small disjoint charts as in that proof. Each original pair is retained as one transverse double, with its two parameters in the interiors of their two original arcs; no crossing is added, and the perturbed class is the same. Thus the actual resulting ribbon has \(q\) double vertices. If its capping by actual exterior disks gives the entire original \(\Sigma\), its genus is \(g\) and its \(b\) actual boundary circuits satisfy \(q=2g+b-2\). The [integral null-homology trace heights](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md), §1, give \(b\ge3\), since the original common kernel has zero integral homology. Hence for \(g\ge5\) filling is excluded, and in genus four the only remaining possibility is \(q=9,b=3\).

In that putative case all nine nonadjacent pairs occur, so each named arc has three visits in some order. With exactly three actual boundary circuits, the height values globally are \(H,H+1,H+2\), because a single transverse crossing already forces three distinct values and every crossing uses the same three. Every physical oriented graph edge therefore has either low bank pair \(H+1,H\) or high bank pair \(H+2,H+1\) (left, right). At each visit the edge level switches. In oriented local coordinates with the two original tangent directions pointing east and north, the sector values in cyclic order \((\mathrm{NE},\mathrm{NW},\mathrm{SW},\mathrm{SE})\) are \((H+1,H+2,H+1,H)\). Thus the east-going visit enters on a high edge and leaves on a low one, while the north-going visit enters low and leaves high. If the two oriented tangents have the other order, exchange the names of the two visits; the conclusions are unchanged. Consequently edge level alternates along the whole cyclic list of 18 oriented visits, and the two visits of each crossing have opposite parity. Choose even outgoing edges low; the other choice reverses all crossing rotations and cannot change the number of actual boundary circuits. At first visit \(i\) and second visit \(j\), with forward dart \(2i\) and backward dart \(2i+1\), the actual local rotation is
\[
 [2i,2j,2i+1,2j+1]\quad(i\text{ even}),\qquad
 [2i,2j+1,2i+1,2j]\quad(i\text{ odd}).
\]
This follows from the physical sector pattern above. It is a necessary rotation pattern for the three-height case, not a general orientation assignment to arbitrary projected curves.

## 2. Reproducible finite ribbon check

The following check runs all \(6^6\) orders of the three true visits of every arc. The bank succession is edge reversal followed by the actual crossing rotation, and its cycles count the genuine boundary circuits.

~~~js
const pairs = [], lists = Array.from({length: 6}, () => []);
for (let i=0;i<6;i++) for (let j=i+1;j<6;j++)
  if (j-i!==1 && j-i!==5) {
    lists[i].push(pairs.length); lists[j].push(pairs.length); pairs.push([i,j]);
  }
const perm = a => a.length ? a.flatMap((x,i) =>
  perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])) : [[]];
const orders=lists.map(perm), rev=d=>(d+(d%2===0?3:33))%36;
const counts={}; let parity=0;
function scan(w,i) {
  if (i<6) { for (const a of orders[i]) scan([...w,...a],i+1); return; }
  const ends=pairs.map((_,k)=>[w.indexOf(k),w.lastIndexOf(k)]);
  if (ends.some(([i,j])=>(i-j)%2===0)) return;
  parity++;
  const rot=[];
  for (const [i,j] of ends) {
    const a=i%2?[2*i,2*j+1,2*i+1,2*j]:[2*i,2*j,2*i+1,2*j+1];
    a.forEach((d,k)=>rot[d]=a[(k+1)%4]);
  }
  const used=new Set(); let b=0;
  for (let d=0;d<36;d++) if (!used.has(d)) {
    let e=d; do { used.add(e); e=rot[rev(e)]; } while(e!==d);
    b++;
  }
  counts[b]=(counts[b]??0)+1;
}
scan([],0);
console.log(parity,counts);
// 256 { '5': 104, '7': 138, '9': 12, '11': 2 }
~~~

There is no three-boundary candidate. Thus the true regular ribbon after adding only genuine exterior disks gives a proper subsurface. Its remaining rims are essential, because an inessential rim on the ribbon side would put the contained essential kernel loop in a disk, and all actual disk components on the other side were already added. The relative Loop Theorem supplies actual original \(A\)- and \(B\)-meridians in its interior, as in the short-arc theorem. A real rim of the subsurface is disjoint from both, giving original distance at most two. This proof only addresses the stated six-arc regime and genus range.
