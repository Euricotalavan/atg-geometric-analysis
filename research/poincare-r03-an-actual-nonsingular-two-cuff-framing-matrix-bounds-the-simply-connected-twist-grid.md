# A nonsingular actual two-cuff framing matrix makes the near-end twist grid finite for simply connected outputs

Fix an actual closed orientable Heegaard splitting of an integral homology sphere \(M_0\), with two disjoint essential nonparallel level cuffs \(b_1,b_2\). Suppose each cuff is diskbusting on both actual sides and the splitting genus is at least two. No greater curve-graph distance, connected cut complement, or hyperbolic drilled exterior is assumed. In the actual surface framing write their oriented linking matrix as
\[
 L=\begin{pmatrix}a&\ell\\\ell&b\end{pmatrix},
 \qquad c=ab-\ell^2.
\]
If \(c\ne0\), there are only finitely many integer twist pairs \((m,n)\) with simply connected original output, with the explicit bounds below. If the two self-framings vanish, \(|\ell|\ge2\), and \(M_0\) is itself simply connected, the base pair \((0,0)\) is the only such pair.

## 1. The actual lattice and its finite divisor rows

Drill the two actual level tubes to obtain the marked exterior \(X\). In the respective meridian and surface-longitude bases \((\mu_i,\lambda_i)\) the simultaneous true restoring slopes are \(\mu_1+m\lambda_1,\mu_2+n\lambda_2\), after choosing the coordinate signs. The physical collar shear is [the one-cuff marked twist calculation, §1](poincare-r03-an-actual-one-cuff-heegaard-twist-orbit-has-at-most-one-simply-connected-member-off-the-local-unknot-case.md); the two supports are disjoint so both old longitude marks survive unchanged. Excision of the two tubes and the long exact pair sequence give \(H_1(X;\mathbb Z)=\mathbb Z[\mu_1]\oplus\mathbb Z[\mu_2]\), since \(H_2(M_0)=H_1(M_0)=0\) and the relative meridian disks give a basis of \(H_2(M_0,X)\). Choose each meridian sign to match its oriented link component. The two actual surface longitudes have meridian coordinate columns given by \(L\): the coefficient of \(\mu_i\) in \(\lambda_j\) is \(\operatorname{lk}(\lambda_j,b_i)\), read by intersection with a spanning integral 2-chain in the homology sphere. The two off-diagonal coefficients are the same \(\ell=\operatorname{lk}(b_1,b_2)\) by symmetry and the disjoint actual pushoffs; the diagonal entries are the actual level self-framings.

Simultaneous filling quotients \(H_1(X)\) by its two specified meridian columns. Thus first homology vanishes exactly when
\[
 \det\!\left(I+L\,\operatorname{diag}(m,n)\right)
        =1+am+bn+c mn=\varepsilon,\qquad \varepsilon\in\{1,-1\}.
\]
For \(c\ne0\) this is equivalent, including every integer sign, to
\[
       (c m+b)(c n+a)=R_\varepsilon,
       \qquad R_\varepsilon=ab+c(\varepsilon-1).
\]
If \(R_\varepsilon\ne0\), take every signed divisor \(x\) of \(R_\varepsilon\) with
\[
 x\equiv b\pmod{|c|},\qquad R_\varepsilon/x\equiv a\pmod{|c|}.
\]
Each gives the unique pair \(m=(x-b)/c,\ n=(R_\varepsilon/x-a)/c\), and there are at most \(2\tau(|R_\varepsilon|)\) such pairs, where \(\tau\) counts positive divisors. If \(R_\varepsilon=0\), the only possibilities lie on the row \(m=-b/c\) or the column \(n=-a/c\), included only when their fixed exponents are integers. Both values \(R_+,R_-\) cannot be zero since \(c\ne0\). On either such axis there is at most one simply connected output: the other cuff twist fixes the varied cuff on the real level and therefore preserves its bilateral diskbusting property, so [the marked one-cuff LPZ conclusion, §2](poincare-r03-an-actual-one-cuff-heegaard-twist-orbit-has-at-most-one-simply-connected-member-off-the-local-unknot-case.md) applies. Thus the total simply connected count is bounded by the sum of \(2\tau(|R_\varepsilon|)\) for the nonzero values and at most two more for a zero value. Here a divisor candidate means genuine first homology zero, not a simply connected recognition.

When \(a=b=0\), the determinant is \(1-\ell^2mn\). If \(|\ell|\ge2\), its only possible homology-sphere parameters satisfy \(mn=0\). A simply connected base pair already occupies both axes, and the bilateral one-cuff result excludes every other such pair.

## 2. Nonsingularity belongs to the actual homology-sphere grid, not the choice of origin

If the grid is reindexed at another integral homology sphere with exponent pair \((m_0,n_0)\), use the true new meridians as the homology basis for the same exterior. Its change-of-basis matrix in the original basis is \(P=I+L\operatorname{diag}(m_0,n_0)\) with determinant \(\pm1\). The actual level longitudes on the common exterior are unchanged by the collar calculation, so the new framing/linking matrix is
\[
 L'=P^{-1}L=L\bigl(I+\operatorname{diag}(m_0,n_0)L\bigr)^{-1}.
\]
The second expression verifies symmetry and \(\det L'=\pm\det L\). Thus nonzero \(c\) and \(|c|\) are genuine invariants of this grid through its homology-sphere origins. If a cuff separates the original level, it has zero level self-framing and its oriented level bounding surface can be chosen on the side missing the other disjoint cuff, so its mutual linking is zero as well; such a grid has \(c=0\) and is not covered here. Rank-one or zero framing matrices are left open by this arithmetic argument. The [far connected finite-grid proof](poincare-r03-an-actual-far-connected-heegaard-multitwist-grid-has-uniformly-finitely-many-simply-connected-members.md) is separate and does not require \(c\ne0\).
