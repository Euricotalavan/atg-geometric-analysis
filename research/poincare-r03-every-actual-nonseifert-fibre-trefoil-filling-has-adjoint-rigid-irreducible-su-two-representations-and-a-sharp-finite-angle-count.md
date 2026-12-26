# Every actual non-fibre trefoil filling has adjoint-rigid irreducible SU(2) representations and a marked finite-angle bound

**FINAL R580.** Work with the genuine right-handed trefoil \(T\) in the known sphere, with its actual positive meridian \(\mu\), preferred longitude \(\lambda\), and ordinary primitive slope \(p/q\), \(p\ne0,\ q>0,\ \gcd(p,q)=1\). Put \(d=p-6q\). If \(d\ne0\), every actual irreducible \(SU(2)\) representation of \(T(p/q)\) has vanishing adjoint first cohomology, whether or not its image is finite. The number of its irreducible finite-image \(SU(2)\) conjugacy classes is at most the explicit integer
\[
N(d,q)=
\begin{cases}
 {\bf1}_{3\mid d}+2{\bf1}_{5\mid d},&q\ {\rm even},\\
 {\bf1}_{d\equiv2\ (4)}+2{\bf1}_{d\equiv4\ (8)}
       +{\bf1}_{d\equiv3\ (6)}+2{\bf1}_{d\equiv5\ (10)},&q\ {\rm odd}.
\end{cases}
\]
In particular \(N(d,q)\le3\) on actual primitive slopes, and \(N(d,3)\le2\). In the actual finite-anchor rows \(|d|=1,2,3,4,5\) this yields respectively \(0,1,1,2,2\) as upper bounds (indeed the actual counts there). No general finite-group assumption on the filled manifold is needed.

## 1. Actual peripheral group, trace register, and finite-angle bound

Use the original marked presentation of the right-handed trefoil in Boden–Herald–Kirk–Klassen, [*Gauge Theoretic Invariants of Dehn Surgeries on Knots*, §5.4, physical p.51 / printed p.193](https://msp.org/gt/2001/5-1/gt-v5-n1-p06-p.pdf#page=51):
\[
  G=\langle x,y:x^2=y^3\rangle,\quad
  h=x^2=y^3,\quad \mu=xy^{-1},\qquad \lambda=h\mu^{-6}.
\]
Here \(h\) is central and these are the genuine peripheral markings; the actual filled relation is \(\mu^d h^q=1\). For an irreducible \(SU(2)\) representation \(h\) is central in the image, hence maps to \(1\) or \(-1\). If it maps to \(1\), then \(x^2=1\) forces \(x\) central in \(SU(2)\), so the image is abelian, a contradiction. Thus the genuine irreducible images satisfy \(h=-1\). The unit quaternion images (denoted by the same letters) have
\[
       x=u,\qquad y=\tfrac12+\tfrac{\sqrt3}{2}v,\qquad
       |u|=|v|=1,\quad u,v\in\operatorname{Im}\mathbb H,\quad u\ne\pm v.
\]
The listed \(y\)-angle is the unique noncentral angle in \([0,\pi]\) satisfying \(y^3=-1\), and \(x\) is likewise a genuine pure unit quaternion. Conjugation acts by simultaneous \(SO(3)\) rotation of these ordered axes; with nonparallel axes the dot product determines exactly one orbit. The actual meridian scalar part is
\[
                 \operatorname{Re}(\mu)=\tfrac{\sqrt3}{2}\,u\cdot v .
\]
Writing its eigenangle as \(\theta\in[0,\pi]\), the irreducible parameter interval is exactly \(\pi/6<\theta<5\pi/6\), with each angle giving at most one conjugacy orbit. The actual cap relation is \(\mu^d=(-1)^q\).

For finite nonabelian images, use the already verified [determinant-three nondense compact register](poincare-r03-the-actual-determinant-three-finite-hidden-knot-family-matches-all-nondense-compact-representations-in-every-marked-base-cap.md), whose group calculation applies to the actual trefoil itself (its determinant is three): a binary dihedral image has order at most \(12\); the other finite nonabelian images are binary tetrahedral, octahedral or icosahedral. The bound on binary dihedral size follows from the actual even meridian double-branch subgroup factoring through its \(C_3\) abelianization. In such a binary dihedral group, the cyclic axis subgroup has order at most six and elements outside have order four. The binary tetrahedral rotation image has element orders \(1,2,3\), the octahedral \(1,2,3,4\), the icosahedral \(1,2,3,5\); their actual double lifts add only orders obtained by retaining or doubling those. Thus an irreducible finite-image meridian, which is not central by the angle interval, has order among \(3,4,5,6,8,10\). The allowed angles in the actual interval are
\[
\begin{array}{c|l}
 \operatorname{ord}(\mu)&\theta\\ \hline
 3&2\pi/3\\
 4&\pi/2\\
 5&2\pi/5,\ 4\pi/5\\
 6&\pi/3\\
 8&\pi/4,\ 3\pi/4\\
 10&\pi/5,\ 3\pi/5 .
\end{array}
\]
These are all possible primitive angles for those orders, tested by the strict actual interval, not a count of unmarked abstract finite-group embeddings.

If \(q\) is even, primitivity implies \(p\) and \(d\) odd. The actual \(\mu^d=1\) then allows only odd orders three and five dividing \(d\), giving the first row of \(N\). If \(q\) is odd, \(\mu^d=-1\) requires even order \(k\) and \(d\equiv k/2\pmod k\); this equivalence holds for each primitive angle of order \(k\), since its exponent relative to a primitive \(k\)-th root is odd and invertible modulo \(k\). This gives the second row of \(N\). For even \(d\), the order-four and order-eight congruences are disjoint and there are at most two angles. For odd \(d\), only orders six and ten occur and there are at most three. At \(q=3\), \(3\nmid d\) by primitivity, so the order-six term is excluded. This proves the bound, even for negative \(p\) or negative \(d\). For \(|d|\le5\) the actual congruence and strict interval give the displayed counts; these corresponding closed spherical trefoil groups are finite by the previously verified Moser anchor rows, so every irreducible representation there indeed has finite image.

## 2. Actual infinitesimal rigidity for all irreducible non-fibre slopes

Work in right-trivialized derivatives \(X=\dot x x^{-1}\), \(Y=\dot y y^{-1}\) of an actual irreducible representation point, so the derivative of \(x^2=y^3\) reads
\[
           (1+\operatorname{Ad}x)X
       =(1+\operatorname{Ad}y+\operatorname{Ad}y^2)Y .
\]
The two operators are respectively \(2\operatorname{proj}_{u}\) and \(3\operatorname{proj}_{v}\): the actual adjoint rotations have angles \(\pi\) and \(2\pi/3\) around those axes. Since \(u,v\) are nonparallel, this equation forces each projection to vanish. Therefore the actual linearized relation space is \(u^\perp\oplus v^\perp\), of dimension four; the actual derivative of \(h=x^2=y^3\) is zero. These four directions are precisely the tangent vectors to the freely varying ordered pair of axes on its two ordinary spheres. The derivative of their dot product is nonzero at every nonparallel pair (for instance varying one axis in the tangent direction of the projected other axis changes the dot product). Its kernel has dimension three and equals the actual simultaneous-conjugation tangent, which has dimension three since the image centralizer is discrete.

The actual meridian in this irreducible parameterization is noncentral, and \(\sin\theta\ne0\). Variation of its scalar part and of its eigenangle thus have the same nonzero one-dimensional transverse direction. Let \(M=\dot\mu\mu^{-1}\). Its projection along the actual rotation axis of \(\mu\) is precisely the eigenangle derivative, up to fixed nonzero normalization and sign; in the quaternion expression \(\mu=\cos\theta+w\sin\theta\), the parallel component of \(\dot\mu\mu^{-1}\) is \(w\dot\theta\), as the variations of the unit vector \(w\) are perpendicular.

In the actual relation \(\mu^d h^q=1\), the derivative of \(h\) is zero by the preceding computation. Since \(\mu^d=(-1)^q\), the adjoint rotation of \(\mu\) satisfies \((\operatorname{Ad}\mu)^d=1\). For \(d\ne0\) the derivative of the power relation is therefore the equation \(d\operatorname{proj}_{w} M=0\): for positive \(d\) sum the \(d\) successive adjoint rotations, whose perpendicular-plane sum is zero because the rotation is nontrivial and its \(d\)-th power is identity; for negative \(d\) differentiate \((\mu^{-1})^{|d|}\), yielding the same signed projection. Consequently the true filled linearized relation space is exactly the conjugation tangent, dimension three. By the standard identification of relation derivatives with adjoint group cocycles (also explicitly given in Baldwin–Sivek, [*Stein fillings and SU(2) representations*, §4.1, equation (4.1)](https://arxiv.org/pdf/1611.05629#page=34)), quotient by infinitesimal conjugations gives \(H^1(T(p/q);\mathfrak{su}(2)_{\operatorname{Ad}\rho})=0\). This is an actual first-order calculation, not the inference that isolated character points must be nonsingular. It excludes only the true fibre slope \(d=0\); no conclusion about abelian degeneracy at root-of-unity angles is included. \(\square\)