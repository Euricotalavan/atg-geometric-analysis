# Every actual long hidden-axis row has an exact Spin parity register for its marked branch longitude

**R623 — general hidden-degree marked determinant condition, without requiring a Pin extension to split.** Keep any genuine sufficiently long reciprocal upper integral homology sphere \(W\) in the actual hidden-commensurator scope, the true group \(\Gamma=\pi_1(W)\), positive commensurator \(C\), normalizer \(N\), and actual action \(\rho:C\to S_n\) on the \(n=[C:N]\) conjugates of \(\Gamma\). Retain the genuine selected reflection lift \(s\) of order two and its actual sign-double orbifold group \(C_\sigma=\langle\Gamma,s\rangle\) with ordinary underlier the same original \(Q\) and its genuine one branch knot \(J\). Let \(k\) denote the number of fixed letters of \(\rho(s)\), and put \(h=(n-k)/2\). By [the actual regular-abelian axis theorem](poincare-r03-the-actual-hidden-conjugate-action-has-a-regular-abelian-axis-image-and-kills-the-primitive-short-core.md), \(k=1\) for odd \(n\) and \(k=2\) or \(4\) for even \(n\). The distinguished actual letter is one of these fixed letters.

Use the true preferred branch peripheral basis \((\mu,\lambda)=(\mu_J,\lambda_J)\). After coherent actual basing, \(\rho(\mu)=\rho(s)\). The actual longitude permutation commutes with this involution, so it has three pieces of finite data: its permutation \(\pi\in S_h\) of the unordered meridional pairs, its \(h\) internal pair-flip parities with sum \(F\bmod2\), and its permutation \(\tau\) of the \(k-1\) other fixed letters (the genuine distinguished letter is itself fixed by the longitude). In every such actual hidden row,
\[
                 \operatorname{sign}(\pi)
                      =\operatorname{sign}(\tau)=(-1)^F .
\]
This is a necessary equality from the actual Spin lift on the perfect homology sphere, even when a lift of the reflection element to a specified Pin double would have order four and no homomorphic extension over \(C_\sigma\) were possible.

In particular if \(k=1\) or \(2\), the actual pair permutation is even and the total flip parity is zero. If \(k=4\), its parity is odd exactly when the permutation of the three other singleton letters has the single transposition cycle type \(2+1\). In the genuine (possibly disconnected) \((n-1)\)-sheet cover of \(Q\) furnished by the other-letter permutation action of \(C_\sigma\), these are actual marked parity restrictions on longitudinal orbits of the ramified pairs and singleton sheets. If their respective numbers of cycles are \(c_\pi,c_\tau\), with the empty singleton set assigned zero cycles and positive sign, then
\[
                         h-c_\pi\equiv k-1-c_\tau
                                      \equiv F\pmod2 .
\]
No transitivity of this other-letter action, existence of a hidden row, or recognition of the original unknown source is inferred.

## 1. The genuine Spin lift on the actual perfect closed group

The actual image \(\rho(\Gamma)\) lies in the positive permutation subgroup \(A_n<SO(n)\), since \(\Gamma\) is perfect. Pull back the ordinary central double \(\operatorname{Spin}(n)\to SO(n)\) to this actual permutation representation. The actual closed hyperbolic \(W\) is aspherical, so its integral homology sphere condition gives \(H^2(\Gamma;C_2)=H^2(W;C_2)=0\) and \(H^1(\Gamma;C_2)=0\), with trivial coefficients in the central extension. Hence the actual homomorphism \(\rho|_\Gamma\) admits a unique homomorphic Spin lift \(\widehat\varrho:\Gamma\to\operatorname{Spin}(n)\), exactly by the standard central-cocycle adjustment and uniqueness calculation used in the [actual binary \(A_6\) theorem](poincare-r03-the-two-actual-sixfold-ordinary-covers-in-the-seven-conjugate-hidden-row-have-binary-icosahedral-quotients-from-one-common-binary-layer.md). We do not need this lift to surject onto any finite Spin preimage, nor any assertion that the actual permutation subgroup is \(A_n\).

Use the real negative-Clifford convention \(\operatorname{Pin}^-(n)\) and choose either lift \(t\) of the actual permutation \(v=\rho(s)\) to that double. Because the actual \(s\) normalizes \(\Gamma\), the homomorphism obtained from \(\widehat\varrho\) by conjugating with \(t\) and precomposing with inverse conjugation by \(s\) is another Spin lift of the very same \(\rho|_\Gamma\). Indeed \(t\) normalizes the even Spin subgroup, and after projecting the conjugations are by the same actual permutation \(v\) and its inverse. By uniqueness the new lift equals the old one, giving
\[
                    t\,\widehat\varrho(\gamma)t^{-1}
                             =\widehat\varrho(s\gamma s^{-1})
                    \qquad(\gamma\in\Gamma).
\]
This is an actual conjugation identity on the closed group, independent of the central choice of \(t\) and of the order of \(t\). It neither assumes \(t^2=1\) nor constructs a homomorphism of the complete reflection extension.

Every genuine meridional generator about the single actual circle \(J\) is conjugate in \(C_\sigma\) to the actual lift \(s\) of its nonfree reflection; choose the coherent peripheral basing so that this true order-two meridian is \(s\) (or conjugate both peripheral elements by the same access). The actual longitude lies in \(\Gamma\), since its linking number in the integral homology sphere \(Q\) is zero and the genuine sign-double character is linking modulo two. The two actual peripheral elements commute in \(C_\sigma\), as they are the images of the actual torus-boundary commuting generators before imposing the order-two meridional relation. Consequently \(\widehat\varrho(\lambda)\) is an even Spin element commuting with \(t\), by the exact conjugation identity, even if \(t\) itself is not an involution. This is why the longitude restriction does not require solving the extension-lifting question.

## 2. The negative eigenspace determinant and both parities

With respect to the original real \(n\)-coordinate permutation representation, let \(U_-\) be the negative-one eigenspace of \(v=\rho(s)\). It has dimension \(h\), with orthonormal basis \(u_1,\ldots,u_h\) the normalized coordinate difference vectors of the \(h\) genuine swapped pairs of letters. The Pin lift \(t\) can be represented by \(\pm u_1\cdots u_h\) in the real Clifford algebra, since the product of the hyperplane reflections with these orthogonal normal vectors is precisely \(v\). Put \(a=\widehat\varrho(\lambda)\) and \(w=\rho(\lambda)\). The permutation \(w\) preserves \(U_-\), since it commutes with \(v\). Conjugation by the even Spin element \(a\) acts on the real Clifford vectors by the ordinary orthogonal action of \(w\). Thus
\[
 a t a^{-1}
   =\pm w(u_1)\cdots w(u_h)
   =(-1)^F\operatorname{sign}(\pi)\,t .
\]
Indeed the pair permutations permute these basis vectors and the internal flips multiply them by their individual signs, and mutual anticommutation gives the sign of the permutation when reordered. Equivalently the multiplier is \(\det(w|_{U_-})\). The genuine commutation \(at=ta\), proved in §1, implies the multiplier is \(+1\).

On all \(n\) original letters the sign of \(w\) is \((-1)^F\operatorname{sign}(\tau)\): permuting the swapped pairs contributes the square of their permutation sign, hence no sign, while the individual pair flips and the singleton permutation contribute exactly the indicated factors. Since the actual longitude lies in the perfect \(\Gamma\), its total sign is \(+1\). Combining these two independent equalities gives the displayed register. The distinguished actual letter is fixed because \(\rho(\Gamma)\) fixes it. It contributes no factor in the singleton sign, so \(\tau\) is precisely the permutation of the other \(k-1\) fixed letters. When \(k=1\) or \(2\) this is the trivial action on a set of zero or one elements. When \(k=4\) the only odd permutations of the three other singleton elements have cycle partition \(2+1\). Finally the sign of a permutation of \(d\) objects with \(c\) cycles is \((-1)^{d-c}\), yielding the equivalent parity of cycle counts. These arguments do not assume the two branch halves or the remaining letters form a common orbit.

## 3. Actual covering and peripheral interpretation, with no transitivity assumption

The genuine \(C_\sigma\)-action on the other \(n-1\) letters is well defined, since \(C_\sigma\le N\) fixes the distinguished conjugate. It may have several orbits. For each orbit, pulling back a stabilizer of an actual letter gives a genuine connected orbifold covering of the original reflection quotient \(C_\sigma\backslash\mathbb H^3\), and their disjoint union is the actual possibly disconnected \((n-1)\)-sheet comparison of its ordinary underlier \(Q\). The original local meridian acts on these sheets exactly through its \(h\) transposition pairs and \(k-1\) singleton sheets. The corresponding real ordinary local branches have transverse degrees two and one, respectively. Our parity statement refers to the union of these actual finite covers; it does not claim that each separate connected component satisfies a determinant identity independent of the other components.

At each real orbit of \(\pi\) of length \(b\), let \(\epsilon\) be the total of the internal flips on that orbit modulo two. The actual connected peripheral elevation over that pair orbit has sublattice
\[
                     \langle2\mu,\ \epsilon\mu+b\lambda\rangle .
\]
To check equality, an element of the genuine boundary torus group fixing a chosen actual sheet in that orbit must have longitude exponent divisible by \(b\), and its meridian parity must cancel the accumulated internal flip, since the meridian itself flips that pair. This is exactly the claimed full stabilizer sublattice. The actual cap fills along the primitive lifted \(2\mu\) and gives transverse degree two, longitudinal degree \(b\). For a singleton cycle of length \(d\) under \(\tau\), the genuine meridian is trivial on it and the longitude requires exponent divisible by \(d\). The exact full lattice is \(\langle\mu,d\lambda\rangle\), with actual cap meridian \(\mu\), transverse index one and longitudinal degree \(d\). These are the same local degree computations as in the actual seven-conjugate subgroup comparison, now without an assumption of a transitive six-letter action. The sum of all \(\epsilon\)'s is exactly \(F\), and the actual pair and singleton cycle counts give the stated aggregate parity restrictions.

In particular the marked even-pair obstruction in the previous seven-conjugate theorem is a case of this general whole-permutation determinant argument, rather than a consequence peculiar to an available full Pin lift. This general statement concerns every actual sufficiently long reciprocal hidden row in the earlier geometric setup and nothing about arbitrary hypothetical actions or unrelated finite representations. \(\square\)
