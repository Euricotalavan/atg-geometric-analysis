# A finite hyperbolic sphere-and-center floor for uniformly sectionally bounded product factors

Fix \(R>0\), \(d\ge2\), and \(\Lambda\ge0\). Let \(\Sigma_R\cup\{o\}\) be the ambient-distance sphere and its center in curvature-\(-1\) \(\mathbb H^d\). Fix a finite list of positive dimensions \(m_i\) and suppose some index set I satisfies
\[
            \sum_{i\in I}m_i\le d-1,\qquad
            \sum_{i\notin I}(m_i-1)\le d-2 .
 \tag{1}
\]
Then a finite subset of this shell and center has a **positive uniform additive distance error** over products \(\prod_i B_i\times_2 H\), where \(H\) is any real Hilbert space and the \(B_i\) are arbitrary complete smooth Hadamard \(m_i\)-manifolds with \(-\Lambda\le\sec B_i\le0\). All factors and placements may vary between proposed realizations. In particular \(d=3\) and two smooth Hadamard surfaces satisfy (1). This strengthens the [exact fixed-host obstruction](R191-sphere-center-obstructs-two-surface-factors-and-hilbert.md) only under a common lower curvature bound and fixed finite dimension profile. Neither a numerical error, general variable-curvature product exclusion without the common bound, nor a spectral-price obstruction is claimed.

## 1. Limit logarithmic directions without manifold compactness

Suppose every finite menu admitted arbitrarily accurate such products. Use increasing finite subsets of one countable dense shell roster, closed under antipodes, always including the center. Take a sequence of approximants with additive error tending to zero. For each stage and fixed i, center actual normal coordinates at the projection of \(o\) and identify that tangent space isometrically with the same \(\mathbb R^{m_i}\) by any orthonormal frame. Denote the old log vectors by \(U_i^{(n)}(x)\), and the i-th factor distances by \(\delta_i^{(n)}(x,y)\). All vectors are bounded by the center rows, and all pair distances by the target plus the error. By diagonal compactness extract limits \(U_i(x),\delta_i(x,y)\) on this countable roster, as well as the limiting Hilbert distances \(\delta_H(x,y)\). The latter are a genuine Hilbert pseudometric: each finite centered Gram stays positive semidefinite under entrywise limits, and the centered kernel on the dense roster defines one consistent Hilbert realization. The finite sum of factor distance squares in the limit equals the actual target distance square. No convergence of manifolds or chosen frame directions across stages is assumed.

For actual logs U,V at one factor center the exact hinge comparisons are
\[
               \|U-V\|\ \le\ d_{B_i}(\exp U,\exp V)\ \le\
                        d_{-\Lambda}^{\exp}(U,V),
 \tag{2}
\]
where \(d_{-\Lambda}^{\exp}\) is the simply connected constant-\(-\Lambda\) model distance between polar vectors of lengths \(\|U\|,\|V\|\) and their given angle. The Euclidean lower bound is CAT(0) hinge comparison at the true smooth center (the actual angle is at most the Euclidean comparison angle); the upper is [Toponogov hinge comparison, Theorem 33](https://link.springer.com/article/10.1007/s10711-015-0069-5) for the stated lower curvature bound, also for degenerate hinges by continuity. The model is continuous in the vectors even at length zero; in the hyperbolic cosine formula use \(\sinh(\sqrt{\Lambda}\,r)/r\) with its value at zero. Therefore the whole sandwich passes to the roster limit. Since \(\|U_i(x)-U_i(y)\|\le\delta_i(x,y)\le d(x,y)\) there, and each limit pseudometric is dominated by d, the vectors and all pair distances extend continuously to the whole actual shell, retaining (2), \(r_i(x)=\delta_i(o,x)=\|U_i(x)\|\), and the squared product-distance identity. The centered Hilbert placement also extends by completeness and domination.

For a true antipodal shell pair \(u,-u\), its exact radii \(R,R\) and distance \(2R\) force equality in the norm triangle for the finite vector of factor center distances and Hilbert center distance. In detail, coordinatewise the pair distance is at most the sum of the two center distances; the outer Euclidean norms are both \(2R\), so there is coordinatewise equality and the two center-distance vectors are equal. Hence \(\delta_i(u,-u)=2r_i(u)\), with equal two factor radii. If \(r_i(u)>0\), the model upper distance in (2) is strictly less than that sum unless the two nonzero logs have opposite oriented directions (immediate from the space-form cosine law at angles \(<\pi\)). Thus
\[
                          U_i(-u)=-U_i(u)
\]
also when the vectors vanish. The actual Hilbert coordinates are likewise negatives after translating by the center.

## 2. Angular collapse and uniform small-coordinate deficit

Apply [Borsuk–Ulam](https://doi.org/10.4064/fm-20-1-177-190) to \(\bigoplus_{i\in I}U_i\) on the true target directions \(S^{d-1}\). By oddness and the first inequality of (1), there is \(u_0\) at which these vectors vanish. Let J include **all** base factors with \(U_i(u_0)=0\). For \(i\notin J\), the oriented normalized vector \(U_i/\|U_i\|\) takes values in a single local tangent-sphere coordinate chart on a neighborhood of \(u_0\). If \(m_i=1\) the orientation is locally constant. For any sufficiently small \(h>0\), on the sphere \(v(\omega)=\cos h\,u_0+\sin h\,\omega\), \(\omega\in S^{d-2}\), use Borsuk–Ulam on the product of these local oriented direction maps. The second inequality of (1) gives opposite parameters \(\omega,-\omega\) whose two resulting shell labels \(v,w\) have equal oriented directions in every \(i\notin J\). When \(d=2\) the target direction map has dimension zero, so the two points of \(S^0\) already suffice. Their shell angle is \(2h\). The negative labels have opposite oriented directions by the earlier exact identity.

For a factor \(i\notin J\) the hinge sandwich on its common line forces exact ordinary line distances between all four labels: at angle zero both hinges have distance \(|r-s|\), and at angle \(\pi\) both have \(r+s\). Thus the even four-row deficit of the fixed-host proof is zero in each such factor, and in the Hilbert factor it is zero by the parallelogram identity. In a factor \(i\in J\), the Lipschitz log bound gives all four vector lengths at most \(\sinh R\,h\), because \(v,w\) are at actual spherical arclength at most that from \(u_0\). The space-form cosine law in (2) gives
\[
 d_{-\Lambda}^{\exp}(U,V)^2=\|U-V\|^2+O_{\Lambda,R}(h^4)
\]
uniformly over these vectors. Indeed the right hand side of the model law for \(\cosh(\sqrt{\Lambda}\,d_{-\Lambda}^{\exp})\) equals \(1+\Lambda\|U-V\|^2/2+O_{\Lambda,R}(h^4)\), and the model distance is at most \(\|U\|+\|V\|=O_R(h)\); for \(\Lambda=0\) it is exact. The sandwich gives the same bound for \(\delta_i^2\), without any derivatives of the individual approximating metric. The Euclidean part of the four-row even deficit cancels exactly by the oddness of U; the radial squares are already the actual vector norm squares. A finite number of factors therefore gives total deficit \(O_{\Lambda,R}(h^4)\), independent of the changing choice of \(\omega\).

But the true hyperbolic shell even deficit at angular separation \(\theta\) is \(\kappa_R\theta^2+O_R(\theta^4)\) with \(\kappa_R>0\), as follows directly from the [four-row cosine computation](R191-sphere-center-obstructs-two-surface-factors-and-hilbert.md). Taking \(\theta=2h\) contradicts the previous order as \(h\downarrow0\). Thus not all finite menus admit arbitrarily small error, even when the factors themselves vary as stated.


**Review status.** Independent review passed after primary Toponogov hinge check, including exact log-coordinate limit and fixed curvature model error. Not Lean-formalized.
