# R163. Quantitative mixed-slope dominance and finite-spine transport

This necessary test concerns a literal Euclidean book, three double pages with positive-depth marks, and one actual hyperbolic distance realization. The tested wires are the six feeds to a common spine mark and the twelve interpage wires between the six open-page marks, with at most one of the latter omitted. No within-page wire is used. This extends the ideal coordinate-order screen in [R161d](https://github.com/Euricotalavan/atg-geometric-analysis/blob/d91cbc1a85674b045992e2ef6a83a87f53a08048/research/R161d-coordinate-dominance-ideal-cross-feeds.md), not a general occupancy or omission obstruction.

## 1. Uniform ideal comparison

In the ideal upper-half-plane calibration \(y_i=e^{x_i}\), write \(d=x-x_P,\ s=h+h_P\) for an interpage pair. Its required horizontal separation \(T\) satisfies
\[
 T^2=2e^{x+x_P}A(d,s),\qquad
 A(d,s)=\cosh\sqrt{d^2+s^2}-\cosh d
 =\int_0^s r\,\phi(\sqrt{d^2+r^2})\,dr,\qquad
 \phi(z)=\sinh(z)/z .
\]
For bounds \(|x_i|\le B,\ 0<m\le h_i\le M\), set
\[
 D_*=2\sqrt{B^2+M^2},\quad C_*=\cosh D_*,\quad
 a_*=\coth D_*-\frac1{D_*},\quad
 \ell_*=(1-a_*)/2,\quad u_*=(1+a_*)/2.
\]
The logarithmic \(d\)-derivative of the integrand for \(r>0\) is \((d/R)(\coth R-1/R)\), \(R=\sqrt{d^2+r^2}\). Its absolute value is at most \(a_*\): \(\coth R-1/R\) increases from 0 (derivative \(1/R^2-\operatorname{csch}^2R>0\)) and lies below 1 by \(e^{2R}-1>2R\). Averaging over the positive integrand gives \(\ell_*\le\partial_x\log T\le u_*\). Since \(\phi\) is increasing, \(A\le s^2\phi(\sqrt{d^2+s^2})/2\), and therefore \(\partial_h\log T\ge1/s\).

On a double page designate \(h_H\ge h_L\); when equal, designate the more rightward site \(H\). Set \(\Delta=x_H-x_L\) and \(G=\log[(h_H+M)/(h_L+M)]\). Move height first at \(x_L\), then longitude at the high height. The height gain is at least \(\log[(h_H+h_P)/(h_L+h_P)]\ge G\). Hence, uniformly in every interpage reference \(P\),
\[
 \log\frac{T(H,P)}{T(L,P)}\ge
 \begin{cases}
  G+\ell_*\Delta & \Delta\ge0,\\
  G+u_*\Delta & \Delta<0.
 \end{cases}
\]
Thus the higher-left branch is screened by \(G>u_*|\Delta|\); the simpler test \(G\ge|\Delta|\) works even on equality because \(u_*<1\). Its rational sufficient condition is \((h_H-h_L)/(h_H+M)\ge|\Delta|\), from \(-\log(1-z)\ge z\). Example: \(h_H=2,h_L=1,M=2,x_L-x_H=.1\) gives \(.25>.1\) although neither site is coordinate-dominant. In the higher-left branch satisfying the simpler test, the margin is at least \(\ell_*G\) and at least \(\ell_*|\Delta|\). Since \(G\ge(h_H-h_L)/(2M)\), comparable and simpler-screened pairs both have a common lower margin
\[
 \kappa=\ell_*\min(1,1/(2M))\,\delta>0
\]
on any class with \(\max(|x_H-x_L|,h_H-h_L)\ge\delta\) per pair. Alternatively use any common positive lower bound \(\kappa\) from the sharper displayed log margins. No statement follows for an unscreened pair.

## 2. Orientation, including one omission

Any available strict comparison \(|v_P-v_H|>|v_P-v_L|\) places \(P\) on the \(L\)-side of the midpoint of \(v_H,v_L\). Each pair has at least one available comparison even with one cross omission, hence \(v_H\ne v_L\). Orient by the sign of \(v_H-v_L\).

If all three pairs pass, two must have the same orientation. Both comparisons against the opposing dominant cannot be retained: each would force its own dominant strictly beyond the other in the same direction. Thus all twelve cross wires are impossible. In a slate with one cross omission, the same-orientation pair of pages must contain it and it must touch at least one dominant; a low–low omission does not evade the contradiction. The third orientation must be opposite, since there is only one missing wire. If exactly one omitted endpoint is dominant, that dominant is farther in the common orientation than the other dominant, by its own surviving comparison. If both endpoints are dominant, no relative order is asserted. No claim covers more than one omitted cross wire.

## 3. Exact finite singleton-star transport

Assume the bounded coordinates include a singleton hub \(a\) in a different page, and all wires from \(S\) and \(a\) to the six principal marks, including the separate wire \(Sa\), are exact in one hyperbolic realization. Use the R161 finite-star gauge \(S=(0,e^\lambda), a_H=(0,y_a=e^{\lambda-L_a})\) with spine longitude \(\lambda>B\). Put
\[
 L_i=\sqrt{(\lambda-x_i)^2+h_i^2},\quad
 \epsilon_i=L_i-(\lambda-x_i),\quad
 \epsilon=\frac{M^2}{2(\lambda-B)},\qquad U=e^{-2(\lambda-B)} .
\]
Then \(0\le\epsilon_i\le\epsilon\), and \(y_a=e^{x_a-\epsilon_a}\). Subtracting the two exact UHP circle equations gives
\[
 \frac{y_i}{e^{x_i}}=
 \frac{1-e^{-2\lambda}y_a^2}
 {e^{\epsilon_i}+e^{-2\lambda+2x_i-\epsilon_i}
       -2e^{-2\lambda+x_i}y_a\cosh d_{\rm book}(a,i)} .
\]
The numerator is in \([1-U,1]\), the denominator in \([1-2UC_*,e^\epsilon+U]\). If \(2UC_*\le1/2\), positivity holds and
\[
 |\zeta_i|=|\log y_i-x_i|\le\eta:=\epsilon+4UC_* .
\]
Indeed the upper log ratio is at most \(4UC_*\), and the lower is at least \(-\epsilon-3U\). The hub also satisfies this bound.

For each actually matched interpage wire, write \(T_\lambda=|v_i-v_j|\) in this same finite gauge. The exact UHP cosh formula gives
\[
 \frac{T_\lambda^2}{T^2}
 =e^{\zeta_i+\zeta_j}\left(
 1-\frac{\cosh(d+\zeta_i-\zeta_j)-\cosh d}{A(d,s)}
 \right).
\]
Because \(A(d,s)\ge s^2/2\ge2m^2\), the magnitude of the fraction is at most \(r_\eta=\eta\sinh(2B+2\eta)/m^2\). If \(r_\eta\le1/2\), the finite horizontal separation is positive and \(|\log T_\lambda-\log T|\le\eta+r_\eta\). Thus any comparison of log margin at least \(\kappa\) persists when \(\kappa>2(\eta+r_\eta)\), irrespective of star sign class.

For an explicit sufficient cutoff, let \(K=\sinh(2B+2)/m^2\) and \(\eta_0=\min(1,1/(4K),\kappa/[4(1+K)])\). It suffices to take
\[
 \lambda\ge B+\max\left(\frac{M^2}{\eta_0},
                  \frac12\log\frac{8C_*}{\eta_0}\right).
\]
Then \(2UC_*\le1/2,\eta\le\eta_0,r_\eta\le1/4\), and the retained finite comparison has gap at least \(\kappa/2\). For far-left spine longitude, reflect \(x\mapsto-x\) and retest that reflected band. No finite middle-longitude or unbounded-coordinate claim is made.

## 4. Optional variant without a singleton hub

Choose one tested exterior anchor \(A\) and gauge \(S=(0,e^\lambda), A_H=(0,y_A=e^{\lambda-L_A})\). The retained graph \(K_{2,2,2}\) minus at most one edge has diameter two, so each matched H-site is within \(2D_*\) of \(A_H\). In the UHP metric, the bound \(v_i^2+y_i^2\le y_A^2e^{4D_*}\) follows from the cosh circle and \(y_i\le y_Ae^d\), where \(d\le2D_*\) is the actual hyperbolic distance to \(A_H\). The exact \(S\)-feed gives
\[
 \frac{y_i}{e^{x_i}}=
 \frac{1+e^{-2\lambda}(v_i^2+y_i^2)}
      {e^{\epsilon_i}+e^{-2\lambda+2x_i-\epsilon_i}},
\]
so \(|\zeta_i|\le\widetilde\eta:=\epsilon+Ue^{4D_*}\). Use this weaker bound in the same finite-margin test. One obtains an explicit sufficient cutoff by replacing the second logarithmic term in §3 with \((1/2)\log(2e^{4D_*}/\eta_0)\). This uses only the six spine feeds and their retained interpage wires, but the compact coordinate and positive-depth hypotheses remain indispensable to this bound.