# A one-line four-point block confines all exterior marks to a single Fermi graph

This is an exact necessary reduction for a noncollinear eight-point H² table with one collinear four-point block in a Euclidean book on at most four pages. It also applies to any genuine smaller roster with the same line block, two marked pairs on its two exclusive open pages, and at least one mark outside both. The theorem does not bound the scalar radial roots left below, and does not exclude the full one-line branch.

## 1. The shared-cut graph is single valued and analytic

Read signed arclength coordinates \(a<b<c<d\) off the true H² line \(L\) of the four collinear labels. Their actual native Euclidean spine cut is at one \(t_0\in(b,c)\). Exterior true points have signed Fermi coordinates \((T,r)\) relative to \(L\), where \(T\) is the arclength of the true perpendicular foot and \(r\ne0\) is signed perpendicular distance. Write \(C(t;T,r)=\cosh r\,\cosh(t-T)=\cosh D(t;T,r)\) for true distance \(D\) from \(L(t)\).

For each matched exterior label, the left and right secants of \(D^2-t^2\) at the two A pairs have the same extrapolated value at \(t_0\): the actual native squared cross distance minus \(t^2\) is affine on either side of the cut and continuous through it. By the [Peano kernel formula](R191-two-line-four-blocks-opposite-ultraparallel-closed-rays-impossible.md), there is one signed kernel \(K\) on \([a,d]\), negative on \((a,t_0)\), positive on \((t_0,d)\), such that the secant equality is equivalent to
\[
 I(T,r)=\int_a^d K(t)\,g(C(t;T,r))\,dt=0,\qquad
 g(C)=G(\operatorname{arcosh}C),\quad
 G(x)=\frac{x\cosh x-\sinh x}{\sinh^3x}.
 \tag{1}
\]
Indeed, \(\partial_{tt}(D^2-t^2)=2\sinh^2r\,G(D)\), and the cancelled factor is positive for every actual exterior mark. At \(r=0\), (1) defines the analytic extension of this **normalized** residual; it is not claimed to remain equivalent to the unnormalized secant identity for a point on \(L\). The function \(g\) is real analytic at \(C=1\) with \(g(1)=1/3\): expand \(G(x)\) as an even analytic function of \(x\) at zero, and invert \(C-1=\cosh x-1\) analytically in \(x^2\).

For \(C>1\) the [elasticity inequality](R191-two-line-four-blocks-opposite-ultraparallel-closed-rays-impossible.md) gives \(E(C)=-C(\log g)'(C)>0\), \(E'(C)>0\). Also \(E(C)<2\) from the strictly increasing \(C^2g(C)=(\operatorname{artanh} z-z)/z^3\) with \(z=\sqrt{1-C^{-2}}\). At \(C=1\) the analytic expansion gives \(E(1)=4/5\). In the variable \(x=t-T\) one has
\[
 \partial_x\log g(\cosh r\cosh x)=-E(C)\tanh x,\qquad
 \partial_{xx}\log g=-E(C)\operatorname{sech}^2 x
                   -E'(C)\cosh r\,\sinh x\tanh x<0 .
\]
The strict inequality also holds at \(r=0,x=0\) via the analytic extension and \(E(1)>0\). In particular \(|\partial_t\log g|<2\) everywhere. For fixed \(r\), the quotient of the two positive kernels at \(T_2>T_1\) is strictly increasing in \(t\) because their first log derivatives strictly decrease in \(t-T\). If \(I(T_1,r)=0\), subtract the constant quotient value at \(t_0\) inside the integral for \(T_2\): multiplying by the signed K makes the new integrand strictly positive off its cut and endpoints, so \(I(T_2,r)>0\). The reciprocal argument gives \(I(T_2,r)<0\) for any \(T_2<T_1\). Hence a zero, if present, is unique. At any zero the same sign integration applied to \(\partial_T\log g=-\partial_x\log g\), strictly increasing in \(t\), shows \(\partial_T I>0\).

One true fitted exterior label guarantees that the following exact, shape-only inequalities hold:
\[
              \int_a^d K(t)e^{-2t}\,dt<0
                    <\int_a^d K(t)e^{2t}\,dt . \tag{2}
\]
At its zero of (1), the quotients of \(e^{-2t}\), respectively \(e^{2t}\), by its positive kernel strictly decrease, respectively increase, since \(|\partial_t\log g|<2\). Subtraction of the quotient at \(t_0\) proves the strict integrals. Conversely, (2) implies a zero of (1) at **each** fixed \(r\in\mathbb R\): as \(T\to\pm\infty\), uniformly for the bounded integration interval,
\[
       \frac{e^{2|T|}}{|T|}g(C(t;T,r))
                 \longrightarrow \frac4{\cosh^2r}e^{\pm2t}.
\]
This uses \(D=|T|\mp t+\log\cosh r+o(1)\) and \(G(D)\sim4D e^{-2D}\). Thus the continuous integral has opposite signs for large negative and positive \(T\). Positivity of \(\partial_T I\) on its zero and real analyticity (also near any compact integration locus attaining \(C=1\)) allow analytic implicit continuation locally, and uniqueness patches these local graphs into one \(T=T(r)=T(-r)\) for all real \(r\). Conditions (2) are therefore equivalent to the existence of a normalized shared-cut zero for any one \(r\), or for every \(r\).

## 2. The remaining scalar radial gate and signed page incidence

On the actual exterior region \(R=|r|>0\), use \(T(R)\) from §1. Let \(F_R(t)=D(t;T(R),R)^2-(t-t_0)^2\). Denote the two endpoint secant slopes by \(b_-(R),b_+(R)\) in increasing \(t\), and their common value extrapolated to \(t_0\) by \(c_0(R)\). (Subtracting \((t-t_0)^2\) instead of \(t^2\) changes only an affine term, so the secant equality still holds.) Let \(a_0\) be the native spine longitude of the line cut and \(k,m\) its signed longitudinal and positive transverse unit components, \(k^2+m^2=1\). A proposed exterior native longitude \(x\) and height \(h>0\) must satisfy
\[
      h=\frac{b_+-b_-}{4m}>0,\qquad
      k(x-a_0)=-\frac{b_-+b_+}{4},\qquad
      c_0=(x-a_0)^2+h^2. \tag{3}
\]
The strict positivity of \(h\) follows from the strict convexity of \(F_R\) and the disjoint positive-width intervals. These equations follow by expanding the true native expression
\((x-a_0)^2+h^2-2k(x-a_0)(t-t_0)+2mh|t-t_0|\) for the squared cross distance minus \((t-t_0)^2\). Conversely any physical \(x,h\) from (3) gives all four A wires exactly with that exterior point in any outside page, since the affine pieces agree with the exact four samples. When \(k\ne0\), only one scalar radial identity remains after solving for \(x,h\). When \(k=0\), one must separately require \(b_-+b_+=0\) and \(c_0-h^2\ge0\); possible signed longitude offsets are the two square roots, counting zero once. No orientation sign of a true exterior point is inferred in this zero-slope case.

For \(k\ne0\) there are at most two true labels at a given positive admissible radius \(R\), namely the two sides \(\sigma=\operatorname{sgn}r\) of the same Fermi graph. They have identical native \(x,h\) so cannot occur in a common open page. Their true interpoint distance is \(2R\); if both appear the native cross-page distance is \(2h\), so **every repeated radius requires \(h(R)=R\)**. Moreover if both appear, any other exterior label has opposite-page native squared distance to one of them strictly greater than its same-page squared distance to the other by \(4h(R)h_j>0\). In the true Fermi cosine identity
\[
 \cosh D_{ij}=\cosh R_i\cosh R_j\cosh(T(R_i)-T(R_j))
                   -\sigma_i\sigma_j\sinh R_i\sinh R_j,
\]
the strictly greater distance is precisely to the reflected point on the opposite true side. Thus a repeated radius forces the two remaining exterior pages to occupy the two distinct true sides, each page consistently on one side. Finally two repeated radii would make the four exterior points invariant under true reflection about L, with this reflection acting without fixed marks on that quartet. Its exact two-page Euclidean unfolding would contradict the [free-involution obstruction for planar hyperbolic quartets](R191-symmetric-hyperbolic-quartet-planar-obstruction.md). Therefore four exterior sites in the exact nonzero-slope case require at least **three distinct** physical radial roots of (3). This is a residual constraint, not an asserted upper bound or a construction.


## 3. Each exterior double stays on one true side of the line

This stronger incidence statement does not require a repeated radius or \(k\ne0\). Let \(P,Q\) be one genuine exterior double, with true supporting geodesic \(B\). In an exact noncollinear eight-point fit with just this one line block, no off-line double support may have a named common point with \(L\): its two points and such a named line mark would give a second true collinear triple. The [exclusive-page segregation theorem](R191-collinear-page-segregation-in-exact-hyperbolic-books.md) would require the latter mark’s native open page to be exclusive to B, yet that page also contains its A mate, which is off B. If \(P,Q\) lay on opposite true sides of \(L\), their true segment would meet \(L\) at an unnamed interior point O. At least one of the disjoint A page intervals lies strictly on one ray from O. The nearer A mark of that pair is strictly inside the triangle formed by \(P,Q\) and the farther A mark: in the true Klein chart that ray passes through the interior of the opposite side at O. This contradicts the [interior-mark planar obstruction](R191-interior-hyperbolic-marks-obstruct-hilbert-and-book-masks.md) in the actual two-page unfolding of the A pair and the exterior double. Thus each exterior page independently occupies a single true side of \(L\); the two pages can a priori have equal or opposite side signs.

If \(L\) meets the true \(B\) at O, then O is outside the B marked segment. It cannot lie inside either active A marked interval: both B marks are on one ray from O, so the nearer B mark would be interior to the triangle of the two A marks and the farther B mark. Therefore any O in the marked A span must lie inside its central gap. In that event the genuine native B support, arclength-parametrized by its two fixed B labels, when extrapolated to the arclength coordinate of O, necessarily leaves its own closed half-page. Otherwise it gives one actual virtual B point in that page (possibly on the spine). For any named A(t), strict convexity of the true squared B-line distance minus squared arclength and the native affine formula give, by strict extrapolation outside the marked B interval,
\[
             (t-t_*)^2=d_H(O,A(t))^2>d_{\rm book}(B_{\rm virtual},A_{\rm native}(t))^2,
\]
where \(t_*\) is O's true A-line parameter. This uses only the actual B page at the virtual point; it does not regard an extension into another page as an actual B point. Subtract \(t^2\): the left side is affine in \(t\), while the native right side minus \(t^2\) is affine plus \(2m h_{\rm virtual}|t-t_0|\) and hence convex, including at zero height. Interpolate from any two A labels bracketing \(t_*\). The strict inequalities imply \(0>d_{\rm book}(B_{\rm virtual},A_{\rm native}(t_*))^2\), impossible. In particular a B support parallel to the native spine cannot have a true intersection O in the A gap.
