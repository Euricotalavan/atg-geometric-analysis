# The actual first Alexander block is an exact height-marked lens selector

Keep a genuine nonunit opposite-lid comparison with actual original integral homology sphere, its genuine **positive** \(pN\) restoring slope, and actual opposite \(X_H\) of charge \(N>1\). Suppose \(X_H\) is independently known to be an actual oriented lens space. Let \(F(y)\) be the normalized first restoring Alexander block in its genuine height variable. Then \(p,N\) and \(F\bmod(y^N-1)\) determine the actual oriented lens type and its height marking up to simultaneous sign. The following exact integral test recovers it. It also prescribes one possible residue of \(F\) for each candidate height-marked lens when \(N\) is odd or \(N\equiv2\bmod4\), and at most two when \(4\mid N\). No sufficiency for an unknown opposite to be a lens space, or realization of any test row, is asserted.

## 1. Actual core calibrations and an integral candidate screen

Use the actual oriented genus-one lens decomposition of the known opposite and let \(u,v\in(\mathbb Z/N)^\times\) be the true heights of its lower and upper core generators. The signs of these individual core generators may be chosen. Put \(d=p^{-1}\bmod N\). On the actual opposite summand the height-one generator has self-linking \(p/N\) in the stated positive comparison; this calculation is the same physical one in the [first-block torsion theorem, §3](poincare-r03-the-actual-first-alexander-block-determines-the-opposite-cap-torsion-and-cyclic-cover-homology.md#3-an-actual-lens-and-a-unit-first-block-fix-the-positive-lens-type). Hence the actual lens denominator measured from the lower core is \(c=pu^2\bmod N\). The upper core is \(\pm c^{-1}\) times the lower core: write the usual oriented genus-one gluing matrix in meridian–longitude bases, whose determinant condition makes its opposite-core coefficient the inverse of the lower self-linking numerator, up to orientation of that core. This is also the two core coefficients in [Massuyeau, Lemma 5.7, printed p. 90 / Numdam physical p. 31](https://www.numdam.org/article/AMBP_2011__18_1_61_0.pdf#page=31). Thus \(v\) can and will be chosen \((pu)^{-1}\), so \(uv=d\bmod N\).

Write \(\mathcal A=\mathbb Z[y^{\pm1}]/(y^N-1)\), \(P^*(y)=P(y^{-1})\), and \(D_j=2-y^j-y^{-j}\in\mathcal A\). The exact finite screen is to try each \(u\in(\mathbb Z/N)^\times\), set \(v=(pu)^{-1}\), and test the **integral cyclic-vector equality**
\[
                         FF^* D_u D_v=D_d D_1\quad\text{in }\mathcal A .
\]
Indeed the [actual twisting calculation](poincare-r03-the-actual-first-alexander-block-determines-the-opposite-cap-torsion-and-cyclic-cover-homology.md#2-compute-the-character-torsion-directly-across-the-two-actual-fillings) yields \(\tau_\xi(X_H)\doteq F(\xi)/[(\xi^d-1)(\xi-1)]\) for every nontrivial \(N\)-th root \(\xi\); the actual lens torsion is the inverse product with core exponents \(u,v\). Taking squared absolute values is precisely the displayed equality at every such root. Both sides also vanish at \(1\), so equality at all \(N\) roots is exactly the integral cyclic-vector test. There is no floating-point decision and no need to choose an Euler structure.

If two candidates pass, cancel the common nonzero factors at all nontrivial roots (unit exponents have no zeros there). [Franz's independence lemma, Massuyeau Lemma 5.8, printed p. 90 / Numdam physical p. 31](https://www.numdam.org/article/AMBP_2011__18_1_61_0.pdf#page=31) then gives the same multiset \(\{\pm u,\pm v\}\) for both: the multiplicity difference is symmetric, has sum zero, and its product at all nontrivial \(N\)-th roots is one. In particular all actual passing lens descriptions have denominator \(pu^2\) or \(pv^2=(pu^2)^{-1}\bmod N\), the same oriented lens type. The height mark is preserved up to sign, not just the unmarked type: after exchanging the two actual tori if necessary, the lower-core heights agree up to sign, and hence the same oriented lens coefficient agrees. Direct the two lower cores to have equal height. Identify their oriented solid-torus bases, adjusting the longitude by a meridional shear to make the remaining cap slopes identical; such a shear extends over the lower torus. The map then extends over the upper solid torus since it matches its meridian. This oriented comparison sends an actual core with unit height to the matching actual core, hence identifies the height character. The independent lens hypothesis guarantees that the true candidate passes; failure of every candidate only excludes that lens hypothesis.

## 2. The signed linear first-block residue, without a global torsion phase assumption

Take positive representatives \(j\in\{1,\dots,N-1\}\) of unit exponents and define
\[
       J_N=1+y+\cdots+y^{N-1},\qquad
       U_j=y^{-h_j}(1+y+\cdots+y^{j-1})\in\mathcal A .
\]
For odd \(N\) use \(h_j=(j-1)2^{-1}\bmod N\); for even \(N\) each unit \(j\) is odd, so take the integer \(h_j=(j-1)/2\). Then \(U_j^*=U_j\). Also \(U_j\) is a unit in \(\mathcal B=\mathcal A/(J_N)\): for \(k=j^{-1}\bmod N\) as a positive representative, the geometric-sum factors of \(U_j(y)U_k(y^j)\) multiply to \(1+\cdots+y^{jk-1}\), which is \(1\) modulo \(J_N\) since \(jk\equiv1\bmod N\); the remaining factor is an invertible monomial. Thus all expressions below are integral in \(\mathcal B\).

Form \(R_0=F U_u U_v U_d^{-1}\) in \(\mathcal B\). Evaluation at \(1\bmod N\) sends \(R_0\) to \(uvd^{-1}=1\), since \(F(1)=1\). There is therefore a unique lift \(R\in\mathcal A\) of \(R_0\) with ordinary augmentation \(1\): the kernel of \(\mathcal A\to\mathcal B\) is just \(\mathbb Z J_N\) since \(yJ_N=J_N\), and \(J_N(1)=N\). At every nontrivial \(N\)-th root \(\xi\), the exact torsion screen gives \(|R(\xi)|=1\); this uses the identity \(|U_j(\xi)|=|\xi^j-1|/|\xi-1|\) and the actual core pair. Also \(R^*=R\), either by uniqueness of the normalized lift of a reciprocal class or by the reality of every such value. Since \(R(1)=1\), the equality \(RR^*=1\) holds at all \(N\) roots and thus in \(\mathcal A\).

If \(R=\sum_{i=0}^{N-1}r_i y^i\), the coefficient of \(1\) in \(RR^*\) is \(\sum r_i^2\). The equality to one and the augmentation condition therefore give \(R=y^e\) for a single exponent. Reciprocity gives \(2e=0\bmod N\). Consequently we have the exact signed congruence
\[
                    F U_u U_v \equiv y^e U_d\pmod{J_N},
  \qquad e=0\ (N\text{ odd}),\quad e\in\{0,N/2\}\ (N\text{ even}).
\]
Since the three \(U\)'s are units in \(\mathcal B\), each \(e\) determines the residue of \(F\) in \(\mathcal B\), and hence in \(\mathcal A\) with its prescribed augmentation \(1\). The sign of \(R\) was not chosen independently at different characters: it is forced by integrality and augmentation, with no assertion about an Euler lift for the torsion itself.

At even \(N\) an actual lens has actual degree-\(N\) abelian cover the standard sphere, so \(\mathcal A/(F)=0\) by the actual module theorem. Thus \(F(-1)=\pm1\); since its normalized reciprocal coefficients give \(F(-1)\equiv F(1)=1\bmod4\), it equals \(+1\). With the chosen positive representatives,
\[
                         R(-1)=(-1)^{(u+v-d-1)/2}.
\]
If \(N\equiv2\bmod4\), this sign distinguishes the two possible \(e\)'s and selects exactly one. If \(4\mid N\), both phases take the same value at \(-1\), so only the stated two-residue upper bound is claimed. These are exact tests on the first block of the actual restoring knot; none is an assertion that a prescribed polynomial and a lens cap can be simultaneously realized.
