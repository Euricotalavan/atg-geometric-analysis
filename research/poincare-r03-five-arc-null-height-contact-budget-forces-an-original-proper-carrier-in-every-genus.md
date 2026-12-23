# Five short arcs already force a proper original carrier in every genus

Use the actual strongly irreducible integral-homology-sphere Heegaard splitting of genus \(g\ge2\), its nontrivial common kernel \(K\), and any smooth nonpositively curved marked metric on the old surface \(\Sigma\), as in the [native five-arc theorem](poincare-r03-five-arc-systolic-contact-budget-forces-an-actual-original-proper-carrier.md). Write \(L\) for the actual common-kernel systole length and \(\sigma\) for the ordinary systole of the original \(\Sigma\), with no kernel restriction. If \(L\le 5\sigma/2\), the projection of any chosen common-kernel systole is carried, after the same small contact perturbation, by a true proper essential subsurface of \(\Sigma\) that contains genuine original meridians on both sides. In particular the original disk distance is at most two. **No meridian systole ratio is needed.** No such metric, disjoint opposite pair, or genus decrease is asserted.

## 1. What is left after the ordinary short-arc and height bounds

Divide the actual projected systole \(C\) into five equal cyclic parameter arcs, choosing the start to avoid the finite crossing visits. By the cited short-arc argument, each arc is embedded, no cyclically adjacent pair has a further contact, and each of the five nonadjacent pairs meets at most once. Write \(q\) for the number of unordered transverse parameter pairs. Thus \(q\le5\). The contact perturbation, if needed, gives precisely \(q\) ordinary double crossings without changing the actual class. Strong irreducibility excludes \(q=0\), since an essential embedded common kernel curve would bound a true disk on each side.

The common-kernel curve has zero original integral homology by the two coordinate Mayer–Vietoris isomorphism in the integral homology sphere. The [null-homology ribbon height theorem](poincare-r03-null-homologous-trace-height-gives-a-genus-one-carrier-at-four-actual-contacts.md), §1, says the genuine ribbon has at least three actual boundary circuits. If adjoining all true disk components on its exterior yields the entire \(\Sigma\), the ribbon has genus \(g\) and \(2g+b=2+q\), where \(b\ge3\). In particular \(q\ge2g+1\). Thus the only remaining possibility for failure of a proper carrier is \(g=2,q=5,b=3\).

In precisely that case every one of the five nonadjacent arc pairs meets once. There is no multiple projected point: a triple would occupy three distinct arcs since each is embedded, and all three pairs of these arcs would have to be nonadjacent. The graph of nonadjacent pairs on a cyclic set of five arcs is a chordless 5-cycle, with no such triple. All ten contact visits are therefore distinct in the original parametrization.

## 2. Exact five-arc ribbon check and the final length obstruction

Number the five real arcs \(0,\dots,4\) in cyclic order and give label \(i\) to the crossing of arcs \(i\) and \(i+2\bmod5\). Each arc \(i\) has the two visits with labels \(i\) and \(i+3\bmod5\), in one of their two orders. At each crossing the two tangent branches alternate; their directed germs give the two possible local oriented cyclic rotations. The following short exhaustive check covers the \(2^5\) orders and \(2^5\) rotations. It returns precisely the following two mirror candidates with three boundary circuits and a consistent integral ribbon height:
\[
                (3,0,4,1,0,2,1,3,2,4)
\]
in both cases for the entire cyclic list of contact visits. The corresponding order mask is \(31\), and the rotation masks are \(7,24\). They need not be realizable by a shortest curve; they are the only remaining ribbon codes under the stated hypotheses.

For reproducibility, dart \(2j\) follows the oriented curve from visit \(j\) to visit \(j+1\); dart \(2j+1\) leaves it toward visit \(j-1\). Apply edge reversal and then the local cyclic rotation to get the boundary successor. Height on the two face banks of each oriented edge differs by the same one, because the oriented curve traverses every edge exactly once. Switching all height signs would instead use the opposite convention and changes no result. Distinct graph circuits are actual boundary components of the ribbon.

~~~js
const survivors = [];
const flip = d => (d + (d % 2 === 0 ? 3 : 17)) % 20;
for (let orderMask = 0; orderMask < 32; ++orderMask) {
  const visit = [];
  for (let i = 0; i < 5; ++i) {
    const pair = [i, (i + 3) % 5];
    if ((orderMask >> i) & 1) pair.reverse();
    visit.push(...pair);
  }
  const ends = Array.from({length: 5}, () => []);
  visit.forEach((label, i) => ends[label].push(i));
  for (let rotationMask = 0; rotationMask < 32; ++rotationMask) {
    const rotate = Array(20);
    for (let k = 0; k < 5; ++k) {
      const [i, j] = ends[k];
      const order = (rotationMask >> k) & 1
        ? [2*i, 2*j+1, 2*i+1, 2*j]
        : [2*i, 2*j, 2*i+1, 2*j+1];
      order.forEach((d, l) => rotate[d] = order[(l+1)%4]);
    }
    const face = Array(20).fill(-1);
    let b = 0;
    for (let d = 0; d < 20; ++d) if (face[d] < 0) {
      let e = d;
      do {
        face[e] = b;
        e = rotate[flip(e)];
      } while (e !== d);
      ++b;
    }
    if (b !== 3) continue;
    const height = Array(b).fill(null);
    height[0] = 0;
    let changed = true, consistent = true;
    while (changed) {
      changed = false;
      for (let d = 0; d < 20; d += 2) {
        const left = face[d], right = face[flip(d)];
        const h = height[left], k = height[right];
        if (h !== null && k !== null && h-k !== 1) consistent = false;
        if (h !== null && k === null) {
          height[right] = h-1;
          changed = true;
        }
        if (h === null && k !== null) {
          height[left] = k+1;
          changed = true;
        }
      }
    }
    if (height.some(h => h === null)) throw Error("disconnected face adjacency");
    if (consistent) survivors.push({orderMask, rotationMask, visit});
  }
}
console.log(JSON.stringify(survivors));
// [{"orderMask":31,"rotationMask":7,"visit":[3,0,4,1,0,2,1,3,2,4]},
//  {"orderMask":31,"rotationMask":24,"visit":[3,0,4,1,0,2,1,3,2,4]}]
~~~

In this remaining visit list, the positive parameter interval from each odd-indexed visit \(1,3,5,7,9\) to the visit three positions later modulo ten is an actual closed original subarc at one of the five crossings. Each is nontrivial in \(\Sigma\): if null-homotopic, its positive geodesic segment would lift with coincident endpoints to the CAT(0) universal cover. It has an actual transverse corner at the crossing on closure, so that corner can be rounded in its class to give a strictly shorter loop. Consequently each original subarc has length strictly greater than \(\sigma\).

The sum of these five actual subarc lengths counts each cyclic edge leaving an odd-indexed visit twice and each edge leaving an even-indexed visit once. It is at most \(2L\le5\sigma\), contradicting their five strict lower bounds. This comparison is made with the original smooth geodesic itself, not the short-contact perturbation; no perturbation was needed in the five-contact graph.

Thus the actual ribbon, after capping only genuine exterior disks, is proper. As in the [native five-arc theorem](poincare-r03-five-arc-systolic-contact-budget-forces-an-actual-original-proper-carrier.md), §2, its remaining boundary is nonempty and essential in the original \(\Sigma\): a rim bounding a disk toward the connected ribbon would place its essential common-kernel loop in that disk, and the exterior disk rims have already been capped. Relative Loop on each original handlebody supplies an essential meridian supported in its interior. A real essential rim is disjoint from both opposite meridians, giving original distance at most two.
