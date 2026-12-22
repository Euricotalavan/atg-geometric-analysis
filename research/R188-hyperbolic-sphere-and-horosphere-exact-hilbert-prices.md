# Entire hyperbolic spheres and horospheres have compatible Hilbert prices

In curvature −1 real hyperbolic space in any finite dimension, every individual geodesic sphere and every individual horosphere, equipped with their **ambient hyperbolic distances** (not their intrinsic hypersurface length distances), embed isometrically in a real Hilbert space. Consequently each entire mark set admits one compatible physical price over each admitted field via the genuine Euclidean source and fixed-field cofinal compactness. There is no radius restriction, but the sphere is not augmented by its center, and this is not an embedding of an open piece of hyperbolic space.

## 1. A direct Hilbert embedding for the common distance transform

Write \(F(t)=\operatorname{arsinh}(\sqrt t)^2\) for \(t\ge0\). Exact differentiation and one-dimensional integration give
\[
 F'(t)=(1+t)^{-1/2}\int_0^1(1+s^2t)^{-1/2}\,ds .
\]
Using \((1+a t)^{-1/2}=\pi^{-1/2}\int_0^\infty u^{-1/2}e^{-u-a t u}\,du\) for each factor gives a positive probability measure \(\nu\) on \(\lambda=v+s^2u>0\) such that \(F'(t)=\int e^{-\lambda t}\,d\nu(\lambda)\). Integration from zero yields
\[
 F(t)=\int \frac{1-e^{-\lambda t}}{\lambda}\,d\nu(\lambda).
\]
Equivalently \(F\) is a Bernstein function; the following construction avoids requiring this characterization as an extra input.

For \(x\in\mathbb R^m\), let \(G\) be standard Gaussian in \(\mathbb R^m\). For any constant \(C>0\), use the two-coordinate real feature
\[
 \phi_\lambda(x,G)=
   \bigl(\cos(\sqrt{2\lambda}\,C\,G\cdot x),
         \sin(\sqrt{2\lambda}\,C\,G\cdot x)\bigr).
\]
Its squared \(L^2(G;\mathbb R^2)\) distance for x,y is \(2[1-e^{-\lambda C^2\|x-y\|^2}]\) by the Gaussian characteristic function. In the direct-integral real Hilbert space with measure \(d\nu(\lambda)/\lambda\) times the Gaussian law, put
\[
 \Phi(x)=\sqrt2\,[\phi_\lambda(x,G)-\phi_\lambda(x_0,G)]
\]
for any fixed Euclidean reference \(x_0\). The integral defining its squared norm is finite by the displayed formula for \(F\), and its squared distance to \(\Phi(y)\) is \(4 F(C^2\|x-y\|^2)\). Thus
\[
 d(x,y)=2\operatorname{arsinh}(C\|x-y\|)
\]
is realized isometrically in this one real Hilbert metric, including on any Euclidean coordinate subset. No average of spectral characters is involved.

## 2. Apply to the two complete hypersurfaces

For a geodesic sphere of radius \(R>0\), use angular coordinates \(u,v\) on the unit Euclidean sphere at its center. Hyperbolic cosine law gives
\(\cosh d=1+\frac12\sinh^2R\,\|u-v\|^2\), hence \(d=2\operatorname{arsinh}(\frac12\sinh R\,\|u-v\|)\). For a horosphere with height \(z_0>0\) in the upper half-space model, the point pair is \((x,z_0),(y,z_0)\) and \(\cosh d=1+\|x-y\|^2/(2z_0^2)\). Thus \(d=2\operatorname{arsinh}(\|x-y\|/(2z_0))\). Both have exactly the form just realized. An arbitrary horosphere is carried to such a height by a hyperbolic isometry. For the horosphere coordinate formula see also Monod, [Self-representations of the Möbius group, §2.C](https://ahl.centre-mersenne.org/item/10.5802/ahl.14.pdf#page=7). The degenerate radius-zero sphere is a single point.

These are metric subspaces with the unrestricted ambient distance, not necessarily convex in their hyperbolic or Hilbert embeddings. The Euclidean/Hilbert admission applies to arbitrary marked subsets. A common actual compatible price for the entire embedded hypersurface follows by keeping the one Hilbert geometry (or using all its finite convex hulls in the established fixed-field Euclidean completeness rule).

## 3. Sharp exclusions for this Hilbert construction, not spectral impossibility

If \(d\ge2\), a positive-radius sphere **and its center** are not jointly Hilbert embeddable. Choose three equiangular \(120^\circ\) directions in a two-plane. Their common hyperbolic side length is \(2\operatorname{arsinh}(\sinh R\,\sqrt3/2)>\sqrt3 R\), since \(\operatorname{arsinh}(\sinh R\,x)\) is strictly concave in \(x\in(0,1)\) and joins \(0,R\) at the endpoints. If their three Hilbert images had radius \(R\) about the actual center, the sum of their three squared side lengths would be
\[
 3\sum_{j=1}^3\|u_j\|^2-\|u_1+u_2+u_3\|^2\le9R^2,
\]
contradicting the hyperbolic side length.

More generally for \(d\ge2\), an entire horosphere cannot be jointly Hilbert-embedded with **any** point off it. In the upper half-space let the extra point be \(P=(p,z)\) and its vertical foot \(A=(p,z_0)\), with \(z\ne z_0\). Write \(\delta=\log(z/z_0)\ne0\), so \(d(A,P)=|\delta|\). On the horosphere use \(Q_t^\pm=(p\pm t e,z_0)\) for any horizontal unit direction \(e\). The exact upper half-space distance formula gives
\[
 a_t=d(A,Q_t^\pm)=2\log t-2\log z_0+o(1),\qquad
 d(P,Q_t^\pm)=a_t-\delta+o(1).
\]
If P has Hilbert displacement \(w\) from A, \(\|w\|=|\delta|\), and \(u_t^\pm\) are the Hilbert displacements for \(Q_t^\pm\), then expanding the squared distances gives \(\langle u_t^\pm/a_t,w\rangle\to\delta\). Since both normalized vectors have norm one, each must converge in norm to \(\operatorname{sgn}(\delta)w/\|w\|\), by equality in the Cauchy–Schwarz limit. But their mutual distance divided by \(a_t\) is
\[
 \frac{2\operatorname{arsinh}(t/z_0)}
      {2\operatorname{arsinh}(t/(2z_0))}\longrightarrow1,
\]
not zero. In fact for every sufficiently large t those four sites already contradict the Hilbert inequalities; the same direction estimates depend only on their prescribed distances, not on a specific embedding. This proves a limitation of the Hilbert route, not failure of compatibility in a broader CAT(0)/spectral host.
