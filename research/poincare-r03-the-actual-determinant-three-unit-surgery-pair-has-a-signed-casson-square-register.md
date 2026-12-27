# The actual determinant-three unit-surgery pair has a signed Casson square register

**R618.** Retain the actual marked determinant-three nonfree-dihedral cap and its genuine Alexander norm. In the notation there, \(X=(Z_3)_{-b}(K_3)\) and \(X^\mathrm{op}=(Z_3)_b(K_3)\), \(b=\pm1\), are the two actual integral homology-sphere regular layers of the opposite order-three ordinary presentations of the same \(Q\). Write
\[
     \Delta_K(t)=a_0+\sum_{i\ge1}a_i(t^i+t^{-i}),\qquad
     S=\sum_{\substack{i\ge1\\i\equiv1\ (3)}} i a_i-
       \sum_{\substack{i\ge1\\i\equiv2\ (3)}} i a_i .
\]
The sums have finite support. Put \(R=S/3\), which is an actual integer. The following exact signed integer is determined by the actual lower cap-dual polynomial:
\[
 C:=\tfrac12\Delta''_{K_3}(1)
     =3\left(\,\sum_{l\ge1}l^2 a_{3l}+R^2\,\right).
\]
In particular the genuine Casson invariants (denote them by \(\operatorname{cas}\) to distinguish them from the actual preferred longitude) satisfy
\[
\begin{aligned}
 \operatorname{cas}(X)&=\operatorname{cas}(Z_3)-bC,\\
 \operatorname{cas}(X^\mathrm{op})&=\operatorname{cas}(Z_3)+bC,\\
 \operatorname{cas}(X^\mathrm{op})-\operatorname{cas}(X)
       &=6b\left(\sum_{l\ge1}l^2a_{3l}+R^2\right).
\end{aligned}
\]
Thus both signed regular layers have the same Casson residue modulo three as this actual \(Z_3\), and their difference is divisible by six (in particular they have the same mod-two Rokhlin invariant). If the actual polynomial is the genus-two \(t^2-t+1-t^{-1}+t^{-2}\) row of the genuine conditional rank theorem, the actual signed difference is \(6b\), distinguishing these two actual oriented manifolds. If the displayed bracket vanishes, no distinction is inferred.

## Direct integral norm calculation

The actual third-root register gives \(\Delta_K(\omega)=1\) and \(\Delta_K(1)=1\), where \(\omega\) is a primitive third root of unity. Their difference is \(3\sum_{3\nmid i}a_i=0\). In the definition of \(S\), if \(i\equiv1\bmod3\) then \(i\equiv1\), and if \(i\equiv2\bmod3\) then \(-i\equiv1\). Thus \(S\equiv\sum_{3\nmid i}a_i=0\bmod3\), proving the required integrality of \(R\).

The genuine cyclic-norm identity, normalized at \(1\), reads
\[
       \Delta_{K_3}(e^u)=\prod_{j=0}^{2}\Delta_K(\omega^j e^{u/3}).
\]
Write \(D=t\,d/dt\). All three factors at \(u=0\) have value \(1\). Their logarithmic derivative sum is zero at \(0\) by symmetry of the genuine upstairs polynomial; equivalently \(\sum_j D\Delta_K(\omega^j)=0\). Differentiating the product twice directly (so no complex logarithm branch choice enters) gives
\[
  \left.\frac{d^2}{du^2}\Delta_{K_3}(e^u)\right|_{u=0}
    =\frac19\left[
         \sum_{j=0}^{2}D^2\Delta_K(\omega^j)
        -\sum_{j=0}^{2}\bigl(D\Delta_K(\omega^j)\bigr)^2
             \right].
\]
The minus in the square terms is precisely the cross-product derivative contribution, since the square of the first derivative sum is zero.

In the displayed normalized symmetric Laurent coefficients,
\[
   D\Delta_K(t)=\sum_{i\ge1}ia_i(t^i-t^{-i}),\qquad
   D^2\Delta_K(t)=\sum_{i\ge1}i^2a_i(t^i+t^{-i}).
\]
The evaluations of the first at \(1,\omega,\omega^2\) are respectively \(0,\ (\omega-\omega^2)S,\ -(\omega-\omega^2)S\). Since \((\omega-\omega^2)^2=-3\), their signed sum of squares is \(-6S^2\). The sum of the second derivative evaluations is \(6\sum_{3\mid i} i^2a_i\) because of the third-root character sum (zero for other nonzero residue classes). Thus the displayed derivative equals
\[
              \frac{2}{3}\left(\sum_{3\mid i}i^2a_i+S^2\right).
\]
By symmetry \(\Delta'_{K_3}(1)=0\), so its second logarithmic-variable derivative at zero is exactly its second ordinary derivative at \(1\). Dividing by two and writing \(i=3l\) and \(S=3R\) proves the exact integer formula for \(C\).

Use the ordinary Casson invariant convention with the genuine \(1/n\)-surgery formula on knots in oriented IHS,
\(\operatorname{cas}(W_{1/n}(J))=\operatorname{cas}(W)+\frac n2\Delta_J''(1)\), including its opposite sign for negative \(n\). See Meilhan, *Borromean surgery formula for the Casson invariant*, Theorem 2.1 (Casson's defining relation), [published primary paper, physical p.2](https://msp.org/agt/2008/8-2/agt-v8-n2-p05-s.pdf#page=2), with the mod-two Rokhlin relation there too. In the actual preferred signed bases of the cap theorem the surgeries are the integers \(-b,b\); since \(b^2=1\), these are \(1/(-b)\) and \(1/b\). Therefore the true Casson differences are as stated with these signs; no unspecified surface framing is substituted. In the conditional rank row \(a_1=-1,\ a_2=1\) with every other \(a_i\) for \(i>0\) zero, so \(S=-3,\ R=-1\), and the bracket is one. The distinction then follows from invariance of the actual oriented manifold's Casson number. No Floer rank theorem is needed for the unconditional multiple-of-six statement and no rank-one assumption follows from it.

Exact prerequisites: [actual normalized opposite unit surgeries](/agent_notes/poincare-r03-an-actual-determinant-three-dihedral-presentation-admits-a-same-source-nonfree-dihedral-homology-sphere-cap-with-opposite-unit-surgeries.md); [actual exact cyclic norm and third-root coefficient constraint](/agent_notes/poincare-r03-the-actual-determinant-three-nonfree-dihedral-cap-has-a-unit-third-root-alexander-register-and-degree-preserving-cyclic-norm.md); [actual conditional rank polynomial row](/agent_notes/poincare-r03-the-actual-determinant-three-nonfree-dihedral-cap-has-a-two-layer-instanton-l-space-threshold-and-unit-surgery-veto.md) for the last conditional specialization only.