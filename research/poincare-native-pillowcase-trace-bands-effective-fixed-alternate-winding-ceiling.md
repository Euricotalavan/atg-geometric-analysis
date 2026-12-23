# Marked SU(2) trace bands give an effective winding ceiling for every fixed alternate

Let \(E\) be a genuine compact orientable irreducible one-torus-boundary manifold with incompressible boundary. Suppose \(M=E(\mu)\) is simply connected, \(Y=E(\sigma)\) is the actual alternate, and \(q=\Delta(\mu,\sigma)\ge2\). The \(\mu\)-fill core \(K\) and the \(\sigma\)-fill core \(J\) are the actual registered knots in \(M,Y\). In the native primitive route these hypotheses concern its actual exterior; if instead an irreducible exterior has compressible boundary, it is a solid torus and its simply-connected filling is already the actual \(S^3\) by the two-solid-tori calculation. We do not use closed Geometrization.

Write \(R_{\mathrm{nc}}(Y)\) for the space of \(SU(2)\) representations of \(\pi_1Y\) whose images are not contained in the center \(\{I,-I\}\), and \(R_{\mathrm{irr}}(Y)\) for its irreducible locus, initially without dividing by conjugation. Then
\[
\boxed{\quad q\le b_0(R_{\mathrm{nc}}(Y)),\qquad
q-\left\lfloor\frac{|H_1(Y)|-1}{2}\right\rfloor\le b_0(R_{\mathrm{irr}}(Y)).\quad}
\]
These are effective finite bounds from the fixed actual \(Y\) even if its representation variety is positive-dimensional. More precisely, every one of the \(q\) open bands
\[
I_j=\left(2\cos\frac{(j+1)\pi}{q},\,2\cos\frac{j\pi}{q}\right),
\qquad 0\le j<q ,
\]
contains \(\operatorname{tr}\rho(J)\) for an actual noncentral representation of \(Y\). A band can be supplied by a reducible representation only if it contains an explicit abelian trace \(2\cos(2\pi r/|H_1(Y)|)\). No band separator \(2\cos(j\pi/q)\) is attained by a noncentral representation.

## 1. The actual meridian–longitude pillowcase

Since \(M\) is an integer homology sphere, \(E\) is the actual exterior of \(K\) in \(M\), \(H_1(E)=\mathbb Z[\mu]\), and there is a true homological longitude \(\ell\). Choose orientations with \(\sigma=p\mu+q\ell\), \(q>0\). Primitivity and \(q\ge2\) imply \(p\ne0\), and \(d=|p|=|H_1(Y)|\).

The original \(M\) is \(SU(2)\)-cyclic and \(I_*(M)=0\). Apply [Lidman–Pinzón-Caicedo–Zentner, Proposition 2.1(3), Theorem 1.3, Lemma 3.1, and Theorem 3.5](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/topo.12275). Their irreducible and boundary-incompressible hypothesis is exactly on the given exterior \(E\); its zero filling has nonzero admissible instanton homology. Their pillowcase theorem supplies an embedded homologically essential closed curve \(L\) of actual boundary character values in the cut-open cylinder
\[
 C=[0,\pi]_\alpha\times(\mathbb R/2\pi\mathbb Z)_\beta,
\]
where \(\alpha,\beta\) are the simultaneous meridian and longitudinal eigenangles on \((\mu,\ell)\). Its image is in the interior \(0<\alpha<\pi\): Lemma 3.1 excludes irreducible character values in neighborhoods of the two boundary lines, and all reducible representations take \(\ell\) to \(I\), so the only image in those neighborhoods is the local segment \(\beta=0\). An embedded circle cannot touch the endpoint of such a half-segment: restricting to a small subarc around the purported visit would give a continuous injective real interval map with an interior endpoint minimum/maximum. This is a statement about the actual embedded loop, not a winding claim for the reducible line itself.

The \(\sigma\)-filling equation is \(p\alpha+q\beta=0\bmod 2\pi\). Its solution in \(C\) consists of the \(q\) disjoint properly embedded spanning arcs \(\beta=(2\pi i-p\alpha)/q\), \(i=0,\ldots,q-1\). Every such arc meets \(L\) in its interior, by the nonzero pairing between the absolute essential class of \(L\) and a spanning relative arc in an annulus. Each hit is an actual \(E\)-representation killing \(\sigma\), hence an actual representation of the fixed \(Y\), by van Kampen.

## 2. Delivering the core trace, and why bands cannot connect

Choose the actual peripheral slope \(\eta=r\mu+s\ell\) with \(ps-qr=1\). Its pushed class in \(Y\) is the actual \(J\) up to inverse and conjugation. On the filling solution torus the change of coordinates by this unimodular matrix is
\[
(\alpha,\beta)=(-qt,pt)\pmod{2\pi},\qquad t=r\alpha+s\beta
\]
with \(t\) the oriented \(J\) eigenangle. It is a bijection of the solution circle and the \(t\)-circle; \(0<\alpha<\pi\) selects exactly one angle from each pair \(t,-t\), excluding the endpoints \(qt=0\bmod\pi\). Hence, on the \(q\) components of the filling solution in the open cylinder, the trace \(2\cos t\) runs bijectively through the \(q\) different bands \(I_j\). One way to see the last assertion is to take the unoriented angle \(t_0\in(0,\pi)\); for each interval \((j\pi/q,(j+1)\pi/q)\), exactly one of \(t_0,-t_0\) satisfies the open-cylinder condition, with sign constant there. Every band is therefore occupied by a genuine representation, necessarily noncentral since the trace is strictly between \(-2\) and \(2\).

Conversely \(\mu=s\,\sigma-q\,\eta\) in the actual peripheral lattice, so on \(Y\) the image of \(\mu\) is \(J^{-q}\) up to the same marking. If any representation of \(Y\) attains a separator on \(J\), \(\rho(J)^q=\pm I\). Its projection to \(SO(3)\), restricted to \(\pi_1E\), kills the actual \(\mu\), thus factors through the trivial group \(\pi_1M\). Since \(\pi_1E\) maps onto \(\pi_1Y\), the projected representation of \(Y\) is trivial, and the original image is central. This exact normal-quotient argument concerns all representations, not merely the ones on \(L\).

Different occupied bands must now come from different connected components of \(R_{\mathrm{nc}}(Y)\), by continuity of the core trace. If an actual hit is reducible, its longitude angle is \(\beta=0\), so \(p\alpha=0\bmod 2\pi\) with \(0<\alpha<\pi\). There are exactly \(\lfloor(d-1)/2\rfloor\) eligible boundary points; each lies on just one spanning arc. Hence at least \(q-\lfloor(d-1)/2\rfloor\) bands have an irreducible representative, in distinct components of \(R_{\mathrm{irr}}(Y)\). Equivalently, \(H_1(Y)=\mathbb Z/d[J]\), so abelian traces are exactly the displayed finite root-of-unity trace set. For \(d=1\) or \(2\) every band contains an irreducible character. In particular \(q\ge2\) then forces both a positive and a negative trace of the actual \(J\) in irreducible representations, and rules out an alternate whose irreducible character space is empty or connected.

## 3. Exact computation and scope

A finite presentation of the fixed \(\pi_1Y\) gives finitely many unit-quaternion variables with integer polynomial relator equations. To compute \(R_{\mathrm{nc}}\), require at least one generator off \(\{\pm I\}\); for \(R_{\mathrm{irr}}\), require some pair of generator images not to commute (simultaneous diagonality of abelian unitary images gives the converse). These are real semialgebraic sets and one can count their connected components by [Basu–Pollack–Roy's effective semialgebraic connected-component algorithm](https://arxiv.org/abs/math/0603248). Their component counts equal the counts after dividing by simultaneous conjugation: \(SU(2)\) is connected, so each conjugation orbit lies in a single component, and finitely many semialgebraic components are relatively open and closed, hence give separate connected quotient components with no merging. The cutoff therefore works in either convention for representation/character space. If the actual class of \(J\) is given as a group word, its traces and the existence of a representative in each required band are also exact semialgebraic tests, since the band endpoints are real algebraic numbers.

The result holds for every fixed actual alternate \(Y\), not only rational hyperbolic or toroidal ones. It is uniform over all actual nontrivial exteriors with this \(Y\), not across varying \(Y\). It bounds winding, not the number of embedded knots or ambient conjugacy classes at each surviving winding, and does not assert that any passage of the necessary tests realizes a simply-connected filling.

## 4. Both distinct fillings cannot be \(SU(2)\)-cyclic integer homology spheres

The entire band theorem also applies when \(M\) is only \(SU(2)\)-cyclic (every representation is trivial), still an integer homology sphere, and for \(q=1\) provided \(p\ne0\). The pillowcase inputs are stated with exactly this \(M\)-hypothesis. The only change is the separator argument: \(\rho(J)^q\) central implies \(\rho(\mu)=\pm I\) on \(E\). If it is \(I\), the restriction already descends to the \(SU(2)\)-cyclic \(M\), so is trivial. If it is \(-I\), twist the restriction on \(E\) by the actual central sign character \(H_1(E)=\mathbb Z[\mu]\to\{\pm I\}\) sending \(\mu\) to \(-I\). The twisted representation kills \(\mu\), descends to \(M\), and is trivial; hence the original representation of \(E\), and therefore of \(Y\), was central. This central twist need not descend to \(Y\); it is used only to compare with \(M\). Therefore if both fillings were distinct \(SU(2)\)-cyclic integral homology spheres, then \(p=\pm1\), \(q\ge1\), and the forced occupied noncentral bands contradict \(SU(2)\)-cyclicity of \(Y\). This directly applies to two distinct simply-connected fills without using any recognition of either as \(S^3\).

## 5. Explicit presentation-size ceiling without component computation

Suppose a presentation of the actual rational homology sphere group \(\pi_1Y\) has \(s\ge1\) generators and all relator words of length at most \(L\). Take \(D=\max\{2,L\}\). The full representation space is given by simultaneous equations in \(\mathbb R^{4s}\) of degrees at most \(D\): the unit-quaternion conditions are quadratic, quaternion inversion on these unit spheres is linear conjugation, and multiplication along a relator gives degree at most its word length. Each central representation is isolated. Indeed write near it the actual generator variables as \(\epsilon_i(\sqrt{1-\|v_i\|^2}+v_i)\) with \(v_i\) imaginary and the given central signs \(\epsilon_i\). The derivative of the relators' imaginary parts at zero is the signed exponent-sum matrix tensored with \(I_3\) (the relators have sign \(+1\) at the given representation). Since \(H_1(Y;\mathbb R)=0\), select \(s\) independent rows. The corresponding \(3s\) scalar equations have invertible derivative and isolate this representation by the inverse function theorem.

There are exactly \(2^{\dim_{\mathbb F_2}H^1(Y;\mathbb F_2)}\) central representations, all isolated components, so the noncentral component count is the full count minus that number. [Milnor, *On the Betti numbers of real varieties*, Theorem 2](https://www.math.uchicago.edu/~shmuel/QuantCourse%20/Milnor%2C%20betti%20numbers%20of%20real%20varieties.pdf#page=1) gives the explicit, usually loose ceiling
\[
 q\le D(2D-1)^{4s-1}-2^{\dim_{\mathbb F_2}H^1(Y;\mathbb F_2)} .
\]
It depends on the named presentation; it is not a bound in terms of genus alone.