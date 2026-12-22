# Fermi epigraph chains give compatible prices on Hadamard surfaces

**New proof, staged for independent review.** Assume one fixed field and one admissible full pure Euclidean planar price in the sense of the R145b relative adjacent extension. Every smooth complete simply connected Riemannian surface with Gaussian curvature \(K\le0\) then admits a compatible spectral price system inducing exactly its metric. Unlike the earlier polar chain this uses strictly disjoint consecutive seams and a single global coordinate line. It does not identify the limiting price, prescribe arbitrary old tensor evaluations, or apply to higher-dimensional Fermi hypersurfaces.

## 1. Global Fermi coordinates and the necessary coordinate behavior

Fix a complete unit-speed geodesic \(\gamma(t)\) of the surface \(S\). Along it choose a parallel unit normal \(N(t)\). The signed Fermi map is
\[
 \Phi(x,t)=\exp_{\gamma(t)}(xN(t)),\qquad (x,t)\in\mathbb R^2 .
\]
By Cartan–Hadamard the surface is a complete CAT(0) metric space. Every point has a unique nearest projection onto the closed convex complete line \(\gamma\). The joining geodesic is perpendicular by first variation. Conversely the perpendicular geodesic at any \(\gamma(t)\) projects back to \(\gamma(t)\): the convex squared-distance function along \(\gamma\) has derivative zero there. In dimension two the only normal directions are \(\pm N(t)\), and there is a unique geodesic from the foot. This proves surjectivity and injectivity of \(\Phi\), including \(x=0\).

The variation in \(t\) gives an everywhere perpendicular Jacobi field to the normal geodesics. Its tangential Jacobi component has zero initial value and derivative (the normal is parallel along \(\gamma\)), so it vanishes. In the perpendicular parallel frame its scalar coefficient \(G(x,t)\) satisfies
\[
 G_{xx}=-K(\Phi(x,t))G,\qquad G(0,t)=1,\quad G_x(0,t)=0.
\]
For each \(t\), on each of the two half-lines in signed \(x\), positivity and the differential equation give \(G\ge1\) and \(G_{xx}\ge0\): a hypothetical first zero would contradict convex growth away from the initial value with zero initial derivative. Thus \(\Phi\) is a local diffeomorphism everywhere, hence a global diffeomorphism with
\[
 ds^2=dx^2+G(x,t)^2dt^2,\qquad G\ge1,\qquad x\longmapsto G(x,t)\text{ convex.} \tag{1}
\]
The strip \(|x|\le R\) is exactly the metric \(R\)-neighborhood of \(\gamma\), since \(|x|\) is the normal distance to the foot. It is geodesically convex by CAT(0) convexity of distance to a convex set. A geodesic between two distinct \(t\)-fibers has strictly monotone \(t\): if its continuous \(t\)-coordinate repeated a value, the geodesic subsegment between those two points would lie in the complete geodesic normal fiber by uniqueness, and uniqueness for the smooth geodesic initial-value problem would make the whole geodesic equal to that fiber. This contradicts distinct endpoint fibers. Consequently a target geodesic whose endpoints are in a compact Fermi rectangle \([-R,R]\times[t_0,t_m]\) stays in that rectangle. Same-fiber target distances are exactly the \(x\)-arclength differences.

## 2. Actual separated compact epigraph seams

On a mesh \(t_0<t_1<\cdots<t_m\) choose \(m+1\) actual registered Euclidean planar banks \(P_0,\ldots,P_m\), all with the same admitted full pure price in one fixed field and common physical units. Put \(X_j(u)=(u,0)\) in page \(P_j\) to represent \(\Phi(u,t_j)\). In the common planar registration of \(P_{i-1},P_i\), write their seam as
\[
 K_i=\left\{(u,y): |u|\le R,\quad
      h_i G(u,\tau_i)\le (-1)^iy\le H\right\},
 \quad
 \tau_i=\frac{t_{i-1}+t_i}{2},\quad h_i=\frac{t_i-t_{i-1}}2 . \tag{2}
\]
Here \(R>0\); choose \(H> \max_{i,\,|u|\le R}h_i G(u,\tau_i)\). Equation (1) makes every \(K_i\) the compact cut of a genuine convex epigraph (or its reflection) of positive diameter. Consecutive seams are strictly disjoint in their actual common intermediate plane: they have opposite \(y\) signs, as \(h_iG\ge h_i>0\). The registered prices are unchanged; the alternating signs specify actual shapes rather than invoke reflection invariance of full prices. The R145b **separated-chain** theorem now gives one compatible price with the complete actual intrinsic chain metric and identical pure-plane restrictions. In particular for any subchain \(j<k\), its true between-rail distance is the minimum of the sum of successive pure legs over the intervening compact seams. Excursions into other banks cannot shorten the same already certified intrinsic subchain wire. Same-rail distances are the exact \(|u-v|\).

For fixed longitudinal seam abscissae \(u_i\), the leg height differences are sums of consecutive absolute heights, with height zero at either rail endpoint. All norm sums are therefore nondecreasing in the absolute heights, so the true product minimum can be taken on the lower epigraph graphs of all used seams. The target Fermi times of a subchain consist of the two rail endpoint times and the intervening seam midpoint times. In any single cell of angular/time width \(\alpha\), the two half-gap weights \(h,h'\ge0\) sum to \(\alpha\), with zero weight at a rail endpoint. No geodesic local-branch assumption or positivity-of-minimizer argument is needed: actual all-row pricing is supplied by full disjointness.

## 3. Uniform cell comparison and a joint mesh limit

Let \(M=\sup G\) on a fixed compact Fermi rectangle and use a Lipschitz bound for \(G\) there. Consider a cell from true Fermi coordinates \((u,t)\) to \((v,t+\alpha)\). Write \(\Delta=v-u\) and
\(J_c=\sqrt{\Delta^2+\alpha^2 G(u,t)^2}\).
The chosen pure Euclidean leg at the lower epigraph heights is
\[
 D_{\rm E}=
 \left[\Delta^2+
   \{hG(u,t)+h'G(v,t+\alpha)\}^2\right]^{1/2}.
\]
The Lipschitz norm inequality yields \(|D_{\rm E}-J_c|\le C\,\alpha(|\Delta|+\alpha)\). Indeed its second coordinate differs from \(\alpha G(u,t)\) by at most \(h'|G(v,t+\alpha)-G(u,t)|\).

The genuine target Fermi cell distance \(D_S\) has the same bound relative to \(J_c\). For its upper bound take the linear path in the two Fermi coordinates within the rectangle: replacing the angular/longitudinal coefficient by \(G(u,t)\) changes length by at most \(C\,\alpha(|\Delta|+\alpha)\), leaving exactly \(J_c\). For the lower bound the actual target geodesic stays in the rectangle and has strictly monotone \(t\). Its length is at most \(|\Delta|+M\alpha\) by a same-fiber segment followed by a constant-\(x\) time segment. Therefore the \(x\)-coordinate differs from \(u\) everywhere along it by at most \(|\Delta|+M\alpha\). The replacement of \(G(x,t')\) by the same constant \(G(u,t)\) changes its integrand length by at most \(C(|\Delta|+\alpha)|dt'|\), by the norm Lipschitz inequality. The integral is \(O(\alpha(|\Delta|+\alpha))\) since total \(t'\)-variation is exactly \(\alpha\). Finally Minkowski's integral triangle inequality applied to the two coordinate velocities after replacement makes the constant-coefficient path length at least \(J_c\). Consequently
\[
 |D_{\rm E}-D_S|\le C'\,\alpha(|\Delta|+\alpha). \tag{3}
\]
All constants depend only on the true compact Fermi rectangle, not on mesh cardinality or input pair.

Let \(\mu=\max_i(t_i-t_{i-1})\) and \(T=t_m-t_0\). The product minimizer of a subchain has total \(x\)-variation no greater than its own length. Its length is \(\le2R+MT\) by the comparison making every intermediate abscissa equal to the first rail abscissa, followed by the final jump to the other rail. Each pure Euclidean length is at most its absolute horizontal increment plus its height increment, and the latter increments sum to no more than \(MT\). Therefore summing (3) at this actual optical minimizer and applying the target triangle inequality gives a lower priced bound \(d_S-C''\mu\), since
\(\sum\alpha|\Delta|\le\mu(2R+MT)\) and \(\sum\alpha^2\le\mu T\).
For the matching upper bound sample the genuine target geodesic at the intervening midpoint times in its strictly monotone coordinate. The radii/abscissae stay in the valid strip, and its aggregate \(x\)-variation is at most \(2R+MT\). Its genuine subsegment distances add to precisely \(d_S\). Use the sampled abscissae as the pure epigraph path and sum (3), giving priced distance \(\le d_S+C''\mu\). Thus the uniform joint error is \(O_{R,T,G}(\mu)\) in every compact Fermi rectangle for all named rails simultaneously.

For any finite target menu choose one such rectangle containing it, choose meshes containing every target \(t\)-coordinate exactly and refine their greatest gaps. The witness for every step is one actual compatible price on a **finite** separated bank chain over the same field and physical units. All finite menu wires converge jointly. The R143b fixed-field simultaneous finite-approximation completion gives one compatible spectral price system on the complete given surface. For \(\mathbb H^2\) one has \(G(x,t)=\cosh x\), and the result includes the entire already-complete hyperbolic plane and its signed perpendicular cross by restriction, without segment-copy or an auxiliary choice of polar origin. No result about higher dimensions follows from (2): each here is a single abscissa and scalar Jacobi coefficient, with a genuine pure two-dimensional price input.
