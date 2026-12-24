# One actual pants book has minimum-order caps with two different homology groups

There is a single actual genus-two-boundary pants book \(P\) with supplied hyperelliptic ball quotient, \(T=T_0=\mathbb Z/2\), and actual minimum \(|H_1(M;\mathbb Z)|=4\) among all rational homology sphere handlebody caps. Its genuine minimum-order equivariant caps attain both of the possible total branch counts, two and three. Their actual first homology groups are respectively \(\mathbb Z/4\) and \((\mathbb Z/2)^2\). The old parent, the original three proper branch arcs, and the one actual closed interior branch component remain fixed. This is nonvacuity of the [sharp marked branch range](poincare-r03-minimum-order-caps-of-an-actual-rational-ball-parent-have-an-exact-branch-component-range.md), not a closed recognition claim.

## 1. Use fixed genuine collar parameters and read two boundary cycles

Take a true oriented pants product with oriented boundary circles \(d_1,d_2,d_3\) and heights \([-1,1]\). Attach the first two actual feet to one oriented solid torus \(W\) in the coherent-sign model of the [repeated binding ball quotient](poincare-r03-a-coherently-repeated-binding-in-an-actual-pants-book-still-gives-a-genus-two-ball-quotient.md), and the third to a separate true solid torus \(V\). In each binding use coordinates \((\theta,s)\in\mathbb R^2/\mathbb Z^2\) for the oriented torus basis \((\sigma,\kappa)\). Choose the actual slopes
\[
       (\sigma_W,\kappa_W)=(\lambda_W,-\mu_W),\qquad
       (\sigma_V,\kappa_V)=(\mu_V+4\lambda_V,\lambda_V).
\]
In the actual attaching annuli parametrize the oriented page boundary by \(\theta\) and use \(s=s_j-\varepsilon t\) on the page with height \(t\); take small \(\varepsilon>0\), the two \(W\)-feet centered at distinct \(s_1,s_2\), and one \(V\)-foot. These gluings reverse the outward boundary orientations of the two oriented attaching surfaces and have coherent positive core directions. In particular they are precisely allowed actual maps for the cited ball quotient; there is no assertion about a different annular sign arrangement.

Write \(t_W,u\) for the true cores of \(W,V\). Graph-of-spaces homology has one extra free graph class \(z\) from the two mouths of \(W\). The oriented page boundary relations are \(d_1=d_2=t_W,\ d_3=4u,\ d_1+d_2+d_3=0\). Thus
\[
       H_1(P;\mathbb Z)=
       \mathbb Z z\ \oplus\
       (\mathbb Zt_W\oplus\mathbb Zu)/\langle 2t_W+4u\rangle ,
       \qquad T=\langle t_W+2u\rangle\cong\mathbb Z/2 .
\]
In particular \(P\) is a rational homology handlebody: its true sole boundary is genus two, and Euler characteristic with \(b_1=2\) gives \(b_2=0\).

For the needed genuine boundary image, let \(p_+,p_-\) be copies of the same interior page basepoint. In each horizontal page use copies of the same paths from that point to the three marked \(\theta=0\) boundary points. Since the attaching strips have the displayed uniform transverse sign, each complementary annular strip of either binding goes from a plus rim to a minus rim. Use the actual \(\theta=0\) transverse arc in each strip and the two chosen page access paths to make paths \(\Gamma_1,\Gamma_2,\Gamma_3:p_+\to p_-\) on \(F\). Here the first two use the two complementary strips of \(W\), and \(\Gamma_3\) uses \(V\)'s sole complementary strip. Thus \(\Gamma_1\Gamma_3^{-1}\) and \(\Gamma_2\Gamma_3^{-1}\) are actual closed boundary cycles. Their sum in \(H_1(P)\) equals
\[
                            -\kappa_W+2\kappa_V=2u .
\]
To check the marked equation, complete each path by the same vertical interior path \(p_-\to p_+\). The product rectangles of the page access paths carry each such loop to the based half-height paths to the relevant foot centers and back, together with the actual transverse strip arc prolonged by the two half-foot segments at \(\theta=0\). In the sum of the two \(W\)-loops each center receives exactly one arriving and one leaving path, so these old planar accesses cancel integrally. The two prolonged \(W\)-strips traverse the full negative \(\kappa_W\) circle on its actual torus. The one prolonged \(V\)-strip traverses the negative \(\kappa_V\) circle, and it is subtracted twice. The inserted vertical paths cancel in that signed sum. This keeps the actual coordinate signs and uses no free change of generators to infer the boundary image. The meridian direction \(-\kappa_W=\mu_W\) maps to zero in the solid torus, and \(\kappa_V\) maps to \(u\), as used above.

A genuine \(W\)-foot rim on the horizontal page also supplies \(t_W\) in the boundary image. Therefore the actual nonzero torsion class \(t_W+2u\) belongs to that image, proving \(T_0=T\).

## 2. Apply the exact matching theorem to this unchanged parent

The supplied coherent repeated involution has genuine ball quotient; the separate foot has even winding four. Its explicit branch model in §2 of the [coherent book proof](poincare-r03-a-coherently-repeated-binding-in-an-actual-pants-book-still-gives-a-genus-two-ball-quotient.md#2-exactly-the-attaching-signs-that-are-used) makes one true interior closed branch component, in agreement with \(c=\dim T/2T=1\) by transfer. Also \(d=\dim\operatorname{im}(T_0\to T/2T)=1\). The [minimum-order theorem](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md) gives unrestricted order \(4\), and the [exact branch range](poincare-r03-minimum-order-caps-of-an-actual-rational-ball-parent-have-an-exact-branch-component-range.md) realizes total counts \(2,3\) at that order with actual equivariant caps of the same \(P\). The closed mod-two transfer gives ranks \(1,2\), respectively, hence \(\mathbb Z/4\) and \((\mathbb Z/2)^2\) at order four. The two supplied caps change only the opposite matching and its lift; they do not move the fixed actual collar signs or the old branch components.
