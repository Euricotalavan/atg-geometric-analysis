# Exact opposite-meridian angle target from the relative filling area barrier

**Status:** independently reviewed exact metric inequalities. No existence of a favorable metric is assumed.

This is a geometric **selection test**, not an existence assertion for a favorable marked metric. It uses neither a lower-crossing numerical experiment nor any recognition of the original 3-manifold. It gives exact necessary inequalities for *each actual crossing* of any pair of opposite disk geodesics on a minimal carrier, and explicit thresholds below which a true commutator descends to a smaller carrier.

## 1. Exact K witness at a true crossing

Let \(u,v\) be essential simple geodesic boundaries of genuine opposite compressing disks in a marked closed hyperbolic Heegaard surface. A disjoint pair already weakly reduces. Otherwise work at any actual transverse crossing \(x\) with its angle \(\theta\). The based commutator \(w_x=[u_x,v_x]\) belongs to the common kernel. Under the no-common/no-weak assumption it is nontrivial: if \(u_x,v_x\) commute, cyclic centralizers in the torsion-free cocompact surface group make them powers of a single element, and the two torsion-free handlebody groups would then kill the same simple meridian. Thus \(w_x\) has a genuine nontrivial geodesic representative.

Write \(s=\ell(u)/2,\ t=\ell(v)/2\), and
\[
 J_x=\sinh s\,\sinh t\,|\sin\theta|.
\]
The axes of the actual based generators intersect at the chosen lifted \(x\). Conjugate their \(\mathrm{SL}_2(\mathbb R)\) lifts to \(A=\operatorname{diag}(e^s,e^{-s})\) and \(B=R_{\theta/2}\operatorname{diag}(e^t,e^{-t})R_{\theta/2}^{-1}\) with the indicated rotation matrix (choice of angle orientation does not change the product below). Direct multiplication gives
\[
 \operatorname{tr}(ABA^{-1}B^{-1})
 =2-(e^s-e^{-s})^2 B_{12}B_{21}
 =2-4J_x^2.
\]
Here \(B_{12}B_{21}=\sinh^2(t)\sin^2\theta\). A nontrivial element of a torsion-free cocompact Fuchsian group is hyperbolic; the trace of the commutator is independent of the signs of lifts, and is here necessarily \(<-2\). Thus \(J_x>1\), and the geometric length is exactly
\[
                 \ell(w_x)=4\,\operatorname{arcosh}J_x .
\]
In particular this is also an upper bound for the genuine common-kernel systole at that same metric. No different basepoint or freely chosen angle can be substituted: potentially different actual crossings give different based commutator classes.

## 2. Relative area inequality for actual filling geodesics

Let \(R\) be a compact hyperbolic geodesic-boundary surface, possibly the whole closed surface, and let \(w\) be a nonperipheral class whose geodesic fills \(R\) relatively. Set \(A=\operatorname{area}(R)=-2\pi\chi(R)\), \(B=\sum_\lambda\ell(\lambda)\) over its actual boundary cuffs, and \(A_D\) the sum of the areas of the disk regions complementary to its true projected graph. The other complementary regions are exactly one annulus per cuff, by the standard regular-neighborhood relative filling argument: every component cuff of the graph neighborhood is either inessential or peripheral, and the side of its exterior disk/annulus must be outside the connected graph. We may work with the primitive geodesic image if the given word is a power, since its image is the same and its length only decreases.

Cutting along the graph keeps separate edge and corner incidences of each complementary component. A disk component lifts to the hyperbolic plane: its interior embeds, since it already embeds in \(R\); repeated original boundary points are counted with their correct incidence multiplicities. For disk region \(d\) of area \(A_d\), the [sharp hyperbolic isoperimetric inequality](https://arxiv.org/pdf/1409.7681#page=1) gives its outer perimeter \(\ge \sqrt{A_d^2+4\pi A_d}\). This applies to the cut characteristic-domain boundary by trimming an arbitrarily small inner neighborhood of its finite edges and sectors, then passing to the area and incidence-perimeter limits.

For peripheral annulus \(i\) about a physical cuff of length \(b_i\), the same inspection in its actual cyclic cover lifts its interior embeddedly into a hyperbolic cylinder of core length \(b_i\). Its core is the lift of the geodesic cuff and the annulus lies on one side; choose the Fermi coordinate \(r\ge0\) on that side and \(t\in\mathbb R/\mathbb Z\) so area is \(b_i\cosh r\,dr\,dt\). The signed one-form \(b_i\sinh r\,dt\) vanishes along the core, has this area form as derivative, and \(dt\) integrates to \(1\) on the consistently oriented outer boundary. Hence if its area is \(A_i\), the physical graph-side boundary \(\gamma_i\) satisfies
\[
 \begin{aligned}
 A_i&=\int_{\gamma_i} b_i\sinh r\,dt,\\
 \operatorname{length}(\gamma_i)
 &\ge \int_{\gamma_i} b_i\cosh r\,|dt|
 = \int_{\gamma_i} \|(b_i\sinh r\,dt,\ b_i\,dt)\|_2
 \ge \sqrt{A_i^2+b_i^2}.
 \end{aligned}
\]
All integrals on the outer boundary use its actual parameter slots and oriented arcs (no assumption that it is a graph over \(t\)); if reversing the chosen orientation both integrals change sign together. One can again trim the graph boundary within the annulus and pass to its finite incidence limit. The cyclic lift is valid for the whole annulus because its \(\pi_1\) lies in the cuff subgroup; its interior injection follows from its embedding in \(R\). Boundary periods or seams are not double-counted in the perimeter sum: **only the graph-side** perimeter enters for the annuli.

Each geodesic graph edge belongs to exactly two graph-side incidences. Sum the two-dimensional lower bounds and use the triangle inequality once, and \(\sum_d\sqrt{A_d}\ge\sqrt{A_D}\), to obtain
\[
 2\ell(w)\ \ge\ \sqrt{A^2+\bigl(B+\sqrt{4\pi A_D}\bigr)^2}
 \ \ge\ \sqrt{A^2+B^2}.
\]
For a closed genus-\(g\) filled surface \(A_D=A=4\pi(g-1)\), \(B=0\), this gives \(\ell(w)\ge2\pi\sqrt{g(g-1)}\).

## 3. Metric forcing target, not a uniform bound

If \(R\) has globally minimal essential-carrier complexity among carriers of all nontrivial common-kernel classes under the strong hypothesis, every such class carried by \(R\) fills it relatively; otherwise a further essential interior cut moves that class to a strictly smaller carrier. Any pair of genuine opposite disk geodesics lying in \(R\) has its actual based commutators in \(R\), with geodesics still carried there (convex lifting, excluding peripheral common powers). It follows from §§1–2 that every one of their actual crossings obeys
\[
 J_x\ \ge\ \cosh\!\left(\frac{\sqrt{A^2+B^2}}8\right).
\]
For \(d\ge3\), all common-kernel classes fill the full surface and the stronger closed target is
\[
 J_x\ \ge\ \cosh\!\left(\frac{\pi}{2}\sqrt{g(g-1)}\right).
\]
Thus a strictly smaller product in an actual marked metric yields genuine relative descent (or disk conclusion), and in the full closed case rules out \(d\ge3\); it does not itself create that metric. This criterion controls angle and individual meridian lengths in a single observed configuration, rather than treating them as independently assignable scalars. Neither existence of a favorable crossing nor an unconditional projected self-intersection bound is claimed.
