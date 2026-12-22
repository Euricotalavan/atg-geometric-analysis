# R162e: a finite-spine radial aperture cut for three double pages

Take a Euclidean book with a single selected spine point \(S\) and two positive-depth marks \(H_i,L_i\) in each of three different pages, \(i=1,2,3\). Suppose the six \(S\)-wires and all twelve cross-page wires among these six marks are required to agree with one hyperbolic realization in \(\mathbb H^2_{-1}\). No within-page wire, or feed from any further singleton, is required.

Write \(a_M=d_{\rm book}(S,M)>0\). For a mark \(P\) on a different page from \(H_i,L_i\), let \(\alpha_E(M,P)\in[0,\pi]\) be the literal Euclidean angle at \(S\) in the two-page unfolding of \(M,P\). Assume labels can be chosen so that, for each \(i\),
\[
 a_{H_i}\le a_{L_i},\qquad
 \alpha_E(H_i,P)\ge \alpha_E(L_i,P)
 \quad\text{for each of the four tested other-page marks } P.
\]
For each \(i\), require at least one of its four comparisons to be strict in this precise sense: either the Euclidean angles at that \(P\) differ strictly, or \(a_{H_i}<a_{L_i}\) and the two Euclidean angles at that \(P\) agree in \((0,\pi)\). Then the specified hyperbolic realization does not exist.

The argument is genuinely finite: no bound on \(S\)'s spine longitude, no common Busemann matching, no compactness, and no a priori common angular hemisphere for the hyperbolic directions are assumed. The condition is a test of this geometry, not a claim that all book placements satisfy it.

## 1. Comparison angle is monotone in either radial length

For \(a,b>0\) and Euclidean angle \(\alpha\in[0,\pi]\), let \(\Theta(a,b,\alpha)\) be the angle at the common vertex of the hyperbolic triangle with radial lengths \(a,b\) and opposite length
\[
 D_E(a,b,\alpha)=\sqrt{a^2+b^2-2ab\cos\alpha}.
\]
This is well-defined including the degenerate endpoint angles: the Euclidean side inequalities give \(|a-b|\le D_E\le a+b\), and the hyperbolic cosine law has exactly that range as its included angle moves from \(0\) to \(\pi\). It is strictly increasing in \(\alpha\) for fixed \(a,b\).

For fixed \(b\) and \(0<\alpha<\pi\), it is strictly **decreasing** in \(a\). Indeed fix \(a_1>0\), fix a point \(P\) at distance \(b\) from the hyperbolic center, and keep the hyperbolic ray of angle \(\Theta(a_1,b,\alpha)\) to the ray toward \(P\) fixed. Write \(f(s)\) for its distance to \(P\) at arclength \(s\). The point \(P\) is off the supporting geodesic, and if its distance to that geodesic is \(r>0\) and its foot has signed arclength \(s_0\), then
\[
 \cosh f(s)=\cosh r\,\cosh(s-s_0).
\]
In particular \(|f'|<1\), since
\(\sinh^2 f-\cosh^2r\,\sinh^2(s-s_0)=\sinh^2r>0\).
Differentiation gives \(f''=\coth f(1-f'^2)\), so
\[
 \frac{d^2}{ds^2}(f^2-s^2)
 =2(1-f'^2)(f\coth f-1)>0 .
\]
The comparator \(D_E(s,b,\alpha)^2-s^2=b^2-2sb\cos\alpha\) is affine. Its values at \(s=0,a_1\) equal those of \(f^2-s^2\). Thus at \(a_2>a_1\) the fixed-angle hyperbolic ray gives strictly larger length than the Euclidean chord, by strict convexity and extension of the secant. Its angle must decrease to match at \(a_2\), since the hyperbolic cosine law is strictly increasing in the included angle. Symmetry gives the same result in \(b\). At \(\alpha=0,\pi\) the corresponding \(\Theta\) is constant in the lengths, so weak monotonicity is valid on the whole closed angular range.

## 2. Three pair orderings contradict the tangent circle

Let \(u_M\) be the actual unit tangent direction at the hyperbolic image of \(S\) toward \(M\). Exact equality of each three-wire triangle identifies the actual angle between \(u_M\) and \(u_P\) with \(\Theta(a_M,a_P,\alpha_E(M,P))\), irrespective of whether the Euclidean triangle is degenerate. Part 1 and the hypotheses therefore give
\[
 n_i\cdot u_P\le0,\qquad n_i=u_{H_i}-u_{L_i},\qquad
 P\in\{H_j,L_j:j\ne i\}.
\]
At least one strict comparison for each \(i\) makes \(n_i\ne0\); hence
\[
 n_i\cdot u_{L_i}=u_{H_i}\cdot u_{L_i}-1<0,\qquad
 n_i\cdot u_{H_i}=1-u_{H_i}\cdot u_{L_i}>0 .
\]
In the **two-dimensional** hyperbolic tangent plane, let \(w=\sum_{j=1}^3u_{L_j}\). For every \(i\), \(n_i\cdot w<0\), because the term from \(L_i\) is strict and the other two are nonpositive. Thus \(w\ne0\), and the three nonzero normals are contained in one open halfplane through the origin. Of their three angular locations in that interval of length \(\pi\), pick a middle one. Its vector is a nonnegative linear combination of the other two vectors: the outside rays span the convex sector of angle \(<\pi\) containing it. If outside rays coincide, all normals are positive multiples of that ray and the same conclusion still holds. Dot this combination with the middle pair's own \(u_{H_i}\). Both other normals give nonpositive values, contradicting the strict positive value for \(n_i\). The argument does not assume that any labeled tangent directions themselves are restricted to one halfplane.

## 3. A simple physical sufficient test

Orient the spine and record each mark's positive-page polar angle \(\phi_M\in(0,\pi)\) from the same chosen oriented spine ray. In a two-page unfolding the two angles have opposite signs, so
\[
 \alpha_E(M,P)=\arccos\cos(\phi_M+\phi_P).
\]
If all six marks lie in one longitudinal halfspace toward that orientation from \(S\), then \(\phi_M\le\pi/2\) and the angles are just the sums, including the endpoint \(\pi\). In that case it is enough on each page to have
\(a_{H_i}\le a_{L_i}\), \(\phi_{H_i}\ge\phi_{L_i}\) with one strict and with at least one external sum in \((0,\pi)\) if only the radial comparison is strict. For example \(S=0\) and marks \((x_H,h_H)=(-i,i/5),\ (x_L,h_L)=(-3i,3i/10)\), \(i=1,2,3\), using the leftward spine ray, are strictly cut by both the radial and angular inequalities. Their longitudes and heights are coordinate-incomparable in the usual rightward \((x,h)\) order. The core test at arbitrary \(S\) is the actual angle criterion above; do not apply the simple polar ordering when the folded sums are on different sides of \(\pi\).

For the one-spine seven-exterior slate \(2+2+2+1\), this excludes every placement passing the radial aperture condition if its omissions are within doubled pages, since none of the eighteen wires in the proof is then omitted. It also applies to any other omission slate preserving those eighteen wires. It does not settle any slate omitting a wire used by the proof, or configurations that have no such orientation of the three pairs.


The geometric bounds and stated finite scope were independently checked.
