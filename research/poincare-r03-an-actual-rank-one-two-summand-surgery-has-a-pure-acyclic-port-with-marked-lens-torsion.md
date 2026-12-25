# An actual rank-one two-summand surgery has a pure acyclic port with marked lens torsion

Supply an actual knot \(K\) in an oriented integral homology sphere \(Y\), with \(\dim_{\mathbb C}I^\#(Y)=1\), and its genuine preferred integral filling
\[
                         Y_{\pm pq}(K)=N_p\#N_q ,
                    \qquad p,q>1,\qquad (p,q)=1 .
\]
Here \(N_p,N_q\) are actual oriented rational homology spheres, of integral homology orders \(p,q\), with their **supplied framed ranks** equal to those orders. Neither is assumed a lens. Let \(u_d\) be the genuine projection to \(H_1(N_d)\) of the old meridian (equivalently, the actual surgery dual up to sign). It generates \(H_1(N_d)\cong C_d\) for \(d=p,q\).

Then one actual summand \(N_d\), with other order \(s=pq/d\), has both of the following properties for **every** nontrivial \(d\)-th root \(\zeta\), including proper divisor orders:

* The true unitary character \(\chi_\zeta\) on it taking \(u_d\) to \(\zeta\) has acyclic complex local homology. Consequently its genuine connected \(d\)-sheeted abelian cover is a rational homology sphere.
* The absolute Reidemeister torsion in that character is
\[
                      |\tau(N_d,\chi_\zeta)|
                              =\frac1{|1-\zeta|\;|1-\zeta^s|}.
\]
This is marked **absolute torsion** of the familiar lens form, not a recognition of the actual summand as a lens space.

In particular, if one actual summand is a lens with a supplied genus-one marking in which its genuine projected dual is neither named solid-torus core up to sign, the other actual summand must satisfy both conclusions. No claim that these markings or such a surgery occur on an arbitrary original is made.

## 1. The pure flat port does not use a lens model

Actual framed connected-sum rank multiplicativity gives rank \(pq\) for this genuine filling. It applies to these actual ranks, not to orders in place of ranks: use [Baldwin--Sivek, *Instanton L-spaces and splicing*, Lemma 4.1 and Corollary 4.2, printed pp. 12--13](https://arxiv.org/pdf/2103.08087#page=12) on the two genuinely once-punctured factors with equatorial sutures, and cancel the factor of two for the extra puncture on each side. The [arbitrary-ambient integral coherent-chain theorem](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) therefore applies to this actual surgery. It gives the normalized alternating Alexander polynomial and the same degree bound as in the [actual binary port theorem](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md).

In the mixed characters, nontrivial on each true punctured summand, both summand \(H_0\)'s vanish, while the sphere has \(H_0=\mathbb C\). The genuine Mayer--Vietoris sequence gives nonzero filled \(H_1\). Both the actual attaching torus and the integral filling solid torus have acyclic character complexes here, since the old meridian is nontrivial and represents the filled core up to sign. Hence the old exterior has nonzero first character homology. Specialization of the cyclic Alexander module gives vanishing of the actual \(D\) on every mixed root, exactly as in [the actual extension to an arbitrary rank-minimal complementary piece, §1](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#1-a-true-rational-homology-sphere-summand-with-trivial-character-contributes-its-exact-order). This uses the true sphere and both nontrivial characters, not a lens description of either summand.

For clarity the input to the binary argument is only this actual alternation and mixed-root vanishing. In §1 of the [binary port theorem](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md#1-a-genuine-binary-array-and-its-mixed-fourier-values), the finite \(pq\)-array \(A\) is obtained from the true cumulative coefficients (with its stated odd-span endpoint correction). Its mixed Fourier values are those of \(n/(pq)\). Thus \(A_n-n/(pq)\) is the sum of two genuine periodic arrays of periods \(p,q\), with the common constant put in either. The exact integer separation in the two CRT coordinates gives two binary sequences. One is nondecreasing by the zero-zero and one-one extremal inequalities. The pure transform of a step gives a monomial after division by
\[
 T(t)=\frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)} .
\]
This is the pure Fourier calculation in [§2 of that proof](poincare-r03-an-actual-rank-one-two-lens-surgery-has-a-marked-core-port-and-a-short-opposite-coefficient-register.md#2-one-ordered-binary-sequence-is-a-step-determine-its-actual-lens-mark), before its separate lens-specific interpretation. In particular the one nondecreasing sequence supplies a single actual order \(d\) with \(|D(\zeta)/T(\zeta)|=1\) for all nontrivial pure \(d\)-characters, not merely for one primitive root. No lens-specific argument is involved in selecting this port. The pure value of \(T\) is nonzero and
\[
                  |D(\zeta)|=|T(\zeta)|
                                  =s\,\frac{|1-\zeta|}{|1-\zeta^s|}.
\]

## 2. True character homology and torsion on that actual summand

For each such pure character, the old exterior's \(H_1\) now vanishes by cyclic Alexander specialization, since \(D(\zeta)\ne0\). The same actual filling acyclicity gives zero \(H_1\) of the filled comparison. In its genuine summing-sphere sequence, the character is trivial on \(N_s\) and nontrivial on \(N_d\). The map on \(H_0\) from the actual sphere to the trivial punctured side is an isomorphism; the other punctured side has zero \(H_0\). Since \(H_1(S^2;\mathbb C)=0\), it follows that
\[
                H_1(Y_{\pm pq}(K);\mathbb C_{\chi_\zeta})
                        \cong H_1(N_d;\mathbb C_{\chi_\zeta}).
\]
Here puncturing a ball preserves first homology with this local system, and the trivial punctured \(N_s\) contributes none by rational homology. This proves the claimed zero \(H_1\). The nontrivial closed character has zero \(H_0,H_3\) (the latter by orientable twisted duality), and Euler characteristic zero gives zero \(H_2\). Its whole complex is therefore acyclic. In the actual finite abelian cover of \(N_d\), the complex regular representation of \(C_d\) decomposes into all these local systems and the trivial one. Every first-homology summand vanishes over \(\mathbb C\), including the trivial one by the original rational homology. This is the genuine covering-space decomposition, so the abelian cover is a rational homology sphere.

For the absolute torsion, use the [based sphere-sum chain verification with trivial-character summand, §1](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md#1-a-true-rational-homology-sphere-summand-with-trivial-character-contributes-its-exact-order). In the present pure character its nontrivial summand is the just-proved acyclic \(N_d\), and the actual trivial \(N_s\) contributes the ordinary based two-to-one handle block with absolute determinant \(s\). The genuine connected-sum top cell has zero boundary component there by ordinary orientability. Thus the absolute filled torsion is \(s|\tau(N_d,\chi_\zeta)|\). The integral [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2, printed p. 79](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) gives it as \(|D(\zeta)|/|1-\zeta|^2\) in the same actual character. Substitute the pure value of \(D\) above and cancel \(s\) to obtain the stated torsion.

Finally, for an actual lens port with a supplied genuine \(d/r\) unknot marking and projected dual \(k\), the pure torsion determines flatness exactly as in the last half of §2 of the binary theorem: using the real other order and actual linking congruence, flatness requires \(k=\pm1\) or \(kr=\pm1\bmod d\) by the squared-character coefficient test. This same proof uses no lens description of the other summand. Thus a genuine lens with neither named core mark cannot be the port selected here. This is only a necessary condition in the supplied comparison, with no substitution of an unmarked group or generic lens for either actual summand.