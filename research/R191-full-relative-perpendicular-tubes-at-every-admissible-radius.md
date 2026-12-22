# One fixed old axial pair and an entire perpendicular tube, for every admissible radius

**Theorem.** Fix a finite field admitted by the audited [relative full Euclidean-factor fibre theorem](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md), and any already genuinely compatibly priced old \(P=\mathbb H^2\times_2 H\) with a separable infinite-dimensional real Hilbert factor and its entire given old price. On a true old base line through o, retain the **actual specified** old marks \(L(-r),L(r)\), for any \(r>0\).

For each integer \(k\ge1\) and each **fixed** \(t\ge r\), in target curvature \(-1\) \(\mathbb H^{k+2}\) take the complete perpendicular \(\mathbb H^{k+1}\) through o. In it choose a complete line at distance \(s=\operatorname{arcosh}(\cosh t/\cosh r)\) from o, then take the entire tube of radius t about that line, with all its ambient distances and every normal direction at every station. There is one relative extension retaining all old P-prices and realizing this whole target tube and its two entire named old-anchor distance profiles at original scale. All tube marks are genuinely fresh in one registered new page, at one fixed positive transverse offset. The center o and unrelated old spectator mixed distances are not prescribed; copies of the old product are not independently repriced.

For \(k=1\), the target is \(\mathbb H^3\) and the fresh tube is the **two complete symmetric hypercycles** around the new line. Either constituent alone is the signed-hypercycle target used in the earlier small- and large-height proofs. The present argument works at **every \(t\ge r\)**, includes both signs at once, and replaces their Fourier budget by an exact Hilbert norm gap. Those earlier calculations are not needed as positivity inputs. For \(k=2\), the target \(\mathbb H^4\) case is a fully relative actual 2D cylinder with all angular-longitudinal rows, not a ball theorem.

## 1. A phantom tube point gives the exact target mixed cosine

Write \(W\) for the k-dimensional real Euclidean normal space to the new line inside the target perpendicular H-space and \(\omega\in S(W)\) for its full unit sphere. Let u be the signed foot station along that line measured from the foot of o. In the Lorentz coordinates of the actual perpendicular space, choose the normal unit vector \(n\in W\) toward o, arbitrary if \(s=0\). The actual o coordinates are \((\cosh s,0,\sinh s\,n)\); a fresh target tube point has coordinates
\[
      X(u,\omega)=(\cosh t\cosh u,\ \cosh t\sinh u,\ \sinh t\,\omega).
\]
The true old signed anchors are on the line perpendicular to this entire space at o. Hence their common mixed cosine is exactly
\[
 \cosh r\big(\cosh s\cosh t\cosh u-\sinh s\sinh t\,n\cdot\omega\big)
    = C\cosh u-B\beta\,n\cdot\omega
\]
where
\[
 C=\cosh^2t,\qquad B=\sinh^2t=C-1>0,\qquad
 \beta=\sqrt{1-\sinh^2r/B}\in[0,1).
\]
Here \(\cosh r\,\cosh s=\cosh t\), and \(\cosh r\,\sinh s=\sqrt{\sinh^2t-\sinh^2r}\). The formula includes \(t=r,\ s=0,\ \beta=0\).

In a comparison tube of the same radius t with one extra Euclidean **normal** direction \(e\perp W\), consider the single point at station zero and direction
\[
                       \omega_*=\beta n+\sqrt{1-\beta^2}\,e .
\]
The true tube cosine law from \((0,\omega_*)\) to \((u,\omega)\) is exactly the displayed mixed cosine, since \(\omega\cdot\omega_*=\beta\,\omega\cdot n\). This phantom point is used only for an exact Hilbert norm identity; it is not a prescribed actual old or fresh label in the final price.

## 2. Explicit tensor feature and its exact perpendicular norm

Use the complete [axis-tube Hilbert proof](R190-complete-hyperbolic-axis-tubes-are-hilbert.md). In its notation the squared tube distance at longitudinal difference x and normal dot product q is
\[
 x^2+E_C(x)-2\sum_{j\ge1}\frac{B^j}{j}\,q^jF_j(C,x),
 \quad
 E_C(x)=2\int_0^\infty\log\frac{C\cosh x+\cosh v}{\cosh x+\cosh v}\,dv,
 \quad
 F_j(C,x)=\int_0^\infty(C\cosh x+\cosh v)^{-j}\,dv .
\]
There \(E_C\) is CND and every \(F_j\) is PD as a translation kernel on the real line. Take a real Hilbert feature \(\eta(u)\) for squared distances \(E_C(u-u')-E_C(0)\). For each j take a real Gram feature \(\xi_j(u)\) with \(\langle\xi_j(u),\xi_j(u')\rangle=F_j(C,u-u')\). In particular \(\|\xi_j(u)\|^2=F_j(C,0)\). Then the actual tube isometrically embeds via
\[
 \mathcal U(u,\omega)=\left(u,\ \eta(u),\
       \bigoplus_{j\ge1}\sqrt{B^j/j}\,\xi_j(u)\otimes\omega^{\otimes j}\right)
 \tag{1}
\]
into a single real Hilbert product. The direct sum norms are finite by the same absolutely convergent logarithmic series at \(x=0\). Subtracting its feature values yields the displayed squared metric because the constant \(E_C(0)=2\sum_j(B^j/j)F_j(C,0)\) cancels (the tube diagonal is zero).

In (1) retain the full first two Hilbert components and, within each tensor component, the closed subspace \(\mathcal K_j\otimes W^{\otimes j}\) where \(\mathcal K_j\) is the factor of \(\xi_j\). Let \(\Pi\) be projection on the resulting closed direct sum. All the true target tube feature vectors with \(\omega\in W\) belong to this subspace. Moreover projection of \(\omega_*^{\otimes j}\) onto \(W^{\otimes j}\) is exactly \((\beta n)^{\otimes j}\) by the tensor product of orthogonal projections. Hence the squared residual norm of the phantom point is not just bounded but exactly
\[
 \begin{aligned}
 L_*^2&=\|(I-\Pi)\mathcal U(0,\omega_*)\|^2\\
      &=\sum_{j\ge1}\frac{B^j}{j}(1-\beta^{2j})F_j(C,0)\\
      &=\int_0^\infty\log\frac{C+\cosh v-\beta^2B}{C+\cosh v-B}\,dv\\
      &=2F(\sinh^2r/2)>r^2,\qquad
                         F(x)=\operatorname{arsinh}(\sqrt x)^2 .
 \end{aligned}
 \tag{2}
\]
Indeed the sum interchanges by nonnegativity and evaluates by the convergent logarithmic series; \(C-B=1\) and \(B(1-\beta^2)=\sinh^2r\). The last integral identity is the same \(\operatorname{arcosh}^2\) integral of the tube proof with \(z=1+\sinh^2 r\). The last strict inequality follows from strict concavity of \(\operatorname{arsinh}\) on \((0,\infty)\) and \(\operatorname{arsinh}(0)=0\):
\(\sqrt2\,\operatorname{arsinh}(\sinh r/\sqrt2)>r\).

Thus
\[
             W_*(u,\omega)=\mathcal U(u,\omega)-\Pi\mathcal U(0,\omega_*)
\]
is one actual real Hilbert feature of the entire chosen tube. It has all its exact pure difference norms, while its squared norm is **exactly** the desired old-to-tip squared distance minus \(L_*^2\), by orthogonal Pythagoras and §1. No spectral ratio, passage through small or large t, or choice of exceptional parameters enters. The closed span of this orbit is separable because the target labels are separable and its exact pure distance identity gives norm continuity.

## 3. Actual old-price-preserving whole fibre realization

Split the actual old Hilbert factor as \(H=\mathbb R e_\perp\oplus E\), using E for the entire actual separable feature span and one extra real padding unit \(e_{\mathrm{pad}}\) orthogonal to it. In the given old product \((\mathbb H^2\times_2\mathbb R e_\perp)\times_2 E\), use the audited relative theorem to attach one genuine registered fresh copy along the literal full shared fibre \(\{(o,0)\}\times E\), respecting every old tensor price. This theorem applies to the actual whole Hilbert factor, not an unproved increase of a scalar-axis selector.

Choose a fixed positive \(h<L_*-r\), allowed by (2), and set \(p^2=L_*^2-(r+h)^2>0\). In the one actual fresh copy place the entire tube at
\[
                     (o,h e_\perp,\ W_*(u,\omega)+p e_{\mathrm{pad}}).
\]
The true mixed squared distances from either actual native old anchor are
\((r+h)^2+\|W_*(u,\omega)\|^2+p^2\), exactly the target mixed rows. The pure squared differences are exactly the tube rows, and \(h>0\) puts every fresh point outside the entire old P in the actual product of the pointed wedge and E. No separately selected finite prices are being glued: the complete target is placed in one already selected full relative host. For fixed r the positive height and padding may even be chosen independently of t because (2) depends only on r; no mutual distances between different t target tuples are asserted.

**Old-circle variant.** In target \(\mathbb H^{k+3}\) use an old H² plane perpendicular at o to the fresh \(\mathbb H^{k+1}\). Then the entire actual old base circle of radius r can replace the two old signed anchor labels: every old circle point has the same true radial mixed Lorentz factor \(\cosh r\) and the same native distance r to the seam. The same proof applies without any change of Hilbert host or inner product. This claims only the named circular old set and the perpendicular tube, not the old disk or other spectator target rows.

**Review status.** Independent analytic review passed on the exact target cosine, actual tensor feature cancellation, phantom projection and logarithmic norm gap, and the single relative old-price-preserving fibre. Not Lean-formalized.
