# The actual two-unlink ordinary rotation quotient has the same integral nilpotent residual quotient at all but finitely many primes

**R591 — actual cofinite-prime extension, not a residual-finiteness assertion.** Supply the actual two-unlink integral homology sphere pullback and its ordinary rotation quotient \(W\), with actual group \(\Pi=\pi_1(W)\), residual-three kernel \(L\), actual lattice quotient \(\varphi:\Pi\to G=\Pi/L\), and genuine map \(f:W\to M_e\) of the [integral lattice theorem](poincare-r03-every-actual-two-unlink-ordinary-rotation-quotient-has-an-exact-discrete-maximal-residual-three-nilpotent-lattice.md) and [three-unit-degree theorem](poincare-r03-the-actual-two-unlink-ordinary-rotation-quotient-maps-to-its-integral-nilpotent-lattice-manifold-with-three-unit-degree.md). Write \(D=\deg f\neq0\). For every prime \(p\) satisfying
\[
p\nmid D,\qquad \dim_{\mathbb F_p}H^1(W;\mathbb F_p)=
 \dim_{\mathbb F_p}H^1(M_e;\mathbb F_p),
\tag{1}
\]
the actual maximal residual-\(p\) quotient is precisely the **same integral** \(G\), so every homomorphism \(\Pi\to F\) to a finite \(p\)-group factors uniquely through \(\varphi\). In particular this holds at three and at every prime not dividing the explicit finite integer
\[
 |D|\cdot |\operatorname{Tor} H_1(W;\mathbb Z)|\cdot
 |\operatorname{Tor}H_1(M_e;\mathbb Z)|.
\tag{2}
\]
A trivial torsion group has order one here. The pro-\(p\) completion at each such prime is the actual completion of \(G\), with coordinates \(\mathbb Z_p^3\) and multiplication
\[
 (x,y,w)(x',y',w')=(x+x',y+y',w+w'+e\,xy').
\tag{3}
\]
Thus for these primes every finite primary group quotient has nilpotency class at most two and all those residual kernels equal the actual torsion isolator of \(\gamma_3\Pi\). In the actual all-odd lower cross-linking row the same conclusion holds at two, and the residual-two and residual-three kernels coincide exactly. No statement that \(\Pi\) is residually finite or residually \(p\) is implied.

## 1. An elementary finite-primary factorization criterion

Suppose \(\pi:B\twoheadrightarrow G\) is an actual group epimorphism and, for a specified prime \(p\),
\[
 H^1(G;\mathbb F_p)\xrightarrow{\pi^*}H^1(B;\mathbb F_p)
 \text{ is onto},\qquad
 H^2(G;\mathbb F_p)\xrightarrow{\pi^*}H^2(B;\mathbb F_p)
 \text{ is injective}.
\tag{4}
\]
Here group cohomology uses trivial coefficients. Then every homomorphism \(\rho:B\to F\) into a finite \(p\)-group factors uniquely through \(\pi\). We prove this directly, without a residual or nilpotent approximation hypothesis.

Induct on \(|F|\), the identity group being immediate. For nontrivial \(F\), the class equation gives a nontrivial finite \(p\)-group center; choose a central subgroup \(C\cong\mathbb F_p\) of order \(p\). By induction the reduction of \(\rho\) modulo \(C\) is \(\sigma_0\pi\) for \(\sigma_0:G\to F/C\). Pull back the genuine central extension
\[
1\longrightarrow C\longrightarrow F\longrightarrow F/C\longrightarrow1
\]
along this actual homomorphism. Its group-cohomology class \(\eta\in H^2(G;C)\) can be computed by any normalized set section of that pullback: the discrepancy \(s(g)s(h)s(gh)^{-1}\in C\) is a two-cocycle with trivial action, and it is a coboundary exactly when the section can be corrected by a \(C\)-valued function into a group homomorphism. The pullback class \(\pi^*\eta\) is zero since \(\rho\) itself lifts \(\sigma_0\pi\). Injectivity in (4) gives \(\eta=0\), so there is an actual homomorphic lift \(\sigma:G\to F\) of \(\sigma_0\). Then \(\rho(b)\sigma(\pi b)^{-1}\in C\) is a homomorphism \(B\to C\), by centrality. It factors through \(G\) by the degree-one part of (4). Multiplying \(\sigma\) pointwise by that central homomorphism on \(G\) gives the required exact factorization of \(\rho\). Uniqueness follows from the epimorphism. This proves the criterion, including at \(p=2\).

## 2. Apply it to the actual lattice quotient and map

The genuine target \(M_e\) is a closed oriented aspherical manifold with fundamental group \(G\). The actual map \(f\) induces the epimorphism \(\varphi\); in particular its pullback in degree one with any field coefficients is injective. Under (1) that degree-one map is an isomorphism. Also its entire cohomology pullback over \(\mathbb F_p\) is injective: if a nonzero class on \(M_e\) is paired with a complementary class using ordinary Poincaré duality, its nonzero product evaluates after pullback on \([W]\) as \(D\) times its original evaluation on \([M_e]\), still nonzero. This uses the actual nonzero residue of the common integer degree.

In particular \(H^2(G;\mathbb F_p)\to H^2(\Pi;\mathbb F_p)\) is injective, since its composition with the natural map from group cohomology to the cohomology of the actual manifold \(W\) is, under the aspherical target identification, precisely that injective \(f^*\). This uses naturality of the ordinary classifying-space map, not asphericity of \(W\). The degree-one maps agree with homomorphisms into the trivial \(\mathbb F_p\)-module; they are isomorphisms as just proved. Criterion (4) now gives the exact finite-\(p\)-group factorization. Consequently the two pro-\(p\) completions are naturally isomorphic (the finite \(p\)-quotient systems are the same). The earlier actual integral lattice theorem gives residual \(p\) of \(G\) for **every** prime, directly by reducing its integral coordinates modulo \(p^j\). Those reductions also give the full pro-\(p\) topology: every homomorphism from \(G\) to a finite \(p\)-group of exponent dividing \(p^j\) kills all three generator powers of that exponent, hence all integer normal forms with coordinates divisible by \(p^j\). Taking their inverse limit gives (3). Thus the residual-\(p\) kernel of \(\Pi\) is exactly \(\ker\varphi=L\), including the prior intrinsic description by the torsion isolator.

At the genuine prime three, (1) is the already proved actual three-unit degree and homology comparison. The rational first Betti numbers of \(W\) and \(M_e\) agree: their actual finitely generated integral abelianizations have isomorphic three-primary completed modules, by their identified pro-three groups (abelianization followed by three-completion). Tensoring those modules with \(\mathbb Q_3\) gives equality of their rational free ranks, namely three for \(e=0\), and two for \(e\neq0\). For every prime not dividing either torsion order in (2), the universal coefficient theorem gives those same equal dimensions in degree one over \(\mathbb F_p\). If it also does not divide \(D\), (1) applies. This proves the stated cofinite-prime result.

Exactly the same proof applies to each individually supplied actual ordinary three-power layer of \(W\) with its corresponding lattice layer, using its own integral torsion orders in (2); all those map degrees are the same \(D\), and each layer again has the same rational rank as its own lattice target by its actual three-primary comparison. Since \(L\) lies in every one of those actual layer subgroups, all those cofinally many residual-\(p\) kernels are also literally \(L\). This last assertion does not transfer a pro-\(p\) topology to an arbitrary subgroup of index prime to \(p\); it uses the actual separate degree and dimension test on the corresponding layer.

## 3. Exact characteristic-two application to the all-odd lower cross-linking row

For the actual simply connected-source diagram, write \(C_{ij}\) for the four genuine lower cross-linking residues modulo two. If all four are one, the [actual affine degree parity theorem](poincare-r03-the-actual-affine-two-unlink-map-has-odd-degree-exactly-when-every-lower-cross-linking-is-odd.md) gives odd ordinary degree \(D\) and even integral lattice parameter \(e\). The [actual double-double Betti register, equation (3)](poincare-r03-the-actual-double-double-closure-of-two-unlinks-has-an-exact-mod-two-betti-number-from-the-cross-linking-matrix.md) gives \(\dim_{\mathbb F_2}H^1(W;\mathbb F_2)=3\) in this row. The actual lattice \(G\) also has mod-two first Betti number three, since its integer presentation has just the central commutator exponent \(e\), even (including zero). Thus both conditions (1) hold at two, and the exact same finite-group criterion proves that the actual pro-two group is the integer lattice's pro-two completion, given by (3) with \(p=2\). In particular the genuine residual-two and residual-three kernels of \(\Pi\) are **identical** in this row, and their common quotient is the same integral nilpotent lattice. Since the affine degree theorem is an exact equivalence, this is exactly the lower cross-linking row on which the two specific tests (1) hold at two. We make no converse claim that the pro-two quotient cannot equal \(G\)'s completion by another argument in the other nonzero cross-linking rows. For \(C=0\) it cannot, since the actual mod-two Betti number is five whereas \(G\)'s is at most three. \(\square\)
