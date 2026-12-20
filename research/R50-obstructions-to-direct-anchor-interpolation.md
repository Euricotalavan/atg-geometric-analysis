# R50: Why direct interpolation of the unequal-cap anchors does not work

The [R45 family](R45-identical-outer-prices-distinct-cross-hulls.md) gives distinct actual complex spectral points with identical outer pair and shared-label prices. A natural idea is to interpolate a member with its axis-swapped version, hoping to recover symmetry without losing the larger inner distance. Three exact obstructions distinguish what can and cannot be done by this idea.

## Literal interpolation of full spectral functions is not spectral

If \(f\ne g\) are the two normalized characters, choose a nonzero tensor \(T\) with \(f(T)\ne g(T)\). For \(0<\lambda<1\), strict weighted Hölder gives
\[
(f(T)+1)^{1-\lambda}(g(T)+1)^\lambda
  > f(T)^{1-\lambda}g(T)^\lambda+1.
\]
The left side is the geometric mean evaluated on \(T\oplus 1\), the right side what additivity would require. In particular, literal averaging of logarithmic prices on **all** tensors does not give a spectral point. This does not address a new spectral point agreeing with selected average prices only.

## Even averaging some padded wire prices fails CAT(0)

Fix unequal cap radii \(u>v\). Compare the anchors with caps \((u,v)\) and \((v,u)\). On the vertical axis fix a mark at radius \(b=v/2\); on the horizontal axis take marks at \(v,v+h,v+2h\), where \(h=\min(v/8,(u-v)/4)>0\). All positions are forced by distances along the original diagonals. The two distances from the vertical mark to horizontal radius \(s\in[v,v+2h]\) are
\[
d_1(s)=s-v+\sqrt{v^2+b^2},\qquad d_2(s)=\sqrt{s^2+b^2}.
\]
Each squared distance has second derivative 2, so each separately has exact midpoint equality on the three horizontal marks. Let \(\Delta=d_1-d_2\). Then \(\Delta(v)=0\) and
\[
\Delta'(s)=\frac{b^2}{\sqrt{s^2+b^2}\,(\sqrt{s^2+b^2}+s)}.
\]
Since \(v\le s\le5v/4\), this derivative lies between \((16/25)\Delta'(v)\) and \(\Delta'(v)\). Therefore \(\Delta(v+2h)\ge(41/25)\Delta(v+h)>\sqrt2\,\Delta(v+h)\). The averaged wire distances \(d_\lambda=(1-\lambda)d_1+\lambda d_2\) have squares
\[
d_\lambda^2=(1-\lambda)d_1^2+\lambda d_2^2-\lambda(1-\lambda)\Delta^2.
\]
Their midpoint squared distance consequently exceeds the average of the endpoint squared distances minus \(h^2\). This violates the CAT(0) midpoint inequality. Thus four forced probes already rule out this literal average of padded witness distances in any spectral geodesic hull. The probes are not the original nine labels, so this is not a nine-label obstruction.

## The known singleton interpolation does not connect these anchors

Over \(\mathbb C\), [Vrana and Zuiddam, Proposition 5.1](https://arxiv.org/html/2611.34664v1#S5.SS1) allows interpolation with singleton flattening-rank points, with prices prescribed on the jointly irreducible class \(\mathcal B\). This does not allow unrestricted interpolation of two genuine points. In fact two distinct members of R45 cannot arise by iterating that operation from a common base, even if their singleton weights and final scaling differ.

To see this, write their physical prices on \(\mathcal B\) as
\[
p_f(T)=a\log_2\psi(T)+\sum_i u_i\log_2R_i(T),
\quad
p_g(T)=b\log_2\psi(T)+\sum_i v_i\log_2R_i(T).
\]
This is the form yielded by repeated singleton interpolation and rescaling. Binary wires belong to \(\mathcal B\) and the rank at each of their two ends is 2. Equality of the six physical wire prices implies
\[
(a-b)\log_2\psi(W_{ij})+(u_i-v_i)+(u_j-v_j)=0
\quad(i\ne j).
\]
If \(a\ne b\), the base pair prices, and hence both output pair tables, are additive arrays \(c_i+c_j\). Every matching sum is then the same, whereas our opposing pair sum is 8 and the two adjacent matching sums are \(2H<8\). If \(a=b\), the six equations force all \(u_i=v_i\). This first gives equal physical scales by evaluation on the full binary diagonal, which also belongs to \(\mathcal B\). The normalized points then agree on \(\mathcal B\) and hence everywhere by [Vrana and Zuiddam, Lemma 3.5 and Theorem 2.4(vi)](https://arxiv.org/pdf/2611.34664). This contradicts the distinct fixed interior distances proved in R45. Moreover, following a singleton path directly from one of the anchors and preserving its six prices can only induce the identity on this matching table: if \(d'_{ij}=\kappa d_{ij}+u_i+u_j=d_{ij}\), comparing matching sums forces \(\kappa=1\) and then \(u_i=0\).

These arguments reject the specified averaging or singleton-interpolation strategies. They do not reject a new full spectral point from a genuinely different operation, nor establish or refute the nine-point spectral realization. The finite comparisons have independent analytic checks; they are not formalized in Lean.
