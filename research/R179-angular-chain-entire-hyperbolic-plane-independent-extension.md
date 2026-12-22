# Independent angular-chain extension: a compatible price on the entire hyperbolic plane

**Submitted for independent adversarial audit.** Fix one field and one admitted full pure planar price for the R145b relative adjacent extension. In that regime, the complete curvature-\(-1\) hyperbolic plane has a compatible spectral price system inducing its exact metric. This is an existence theorem by finite simultaneous approximation and R143b fixed-field completion. It does **not** identify the limit price, retain prescribed tensor evaluations from prior witnesses, or form an infinite angular glue. The proof strengthens the independently derived perpendicular-cross chain to all intermediate rails in a common angular sector, with a direct cell comparison that avoids differentiating the angular chord's polar radial profile.

## 1. Actual polar controllers and all intermediate rails

For \(R>0\), let \(g(r)=\sinh r/r\), \(g(0)=1\). On a fixed angular sector of width \(0<\Theta<\pi\), choose rail angles
\(\beta_0<\cdots<\beta_n\) spanning that sector, and put \(h_i=(\beta_i-\beta_{i-1})/2\), \(\theta_i=(\beta_i+\beta_{i-1})/2\). Let \(\mu\) denote the greatest rail gap. In the \(i\)-th seam use the actual capped polar reference controller
\[
 C_i=\{(r,\phi):0\le r\le R,\ h_i(g(r)-1)\le\phi\le\phi_*\},
 \tag{1}
\]
with a fixed \(\phi_*<\pi/8\) and all \(0\)-radius coordinates the same O. For fine mesh these are true closed compact convex Euclidean sets of positive diameter. To check, put \(\psi=h_i(g-1)\) and \(p=r(\cos\psi,\sin\psi)\) for the lower cap. The positive even power series for \(g\) gives \(\psi',\psi''\ge0\); for small \(h_i\), \(x'(r)>0\) and \(y'\ge0\) on \([0,R]\). In the radial frame
\(\det(p',p'')=2\psi'+r\psi''+r^2(\psi')^3\ge0\).
Therefore the cap is the graph of a nondecreasing convex function \(f_i\) on \([0,x(R)]\). The epigraph cut by \(y\le x\tan\phi_*,\,0\le x\le x(R)\) and the radius-\(R\) disk is exactly (1): for fixed \(r\), larger angle decreases \(x\) and increases \(y\) and hence lies above the graph, while a smaller angle either exceeds the domain bound or lies strictly below the graph. The fine-mesh cutoff ensures the upper angle stays strictly above the lower one.

Take \(n+1\) registered planes with the same admitted full planar price, and coordinate isometries \(U_0=\mathrm{id}\), \(U_i=\mathcal R_{\theta_i}U_{i-1}\) where \(\mathcal R_{\theta_i}\) reflects the displayed Euclidean plane about the line through O at angle \(\theta_i\). In the actual shared registration use seam \(K_i=U_{i-1}^{-1}\operatorname{Rot}_{\theta_i} C_i\). The exact same physical seam contact displays in the old and new adjacent pages with angles \(\theta_i+\phi\) and \(\theta_i-\phi\) at the same radius. No reflection invariance of the full price is assumed: \(U_i\) are just computational coordinates. In page \(P_j\) put the true pure rail \(X_j(r)=U_j^{-1}(r\cos\beta_j,r\sin\beta_j)\). All pages share the one O; every O wire and within-rail distance is exact.

Apply R145b **adjacent Lemma 1** recursively, retaining all previous full prices on their actual sites. This allows consecutive seams to overlap and gives one single compatible ambient price with all prescribed adjacent detour formulas, not an arbitrary metric for the whole overlapping quotient. For between-rail row \(X_j(a),X_k(b)\), \(j<k\), minimize the sum of pure Euclidean arm lengths over the product of the relevant actual compact seams \(K_{j+1},\ldots,K_k\). Using the adjacent folded displays, the angular difference of each leg is the underlying angular cell gap plus the two adjacent nonnegative excess controller angles (one excess is zero at an endpoint). Every such difference is in \((0,\pi)\) for fine mesh. At given radii, the Euclidean chord length is nondecreasing in these positive differences. Thus the product minimum can be chosen at all lower-cap polar angles. No differential stationarity or assumption of \(r>0\) was needed to reduce the infimum this way.

## 2. Uniform cell comparison with no radial-profile derivative bounds

A cell has underlying angular gap \(\alpha=h+h'\), with \(h,h'\ge0\) the corresponding seam half-gaps and zero weight at a rail endpoint. Its folded pure chord at minimum angles, for the two radial coordinates \(r,s\in[0,R]\), has squared length
\[
 D_{\rm E}^2=(r-s)^2+4rs\sin^2(\alpha G/2),
 \qquad
 G=\frac{h g(r)+h'g(s)}{\alpha}.
\]
The corresponding genuine hyperbolic chord \(D_{\rm H}\) satisfies
\[
 \cosh D_{\rm H}=\cosh(r-s)+\sinh r\,\sinh s(1-\cos\alpha).
\]
Although \(\operatorname{acosh}\) is singular at 1, \(F(z)=\operatorname{acosh}(z)^2\) is real analytic there as the local inverse of \(v\mapsto\cosh\sqrt v\) with positive derivative \(1/2\) at \(v=0\). Its derivatives through order two are bounded on the compact relevant \(z\) interval. Setting \(d=|r-s|\) and interpreting \(d/\sinh d=1\) at zero, Taylor expansion at \(\cosh d\) yields, uniformly over radii,
\[
 D_{\rm H}^2
 =d^2+\alpha^2\sinh r\,\sinh s\,\frac d{\sinh d}+O_R(\alpha^4),
 \qquad
 D_{\rm E}^2
 =d^2+\alpha^2rs G^2+O_R(\alpha^4).
\]
As \(G\) is between \(g(r),g(s)\), Lipschitz smoothness of \(g\) gives \(rsG^2-\sinh r\,\sinh s=O_R(d)\). The additional factor \(1-d/\sinh d\) is \(O_R(d^2)\). Hence
\[
 |D_{\rm E}^2-D_{\rm H}^2|\le C_R(\alpha^2d+\alpha^4).
\]
If \(d\ge\alpha^2\), divide this bound by \(D_{\rm E}+D_{\rm H}\ge2d\). If \(d<\alpha^2\), use \(|\sqrt u-\sqrt v|\le\sqrt{|u-v|}\). In either case,
\[
 |D_{\rm E}-D_{\rm H}|\le C'_R\alpha^2 . \tag{2}
\]
This includes cells ending at zero radius, both terminal half-cells, and unequal adjacent angular spacings.

For **any** optical radius list, the underlying hyperbolic cells form a chain between the target locations (a nominal angular label at \(r=0\) represents the actual O). Summing (2), the hyperbolic triangle inequality bounds the product candidate below by the target distance minus \(C'_R\sum\alpha^2\). For an upper bound when \(a,b>0\) and \(\beta_k-\beta_j<\pi\), sample the actual hyperbolic geodesic at the intervening angular directions. In Klein coordinates the geodesic is a straight segment between positive radii on rays spanning angle less than \(\pi\); its polar angle strictly increases across that span, since its tangent determinant with the position has constant positive sign, and it never hits O. The chord stays in the radius-\(\tanh R\) Klein disk by Euclidean convexity, hence in hyperbolic radius \(R\). Its hyperbolic subsegment lengths add exactly. Using those admissible seam radii in the optical candidate and (2) gives the matching upper bound. As \(\alpha\le\mu\) and \(\sum\alpha=\beta_k-\beta_j\le\Theta\), the total value error is \(O_R(\mu\Theta)\), with no near-zero loss in this optical comparison. An actual zero endpoint instead uses its already pure O wire.

## 3. The true minimizers are priced jointly, including the near-zero residual

Fix the outer sector width \(\Theta<\pi\). For any two rails in it and \(a\le b\) positive, monotonicity of the hyperbolic chord in included angle gives a uniform gap below \(a+b\). Indeed for the comparison angle \(\Theta\), its distance \(H(s,b)\) for \(0\le s\le a\) satisfies
\[
 |\partial_s H|^2=1-\frac{\sinh^2 b\,\sin^2\Theta}{\sinh^2 H}
   \le 1-\frac{\sin^2\Theta}{4\cosh^2 R},
\]
using \(H\le s+b\le2b\) and \(\sinh(2b)=2\sinh b\cosh b\). Integrate from \(H(0,b)=b\). Thus \(a+b-D_{\rm target}\ge\gamma_{R,\Theta}\min(a,b)\) with \(\gamma_{R,\Theta}>0\), also when the smaller radius is the second one. If both radii exceed a sufficiently large fixed multiple of \(\mu\), the tested optical candidate from §2 is strictly shorter than \(a+b\). Every path with some internal radius zero has length at least \(a+b\) by radial total variation. Therefore a product minimizer has every radius positive and every pure arm positive (its folded angular difference is strictly between zero and \(\pi\)).

For each contact of that global product minimizer, holding its two neighbors fixed makes it a true minimum of the two Euclidean legs through its actual adjacent seam. The R145b adjacent selection makes exactly those two legs an actual geodesic between their real neighbor sites in the single assembled price. Consecutive such geodesics overlap their common **nonzero** pure arm, so the whole path is locally geodesic, hence true globally geodesic in the same ambient CAT(0) price. This is the independently audited common-core relay argument, here using exact local two-arm minima rather than a possibly unavailable smooth specular derivative at a capped boundary. It works for every relevant subchain in the same completed finite-chain price, regardless of accidental other remote identifications. In particular the product value error of §2 is now the actual mixed distance error. For the remaining labels with a smaller radius \(O_{R,\Theta}(\mu)\), both the actual price distance and the target are between \(|a-b|\) and \(a+b\) by their exact O wires. Their actual error is also \(O_{R,\Theta}(\mu)\). Same-rail and O rows were exact without this argument. This gives compact-sector uniform simultaneous approximation for all selected rails, not just the first and last rail.

## 4. Every finite hyperbolic-plane menu fits some sector

Given any finite \(F\subset\mathbb H^2\), put it in the Klein disk. It lies on one strict side of some complete hyperbolic geodesic: for example its Euclidean Klein abscissae are \(\le c<1\), and a vertical chord at an abscissa strictly between \(c\) and 1 lies beyond it. Take an auxiliary \(O_F\) on this chord. All geodesic directions from \(O_F\) toward \(F\) belong to the same strict open halfplane of the tangent plane; finitely many directions span an angular sector of width strictly less than \(\pi\). Choose a slightly larger fixed sector width still below \(\pi\) and a fixed \(R>0\) containing all their radii. Choose angular meshes including every required direction exactly and refine their largest gap to zero. Any repeated direction uses the same pure page. The previous sections give one fixed-field compatible price per finite chain jointly approximating every row of the target finite menu, in the same physical units. The auxiliary \(O_F\) is just a geometric label in that witness, not an obligation to change the designated pointed basepoint in the limit. No signed-copy theorem is needed for this extension beyond the perpendicular cross.

Invoke the established fixed-field R143b simultaneous-approximation completion lemma on the target \(\mathbb H^2\) using these finite menus, with common physical scale 1. It yields a single compatible spectral price system on its complete metric. The only external geometric pricing hypotheses were the admitted same-field pure planar price in R145b's adjacent relative extension, and fixed-field spectral compactness/completion. This argument does not transport an arbitrary earlier character, and varying the field with the mesh is not used. Other curvature scales follow by the allowed common physical rescaling, not by changing the within-proof target curvature.
