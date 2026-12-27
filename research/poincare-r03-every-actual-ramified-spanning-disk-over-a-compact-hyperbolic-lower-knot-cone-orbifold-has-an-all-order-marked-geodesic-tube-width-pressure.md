# Every actual ramified spanning disk over a compact hyperbolic lower knot cone orbifold has an all-order marked geodesic-tube width pressure

**R655 — marked cone-order geometric pressure, with actual physical width distinguished from geometric chain area.** Let \(p:Q\to S^3\) be an actual oriented simple threefold branched covering of the true knot \(K\) with the two genuine ramified and singleton elevations \(R,J\), each of longitudinal degree one. Supply any genuine embedded oriented spanning disk \(\Delta\) of \(R\) transverse to \(J\), and let \(w=|\operatorname{int}\Delta\cap J|\). For an integer \(q\ge2\), assume that the actual lower closed knot orbifold
\[
                          \mathcal O_q=(S^3,K;q)
\]
admits a genuine compact hyperbolic metric with its stated singular order \(q\) and no other singular stratum. Let \(L>0\) be the actual length of its singular geodesic \(K\). Let \(r>0\) be any supplied embedded metric tube radius of that actual singular geodesic, with the inherited actual cone-angle geometry and axial holonomy. Then
\[
       \boxed{\quad w\text{ is even},\quad w\ge2,\qquad
          L\sinh r<\pi\bigl[\,2w(1-1/q)-1\,\bigr].\quad}
\tag{1}
\]
In particular its genuine width exceeds
\[
                    \frac{1+L\sinh r/\pi}{2(1-1/q)}.
\tag{2}
\]
For \(q=2\), the actual local-axis involution argument additionally gives \(w\ge4\) as in the [direct actual order-two theorem](poincare-r03-every-actual-ramified-spanning-disk-over-a-compact-hyperbolic-order-two-lower-knot-orbifold-has-at-least-four-singleton-contacts.md), @21:48:44.605745Z; then (1) has precisely the area coefficient of the [actual upper order-two tube result](poincare-r03-every-actual-ramified-spanning-disk-in-the-compact-hyperbolic-order-two-upper-orbifold-has-a-marked-geodesic-tube-width-pressure.md), @21:52:04.665230Z. The proof of (1) here is independent of that extra width-four veto.

If the supplied actual \(q\) is even, (1) also holds with \(r\) replaced by **any actual embedded metric tube radius about the genuine upper \(R\)** disjoint from the upper singular \(J\), in the actual inherited hyperbolic orbifold \((Q,R;q/2,J;q)\) (an order-one mark means nonsingular). Its genuine \(R\) length is the same \(L\). The upper tube may have a different radius from the given lower tube. In all rows the supremum of the actual admissible tube radii in the fixed chosen metric can be used. No occurrence of any supplied compact hyperbolic metric is inferred; no uniform radius or length for arbitrary projections is claimed. Neither simply-connectedness of \(Q\) nor minimum width of \(\Delta\) is required.

## 1. Exact actual disk word, including the genuine framing shear

Write \(G=\pi_1(S^3\setminus\operatorname{int}\nu K)\) with actual preferred peripheral marks \(\mu,\lambda\), based compatibly up to conjugation, and let \(\rho:G\to S_3\) be the genuine monodromy. The preferred longitude centralizes the actual transposition \(\rho(\mu)\) and is even under the sign character, because this character is ordinary meridional exponent modulo two and the actual preferred longitude has exponent zero. The centralizer of a transposition in \(S_3\) consists of it and the identity, hence \(\rho(\lambda)=1\). The real ramified exterior torus has lattice \(\langle\mu^2,\lambda\rangle\), as the genuine ramified sheets are exchanged by odd meridional powers and fixed by even ones.

Truncate a genuine small boundary collar of the actual disk \(\Delta\) near \(R\) and a small genuine disk around each of its \(w\) actual transverse contacts with \(J\) in genuine knot tubes. The resulting actual punctured disk lies in the ordinary two-elevation exterior. Its one longitudinal outer rim has lower peripheral image
\[
                           \mu^{2s}\lambda
\tag{3}
\]
for an integer \(s\), with the lower orientation chosen so that the rim goes longitudinally once. This follows from its actual longitudinal degree one along the degree-two ramified torus lattice just computed. We do not set \(s=0\); its framing depends on the actual disk and actual projection. In the punctured disk each of the \(w\) true oriented inner rims is a genuine transverse singleton meridian. Transport them along genuine based disk paths and project to the actual lower exterior. Its actual fundamental-group boundary relation gives
\[
         \mu^{2s}\lambda
             =\prod_{i=1}^w u_i\mu^{\epsilon_i}u_i^{-1}
           \quad\text{in }G,\qquad \epsilon_i\in\{+1,-1\},
\tag{4}
\]
up to one simultaneous based conjugation. The signs here use the oriented actual boundary-word convention; no assertion about the sign of a particular contact is needed. Abelianizing the actual lower knot group gives \(\sum_i\epsilon_i=2s\), as the true \(\lambda\) has exponent zero. Thus \(w\equiv0\pmod2\) already before imposing a cone order. Neither the meridian framing shear nor this signed equality is silently removed.

Pass to the actual compact hyperbolic orbifold group
\[
               \Gamma_q=G/\langle\!\langle\mu^q\rangle\!\rangle .
\]
With bars denoting these true images, set
\[
       \tau=\bar\mu^{2s}\bar\lambda,\qquad
       s_i=\bar u_i\bar\mu^{\epsilon_i}\bar u_i^{-1}.
\]
Then the true carried relation is
\[
                            \tau=s_1\cdots s_w .
\tag{5}
\]
The genuine universal development of \(\mathcal O_q\) is \(\mathbb H^3\) with faithful orientable lattice \(\Gamma_q\). Its singular knot lifts to disjoint complete geodesic lines with exact point stabilizers the order-\(q\) axial rotations. The actual longitudinal traversal along any one chosen lifted singular line is a nonzero translation of length \(L\): its true stratum quotient is the original oriented singular circle, with no axial direction reversal. Explicitly a line reversal would have a fixed point on it, but that point's genuine local rotation group fixes the line pointwise. Lifting the actual tubular stratum shows that one longitudinal cycle maps to this translation, possibly with a rotational part. The actual meridian \(\bar\mu\) is the genuine order-\(q\) finite axial stabilizer generator so it acts trivially along that lifted line. Thus \(\tau\), including its actual framing shear in (5), is loxodromic with that axis and exactly this oriented nonzero translation. Each \(s_i\) is a genuine order-\(q\) rotation about a (possibly different) actual lifted singular line. If \(w=0\), (5) would give \(\tau=1\), impossible. Hence \(w\ge2\) by the genuine parity.

## 2. The marked finite polygon and its genuine cone-wedge corrections

Take a real point \(x\) on the genuine axis of \(\tau\) and use the actual left deck action to define
\[
        g_0=1,\quad g_i=s_1\cdots s_i,\quad x_i=g_i x\quad(0\le i\le w).
\]
Then \(x_w=\tau x\) and the real geodesic segment \([x_w,x_0]\) projects to one reversed traversal of the actual singular geodesic \(K\). Form the actual geodesic triangle fan
\[
                   Z_0=\sum_{i=1}^{w-1}[x_0,x_i,x_{i+1}]
\]
in the smooth actual universal hyperbolic space. Each summand is the oriented straight triangle on its three genuine finite points, with zero area for a degenerate simplex. We allow overlaps and degenerate triangles: this is a real finite geometric chain, not an asserted proper embedded spanning disk. The internal fan sides cancel, and
\[
        \partial Z_0=\sum_{i=1}^w[x_{i-1},x_i]+[x_w,x_0],
        \qquad \operatorname{Area}_{\rm sum}(Z_0)<\pi(w-1).
\tag{6}
\]
The strict area estimate is the ordinary finite hyperbolic triangle angle-defect formula, also valid with zero area in the degenerate case. Since \(w\ge2\), there is at least one triangle in this bound.

For \(q\ne2\) we must not assume an \(s_i\) reverses the whole direct side \([x,s_i x]\). Instead make one genuine cone-wedge correction for each real side. Let \(y_i\) be the orthogonal foot of the actual point \(x\) on the axis of \(s_i\), and put \(z_i=g_{i-1}y_i\). If \(x\) lies on the axis, use \(y_i=x\). Consider the actual oriented triangle
\[
                      Z_i=[x_{i-1},z_i,x_i]\quad(1\le i\le w).
\]
Its boundary is the two successive oriented edges \([x_{i-1},z_i]+[z_i,x_i]\) followed by \([x_i,x_{i-1}]\), so it exactly replaces the old oriented polygon side. Pulling back this triangle by \(g_{i-1}^{-1}\) gives the three genuine points \(x,y_i,s_i x\). If \(x\) is off the axis, the rays from \(y_i\) toward \(x\) and \(s_i x\) are perpendicular to that actual axis and are rotated by the actual meridian angle (or its inverse). Their smaller angle is \(2\pi/q\): the meridian traverses one fundamental sector of the genuine cone-angle-\(2\pi/q\) local chart. Even an unknown choice of a nontrivial rotation generator of order \(q\) would have smaller angle at least \(2\pi/q\), which suffices. If \(q=2\), they are opposite rays and the triangle is degenerate; if \(x\) is on the axis the triangle is also degenerate. For every \(q\ge2\) the genuine triangle estimate is accordingly
\[
                  \operatorname{Area}(Z_i)
                                  \le\pi(1-2/q).
\tag{7}
\]
For a nondegenerate triangle this follows by retaining its real angle at \(z_i\) in the hyperbolic angle-defect formula. A degenerate triangle contributes zero, and the right side is nonnegative.

The complete genuine finite chain
\[
                            Z=Z_0+\sum_{i=1}^w Z_i
\]
now satisfies
\[
 \begin{split}
       \partial Z&=\sum_{i=1}^w
                    \bigl([x_{i-1},z_i]+[z_i,x_i]\bigr)+[x_w,x_0],\\
       \operatorname{Area}_{\rm sum}(Z)
          &<\pi(w-1)+w\pi(1-2/q)
           =\pi[\,2w(1-1/q)-1\,].
 \end{split}
\tag{8}
\]
This is an actual chain of genuine hyperbolic triangles; the area is the sum of nonnegative triangle areas, so overlap cannot invalidate the bound used on integrals. The cone-edge correction, rather than the uncorrected side alone, is essential when the genuine meridian is not an involution.

Let \(\eta\) be any smooth orbifold one-form on the actual lower orbifold and \(\widehat\eta\) its invariant smooth lift to \(\mathbb H^3\). Under the actual deck transformation \(s_i\), the oriented edge \([x,y_i]\) is carried to \([s_i x, y_i]\), because the actual rotation fixes \(y_i\). The reverse of this last edge is \([y_i,s_i x]\). After the genuine translate \(g_{i-1}\), this proves exact cancellation of the integrals over the two successive wedge edges in (8). This uses the invariant form on the genuine universal cover and actual oriented paths; it does not presume a topological cancellation of physical singleton contacts of \(\Delta\). Ordinary Stokes on every actual smooth universal triangle and the final actual one-traversal segment now give
\[
                          \int_Z d\widehat\eta=-\int_K\eta.
\tag{9}
\]
Thus (8) and (9) produce a controlled-area geometric chain with the correct marked longitudinal integral in the actual cone orbifold, without any minimal-surface existence theorem.

## 3. The genuine cone tube form and the exact pressure

In the supplied embedded tube of radius \(r\) about the actual singular geodesic \(K\), use the genuine hyperbolic Fermi coordinates on its universal lifted tube: distance \(u\) from the line, oriented longitudinal arclength \(z\) along it, and normal angle \(\theta\). Its metric is
\[
                        du^2+\cosh^2u\,dz^2+\sinh^2u\,d\theta^2 .
\]
This is checked directly in the hyperboloid model by using coordinates \((\cosh u\cosh z,\cosh u\sinh z,\sinh u\cos\theta,\sinh u\sin\theta)\) with Lorentzian signature \((-+++)\). The actual local cone rotations quotient \(\theta\) with period \(2\pi/q\), and the actual axial holonomy identifies \((z,\theta)\) with \((z+L,\theta+\varphi)\) for its true normal angle \(\varphi\). Thus \(dz\) is invariant and descends. At the singular axis it is a smooth orbifold covector, since in the actual local universal hyperbolic chart it is the smooth coordinate differential of orthogonal projection to the axis and is invariant under its cyclic axial stabilizer. Its integral along the actual oriented singular circle is \(L\); this is the ordinary integration along the genuine geodesic stratum of the descended invariant form, or equivalently integration on one actual lifted segment of length \(L\), not division by the transverse rotation order.

Take nonzero smooth functions \(h\) with \(0\le h\le1\) supported in \((0,r)\) and exhausting it in the sense that
\[
          I_h=\int_0^r h(t)\cosh t\,dt\longrightarrow\sinh r.
\]
Set \(f_h(u)=I_h^{-1}\int_u^r h(t)\cosh t\,dt\), and define \(\eta_h=f_h(u)\,dz\) on the actual cone tube, extended by zero off it. It is a genuine smooth orbifold form: near the real singular axis \(f_h=1\) so its local lift is exactly the smooth invariant \(dz\); near the outer frontier \(f_h=0\), giving the actual zero extension with no singular cutoff. Embeddedness of the supplied actual tube makes this definition unambiguous. The invariant lift has differential of pointwise comass
\[
                     |f_h'(u)|/\cosh u=h(u)/I_h\le1/I_h
\]
on the tube, and zero off its support. This follows from the genuine metric above and is also valid in the original smooth local lift at the axis. Moreover \(\int_K\eta_h=L\). Inserting this exact form into (9), and bounding its integral on each actual triangle by its comass times area, gives
\[
                     L I_h\le\operatorname{Area}_{\rm sum}(Z).
\]
The left side tends to \(L\sinh r\) as the actual bump profiles approach the full interval. The actual finite polygon chain remains fixed. Combining with (8) proves (1), including its strict coefficient inequality. Because the same chain works for every supplied admissible tube radius of this fixed metric, the left weak inequality against the *same* area passes to their supremum and the strict right inequality remains valid, whether or not the supremal tube itself has embedded smooth frontier.

## 4. The even-order actual upper tube variant

If \(q\) is even, the genuine normal relator subgroup \(\langle\!\langle\mu^q\rangle\!\rangle\) is in \(\ker\rho\). The ordinary actual index-three subgroup \(G_0\le G\) for the original covering therefore descends to a genuine index-three subgroup \(\Gamma_0\le\Gamma_q\). The genuine hyperbolic orbifold cover by \(\Gamma_0\) has the same original underlier \(Q\) with exact local orders \(q/2\) on \(R\) and \(q\) on \(J\): in the real ramified local chart the degree-two transverse covering divides the local order by two, and in the real singleton chart it leaves it unchanged. Its actual \(R\) is a geodesic mapping longitudinally once to the same lower singular geodesic, hence of the same length \(L\). These are the actual inherited metrics and strata of the given simple covering, with the real ramification retained.

The true based loops of the punctured disk in the upper ordinary exterior already project to \(G_0\) in the compatible marking. Consequently all the true meridian conjugates and the outer rim in (5) belong to \(\Gamma_0\). The true outer rim projects to (3); its actual axis is the genuine chosen \(R\)-lift and it acts along it by one traversal of \(R\), possibly with a meridian shear at the order-\(q/2\) local inertia, which fixes the line. The same genuine triangles (6)–(8), now with the compatible choice of lift of \(R\), give (9) for any form invariant under this actual upper subgroup: each \(s_i\) and \(g_{i-1}\) belongs to it, so all wedge cancellations remain exact, and the last segment projects to the true \(R\) once. There is no extra factor from dividing by the transverse local inertia.

In any actual embedded metric tube around this \(R\) disjoint from the other actual singular \(J\), the same differential \(dz\) is smooth invariant in the actual local charts. These have transverse cone order \(q/2\), possibly one, instead of \(q\), but the Fermi metric and exact axial holonomy property are the same. Use the same smooth cutoff and genuine Stokes estimate as in §3, replacing \(K\) by \(R\). This gives exactly (1) for that genuine upper tube while allowing its actual radius to differ. No upper geometric assertion for odd \(q\) is made.

The conclusion is a genuine necessary width bound for embedded physical spanning disks in the specified actual hyperbolic cone metrics. The auxiliary finite polygon is not required to be an embedded disk or isotopic to \(\Delta\), and no unproved incompressibility, uniform tube geometry, or source recognition is used. \(\square\)
