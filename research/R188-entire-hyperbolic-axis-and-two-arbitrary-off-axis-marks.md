# An entire hyperbolic geodesic and two arbitrary marks have one compatible price

**Theorem.** In curvature-\(-1\) \(\mathbb H^d\), \(d\ge 3\), let \(L\) be any complete geodesic and let \(P,Q\) be any two additional marks. The entire metric subspace \(L\cup\{P,Q\}\) embeds isometrically into one actual complete smooth scalar warp over \(\mathbb R^2\). Thus it has one compatible price over each fixed admitted prime field, by the R188 scalar-warp theorem using R181 Euclidean convex attachments. There is no smallness condition, no bound on foot positions, and no separate fitting of prices to individual distances. The theorem does not apply to an arbitrary larger off-axis roster or imply full hyperbolic three-space.

## 1. The same one warp supplies all radial planes

Use the complete smooth CAT(0) warped model
\[
 \mathcal W=\bigl(\mathbb R^2_y\times\mathbb R_z,\,
                 |dy|^2+\cosh^2\|y\|\,dz^2\bigr).
\]
The function \(F(y)=\cosh\|y\|\) is smooth even at zero by its power series in \(\|y\|^2\), positive with \(F\ge1\), and convex: for \(r=\|y\|>0\) its radial and tangential second derivatives are \(\cosh r\) and \(\sinh r/r\), with positive limiting value \(1\). The metric is complete since it dominates the Euclidean metric and is locally equivalent to it. Its sectional curvatures are nonpositive by the scalar-warp formula. The R188 scalar-warp construction, whose controllers are actual convex Euclidean epigraph seams with alternating signs and whose compatible fixed-field limit is one full price, applies to this one entire \(\mathcal W\).

For any real line \(D\) through \(0\) in the y-plane, the submanifold \(D\times\mathbb R\) is the fixed set of reflection of \(\mathbb R^2\) about \(D\), acting as an isometry of \(\mathcal W\) while fixing \(z\). It is convex because the unique ambient geodesic between two fixed points is fixed pointwise. In signed coordinates \((r,z)\) on it the metric is \(dr^2+\cosh^2r\,dz^2\), the genuine Fermi metric of \(\mathbb H^2\) about the full geodesic \(r=0\). The model axis is \(\{0\}\times\mathbb R\).

## 2. One angle fits the only remaining row

Parametrize target \(L\) by arclength \(z\). Each mark has Fermi foot \(z_P,z_Q\) and perpendicular distance \(r_P,r_Q\ge0\) from \(L\). If either radius is zero the mark is already on \(L\); if the two marks coincide simply use one. Suppose both radii positive and the two marks distinct. In the hyperboloid model their normal angular unit vectors \(\omega_P,\omega_Q\) obey
\[
 \cosh d_{\mathbb H}(P,Q)=
 \cosh r_P\cosh r_Q\cosh(z_P-z_Q)
 -\sinh r_P\sinh r_Q\,\langle\omega_P,\omega_Q\rangle.
\]
This follows by using coordinates \((\cosh r\cosh z,\cosh r\sinh z,\sinh r\,\omega)\) in the Lorentz form. Since the angular inner product lies in \([-1,1]\), the desired pair distance lies between the two angular extremes (monotone in the displayed inner product because \(\operatorname{arcosh}\) is increasing).

Place \(P\) in \(\mathcal W\) at \((r_P e_1,z_P)\), and place \(Q\) at \((r_Q(\cos\theta\,e_1+\sin\theta\,e_2),z_Q)\), with \(0\le\theta\le\pi\). For **every** \(\theta\), all distances from both marks to every point of the full axis are already exact in their respective genuine Fermi planes. The pair distance is continuous in \(\theta\). At \(\theta=0\) and \(\theta=\pi\) the marks lie in the same genuine convex Fermi plane, so the pair distances are exactly the hyperbolic angular extrema, including a zero extreme if the two radii and feet agree. By the intermediate value theorem the desired pair distance occurs. No monotonicity of the model pair distance, beyond its continuity and exact extremes, is needed. All marked distances now hold in the same priced \(\mathcal W\), including both infinite line directions. A common field transfer, if desired beyond one admitted prime, requires the existing finite-table scalar extension hypotheses followed by fixed-field closure; no independent prices between the two marks are combined.
