# A deck eigencharacter excludes a Type L partner of a full twisted window

Use the actual winding-three exterior, with side A the **full** orientable twisted interval bundle over its nonorientable one-cuff base, and side B an actual Type L product window with two true leaf solid tori of orders \(m_1,m_2\ge2\). Here \(K=\pi_1C\) is the real index-two horizontal orientation subgroup on side A, \(\sigma\) is its actual deck involution up to a basepoint path, and \(\chi:K\to\mathbb Z\) is the primitive actual B annular crossing character. If
\[
                              \chi\circ\sigma_*=\chi
                    \qquad\text{or}\qquad
                              \chi\circ\sigma_*=-\chi
\]
integrally, then the actual filled group is nontrivial. This extends the [invariant all-annular mixed case](R362-twisted-type-l-invariant-all-annular-core-projective-obstruction.md) without assuming an invariant block or making any assertion that the eigencharacter is forced.

There is also an anti-invariant modular form: if for some \(n\ge2\), \(\chi\circ\sigma_*\equiv-\chi\pmod n\), and the true based square \(x_A^2\) defined below has \(\chi(x_A^2)\equiv0\pmod n\), the actual filled group is nontrivial. The latter condition follows automatically when \(n\) is odd.

## 1. Based equations and the full A extension

Use the actual first B leaf path \(\eta_1:p_0\to p_1\) in \(C\), with \(p_0,p_1\) above the same old base point in the full A bundle. Take \(\rho_A\) its actual interval fibre and \(\rho_B\) the corresponding true B span, with the same endpoint adjustment on its two comparison paths as in the [registered Type L quotient](R318-aligned-two-leaf-product-windows-projective-obstruction.md). Put \(x_H=\rho_H\eta_1^{-1}\). Thus \(x_A\) is odd, represents the other coset of \(K\) in A, and its conjugation on \(K\) acts on characters exactly by the A deck involution. Write the true integer \(e=\chi(x_A^2)\). No assumption that \(e=-1\), or any other fixed phase, is used here.

Kill the genuine B product subgroup, leaving its actual \(C_{m_1}*C_{m_2}\). The image of \(x_B\) is the first cyclic generator \(X_1\); \(K\) maps by \(k\mapsto D^{\chi(k)}\), \(D=X_1^{-1}X_2\). Set \(P=X_1^{-1},Q=X_2\) in determinant-one lifts and write \(a=2\cos(\pi/m_1)\), \(b=2\cos(\pi/m_2)\). The affine trace construction in the registered quotient proof realizes \(PQ=D\) for any prescribed distinct-eigenvalue diagonal matrix \(D\), with these traces and the exact projective orders. Those two generators never commute in the construction (before diagonalizing their product, \(P\) is diagonal with distinct eigenvalues and \(Q_{12}=1\)); hence in a \(D\)-eigenbasis \(P\) has at least one nonzero off-diagonal entry. No irreducibility assumption is needed.

On A prescribe \(D^{\chi(k)}\) projectively for every \(k\in K\). This extends to the entire A group by prescribing an \(E\) for \(x_A\) that implements its actual conjugation and satisfies \(E^2=D^e\) projectively: an index-two extension has the presentation with its two cosets, this conjugation, and this square. The true transverse word maps to \(EP\). The old cuff is already killed, so trace \(1\) (or \(-1\)) makes the real winding-three meridian vanish. A true nonidentity B generator then certifies nontriviality.

## 2. Anti-invariant case

Here \(e=0\) integrally, since \(x_A^2\) is fixed by its conjugation, so \(e=-e\). For the modular condition the same calculation gives \(2e=0\bmod n\), with the stated extra condition or odd-modulus implication. Choose any semisimple \(D\) with distinct eigenvalues and nontrivial projective image, of exact projective order \(n\) in the modular case. The matrix
\[
 E=\begin{pmatrix}0&t\\-t^{-1}&0\end{pmatrix},\qquad t\ne0,
\]
inverts \(D\) and has projectively trivial square. The required trace is \(tP_{21}-t^{-1}P_{12}\). With both coefficients nonzero, setting it to \(1\) is a quadratic with nonzero leading and constant coefficients. If just one coefficient survives it is a nonzero linear or reciprocal equation, again solved by \(t\ne0\). This proves the claimed anti-invariant cases.

## 3. Invariant case: exact rational trace range, arbitrary phase

Write \(D=\operatorname{diag}(\lambda^2,\lambda^{-2})\); the forbidden parameter values are \(0,\infty,1,-1,i,-i\). At other values \(D\) is an allowed distinct-eigenvalue matrix. Two projectively distinct possible square roots of \(D^e\) are \(E=\operatorname{diag}(\lambda^e,\lambda^{-e})\) and \(E'=\operatorname{diag}(i\lambda^e,-i\lambda^{-e})\); both commute with \(D\). From the two linear equations \(P_{11}+P_{22}=a\), \(\lambda^{-2}P_{11}+\lambda^2P_{22}=b=\operatorname{tr}(P^{-1}D)\), their traces with \(P\) are
\[
 f_e(\lambda)=
 \frac{a(\lambda^{e+2}-\lambda^{-e-2})-b(\lambda^e-\lambda^{-e})}
      {\lambda^2-\lambda^{-2}},\qquad
 g_e(\lambda)=
 i\,\frac{a(\lambda^{e+2}+\lambda^{-e-2})-b(\lambda^e+\lambda^{-e})}
      {\lambda^2-\lambda^{-2}} .
\]
These are genuine rational functions for all signed integers \(e\). We exhibit a nonconstant one with no forbidden preimage of \(1\), hence a valid preimage by surjectivity of a nonconstant rational map of the sphere.

If \(e\) is even, use \(g_e\). It is anti-invariant under \(\lambda\mapsto\lambda^{-1}\), so any constant value would be zero. Its numerator does not vanish identically since \(|e+2|\ne |e|\) and \(a,b\) are not both zero. At \(0,\infty,\pm1\) any finite limit is imaginary, by approach along the real axis; at \(\pm i\) use the imaginary axis and the fact that the exponents are even for the same conclusion. Poles do not give forbidden preimages of \(1\) either.

If \(e\) is odd, both functions are odd under \(\lambda\mapsto-\lambda\); at \(0,\infty\) their values, if finite, are \(0\) (after possible cancellation, the leading exponent in the numerator is odd while in the denominator it is even). The function \(f_e\) has poles at \(\pm i\), since its numerator there is \(-2i^e(a+b)\) up to the sign of \(\lambda\). At \(1\) its finite value is \(U=((e+2)a-eb)/2\), and the value at \(-1\) is \(-U\). It is nonconstant: it is odd, and the only odd \(e\) for which the two numerator frequencies can agree is \(e=-1\), where their nonzero coefficients add. Thus use \(f_e\) if \(|U|\ne1\).

Otherwise consider \(g_e\). At \(\pm1\) it has poles if \(a\ne b\), and removable value zero if \(a=b\) (both even-in-\(\log\lambda\) numerator corrections start at second order). At \(\pm i\) its finite values have absolute value \(|V|\), with \(V=((e+2)a+eb)/2\), by the elementary derivative on \(\lambda=e^{i\theta}\) at \(\theta=\pm\pi/2\). The two equalities \(|U|=|V|=1\) would give \(e(e+2)ab=0\), impossible if \(a,b>0\) and \(e\) is odd. If exactly one of \(a,b\) is zero, the other is in \([1,2)\); multiplying it by an odd positive integer cannot be \(2\), so even \(|U|=1\) is impossible. Finally the only nontrivial constant possibility for \(g_e\) here is \(e=-1,a=b\), when \(g_e\equiv0\); if also \(|U|=1\) then \(a=b=1\). This is exactly \((m_1,m_2)=(3,3)\). The case \(a=b=0\) set aside above is \((2,2)\).

In either exceptional winding pair the [actual old triangle quotient](R276-actual-winding-three-triangle-quotient-and-cuff-homology.md) already gives nontriviality: the full twisted A cuff has homological divisibility \(2\), and B has divisibility \(2\) or \(3\) by its two actual annular leaf windings. In every other odd case with \(|U|=1\), \(g_e\) is nonconstant and \(|V|\ne1\), so no forbidden parameter maps to \(1\). This completes the required invariant projective representation of the whole real filling.

Independent analytic checks reproduced the rational trace range, including every forbidden parameter, both exceptional winding pairs, and the modular anti-invariant case. No claim is made that a deck eigencharacter always exists.
