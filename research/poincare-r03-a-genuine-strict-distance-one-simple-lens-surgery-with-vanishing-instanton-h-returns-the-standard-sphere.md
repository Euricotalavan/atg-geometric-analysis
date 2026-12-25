# A genuine strict distance-one simple lens surgery with vanishing instanton h returns the standard sphere

## 1. The actual sharp trace

Supply S, the actual lens filling L=S(f) of order p≥3, the genuine degree-one distance-one slope ξ, and a genuine one-boundary orientable longitude surface of genus g with p≥2g, exactly as in [the strict simple-lens comparison](poincare-r03-a-genuine-simple-lens-core-with-a-strict-distance-one-homology-sphere-fill-and-zero-correction-term-returns-the-standard-sphere.md). Put Y=S(ξ), and orient the genuine surgery so that the true core J in Y has positive integral p surgery to L. In this section the geometric simple-knot hypothesis is not needed: Rasmussen's actual genus theorem already makes Y a Heegaard Floer integral L-space from the true integral lens-to-Y surgery and genus g(J)≤g≤p/2. Consequently J is a positive L-space knot in this actual Y. We use h for the rational-coefficient **instanton** Frøyshov invariant, not the monopole or Heegaard Floer correction invariant.

Choose an actual linear negative-definite sharp plumbing X with oriented boundary L. Every oriented lens space has such a plumbing: use its actual oriented coordinate in the negative surgery chain convention, rather than copying a positive-surgery parameter into that negative convention. [Caudell, §3, physical p.14](https://arxiv.org/pdf/2308.15569#page=14) describes this Hirzebruch–Jung plumbing and its sharpness. Here H₁(X;ℤ)=0 because it is the actual chain of 2-handle attachments to a ball. Let W be the orientation reversal of the actual positive p-surgery trace from Y to L, a negative-definite cobordism from L to Y. Form the actual smooth oriented Z=X∪_L W with boundary Y. The surgery trace has H₁(W;ℤ)=0 by the actual 2-handle attachment from the integral homology sphere Y. The Mayer–Vietoris sequence gives H₁(Z;ℤ)=0 because both sides have zero H₁ and the actual common L is connected. Since L is a rational homology sphere, the intersection form splits orthogonally over the rationals, so Q_Z is negative definite of rank N=b₂(X)+1. Since ∂Z is an integral homology sphere, the integral pair sequence and Poincaré–Lefschetz duality give the unimodular integer intersection lattice, with H₂(Z;ℤ) free (use H₁(Z)=0 and the universal coefficient theorem).

Let
\[
D_Z=\max_{c\in\operatorname{Char}(Q_Z)}(c^2+N)/4.
\]
The maximum exists by negative definiteness. The actual correction term satisfies
\[
\boxed{\quad d(Y)=D_Z.\quad}
\]
For the inequality d(Y)≥D_Z use the negative-definite correction-term inequality, [Caudell equation (8), physical p.14](https://arxiv.org/pdf/2308.15569#page=14), on the actual Z itself. Every characteristic vector is the first Chern class of a Spin-c structure here: w₂ lifts integrally and all its characteristic lifts differ by twice an integral class, using the above torsion-free groups and the homology-sphere boundary. Equivalently one can use the characteristic-vector inequality in the lemma below and the nonnegative torsion coefficients of the positive L-space knot J.

For the opposite inequality let τ be the actual image of the trace generator in Q_Z. The hypotheses of [Caudell, Lemma 3.2, physical p.15](https://arxiv.org/pdf/2308.15569#page=15) are satisfied: it is explicitly for a knot in an arbitrary actual Heegaard Floer L-space integral homology sphere, with positive integral L-space surgery bounding the genuine negative-definite X with torsion-free H₁. Its characteristic-vector inequality is
\[
c^2+N-4d(Y)\le -8t_i(J),
\qquad
\langle c,\tau\rangle+p\equiv 2i\pmod{2p},\quad |i|\le p/2,
\]
and sharpness of X gives equality for some c at each such integral index i. We have an integral index i=g with |i|≤p/2, and t_g(J)=0 because the actual longitude surface gives g(J)≤g. Thus one of those characteristic vectors has (c²+N)/4=d(Y), proving the opposite inequality. This uses the arbitrary-IHS lemma, not Caudell's later specialization of the lattice to the **known** Poincaré sphere.

In particular Elkies' definite unimodular lattice theorem gives d(Y)≥0 and
\[
d(Y)=0\quad\Longleftrightarrow\quad Q_Z\text{ is integrally diagonal}.
\]
For example the diagonal negative lattice has max c²=−N; the converse is precisely the characteristic-vector bound of Elkies, the same one used in [Greene's §10 extension](https://annals.math.princeton.edu/wp-content/uploads/annals-v177-n2-p03-p.pdf#page=58).

## 2. Instanton h and the actual simple core

Now impose also the genuine simple-knot condition on the actual lens dual K_f, as supplied in the strict simple-lens comparison. If h(Y)=0, then the actual Q_Z is integrally diagonal by [Frøyshov, *Equivariant aspects of Yang-Mills Floer theory*, Theorem 3(ii), physical p.2](https://arxiv.org/pdf/math/9903083#page=2): the rational-coefficient instanton invariant of a homology sphere bounding a smooth negative-definite manifold is nonnegative and strictly positive for a nondiagonal pairing. Thus d(Y)=0 by §1, and the actual simple-lens theorem proves Y is the standard sphere via the actual Berge dual and its unique distance-one degree-one filling.

In particular the premise h(Y)=0 holds if the actual integral homology sphere Y is SU(2)-cyclic. Indeed any cyclic image of π₁(Y) is trivial because H₁(Y)=0; all flat SU(2) connections are reducible, the ordinary irreducible instanton Floer complex and its reduced group are zero, and [Frøyshov, Definition 3, physical p.26](https://arxiv.org/pdf/math/9903083#page=26) gives h(Y)=0 as half the difference of their rational Euler characteristics. The sole trivial connection is nondegenerate in its transverse directions since H₁(Y)=0, so it does not create any irreducible generator when using sufficiently small admissible perturbations. In particular this applies when the actual π₁(Y) is trivial.

Combining converses for the independently known standard sphere gives, within this actual strict simple-lens chart,
\[
Y\cong S^3
\iff Y\text{ is SU(2)-cyclic}
\iff h(Y)=0
\iff d(Y)=0
\iff Q_Z\cong -\mathbb Z^N .
\]
Here the first implication uses the known sphere, while the reverse implications use the actual sharp trace and actual geometric-simple dual. If the genuine oriented correction mean of the preceding theorem is positive, therefore, this actual Y carries a nontrivial SU(2) representation, and its group is nontrivial. No claim is made that h=d in general, that arbitrary h-zero homology spheres are spheres, or that an arbitrary simply connected Heegaard chart supplies such a simple lens comparison.

For the supplied actual nonprimitive planar annular layer with the true simple two-gap diagram, true positive fibre genus, and actual distance-one slope satisfying p≥2g, the conclusion applies. The [actual orientation pin](poincare-r03-the-actual-planar-degree-one-slope-pins-the-positive-lens-orientation-by-its-marked-core-linking.md) evaluates its genuine correction mean at its uniquely determined positive-oriented parameter if the required marks are supplied.
