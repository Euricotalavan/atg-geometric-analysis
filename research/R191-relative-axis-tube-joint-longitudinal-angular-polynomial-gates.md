# Relative axis-tube gates can be arbitrary joint longitudinal-angular polynomials

Fix one finite field in the audited [R185 whole Euclidean-factor fibre gluing scope](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md). Let \(P=B\times_2 H\) be an actual complete compatibly priced old product with a separable infinite-dimensional real Hilbert factor, and retain its entire given full price. In a finite-dimensional real hyperbolic space, fix a positive-radius complete tube about a geodesic. Its ambient-distance labels are \((u,\omega)\in\mathbb R\times S(U)\) with true foot longitude and unit transverse direction.

Let \(p(u,\omega)\) be any real polynomial which is nonzero on at least one such label. Suppose the old labels to be kept belong to its zero set, are nonempty, and their exact tube metric is already represented by chosen actual old sites in one fibre \(\{b_0\}\times H\), with infinite-dimensional orthogonal complement of their closed affine span in H. Then in a single compatible relative extension retaining every old P-price, all labels off the zero set can be added in one genuine fresh page, and every named tube distance is exact. Each new label is genuinely outside the entire declared old P. The same holds for any desired subset of the complement. This uses the **actual prescribed fibre positions**, not a re-selection of their pure price. It does not assert the same for a curved old base-slice representation, for varying tube radius, or for arbitrary extra spectator mixed rows.

Unlike the [homogeneous angular gate](R191-relative-axis-tube-homogeneous-angular-gates.md), this can separate opposite signs of the same angular line and can also detect polynomial conditions in the longitudinal variable.

## 1. A shared actual longitudinal function in finitely many tensor blocks

Use the actual [full axis-tube Hilbert feature](R190-complete-hyperbolic-axis-tubes-are-hilbert.md),
\[
 W(u,\omega)=\bigl(u,\eta(u),(\,c_j\,\xi_j(u)\otimes \omega^{\otimes j}\,)_{j\ge1}\bigr),
 \qquad c_j=\sqrt{\sinh^{2j}(t)/j}>0 ,
\]
at the fixed radius \(t>0\). Here \(\xi_j\) has the genuine stationary Gram \(F_j(C,u-u')\), \(C=\cosh^2t\). Every \(F_j(C,\cdot)\) is integrable on the true line for \(j\ge1\) (the defining integral is bounded by a polynomial in \(|u|\) times \(e^{-j|u|}\) in the tails). Use the Fourier convention \(\widehat f(k)=(2\pi)^{-1}\int e^{-iku}f(u)\,du\). Its actual continuous nonnegative spectral density \(\mu_j(k)=\widehat{F_j(C,\cdot)}(k)\) is integrable, by Bochner for the continuous PD stationary kernel. Thus choose the explicit real feature
\[
        \xi_j(u)(k)=(\cos ku,\sin ku)
       \quad\hbox{in } L^2(\mu_j(k)\,dk;\mathbb R^2).
\]
It has the asserted stationary Gram. The \(j=1,2,\ldots\) cosine kernels here are the same ones used in the earlier exact feature; replacing a Gram construction by this exact stationary version leaves the complete tube metric unchanged.

Each \(\mu_j\) is **strictly positive on an open interval about zero**. Indeed the positive binomial expansion in the axis-tube proof gives the PD summand \(C^{-j}Q_{j,0}\) in \(F_j(C,\cdot)\), and its remainder is an integrable PD difference (bounded pointwise on the real line by the original integrable kernel). Before its positive constant, \(Q_{j,0}\) is the autocorrelation of \(\operatorname{sech}^j\), so its Fourier density is a positive multiple of the squared modulus of that function's Fourier transform. The transform is continuous and strictly positive at zero by the actual positive integral. Thus for any finite collection of needed degrees there is one compact symmetric band \([-b,b]\) in all these positivity intervals, with each \(\mu_j\) bounded away from zero on the band.

Choose a nonzero real even smooth spectral bump supported in \((-b/4,b/4)\), and let g be its real inverse Fourier transform. It is Schwartz and has a genuine entire continuation by compact support, so its real zeros are isolated and at most countable. Choose a real shift s outside the countable difference set of its real zeros. Then
\[
                   f(u)=g(u)^2+g(u-s)^2>0
                    \qquad\hbox{for every }u\in\mathbb R .
\]
It is Schwartz and its Fourier transform is smooth and supported in \([-b/2,b/2]\) by convolution and translation. For every finite nonnegative integer \(\ell\), \(\widehat{u^\ell f}\) is still smooth with that support, by differentiating \(\widehat f\). In the j-th stationary feature use the actual vector with two coordinates
\[
   \left(\frac{\Re\widehat{u^\ell f}(k)}{\mu_j(k)},
         -\frac{\Im\widehat{u^\ell f}(k)}{\mu_j(k)}\right)
              \quad\text{on the band, and zero outside}.
\]
This is an actual \(L^2(\mu_j dk)\) vector by the positive lower bound on its compact support. Its pairing with \(\xi_j(u)\) is exactly \(u^\ell f(u)\) by Fourier inversion; the minus sign is the real part of inverse complex Fourier multiplication. No analytic continuation in the longitudinal parameter is used to assert the final target rows; the entire function is only used to choose one strictly positive Fourier-test multiplier.

## 2. One physical splitting, arbitrary positive versus zero side

Expand \(p(u,\omega)\) into finitely many terms \(u^\ell p_{j,\ell}(\omega)\) where the angular parts are homogeneous of degree \(j\). Replace any angular degree-zero term by its multiple of \(\|\omega\|^2=1\); thus only degrees \(j\ge1\) are needed. Represent \(p_{j,\ell}\) by its genuine symmetric tensor \(T_{j,\ell}\), i.e. \(p_{j,\ell}(\omega)=\langle T_{j,\ell},\omega^{\otimes j}\rangle\). In each involved block of the full feature, take the sum of the actual stationary vectors above tensor \(c_j^{-1}T_{j,\ell}\). This finite combination gives a single actual Hilbert vector N with
\[
                    \langle N,W(u,\omega)\rangle
                           =f(u)p(u,\omega).
\]
It is nonzero because some target label has \(p\ne0\). Consequently the orthogonal projection onto \(V=\mathbb R N\) vanishes at every old label and is nonzero at every desired fresh label.

Subtract the feature at a fixed chosen old label, whose V component is zero. Identical old distances induce a unique linear isometry from the closed span of old feature differences to the closed direction span of the prescribed old affine fibre configuration (by polarization and completion). The entire involved feature space is separable. Extend this isometry into the available actual orthogonal spare, in particular mapping the line V to an actual transverse line \(V_{\rm act}\subset H\) orthogonal to the prescribed old direction span. In these coordinates \(H=V_{\rm act}\oplus E\); origin is the literal actual selected old anchor. This is an identification of explicit feature coordinates, not permission to move old sites or alter their prices.

Use the real relative fibre theorem on \((B\times_2 V_{\rm act})\times_2 E\) along its actual common whole fibre \(\{(b_0,0)\}\times E\), adding one registered copy. A desired new tube label is placed with its V component in that fresh page over \(b_0\) and its E component in the common factor. Its genuine positive transverse norm excludes it from the entire old P. Fresh-fresh pure distances are the whole exact Hilbert feature differences in the one new page, and every old–fresh distance is the same exact Hilbert difference since the old label is in the literal shared fibre with zero transverse component. All continuum rows hold at once, and the original price everywhere on P is kept.

**Examples.** For any finite list of selected old distinct tube labels \((u_i,\omega_i)\), take
\[
              p(u,\omega)=\prod_i\big((u-u_i)^2+\|\omega-\omega_i\|^2\big).
\]
It vanishes precisely on those labels; the actual rest of the entire fixed tube can be represented freshly. To retain all angular labels at finitely many old stations and/or all longitudes of finitely many old angular directions, use the product of \((u-u_i)\) over those stations and \((1-\omega\cdot\omega_i)\) over the designated unit directions (provided the complement is nonempty). This includes keeping one whole actual old signed hypercycle in \(\mathbb H^3\) and adding its entire opposite sign at the same radius freshly, when that old hypercycle already lives in the specified old Hilbert fibre with spare. In all cases the old metric representation and spare are actual hypotheses, and no target distances to other old spectators are prescribed.
