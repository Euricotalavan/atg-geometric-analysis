# A connected nondisk opposite-pair seam has only one possible finite index at three or more contacts

Supply an actual strongly irreducible genus-\(g\ge3\) Heegaard splitting of an oriented integral homology sphere and two genuine nonseparating opposite meridian disks whose transverse rims meet in \(n\ge3\) physical contacts. Use their actual connected regular neighbourhood \(N\) on the level and assume that its actual complementary closure \(S\) is connected and is not a disk. The neighbourhood \(N\) is not required to be planar. The genuine \(\pi_1(S)\) injects into each actual old handlebody obtained by cutting its original bank on the selected nonseparating disk.

If this injection into either cut-back bank has finite index, necessarily
\[
                         n=g,\qquad \text{index}=1.
\]
Thus for every \(n\ge3\) with \(n\ne g\) the actual seam group has infinite index in both old banks. At \(n=g\) the rank calculation allows index one; it does not assert that this exception exists or is impossible. The result includes an annular \(S\); no nonabelian seam hypothesis is needed. It does not assert existence of a connected complementary nondisk comparison on an arbitrary splitting.

## Proof

The actual regular neighbourhood \(N\) retracts onto the connected embedded union of the selected rims. This graph has its \(n\) physical crossings as vertices and \(2n\) successive rim intervals as edges, hence \(\chi(N)=-n\). The true complement \(S\) is glued to it along all their common boundary circles, so
\[
              \chi(S)=\chi(\Sigma)-\chi(N)=2-2g+n .
\]
Since \(S\) is a connected orientable surface with nonempty boundary,
\[
                   \operatorname{rk}\pi_1(S)=1-\chi(S)=2g-n-1 .
\]
The old banks, cut along the two respective actual nonseparating disks, have genus \(g-1\) and free group rank \(g-1\). These counts do not depend on how much genus the original neighbourhood carried. In the annulus case the displayed surface rank is one, as usual; the assumption of nondisk excludes rank zero.

The actual cuff circles are essential on the original level. When there is more than one cuff, cutting the level along one cuff leaves the actual connected \(N,S\) still joined through the others, so each is nonseparating. When there is just one cuff, it separates the level into \(N,S\). The first cannot be a disk since it contains both actual essential selected meridian rims, and the second is not a disk by hypothesis. Thus that one cuff is essential as well. Every loop essential in \(S\) remains essential on the original level: a level disk bounded by its representative cannot contain any of these essential disjoint cuffs, and would lie in \(S\). As in the [actual opposite two-contact injection proof](poincare-r03-the-genuine-connected-round-seam-has-infinite-index-in-every-old-bank-of-an-integral-homology-sphere.md), a genuine compression of \(S\) within either cut-back bank remains a meridian disk when its own original selected handle is restored, with boundary disjoint from the actual opposite selected rim, which is contained in \(N\). This would be a weak pair on the actual given level. Strong irreducibility excludes it, and the relative Loop Theorem gives the two genuine injections. This proves injection of the whole complementary seam, without asserting injection of any individual cut-open patch in the old boundary.

If an index \(d\) of one of these images in its old bank group were finite, the Schreier formula would give
\[
       1+d(g-2)=2g-n-1,\qquad d=2-\frac{n-2}{g-2}.
\]
Here \(g\ge3\) and \(n\ge3\), so this number is strictly less than two. Being a positive integer it must equal one, equivalent to \(n=g\). This proves the complete finite-index necessity claimed. In particular if \(n<g\) the displayed ratio is strictly between one and two, and if \(n>g\) it is below one. In the actual annular case \(n=2g-2\) the ratio is zero, still excluding every positive finite index. Nothing about the topology of an index-one old bank follows from this Euler and subgroup count.

For the omitted \(n=2\) case, Euler alone gives candidate index two regardless of whether \(N\) is planar. When the two actual crossing signs are opposite, so \(N\) is planar, the [elementary index-two Schreier obstruction](poincare-r03-the-genuine-connected-round-seam-has-infinite-index-in-every-old-bank-of-an-integral-homology-sphere.md) excludes that index on either bank. In particular all genuine connected planar comparisons are already covered by the [planar infinite-index theorem](poincare-r03-every-actual-connected-planar-opposite-disk-seam-has-infinite-index-and-an-outside-commensurator-step.md), as their genus and contact counts satisfy \(g\ge n+1\). No index exclusion for the nonplanar two-contact case, or for disconnected complementary surfaces, is claimed by this argument.