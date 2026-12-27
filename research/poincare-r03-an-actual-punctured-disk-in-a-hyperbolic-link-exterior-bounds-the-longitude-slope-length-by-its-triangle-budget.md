# An actual punctured disk in a hyperbolic link exterior bounds the longitude slope length by its triangle budget

Seat 4, R635. Supply a genuine complete finite-volume hyperbolic link exterior \(N\) in an actual oriented three-manifold, with a genuine distinguished torus cusp \(T_R\) and other torus cusps. Suppose \(R\) bounds an actual embedded disk, and an actual such disk meets the other link components transversely in \(m\ge2\) points. Let \(\lambda_R\) be its actual disk-framed preferred slope on \(T_R\). Then on any supplied genuine embedded horotorus of \(T_R\), with an ordinary cusp neighborhood disjoint from an actual system of sufficiently small horocusps on the other tori,
\[
                         \boxed{\ \ell_{T_R}(\lambda_R)\le \pi(3m-1)\ .\ }
\]
There is no incompressibility assumption on the punctured disk in the link exterior, and no requirement that a minimal puncture disk be boundary-incompressible. More generally the proof uses precisely a true mapped compact planar surface with one boundary in that distinguished slope and \(m\) other boundary circles on disjoint other cusps. The conclusion refers to genuine geometric intersection of a spanning disk with link components; it does not bound the number of crossings of those components with the boundary sphere of an arbitrary source ball containing the disk.

## 1. The real marked finite-chain triangle count

Remove an actual thin collar of the spanning disk at \(R\) and actual little transverse meridional disks at its \(m\) intersections with the other link components, using sufficiently small true tubular neighborhoods. Its remaining compact oriented surface is a genuine planar \(F\) with \(b=m+1\) boundary components; its single boundary on \(T_R\) is exactly the disk-framed slope \(\lambda_R\) (with one of its orientations) and every other boundary is an actual meridional circle on an actual other link component's torus. The disk's orientation can be taken to match the chosen orientation of \(\lambda_R\). In working in the complete hyperbolic interior of this same exterior, use the genuine cusp collars to place these boundary curves on the indicated cusp tori.

Choose one marked vertex on each actual boundary circle. Cut \(F\) along \(b-1\) actual disjoint connecting arcs from the outer boundary vertex to the selected vertices of its \(b-1\) inner boundary circles, with interiors disjoint, in their actual cyclic arrangement on a planar surface. This gives a polygon with \(b+2(b-1)=3b-2\) oriented boundary edges (one edge around each actual original boundary circle and two copies of each connecting arc). Triangulate the polygon by diagonals, yielding \(3b-4=3m-1\) triangles. Gluing back the actual paired arc edges gives a finite singular-triangle or delta-complex fundamental chain of the actual \(F\), with exactly this many oriented simplices and with one oriented boundary edge of each genuine boundary circle. Some original vertices or edges may be identified; no restriction of simplicial embeddedness of individual triangle parametrizations is needed for the singular chain. The true surface itself and its boundary marking have not been replaced by an abstract existence assertion.

Fix the given disjoint cusp neighborhoods, with \(T_R\) the marked horotorus at height-coordinate \(t=0\) in the distinguished cusp, and similarly choose height zero on the others. Push each boundary to height \(T>0\) in its own genuine end, extending the actual surface map over an annular collar there. This gives the same topological finite chain with its entire boundary at those genuine heights. Each actual boundary loop there has exactly its old primitive slope, carried by the cusp product. One may homotope the boundary parametrizations within the new horotori to flat slope representatives, extending that homotopy in the collars. Neither the topology of the true finite chain nor any of the marked slope classes changes. We denote this compact mapped chain by \(c_T\).

## 2. A bounded differential two-form measuring one cusp slope

Use the actual product hyperbolic cusp metric on the distinguished end
\[
                      dt^2+e^{-2t}g_R,\qquad t\ge0,
\]
where \(g_R\) is the genuine flat metric on its height-zero horotorus. Let \(\omega\) be the constant (parallel Euclidean) covector of norm one for \(g_R\) pointing along the chosen oriented slope \(\lambda_R\). This descends to the genuine flat torus and extends over this actual cusp by pullback. Its integral over the actual oriented flat slope segment equals \(\ell_{T_R}(\lambda_R)\). Its pointwise norm in the hyperbolic metric at height \(t\) is \(e^t\).

For every small \(\delta>0\) choose a smooth function \(\theta_\delta:\mathbb R\to[0,1]\), zero for \(t\le\delta/2\) and one for \(t\ge\delta\), and set
\[
            f_\delta(t)=\int_0^t\theta_\delta(u)e^{-u}\,du\quad (t\ge0),
                \qquad \alpha_\delta=f_\delta(t)\,\omega .
\]
Extend this one-form by zero outside the actual distinguished cusp; it is smooth because it vanishes identically near the height-zero boundary. Its limit coefficient satisfies
\[
              e^{-\delta}\le f_\delta(\infty)\le1,\qquad
              |d\alpha_\delta|
                =|f_\delta'(t)\,dt\wedge\omega|\le e^{-t}e^t=1 .
\]
The last is the pointwise comass bound on the actual complete hyperbolic metric (equivalently the norm of this simple two-form); \(d\omega=0\) since \(\omega\) is the pulled-back flat covector. In particular the integral of this two-form over any oriented hyperbolic geodesic triangle, counted with its ordinary single parametrization of its geometric triangle, has absolute value at most its area, which is at most \(\pi\). The one-form itself need not have globally bounded norm, but Stokes will be applied only to finite compact chains at every fixed \(T\).

## 3. Straightening and the actual boundary integral

Straighten each simplex of the finite singular fundamental chain \(c_T\) to its hyperbolic geodesic triangle. This is the ordinary geodesic straightening obtained by lifting a singular simplex to the actual universal hyperbolic space and joining its three genuine lifted vertices geodesically. Use the usual simple parametrization of the resulting convex geodesic triangle, with possible degenerate image; each such oriented simplex has area at most \(\pi\) by Gauss--Bonnet in its totally geodesic plane. The projected parametrization in the quotient has this same area counted with its mapping multiplicity; possible coincidences of its points in the quotient do not increase that area. Straightening is equivariant under hyperbolic deck isometries and commutes with taking faces, so internal oriented edges of the actual triangulated surface chain still cancel. The boundary chain is precisely the corresponding straightened boundary edges of the actual carried slopes. This is standard finite singular straightening; no proper ideal-triangulation pleating statement and no essential-surface theorem is needed.

For a boundary edge of \(c_T\) on one of the genuine other horocusps, take its lift in the corresponding actual horoball at height at least \(T\). Its two lifted endpoints are related by the true parabolic translation associated to that slope in the lifted cusp. The complete geodesic segment between the two points lies in this same convex deeper horoball. Its image therefore stays in the genuine other cusp and the one-form \(\alpha_\delta\) vanishes on it. In particular no straightened boundary edge from another cusp can run into the distinguished cusp because all those actual chosen horoballs have disjoint images.

For the boundary edge on the distinguished \(T_R\), the actual two lifted endpoints lie on its height-\(T\) horosphere and differ by its true \(\lambda_R\) translation vector. In upper half-space coordinates for this horoball their connecting geodesic segment stays at height at least \(T\). Its horizontal projection traces monotonically the Euclidean straight segment between the two points (this is the vertical semicircle in the plane of their straight displacement). Therefore the integral of the pulled-back flat unit covector \(\omega\) along that oriented actual geodesic edge equals exactly the length of the marked translation on the height-zero horotorus; equivalently this follows from the actual translation endpoint difference in the flat coordinate. The sign of that scalar along the oriented segment is fixed. Since \(f_\delta(t)\to f_\delta(\infty)\) uniformly for \(t\ge T\) as \(T\to\infty\), its integral of \(\alpha_\delta\) tends to
\[
                         f_\delta(\infty)\,\ell_{T_R}(\lambda_R).
\]
All other boundary integrals are zero, as just proved. This conclusion uses the actual primitive carried slope and actual cusp lattice, not the length of an arbitrarily chosen path before straightening.

Let \(\operatorname{str}c_T\) denote the resulting genuine finite compact singular chain in the hyperbolic manifold. Stokes for these finitely many smooth or piecewise smooth parametrized triangles, and cancellation on their paired edges, gives
\[
 \left|\int_{\partial\operatorname{str}c_T}\alpha_\delta\right|
   =\left|\int_{\operatorname{str}c_T}d\alpha_\delta\right|
   \le \sum_{\text{actual triangles}}\pi
   =\pi(3m-1).
\]
Taking \(T\to\infty\) in this inequality, using the exact boundary integral calculation above, gives \(f_\delta(\infty)\ell_{T_R}(\lambda_R)\le\pi(3m-1)\). Letting \(\delta\downarrow0\) proves the desired inequality, since \(f_\delta(\infty)\to1\). This is a bound for the given actual disk, not just for a surface chosen to minimize a homology norm. \(\square\)

The use of finite straightened triangles rather than ideal pleated triangles is deliberate: a compressed or boundary-compressed planar disk still obeys the same bound. There is no assumption that its punctures are algebraically coherent or that the resulting map is a \(\pi_1\)-injection.
