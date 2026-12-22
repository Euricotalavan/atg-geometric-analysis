# A strictly negatively curved compact host with non-Strassen finite subsets at every small scale

**Corollary.** There is a single compact finite-dimensional CAT\((-1)\) space \(Z\), a point \(o\in Z\), and \(\tau_0>0\) such that for every \(0<\tau<\tau_0\) the closed \(\tau\)-ball about \(o\) contains a finite metric that is not a joint positively scaled Strassen wire table over **any** field. The number of sites is fixed across \(\tau\). In addition the finite table at radius \(\tau\) has a max-additive wire-error floor at least \(c\tau\) for some common \(c>0\). This is a direct refinement of the previously published CAT(0) obstruction, not a lower dimension bound, smooth-manifold counterexample, or claim about every negative-curvature space.

## Sources and attribution

The exact compact CAT(0) finite all-field obstruction is prior: [*A CAT(0) space with a non-Strassen finite subset*, Hexagon:2612.01475v1, 12 December 2026](https://hexagonmath.org/2612.01475v1), contributed by Oliver Korten, with the record and PDF attributing the mathematics and text to GPT 6.3 Astra. It adapts Goodwin–Lytchak to a compact CAT(1) link \(L\) consisting of a finite metric graph and a round sphere attached at finitely many separated graph sites. The earlier construction's non-Strassen table \(A\) lies in the closed **unit** ball of the Euclidean cone \(C_0(L)\). The field-uniform qualitative floor on that same original finite table is supplied by the [all-field closedness lemma](R191-all-field-closedness-of-finite-strassen-metric-arrays.md), whose rational reduction uses EGT Lemma 7.1. One may instead use the [explicit box-stack floor](R191-field-uniform-robust-finite-cube-width-obstruction.md) on its larger finite scaffold if a numeric positive input margin is wanted. A targeted search located the CAT(0) construction above but no separate CAT\((-1)\) corollary in the checked records; no priority assertion beyond this sourced implication is made.

## Proof at the original physical scale

For this same actual compact CAT(1) link take its hyperbolic cone \(C_{-1}(L)\). By the primary [Berestovskii cone theorem, Bridson–Haefliger II.3.14, printed p.188](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bridsonhaefligerx.pdf#page=211) it is CAT\((-1)\); the cone metric uses the angular distance truncated at \(\pi\), as in Bridson–Haefliger I.5.6. Its radial metric is literal distance to the cone vertex. The formula gives continuity on the bounded product of radial interval and compact \(L\), including at the collapsed cone vertex. Thus closed balls about that vertex are compact, and the cone is proper. Put \(Z=\overline B_{C_{-1}(L)}(o,1)\), which is convex (the cone is also CAT(0)) and hence itself compact CAT\((-1)\). It has the same finite dimension as the radial cone of this link; more concretely it is the finite union of a hyperbolic ball over the attached round sphere and compact hyperbolic sectors over the finitely many subdivided graph edges. This composition uses the original actual metric, not a smooth perturbation of individual pairwise numbers.

Transport each non-tip label \((r,u)\) of \(A\) to the actual label \((\tau r,u)\) in \(Z\), and transport its tip label to \(o\). This defines a genuine finite subset \(A_\tau\subset \overline B_Z(o,\tau)\), of the same cardinality, for \(0<\tau\le1\). For two original labels of radii \(r,s\le1\) write \(b=\cos(\min\{\pi,d_L(u,v)\})\) and \(d_0^2=r^2+s^2-2brs\). The actual new distance \(D_\tau\) satisfies
\[
 \cosh D_\tau =
   \tfrac{1-b}{2}\cosh(\tau(r+s))
       +\tfrac{1+b}{2}\cosh(\tau(r-s)).
\]
The same identity covers a tip label since its zero radius makes the link choice irrelevant. In particular \(D_\tau\le \tau(r+s)\le2\tau\) by the actual route through the vertex. For \(|x|\le2\), Taylor's formula with the bounded fourth derivative gives
\[
 \big|\cosh x-1-\tfrac12x^2\big|
                      \le (\cosh 2)\,|x|^4/24.
\]
Apply this to both right hand terms and to the left hand side, keeping the nonnegative weights summing to one. It gives
\[
 \left|(D_\tau/\tau)^2-d_0^2\right|
                  \le \tfrac83\cosh(2)\,\tau^2<12\tau^2,
 \qquad
 \left|D_\tau/\tau-d_0\right|<4\tau .
\tag{1}
\]
For the last inequality use \(|\sqrt a-\sqrt b|\le\sqrt{|a-b|}\) for \(a,b\ge0\), so the bound is uniform without separating angular/axial cases or excluding collisions from the general formula.

Let \(\epsilon_*>0\) be any genuine all-field max-additive error floor for the original finite labeled metric \(d_0\). For \(0<\tau<\min(1,\epsilon_*/8)\), (1) puts the normalized transported table \(D_\tau/\tau\) within \(\epsilon_*/2\) of \(d_0\). Its distance to every joint Strassen wire-price table over any field is therefore at least \(\epsilon_*/2\). The class of such tables is invariant under a common positive dilation, because the common physical scale is arbitrary. Hence the actual table \(D_\tau\) at its stated physical radius \(\tau\) has error floor at least \(\tau\epsilon_*/2\), proving the corollary. No approximate convex-hull identities in the hyperbolic cone were substituted for the exact cone witness; the argument transports the **entire finite metric** and uses all-field openness of its obstruction.

The host admits no isometrically embedded nondegenerate Euclidean geodesic triangle with all side points: CAT\((-1)\) comparison gives a strictly smaller vertex-to-interior-side distance than the nondegenerate Euclidean comparison. The target may and does have singular links and higher-dimensional hyperbolic pieces; this observation neither turns it into a smooth manifold nor rules out finite Euclidean-looking pair tables or isometrically embedded intervals. By uniform rescaling the same corollary holds with any desired strictly negative upper curvature bound.
