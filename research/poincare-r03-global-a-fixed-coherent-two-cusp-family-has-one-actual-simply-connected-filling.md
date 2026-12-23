# A fixed coherent two-cusp family has one actual simply connected filling

Keep the genuine fixed two-cusp parent \(X=E^\circ\) of the residual coherent primitive chart, with original \(X(\mu,m_{k_0})=M\), \(\pi_1(M)=1\), and \(M\not\cong S^3\). The parent keeps the same actual opposite bank and its actual sewing. Vary the old slope on its actual torus through \(\mu_n=\mu+nc\), \(n\in\mathbb Z\), and the new slope on its different actual torus through \(m_k=U_1+k(U_1-U_2)\), \(k\ge1\). Then **every integral homology-sphere filling on these two lines uses the original old slope** \(n=0\). On the new line its exact condition is
\[
                         |1+r(k-k_0)|=1
\]
for the genuine integer \(r\) defined below. Among every pair on both lines, \((0,k_0)\) is the unique one with simply connected filling. No hypothesis that the other pairs have strongly irreducible reciprocal charts is needed, and no comparison across different parents or recognition of the residual reference as standard is made.

## 1. The exact two-cusp determinant

Use [the actual two-core linking calculation](poincare-r03-global-the-actual-two-core-linking-restricts-the-standard-opposite-cap-to-orders-seven-and-eleven.md), §§1–2. Write \(m=m_{k_0}\), \(\eta=U_1-U_2\), \(p=2k_0+1\ge5\), and \(q=|H_1(Y_{\rm opp})|\ge1\). In the actual old and new preferred longitude coordinates,
\[
       c=A\mu+e\lambda_o,\qquad \eta=r m+f\lambda_*,
       \qquad A=\delta pq,\qquad e,f,\delta\in\{1,-1\}.
\]
In the actual \(H_1(X)=\mathbb Z[\mu]\oplus\mathbb Z[m]\), the respective two longitude images are \(\lambda_o=\ell m\), \(\lambda_*=\ell\mu\), with \(\ell\) the true linking of these two cores in the actual closed reference. The marked \(c\)-first solid-torus summand gave
\[
                 |\ell|=d q,\qquad rp=2+s d^2 q,\qquad
                 d\in\{1,3\},\qquad s=fe\delta .
\]
In particular the signed cross coefficient is
\[
                     A r-ef\ell^2=2\delta q.
\]

Put \(K=k-k_0\) and \(p'=p+2K=2k+1\ge3\). Both filled slopes are primitive and on distinct actual torus components. In the genuine first homology their two coordinate vectors are
\[
            (1+nA,n e\ell),\qquad (K f\ell,1+Kr).
\]
Filling kills exactly these vectors in first homology: the two filling tube generators can be eliminated against their complementary boundary longitudes. The result is a closed oriented integral homology sphere if and only if the determinant is \(t=1\) or \(-1\). Expand it using the actual signed coefficient:
\[
                   t=1+\delta pq\,n+rK+2\delta q\, nK.
\]
Equivalently,
\[
                      p'\bigl(r+2\delta q n\bigr)=2t+s d^2q.      \tag{1}
\]
This equivalence uses \(rp=2+s d^2q\), and computes the actual homology condition, not just a necessary congruence for a particular chart.

## 2. The old shift is necessarily zero

Write \(r'=r+2\delta q n\), so that (1) and the reference conditions give \(r'=(2t+s d^2q)/p'\) and \(r=(2+s d^2q)/p\). If \(d=1\), then
\[
                  |r'-r|\le(q+2)(1/p'+1/p)
                       \le (q+2)(1/3+1/5)<2q
\]
for every integer \(q\ge1\). Since \(r'-r=2\delta q n\), this forces \(n=0\).

If \(d=3\), the right side of (1) is nonzero modulo three, so \(p'\ne3\), and in particular \(p,p'\ge5\). Both numerators \(2t+s9q\) and \(2+s9q\) have the same nonzero sign \(s\). If \(q\ge2\), each of \(|r'|,|r|\) is at most \((9q+2)/5\le2q\). Because the quotients are nonzero with the same sign, their difference has absolute value strictly less than \(2q\), forcing \(n=0\) again. If \(q=1\), the possible absolute numerators are \(7\) and \(11\), which are prime. The positive divisors \(p,p'\ge5\) must be the respective full absolute numerators, so \(r'=r=s\). This too forces \(n=0\). In particular when the opposite cap is standard, the only integral homology-sphere pairs in this two-line family have the original old slope and the two new orders \(7,11\); both are indeed homology spheres by the same determinant with \(n=0\).

At \(n=0\) the determinant is precisely \(1+rK\). Thus if \(r\ne0\) the possible indices are \(k_0\) and \(k_0-2/r\), the latter only when integral and at least one; if \(r=0\) all \(k\ge1\) on that old slope give integral homology spheres. The zero case occurs in the genuine sign equations only when \(d=1,\ q=2,\ s=-1\), since \(rp=2+s d^2q\).

Finally \(N=X(\mu)\) is the actual old-first exterior of the genuine drilled core in the original \(M\). Its irreducibility and boundary incompressibility were proved in [the actual residual-parent argument](poincare-r03-global-a-fixed-coherent-primitive-parent-has-at-most-two-adjacent-cyclic-fillings.md), §1, from this original physical strong splitting and residual premise. Thus [the genuine marked LPZ uniqueness theorem on \(N\)](poincare-r03-global-a-fixed-coherent-primitive-parent-has-one-su2-cyclic-homology-sphere-filling.md) applies: among all its integral homology-sphere slopes the actual \(m_{k_0}\) is the only \(\mathrm{SU}(2)\)-cyclic one. Every other homology-sphere pair has \(n=0\) by the exact computation, and the new \(k\) gives a distinct slope from \(m_{k_0}\); it therefore has an irreducible \(\mathrm{SU}(2)\) representation. Hence no other pair has trivial fundamental group, including in the zero-degeneracy row. This uses no hyperbolicity of a partial and no general closed recognition theorem.
