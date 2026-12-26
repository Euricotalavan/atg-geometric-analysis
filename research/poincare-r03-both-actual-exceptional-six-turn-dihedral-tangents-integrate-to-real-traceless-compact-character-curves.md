# Both actual exceptional six-turn dihedral tangents integrate to real traceless compact character curves

**R566/567 — genuine equivariant unobstructedness.** Take the actual six-turn native exterior \(E_j\), with positive \(j\), sufficiently large prime \(D=24j-1\), and an actual nonzero binary-dihedral phase on either exceptional line \(s=\pm r\) of the [exact tangent theorem](poincare-r03-both-actual-exceptional-six-turn-traceless-dihedral-germs-have-exact-one-dimensional-complex-tangent.md). Then through this genuine compact character there is a nonconstant real analytic local curve of actual traceless \(SU(2)\) characters. Every point in its sufficiently small neighborhood has trivial true preferred longitude, by [the actual antipodal local-germ theorem](poincare-r03-the-actual-six-turn-exceptional-traceless-dihedral-germs-have-identically-trivial-native-longitude.md). In particular this is **actual real integrability** of the tangent, not an inference from a nonzero complex tangent alone.

## 1. A genuine finite central extension and its actual orientation-reversing symmetry

Write \(G=\pi_1(E_j)\), with actual meridian \(X\), and let
\[
 \bar G=G/\langle\!\langle X^2\rangle\!\rangle,\qquad
 G^\sharp=G/\langle\!\langle X^4,\ [X^2,g]\ (g\text{ a generator})\rangle\!\rangle .
\]
The first is the actual order-two meridional orbifold group of the genuine branch filling. Its actual parity subgroup is the fundamental group of the true closed degree-two cyclic branched cover \(W_2\) by the genuine lifted meridian filling, as in the prime-determinant theorem. The group \(G^\sharp\) has a central element \(z=X^2\) of order dividing two, with quotient \(G^\sharp/\langle z\rangle=\bar G\). At the actual binary-dihedral representation \(\rho\) it has the value \(-I\), so \(z\) genuinely has order two and the quotient kernel is exactly the central \(C_2\). The genuine \(\rho\) factors through \(G^\sharp\), and its adjoint module \(V=\mathfrak{su}(2)\), with the actual real conjugation action, factors through \(\bar G\).

Use the genuine orientation-reversing meridian-reversing involution \(\tau\) on the actual exterior, and the actual based automorphism \(\alpha\) of the preceding antipodal theorem. Choosing an actual path \(\gamma\) from the basepoint to its involutive image gives \(\alpha(g)=\gamma\tau(g)\gamma^{-1}\), with any earlier common inner change absorbed by changing this path. Since the homeomorphism has order two, \(w=\gamma\tau(\gamma)\) is a genuine based loop satisfying
\[
                 \alpha^2=\operatorname{inn}(w),\qquad \alpha(w)=w .
\]
The latter equality follows literally by applying the path formula and cancelling \(\gamma\). The actual based formula sends \(X\) to \(X^{-1}\); it follows that \(\alpha\) preserves the defining relations of \(G^\sharp\), and on that group \(\alpha(z)=z\).

The actual compact binary-dihedral point on an exceptional line is fixed as a character by this \(\alpha\), as already verified by the actual phase swap in the antipodal theorem. The normalized conjugator there is unitary and, after multiplication by a scalar to make determinant one if necessary, gives \(S\in SU(2)\) with \(\rho(\alpha(g))=S\rho(g)S^{-1}\). The genuine irreducibility of \(\rho\) makes its centralizer in \(SU(2)\) exactly the central sign. Comparing the two formulas for \(\rho(\alpha^2(g))\) yields
\[
                          S^2=\rho(w) (-I)^\varepsilon
                =\rho(w z^\varepsilon)
\]
for one \(\varepsilon\in\{0,1\}\).

Adjoin to the actual group \(G^\sharp\) a single extension generator \(u\), with
\[
           u g u^{-1}=\alpha(g),\qquad u^2=w z^\varepsilon .
\]
Call the resulting algebraic group \(\Gamma^\sharp\). It contains \(G^\sharp\) as an actual index-two subgroup: the two normal forms \(g\), \(gu\) with \(g\in G^\sharp\) give an associative multiplication, using precisely \(\alpha^2=\operatorname{inn}(w z^\varepsilon)\) and \(\alpha(w z^\varepsilon)=w z^\varepsilon\). In particular imposing these relations does not collapse the subgroup. The chosen \(\rho\) extends to an actual \(SU(2)\) representation \(\rho_\Gamma\) by \(u\mapsto S\). This is an algebraic finite extension used for equivariant deformation; we do not claim that it is the fundamental group of an additional manifold.

## 2. Exact real cohomology vanishing in the equivariant extension

For all sufficiently large \(j\), the actual \(W_2\) is closed hyperbolic by the [genuine all-degree capped geometry theorem, §1](poincare-r03-the-actual-six-turn-native-branched-caps-are-uniformly-hyperbolic-in-every-degree-and-integral-only-in-degrees-one-and-five.md#1-the-unconditional-late-all-degree-geometry-and-exact-integral-register). In particular it is a closed orientable aspherical three-manifold, so its ordinary local-system cohomology agrees with its group cohomology. Its actual cyclic branch deck is orientation preserving. The orientable Poincaré duality pairing for the real orthogonal adjoint local system \(V\), using its invariant inner product, is nondegenerate:
\[
                 H^1(W_2;V)\ \otimes\ H^2(W_2;V)
                         \longrightarrow \mathbb R .
\]
The actual finite quotient \(\bar G/\pi_1(W_2)=C_2\) acts on this pairing preserving it, because the real branched deck preserves orientation and the adjoint coefficient transports preserve the inner product. Group cohomology of the quotient finite group with real-vector-space coefficients vanishes in positive degree, by averaging the cochains (or exactness of the invariants functor). Consequently the extension spectral sequence identifies \(H^*(\bar G;V)\) with the invariant part of the actual \(W_2\) cohomology. The pairing remains nondegenerate between the invariant parts: for a nonzero invariant vector choose a partner with nonzero pairing, and average the partner over the finite deck group. Likewise the central finite kernel \(C_2=\langle z\rangle\) acts trivially on \(V\), so the same averaging/extension argument gives \(H^*(G^\sharp;V)=H^*(\bar G;V)\).

From the exact tangent theorem the complexification of \(H^1(\bar G;V)\) has dimension one, so its real dimension is one as well (cohomology with these real finite-dimensional coefficients commutes with complexification, or use the finite group-presentation cocycle equations in degree one). The actual normalized character involution acts by \(+1\) on this space. This is exactly the action in the finite extension \(\Gamma^\sharp/G^\sharp\): the group automorphism is the actual \(\alpha\) and its coefficient comparison is conjugation by the chosen \(S\) or its inverse according to pullback convention. These two equivalent generator actions on cohomology are inverses and give the same involution. The basepoint and central sign choices have no effect on that action.

The actual \(\tau\) lifts to the actual \(W_2\): the true exterior meridional character changes sign and therefore preserves its kernel modulo two, and the lift extends through the genuine branched meridian cap. Every such lift reverses the orientation, as is already true on every unbranched local sheet. Its map on the invariant Poincaré pairing above multiplies the pairing by \(-1\), since it reverses the actual fundamental class and its coefficient comparison still preserves the adjoint inner product. Thus \(H^2(G^\sharp;V)\) is dual to the one-dimensional \(H^1(G^\sharp;V)\) with the opposite symmetry sign. It has dimension one and the extension involution acts there by \(-1\). Finally use the index-two extension \(\Gamma^\sharp/G^\sharp\) and the real averaging argument again:
\[
                  H^1(\Gamma^\sharp;V)\cong\mathbb R,\qquad
                  H^2(\Gamma^\sharp;V)=0 .
\]
The genuine restriction in degree one is an isomorphism onto the invariant part; hence a nonzero first-cohomology class restricts to a nonzero genuine \(G^\sharp\) class. No duality is assumed for a nonmanifold quotient, and no dimension is inferred from a mod-prime lower rank.

## 3. Formal real lifting and the actual analytic compact branch

Here is an explicit unobstructedness argument, including the passage to real compact representations. Choose a real adjoint cocycle on \(\Gamma^\sharp\) with nonzero class in the displayed \(H^1\). It gives a first-order formal \(SU(2)\) representation by multiplying \(\rho_\Gamma(g)\) on the left by the exponential of the cocycle times a formal variable \(\epsilon\). To extend a representation modulo \(\epsilon^{n+1}\) to modulo \(\epsilon^{n+2}\), choose arbitrary formal unit-quaternion lifts of its values. Such local lifts exist by lifting their Lie-algebra logarithms relative to \(\rho_\Gamma\). Their multiplicativity defect at the next order has the form \(1+\epsilon^{n+1}c(g,h)\) with \(c(g,h)\in\mathfrak{su}(2)\). Associativity of triple multiplication gives
\[
 c(g,h)+c(gh,k)=\operatorname{Ad}_{\rho_\Gamma(g)}c(h,k)+c(g,hk).
\]
Thus this is an actual adjoint group two-cocycle. Since \(H^2(\Gamma^\sharp;V)=0\), it is the coboundary of a real one-cochain \(b\). Multiplication of each lifted value by \(\exp(-\epsilon^{n+1}b(g))\) cancels the defect at that order while retaining all lower coefficients. Inducting yields a genuine compatible formal real unit-quaternion representation on \(\Gamma^\sharp\) with the prescribed nonzero first-cohomology class. No convergence of that formal series is assumed.

Restrict to \(G^\sharp\) and then the original actual exterior group \(G\). The original first-order class remains nonzero, by the invariant restriction result and the fact that inflation from \(\bar G\) to \(G\) is injective on cocycles modulo coboundaries. The latter also follows directly: a coboundary after composing with the onto map is the same coboundary on the quotient. The central element \(z\) still maps exactly to \(-I\) in the formal series, since it squares to \(I\) and has constant value \(-I\); a first nonzero correction at any positive order would have nonzero coefficient after squaring, as the characteristic is zero. Thus this is a formal real **traceless** exterior representation.

To obtain a real analytic solution, use an actual real \(SU(2)\) conjugacy slice, not a claim that every complex fixed character is unitarizable. Normalize \(X\) to \(J\) by real compact conjugation, which can be chosen real analytically near the base in the true traceless conjugacy class. Impose \(\operatorname{Im} P_{11}=0\). The real residual centralizer of \(J\) is the circle with infinitesimal generator \(J\), and the derivative \([J,P]_{11}=t^4-t^{-4}\) is nonzero pure imaginary at the actual base. The actual implicit function theorem therefore gives a unique local real gauge up to the central stabilizer. With six freely varying other compact generator matrices and this one real gauge equation the real slice is a 17-dimensional smooth real analytic manifold. The actual finite-presentation equations have joint tangent kernel exactly the real \(H^1(\bar G;V)\) of dimension one, since normalization removes the true conjugation coboundaries and actual infinitesimal tracelessness is exactly the meridian-square relation (as verified in the exact tangent theorem).

Choose sixteen independent scalar real equations of the actual relator equations. Their zero set on this real slice is locally a smooth one-dimensional real analytic graph. The same real analytic normalization formulas and coordinates apply to the formal representation by their Taylor series; its tangent in this slice is nonzero, since it represents the nonzero genuine restricted cohomology class. Its coordinate in the one-dimensional graph is therefore a formal scalar parameter with nonzero linear coefficient. Every remaining actual scalar relator equation restricted to the real analytic graph vanishes along this formal parameter. If one such analytic function were nonzero, its first nonzero Taylor term would remain nonzero after substitution of a formal scalar parameter with nonzero linear coefficient. This is impossible. Thus every remaining genuine equation vanishes **identically on the actual real analytic graph** near the base. The graph itself is the desired nonconstant curve of genuine real traceless compact representations in local conjugacy slice.

Lastly [the preceding actual antipodal germ theorem](poincare-r03-the-actual-six-turn-exceptional-traceless-dihedral-germs-have-identically-trivial-native-longitude.md) applies to these actual real points and makes their true preferred longitude identically trivial locally. This argument demonstrates genuine real integrability through the specified actual characters, without asserting it for general abelian or binary-dihedral representations or for arbitrary exterior groups. ∎
