# An actual regular cover with a large prime-field PSL-two deck subgroup has nonzero mod-prime first homology

## Actual field-coefficient free-action obstructions (R565)

Let \(\pi:V\to M\) be any genuine connected regular finite cover of closed connected oriented three-manifolds, with actual finite deck group \(Q\). Let \(p\) be a prime. Then
\[
                         H_1(V;\mathbb F_p)\ne0
\]
if either of the following actual deck subgroup conditions holds:
* \(Q\) contains \(C_p\times C_p\);
* \(Q\) contains an actual cyclic subgroup \(C_p\) and an actual normalizer which acts on its generator by exponent \(r\in\mathbb F_p^\times\) with \(r^2\ne1\).

In particular if the genuine finite deck group contains \(\operatorname{PSL}_2(\mathbb F_{p^f})\) for \(f\ge2\), or \(\operatorname{PSL}_2(\mathbb F_p)\) for prime \(p\ge7\), then the actual first homology of the covering manifold is nonzero over the characteristic prime. There is no claim for the cases \(\operatorname{PSL}_2(\mathbb F_p)\) with \(p=2,3,5\) solely by this second criterion. These conclusions do not require \(M\) to be SU(2)-cyclic, nor do they require the degree-\(|Q|\) cover to be an integral homology sphere. In the setting of an actual group surjection \(\pi_1(M)\twoheadrightarrow Q\), take its genuine connected regular kernel cover, and the same conclusions constrain that actual cover.

Suppose to the contrary that the actual \(H_1(V;\mathbb F_p)\) vanishes. By closed orientable Poincaré duality, \(V\) is a genuine mod-\(p\) homology sphere. The actual finite deck action is free and preserves the pulled-back orientation. Lift an actual cellular decomposition of \(M\). Exactly as in the [genuine localized period theorem](poincare-r03-a-genuine-regular-finite-cover-over-su-two-cyclic-cannot-have-first-homology-coprime-to-its-noncyclic-deck-order.md), but working directly over \(\mathbb F_p\), the exact augmented chain sequence
\[
 0\to\mathbb F_p\to C_3(V;\mathbb F_p)\to C_2(V;\mathbb F_p)
     \to C_1(V;\mathbb F_p)\to C_0(V;\mathbb F_p)\to\mathbb F_p\to0
\]
has free modules over the actual group ring \(\mathbb F_p[Q]\). Its degree-four splice and dimension shifts give periodicity of positive cohomology with period dividing four over \(\mathbb F_p\), and the same holds after restricting to every actual subgroup. No integral period claim is needed here.

For an actual subgroup \(C_p\times C_p\), the cohomology in degree \(n\) with trivial \(\mathbb F_p\)-coefficients has dimension \(n+1\) (each factor's standard cyclic resolution has zero cochain differentials and dimension one in every degree, and the tensor-product resolution gives the \(n+1\) summands). These dimensions are unbounded, incompatible with the actual period-four dimension shifts. This proves the first guard.

For the second guard restrict the genuine sequence to the actual order-\(p\) subgroup. Its class generates \(H^4(C_p;\mathbb F_p)=\mathbb F_p\): the successive Tate connecting isomorphisms take \(1\) in \(\widehat H^0(C_p;\mathbb F_p)=\mathbb F_p\) to that class because each actual middle module is free. The actual normalizer acts on this same chain sequence preserving its top and bottom \(\mathbb F_p\) classes and induces conjugation on the genuine cyclic action. Hence it fixes the actual degree-four generator. If \(p=2\) or \(3\) the \(r^2\ne1\) condition is vacuous. For \(p>2\), the standard mod-\(p\) cyclic cohomology ring is the exterior algebra on a degree-one generator tensored with a polynomial algebra on its degree-two Bockstein. Precomposing the degree-one cyclic character with \(g\mapsto g^r\) multiplies it by \(r\); naturality of the Bockstein does the same in degree two. Thus its square, a degree-four generator, is multiplied by \(r^2\). The actual invariant generator forces \(r^2=1\), a contradiction. This proves the second guard.

For the stated special-linear groups, use their genuine unipotents in the projective quotient. The images of the matrices
\[
                U(a)=\begin{pmatrix}1&a\\0&1\end{pmatrix},
                         \qquad a\in\mathbb F_{p^f},
\]
form an actual embedded additive subgroup \((C_p)^f\): no two distinct upper unipotents differ by a scalar central matrix even when \(p=2\). If \(f\ge2\) this is the first guard. This includes the order-four-field case at characteristic two. If \(f=1\) and \(p\ge7\), take the actual diagonal element \(D(t)=\operatorname{diag}(t,t^{-1})\) in \(\operatorname{SL}_2(\mathbb F_p)\) and its projective image. Its conjugation sends \(U(1)\) to \(U(t^2)=U(1)^{t^2}\) in the genuine projective cyclic subgroup of order \(p\). A generator \(t\) of \(\mathbb F_p^\times\) has \(t^4\ne1\), because \(p-1\ge6\). Thus the exponent \(r=t^2\) violates the second guard. Both applications are on the actual indicated subgroup of the finite acting deck group, not on an arbitrary representation over an algebraic closure. ∎