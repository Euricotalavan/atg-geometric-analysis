# No exact four-double book with only two spine longitudes

**Theorem.** Eight distinct marks in four open Euclidean book pages, two per page, cannot realize a curvature \(-1\) hyperbolic distance table if the marks use at most two distinct literal spine longitudes. Heights are arbitrary positive numbers and there is no scale restriction. The proof works in every real hyperbolic dimension, in particular H². This is an exact two-longitude slice and does not exclude small sequences tending to a repeated-longitude shape without having literal equality.

## 1. Reduction to two vertical double fibers

Call a page vertical if its two marks have the same longitude, spanning otherwise. If two pages span the same two different longitude stations, their actual unfolded four labels lie two at each station, on opposite sides of the spine in the fold. They form a strict convex Euclidean quartet, whose table cannot be hyperbolic: use the point of intersection at the same fraction along one diagonal and strict hyperbolic chord comparison from each of the other diagonal's vertices to conclude the other diagonal would have to be strictly shorter. Thus there is at most one spanning page.

Two vertical pages at one station give four collinear unfolded points. In an exact hyperbolic realization these lie on one geodesic with a virtual spine origin, signed coordinates \(a_1,a_2>0\) on one side and \(-b_1,-b_2<0\) on the other; the two depths on each page are distinct. No mark from a third page can be at this same longitude. Indeed a proposed mark of depth \(h>0\) has distances \(a_1+h,a_2+h\) to the first two. Equality in the triangle inequality forces it onto their true geodesic at signed coordinate \(-h\). The analogous comparison with the two negative stations forces it at \(+h\), a contradiction.

If exactly one page spans, the other three vertical pages force some station to have two vertical pages and the spanning mark as a third-page mark there, impossible. If none spans, the vertical pages must split two at each station, by the same prohibition. One station alone is already impossible. It remains to rule out two vertical two-page fibers at distinct longitudes a distance \(W>0\) apart.

Let the two resulting hyperbolic geodesics of marks be \(X(t)\) and \(Y(u)\), centered at their own actual virtual spine origins, with marked signed coordinates \(t_i,u_j\). Each hyperboloid geodesic is contained in a two-dimensional Lorentz subspace. Thus the \(4\times4\) mixed matrix \((\cosh d_H(X(t_i),Y(u_j)))\) has rank at most two. The exact book entries are
\[
 K_{ij}=H_W(a_i+b_j),\qquad
 H_W(v)=\cosh\sqrt{W^2+v^2},\qquad a_i=|t_i|,\ b_j=|u_j|.
 \tag{1}
\]

## 2. The mixed vertical-fiber kernel is strictly totally positive

For every \(W>0\) the function \(H_W(v)\) is the moment generating function of a finite positive measure on \([-1,1]\) charging every open subinterval of \((-1,1)\). To see this, differentiate in \(w\) and average over the ordinary Euclidean unit sphere \(S^2\) with probability surface measure \(\sigma\):
\[
 \partial_w\cosh\sqrt{w^2+v^2}
 = w\frac{\sinh\sqrt{w^2+v^2}}{\sqrt{w^2+v^2}}
 = w\int_{S^2}e^{v\omega_1+w\omega_2}\,d\sigma(\omega).
\]
The spherical identity is rotation invariance followed by the elementary uniform \([-1,1]\) distribution of a single coordinate. Integrating from \(0\) to \(W\), the initial \(\cosh v\) contributes the two endpoint atoms of mass \(1/2\). The integral contributes the pushforward under \(\omega\mapsto\omega_1\) of the positive density \(w e^{w\omega_2}\,dw\,d\sigma\) on \(0<w<W\). Thus \(H_W(v)=\int e^{vs}\,d\mu_W(s)\) as claimed.

If \(a_1<\dots<a_n\) and \(b_1<\dots<b_n\) are any lists of distinct real depths, multilinearity of the determinant and permutation symmetrization (Andréief's identity) give
\[
 \det[H_W(a_i+b_j)]_{i,j=1}^n
 =\frac{1}{n!}\int
       \det[e^{a_i s_k}]_{i,k=1}^n
       \det[e^{b_i s_k}]_{i,k=1}^n\,d\mu_W^{\otimes n}(s).
 \tag{2}
\]
The product is nonnegative everywhere and strictly positive when the \(s_k\)'s are distinct. To check this without a special kernel theorem, a linear combination of \(n\) exponentials with distinct real exponents and not all coefficients zero has at most \(n-1\) distinct real zeros: factor off one exponential and apply Rolle inductively to the derivative. The determinant \(\det[e^{a_i s_k}]\) is therefore nonzero for distinct \(s_k\). For fixed ordered \(s_k\), its sign is constant as the increasing exponent list varies over its connected domain, so it agrees with the sign of the determinant for the \(b_i\)'s. Reordering the \(s_k\)'s changes both determinant signs together. Full interior support gives positive product measure to an open ordered product of \(n\) disjoint intervals. Thus (2) is strictly positive.

## 3. Apply to the four marks in each fiber

If at least three distinct absolute depths occur in each fiber, (2) gives a nonzero \(3\times3\) subdeterminant of (1), contradicting the rank bound. Otherwise at least one fiber has exactly two distinct absolute depths (it cannot have fewer because each vertical page's two marks are distinct). Both pages of that fiber then have exactly the same two heights, and its true geodesic includes signed coordinates \(-a,-b,+a,+b\) for \(a\ne b>0\).

For every mark \(Y_j\) of the other fiber the book distances to \(X(+a)\) and \(X(-a)\) are equal. In hyperbolic space this puts \(Y_j\) on the true perpendicular bisector through \(X(0)\); in hyperboloid notation if \(X(t)=\cosh t\,X(0)+\sinh t\,U\), equality says \(J(U,Y_j)=0\), where \(J\) denotes the Lorentz pairing. Therefore
\[
 \cosh d_H(X(t_i),Y_j)
 =-\cosh t_i\,J(X(0),Y_j)
\]
has rank **one** across the two fibers. On the other hand both fibers have at least two distinct depths, so (2) gives a strictly positive \(2\times2\) minor of (1). The contradiction proves the theorem.

The argument also gives a reusable mixed-fiber rank bound for any finite two geometric fibers whose one set of marks is already known collinear in the exact hyperbolic target: the number of distinct absolute depths in both lists cannot simultaneously exceed the mixed Lorentz rank. The final two-depth symmetric case uses true equal-distance perpendicular bisectors, not merely this rank count.

**Review status.** Independent analytic review passed on the geometric reduction, spherical moment measure and strict exponential minor argument, and duplicated absolute-depth case. Not Lean-formalized.
