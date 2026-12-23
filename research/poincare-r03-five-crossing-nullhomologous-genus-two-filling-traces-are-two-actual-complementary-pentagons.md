# A five-crossing null-homologous genus-two filling trace has two actual complementary pentagons

Let an oriented immersed circle \(C\) on a closed oriented genus-two surface have five transverse ordinary double points, no other multiple points, and no shared edge intervals. Suppose its original integral class vanishes and its actual trace fills (every complementary component of a small trace ribbon is a disk). Two of its three genuine disk faces then have embedded five-edge boundaries, using every actual crossing once each. Their edges partition the trace, and viewed on the five crossing vertices these boundary cycles are complementary Hamiltonian pentagons: adjacency in one is distance two in the other. The cyclic tracing has just one visit order up to changing the start by one visit, a cyclic relabeling, and the mirror choice in the oriented local rotations.

If \(C\) is a closed smooth geodesic for an original smooth nonpositively curved metric, write \(L\) for its actual length and \(\sigma\) for the ordinary original surface systole. Then
\[
                                  L>\frac{10}{3}\sigma.
\]
The statement only addresses this five-contact filling case. It assumes no five-arc subdivision, no meridian ratios, and no choice of a metric with a short common-kernel loop.

## 1. The three actual height faces and the five-vertex phase permutation

The genuine ribbon has Euler characteristic \(-5\); capping its actual disk complements gives genus two, so it has exactly three boundary circuits. By the [integral ribbon height rule](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md), the four sectors at each crossing have heights \(h,h+1,h+1,h+2\). Since there are precisely three faces, their global heights, after one translation, are \(0,1,2\); the faces are real disk regions. Each oriented trace edge is either low, with bank heights \(0,1\), or high, with bank heights \(1,2\). Along any branch through a crossing, the edge type changes. At that same crossing the other branch changes in the opposite sense: in local coordinates with the two traversal directions rightwards and upwards, one increases and one decreases the bank-height pair. Choosing the initial visit accordingly, the edge leaving an even visit is low, the edge leaving an odd visit is high, and the two visits to any crossing have opposite parity.

Index the even visits by \(E_j\) and the odd visits by \(O_j\), in cyclic order \(E_0,O_0,E_1,O_1,\ldots,E_4,O_4\), with subscripts modulo five. The two visits to the \(j\)-th crossing are \(E_j,O_{\pi(j)}\) for a permutation \(\pi\). Denote by a plus or minus sign the outgoing dart in the positive or negative direction of the original traversal. The four real outgoing germs at that crossing have cyclic order
\[
             E_j^+,\quad O_{\pi(j)}^+,\quad E_j^-,\quad O_{\pi(j)}^- ,
\]
up to a simultaneous reversal of orientation or the choice of boundary-successor convention. One can check the cyclic order in the same local oriented coordinates with the even branch leaving on the low type and the odd branch leaving on the high type. Use this rotation and take the boundary successor to be rotation after edge inversion. Writing \(s(j)=j+1\), direct application gives the following true boundary permutations:
- on the darts \(E_j^+\), the successor has subscript \(\pi^{-1}(j)\);
- on the darts \(E_j^-\), its subscript is \(\pi^{-1}(j-1)\);
- the odd darts alternate signs, with \(O_k^+\mapsto O_{\pi(k+1)}^-\) and \(O_k^-\mapsto O_{\pi(k)}^+\), so the square on positive odd darts has subscript \(\pi^2s(k)\).

The first two lines trace the two extreme faces, each of which uses its edge type alone. The remaining darts trace the middle face. Reversing every local rotation preserves the physical boundary counts, or one may use the opposite convention throughout. Thus all three of \(\pi^{-1},\pi^{-1}s^{-1},\pi^2s\) are single 5-cycles.

For an exact finite check, \(\pi\) is itself a 5-cycle; simultaneous cyclic relabeling conjugates it by \(s\). The 24 possibilities have eight such orbits. One-line representative, orbit size, and cycle-length lists for the second and third permutations are:
\[
\begin{array}{c|r|c|c}
12340&1&5&5\\
12403&5&1,2,2&5\\
13042&5&5&1,1,3\\
14023&5&1,1,3&1,1,3\\
20413&5&1,1,3&1,2,2\\
23401&1&5&1,1,1,1,1\\
34012&1&5&5\\
40123&1&1,1,1,1,1&5
\end{array}
\]
Here is a reproducible check of the orbit roster and the two cycle lists.

~~~js
const v = [0,1,2,3,4];
function permutations(a) {
  return a.length === 0 ? [[]] :
    a.flatMap((x,i) => permutations(a.filter((_,j) => j !== i))
                       .map(q => [x,...q]));
}
function cycleLengths(p) {
  const seen = new Set(), lengths = [];
  for (const i of v) if (!seen.has(i)) {
    let j=i, length=0;
    do { seen.add(j); ++length; j=p[j]; } while (j !== i);
    lengths.push(length);
  }
  return lengths.sort((a,b) => a-b).join(",");
}
for (const pi of permutations(v)) {
  if (cycleLengths(pi) !== "5") continue;
  const key = pi.join("");
  const orbit = new Set(v.map(t => v.map(i =>
    (pi[(i+5-t)%5]+t)%5).join("")));
  if (key !== [...orbit].sort()[0]) continue;
  const inverse = v.map(i => pi.indexOf(i));
  console.log(key, orbit.size,
    cycleLengths(v.map(i => inverse[(i+4)%5])),
    cycleLengths(v.map(i => pi[pi[(i+1)%5]])));
}
~~~

Only \(\pi=s\) and \(\pi=s^3\) survive. The two extreme cycles on the actual vertices \(j\) then have steps \((-1,-2)\) or \((2,1)\), respectively, in cyclic numbering. Both are the claimed pair of complementary pentagons. Changing the temporal start from \(E_0\) to \(O_0\) replaces \(\pi\) by \(s^{-1}\pi^{-1}\), exchanging the two rows; this proves the stated tracing uniqueness with the signs already determined by the height sectors. Each extreme face has an embedded boundary because it visits each crossing vertex just once and each of its edges once.

## 2. The essential actual short loops survive the third face cap

Let \(D_\ell,D_h\) be the closures of the actual extreme disk faces. They are genuine embedded disks with disjoint interiors and disjoint edge banks, meeting at precisely the five crossing vertices. This is the literal cellular decomposition of the original surface obtained from the actual filling trace and its true complementary disk regions; the extreme face attaching circles are embeddings by §1. The union \(D_\ell\cup D_h\) already contains the whole trace. Remove a small open disk inside the third (middle) face. The remaining once-boundary genus-two surface retracts onto \(D_\ell\cup D_h\): radially retract the intervening annular part of that third cell to its outer attaching circuit, respecting the actual identifications on that outer circuit. Equivalently, the radial deformation descends from the attached annular mapping cylinder even if the middle attaching circuit repeats a vertex.

A loop joining two different crossing vertices \(j,k\) by an arc of \(D_\ell\) and returning by an arc of \(D_h\) is nonzero in homology of that union. Indeed the Mayer–Vietoris boundary map for the two disk subcomplexes is the isomorphism to reduced \(H_0\) of their five intersection points, and sends this loop to \([k]-[j]\). This persists in the original surface: capping the genuine single boundary of a compact oriented surface does not kill any first homology, since that boundary is already zero in its first homology.

For each of the five low pentagon edges, close its two endpoints by the two-edge path in the high pentagon. This is one of the actual essential loops just described. It has a true transverse corner at the intermediate high-face vertex: the adjacent high edges there are two different branches, because each straight passage of \(C\) changes height type. So its length is strictly greater than \(\sigma\), by rounding the corner in its essential class. Every high edge is used twice in these five routes, as one sees from the complementary pentagon steps or their cyclic symmetry. Putting \(L_\ell,L_h\) for the two actual edge-length sums gives \(L_\ell+2L_h>5\sigma\). Exchanging the two genuine faces gives \(2L_\ell+L_h>5\sigma\). Since their edges partition the old trace, \(L=L_\ell+L_h\), and addition yields \(3L>10\sigma\).
