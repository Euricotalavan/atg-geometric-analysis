# Finite actual-foot certificate for jointly priced compact Fermi intervals

Let \(x_1,\ldots,x_n\) be **given** distinct feet in the curvature −1 H² plane, not feet to be moved outward; take each prescribed signed normal interval contained in \([-T,T]\), \(T\ge1\), in curvature −1 H³. The following directly checkable Crofton-cap and matrix conditions are sufficient for one compatible fixed-field price on the entire resulting compact union. There is no common radius, radial ratio or prescribed angular layout. The criterion is not necessary for spectral existence.

## 1. Constants from the uniform finite hinge inversion

Take \(S=(1+\tanh T)/2,\ v=1-S^2>0\), and a chosen gain \(K>0\). Use the same symmetric hinge law \(\nu\), scalar means \(E F(\tau,t)=A(t)-b\), \(A(t)=\log\cosh t\), complete normal-line speed S, and centered outer-atom extension from the compact-segment proof. Set
\[
 P=n(n-1)/2,\quad C_L=\max\{\cosh^2T,2/(1-\tanh T)\},\quad
 C_X=\max\{1,4\tanh T/(1-\tanh T)\},\quad L_T=4\cdot16^4(20T+35).
\]
Use a common real \(d_*\ge4\) making
\[
 L_T(d_*+1)e^{-d_*}\le\min(1,2\operatorname{sech}^2T),\qquad
 \tfrac P2 C_L^2L_T(d_*+1)e^{-d_*}\le\min(1/2,\ 1/[4(n-1)C_X]).
 \tag{1}
\]
Assume the actual pair distances \(d_{ij}=d_B(x_i,x_j)\) are all at least \(d_*\). (One group is just a geodesic.) The explicit Cauchy bound in the independently audited threshold proof shows that the \((2,2)\) target squared-distance error after subtracting \([d_{ij}+A(t)+A(s)]^2\) is bounded by \(L_T(d_{ij}+1)e^{-d_{ij}}\). Using the exact base d means (1) needs no information about ratios or angular positioning.

Define
\[
 Y_K=4(T+1)+1+K,\quad
 Z_K=T+1+K/2+2(n-1) C_X Y_K,\quad H=2T+1,\qquad
 E=4T^2+(2Z_K+2H)^2+1,\quad B_\ell=E/T .
 \tag{2}
\]

## 2. Actual root, exact cap topology and its finite variance matrix

Choose any reference root o in the actual plane with \(R_i=d(o,x_i)>Z_K+1\) for all i. Orient every geodesic wall away from o (ignore the null walls through o or a marked point). Use the invariant Crofton measure \(\mu\), normalized so walls separating two points have mass their distance, by [Robertson, Proposition 2.1 and Corollary 2.5](https://arxiv.org/pdf/1302.5790). Let \(A_i\) be the set of walls whose far cap contains \(x_i\). Let \(m_S\) be the measure of walls whose far cap contains exactly the labeled subset S. Every nonempty S has finite \(m_S\le R_i\) for any \(i\in S\). Only \(|S|\ge2\) matter for a shared prefix. Crofton gives
\[
 \lambda_{ij}:=\sum_{S\supset\{i,j\}}m_S
   =\mu(A_i\cap A_j)=(R_i+R_j-d_{ij})/2 .
\]
The actual \(m_S\) depend on the given fixed feet and chosen root; one may compute them by disk wall coordinates or use certified bounds. This is a finite test over patterns, not a search for new feet.

For every positive-mass active S choose a probability \(p_S>0\) with
\[
 \sum_{|S|\ge2}p_S\le1,\qquad
 \eta_S:=m_S/p_S\le\min_{i\in S}(R_i-Z_K-1).
 \tag{3}
\]
Unused probability is assigned to a no-prefix type. Existence of such \(p_S\) is exactly the finite inequality \(\sum_{S:m_S>0,|S|\ge2}m_S/\min_{i\in S}(R_i-Z_K-1)\le1\). This is only an equivalence for this prescribed cap topology mechanism, not for all constructions. Different allowed probabilities may greatly change the second moment and hence the next test.

Take this finite topology selector independently of the joint hinge tuple. For type S build a true rooted tree in which the selected groups in S share one initial prefix \(\eta_S\), all their positive suffixes are distinct, and all other groups have unrelated stems from the root. Every group's actual whole stem length will be \(R_i+z_i\) and its complete line is attached at the end. Let \(Z_{ij}^{\rm cap}=\eta_S1_{S\supset\{i,j\}}\) on that topology; its mean is exactly \(\lambda_{ij}\). Define the symmetric off-diagonal matrix
\[
 V_{ij}=4\,\operatorname{Var}(Z_{ij}^{\rm cap})
       =4\left(\sum_{S\supset\{i,j\},m_S>0}\frac{m_S^2}{p_S}-\lambda_{ij}^2\right),
 \quad V_{ii}=0 .
 \tag{4}
\]
Thus the expected cross prefix subtracts precisely \(2\lambda_{ij}\) from \(R_i+R_j\), yielding actual \(d_{ij}\), and all prefix variance is explicit. The topology remains independent of the hinge tuple and the conditional shifts.

## 3. Conditional control and the final fixed-foot certificate

Set \(\bar z_i=b-K/2\). The audited pairwise hinge inverse applied to the exact \(d_{ij}\) expansions makes the target/residual mixed double-centering exact. Its signed product density total at most \((P/2)C_L^2 L_T(d_*+1)e^{-d_*}\) keeps one genuinely positive hinge law p with the same marginals. The independent cap mean replaces the nominal \(R_i+R_j-2E Z_{ij}^{\rm cap}\) by exactly \(d_{ij}\) in the conditional equations. For each ordered pair, after subtracting the means, the exact derivative equation has a right side of norm at most \(Y_K\): the quotient \((\partial_t^2 D_{ij}(t,0)^2-2)/(2A''(t))\) differs from \(d_{ij}+A(t)-1\) by at most 1 from (1), and the hinge at zero and the two means contribute at most \(T+1\) and \(2(T+1)+K\), respectively. The exact conditional operator is within \(2(n-1)C_X(P/2)C_L^2L_T(d_*+1)e^{-d_*}\le1/2\) of identity. The same Neumann solve proves \(\|z_i\|_\infty\le Z_K\), so (3) does guarantee every actual selected prefix leaves a positive true suffix. Simultaneously the exact squared residual takes the form
\[
 C_{ii}(t,s)=v(t-s)^2,\qquad
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v(t^2+s^2).
 \tag{5}
\]

For the key separation of errors, write the actual mixed tree distance as
\[
 d_{ij} + Y_{ij} -2(Z_{ij}^{\rm cap}-\lambda_{ij}),
 \qquad Y_{ij}=z_i+z_j+F(\tau_i,t)+F(\tau_j,s).
\]
The two fluctuations are independent, so the expected square is
\(d_{ij}^2+2d_{ij}[A(t)+A(s)-K]+ E Y_{ij}^2+V_{ij}\) exactly. Since \(|Y_{ij}|\le2Z_K+2H\), subtracting from the true target squared distance and using (1) gives
\[
 |C_{ij}(t,s)-(2K d_{ij}-V_{ij})|\le E,
 \quad |a_{ij}-(2K d_{ij}-V_{ij})|\le E,\quad
 |\ell_{ij}|\le B_\ell .
 \tag{6}
\]
The linear bound compares \(t=\pm T,s=0\) so all constant terms (including possibly large cap variance) and the t² term cancel. This is why the same independent cap law supplies a finite test even if some variances are much larger than the hinge errors.

Let \(\Pi\) be the orthogonal projection on the total-zero subspace of \(\mathbb R^n\), and let \(D=(d_{ij})\) with zero diagonal. The final sufficient spectral-metric check is the **ordinary finite real matrix inequality**
\[
 \lambda_{\max}\!\left(\Pi(2KD-V)\Pi\big|_{1^\perp}\right)
 \ \le\ -\left(n E+\frac{(nB_\ell)^2}{v}\right).
 \tag{7}
\]
Indeed for total-zero menu coefficients every second moment cancels in (5), as in the audited compact-segment proof. The remaining group-mass quadratic is bounded by the left side of (7) plus \(nE\), while its mixed mass/first-moment term is at most \(2n B_\ell\|\mathrm{mass}\|\|\mathrm{moment}_1\|\); internal term is \(-2v\|\mathrm{moment}_1\|^2\). Completing the square absorbs with \((nB_\ell)^2/v\) and leaves a nonpositive result. Thus C is CND on every finite menu with the same fixed feet. The ordinary real Hilbert correction, finite positive joint quadrature of actual tree factors and compatible fixed-field closure give one price on the whole compact union.

For a direct geometric sufficient version of (7), let \(m_{\{i\}}\) be the private Crofton mass of foot i. On total-zero masses g,
\[
 g^\top Dg=-2\sum_S m_S\Big(\sum_{i\in S}g_i\Big)^2
              \le-2(\min_i m_{\{i\}})\|g\|^2.
\]
Thus \(4K\min_i m_{\{i\}}\ge \|V\|_{\rm op}+nE+(nB_\ell)^2/v\) is sufficient. The actual eigenvalue test (7) is more permissive. Both versions concern the original finite foot geometry only; they make no assertion that every prescribed tuple passes, that a failing tuple is spectrally impossible, or that the continuum direction can now fill a dense H³ chart.