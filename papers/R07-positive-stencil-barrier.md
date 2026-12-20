# R07 · The second-order ceiling for positive direct stencils

This note generalizes the sign conflict in [R06](R06-flow-stability.md) in a precise class of flat-grid models. It is a classical finite-difference obstruction, not a new topological result. For positive stencil background see [Seibold](https://arxiv.org/abs/0802.2674). Do not identify positivity of a single explicit update with [inverse positivity of an elliptic discretization](https://www.math.purdue.edu/~zhan1966/research/paper/DMP_Laplacian.pdf).

## Local moment obstruction

At the origin of a uniform lattice with spacing \(h\), suppose a direct linear approximation to \(\Delta\) is
\[
 L_h u(0)=h^{-2}\sum_{m\in M_h}w_m(h)\bigl(u(hm)-u(0)\bigr),
 \qquad M_h\subset\mathbb Z^d\setminus\{0\}\ \text{finite},
 \quad w_m(h)\ge0.
\]
Assume its domain includes the degree-two and degree-four polynomial tests near the origin (for a local version, all sampled points lie in that neighborhood). No symmetry or fixed stencil is needed. Consistency on \(u(x)=x_j^2\) gives \(\sum_m w_m(h)m_j^2=2+o(1)\). For \(v(x)=x_j^4\), \(\Delta v(0)=0\) but
\[
 L_h v(0)=h^2\sum_m w_m(h)m_j^4
          \ \ge\ h^2\sum_m w_m(h)m_j^2
          =h^2(2+o(1)).
\]
The inequality uses the integer lattice: \(m_j^4\ge m_j^2\), even for a wide stencil. Thus the direct stencil cannot have \(o(h^2)\) error for all smooth tests. On an infinite flat lattice with distinct offsets, positivity of \(I+\tau L_h\) for any \(\tau>0\) requires \(w_m\ge0\), by testing a unit mass at each off-center node. The center coefficient must additionally be nonnegative. So reducing a positive step size cannot repair a negative off-center coefficient.

For a differentiable nonlinear explicit update on finite nodal data, order preservation in a neighborhood of a constant state implies its derivative there has nonnegative entries, by one-coordinate positive perturbations. If this derivative is a consistent direct Laplacian step of the form just analyzed (e.g. on the infinite uniform lattice tested locally or a periodic lattice without aliasing of offsets), then its spatial linearization also satisfies the ceiling. This does not claim that the nonlinear scheme itself fails every convergence-rate test, nor does it apply to compact or implicit inverses, off-lattice offsets, or a filtered scheme without the stated hypotheses.

## Comparing space accuracy at fixed time

For heat on a \(2\pi\)-periodic grid the centered Laplacian's Fourier eigenvalue at a fixed integer frequency \(k\) is \(-|k|^2+(h^2/12)\sum_j k_j^4+O(h^4)\). For \(\tau=c h^2+O(h^4)\), the effective generator is
\[
 \tau^{-1}\log(1+\tau\lambda_h(k))
 =-|k|^2+h^2\left(\tfrac1{12}\sum_j k_j^4
                   -\tfrac c2|k|^4\right)+O(h^4).
\]
Thus Euler with \(c=1/6\) cancels the leading error on modes with one nonzero coordinate, but not e.g. \(k=(1,1)\), where the remaining coefficient is \(-1/6\). Conversely a fourth-order spatial operator with Euler at \(\tau\asymp h^2\) generically shows only second-order accuracy in the combined error. Compare multiple mode directions and separate time discretization, for instance by choosing \(\tau=o(h^4)\) for an Euler reference or using exact semidiscrete Fourier evolution.

The discrete moment inequality has a corresponding [Lean proof](../lean/StencilMoments.lean) for arbitrary finite lists of integer magnitudes and nonnegative integral weights (hence for common-denominator rational weights by scaling). The limits for real weights and the nonlinear discussion are ordinary mathematical arguments, not machine-checked here.

[Lean 4.19.0 CI and axiom audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50578247271) passed: `fourth_dominates_second` has no axiom dependencies. Verified source commit: `d77fcc9e1299ce95341b266fee0599bd48deeeda`.
