# A direct finite dyadic obstruction for a hyperbolic circle and center in tree products

**Theorem.** For every \(R>0\), some finite dyadic sample of a curvature \(-1\) hyperbolic circle of radius \(R\), with its center, has a positive additive error floor in all rooted \(\ell^2\) products of arbitrary real trees and real Hilbert factors, even when the factors vary with the placements. The proof uses only a finite number of angular levels, estimates their actual midpoint and radial energies, and needs no limiting tree, factor measure, or regularity of a limiting tree-valued curve. The finite menu is chosen below from explicit circle functions (no uniform menu as \(R\downarrow0\) is asserted). This is a metric obstruction to this architecture only, not a negative compatible-price claim: the circle and center already lie in the priced H².

## 1. A one-level energy increment for arbitrary real-tree products

Let \(h=2\pi/2^n\) be a dyadic angular mesh, with labels \(x_j\) cycling once and refined labels \(m_j\) at their half-steps. In any proposed product placement, recenter at its actual center label. Write \(E_n\) for the sum of **tree** squared edge lengths divided by \(h\), summed over all cyclic edges and tree factors, and \(F_n\) for the analogous sum of squared differences of their root radii divided by \(h\). Thus \(0\le F_n\le E_n\). Use \(G_n=E_n-F_n\), and \(\Delta E=E_{n+1}-E_n\ge0\) by triangle and Cauchy. Hilbert factors are not included in \(E_n,F_n\); their angular squared-edge energy, if added, is also nondecreasing under refinement.

First replace each \(m_j\) in each tree factor by the genuine midpoint \(m_j^*\) of its parent edge. Denote the resulting fine radial energy by \(F^*_{n+1}\). If the two parent endpoints are at drops \(a\le b\) from their last common root ancestor (i.e. their radii are \(\rho+a,\rho+b\)), their distance is \(a+b\). Their parent contribution to \(G_n\) is \(4ab/h\). The midpoint radius is \(\rho+(b-a)/2\), so
\[
 \frac{2}{h}\left[\left(\frac{b-3a}{2}\right)^2+
                    \left(\frac{a+b}{2}\right)^2\right]
                 -\frac{(b-a)^2}{h}=\frac{4a^2}{h}.
\]
Thus after summing over edges and factors, Cauchy gives
\[
                  F^*_{n+1}-F_n\ge\frac{G_n^2}{4E_n}
\tag{1}
\]
when \(E_n>0\): use \(\sum b^2/h\le E_n\) and \(G_n=4\sum ab/h\). If \(E_n=0\), the statement is interpreted as trivial.

The actual CAT(0) midpoint bound in each tree gives
\[
 \frac4h\,d(m_j,m_j^*)^2
 \le \frac2h[d(x_j,m_j)^2+d(m_j,x_{j+1})^2]
            -\frac1h d(x_j,x_{j+1})^2 .
\]
Changing \(m_j^*\) to \(m_j\) changes each of its two adjacent radial increments by at most \(d(m_j,m_j^*)\). With the fine radial weight \(2/h\), the squared norm of the total difference of the two fine increment vectors is therefore at most \(\Delta E\), by summing the preceding CAT(0) inequality. The midpoint-refined radial vector has norm at most \(\sqrt{E_n}\), since midpoint subdivision preserves the full parent-edge energy for a geodesic. Expanding the square of the actual fine radial vector now gives
\[
        F_{n+1}-F_n\ \ge\
        \frac{G_n^2}{4E_n}-2\sqrt{E_n}\sqrt{E_{n+1}-E_n}.        \tag{2}
\]
These calculations hold for finite labels in arbitrary products: only countably many coordinate differences can be nonzero, and all displayed squared-sums and Cauchy comparisons apply by finite truncation.

## 2. The target imposes an energy gap on every sufficiently fine mesh

Write \(T=2\pi,\ S=\sinh R\). On a fixed mesh denote the two antipodal labels at angular index j by \(x_{j,+},x_{j,-}\); the plus and minus loops give the same cyclic grid shifted by half a period. Define the actual even deficit between the successive pairs to be the mean of the four squared mixed distances minus **one half** of the sum of the four squared distances to the actual center. In an arbitrarily accurate placement of a fixed finite grid the product midpoint of each antipodal pair is \(o(1)\) from the center, by the CAT(0) midpoint inequality and the target \(R,R,2R\) rows. In each tree the two endpoint radii differ by at most twice the center-to-midpoint distance in that factor, because the two distances to the factor midpoint agree. Consequently the two vectors of tree endpoint radii differ in \(\ell^2\) by \(o(1)\). In the translated Hilbert factor the sum of the two vectors at each antipodal pair is also \(o(1)\).

The Hilbert part of the even deficit equals minus half the inner product of the two successive antipodal vector sums, so is \(o(1)\). In a tree the two **opposite-sign** distances are at most the sums of their respective radii via the root. Denoting the tree radial vector at label \(x_{j,\alpha}\) by \(r_{j,\alpha}\), expanding these two squares and subtracting the four center terms bounds the tree deficit above by
\[
 \frac14\left[d_{\mathrm{tree}}(x_{j,+},x_{j+1,+})^2
       +d_{\mathrm{tree}}(x_{j,-},x_{j+1,-})^2
       -\|r_{j,+}-r_{j+1,-}\|^2-\|r_{j,-}-r_{j+1,+}\|^2\right].
\]
The bounded radial vectors satisfy \(r_{j,+}-r_{j,-}=o(1)\) in norm as above; thus one may replace the crossed radial differences by the same-sign differences at cost \(o(1)\) on this fixed menu. Sum over the whole cyclic grid and divide by its fixed h. Since the sign loops are cyclic shifts, the resulting upper bound is \(G_n/2+o(1)\).

The corresponding **target** even deficit \(K(h)\) is independent of the angle and, with \(P(u)=\operatorname{arcosh}(u)^2\), equals
\[
 K(h)=\frac{P(1+S^2(1-\cos h))+P(1+S^2(1+\cos h))}{2}-2R^2
     =\kappa_R h^2+O_R(h^4),\qquad
 \kappa_R=\frac{S^2}{4}\bigl(P'(1)-P'(1+2S^2)\bigr)>0.
\]
Positivity follows from \(P'(u)=2\int_0^\infty(u+\cosh s)^{-1}ds\), strictly decreasing on \([1,\infty)\). There are \(T/h\) edges, so any limit of arbitrarily accurate placements on the fixed grid satisfies
\[
                     G_n\ge 2T K(h)/h^2.                    \tag{3}
\]
No convergence of any particular coordinate tree or point is used to obtain this scalar inequality.

## 3. A finite number of levels is enough

Define the target total angular energy \(\mathcal E_n=T\,d_{\mathbb H^2}(x_0,x_h)^2/h^2\), and \(M=T S^2\). It is nondecreasing (metric refinement), is bounded by \(M\) (the actual angular arc has speed \(S\)), and tends to \(M\). In particular \(\mathcal E_{n+1}-\mathcal E_n\to0\). Fix \(g=T\kappa_R>0\) and select \(n_0\ge1\) so that for every \(n\ge n_0\),
\[
         2T K(h_n)/h_n^2\ge g,\qquad
         \mathcal E_{n+1}-\mathcal E_n\le g^4/(256 M^3).
\]
Such a choice follows from the explicit target functions above. Choose an integer \(J_0>8M^2/g^2\), and take the single finite target menu consisting of the dyadic grid at \(n_0+J_0\) and its center. It contains all preceding grids used in the argument.

Suppose this finite menu could be approximated arbitrarily accurately. Along a sequence of such approximations extract convergent scalar \(E_n,F_n\) on the finitely many levels. They are uniformly bounded, since the total energy on each fixed mesh tends to \(\mathcal E_n\). Monotonicity of the **Hilbert** energy under geometric subdivision additionally gives \(0\le E_{n+1}-E_n\le\mathcal E_{n+1}-\mathcal E_n\) in the limit. Inequality (3) gives \(G_n\ge g\) on all chosen parent levels. Passing (2) to these scalar limits is legitimate since \(E_n\ge G_n\ge g>0\). Hence
\[
          F_{n+1}-F_n\ge \frac{g^2}{4M}
             -2\sqrt M\sqrt{\mathcal E_{n+1}-\mathcal E_n}
             \ge\frac{g^2}{8M}
\]
at each of the \(J_0\) refinement steps. But \(0\le F_n\le M\) throughout, contradicting their total increase \(>M\). Thus the indicated single finite menu has a positive additive error floor. The proof deliberately leaves the numerical margin implicit; it uses only bounded finitely many energy comparisons and the exact positive hyperbolic second-order coefficient.


## 4. Optional explicit conservative margin for a specified radius

A numerical evaluation of the optimal floor is unnecessary. The following explicit positive lower certificate uses only the target circle functions; it applies to a possibly finer specified finite dyadic menu than §3. Keep \(T,M,\kappa_R\) as above and define
\[
 \begin{gathered}
 C_0=4R+1,\qquad
 C_K=\tfrac{11}{2}C_0+4(R+1)\sqrt{5C_0/4},\qquad
 M_1=M+1,\quad g_1=T\kappa_R/2,\quad \delta_*=\frac{g_1^4}{256M_1^3}.
 \end{gathered}
\]
Choose \(n_1\ge1\) so that all \(n\ge n_1\) have \(K(h_n)\ge\kappa_R h_n^2/2\) and \(\mathcal E_{n+1}-\mathcal E_n\le\delta_*/2\). As proved above, such a choice exists and is determined purely by the displayed analytic target functions; for a completely mechanical search, a Taylor remainder bound on a fixed small interval supplies both inequalities. Take \(J_1>8M_1^2/g_1^2\) integral and set \(N=n_1+J_1\). On the grid at N plus center, no product placement can have maximum additive error at most
\[
 \varepsilon_*=\min\left\{
 1,\ \frac{h_N^2}{T C_0},\ \frac{\delta_* h_N^2}{4T C_0},\
 \left(\frac{\kappa_R h_N^2}{4C_K}\right)^2
 \right\}>0.                                                  \tag{4}
\]

Here is the error ledger. For any error \(\varepsilon\le1\), original pair distances are at most \(2R\), so each squared-row error is at most \(C_0\varepsilon\). The CAT(0) squared mid-chord bound for an actual pair corresponding to target antipodes and center bounds its true product midpoint's distance to the actual center by \(b=\sqrt{5C_0\varepsilon/4}\): the exact target expression vanishes, and its two half-weights and the quarter-weight sum to \(5/4\). The two antipodal tree radius vectors then differ by at most \(2b\). They each have norm at most \(R+1\) by the true approximate center distance. In replacing one crossed radial difference square in the inequality of §2 by the corresponding same-sign one, the squared-norm change is at most \(8(R+1)b\): the two difference-vector norms are at most \(2(R+1)\) apiece and the vector change at most \(2b\). With the factor \(1/4\) and two differences this contributes \(4(R+1)b\). The Hilbert antipodal-sum product contributes at most \(2b^2\). The whole proposed even deficit differs from the target one by at most \(3C_0\varepsilon\) (the mixed-row coefficients have sum one and the center-row absolute coefficients have sum two). Hence the total loss in the §2 lower energy-gap estimate is at most
\[
 3C_0\varepsilon+4(R+1)b+2b^2\le C_K\sqrt\varepsilon
\]
per angular cell before dividing by its h. Thus at any parent mesh in (4),
\(G_n\ge 2T(K(h_n)-C_K\sqrt\varepsilon)/h_n^2\ge g_1\).

Finally the proposed **total** squared-edge energy differs from \(\mathcal E_n\) by at most \(TC_0\varepsilon/h_n^2\), since there are \(T/h_n\) edges. Conditions (4) give \(E_n\le M_1\) and \(E_{n+1}-E_n\le \mathcal E_{n+1}-\mathcal E_n+2TC_0\varepsilon/h_N^2\le\delta_*\), using monotonicity of the Hilbert component energy. Apply (2) directly, with no scalar limit: \(F_{n+1}-F_n\ge g_1^2/(8M_1)\) at every one of the \(J_1\) steps. This contradicts \(0\le F_n\le M_1\) and proves (4). All target quantities in the formula refer to the ambient hyperbolic circle, not to its intrinsic Euclidean angular distance.


**Review status.** Independent analytic review passed on the finite dyadic proof and its explicit conservative error threshold ledger (not numerically evaluated). Not Lean-formalized.
