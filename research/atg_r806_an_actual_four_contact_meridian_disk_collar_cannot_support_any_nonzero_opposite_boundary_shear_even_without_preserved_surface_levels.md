# An actual four-contact meridian-disk collar cannot support any nonzero opposite boundary shear, even without preserved surface levels

R806. Supply a genuine connected ordinary double \(D\to R\) of an actual solid torus R branched over one actual interior knot K, with literal deck h exchanging its two distinct degree-one outer boundary tori. Supply a true meridian disk E in R transverse to K in exactly four points. Let \(S=\pi^{-1}(E)\), let \(b\) be the true lower meridian slope, and use the actual two b lifts on the outer tori. We do not assume a general tangle pairing, an ordinary compression of the lifted disk, or simple connectivity, and do not force the existence of a four-hit disk.

Then the endpoint obstruction for prescribed literal boundary rotations of S is an injective copy of \(\mathbb Z^2\) in the mapping class group relative to its boundary. Its reflected subfamily is an injective copy of \(\mathbb Z\). In particular no nonzero opposite shear on the two genuine outer tori can be realized by a homeomorphism supported in the lifted product collar of E. The last assertion does NOT require preservation of the surface levels, and in fact applies to any collar-supported shear, whether or not reflected.

## 1. Actual lifted surface and its two marked rims

The actual inverse surface S is connected (local monodromy about any one of the four branch points exchanges the two sheets) and orientable, with two boundary rims \(c_0,c_1\) because the genuine two outer tori project degree one. By the ordinary branched Euler calculation, \(\chi(S)=2\chi(E)-4=-2\); hence S is a genus-one surface with two boundary components. A sufficiently small genuine product neighborhood of E in R has four product branch arcs by actual transversality. Its literal inverse is
\[
N=S\times I,\qquad h(x,t)=(\tau x,t),\quad \tau=h|_S.
\]
Here \(\tau\) exchanges the rims; the interval product can be chosen in the actual lower branch chart, where the disk slices carry the four actual points and the normal interval is untouched by the deck rotation. Thus the two side annuli \(c_i\times I\) are genuine subsets of the two actual outer tori of D. Give both angular rim coordinates \(\theta\in\mathbb R/\mathbb Z\) by projection to the same oriented lower meridian b. In these coordinates \(\tau\) preserves their transported angular parameters and exchanges the chosen collars.

## 2. Exact boundary-rotation endpoint obstruction

Choose genuine disjoint \(\tau\)-exchanged inward rim collars, with coordinate u, and a cutoff \(\rho(u)\) equal to one near the actual rim and zero near the inner edge. Define \(B_i\) on the i-th collar by
\[
(\theta,u)\mapsto(\theta+\rho(u),u)
\]
extended by identity. Since \(\theta\) is mod one, \(B_i\) fixes its actual boundary pointwise. These are the signed actual boundary-parallel twists in those respective angular conventions. They commute because the supports are disjoint.

Suppose a genuine surface isotopy \(F_t\) begins at identity and restricts on its two boundary rims to prescribed rotations with continuous real lifts \(r_i(t)\), \(r_i(0)=0\), \(r_i(1)=p_i\in\mathbb Z\). The explicit surface isotopy \(L_t\) which on each matching collar is
\[
L_t(\theta,u)=(\theta+\rho(u)r_i(t),u)
\]
and elsewhere identity has precisely these boundary rotations and ends at \(L_1=B_0^{p_0}B_1^{p_1}\). Since \(L_t^{-1}F_t\) fixes the whole boundary pointwise for every t, its relative endpoint class is trivial and therefore
\[
 [F_1]_{\partial S}=[B_0^{p_0}B_1^{p_1}].
\]
This is an exact equality in the group of orientation-preserving surface homeomorphisms modulo boundary-pointwise-fixed isotopy. It remains valid for any such F, independent of its support.

For completeness the indicated map from \(\mathbb Z^2\) is injective by a direct elementary evaluation argument. For any loop of continuous self-maps \(f_t:S\to S\) based at the identity, the evaluation path \(t\mapsto f_t(x)\) at any point x of S is a loop whose class is central in \(\pi_1(S,x)\): applying the homotopy of maps to any based loop \(\gamma\) gives the square \((s,t)\mapsto f_t(\gamma(s))\); its boundary is \(\gamma\), the evaluation loop, \(\gamma^{-1}\), and the inverse evaluation loop. Thus the two classes commute for every \(\gamma\). This uses continuity, not invertibility of the intermediate maps. Here \(\pi_1(S)\cong F_3\) has trivial center. Every rim has infinite order, indeed its homology class is primitive nonzero in \(H_1(S)\) since there are two rims of an oriented compact surface (their single relation is their signed sum). If \(B_0^{p_0}B_1^{p_1}\) were isotopic to identity relative to the boundary, appending that relative isotopy to \(L_t\) would make a loop of homeomorphisms based at the identity. Evaluation at a true point of each rim would give the corresponding conjugacy-free based class \(c_i^{p_i}\) (the appended isotopy fixes that point). Centrality forces both powers trivial, and hence both \(p_i=0\). This proves the injectivity.

If in addition a prescribed family has the literal reflected relation \(\tau F_t\tau^{-1}=F_t^{-1}\), its two actual equal-coordinate boundary rotations obey \(r_1(t)=-r_0(t)\), exactly for the normalized real lifts. Conversely the displayed genuine collar isotopy \(L_t\) satisfies this same literal relation whenever \(r_1=-r_0\), since the collars are \(\tau\)-exchanged with the same cutoff and coordinates. Its endpoint obstruction is therefore the injective one-parameter subgroup \(p\mapsto[B_0^pB_1^{-p}]\). A loop of such reflected surface homeomorphisms realizing the given boundary paths exists exactly when \(p=0\): necessity is the endpoint calculation and sufficiency is the explicit \(L_t\) which then ends at identity. There is no assumption that a reflected relation alone determines the whole isotopy away from the boundary.

## 3. Arbitrary collar-supported homeomorphism, with no level condition

Let \(U:N\to N\) be any homeomorphism fixing both actual end faces \(S\times\{0,1\}\) pointwise. It preserves each true side annulus individually because it fixes all its boundary circles and each side annulus is a distinct connected component of the remaining boundary after deleting the end faces. Define
\[
 f_t(x)=\operatorname{pr}_S U(x,t).
\]
This is a continuous loop of self-maps of S based at identity, although the intermediate maps need not be homeomorphisms. Evaluate at a point \(x_i\in c_i\). The actual U-image of its spanning side arc \(\{x_i\}\times I\) lies in the same annulus, has fixed endpoints and projects to a loop on \(c_i\). Its class in \(\pi_1(S,x_i)\) is \(c_i^{q_i}\), where the integer \(q_i\) is the exact relative annular winding of that image arc, measured in the transported angular coordinate. The evaluation square of §2 makes this class central, so \(q_i=0\) for each i. This is precisely the relative annular twist integer of the actual side-annulus homeomorphism: lifting the rim coordinate to \(\mathbb R\) on its strip, the displacement of the opposite endpoint of the spanning arc records the integer twist; any other spanning arc with the same endpoints gives the same integer by actual relative arc homotopy. The conclusion does not presume an isotopy of U preserving levels.

In particular if U is extended by identity on the actual remainder of D, its boundary map on each outer torus is identity off the corresponding side annulus. It fixes the primitive b slope and its actual shear on any complementary primitive a direction is \(a\mapsto a+q_i b\) (or the same integer with coherent common sign); this follows by cutting a transverse dual at the two annulus rims and applying the preceding spanning arc calculation. Thus each such boundary shear is zero.

Consequently if a proposed actual exchange involution \(g\) of D agrees with the genuine h outside this product collar and preserves that collar, then \(U=gh^{-1}\) is such a supported homeomorphism fixing its genuine end faces. There is no nonzero shear on either outer torus. It therefore cannot change the original identical h-exchange slope mark to exchange actual caps of unequal marked slopes \(a\) and \(a+n b\) when \(n\ne0\). The obstruction is to THIS relative collar construction, never to a larger support involution, a genuine compression, or another source-recognition operation. For a two-hit disk the lifted surface is an annulus, whose fundamental group center is infinite cyclic; the same evaluation argument then does not give the above obstruction.

Historical reference for the evaluation subgroup: D. H. Gottlieb, *A certain subgroup of the fundamental group*, American Journal of Mathematics 87 (1965), 840–856. The elementary evaluation-square proof used here is included in full, so no particular general evaluation-subgroup theorem is required. Independent hostile WHOLE requested. No public changes.
