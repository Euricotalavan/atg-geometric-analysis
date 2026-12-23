# Low-distance original disks must hit every core of suitable genuine rosters many times

## 1. A portable punctured-disk distance bound with the actual markings

Let \(B\) be an actual genus-\(g\ge2\) handlebody with boundary \(\Sigma\). Let \(\mathcal L\) be a nonempty subfamily of disjoint actual separated cores as in the [original primitive-core atlas](poincare-r03-global-primitive-core-drilling-atlas-retains-genus-and-forces-hyperbolic-cusps-at-distance-three.md), §1, and let \(C=B\setminus\operatorname{int}\nu(\mathcal L)\) be its actual marked compressionbody. Assume the positive boundary is compressible; this holds for the all-depth roster, which retains \(g-1\) actual joining disks. For each original meridian rim \(b\in\mathcal D(B)\), define
\[
 w_{\mathcal L}(b)=
  \min_{\partial\Delta\,\simeq_\Sigma\,b}|\Delta\pitchfork\mathcal L|
\]
over genuine properly embedded meridian disks of \(B\) transverse to the fixed core family. Then in the original positive curve graph
\[
                   d_{\mathcal C^1(\Sigma)}(b,\mathcal D(C))
                   \ \le\ w_{\mathcal L}(b).
\]
No property of a closed ambient splitting is needed for this bound.

Choose a genuine disk \(\Delta\) attaining the minimum \(k\), which exists as the minimum of a nonempty collection of nonnegative integers after transverse perturbation. For its finitely many transverse intersections, choose the actual tube radii small enough that \(\Delta\) meets the tubes in precisely \(k\) small true meridian disks. Shrinking these true tubes does not change \(\mathcal D(C)\) viewed on \(\Sigma\): the difference is a marked product collar on each given torus, and a radial collar extension identifies the two exteriors rel \(\Sigma\). If \(k=0\), \(\Delta\) belongs to this actual \(C\), giving distance zero.

If \(k>0\), the actual punctured disk \(F=\Delta\cap C\) is a connected planar surface with the one original rim \(b\) on \(\Sigma\) and exactly \(k\) genuine rims on the negative tori. It is incompressible. In fact a compression disk in \(C\) has rim essential in \(F\) and interior disjoint from \(F\). Its rim cuts off the inner subdisk of the original \(\Delta\) not containing \(\partial\Delta\), and that subdisk contains at least one of the \(k\) core intersections; otherwise the rim bounds a disk already in \(F\). Replace precisely that inner subdisk by the compressing disk and round the corner. This gives an actual embedded disk with the **same** original boundary; its interior is disjoint from the old kept disk part off the surgery circle because the compressing disk lies in \(C\) and is disjoint from \(F\) away from its rim. The replacement avoids the true cores and strictly decreases \(k\), a contradiction.

The genuine irreducible compressionbody \(C\) has the compressible boundary component \(\Sigma\). Since \(F\) has cuffs on \(\Sigma\) and a distinct negative torus, it is not boundary-parallel, including when \(k=1\) and it is an annulus. It is therefore essential in the exact sense of [Scharlemann, Definition 2.2 and Proposition 2.5](https://arxiv.org/pdf/math/0410278#page=4), which need not assume boundary-incompressibility. It has no disk component; its unique old positive cuff cannot be one on a boundary-parallel annulus component. The proposition gives \(d(b,\mathcal D(C))\le1-\chi(F)=k\), as claimed.

## 2. A simultaneous uniform lower bound over the low-original-distance disk set

Now let \(M=A\cup_\Sigma B\) be a fixed actual strongly irreducible closed splitting as in the [all-depth genuine roster theorem](poincare-r03-a-fixed-separated-core-family-has-high-distance-at-every-proper-restoration-stage.md), §1. Use its two actual opposite motions and write \(K_{X,j,n}\subset X\), \(1\le j\le g\), for the resulting whole actual separated core family on each \(X=A,B\). For a \(B\)-core let \(C_{j,n}=B\setminus\operatorname{int}\nu K_{B,j,n}\) and use the unchanged original face \(\Sigma\). For each fixed original curve-graph threshold \(R\), every actual original \(B\)-disk rim \(b\) with \(d(\mathcal D(A),b)\le R\), even one chosen depending on \(n\), satisfies
\[
   w_{\{K_{B,j,n}\}}(b)
       \ \ge\ d(\mathcal D(A),\mathcal D(C_{j,n}))-R .
\]
Indeed the triangle inequality gives the right side as a lower bound for \(d(b,\mathcal D(C_{j,n}))\), and §1 turns it into a lower bound on the number of actual interior intersections for **any** genuine original disk with that rim. The minimum of the right sides over the \(g\) cores tends to infinity, at least linearly in \(n\), by the fixed-family orbit estimate with the full original \(A\)-disk set. Apply the same argument on the \(A\) side. In particular both disks of any actual opposite pair at distance at most \(R\) must meet **each** of their own \(g\) corresponding physical moved cores arbitrarily often, uniformly over such pairs. For \(R\) at least the fixed original distance the class of witnesses being bounded is nonempty.

The estimate is about transverse disk–core intersections in the actual interiors; it is not an algebraic winding number, a boundary curve intersection estimate, or a slope-length statement. It places no upper bound on disk–core intersections, does not create a pair below the original distance, and does not itself produce a common-kernel carrier.
