# The actual trefoil-based two-core diagonal has unbounded minimum finite twisted-Alexander vanishing-witness order uniformly away from the antidiagonal

**R581 — actual uniform negative control, with an explicit degree distinction.** Use the genuine normalized trefoil seed \(X_0=E(B_0\cup J_0)\), the chosen coherent orientations and the late actual high-bridge-distance two-core exteriors \(X_i=E(B_i\cup J_i)\) of [the all-direction nonfibering theorem](poincare-r03-the-actual-trefoil-based-two-core-diagonal-is-nonfibred-in-every-direction-while-preserving-all-fixed-finite-twisted-alexander-tests.md). Their actual irregular source is the known sphere, not an unrecognized simply connected source. The genuine base knot at stage \(i\) has genus \(g_i\to\infty\). For a marked primitive meridional class \(\chi=(a,b)\in H^1(X_i;\mathbb Z)=\mathbb Z^2\), write \(m=a+b\). For every sufficiently late \(i\), every primitive \(\chi\) with \(m\ne0\) has a finite epimorphism \(\psi:\pi_1X_i\to F\) for which the regular finite-group twisted Alexander polynomial vanishes.

Let \(v_i(\chi)\) denote the least order of such a finite target. Then
\[
\inf_{\gcd(a,b)=1,\ a+b\ne0} v_i((a,b))\longrightarrow\infty .
\]
More explicitly, for every fixed finite target roster, all its actual epimorphisms in every marked primitive direction with \(a+b\ne0\) have nonzero twisted polynomial simultaneously at sufficiently late stages. This is a statement about *vanishing*, not a claim that the usual degree-versus-norm fibering test is hidden: the latter already detects the large norm defect in those directions.

## 1. Exact finite-target polynomial degree throughout the fixed roster

Use the actual comparison of [the all-character mixed-diagonal theorem](poincare-r03-the-actual-two-core-mixed-diagonal-preserves-every-primitive-meridional-character-and-its-fixed-degree-twisted-alexander-modules-at-once.md). For any fixed finite group \(F\), all sufficiently late \(i\) have the exact marked old-to-new Hom correspondence, preserving the images and the integral Laurent first homology modules for the finite regular coefficient system and **every** primitive scalar character. The comparison uses the genuine mixed image \(\operatorname{im}(\psi,\chi)\subset F\times\mathbb Z\). In particular, it identifies the integer \(c\ge1\) given by \(\chi(\ker\psi)=c\mathbb Z\), not just the abstract first homology group.

The old seed is the actual coherently oriented \(T(2,4)\) exterior. By the exact all-direction theorem, for \(m\ne0\) the old primitive \(\chi\) fibres, with genuine connected fibre of Euler characteristic \(-|m|\) (its scalar Alexander module has integral rank \(1+|m|\)). Take any corresponding actual epimorphism to \(F\) and put \(d=|F|\). Its actual regular finite-kernel cover of the old exterior has degree \(d\). Since \(\chi\) is primitive, the composite on the finite quotient induced by \(\chi\bmod c\) is onto \(\mathbb Z/c\), and \(c\mid d\). The primitive pullback \(\widehat\chi=(\chi|_{\ker\psi})/c\) is the map of a genuine connected surface bundle: lifting the old bundle decomposes the inverse image of a fibre into \(c\) components cyclically permuted by monodromy, each of degree \(d/c\) over the old fibre. Thus the new fibre in this old finite cover has negative Euler characteristic \(-(d/c)|m|\), and integral first homology free of rank
\[
r=1+(d/c)|m|.
\]
The fibre has boundary, since the old bundle has boundary and this is an ordinary finite cover.

Write \(\Lambda=\mathbb Z[t^{\pm1}]\). By the actual induced-module (Shapiro) identification for this finite index kernel, the first homology with the regular coefficient \(\mathbb Z[F]\otimes\Lambda\), with group action given by \(\psi\) and \(\chi\), equals that of this finite cover with coefficients in \(\Lambda\) via \(\chi|_{\ker\psi}=c\widehat\chi\). The primitive cyclic-cover module of its bundle is the integral homology of the fibre with an invertible integral \(r\times r\) monodromy matrix \(A\). It has presentation \(zI-A\) over \(\mathbb Z[z^{\pm1}]\). The nonprimitive pullback amounts to the flat scalar extension \(z\mapsto t^c\): \(\Lambda\) is free over that subring with basis \(1,t,\ldots,t^{c-1}\). It therefore has presentation \(t^c I-A\) and order \(\det(t^cI-A)\), monic of leading coefficient one and constant coefficient \(\pm1\), of Laurent degree
\[
cr=c+d|m|.
\]
(The opposite deck-action convention inverts the variable and multiplies by a Laurent unit without changing this conclusion.) In particular the old regular-coefficient polynomial is nonzero. The true module comparison transfers this order to the late actual \(X_i\), up to its Laurent unit. This proves nonvanishing and this exact degree for every corresponding epimorphism in the fixed roster, uniformly over primitive \(\chi\) with \(m\ne0\). No threshold depending on \(\chi\) was added.

Compare the actual transfer bound \(x_{X_i}(\chi)\ge(2g_i-1)|m|\) from the all-direction theorem, where \(x\) denotes the Thurston norm. Consequently
\[
\big(c+d\,x_{X_i}(\chi)\big)-\deg\Delta_{X_i,\chi}^{\psi}
    \ \ge\ 2d(g_i-1)|m|.
\]
Here \(c+d\,x_{X_i}(\chi)\) is exactly the degree that would occur for a genuine fibration with this boundary-positive fibre and same pullback divisibility, by the same finite-cover Euler-characteristic calculation. Thus the nonvanishing register must not be confused with detecting the genuine norm by module degree.

## 2. Existence of a vanishing witness and the uniform lower bound

By the actual all-direction nonfibering theorem, for every sufficiently late \(i\), **no** primitive character of \(X_i\) fibres. Each \(X_i\) is an actual compact connected orientable manifold with two torus boundary components; a primitive \(\chi\) is nontrivial. Apply Friedl–Vidussi, [*A vanishing theorem for twisted Alexander polynomials with applications to symplectic 4-manifolds*](https://arxiv.org/pdf/1205.2434#page=2), Theorem 1.1, with the exact manifold-pair convention on physical pp.1–2. It gives a finite epimorphism with vanishing regular-group twisted Alexander polynomial for this actual pair. Their definition in §2, physical pp.3–4, is precisely the order of first homology with the integral Laurent regular coefficient just used, so the same polynomial register is in question. The minimum exists among positive integer target orders.

Fix any integer \(R\). There are only finitely many isomorphism classes of finite groups of order at most \(R\), by the finite multiplication-table count. Include all in the diagonal roster. By §1, simultaneously over every such target, all actual epimorphisms and all primitive \(\chi\) with \(m\ne0\) have nonzero polynomial at every sufficiently late stage. Thus \(v_i(\chi)>R\) uniformly over those directions. The desired limit follows.

The vanishing witness exists separately for every such actual manifold and every character, so this is not a claim that *all* finite groups fail to detect nonfibering. The antidiagonal \(m=0\), already nonfibred in the old seed, is not included in this uniform estimate. Friedl–Vidussi is a post-geometrization result here applied solely to supplied actual known-sphere hyperbolic negative controls; it is not an input to independent general Poincaré recognition. \(\square\)