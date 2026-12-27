# A genuine nonseparating surface dual to an embedded hyperbolic geodesic tube has a radius-controlled genus lower bound

Seat 4, R634. Supply a genuine closed orientable hyperbolic three-manifold \(M\), an actual embedded geodesic \(b\subset M\) with an actual embedded metric normal tube of radius \(R>0\), and a genuine connected closed orientable embedded incompressible nonseparating surface \(S\subset M\) with signed algebraic intersection \([S]\cdot[b]=1\) (or \(-1\)). Then
\[
                              \boxed{g(S)\ge \frac{\cosh R+1}{2}.}
\]
In particular if \(M=S^3_0(K)\) is the genuine lower zero surgery of a known-sphere nontrivial knot, and its actual longitude cap core is isotopic to such a geodesic, this is the same bound on the actual minimum Seifert genus \(g(K)\), by Gabai's genuine incompressibility of the capped minimal lower page. No relation between arbitrary short free homotopy classes of knotted cores and their actual embedded tube radius is assumed.

## 1. Actual least-area embedded representative and its primitive intersection

The primary Freedman--Hass--Scott, [*Least area incompressible surfaces in 3-manifolds*, Invent. Math. 71 (1983), Theorem 1.1 printed p.612 and Theorem 5.1 printed p.626](https://www.math.ucdavis.edu/~hass/Research/Papers/Minimal/FreedmanHassScott82.pdf), applies to this closed orientable \(\mathbb P^2\)-irreducible hyperbolic \(M\) and actual connected oriented incompressible closed \(S\). The first theorem gives a genuine least-area immersion homotopic to this actual surface map. The second makes it an embedding or a double cover of a one-sided surface with the original embedded surface bounding a twisted interval-bundle submanifold. The latter contradicts the actual nonseparating class of \(S\), so an actual embedded least-area representative \(S_{\rm min}\) exists, homotopic as an oriented surface to the given one. It therefore has the same genus and actual homology class, and is a smooth minimal surface. Isotopy is not needed here. The orientation character \(\phi=\operatorname{PD}[S]\in H^1(M;\mathbb Z)\) vanishes on \(\pi_1(S_{\rm min})\): a loop in the embedded two-sided surface can be pushed slightly to a disjoint parallel copy for its intersection with \([S_{\rm min}]=[S]\). Its evaluation on the actual \(b\) is \(\pm1\), so \(b\) is a primitive group element (a proper power could not have this primitive integral evaluation) and the actual two compact submanifolds \(S_{\rm min},b\) must meet.

At a genuine intersection point choose its lift \(o\) in the universal hyperbolic space, and the connected lift \(\widetilde S\) of the actual embedded surface passing through it. This is a genuine complete properly embedded smooth minimal surface: the embedded compact surface lifts under a regular ordinary covering, its preimage is closed and locally a finite family of embedded coordinate sheets; each connected component is closed and proper, with the complete pulled-back surface metric. Its stabilizer is the conjugate of the actual embedded surface subgroup determined by this lift, hence annihilated by \(\phi\). We shall use only a genuine hyperbolic ball in this lifted surface, not an assumption that the quotient injectivity radius at the short core is large.

The actual embedded radius-\(R\) tube of \(b\) lifts to pairwise disjoint open tubes about its distinct axis lifts. The one through \(o\) is stabilized by the genuine cyclic tube group \(\langle b\rangle\) with the base marking suitably conjugated: the tube is the actual embedded ordinary tubular neighborhood, and its own cyclic fundamental group injects into \(\pi_1(M)\) because \(b\) is nontrivial of infinite order. If two points of the same \(\widetilde S\) within this same open tube had the same ambient projection, the intervening deck transformation would carry that tube to itself (all actual other tube lifts are disjoint), and would carry this connected lifted surface to itself, since the surface is actually embedded. It would lie both in the conjugated cyclic tube group and the surface stabilizer, whose intersection is trivial by \(\phi(b)=\pm1\). Thus the ambient projection is injective on this portion of the actual lifted surface. For \(0<r<R\), the hyperbolic ball of radius \(r\) centered at \(o\) is contained in that same open tube, because every point of the ball has distance at most \(r\) from the axis containing \(o\). Consequently the actual area of \(\widetilde S\cap B(o,r)\) is at most the whole area of \(S_{\rm min}\) in \(M\). This argument uses no global injectivity radius of \(M\), only the true embedded tube and the actual primitive homological evaluation.

## 2. Direct minimal-surface area inequality

On \(\widetilde S\) let \(\rho\) be ambient hyperbolic distance to \(o\) and \(A(r)=\operatorname{area}(\widetilde S\cap B(o,r))\). In hyperbolic space \(\operatorname{Hess}\rho=\coth\rho\,(g-d\rho^2)\) off \(o\), and minimality of the actual surface eliminates its mean-curvature term. Thus
\[
 \Delta_{\widetilde S}\rho=\coth\rho\,(2-|\nabla_{\widetilde S}\rho|^2).
\]
Use the tangent vector field \(X=f(\rho)\nabla_{\widetilde S}\rho\), with \(f(t)=\tanh(t/2)=\sinh t/(\cosh t+1)\); it extends smoothly across \(o\) since \(f(\rho)\nabla\rho=\nabla\log(\cosh\rho+1)\). A direct calculation gives
\[
 f'=\frac1{\cosh\rho+1},\qquad f\coth\rho=\frac{\cosh\rho}{\cosh\rho+1},
\]
and hence
\[
 \operatorname{div}_{\widetilde S}X=
 2 f\coth\rho+(f'-f\coth\rho)|\nabla_{\widetilde S}\rho|^2\ge1
\]
as \(|\nabla_{\widetilde S}\rho|\le1\) and the coefficient of its square is nonpositive. For regular radii the genuine boundary divergence formula and the area coarea formula imply
\[
 A(r)\le f(r)\int_{\widetilde S\cap\partial B(o,r)}
                         |\nabla_{\widetilde S}\rho|\,ds
      \le f(r)A'(r).
\]
All integrations are over compact actual portions of the proper boundaryless surface. The conclusion holds almost everywhere, with the standard area coarea differentiation; any singular pushforward area component only makes the area monotonic inequality stronger (alternatively integrate over good regular radii via the coarea formula). It follows that \(A(r)/(\cosh r-1)\) is nondecreasing, since \((\cosh r-1)'/(\cosh r-1)=1/f(r)\). At the smooth embedded point \(o\), \(A(r)\sim\pi r^2\) as \(r\downarrow0\), hence the ratio tends to \(2\pi\). Consequently
\[
                     A(r)\ge 2\pi(\cosh r-1).
\]
On the other hand the intrinsic curvature of the actual closed immersed minimal surface is \(-1-k^2\le-1\), where its principal curvatures are \(k,-k\), by the Gauss equation. Gauss--Bonnet therefore gives
\(\operatorname{area}(S_{\rm min})\le -2\pi\chi(S_{\rm min})=4\pi(g(S)-1)\).
By the tube injection result, for every \(r<R\),
\[
             2\pi(\cosh r-1)\le A(r)\le4\pi(g(S)-1).
\]
Letting \(r\uparrow R\) proves the bound. For the actual known-sphere lower zero-cap case, the genuine capped minimal Seifert surface is connected closed orientable incompressible and its homology class meets the genuine core once, by the independent known-sphere Gabai theorem. An actual ambient isotopy of that core to the embedded geodesic retains the signed intersection. Thus the displayed bound applies with \(g(S)=g(K)\) as asserted. \(\square\)
