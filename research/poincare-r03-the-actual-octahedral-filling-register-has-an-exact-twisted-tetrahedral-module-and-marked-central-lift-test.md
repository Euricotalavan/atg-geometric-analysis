# The actual octahedral filling register has an exact twisted two-dimensional module and marked central-lift test

**R558 — specified finite images of an actual marked knot.** Let \(K\) be any genuine knot in an oriented integral homology sphere, \(G=\pi_1(E(K))\), with actual preferred \((\mu,\lambda)\). Let \(H=G/\langle\!\langle\mu^n\lambda^q\rangle\!\rangle\) be an actual reduced filling group. Write \(B\) for the actual determinant module \(\mathcal A/(t+1)\mathcal A\) of the genuine integral Alexander module. There are exact effective tests for full \(S_4\subset SO(3)\) and full binary octahedral \(2O\subset SU(2)\) images of \(H\), using the genuine \(S_3\) quotient and a two-dimensional local system, followed in the binary case by an actual peripheral central-sign test. In particular both require
\[
                         3\mid\exp B,\qquad 2\mid n .
\]
Neither this elementary necessary condition nor any ordinary Alexander polynomial condition alone is asserted sufficient. The procedure tests only the two specified finite images, not all irreducible compact representations.

## 1. The exact projective image test

Identify the rotational octahedral group \(S_4\) with the affine group of \(V=\mathbb F_2^2\), namely
\[
                S_4=V\rtimes GL_2(\mathbb F_2)=V\rtimes S_3.
\]
Indeed this affine action is faithful on four points and has order \(4\cdot6=24\); \(V\) is the normal Klein four group of double transpositions. The natural action of \(S_3\) on \(V\) is irreducible (its order-three subgroup cycles the three nonzero vectors).

Every full projective octahedral epimorphism from an actual exterior or filling projects onto \(S_3=D_3\). By the [actual determinant-module dihedral theorem](poincare-r03-the-actual-binary-dihedral-filling-register-of-an-integral-homology-sphere-knot-is-exactly-its-determinant-module-exponent.md), the genuine \(S_3\) exterior epimorphisms exist exactly if \(3\mid\exp B\), send the actual meridian to a reflection and kill the actual longitude, and descend to the specified \(H\) exactly for even \(n\). In particular all genuine \(S_3\) quotients needed can be enumerated by the quotient characters \(B\to C_3\) and the actual meridian reflection, or by the finite presentation directly.

For any actual epimorphism \(f:G_0\to S_3\), where \(G_0\) denotes \(G\) or \(H\), regard \(V\) as its genuine \(G_0\)-module via \(f\). A crossed homomorphism \(z:G_0\to V\) satisfies
\[
                         z(gh)=z(g)+f(g)z(h).
\]
It produces the actual lift \(\bar\rho_z(g)=(z(g),f(g))\) into \(S_4\); conversely every lift of the chosen actual \(f\) has exactly this form. Conjugation by a translation changes \(z\) by a coboundary. One has
\[
          \bar\rho_z(G_0)=S_4
                     \quad\Longleftrightarrow\quad [z]\ne0
                         \text{ in }H^1(G_0;V_f).
\tag{1}
\]
For the proof let \(L=\bar\rho_z(G_0)\cap V\). It is invariant under the actual projected full \(S_3\) action, hence either zero or all of \(V\). In the latter case the lift is surjective. In the former case \(z\) is zero on \(\ker f\) and so factors as a crossed homomorphism of \(S_3\) itself. Every crossed homomorphism of \(S_3\) into this module is a coboundary: restrict it to the normal order-three subgroup \(C_3\), subtract a coboundary there by averaging (the order three is invertible in \(\mathbb F_2\)); after subtraction it vanishes on \(C_3\). For \(a\in C_3\), compare the cocycle values on \(ag=g(g^{-1}ag)\) to see that the value at \(g\) is fixed by every \(a\). But \(V^{C_3}=0\). Thus the adjusted cocycle vanishes identically. This proves \(H^1(S_3;V)=0\), and hence a lift with \(L=0\) is conjugate to the linear complement. The converse is immediate, completing (1).

Apply (1) to \(G_0=H\), using the *actual* descended \(S_3\) quotients. This is the exact full \(S_4\) projective filling test: for at least one such \(f\), the genuine twisted \(H^1(H;V_f)\) must be nonzero. It is effective from the actual finite presentation and peripheral words: a cocycle is specified by two mod-two coordinates for each generator; the relators impose homogeneous linear equations by the crossed formula, and coboundaries form an explicitly given linear subspace. This computes genuine homomorphisms from the filled group, not a homological substitute for an arbitrary attaching relation. Equivalently work on \(G\) and impose \(z(\mu^n\lambda^q)=0\) in addition to its relators when \(f\) kills that slope.

## 2. The binary lift on the genuine exterior and its marked slope test

For each actual full projective exterior lift \(\bar\rho:G\to S_4\), take the rotation representation \(S_4\subset SO(3)\). Its obstruction to lifting through \(SU(2)\to SO(3)\) lies in \(H^2(G;\mathbb F_2)\hookrightarrow H^2(E(K);\mathbb F_2)=0\), as in the [actual tetrahedral proof](poincare-r03-the-actual-binary-tetrahedral-filling-register-of-any-integral-homology-sphere-knot-is-exactly-its-mod-two-factor-and-numerator-parity.md). Thus it has a lift \(\rho:G\to 2O\), the genuine inverse image of the rotations. This image is full because it projects onto all of \(S_4\) and a lift of any nonidentity \(V_4\) half-turn squares to the central \(-1\). Two lifts differ by a character to \(\{\pm1\}\); since \(G_{\mathrm{ab}}=\mathbb Z\) the only possible nontrivial difference is the actual meridian sign character.

Set \(\alpha=\rho(\mu)\), \(\beta=\rho(\lambda)\). They commute, being actual peripheral elements. The projective \(\bar\rho(\mu)\) is an odd permutation (its projection to \(S_3\) is a reflection), so is either a transposition or a four-cycle. The actual \(\lambda\) lies in the projective \(V\) because the quotient \(f\) kills it; this also follows from \(\lambda\in G''\) and \(S_4''=V\).

* If the projective meridian is a transposition, then \(\alpha\) has order four. The centralizer of \(\alpha\) in \(SU(2)\) is the unique circle of rotations with that axis. Since \(\beta\) commutes with it, the projective \(\beta\) is a rotation about the very same axis. A nonidentity element of \(V\) is a half-turn; the sole half-turn about that axis is the projective meridian itself, which is odd and not in \(V\). Thus \(\beta=(-1)^s\), \(s\in\{0,1\}\). For the actual possible even \(n\) and odd \(q\), the genuine relation is killed exactly when \(n/2\equiv s\bmod2\).
* If the projective meridian is a four-cycle, then \(\alpha\) has order eight and its square projects to the nontrivial \(V\) element on that same axis. The only projective \(V\) rotations on that axis are the identity and this half-turn. Hence \(\beta=\alpha^{2a}\) for the unique \(a\bmod4\). The genuine slope relation is killed exactly when \(n+2aq\equiv0\bmod8\).

These signs and residues are invariant under changing the exterior lift: \(\beta\) is unchanged because \(\lambda\) has meridian degree zero, and for the four-cycle \((-\alpha)^{2a}=\alpha^{2a}\). Both tests refer to the actual chosen projective exterior representation; no sign is inferred from its abstract target or from the order of the meridian alone.

For a full binary octahedral image of the genuine filling, pull it back to the actual exterior: it must project onto a full \(S_4\), and its peripheral sign must pass the corresponding test above. Conversely a full projective exterior lift passing that test has its full \(2O\) lift factoring through the genuine filling relation. This is an exact effective binary criterion: use (1) on \(G\) to enumerate the actual projective lifts, and for each evaluate the marked \(\mu,\lambda\) in its binary lift. The lift can be computed by choosing a preimage in the finite group \(2O\) for each generator; the genuine projective relators lift to central signs, and allowing independent generator sign changes is a finite system of linear equations modulo two. The just-proved vanishing of the exterior obstruction ensures a solution. Evaluate the actual peripheral words, requiring the appropriate exact congruence. Equivalently start with projective lifts on \(H\), restrict to \(G\), and test the central filling sign. This makes no assumption that an arbitrary projective representation of the filled group lifts, and no claim about non-octahedral irreducible representations.
