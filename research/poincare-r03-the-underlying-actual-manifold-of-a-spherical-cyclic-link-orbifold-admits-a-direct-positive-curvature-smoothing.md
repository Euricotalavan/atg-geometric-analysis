# The underlying actual manifold of a spherical cyclic-link orbifold admits a direct positive-curvature smoothing

**R570 — actual supplied spherical geometry, no existence claim.** Let \(\mathcal O\) be a supplied compact connected orientable **spherical** 3-orbifold with singular locus a possibly empty disjoint union of circles with cyclic local groups. Let \(Q=|\mathcal O|\) be its actual underlying topological manifold. Then \(Q\) admits a smooth structure and a smooth Riemannian metric of strictly positive sectional curvature obtained by local modifications in the true singular tubes. In particular the actual underlying \(Q\) admits a metric of constant positive curvature by Hamilton's 1982 theorem. If the actual underlying \(Q\) is simply connected, it is homeomorphic to the known \(S^3\). This statement starts with actual spherical orbifold geometry; it is not a theorem about arbitrary finite fundamental groups.

## 1. An explicit meridional radial concavity construction

Rescale the supplied spherical metric to sectional curvature \(+1\). Around each actual singular circle of order \(d\ge2\), choose a sufficiently small genuine tubular radius \(0<\varepsilon<\pi/2\), disjoint from the other actual singular tubes. The singular circle is locally a geodesic: its local stabilizer is a cyclic rotation around the corresponding fixed axis in the spherical space form. Spherical Fermi coordinates around that geodesic give on the punctured actual tube
\[
       ds^2=dr^2+\frac{\sin^2 r}{d^2}\,d\theta^2
                         +\cos^2 r\,dz^2,\qquad \theta\pmod{2\pi}.
\]
Here the actual angular coordinate is the full angle \(2\pi\) of the underlying meridian, so the local cone factor is \(1/d\); \(z\) is the actual arclength coordinate lifted along the circle. The genuine tube may have a rotational screw in its longitudinal identification. The displayed metric is invariant under those rotations and translations, as well as any simultaneous orientation changes of \(\theta,z\) arising from choices of normal frame. It is therefore enough to modify its actual radial coefficient.

We will construct a smooth function \(f\) on \([0,\varepsilon]\) with
\[
 f(r)=\sin r\text{ near }0,\qquad
 f(r)=d^{-1}\sin r\text{ near }\varepsilon,\qquad
 f'(r)>0,\quad f''(r)<0\quad(0<r\le\varepsilon).
\]
Here is one precise interpolation, including the endpoint and smoothness constraints. Put
\[
   A=1-\frac{\cos\varepsilon}{d},\qquad
   B=\frac{\sin\varepsilon-\varepsilon\cos\varepsilon}{d}.
\]
Both are positive, and \(B<A\varepsilon\), since \(\sin\varepsilon/d<\varepsilon\). It is enough to find a smooth \(k\) satisfying
\[
 k>0\text{ on }(0,\varepsilon],\quad
 k=\sin r\text{ near }0,\quad k=d^{-1}\sin r\text{ near }\varepsilon,\quad
 \int_0^\varepsilon k=A,\quad\int_0^\varepsilon r k=B .
\]
Choose a smooth positive baseline on the open interval, with the two indicated exact endpoint values on sufficiently narrow endpoint collars and arbitrarily small positive interior values. Its mass and first moment can be made arbitrarily small by choosing the collars and interior baseline small. Choose two interior points \(r_1<B/A<r_2\) and two nonnegative smooth bumps of integral one, each supported in a small interior neighborhood of its indicated point and with first moment exactly \(r_1,r_2\) (use symmetric bumps). For a sufficiently small baseline, the residual required mass is positive and its residual mean lies strictly between \(r_1\) and \(r_2\). Hence the two linear mass/moment equations have strictly positive real coefficients for these two bumps. Add the bumps with those coefficients to the baseline, leaving the exact endpoint collars unchanged. This gives \(k\).

Now set
\[
                    f(r)=r-\int_0^r (r-u)k(u)\,du.
\]
It has \(f''=-k\), \(f(0)=0\), \(f'(0)=1\). The first endpoint collar gives \(f=\sin r\) there by the elementary differential equation. The two moment equations give \(f'(\varepsilon)=\cos\varepsilon/d>0\) and \(f(\varepsilon)=\sin\varepsilon/d\); together with the prescribed \(k=d^{-1}\sin r\) on the last collar these make \(f=d^{-1}\sin r\) throughout that collar. Since \(f'\) strictly decreases to this positive terminal value, \(f'>0\) everywhere and \(f>0\) away from the origin, as required.

## 2. Actual smooth tube metric and Hamilton's pre-Poincaré recognition

Replace the metric in the actual underlying tube by
\[
                    dr^2+f(r)^2d\theta^2+\cos^2 r\,dz^2.
\]
Use ordinary smooth polar coordinates for the underlying meridian disk near its center; since \(f=\sin r\) and the longitudinal factor is \(\cos r\) there, this is the usual smooth spherical metric near the center in those coordinates. The radial replacement preserves the genuine longitudinal screw identification, and agrees identically with the old punctured-tube metric near the outer boundary. Thus it defines a smooth metric on the actual underlying filled solid torus, without any surgery or change of meridional attaching slope. Equip the underlying topological tubes with these standard polar smooth charts and retain the smooth orbifold charts on the complement. This gives a smooth structure on the actual underlying manifold; in dimension three one may also identify it with any originally supplied smooth structure by the classical uniqueness of smooth structures, but no such identification is needed for the homeomorphism conclusion.

Write \(h(r)=\cos r\). The curvature operator of this doubly warped product with two one-dimensional fibres is diagonal on the natural orthonormal two-planes, whose sectional curvatures are
\[
       -\frac{f''}{f},\qquad
       -\frac{h''}{h}=1,\qquad
       -\frac{f'h'}{fh}.
\]
For \(0<r\le\varepsilon\) each is strictly positive: \(f'>0,f''<0,f>0,h>0,h'=-\sin r<0\). At the actual core it is the smooth local spherical metric and again has positive curvature. Every other point of the manifold either lies in an identically matched collar or retains the supplied spherical metric. The disjoint genuine tubes make the modifications independent. This constructs the asserted smooth strictly positive sectional-curvature metric on \(Q\).

Apply [Hamilton, *Three-manifolds with positive Ricci curvature*, J. Differential Geometry 17 (1982), Theorem 1.1, printed p.255/physical p.1](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-17/issue-2/Three-manifolds-with-positive-Ricci-curvature/10.4310/jdg/1214436922.pdf#page=1): a compact smooth 3-manifold admitting strictly positive Ricci curvature admits a constant-positive-curvature metric. Our actual compact underlying manifold has strictly positive Ricci curvature by the construction, so the theorem applies with no use of Perelman's later theorem. A complete simply connected constant-positive-curvature 3-manifold is the round known sphere up to its radius by the elementary space-form theorem. Thus if the supplied underlying group is trivial, we have an actual homeomorphism \(Q\cong S^3\). This reasoning does not infer the existence of a spherical orbifold structure from a finite group alone.