# One actual two-cusp order-five parent has a uniform hyperbolicity threshold and volume law

Retain exactly the constructed genuine caps and the fixed two-cusped hyperbolic parent \(V\) from the [actual two-cusp construction](poincare-r03-one-actual-two-cusp-parent-realizes-hyperbolic-original-order-five-homology-spheres-with-a-fixed-cyclic-auxiliary.md). Write \(p\) for the signed odd auxiliary charge, \(A\) for the actual strip parameter, and \(Y_{A,p}\) for the original closed integral homology sphere. There is **one** threshold on \(|A|\), independent of the allowed \(p\), above which all these original fillings are hyperbolic. With area-one norms on the fixed two cusp tori, their volume defect from \(V\) has the uniform leading term given below. This is for the explicit cyclic-cap construction, not an upper bound on arbitrary cyclic attachments or on simply connected examples.

## 1. The exact lower slope in one pair of genuine cusp coordinates

Use the fixed conventions of [the actual invariant-lattice calculation](poincare-r03-the-fixed-actual-order-five-parent-has-an-exact-elliptic-cap-lattice-roster.md#2-the-exact-invariant-complements-with-realization-only-at-the-lattice-level): write \(r_0=5+2k\), where \(r_0\) is odd and prime to \(5\). The admissible signed pairs obey
\[
x=(r_0p-1)/10\in\mathbb Z,\qquad A=2X-5x.
\]
Let \(w_0=(A_0,1-A_0,1,1)\) be the reference meridian. On the actual lower torus \(T_i\) use the classes
\[
\ell=e_0+e_1,\qquad \eta=[(A_0,0,1,0)]\quad\text{in }w_0^\perp/\mathbb Z w_0.
\]
They pair to \(1\) in this rank-two unimodular lattice and thus form an integral basis; \(\ell\) is the actual meridian of the pre-auxiliary solid torus identified in the two-cusp construction.

The other cap meridian is \(V_H-2U\); before transport its first \(e\)-coordinate is \(X-2x\) and its two \(s\)-coordinates are \(((1+p)/2,(1-p)/2)\). The real strip identification \(J^{-(A-A_0)}\) changes the first \(e\)-coordinate to
\[
 X-2x-(A-A_0)(1+p)/2=(x+A_0-p(A-A_0))/2 .
\]
Subtracting \(((1-p)/2)w_0\) leaves the \(s\)-coordinates \((p,0)\) and the first \(e\)-coordinate \((x-pA)/2+pA_0\). After subtracting \(p\eta\) the two \(e\)-coordinates must coincide by orthogonality to \(w_0\). Consequently the actual primitive lower slope and its actual outer companion are
\[
 \lambda_{A,p}=\frac{x-pA}{2}\ell+p\eta
             =-\frac{pA}{2}\ell+p\left(\frac{r_0}{20}\ell+\eta\right)-\frac{\ell}{20},
 \qquad
 \alpha_A=\mu+2\kappa(A-A_0)\sigma .
\]
The coefficients in the first formula are integral since \(x\equiv A\pmod2\) and \(p\) is odd. They are slope coordinates on one fixed geometric \(V\), by the physical normalization in the two-cusp construction.

## 2. Uniform hyperbolicity and the two cusp volume coefficients

Let \(\|\cdot\|_o,\|\cdot\|_i\) denote the Euclidean norms of marked real homology on area-one cross sections of the two complete cusps. Since \(|p|\geq1\), the displayed slopes give
\[
\begin{aligned}
 \|\alpha_A\|_o&=2|A|\|\sigma\|_o+O_V(1),\\
 \|\lambda_{A,p}\|_i&=|p|\left(\tfrac12 |A|\|\ell\|_i+O_V(1)\right),
\end{aligned}
\]
where the fixed data include the reference choices and the errors are independent of \(p,A\). This follows directly by the reverse triangle inequality; in the second line divide the bounded remainder by \(p\) first. Thus both lengths exceed any prescribed common threshold for all admissible charges as soon as \(|A|\) is sufficiently large. Thurston simultaneous hyperbolic Dehn filling on the fixed \(V\) now applies with one such \(A\)-threshold.

[Neumann–Zagier, Theorem 1A, printed p. 307](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1) gives for the fixed two-cusp manifold a leading term \(\pi^2\sum_j Q_j(m_j,n_j)^{-1}\), with error \(O(\sum_j (m_j^4+n_j^4)^{-1})\) in the simultaneous long-filling limit, where \(Q_j\) is squared length in the area-one normalization. Each fixed positive definite \(Q_j\) is comparable to \(m_j^2+n_j^2\), so the error here is \(O_V(|A|^{-4})\) independently of the charge. Expanding the two elementary inverse squared norms gives
\[
 \operatorname{Vol}(V)-\operatorname{Vol}(Y_{A,p})
 =\frac{\pi^2}{A^2}
   \left(\frac{1}{4\|\sigma\|_o^2}+\frac{4}{p^2\|\ell\|_i^2}\right)
   +O_V(|A|^{-3}),
\]
with the same uniformity. In the inner reciprocal the error is in fact \(O_V(p^{-2}|A|^{-3})\). Both slope vectors, and both volume coefficients, refer to the same actual cusps; no closed-output recognition theorem is used.

There is also a second accumulation regime within this one construction. For any fixed sufficiently large \(|A|\), the exact admissible congruence is \(r_0p\equiv1+10A\pmod{20}\), so infinitely many signed charges occur at that one \(A\). The fixed partial filling \(V_A=V(\alpha_A,\infty)\) is hyperbolic by the same theorem with the inner cusp unfilled. Its actual remaining lower slope is \(\lambda_{A,p}=p(\eta+(r_0/20-A/2)\ell)-\ell/20\); the coefficient of \(p\) is nonzero. Therefore the volumes of the original closed \(Y_{A,p}\) tend from strictly below to \(\operatorname{Vol}(V_A)\) as \(|p|\to\infty\) along that residue class. In turn these partial volumes tend from strictly below to \(\operatorname{Vol}(V)\) as \(|A|\to\infty\). These are volume accumulation statements, not a claim that every pair of parameters gives distinct closed homeomorphism types.
