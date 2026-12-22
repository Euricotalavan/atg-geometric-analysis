# Noncommuting amenable Killing curves by native tubular comparison

**Theorem.** Fix a field in the admitted amenable reflective-tree scope. Suppose \(B\) is a complete finite-dimensional smooth Hadamard manifold such that all its finite weighted squared-distance powers, jointly with one fixed complete separable CAT(0) spectator \(C\) and a separate wide separable Hilbert reserve, have actual compatible prices over that field. Let a finite-dimensional Lie group \(G\) act smoothly by isometries of \(B\), and suppose \(G\), viewed as an abstract discrete group, is amenable. For a smooth curve \(\xi:\mathbb R\to\mathfrak g\) of its Lie algebra, put
\[
 K_\xi(p)=\left.\frac d{dt}\right|_{0}\exp(t\xi)p,\qquad
 F(p,v)=|K_{\xi(v)}(p)|_B .
\]
Suppose \(F(p,v)>0\) everywhere and the smooth metric
\[
                   g_Y=g_B+F(p,v)^2\,dv^2
                      \quad\text{on }Y=B\times\mathbb R
\tag{1}
\]
is complete. An explicit sufficient completeness hypothesis is that on each compact \(B\)-ball the two tails of \(v\mapsto\min_{p\text{ in the ball}}F(p,v)\) have infinite integrals. Then \(Y\) and every finite weighted power of \(Y\), with the same actual \(C\) and a separate wide reserve, have compatible prices over that fixed field. The \(G\)-action need not be free or proper; its field at each chosen phase must be nowhere zero. No arbitrary old price retention is stated. In fact stationwise it suffices that every finite collection of the actual graph reflections constructed below generate an abstract amenable subgroup; ambient group amenability is a convenient sufficient condition.

This gives a shorter route to the [commuting station-curve theorem](R191-reflective-station-curves-for-commuting-killing-fields.md) and its connection independence. The point is to project to an **actual smooth local isometric immersion in the native product**, rather than to write coordinates in the orbit quotient. This allows noncommuting instantaneous directions.

## 1. True target geometry and genuine ordered graph seams

For fixed \(v\), \(K_{\xi(v)}\) is an actual Killing vector field. Along a \(B\)-geodesic it is Jacobi, hence its positive norm is geodesically convex by the Jacobi equation and Cauchy–Schwarz in nonpositive sectional curvature. The curvature of (1) is nonpositive even when \(F\) varies in \(v\). With \(E=F^{-1}\partial_v\), horizontal fields \(U,V\) independent of \(v\) satisfy \(\nabla_U E=0\), \(\nabla_E U=(U\log F)E\), \(\nabla_E E=-\operatorname{grad}_B\log F\), and \(\nabla_UV=\nabla_U^BV\). Thus the horizontal curvature is that of \(B\), \(R(U,V)E=0\), and the mixed curvature bilinear form is \(-\operatorname{Hess}_B F/F\). The latter is nonpositive; there are no remaining vertical curvature terms since the fibre is one-dimensional. The explicit completeness test follows by restricting a bounded route to its compact base ball and integrating the resulting phase lower speed: the antiderivative of the phase minimum diverges at both ends. Closed bounded metric sets are then in compact product coordinate sets. In either case \(Y\) is Hadamard since \(B\times\mathbb R\) is simply connected. Its true geodesic phase obeys
\[
  v''+2\,d_p\log F[p']\,v'+\partial_v\log F\,(v')^2=0 .
\]
If \(v'=0\) at one instant, uniqueness gives the constant-phase copy of the native \(B\)-geodesic. Every other geodesic has strictly monotone phase. No monotone rearrangement of \(v\) that would change the coefficient is used.

Choose two smooth curves \(A_\pm:\mathbb R\to G\), starting at the identity at \(0\), with left-logarithmic derivatives \(A_\pm^{-1}A_\pm'=\pm\xi(v)\). Equivalently solve \(A_\pm'=dL_{A_\pm}(\pm\xi(v))\). They are defined globally: choose a complete left-invariant Riemannian metric on the identity component; their speeds on finite intervals are bounded by the continuous body-velocity norm, so a solution cannot escape every compact subset in finite time and the ordinary ODE extends. A left-invariant metric is complete by homogeneity: one precompact metric ball about the identity translates to balls of a common radius about every point, forcing any Cauchy curve with bounded finite left length to have a limit. Put
\[
 H_v=A_+(v)A_-(v)^{-1},\qquad
 P=(B\times_2B)/\sqrt2,\qquad
 Q(p,v)=(A_-(v)p,A_+(v)p).
\]
At fixed \(v\), this parametrizes the **whole** graph seam \(D_v=\{(x,H_vx):x\in B\}\subset P\), the fixed locus of the true involution \(\sigma_v(x,y)=(H_v^{-1}y,H_vx)\). For any finite mesh these involutions lie in the amenable group \((G\times G)\rtimes(\mathbb Z/2)\) acting on \(P\), so the [amenable reflective-tree theorem](R191-reflective-seam-trees-with-amenable-generated-groups.md) produces one genuinely priced intrinsic chain of full \(P\)-pages with \(C\) and a wide spare. Successive seams are literal \(D_v\)'s registered by identical \(P\)-coordinates. The required \(P\) powers are regrouped genuine weighted \(B\)-powers. The [true CAT(0) spectator and power induction](R191-reflective-tree-products-with-genuine-cat0-spectators.md) also prices any actual finite weighted product of such chains with the same \(C\) and spare, using a single price per entire product menu.

For a smooth target path \(Q(p(v),v)\) (with arbitrary time parameter), pull each native tangent velocity back by its own \(A_\pm\) action. The two velocities are \(\dot p-\dot v K_{\xi(v)}\) and \(\dot p+\dot v K_{\xi(v)}\); their squared half-sum equals \(\|\dot p\|^2+F(p,v)^2\dot v^2\). Thus \(Q\) is an actual Riemannian isometric immersion into \(P\). Place each named target point on its literal seam using \(Q\), take the phase mesh to include all requested phases, and write \(\delta\) for its maximum gap. Sample the true target geodesic at intervening seams, available in order by the phase result; native product geodesics are no longer than the respective smooth lifts. This gives
\[
                       d_{\rm chain}\le d_Y.
\tag{2}
\]
A constant-phase row is exact in its pure seam: its target length also equals the native \(B\)-gap by base projection.

## 2. All bounded native competitors stay near the relevant actual local branch

Fix the endpoints in one compact coordinate box. They have a common target upper distance bound \(L\). It suffices to test ordered native routes of length at most \(L+1\), since the chain distance is the infimum of the ordered gate sums through convex seams, with native geodesics between consecutive gates. Develop each factor of these geodesics in the common \(B\) model. Literally identical registrations preserve continuity in these charts. Each factor has total length at most \(\sqrt2(L+1)\); properness puts all factor traces, and their short neighborhoods used below, in compact sets independent of any number of mesh stations or any minimizing contacts.

Consider a leg from station \(s\) to the adjacent \(t\). Factor 2 translated by \(H_s^{-1}\) agrees with factor 1 at its start; at the end the first coordinate is some \(x\) in the preceding compact set and the disagreement is \(d_B(x,H_s^{-1}H_t x)\). This is \(O(\delta)\) uniformly: the smooth map \((v,x)\mapsto H_vx\) has uniformly bounded phase derivative on the compact phase range and the compact \(x\)-traces. CAT(0) synchronization of the two true native factor geodesics therefore gives
\[
             d_P\bigl((x_1,x_2),(x_1,H_sx_1)\bigr)=O(\delta)
\tag{3}
\]
at every common fraction. This answers the required confinement for **every bounded ordered route**, not only the optically natural one.

For the finite compact phase range, enlarge both the phase range and the compact set of first-factor coordinates slightly. In first-factor coordinates the target immersion is the graph \((x,v)\mapsto(x,H_vx)\). Its phase tangent is computed exactly:
\[
        \partial_v(H_vx)
          =2(dA_+(v))_{A_-(v)^{-1}x}\,
                            K_{\xi(v)}(A_-(v)^{-1}x).
\tag{4}
\]
Indeed \((A_-^{-1})'\) is the right-translated \(+\xi\), while the \(A_+\) derivative is the left-translated \(+\xi\); the two contributions coincide. Formula (4) is everywhere nonzero by positivity of \(F\), and its norm has a positive minimum on the enlarged compact family. This makes the graph a smooth embedded strip on the interior of the enlarged first-factor region for a phase interval of common sufficiently small radius about any fixed initial phase. To see uniform injectivity, fix its first-factor coordinate \(x\); use a native normal-coordinate ball about \(H_sx\) over the chosen compact range. For sufficiently close phases the Euclidean inner product of the chart phase derivative with its own initial unit tangent has a uniform positive lower bound, by smoothness and (4). Thus different phases in that short window have different second coordinates at the same \(x\). Different \(x\)'s already have different first coordinates. This also produces the local embedding topology: on compact closed substrips continuous injective maps to the Hausdorff native product are embeddings, and their interiors give the local smooth assertion. No claim of global embedding is needed, nor of separating repeated nonadjacent graph seams.

Take finitely many such phase strips whose **smaller interior phase intervals** cover the compact mesh phase range. Use a Lebesgue number for this cover so each pair \(s,t\) of adjacent phases is in one smaller interval. Along the compact subset given by that smaller phase range and the compact first-factor traces of a strip, take its local smooth normal tubular projection \(\pi\) in \(P\) to the actual embedded graph. Standard normal exponential coordinates justify a common radius there: their differential at the zero section is the tangent-normal isomorphism, and compactness gives a neighborhood of this compact substrip on which the usual tubular projection is defined, within the larger open embedded strip. The relevant substrip can include a compact neighborhood of those trace points so this projection is defined throughout each nearby native trace; no assertion about distant parts of the immersed target enters. Shrinking radii finitely gives simultaneous coverage for all selected windows and all points in (3) for small \(\delta\). At a point of the submanifold \(d\pi\) is the orthogonal tangent projection and has norm \(1\). Its smoothness (or the repeated differential in local charts on the compact neighborhoods) thus yields
\[
                    \|d\pi\|\le 1+C\delta
\tag{5}
\]
along the actual leg, uniformly by (3) comparing to the literal starting-seam point \((x_1,H_s x_1)\). Concretely, the tensor measuring \(d\pi\) is Lipschitz in operator norm under short parallel transports in these compact smooth neighborhoods; the norm of the derivative at that starting-seam point is at most one. This avoids an estimate based merely on Hausdorff distance or an assumption of generic closest gates.

The two leg endpoints belong to the same embedded branch, since both exact station values \(s,t\) lie in the chosen smaller interval and the coordinates are the literal graph labels. Thus \(\pi\) fixes both, and the inverse graph coordinates give their exact \(v=s,t\) and exact \(p=A_-^{-1}(v)x\). The projections for adjacent legs need not agree away from the gates, but do agree at them in the true target coordinates. If a far separated \(H_v\) happens to repeat, its occurrences are different nonadjacent registrations in the intrinsic tree; nearby stations are distinct by (4) and its uniform injectivity argument. This never induces a nonlocal identification or a cyclic quotient.

The true target length of the projected path on each leg equals its native immersed length. By (5) the total is at most \((1+C\delta)\) times the route length, with constants independent of leg count. Taking the ordered infimum and using (2) proves
\[
                     (1+C\delta)^{-1}d_Y\le d_{\rm chain}\le d_Y .
\]
The slope/source proof works simultaneously for the whole finite endpoint menu and at its original scale. The actual spectator is geometric throughout. Same-field directed finite-menu closure and the genuine products of approximating chains give compatible prices on \(Y\) and on each weighted power with that same spectator and spare. One price is used for a whole menu, never an average or a separate choice per pair.

## 3. Example with noncommuting directions

Take the actual native upper-half-plane \(B=\mathbb H^2\), \(g_B=(dx^2+dy^2)/y^2\), \(y>0\). The affine parabolic isometries \((x,y)\mapsto(ax+b,ay)\), \(a>0\), form a solvable Lie group and are amenable as an abstract group. Its translation and scale vector fields are \(X=\partial_x\) and \(D=x\partial_x+y\partial_y\). Choose the time-varying vector field \(K_{\xi(v)}=D+vX\). Distinct phases have nonzero vector-field bracket \([D+vX,D+wX]=(v-w)X\); this example is not just a vector curve in a commuting translation algebra. Its positive exact squared norm is \(1+(x+v)^2/y^2\), bounded below by one. The admitted hyperbolic weighted-power source therefore gives a compatible price at original scale for the entire genuine smooth metric
\[
             \frac{dx^2+dy^2}{y^2}
                     +\left(1+\frac{(x+v)^2}{y^2}\right)dv^2 .
\]
Over the **given** \(B\)-projection this is not a reparameterized stationary warp: the absence of mixed terms forces any fibre-coordinate change to be independent of the base, while the ratio of squared coefficients at \((0,1)\) and \((1,1)\) varies with \(v\). This is a registered-base distinction only, not a classification under arbitrary isometries mixing base and phase.
