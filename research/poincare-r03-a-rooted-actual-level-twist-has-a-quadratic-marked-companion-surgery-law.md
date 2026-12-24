# A rooted actual level twist has a quadratic marked companion surgery law

Keep any genuine [proper-power old level knot \(c\)](poincare-r03-an-actual-proper-power-level-knot-at-distance-three-is-a-cable-of-a-hyperbolic-companion.md) in an original distance-at-least-three orientable closed splitting, with actual maximal root exponent \(m\ge2\), canonical hyperbolic one-cusp companion \(N\), genuine restoring meridian \(\mu_o\), and genuine primitive level fibre \(f\) on its outer cusp. Change the original marked Heegaard gluing by \(n\) twists on the real old \(c\)-collar. The new actual closed manifold is
\[
          M_n=N\big(\mu_o-\epsilon mn f\big),
 \qquad
 \Delta\big(\mu_o-\epsilon mnf,\mu_o-\epsilon mn'f\big)=m^2|n-n'|
\]
for the fixed physical sign \(\epsilon\). At most one integer \(n\) gives cyclic fundamental group. For all sufficiently large \(|n|\), \(M_n\) is hyperbolic, and the genuine outer filling core \(\gamma_n\) is geodesic. In terms of any fixed Euclidean horotorus of \(N\), of area \(A\) and fibre length \(\ell(f)\), the exact leading laws are
\[
\begin{aligned}
 \operatorname{Vol}(N)-\operatorname{Vol}(M_n)
    &=\frac{\pi^2 A}{m^2\ell(f)^2\,n^2}+O(|n|^{-3}),\\
 \ell(\gamma_n)
    &=\frac{2\pi A}{m^2\ell(f)^2\,n^2}+O(|n|^{-3}).
\end{aligned}
\]
The actual new level knot \(c_n\) is the same labelled regular-fibre cable in the new model solid torus: its free homotopy class is the \(m\)-th power, up to orientation, of the genuine \(\gamma_n\) class for those hyperbolic members. Its geodesic representative counted with multiplicity has length \(m\ell(\gamma_n)\), not a new independent simple geodesic. No distance hypothesis on the changed Heegaard splittings is made.

## 1. The true two torus slopes and the actual residual core

The original actual exterior of \(c\) is \(N\) joined to its genuine annular-base one-cone cable piece \(V\). The true inside cusp is the original drilled \(c\)-tube; let \(f_i\) denote its oriented actual regular fibre with the same orientation as \(f\) through \(V\). Apply the actual level-collar surgery rule: a loop around the normal disk makes one circuit around the drilled point, and the inserted twist of the glued half-collar adds \(n\) signed turns in the fixed level-core direction. Thus the true inside meridian becomes its old marked meridian plus \(\epsilon n f_i\), with coefficient one on a local section; see the [original Heegaard gluing/surgery rule, Calegari, Theorem 1.4 proof, physical PDF p. 3](https://math.uchicago.edu/~dannyc/courses/heegaard_2020/floer_theory_notes.pdf#page=3). This normal-collar description also identifies the new level curve \(c_n\) with the core of this very inside regular filling: its true push-off is \(f_i\), with meridian intersection one in the new filling solid torus, and the original annular push-off track is preserved. Equivalently, the exterior of \(c_n\) before restoring that core is the same actual \(N\cup V\), with its changed meridian and unchanged true fibre.

Remove a small actual disk about the cone in \(V\)'s base. The remaining circle bundle over a three-boundary planar base is a product. Give its section curves \(s_o,s_i,s_*\) the actual induced boundary orientations, so \(s_o+s_i+s_*=0\) in first homology. The true inside regular restoring meridian is \(s_i+(\beta_i+\epsilon n)f\). The fixed actual cone model has meridian \(ms_*+\beta_* f\), with \(\gcd(m,\beta_*)=1\). The inside new fill caps its true base hole regularly, and the resulting attached piece is still the genuine solid-torus model over the disk with cone order \(m\). Eliminating the two inner section classes in the actual model shows that its outer meridian with positive section coefficient is
\[
        ms_o-[\beta_*+m(\beta_i+\epsilon n)]f .
\]
This is primitive by the actual cone coprimality. It gives the stated change and the \(m^2\) intersection, by the determinant in the marked \((s_o,f)\) torus basis. The inside restoring core is a true regular fibre of this outer solid torus; thus \(c_n\) winds \(m\) times around its genuine outer core.

The common \(N\) is orientable, irreducible, non-Seifert, hyperbolic, with just its one actual torus boundary. The [Culler–Gordon–Luecke–Shalen Cyclic Surgery Theorem, physical PDF p. 2](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=2) applies here to all cyclic groups including trivial ones. Distinct integers give surgery slopes of distance at least \(m^2>1\); hence there is at most one cyclic member without identifying any simply connected candidate.

## 2. The precise large-power constants

In the fixed cusp lattice the normalized squared length of the actual outer slope is
\[
       L_n^2=\frac{\|\mu_o-\epsilon mnf\|^2}{A}
                   =\frac{m^2\ell(f)^2}{A}n^2+O(|n|).
\]
Here the torus norms are Euclidean lengths of the corresponding integral slope vectors, so the coefficient is unchanged by cusp rescaling. It tends to infinity for either sign. Hyperbolic cone filling with a geodesic actual filling core applies in this length regime. The [Hodgson–Kerckhoff uniform long-slope expansion, as derived in the marked deficit proof, §1](poincare-r03-the-actual-deep-anchor-meridian-filling-has-a-uniform-first-order-volume-deficit.md#1-apply-the-uniform-estimate-on-the-actual-varying-exteriors) gives, at a single genuine filled cusp, \(\pi^2/L_n^2+O(L_n^{-4})\) for its volume defect and \(2\pi/L_n^2+O(L_n^{-4})\) for its core length. This local expansion does not depend on the deep-anchor family of that application. Substituting the displayed fixed-lattice quadratic gives the two exact leading constants. The physical regular-fibre description above identifies the free homotopy class of \(c_n\) as the indicated outer core power, so its hyperbolic geodesic length counted with multiplicity has the stated extra factor \(m\).
