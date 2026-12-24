# Every actual incompressible four-holed sphere hole in genus two has bounded disk projection

Let \(H\) be an actual genus-two handlebody with actual closed boundary \(\Sigma\), and let \(Y\subset\Sigma\) be a genuine essential four-holed sphere. Suppose \(Y\) is incompressible in \(H\) and a hole for its disk set: every actual essential \(H\)-meridian has nonempty subsurface projection to \(Y\). Then, in the genuine marked Farey graph,
\[
            \operatorname{diam}_{\mathcal C(Y)}\pi_Y(\mathcal D(H))<61.
\]
In particular this applies on both named banks to the cut-open four-holed sphere of every actual genus-two distance-three path with two distinct nonseparating middle rims. No simple connectivity, finite-group, or primitive-label hypothesis is needed.

## 1. The large-hole bundle would have an impossible base

Since the four actual rims are essential, every component of \(\overline{\Sigma\setminus Y}\) has nonpositive Euler characteristic. The total complementary Euler characteristic is zero, so the complement consists of exactly two annuli. The unspotted pair \((H,\Sigma)\) is the spotless pair needed for [Masur–Schleimer, Theorem 12.1, physical PDF p. 25, and its large-hole threshold in §12.14, p. 28](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=25). Use the same whole disk-set projection as their Definition 4.4, allowing all essential surgery frontiers. If the diameter is at least 61, their theorem supplies an actual embedded interval bundle \(T\to F\), with horizontal boundary in \(\Sigma\), one horizontal component precisely \(Y\), and base \(F\) supporting a pseudo-Anosov.

Use the connected bundle component supporting \(Y\); in the theorem it is the bundle over the connected base constructed in §12. If \(F\) is orientable, then orientability of the actual \(T\subset H\) makes its interval bundle a product. Its other horizontal surface would also be a four-holed sphere, with interior disjoint from \(Y\), and with all four rim circles essential in \(\Sigma\) by their [Remark 12.13, physical p. 28](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=28). It cannot fit into the complementary annuli: an embedded four-holed sphere in an annulus has an inessential rim there if all its boundary circles are considered in that annulus, since disjoint essential circles in an annulus cut it into annuli. Even if some two horizontal rims abut \(\partial Y\), a small inset preserves their essential classes and gives the same contradiction.

If \(F\) is nonorientable, the horizontal boundary of this orientable three-dimensional bundle is its connected orientation double cover. Each boundary circle of \(F\) has two boundary lifts. Hence \(F\) has two boundary circles and \(\chi(F)=\chi(Y)/2=-1\). It is the projective plane with two disks removed. But [Masur–Schleimer, Lemma 2.5, physical pp. 4–5](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=4) excludes a pseudo-Anosov on that surface: its Euler characteristic is \(-1\) and it is not the exceptional orientable once-punctured torus. This contradicts Theorem 12.1. The threshold 61 is therefore impossible.

## 2. The four-holed sphere of the actual shortest path

Let \(a,u,v,b\) be an actual length-three geodesic realizing the original handlebody distance, with \(a\in\mathcal D(A)\), \(b\in\mathcal D(B)\), and distinct nonseparating middle curves \(u,v\). The two disjoint actual nonparallel nonseparating curves \(u,v\) have connected complement in genus two. To see this, cut first at \(u\): a separating \(v\) in the resulting genus-one two-rim surface would have to place its \(u\)-scars on different sides (since it does not separate the original level). One side would then be an annulus, making \(v\) parallel to \(u\), a contradiction. Cutting both restores the genuine four-holed sphere \(Y\), and the only essential curve classes with empty projection to \(Y\) are the two actual annular core classes \(u,v\).

Shortestness gives the exact distances
\[
 d(\mathcal D(A),u)=d(\mathcal D(B),v)=1,\qquad
 d(\mathcal D(A),v)=d(\mathcal D(B),u)=2.
\]
For example a shorter distance from \(\mathcal D(A)\) to \(v\) would continue by the original last edge to \(b\) in fewer than three steps, and the other cases are the same. In particular neither rim is a meridian of either named bank, so \(Y\) is a hole for both. Offering an actual compressing disk for \(Y\) in \(A\) would give an essential old meridian missing \(v\), contrary to its distance two; in \(B\) use \(u\). Here essentiality of the test curve on the old surface follows because \(Y\) is a genuine essential cut level with only annular complements. Equivalently, Loop gives injection if stated in fundamental-group language. Section 1 now bounds the projections of both entire actual disk sets to the same old \(Y\).