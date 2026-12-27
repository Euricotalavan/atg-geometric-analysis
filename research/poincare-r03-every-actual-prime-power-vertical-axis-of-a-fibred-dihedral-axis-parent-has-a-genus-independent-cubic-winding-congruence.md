# Every actual prime-power vertical axis of a fibred dihedral-axis parent has a genus-independent cubic winding congruence

**R622 — arbitrary genuine lower quotient genus, no rank-two or disk assumption.** Retain an actual fibred hyperbolic upper dihedral-axis parent \(P=\widetilde M\) and its genuine horizontal order-three deck action \(r\) giving the actual lower exterior \(M=P/\langle r\rangle\). Supply any actual cyclic prime-power subgroup \(U=C_N\), \(N=p^e>1\), of the vertical translations in the real invariant fibre chart. The previous [actual full-inertia branch-cycle theorem](poincare-r03-a-genuine-prime-power-vertical-action-on-an-integral-homology-circle-bundle-has-only-one-full-inertia-branch-cycle.md) gives exactly one real transverse branch axis for this subgroup and its full-order branch values form a single cycle of length \(b\), \(p\nmid b\), in the actual quotient fibre. Let \(a\) be the genus of that quotient fibre and \(g\) the actual upper fibre genus. Then
\[
 g=Na+\frac{(N-1)(b-1)}2.
\]
If \(p=3\), necessarily \(b\equiv1\) or \(8\pmod9\), independently of \(a\). If \(p\ne3\), the following exact order test holds: for every divisor \(d\) of \(b\) with \(3\mid d\) and
\[
 \operatorname{ord}_{3d}(p)=3\,\operatorname{ord}_{d}(p),
\]
one necessarily has \(3\mid N-1\). In particular, if \(p\equiv2\pmod3\) and \(e\) is odd, then \(v_3(b)<v_3(p+1)\). These extend [the actual disk winding congruences](poincare-r03-an-actual-full-cyclic-disk-fibre-quotient-has-prime-power-congruences-on-its-marked-branch-winding.md) to arbitrary actual quotient genus and arbitrary supplied vertical prime-power actions. No occurrence or source recognition follows.

## 1. Two genuine cubic return comparisons

The supplied actual equivariant fibre theorem applies to the subgroup \(U\langle r\rangle=U\times\langle r\rangle\): the product is direct because \(r\) has its genuine nonzero horizontal cusp displacement of order three and \(U\) is vertical. Its true vertical kernel is exactly \(U\). The actual \(P\to M\) is the given ordinary base-degree-three pullback (same compact fibre). The actual quotient map \(|P/U|\to|P/(U\langle r\rangle)|\) is likewise ordinary of base degree three, with the same genuine quotient fibre: the remaining \(r\) action is free on the base circle and there is no additional covering degree on this fibre. Write their four respective genuine homological monodromies as \(B,A,D,C\), so \(B=A^3\) and \(D=C^3\) in compatible actual fibre identifications and base orientations. These are the two actual base pullbacks, not an assumption of compatible abstract matrices.

All four underliers have integral first homology \(\mathbb Z\) by the genuine integral quotient homology theorem for actual fibre actions (in the case with no action, the actual parent homology). Thus the integral Wang sequences make both \(\det(I-A)\), \(\det(I-A^3)\) signed units, and both \(\det(I-C)\), \(\det(I-C^3)\) signed units. In particular \(\det(I-D)\) is a unit. On the genuine vertical covering of once-bordered surfaces the preceding full-inertia theorem gives \(b\) branch values of full order \(N\), with exactly one return cycle. Actual surface Riemann–Hurwitz is \(2g-1=N(2a-1)+(N-1)b\), yielding the stated genus formula. Write \(S_b(X)=1+X+\cdots+X^{b-1}\). The genuine mixed-inertia module theorem now gives
\[
 \det(XI-B)\equiv \det(XI-D)^N S_b(X)^{N-1}\pmod p.
\]
This exact formula uses that the actual upper return commutes with the true vertical deck action, as supplied by the invariant fibre chart.

## 2. Exact characteristic-three winding residue

Suppose \(p=3\). Let \(P_A(X)=\det(XI-A)\) over the integers and write
\[
 X^{-g}P_A(X)=c_0+\sum_{j=1}^g c_j(X^j+X^{-j})
\]
using the genuine oriented fibre symplecticity. At a primitive third root \(\omega\), the centered value \(\omega^{-g}P_A(\omega)\) is an integer, since \(\omega^j+\omega^{-j}\) is 2 or \(-1\). Its square equals \(P_A(\omega)P_A(\overline\omega)=\det(I+A+A^2)\), which is a signed unit by the two genuine Wang units. Thus both the centered value and \(P_A(1)\) are signed units. Their difference is exactly \(3\sum_{3\nmid j} c_j\), so they must be equal. In particular the sum of the centered coefficients over all exponent classes outside \(3\mathbb Z\) is zero (it is twice the indicated zero sum).

Over \(\mathbb F_3\), the characteristic polynomials of \(A\) and \(A^3\) coincide by invariance of the eigenvalue multiset with multiplicities under Frobenius. The centered mod-three polynomial of \(B\) therefore has that same coefficient-sum restriction. Using the genuine module formula and the genus identity, write it over \(\mathbb F_3\) as
\[
 [X^{-a}\det(XI-D)]^N\,
 X^{-(N-1)(b-1)/2} S_b(X)^{N-1}.
\]
The first factor has support only at exponents in \(3\mathbb Z\) by Frobenius, and its evaluation at one is nonzero by the genuine \(D\) Wang unit. The second factor equals
\[
 [X^{-(b-1)}S_b(X)^2]\,
 [X^{-((N-3)/6)(b-1)}S_b(X)^{(N-3)/3}]^3 .
\]
Here the exponents are integers, because \(N\) is an odd power of three, and this last powered factor also has support only in \(3\mathbb Z\) and nonzero evaluation at one, since \(3\nmid b\). For Laurent polynomials, multiplication by a polynomial supported in \(3\mathbb Z\) multiplies the sum of coefficients outside \(3\mathbb Z\) by its evaluation at one: this follows directly by adding exponents modulo three. Therefore the centered \(X^{-(b-1)}S_b(X)^2\) must itself have zero such sum modulo three, without needing any assumption about \(a\) or the quotient polynomial.

Its coefficient at \(X^j\) for \(1\le j\le b-1\) equals \(b-j\); its coefficients at opposite exponents coincide. Since two is a unit modulo three, the condition is
\[
 \sum_{\substack{1\le j\le b-1\\3\nmid j}} (b-j)=0\pmod3 .
\]
If \(b-1=3k\), the \(k\) full three-index blocks contribute \(0+2=2\bmod3\) each, hence \(k\equiv0\pmod3\), giving \(b\equiv1\pmod9\). If \(b-1=3k+1\), the \(k\) full blocks contribute \(1+0=1\bmod3\) each, and the final included index contributes one. Hence \(k+1\equiv0\pmod3\), giving \(b\equiv8\pmod9\). These exhaust \(3\nmid b\).

## 3. The genuine two-cube multiplicity obstruction in other characteristics

Let \(p\ne3\) and take any indicated divisor \(d\) of \(b\) with \(3\mid d\). Since \(p\nmid b\), all nontrivial \(b\)-th roots of unity are simple roots of \(S_b\). Take a primitive \(d\)-th root \(\lambda\) over an algebraic closure of \(\mathbb F_p\). Any cube root \(\xi\) of \(\lambda\) has exact order \(3d\): the order is divided by three on cubing, and \(d\) is already divisible by three. Each Frobenius orbit of such a root has length \(\operatorname{ord}_{3d}(p)\), and its image under cubing is the orbit of \(\lambda\) of length \(\operatorname{ord}_{d}(p)\). Under the supplied ratio-three condition, each image root receives exactly three orbit members. The eigenvalue multiplicity of a matrix over \(\mathbb F_p\) is constant along each Frobenius orbit. Hence in the characteristic polynomial of the cube of any such matrix the multiplicity of the root \(\lambda\) must be divisible by three.

Apply this twice to the genuine \(B=A^3\) and the genuine \(D=C^3\). If their multiplicities at \(\lambda\) are \(m_B,m_D\), respectively, then \(3\mid m_B,m_D\). The exact mod-\(p\) actual fibre formula gives \(m_B=N m_D+(N-1)\), because \(\lambda\) is a simple root of \(S_b\). Consequently \(3\mid N-1\). The factor \(N m_D\) is why the real cubic comparison on the quotient fibre is essential in the positive-genus case; the argument does not silently treat that quotient as a disk.

For the last assertion take \(p\equiv-1\pmod3\) and \(e\) odd, so \(N-1\equiv1\pmod3\). If \(s=v_3(b)\ge v_3(p+1)\), then \(d=3^s\) is an indicated divisor and
\[
 \operatorname{ord}_{3^{s+1}}(p)=3\,\operatorname{ord}_{3^s}(p).
\]
Indeed for \(p\equiv-1\pmod3\), the order modulo \(3^s\) is \(2\cdot 3^{\max(0,s-v_3(p+1))}\), since \(v_3(p^2-1)=v_3(p+1)\) and successive cubing of an element congruent to one modulo three increases that valuation by one. The ratio obstruction contradicts \(N-1\not\equiv0\). This proves the strict bound. No constraint from characteristic three has been applied to the other-prime argument, and every cubic relation used comes from an actual ordinary horizontal degree-three comparison. \(\square\)
