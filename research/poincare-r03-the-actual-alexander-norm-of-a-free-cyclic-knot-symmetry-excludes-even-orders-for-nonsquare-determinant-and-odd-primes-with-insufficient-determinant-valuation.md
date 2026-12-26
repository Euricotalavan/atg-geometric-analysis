# The actual Alexander norm of a free cyclic knot symmetry excludes even orders for nonsquare determinant and odd primes with insufficient determinant valuation

**R596 — genuine integral Laurent norm restriction and a determinant-one-sided symmetry obstruction.** Supply an actual closed oriented simply connected three-manifold \(Q\), a genuine oriented knot \(C\subset Q\) with compact exterior \(E\), and an actual free positive smooth cyclic action of order \(n\ge2\) preserving the oriented core. Use its ordinary quotient exterior \(\bar E\) in the actual [free cyclic quotient-surgery register](poincare-r03-an-actual-free-cyclic-exterior-symmetry-of-a-simply-connected-source-has-two-primitive-boundary-translations-and-an-exact-quotient-surgery-register.md). That register supplies \(H_1(\bar E)=\mathbb Z\) and, by its genuine numerator-one quotient caps, a physical identification of \(\bar E\) as the exterior of an actual knot in an integral homology sphere. Let \(\Delta_C(t)\) be the true reciprocal normalized knot Alexander polynomial in the integral homology sphere \(Q\), and let \(B(u)\) be the true reciprocal normalized Alexander polynomial of a filling core of such an actual quotient integral-homology-sphere cap, using the primitive character of \(\bar E\). Thus both are integral Laurent polynomials with value \(1\) at \(1\), and their values are independent of the sign of the respective primitive characters.

There is an exact integral Laurent norm identity, up to the ordinary units,
\[
                 \Delta_C(t)\ \doteq\
                   \operatorname{Norm}_{u^n=t} B(u)
                   =\prod_{u^n=t} B(u) .                           \tag{1}
\]
The product is taken in an algebraic extension of \(\mathbb Q(t)\) and belongs to \(\mathbb Z[t,t^{-1}]\); the symbol \(\doteq\) means only a unit \(\pm t^k\), not an arbitrary rational or complex scalar.

Write \(D=|\Delta_C(-1)|\), the actual positive, odd knot determinant. Then every such actual free cyclic symmetry has the following necessary restrictions.

* If \(2\mid n\), then \(D\) is a perfect square.
* If an odd prime \(p\) divides both \(n\) and \(D\), then \(p^3\) divides \(D\).

In particular if \(D>1\) is squarefree then every such order is coprime to \(2D\). For an actual non-disk-bounding knot of determinant three in a hypothetical nonstandard simply connected irreducible \(Q\), the [actual finite-positive-symmetry theorem](poincare-r03-every-genuine-finite-positive-symmetry-group-of-a-non-disk-bounding-knot-exterior-over-a-nonstandard-simply-connected-prime-source-acts-as-cyclic-free-core-rotations.md) makes every supplied faithful finite positive exterior symmetry group cyclic and free on the restored source, hence its order is coprime to \(6\). This applies, for example, to the actual reverse branch when the supplied diagram is in the [both-regular-integral-homology-sphere determinant-three row](poincare-r03-every-actual-homotopy-sphere-has-a-degree-nine-wreath-presentation-whose-two-individual-regular-closures-are-integral-homology-spheres.md) and that actual reverse knot is non-disk-bounding. We do not assert determinant three for arbitrary knots or exclude every odd order prime to the determinant.

## 1. Actual infinite cyclic covers and the integer scalar restriction

By the genuine free quotient-surgery register the connected ordinary covering \(E\to\bar E\) is exactly reduction modulo \(n\) of the actual primitive character \(\bar\beta:\pi_1(\bar E)\to\mathbb Z\). On its true covering subgroup, the actual primitive meridional character of \(E\) is \(\bar\beta/n\): it has value \(1\) on the actual lifted meridian by the true boundary lattice (the quotient meridian has value \(n\)). Their kernels are thus literally the same subgroup of the downstairs group and their actual infinite cyclic covering spaces identify through their genuine covering charts. Write \(u\) for the deck generator of the actual downstairs infinite cyclic cover, and \(t\) for the actual upstairs one. In that common covering \(t=u^n\) with the stated orientation (a simultaneous reversal has no effect on the reciprocal normalized polynomial).

By (1)–(5) of the free quotient-surgery register, choose a genuine numerator-one fully branched cap pair with both actual closed ambients integral homology spheres. The downstairs core is a true knot whose exterior is \(\bar E\). Its primitive meridional character is the stated \(\bar\beta\) up to sign (the true quotient cap meridian evaluates to \(\pm1\)), so its Alexander polynomial is precisely \(B\). There is no claim that its original free quotient ambient \(\bar Q\), with \(H_1=C_n\), is an integral homology sphere.

For the square integral presentation and normalization in this actual generality use Austin–Rolfsen, *Homotopy of knots and the Alexander polynomial*, [§3, physical pp.2–3 of the original author PDF](https://www.math.ubc.ca/~rolfsen/papers/homotopy/homotopy.pdf#page=3): the genuine knot lies in an arbitrary oriented integral homology sphere; it has an actual connected oriented Seifert surface and its integral Seifert matrix \(V\) of size \(2h\) satisfies \(V-V^{\mathsf T}\) equal to the unimodular surface intersection matrix. The actual integral Alexander module has the square presentation \(uV-V^{\mathsf T}\), and its normalized reciprocal order is
\[
                        B(u)=u^{-h}\det(uV-V^{\mathsf T}).
\]
The same construction applies to the genuine \(C\) in the original \(Q\), since simple connectivity and duality make that \(Q\) an integral homology sphere. In both cases the geometric proof of the presentation is the real cut-along-Seifert-surface ordinary infinite cyclic Mayer–Vietoris calculation in a homology sphere, whose two side push-offs pair by integral linking; it uses no assumption that the given integral homology sphere is a known sphere. In particular these are actual Laurent square presentations over the **integers**.

Set \(R=\mathbb Z[u,u^{-1}]\), \(S=\mathbb Z[t,t^{-1}]\) with \(t=u^n\). The first ring is free of rank \(n\) over the second with basis \(1,u,\ldots,u^{n-1}\). Restrict the genuine square presentation of the common covering homology module from \(R\) to \(S\). Since restriction of scalars is exact, its presenting square matrix becomes the actual multiplication-block matrix over \(S\) of size \(2hn\), presenting the upstairs Alexander module. Over the fraction field \(\mathbb Q(t)\), after adjoining a formal \(v\) with \(v^n=t\) and all \(n\)-th roots of unity, the finite separable ring extension splits into its \(n\) embeddings \(u=\zeta v\). The multiplication-block matrix diagonalizes into the corresponding \(n\) blocks \(uV-V^{\mathsf T}\) evaluated there. Thus its determinant is exactly
\[
                    \prod_{\zeta^n=1}
                          \det(\zeta v V-V^{\mathsf T}).
\]
This identity is in \(S\), since that actual block matrix was defined over \(S\). Using \(\det(uV-V^{\mathsf T})=u^h B(u)\) changes its norm only by
\(\prod_{\zeta^n=1}(\zeta v)^h=\pm t^h\), an integral Laurent unit. The order of an integral Laurent module with square presentation is its determinant up to the ordinary \(\pm t^k\) units (the ideal of maximal minors is the genuine zero-th Fitting ideal, independent of the square presentation). The actual upstairs square presentation from its own Seifert surface gives this same order \(\Delta_C\). This proves exactly (1) and avoids the false freedom of choosing a scalar from a complex characteristic polynomial. In particular the product \(F(t)=\prod_{u^n=t}B(u)\) is reciprocal because \(u\mapsto u^{-1}\) exchanges the corresponding root sets and \(B\) is reciprocal. Since \(\Delta_C\) is also reciprocal and nonzero, their unit comparison actually has no nonzero monomial shift; moreover \(F(1)=\pm1\) and \(\Delta_C(t)=F(t)/F(1)\). The absolute-value evaluations below are therefore literal integral norm evaluations.

## 2. Even order and every odd prime divisor

By reciprocal symmetry each integral Laurent polynomial \(B(u)\) here has the form
\[
                            B(u)=P(u+u^{-1}),\qquad P(s)\in\mathbb Z[s].
\]
Indeed \(u^j+u^{-j}\) is an integral polynomial in \(s=u+u^{-1}\) by its two-term recurrence, and the reciprocal Laurent coefficients pair in exactly this way. The determinant of an integral homology sphere knot is odd and nonzero since its value at \(-1\) reduces modulo two to its normalized value \(1\).

If \(n\) has a prime divisor, restrict the **actual free action** to its cyclic subgroup of that prime order. The quotient exterior, chosen primitive quotient cap and polynomial \(B\) in this paragraph are then for that actual subgroup (not an identification of the order-\(n\) and order-prime quotients). All hypotheses of §1 still apply, since the subgroup acts freely on the actual original \(Q\) and preserves the actual oriented core.

If the subgroup order is two, evaluating (1) at \(t=-1\) gives
\[
                      D=|B(i)B(-i)|=P(0)^2,
\]
because both root values have \(u+u^{-1}=0\). Thus \(D\) is a perfect square.

If the subgroup order is an odd prime \(p\), choose a primitive \(p\)-th root of unity \(\zeta\). The roots of \(u^p=-1\) are precisely \(-\zeta^j\), \(j=0,\dots,p-1\). The root \(u=-1\) gives \(B(-1)=P(-2)\); the remaining roots pair by inversion. Put
\[
                 A=\prod_{j=1}^{(p-1)/2}P(-\zeta^j-\zeta^{-j}).
\]
This is an integer: it is an algebraic integer in the actual cyclotomic field, whose Galois group permutes the unordered reciprocal root pairs and hence leaves the entire product fixed, making it rational and therefore integral. By the exact Laurent determinant norm at \(t=-1\),
\[
                                D=|P(-2)| A^2 .                   \tag{2}
\]
The ring map \(\mathbb Z[\zeta]\to\mathbb F_p,\ \zeta\mapsto1\), exists because the defining cyclotomic polynomial of this actual primitive \(p\)-th root has value \(p\) at \(1\). On the ordinary integers it is reduction modulo \(p\). It sends each factor defining this *integer* \(A\) to \(P(-2)\) modulo \(p\); hence
\[
                        A\equiv P(-2)^{(p-1)/2}\pmod p .
\]
In particular \(p\mid A\) if and only if \(p\mid P(-2)\). If \(p\mid D\), equation (2) and this congruence imply \(p\) divides both factors, so \(p^3\mid D\). This proves the asserted general odd-prime necessary condition, including order three without an arbitrary substitution of a known-sphere periodic-knot theorem. For determinant three, \(D\) is neither square nor divisible by \(3^3\), so every such finite free cyclic order is coprime to \(6\), as claimed. \(\square\)
