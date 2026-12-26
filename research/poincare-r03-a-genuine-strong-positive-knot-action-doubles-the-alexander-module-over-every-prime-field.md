# A genuine strong positive knot action doubles the Alexander module over every prime field

**R568 — actual characteristic-two guard and marked coefficient change.** In the same actual arbitrary integral homology-sphere knot and smooth orientation-reversing involution free on the core as the [rational Hartley–Kawauchi analogue](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md), the genuine infinite cyclic Alexander module over \(\mathbb F_\ell[t^{\pm1}]\) is a direct double for **every prime** \(\ell\), including two. Every primary elementary divisor occurs with even multiplicity. Consequently for every genuine positive cyclic branch degree \(m\), the full branched cover \(W_m\) has
\[
                       \dim_{\mathbb F_\ell}H_1(W_m;\mathbb F_\ell)
                             \equiv0\pmod2
                    \qquad\text{for every prime }\ell.
\]
Its rational first Betti number is even by the rational direct double, so in the genuine integral first homology the number of nontrivial cyclic \(\ell\)-primary torsion factors is even for each prime. This last conclusion concerns the number of factors, not yet the multiplicity of each separate exponent. No occurrence of the symmetry or arbitrary integral decomposition is assumed here.

## 1. Actual integral alternating form, including its diagonal

Use the true zero cap \(Z=E(\lambda)\), true meridional character \(\phi\), and the actual infinite cyclic lift \(U\) of the supplied exterior action fixing a preimage of a genuine fixed point. Their actual construction in the [rational theorem, §1](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md#1-genuine-cyclic-action-and-the-actual-manifold-blanchfield-pairing) works integrally: the genuine connected cap cover \(D^2\times\mathbb R\) is joined along the actual connected lifted boundary annulus, whose circle is the actual preferred longitude bounding a lifted genuine Seifert surface. Hence the actual infinite cyclic integral homology \(A=H_1(\widetilde Z;\mathbb Z)\) is the true integral knot Alexander module. The chosen lift gives \(U^2=1\) on \(A\) and \(U(t x)=t^{-1}U(x)\). Its extension over the genuine zero cap reverses the orientation class and the cyclic degree.

Write \(R=\mathbb Z[t^{\pm1}], F=\mathbb Q(t)\). The actual square Seifert presentation has determinant \(\Delta\in R\) normalized with \(\Delta(1)=1\). It annihilates \(A\) by the adjugate identity, is nonzero, and is primitive over \(\mathbb Z\). In particular it does not vanish identically modulo any prime. For the genuine closed oriented \(Z\), its \(F\)-homology is zero by the actual torsion module and closed field duality, as in the rational theorem. The usual integral Blanchfield pairing
\[
                    B:A\times A\longrightarrow F/R
\]
is defined by the actual Poincaré map, Bockstein and evaluation, and is hermitian by [Powell, Theorem 1.2 and the closed-manifold remark, physical pp.2–3](https://arxiv.org/pdf/1605.06800#page=2) with the true meridional unitary rank-one local system. Here the boundary pieces are both empty, so the hermitian condition applies directly. The requisite integral perfectness also holds: \(H_0(Z;R)=R/(t-1)\), and \(\operatorname{Ext}^1_R(R/(t-1),F/R)=0\) from its length-one free resolution because multiplication by \(t-1\) on \(F/R\) is surjective. However the diagonal argument below requires only hermitian symmetry, sesquilinearity and the actual orientation/deck sign. From the actual cap homeomorphism and its anti-semilinear lift, naturality of the genuine defining maps gives \(B(Ux,Uy)=-\overline{B(x,y)}\), with \(t\mapsto t^{-1}\) on coefficients, exactly as in the rational proof. Thus
\[
                              C(x,y)=B(x,Uy)
\]
is \(R\)-bilinear and skew-symmetric.

It is important not to infer alternation in the quotient \(F/R\) from skew symmetry alone. Here the actual element \(C(x,x)\) is killed by \(2\) and by \(\Delta\), because \(C\) is bilinear and \(\Delta\) annihilates \(A\). Write it as \(f/\Delta\bmod R\), where \(f\in R\), since its product by \(\Delta\) is zero. Then \(2f\in\Delta R\). In the unique-factorization domain \(R\), no prime factor of \(\Delta\) is associated to the constant prime two: primitivity, or just \(\Delta(1)=1\), excludes divisibility by two. Thus \(\Delta\mid f\) follows by its irreducible-factor valuations, and \(C(x,x)=0\). This proves genuine integral alternation before any reduction. The integral quotient \(F/R\) does have two-torsion in general, so this actual primitive determinant step is essential.

## 2. Exact reduction of the actual pairing, not arbitrary denominator substitution

Fix a prime \(\ell\), put \(R_\ell=\mathbb F_\ell[t^{\pm1}]\), \(F_\ell=\mathbb F_\ell(t)\), and let \(S_\ell=\{f\in R:\bar f\ne0\text{ in }R_\ell\}\). Let \(R_{S_\ell}=S_\ell^{-1}R\). It has a homomorphism to \(F_\ell\) induced by numerator and denominator reduction, since all these denominators remain nonzero. Both this set and its localization are preserved by the involution \(t\mapsto t^{-1}\). Its inclusion into \(F\) is injective. The localization is a DVR (a PID): each nonzero element is a power of the genuine constant prime \(\ell\) times a unit, by factoring its numerator in the UFD \(R\) and inverting every factor not divisible by \(\ell\). All its ideals are therefore powers of that prime. In particular both \(\Delta\) and \(t-1\) are units there.

The actual cellular chains of the closed \(Z\) with \(R\)-coefficients are finite free \(R\)-modules. Localization is flat, and because \(A=H_1(Z;R)\) is annihilated by \(\Delta\) and \(H_0(Z;R)=R/(t-1)\), the first two homology groups over \(R_{S_\ell}\) are zero. The ordinary cohomology universal coefficient theorem over this PID gives \(H^0=H^1=0\) over it (with the standard involuted chains). Actual closed local-coefficient Poincaré duality then gives \(H_3=H_2=0\) there as well, hence all homology and cohomology over the localization vanish. In particular the Bockstein needed to define the pairing from the short coefficient sequence with this localization is invertible in the relevant degrees.

For reduction to \(\mathbb F_\ell\), the universal coefficient short exact sequence over the integers for the actual infinite cyclic cover gives the natural isomorphism
\[
                  A_\ell=H_1(\widetilde Z;\mathbb F_\ell)
                        \cong A/\ell A ,
\]
since \(H_0(\widetilde Z;\mathbb Z)=\mathbb Z\) has no \(\ell\)-torsion. This is equivariant under the actual degree translation and under the actual symmetry lift. The actual integral Seifert presentation reduces to one with nonzero determinant \(\bar\Delta\); thus \(A_\ell\) is a finite torsion \(R_\ell\)-module. The genuine field coefficient complex over \(F_\ell\) is acyclic by its vanishing \(H_0,H_1\) and closed duality. The genuine mod-prime Blanchfield form \(B_\ell:A_\ell\times A_\ell\to F_\ell/R_\ell\) is therefore defined by the actual Poincaré, Bockstein and evaluation maps; it is hermitian and nonsingular by Powell's same Theorem 1.2, now with the PID \(R_\ell\), where the divisible quotient \(F_\ell/R_\ell\) is injective. These hypotheses and the closed-manifold hermitian argument apply in characteristic two as well.

To show that the actual integral pairing reduces to this genuine pairing, use the commutative coefficient diagrams
\[
\begin{array}{ccccccccc}
0&\to&R&\to&R_{S_\ell}&\to&R_{S_\ell}/R&\to&0\\
 &&\downarrow&&\downarrow&&\downarrow\\
0&\to&R_\ell&\to&F_\ell&\to&F_\ell/R_\ell&\to&0
\end{array}
\]
and the analogous inclusion of the upper row in \(0\to R\to F\to F/R\to0\). Each map is the actual localization or reduction coefficient homomorphism, preserving conjugation, and the right-hand maps exist by commutativity of the first squares. All three Bocksteins in the needed degrees are isomorphisms by the respective acyclicity just proved. Their inverses therefore commute with the actual coefficient maps on cochains, by naturality of the short-exact-sequence connecting homomorphism. The actual Poincaré isomorphisms commute with coefficient change since the genuine integral orientation class maps to the genuine mod-prime class (and to the localized ones); their inverses commute as well. Evaluation is natural for this same coefficient diagram. Hence the pairing obtained using the upper row maps to the genuine integral \(B\) and to the genuine \(B_\ell\). More explicitly, its upper-row values lie in \(R_{S_\ell}/R\), injecting into \(F/R\). For any representatives of integral elements, the reduced mod-prime value is precisely its image under the indicated right vertical arrow. There is no need for, and there is no, unrestricted ring homomorphism \(\mathbb Q(t)\to\mathbb F_\ell(t)\) reducing every rational function.

The actual \(U_\ell\) is the coefficient reduction of \(U\) by the actual lifted action, so the consequent \(R_\ell\)-bilinear pairing
\[
                       C_\ell(x,y)=B_\ell(x,U_\ell y)
\]
is perfect because \(B_\ell\) is perfect and \(U_\ell\) is bijective. It is alternating: lift any \(x\in A_\ell\) to an actual integral \(x_0\in A\), using the natural universal coefficient isomorphism. Its diagonal value is the paired reduction of \(C(x_0,x_0)\). The genuine upper-row value is already zero in \(R_{S_\ell}/R\), since \(C(x_0,x_0)=0\) in \(F/R\) by §1 and the upper quotient injects. Thus \(C_\ell(x,x)=0\). This proves the critical diagonal condition even at \(\ell=2\); merely reducing a skew-symmetry identity in that characteristic would not give it.

## 3. Prime-field doubling and true branch ranks

Apply the maximal-order elementary-divisor induction of the rational theorem §2 over the PID \(R_\ell\) to this actual perfect alternating torsion pairing, with fraction quotient \(F_\ell/R_\ell\). It only uses nondegeneracy, alternation and the primary cyclic quotient pairing and is valid also in characteristic two: a maximal-order vector pairs to an exact-order generator, its paired vector gives two independent cyclic summands, their alternating two-by-two block is nondegenerate, and the orthogonal complement splits by subtracting their multiples. Every primary divisor is paired with an equal divisor. Therefore \(A_\ell=P_\ell\oplus P_\ell\) for an actual finite torsion \(R_\ell\)-module \(P_\ell\) up to isomorphism.

Finally the genuine ordinary degree \(m\) exterior cover has mod-prime first homology \(A_\ell/(t^m-1)A_\ell\) plus one dimension represented by its actual \(\mu^m\) meridional cover loop. This follows from the true cyclic-cover chain sequence or the integral group abelianization of the actual \(G'\rtimes\langle\mu^m\rangle\) followed by coefficient change. The genuine full cyclic branch solid torus kills exactly that extra loop, so the actual \(H_1(W_m;\mathbb F_\ell)\) is precisely the coinvariant module. Its dimension is even by the direct double, regardless of repeated factors of \(t^m-1\) in characteristic \(\ell\) or roots shared with the actual Alexander polynomial. The rational analogue gives even \(b_1(W_m)\). The natural universal coefficient isomorphism in degree one over the integers gives \(\dim H_1(W_m;\mathbb F_\ell)=b_1(W_m)+\#\{\text{cyclic nontrivial \(\ell\)-primary torsion factors}\}\); thus the factor count has even parity. Nothing in this proof promotes the separate prime-field splittings to an unproved integral Alexander-module direct double or a torsion-exponent-by-exponent splitting at a root resonance. ∎
