# The actual compressible opposite-lid restoring knot has an exact two-arm Alexander product

Keep an actual opposite-lid parent \(P(p,q)\) with its true feet \(x,qx+py\), \(p\ge2\), a supplied genuine genus-two cap giving an integral homology sphere original \(Y\), and one actual compression disk of the old four-holed \(S\) into the cap. Let \(c\) be its actual rim, \(X=R[c]\) the physical cut companion, and \(h_1,h_2>0\) the two genuine arm windings in absolute value. Put \(N=h_1h_2\), and let \(E\) be the exterior of the very same actual old restoring core \(\rho\) in \(Y\).

With the consistent meridional directions of §1, its exact one-variable polynomial satisfies
\[
 \Delta_\rho(T)\doteq
   \Delta_X(T^N)\,
      \frac{(T-1)(T^{pN}-1)^2}
           {(T^N-1)(T^{p h_1}-1)(T^{p h_2}-1)} .
\]
Here \(\doteq\) means up to \(\pm T^m\). This formula uses the physical two-arm chart and does not impose finiteness, Seifert fibering of \(X\), or any arbitrary closed recognition. It includes the one-arm cables and the two-unit chart. In particular the true \(\Delta_\rho\) and the true arm magnitudes determine \(\Delta_X\) up to Laurent unit. No conclusion about uniqueness of the cap from this identity alone is asserted.

## 1. Genuine transfer and exact degrees

The [true four-rim determinant](poincare-r03-two-nonparallel-actual-nonseparating-annulus-rims-give-a-four-rim-surgery-and-a-conditional-sphere-gate.md#1-the-physical-four-rim-surgery-and-its-two-charges) makes the actual cuff homology classes independent, so a genuine compression pairs the two full sets of old annulus lips. The [actual paired windings calculation](poincare-r03-every-permitted-coprime-factorization-is-realized-by-an-actual-compressible-opposite-lid-cap-at-the-chosen-cut-rim.md) gives its nonzero \(N=h_1h_2\) and pairwise coprimeness of \(p,h_1,h_2\). By the [general real product transfer](poincare-r03-an-actual-general-opposite-lid-with-a-trivial-physical-companion-has-only-two-foot-residues.md#1-keep-the-same-physical-companion-in-the-general-chart), the actual \(X=R[c]\) has \(H_1(X)=\mathbb Z\) and its actual torus fibre \(f\) has absolute coefficient \(p\) there.

More precisely the true exterior is obtained by shrinking \(X\) within a genuine collar of its boundary torus and retaining that collar \(T^2\times I\), to which the two actual solid-torus arms \(V_1,V_2\) attach along two disjoint real annuli \(A_1,A_2\) on the outer torus. Each of these attaching cores is the same directed \(f\) on the product, and winds \(h_i\) (after orienting the core suitably) in the actual \(V_i\). This is exactly the geometry of the [relative two-arm transfer](poincare-r03-every-actual-two-nonunit-finite-opposite-lid-cap-has-order-three.md#1-scope-and-genuine-torus); its physical annular block construction applies also to a unit arm, where the solid torus with its marked primitive fibre has no exceptional cone. Denote the collar-plus-arms by \(C\), so \(E=X\cup_{T^2}C\) with the real common torus. Its outside fibre is the true alternate meridian slope \(\sigma\) of the indicated restoring comparison and is transported to the same \(f\) through the real product. This true \(\sigma\) has meridional degree of absolute value \(pN\) in \(E\).

Choose the meridional epimorphism \(\phi_E\) to take \(f\) to \(+pN\) after fixing a direction of this fibre, and the primitive \(\phi_X\) to take \(f\) to \(+p\). Then the actual \(\phi_E|_{\pi_1(X)}=N\phi_X\), since its value on a class of degree \(p\) determines the restriction on the integral \(\mathbb Z\). The actual two annular cores have degree \(pN\), and the genuine core classes of \(V_1,V_2\), with those directions, have degrees \(pN/h_1=p h_2\) and \(pN/h_2=p h_1\), respectively. In particular these statements do not confuse the winding of the outer restoring core with the companion homology direction.

## 2. Scalar torsion on the physical pieces

Use the scalar representation \(g\mapsto T^{\phi_E(g)}\) over \(\mathbb Q(T)\) and the torsion convention in which a circle of nonzero degree \(k\) has torsion \((T^k-1)^{-1}\): its complex is the one boundary map \(T^k-1\) from degree one to degree zero. A solid torus and an annulus with this character have the same torsion, by product collapse to the respective actual core. A torus bearing a nonzero fibre degree is acyclic with torsion one up to sign. For example, in its two-coordinate cellular complex put \(a=T^{\deg f}\), \(b=T^{\deg(\text{section})}\). Its differentials are \((a-1,b-1)\) and \((1-b,a-1)^t\), with \(a-1\ne0\); the image vector of the 2-cell and the first 1-cell lift a basis of the two boundary spaces, so the two torsion determinants cancel up to sign. The torus product collar has the same acyclic torsion.

For the two actual knot exteriors with nonempty torus boundary and first homology \(\mathbb Z\), the primitive scalar torsion is \(\Delta/(T-1)\). This is [Turaev, Theorems 1.1.1–1.1.3, physical pp. 8–10](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/turaev1.pdf#page=8) for these compact orientable manifolds; the third theorem also gives the nontrivial substitution of the primitive character. The genuine \(X\) is a homology solid torus: its \(H_1=\mathbb Z\), its \(H_2=0\) by Euler characteristic and torsion-freeness of \(H_2\), and its boundary map on \(H_1\) is onto by the relative sequence and duality. Indeed one can fill \(X\) along a primitive slope mapping to a generator to obtain a genuine IHS with \(X\) the exterior of its actual filling core. Thus its ordinary knot Alexander polynomial is nonzero, with augmentation \(\pm1\), as is that of \(\rho\) in the given IHS. In the true restricted character of §1, \(X\) therefore has torsion \(\Delta_X(T^N)/(T^N-1)\).

Take compatible finite cellular structures on the actual union pieces. The short exact gluing sequence of their scalar complexes gives the product rule for these acyclic complexes; see [Kitano, algebraic Lemma 2.2, physical p. 7](https://da.lib.kobe-u.ac.jp/da/kernel/E0003635/E0003635.pdf#page=7), which holds over the scalar field as well. The reciprocal convention for torsion in that paper leaves the multiplicative identity unchanged. Applied first to the actual collar with the two genuine arms along the two real annuli, the torsion of \(C\) is
\[
                \tau(C)\doteq
                \frac{(T^{pN}-1)^2}{(T^{p h_1}-1)(T^{p h_2}-1)} .
\]
In the actual final gluing \(E=X\cup_{T^2}C\) the seam contributes torsion one. Thus \(\tau(E)\doteq\tau(X)\tau(C)\), and multiplying by \(T-1\) gives the asserted polynomial. All restrictions used are acyclic because the common fibre or each specified core has nonzero degree, and \(X\) is acyclic in the field by its nonzero ordinary Alexander order. Changes of actual chain lifts for the character give only the stated \(\pm T^m\) ambiguity.

The displayed rational factor is itself a monic integral reciprocal polynomial. At \(d=1\) the cyclotomic factors cancel. For \(d>1\) dividing \(pN\), the numerator contains two copies; at most two denominator terms can contain \(\Phi_d\), since \(\gcd(N,ph_1,ph_2)=1\). For other \(d\) no denominator factor occurs. In particular its augmentation is one (take the limit at \(T=1\)). The exact span relation is
\[
 \operatorname{span}\Delta_\rho
    = N\,\operatorname{span}\Delta_X+
              1+(2p-1)N-p(h_1+h_2).
\]
When both arm orders are one the factor is one. When one arm is a unit it is the ordinary torus-knot cable factor of parameters \(p,N\), recovered here without identifying \(X\) as an exterior in the standard sphere.

Finally, dividing by the known factor recovers \(\Delta_X(T^N)\) up to unit. Two nonzero polynomials supported in exponents divisible by \(N\) can differ by \(\pm T^m\) only if \(N\mid m\). Hence this recovers precisely \(\Delta_X\) up to Laurent unit in its own real primitive meridional variable.
