# Native full-price cost of a transverse orbit reveal

**Setting.** Fix a field. Suppose the ordinary metric products \(B\times\mathbb R^N\) admit genuine compatible prices for all finite N. The Euclidean-factor isometry invariance argument R183 gives such prices invariant under the factor isometries leaving every base coordinate fixed. By a compatible limit one may choose one such price H on \(B\times\ell_2\). This is a choice of a genuine price, not averaging and not preserving an arbitrary given price on B. For instance the hypothesis holds for \(B=\mathbb H^2\) by the lifted Fermi-chain construction and for a complete separable metric tree B by the constant warp construction.

To see the simultaneous infinite choice, take factor-isometry-invariant prices on the finite coordinate spaces for increasing N, and pull them back along the standard inclusions on each fixed finite-coordinate placement. Take a pointwise ultralimit on the dense direct-limit product; fixed nonzero tensor values are bounded by index transport, and each finite positive-diameter support's full diagonal scale stays positive. Thus the normalized spectral identities pass to the limit. Extend to the Hilbert completion of the factor by the transport bound. Each finite-coordinate orthogonal comparison eventually holds exactly. Approximation of finitely many vectors and their orthogonal images by isometric finite-coordinate frames, plus transport continuity, gives every Hilbert orthogonal comparison. Common factor translations already preserve every genuine full product price by the convex bounded-line argument.

## 1. Positive native increment and exact cube bound

Let S be a fixed finite nonempty set of control sites in \(B\times L\), with L an affine finite-dimensional Euclidean subspace of the factor. Let \(a=(b,z)\) have transverse distance \(r=d(z,L)>0\), and put \(z_0=\operatorname{proj}_L z\). Write \(W=W(S)\) and \(\Delta=\delta(S\cup\{a\})-\delta(S)\) in physical units. Every factor rotation fixing L pointwise is price preserving. Consequently for any n orthonormal vectors in the direction complement of L the \(2^n\) points
\[
 A_n=\{(b,z_0+(r/\sqrt n)\textstyle\sum_{j=1}^n \varepsilon_j e_j):
             \varepsilon_j=\pm1\}
\]
all have the same incremental width Δ over S. They lie in one actual Euclidean fiber, whose mean width is canonical. The standard Gaussian support formula gives
\[
 \delta(A_n)=\sqrt{2\pi}\frac r{\sqrt n}
                 \mathbb E\!\sum_{j=1}^n |G_j|
              =2r\sqrt n.
\]
By monotonicity and successive decreasing marginal increments (submodularity on the common nonempty S),
\[
 2r\sqrt n=\delta(A_n)\le\delta(S\cup A_n)
                    \le W+2^n\Delta.
\]
Therefore
\[
 \Delta\ge \sup_{n\ge1}\frac{(2r\sqrt n-W)_+}{2^n}>0 .
\]
In particular, an entire exact free orbit cannot fit: it would make every such cube have width ≤W while their width is unbounded. The increase is precisely the cost per unit log dimension of adjoining a copy of an independent shared diagonal. Chessa v1 Theorem 1/Proposition 5 and its inequality (14) also give \(M_S^H(a)\ge\Delta\). This neither excludes accidental free copying in an unrelated context carrying additional information, nor proves the desired sharp \(M_S(a)=r\). It does not say that nearest projection from an arbitrary new spectral extension preserves freeness.

For the crossing question, horizontal controller tags in a fixed invariant \(T_3\times\ell_2\) price therefore cannot simply be assumed to be available with zero diagonal increment on a perpendicular old axis. A jointly priced cycle or multidirectional construction may keep two independent tags separate, pay the increment, or use a different registered price. The result is a restriction on this specified free-reveal use, not on all cyclic selectors.

## 2. Optimal orbit-size certificate is exponential, not a power rate

For W>0, consider all versions of the same one-increment argument with N points of a radius-r orbit. Any such finite set A in an actual Euclidean fiber satisfies
\[
 W(A)\le 2\sqrt\pi\, r\sqrt{\log N}.
\]
Indeed the centered Gaussian support variables each have variance \(r^2\). For \(\lambda>0\), Jensen followed by the Gaussian moment generating function bounds the expected maximum by \((\log N)/\lambda+\lambda r^2/2\); optimize and multiply by \(\sqrt{2\pi}\). There is no independence assumption for this upper estimate. Consequently the best possible certificate of the form \([W(A)-W]_+/N\) in this entire method satisfies
\[
 \sup_{N,A}\frac{[W(A)-W]_+}{N}
 \le \frac{2\pi r^2}{\mathrm e\,W}
           \exp\!\left(-\frac{W^2}{4\pi r^2}\right).
\]
For verification let \(t=\log N\), \(t_0=W^2/(4\pi r^2)\). Below \(t_0\) it is zero, and above \(t_0\) use
\[
 (\sqrt t-\sqrt {t_0})e^{-t}
 \le \frac{(t-t_0)e^{-(t-t_0)}}{2\sqrt{t_0}}e^{-t_0}
 \le \frac{e^{-t_0}}{2\mathrm e\sqrt{t_0}} .
\]
Thus this orbit-plus-single-increment certificate cannot supply a polynomial lower bound for fixed W, r↓0, even optimizing sphere sampling.

The exponent is asymptotically sharp **for this certificate**. Take N mutually orthogonal radius-r points, so their Gaussian supports are independent. For a fixed \(\zeta\in(0,1)\), take \(N=\lceil\exp((1+\zeta)^2t_0)\rceil\). The standard independent Gaussian maximum gives \(\mathbb E\max_{i\le N}G_i=(1-o(1))\sqrt{2\log N}\): for the needed lower bound use \(z=(1-\xi)\sqrt{2\log N}\), the elementary normal tail lower estimate over \([z,z+1/z]\), then \(\Pr(\max G_i<z)\to0\), and the negative-part bound \(\mathbb E(-\max G_i)_+\le1/\sqrt{2\pi}\). Let \(\xi\downarrow0\). Hence \(W(A)\ge(1+\zeta/2)W\) at all sufficiently small r, which gives a lower certificate of order \(W\exp(-(1+\zeta)^2t_0)\) with ζ fixed. Sending ζ↓0 after the log asymptotic recovers the sharp coefficient \(1/(4\pi)\) in the exponent.

This asymptotic measures the limitation of a particular method; actual Δ may be much larger. If \(M_S(a)<r\) but is positive, simultaneous extension-free witnesses near many orbit points are not themselves a Euclidean orbit. Turning that collection into a positive-width old projection would use a new price-projection principle, which is exactly what has not been established.
