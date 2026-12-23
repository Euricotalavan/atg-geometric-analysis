# Three actual common-kernel lengths recover one marked hyperbolic surface length

Fix the actual genus-\(g\ge2\) Heegaard level \(\Sigma\), its two original marked banks and their actual common kernel \(K\triangleleft G=\pi_1\Sigma\). Equip that same marked level with a smooth hyperbolic metric of curvature \(-1\). Given any nontrivial \(u\in G\), and any \(h\in K\) that does not commute with \(u\), just the three actual common-kernel lengths of
\[
                       [u,h],\quad [u^2,h],\quad [u^3,h]
\]
recover the length of the actual free class of \(u\). Put \(M_j=2\cosh(\ell([u^j,h])/2)\) and \(D=(M_3-M_1)/(M_2-M_1)\). Then
\[
             Y=\frac{D+\sqrt{D^2+4}}2,\qquad
             \ell(u)=2\operatorname{arcosh}\!\left(\frac{\sqrt{1+Y}}2\right).
\]
Two fixed actual elements of \(K\), selected independently of the marked metric, suffice as choices for \(h\) for **every** \(u\ne1\). This gives finite exact recovery of any supplied finite part of the ordinary marked length spectrum in curvature \(-1\). Unlike [asymptotic marked NPC recovery](poincare-r03-the-actual-marked-common-kernel-length-spectrum-determines-all-marked-surface-lengths.md), it does not use arbitrarily large powers. The formula does not assert a finite recovery theorem for all NPC metrics, nor a shortness statement for the three genuine classes.

## 1. Actual common-kernel choices and signs of the lifted traces

The actual \(K\) is nontrivial. For example take a genuinely nontrivial \(A\)-meridian element \(a\) and two noncommuting \(B\)-meridian elements (choose disjoint nonseparating rims of distinct independent original level homology classes). At least one of those \(B\)-elements \(b\) cannot commute with \(a\), since the centralizer of \(a\) is cyclic. The true commutator then survives on \(\Sigma\) and dies in both banks. The centralizer assertion follows on the real hyperbolic universal cover: every nonidentity group element translates on its unique axis, and its centralizer preserves that axis. The full group stabilizer of such an axis is infinite cyclic, acting by a discrete group of real translations. An orientation-preserving hyperbolic plane isometry reversing the orientation on an invariant axis has order two, excluded in the actual torsion-free closed surface group. In particular the centralizer of \(u^j\) equals that of \(u\) for \(j\ne0\).

Take a fixed \(h_1\ne1\) in \(K\). Conjugating it by any actual element outside its axis stabilizer gives \(h_2\in K\) with a distinct axis, so \(h_1,h_2\) do not commute. This is an algebraic choice: it may be made using any one reference marked metric and then remains fixed. Since no cyclic centralizer contains both of them, for every nontrivial \(u\) at least one \(h_i\) does not commute with \(u\). For that choice all three displayed commutators are nontrivial and lie in \(K\) by normality.

In the real marked Fuchsian representation choose eigenbasis and sign so an \(\operatorname{SL}_2(\mathbb R)\) lift \(U\) of \(u\) is \(\operatorname{diag}(\lambda,\lambda^{-1})\), with \(\lambda=\exp(\ell(u)/2)>1\). Take either lift \(H=\left(\begin{smallmatrix}a&b\\ c&d\end{smallmatrix}\right)\) of \(h\) in that same eigenbasis. No global choice of lift of the whole representation is needed: the commutator of any two lifts has the same sign. Multiplication using \(ad-bc=1\) gives
\[
              \operatorname{tr}(U^jHU^{-j}H^{-1})
                   =2-bc(\lambda^j-\lambda^{-j})^2 .
\]
The three absolute traces are \(M_j\) by the elementary eigenvalue formula for actual hyperbolic translation length. The coefficient \(bc\) cannot be zero: that would give trace \(2\) for the nontrivial commutator, whereas a torsion-free compact hyperbolic surface group has only hyperbolic nonidentity elements. If \(bc<0\), the traces are all \(>2\). If \(bc>0\), the first trace is below \(-2\), since it is less than \(2\) and represents a hyperbolic element; the others decrease strictly. Thus for a single constant \(\epsilon\in\{1,-1\}\) the exact absolute traces satisfy
\[
                     M_j=2\epsilon+|bc|(\lambda^j-\lambda^{-j})^2.
\]
Both the actual sign of the trace and the positive coefficient can be removed by taking the two indicated differences. In particular \(M_2-M_1>0\).

## 2. The actual three lengths give the formula without a limit

Put \(r=(\lambda+\lambda^{-1})^2=4\cosh^2(\ell(u)/2)>4\). Relative to the positive square \((\lambda-\lambda^{-1})^2\), the other two squares in §1 have ratios \(r\) and \((r-1)^2\) by factoring the second and third difference of powers. Hence with \(Y=r-1>3\),
\[
                  D=\frac{(r-1)^2-1}{r-1}=Y-\frac1Y.
\]
The positive quadratic root gives the claimed \(Y\), and its relation to \(r\) recovers the chosen marked length. Thus identical lengths on the union of these finite genuine kernel triples force equality on any originally chosen finite roster of marked ordinary classes. The mark is never reselected, and the proof does not require the original closed manifold to be a homology sphere.
