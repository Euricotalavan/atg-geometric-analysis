# A finite-index component of an actual opposite-pair seam has only two possible index types

## 1. The restriction for arbitrary complementary components

Supply an actual strongly irreducible Heegaard splitting \(Y=A\cup_\Sigma B\) of an oriented integral homology sphere, of genus \(g\ge3\), with two genuine nonseparating opposite meridian disks of rims \(a,b\) meeting in \(n>0\) actual transverse contacts. Use the actual connected regular neighbourhood \(N\) of their two rims. Do not assume that its actual complement is connected, or that \(N\) is planar. Let \(S_0\) be any one nondisk component of \(\overline{\Sigma\setminus N}\). Its group injects into each actual cut-back handlebody. In either actual bank, a finite index of this subgroup must be one or two.

If the index equals two, then all of the following hold:
* \(n\) is odd and at least three;
* the actual complement of \(S_0\) in the boundary of that cut-back bank is a single annulus containing both genuine scars;
* the other complementary components of the original \(N\) are exactly \(n-2\) disks;
* the actual complement of \(S_0\) on the original level is a genus-one surface with two boundary circles containing both selected rims.

In particular for **even** \(n\) no such nondisk seam component can have index two in either actual bank. This allows index one for an individual seam component, and does not claim occurrence of the remaining index-two geometry. The connected-case index-one obstruction is separate.

## 2. Actual boundary and rank

Use the \(a\)-bank; the other proof exchanges \(a,b\). Cut the original bank along its chosen nonseparating disk to give the genuine genus-\(h=g-1\) handlebody \(H\), with two indicated scars and free group \(F\) of rank \(h\). The specified nondisk \(S_0\) is an actual embedded boundary subsurface of \(H\). Its cuffs are essential on \(\Sigma\). If it has more than one cuff, cutting any one of them leaves the connected \(N\) and \(S_0\) still joined through other cuffs. All other complementary components likewise remain attached to \(N\); thus that cuff is nonseparating in \(\Sigma\). If it has just one cuff, it separates off \(S_0\), which is not a disk, from the other connected side containing the two actual essential rims; neither side is a disk. Any essential simple loop of \(S_0\) therefore also is essential on the full level. A compression of \(S_0\) within \(H\) stays an essential disk after the original selected handle is restored, disjoint from \(b\) on the actual original level. Strong irreducibility and the relative Loop Theorem give the injection \(K=\pi_1(S_0)\hookrightarrow F\), just as for the [connected nondisk seam](poincare-r03-a-connected-nondisk-opposite-pair-seam-has-only-one-possible-finite-index-at-three-or-more-contacts.md).

In particular every actual cuff of \(S_0\) is nontrivial in \(F\), since the surface is connected, orientable with nonempty boundary, and not a disk. Let \(T=\overline{\partial H\setminus S_0}\). Every component of this compact surface has nonempty boundary, and none is a disk (its boundary cuff would be trivial in \(F\)). Thus \(\chi(T)\le0\), giving
\[
 \chi(S_0)=2-2h-\chi(T)\ge2-2h,\qquad
 {\rm rk}\,K\le2h-1.
\]
If \(d=[F:K]\) were finite the Schreier formula \({\rm rk}\,K=1+d(h-1)\) and \(h\ge2\) force \(d\le2\). Equality forces \(\chi(T)=0\), hence every component of \(T\) is an annulus.

There are at most two such components. More explicitly, on cutting the actual selected \(a\)-rim and capping the resulting circles with its true scars, the portion of \(\partial H\) corresponding to \(N\) becomes the two scar disks (with extended collars) joined by the \(n\) actual bands following successive \(b\)-intervals. Each band joins its two appropriate true scar sides, possibly the same one. The description follows by taking a narrow annulus about \(a\) and the \(n\) strips of \(b\) outside it and absorbing the two annulus halves into the two disk scars. Call that actual two-vertex banded surface \(N'\). Every component of \(N'\) contains a scar. The whole \(T\) is \(N'\) together with all other actual components of \(\overline{\Sigma\setminus N}\), attached along their true boundary cuffs. Each such component is attached to \(N'\), since every one of its cuffs is a boundary circle of \(N\), unchanged by cutting and capping \(a\). Consequently every component of \(T\) contains a scar, so there can be one or two annuli only in the index-two case.

## 3. The mod-two index-two obstruction

Suppose \(d=2\). Let \(\tau\) be the involution of \(H_1(K;\mathbb F_2)\) induced by conjugation by any element of \(F\setminus K\). In the index-two Schreier basis \(t^2,a_j,ta_jt^{-1}\) used in the [elementary index-two calculation](poincare-r03-the-genuine-connected-round-seam-has-infinite-index-in-every-old-bank-of-an-integral-homology-sphere.md), the involution fixes the first class and swaps each pair of the others. Thus
\[
 H_1(K;\mathbb F_2)^\tau\longrightarrow H_1(F;\mathbb F_2)
 \quad\hbox{is the zero map}.                                             \tag{1}
\]
Here and below actual cuff classes are based in \(S_0\); changing access paths within \(S_0\) does not change these classes.

If \(T\) is a single annulus, it joins the two genuine boundary circles \(c_0,c_1\) of \(S_0\). The true transverse spanning path of this annulus, based by paths in \(S_0\), conjugates their group elements, up to their directions. Its element must lie outside \(K\): the actual boundary \(\partial H=S_0\cup T\) has group generated by the actual seam group and the additional transverse span (choose access paths in the connected \(S_0\)), and \(\pi_1(\partial H)\to F\) is onto for a handlebody. Because \(K\) has index two, this span represents the odd coset. It follows that \(\tau[c_0]=[c_1]\) over \(\mathbb F_2\). The total oriented boundary relation of the two-boundary \(S_0\) makes these two classes equal. Thus the actual annular core lies in the image of the fixed subspace, so is zero in \(H_1(F;\mathbb F_2)\) by (1).

For even \(n\), cut \(b\) at all its actual crossings of \(a\). The successive physical subarcs of \(b\) are the bands in \(T\), and each of the two genuine scars contains exactly \(n\) endpoints. If \(n\) is even, pair those endpoints in each respective scar by chains over \(\mathbb F_2\) (no embeddedness of these closing chains is required). The resulting actual mod-two 1-cycle lies wholly in the annulus \(T\). Its class maps to zero in \(H_1(H;\mathbb F_2)\) by the preceding annular calculation. Extend \(D_A\) to a genuine complete meridian disk system of the original bank, with the remaining disks disjoint from the selected one. Those retained rims miss both scars after cutting, and the true closed cycle thus has exactly the retained mod-two intersection row of \(b\). The selected \(a\)-entry is \(n=0\) modulo two. Since \(Y\) is an integral homology sphere, the signed complete old Heegaard intersection matrix is unimodular and the full row of the genuine opposite nonseparating meridian \(b\), extended to a complete opposite system, is nonzero modulo two. This contradicts vanishing of all the retained entries. For a single annulus, index two therefore forces odd \(n\).

If \(T\) has two annuli, label the four true cuffs \(c_0,c_1,c_2,c_3\) so each adjacent pair \((0,1),(2,3)\) belongs to one annulus. The actual transverse spans of both annuli are odd elements of \(F\): otherwise their conjugacy identities would equate a pair of distinct classes of \(H_1(K;\mathbb F_2)\), which is impossible since the four boundary classes of nondisk connected \(S_0\) have only their one total relation. Hence \(\tau[c_0]=[c_1]\), \(\tau[c_2]=[c_3]\), and
\[
                  (1+\tau)([c_0]+[c_2])=0 .
\]
By (1) the sum of the actual two annular core classes maps to zero in \(H_1(F;\mathbb F_2)\).

Each of these two annuli contains precisely one true scar. Undoing the actual surgery along \(a\), by removing the two interior scar disks and restoring the actual joining annulus about \(a\), gives a connected planar four-boundary surface \(P_0=\overline{\Sigma\setminus S_0}\) containing both actual \(a,b\). This surface is the two original annuli joined along their punctures, so its four cuffs are precisely the four marked cuffs. As a simple closed curve in this actual four-holed sphere, \(b\) must be essential and not boundary parallel there; a disk-bounding curve would not be a meridian rim on \(\Sigma\), and a boundary-parallel curve would isotope off \(a\) within this sphere, providing an actual weak pair. Thus it separates two of the four cuffs from the other two. Over \(\mathbb F_2\) its class in \(H_1(P_0)\) is the sum of those two actual cuff classes. Their retained images are either two copies of the same annular core, hence zero, or the two different annular cores, whose sum is zero by (1). The selected \(a\)-entry is also zero modulo two, since two closed curves on a planar orientable surface have algebraic intersection zero. Equivalently every chosen retained disk intersection of \(b\) is the sum of its intersections with those two actual cuffs, which lie on the old cut-back boundary off the scars. The full mod-two row again vanishes, contradicting the unimodular actual Heegaard matrix. Hence the two-annulus possibility cannot occur at index two in a genuine strong chart.

## 4. The exact residual odd region

We are left with one actual annulus \(T\) and odd \(n\). In the even-endpoint pairing argument above no pairing was available in the odd case, and it is not asserted to force a further contradiction.

Odd \(n\) implies that at least one actual \(b\)-interval connects the two scar disks: if all bands began and ended on the same scar, their two endpoint counts would each be even. The actual two-vertex banded surface \(N'\) is therefore connected. Every other nondisk seam component \(S_j\) is an actual subsurface of the annulus \(T\). By exactly the cuff-essentiality and strong-injection proof of §2, all its genuine cuffs are nontrivial in \(H\), hence essential in \(T\). An embedded connected orientable subsurface of an annulus with only essential cuff boundaries is itself an annulus (disjoint essential circles in the annulus are nested parallel core curves). Such a subsurface \(S_j\) would separate \(T\) into two sides adjacent to its distinct boundary circles. Both sides meet \(N'\) along their corresponding true cuff, because the cuff is incident to the original \(N\). This contradicts connectedness of \(N'\), which misses the interior of \(S_j\). Thus all other actual complementary components of \(N\) are disks.

Finally \(\chi(N)=-n\), and the index-two equality gives \(\chi(S_0)=2-2h=4-2g\). From the actual circle-boundary gluing on \(\Sigma\), the Euler-characteristic sum of the other components is
\[
                (2-2g+n)-(4-2g)=n-2 .
\]
Hence the other components number exactly \(n-2\), in particular \(n\ge2\), so odd \(n\) is at least three. When undoing the selected cut on the single annular \(T\), its two interior scar disks are removed and the genuine joining annulus about \(a\) is restored. The result has its same two original cuffs and Euler characteristic \(-2\), and is connected, so is the actual two-boundary genus-one \(P_0=\overline{\Sigma\setminus S_0}\). It contains the genuine original \(a,b\). This completes the claimed necessary geometry.

No conclusion about index-one individual components or existence of the residual odd two-boundary genus-one chart follows from the proof.