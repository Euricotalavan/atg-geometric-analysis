# One explicit primitive actual common-kernel class fills every integral homology sphere level

For every actual genus-\(g\ge2\) Heegaard splitting \(A\cup_\Sigma B\) of an integral homology sphere, the actual common kernel contains an explicit **primitive filling** free class. It uses \(g+1\) commutator factors in based representatives of actual meridians in homologically dual bases. Here primitive means not a proper power in \(\pi_1\Sigma\); filling means that its geometric intersection with every essential simple closed curve on the actual level is positive. The construction requires neither simple connectivity of the closed group nor a distance hypothesis. It supplies a single loop, not a spanning packet, and does not assert existence of a two-contact cuff or a bound on any geometric metric length.

## 1. Build one actual word with an irreducible degree-two operator

Let \(G=\pi_1\Sigma\), \(K=\ker(G\to\pi_1 A)\cap\ker(G\to\pi_1 B)\), \(V=H_1(\Sigma;\mathbb Z)\) and \(L_A,L_B\) the two genuine meridian lattices, with their surface symplectic pairing \(\langle\, ,\,\rangle\). Integral homology sphere Mayer–Vietoris gives \(V=L_A\oplus L_B\) and a unimodular cross pairing. Start with a genuine complete nonseparating disk system on each original bank. Orient and use the first actual rim basis \(a_1,\ldots,a_g\) unchanged, and arrange the second \(b_1,\ldots,b_g\) so that
\[
                              \langle [a_i],[b_j]\rangle=\delta_{ij}.
\]
For actual disk rims, the needed integral unimodular column change is a sequence of reorderings, reorientations and elementary additions, each realized by a genuine disk slide in the second bank. The complete disk cut is a ball, with connected punctured-sphere cut level, so each slide band can be chosen between the prescribed distinct rim scars and missing all other scars. No slide needs to avoid the first bank's rims. Alternatively, one can take the corresponding based products of the original second-bank meridians to obtain the same integral classes in \(\ker(G\to\pi_1 B)\). All subsequent claims hold for any genuine basing paths and for either choice.

With \([x,y]=xyx^{-1}y^{-1}\), define the actual element
\[
             c=[a_2,b_1]\,[a_3,b_2]\cdots[a_g,b_{g-1}]\,[a_1,b_g]^2.
\]
Every factor is null in both original banks, so \(c\in K\). In the [actual degree-two quotient](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md) its degree-two class is represented by
\[
             P=\sum_{i=1}^{g-1}[a_{i+1}]\wedge[b_i]+2[a_1]\wedge[b_g]
             \quad\text{in }\Lambda^2V/\mathbb Z\omega ,
 \qquad     \omega=\sum_{i=1}^{g}[a_i]\wedge[b_i].
\]
The expansion uses genuine commutator biadditivity modulo \(\gamma_3G\), not marked homotopy of the displayed product.

Over \(\mathbb Q\), identify a bivector \(u\wedge v\) with the symplectically self-adjoint operator
\[
                    T_{u\wedge v}(w)=\langle w,v\rangle u-\langle w,u\rangle v.
\]
The relation bivector \(\omega\) gives \(I\). For the specified representative \(P\), \(T=T_P\) sends the first Lagrangian by the companion matrix \(X\) of \(t^g-2\), using columns \(a_i\mapsto a_{i+1}\) for \(i<g\), \(a_g\mapsto2a_1\). On the second Lagrangian it sends by \(X^{\mathsf T}\). The polynomial \(t^g-2\) is irreducible over \(\mathbb Q\) by Eisenstein at \(2\) and is the minimal polynomial of \(T\). In particular \(T\) has no rational eigenvector and \(V_{\mathbb Q}\) is two-dimensional over the field \(E=\mathbb Q[T]\). Both the eigenvector and invariant-subspace tests below are unaffected by adding a rational scalar multiple of \(I\).

## 2. The one actual class cannot avoid any essential simple rim

Suppose a representative of the free class of \(c\) misses an actual essential simple closed curve \(d\). It is carried by a component of the level cut along \(d\). As in the [filling-traces argument, §2](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md), the integral abelianization there embeds into \(V\): for a nonseparating cut it is the codimension-one orthogonal to \([d]\), and for a separating cut each side is identified with its own symplectic summand. The zero abelianization of \(c\) therefore holds already in its carrying component. The class is a product of commutators there, and its degree-two image lies in the exterior square of that actual component's homology image, modulo \(\omega\). A base path outside the cut component only conjugates the element, which does not change this class.

If \(d\) is nonseparating, \(T_{u\wedge v}([d])=0\) for \(u,v\in [d]^\perp\). Thus \(T([d])\) would be a scalar multiple of \([d]\) after allowing the single relation \(T_\omega=I\). The nonzero rational vector \([d]\) cannot be a rational eigenvector of \(T\).

If \(d\) separates, both genuine sides of this essential curve have positive genus. The symplectic side summands are proper, nonzero, nondegenerate and orthogonal. The operator of a bivector carried in one side preserves both summands, and so would \(T\) after adding a scalar. Any \(T\)-invariant rational subspace is an \(E\)-subspace: preservation under \(T\) gives preservation under its whole finite field algebra \(\mathbb Q[T]\). In a two-dimensional \(E\)-space a proper nonzero subspace is one \(E\)-line. But each \(E\)-line is symplectically isotropic. Indeed for any \(w\) the pairing between \(f(T)w\) and \(h(T)w\) equals
\[
                        \langle w,f(T)h(T)w\rangle
\]
by self-adjointness, hence is symmetric under switching \(f,h\). It is also alternating, so vanishes over \(\mathbb Q\). This contradicts the nondegeneracy of a true positive-genus side.

Finally the degree-two class of \(c\) is indivisible: an off-diagonal coordinate \([a_2]\wedge[b_1]\) is \(1\) and is unaffected by the purely diagonal relation \(\omega\). If \(c=d_0^n\) in \(G\) with \(|n|>1\), the torsion-free abelianization of \(G\) would give \([d_0]_{\mathrm{ab}}=0\), and the degree-two image of \(c\) would be \(n\) times the degree-two image of \(d_0\). This is impossible. Thus the explicit actual loop supplies the primitive filling input for [the actual two-contact analysis](poincare-r03-an-arbitrary-actual-two-contact-curve-forces-one-whole-twisted-bank-at-high-distance.md) whenever its additional distance hypotheses are independently supplied. No assertion about the presence of a real two-contact cuff follows from this construction.