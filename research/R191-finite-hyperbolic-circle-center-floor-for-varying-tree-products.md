# A finite shell-and-center error floor over variable real-tree products

Fix \(R>0\) and the curvature-\(-1\) circle \(S_R\) in an actual hyperbolic plane, with ambient distances, and its center \(o\). There is a finite subset of \(S_R\cup\{o\}\) and a strictly positive additive approximation error valid over all rooted ℓ² products of real trees (arbitrary factor counts) and Hilbert factors. The proof need not know any distances to interior points besides the single center. It strengthens the [exact countable-product result](R191-hyperbolic-circle-and-center-obstruct-countable-tree-products.md) without claiming an explicit roster size or numerical error. This remains a metric architecture obstruction, not a compatible spectral price obstruction.

## 1. A compact mixture, not a putative product ultralimit

It suffices to consider arbitrary finite products of trees. Indeed for any finite test menu a Hilbert factor is exactly replaceable by finitely many real lines on the finite affine span of its labels. In an arbitrary rooted ℓ² product of tree factors, finitely many labels can be simultaneously approximated by a projection onto finitely many factors because their finite collection of distances to the common root has square-summable coordinate tails. Such a restriction does not change the architecture.

Suppose there were arbitrarily accurate finite-product approximants on every finite menu. Use the countable roster of angular dyadic points \(t=2\pi j/2^n\) (periodic) and the center \(o\). Take approximants on increasing initial dyadic menus with errors tending to zero; assign any not-yet-present label to the same factor location as \(o\). The pulled-back factor pseudometrics \(d_{n,k}\) satisfy the four-point tree inequality and their squared sums converge pointwise to the true target metric squares. All product distances on this roster are bounded by \(2R+1\) after discarding unnecessary approximants.

Here is the [R187 compact factor mixture](R187-smooth-curvature-obstructs-cofinal-l2-tree-products.md) in this roster. Give each distinct roster pair e a positive weight \(w_e\) with \(\sum_e w_e<\infty\). Let \(c_{n,k}^2=\sum_e w_e d_{n,k}(e)^2\), discard zero factors, and normalize them to \(d_{n,k}/c_{n,k}\). Each normalized coordinate is in \([0,w_e^{-1/2}]\). The coordinatewise closure of these normalized factors is a compact metrizable space \(\mathcal T\) of tree pseudometrics \(\delta\): the triangle and four-point inequalities are closed. The measures \(\sum_k c_{n,k}^2\,\delta_{d_{n,k}/c_{n,k}}\) have total mass bounded by \((2R+1)^2\sum_e w_e\); a weak limit \(\mu\) satisfies
\[
                    d(x,y)^2=\int_{\mathcal T}\delta(x,y)^2\,d\mu(\delta)
 \tag{1}
\]
for every roster pair, by bounded continuous coordinate squares. Each zero-distance quotient for \(\delta\) lies in a true rooted complete real tree: glue rooted intervals of lengths \(\delta(o,x)\), identifying the initial interval for x,y up to \([\delta(o,x)+\delta(o,y)-\delta(x,y)]/2\). The rooted four-point inequality gives the transitive initial-segment identifications; the resulting tree has the prescribed distances, and its usual metric completion is a real tree. No finite or countable product representation of the limiting mixture is assumed.

In the target \(o\) is the exact midpoint of each dyadic antipodal pair \(t,t+\pi\). For this triple the pointwise triangle inequality and then \(L^2(\mu)\) Minkowski give
\[
 \|\delta(t,t+\pi)\|_2
 \le \|\delta(o,t)+\delta(o,t+\pi)\|_2
 \le \|\delta(o,t)\|_2+\|\delta(o,t+\pi)\|_2=2R .
\]
The left norm is \(2R\) by (1). Equality of the pointwise-order norms and equality in \(L^2\) Minkowski, with both individual norms \(R\), force
\(\delta(t,t+\pi)=\delta(o,t)+\delta(o,t+\pi)\) and
\(\delta(o,t)=\delta(o,t+\pi)\) almost everywhere. Keep the simultaneous full-measure set for all these countably many antipodal pairs. Thus each is an actual factor midpoint equality.

## 2. Dyadic energy supplies actual absolutely continuous factor curves

For periodic step \(h_n=2\pi/2^n\), put
\[
 \mathcal E_n(\delta)
    =\sum_{j=0}^{2^n-1}\frac{\delta(jh_n,(j+1)h_n)^2}{h_n}.
\]
Triangle inequality and \((a+b)^2\le2(a^2+b^2)\) show that refinement increases \(\mathcal E_n\). The true angular map has Lipschitz constant \(S=\sinh R\), since the angular arclength along the actual circle bounds ambient distances. Therefore (1) gives \(\int\mathcal E_n\,d\mu\le 2\pi S^2\), and \(\int\mathcal E_\infty\,d\mu\le2\pi S^2\) by monotone convergence. In particular \(\mathcal E_\infty<\infty\) almost everywhere.

For one fixed such \(\delta\), any finite family of disjoint angular intervals with dyadic endpoints satisfies
\[
 \sum_\nu \delta(a_\nu,b_\nu)
   \le \left(\sum_\nu(b_\nu-a_\nu)\right)^{1/2}
           \mathcal E_\infty(\delta)^{1/2}.
\]
Indeed refine all intervals to one common dyadic level, bound each chord by the sum of its step distances, and use Cauchy–Schwarz across all used steps. First this gives a \(1/2\)-Hölder extension of the dyadic map into the completed factor tree. The same inequality extends to disjoint arbitrary intervals by continuity, and is exactly enough for absolute continuity of the extended periodic path. Its scalar radius \(r_\delta(t)=\delta(o,t)\) is also absolutely continuous. The dyadic scalar slopes are averages of \(r'_\delta\) on the dyadic cells and converge almost everywhere to \(r'_\delta\). Their squared integral is at most \(\mathcal E_n(\delta)\) by the Lipschitz root-radius bound; hence Fatou gives
\[
                  \int_0^{2\pi}|r'_\delta|^2\le\mathcal E_\infty(\delta).
\]
Antipodal equalities extend by continuity, so \(r_\delta(t+\pi)=r_\delta(t)\). Measurability of extended distances and of the scalar radii follows by approximating angles with measurable dyadic step selections; derivative quotients then give a jointly measurable representative \(r'\) almost everywhere. No measurability of the chosen factor trees or of any abstract curve representatives is needed; all calculations concern their actual scalar radii and distances. The same Hölder bound and integrability of \(\mathcal E_\infty\) extend (1) to every angle pair (and the center) by \(L^2\) continuity: replacing a dyadic label by its nearby real-angle limit incurs squared \(L^2\) error at most \(|t-t_n|\int\mathcal E_\infty\,d\mu\). Thus \(r'\in L^2(\mathbb T\times\mathcal T,dt\,d\mu)\).

The [tree variation identity](R191-hyperbolic-circle-and-center-obstruct-countable-tree-products.md) applies also to this continuous path: each last common ancestor of the endpoints of an interval is crossed by the path; insert it in every chord partition. The length on an interval equals the total variation of its scalar radius, now \(\int|r'_\delta|\). Thus the distance along either sign curve (near t and near \(t+\pi\)) is at most this integrated common radial derivative.

## 3. Integrate the even four-row deficit

For each factor let \(\mathcal K_\delta(t,h)\) be the mean of the four squared distances between the pair \((t,t+\pi)\) and \((t+h,t+h+\pi)\), minus \(r_\delta(t)^2+r_\delta(t+h)^2\). By its true factor midpoint, this is nonnegative by the CAT(0) midpoint inequality. The two opposite-sign distances are each at most \(r_\delta(t)+r_\delta(t+h)\) by routing through the root. The two same-sign distances are each at most \(\int_t^{t+h}|r'_\delta|\) for \(h>0\). Putting these together gives
\[
 0\le\mathcal K_\delta(t,h)/h^2
 \le \tfrac12\left[(A_h|r'_\delta|(t))^2-(A_h r'_\delta(t))^2\right],
 \qquad A_h f(t)=h^{-1}\int_t^{t+h} f(s)\,ds .
\]
Average operators converge strongly to the identity on \(L^2(dt\,d\mu)\) as \(h\downarrow0\), by translation continuity on the periodic angle variable. Both square integrals on the right thus tend to the same \(L^2\) norm squared. Hence the full integrated deficit divided by \(h^2\) tends to zero. The full deficit is exactly the target one by (1) and finite summation over the four rows and two center radii.

In the actual target the deficit is independent of t. With \(a=\sinh^2 R\) and \(F(u)=\operatorname{arcosh}(u)^2\), it equals
\[
 \frac{F(1+a(1-\cos h))+F(1+a(1+\cos h))}{2}-2R^2
    =\frac a4\bigl[F'(1)-F'(1+2a)\bigr]h^2+O(h^4).
\]
The derivative \(F'(u)=2\int_0^\infty(u+\cosh v)^{-1}\,dv\) is strictly decreasing for \(u\ge1\), with \(F'(1)=2\). The strict positive coefficient contradicts the zero integrated limit. Thus some finite dyadic menu with the true center has positive infimal additive error over all variable tree products, as claimed.

This canonical proof combines the independently obtained compact-mixture continuations of seats 2 and 6. The joint interval Cauchy–Schwarz form of absolute continuity was independently noted by seats 1 and 2; the final signed/absolute \(L^2\) averaging difference is a direct integrated argument. Seat 1's exact countable-product shell proof remains the starting four-row identity.


**Review status.** Independent analytic reviews and independent parallel derivations agree. The revised interval-Cauchy and integrated L² argument was checked. Not Lean-formalized.
