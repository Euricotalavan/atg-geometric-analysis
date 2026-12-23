# Finite original group order forces growing short normal-generation width

Fix \(g\ge2\). For an actual oriented genus-\(g\) Heegaard splitting with finite original closed fundamental group of order \(q\), its genuine optimized short normal-generation ratio satisfies
\[
           \log(q+3)\ \le\ C_g (J_{\rm ng}+1)^2\log(J_{\rm ng}+2).
\]
In particular \(J_{\rm ng}\) grows at least on the order of \(\sqrt{\log q/\log\log q}\) as \(q\to\infty\) with genus fixed. This is a bound on the full original marked normal closure, not an inequality for the shortest common-kernel loop. In every fixed genus \(g\ge2\) actual stabilized lens-space splittings have \(I_K=1\) and unbounded \(J_{\rm ng}\). These examples are rational homology spheres, not integral homology spheres when \(q>1\), and they do not satisfy the high-distance comparison hypothesis.

## 1. The rational homology sphere transfer for the metric packet arguments

The [rational mixed spanning and filling argument](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md) also applies on a rational homology sphere Heegaard level. Indeed the combined map on first homology from the actual level to the two real banks is an isomorphism over \(\mathbb Q\) by actual Mayer–Vietoris. Its integral version is injective (its domain is free abelian and the rational kernel is zero), though it need not be integrally onto. Thus every common-kernel element is still zero in **integral** surface homology, and the two actual meridional Lagrangians are complementary over \(\mathbb Q\). The true surface degree-two quotient over \(\mathbb Q\) is \(\Lambda^2V/\mathbb Q\omega\), by the actual one surface relation. The true \(K\)-image there is exactly \({\cal C}_{\mathbb Q}=(L_{A,\mathbb Q}\wedge L_{B,\mathbb Q})/\mathbb Q\omega\): the maps to the actual free banks kill only the mixed summand in degree two, and the actual opposite disk-rim commutators give all mixed basis tensors over \(\mathbb Q\).

All the carrying-subspace calculations for the mixed filling proof use this rational statement, including the genuine cut level homology injection and the contraction or the mixed side-to-side obstruction. Hence a full normally generating packet, which spans \({\cal C}_{\mathbb Q}\), has the same actual rational mixed-basis subset of size \(m=g^2-1\) and the same filling graph. The [explicit primitive roster, §1](poincare-r03-bounded-short-normal-generation-has-an-explicit-primitive-roster-and-a-finite-cone-optimum.md) consequently holds unchanged. So do the [area and full-marked compactness argument](poincare-r03-the-actual-short-normal-generation-ratio-attains-its-infimum-in-a-marked-npc-limit.md) and the [finite-cone continuation, §2](poincare-r03-bounded-short-normal-generation-has-an-explicit-primitive-roster-and-a-finite-cone-optimum.md), since they use the rational filling subset and the actual whole normal closure, not the integral mixed image. The [three-halves packet bound](poincare-r03-short-mixed-kernel-spanning-packets-need-at-least-three-halves-systoles.md) likewise uses only rational mixed projectors and integral nullhomology for simple curves. This does not transfer the **integral** index statement for actual simple common-kernel rims. Finite original closed group implies rational homology sphere by first homology and Poincaré duality, so these metric arguments apply to the whole indicated finite-group class.

## 2. True joint homology rank counts the required short classes

Let \(Q=\pi_1(A\cup_\Sigma B)\), \(q=|Q|\), \(G=\pi_1(\Sigma)\), and let \(H=G/K\) be the actual joint fiber product \(F_A\times_Q F_B\). The latter has index \(q\) in the two-bank product: it is the inverse image of the diagonal subgroup in \(Q\times Q\) under the two actual quotient maps. It is the fundamental group of that index-\(q\) connected cover of the product of the two actual rank-\(g\) roses. This finite aspherical two-complex has Euler characteristic \(q(g-1)^2\). The combined real bank abelianization has rank \(2g\) by the rational homology sphere argument, so \(b_1(H)\ge2g\), while \(G\to H\) gives the opposite inequality. Thus \(b_2(H)=q(g-1)^2+2g-1\).

In the actual rational five-term sequence for \(G\to H\),
\[
 H_2(G;\mathbb Q)\longrightarrow H_2(H;\mathbb Q)
 \longrightarrow (K/[G,K])\otimes\mathbb Q
 \longrightarrow H_1(G;\mathbb Q)\longrightarrow H_1(H;\mathbb Q),
\]
the last map is an isomorphism by that rank calculation. The first map has rank one. Indeed the pullbacks of the two actual bank first cohomologies are complementary isotropic subspaces of \(H^1(\Sigma;\mathbb Q)\), and the oriented surface cup form pairs them perfectly. Pick a mixed pair with nonzero evaluation on the actual \([\Sigma]\). Its two classes already come from the actual two projections of \(H\), so their cup product on \(H\) detects the image of \([\Sigma]\). Hence
\[
               \operatorname{rank}_{\mathbb Q}(K/[G,K])=q(g-1)^2+2g-2.
\]
This includes \(q=1\), giving \(g^2-1\). Finite index also makes \(H\) finitely presented, so the original \(K\) is finitely normally generated.

Every actual normal generating packet spans this rational coinvariant space. It can be replaced by primitive roots without increasing lengths or changing the normal closure: the roots lie in \(K\) by the two original free bank maps, and their closure contains the old full packet. Use a smooth negative normalized competitor with packet lengths \(<J_{\rm ng}+1\). With \(R=J_{\rm ng}+1\), the [actual primitive roster](poincare-r03-bounded-short-normal-generation-has-an-explicit-primitive-roster-and-a-finite-cone-optimum.md) gives the quantitative finite inequality
\[
 q(g-1)^2+2g-2\ \le\
 m+\sum_{j=1}^{mn^2}\left(4\binom{mn}{2}\right)^j,
 \qquad m=g^2-1,\quad n=\lfloor2R\rfloor+1.
\]
Inverses and duplicated free classes give no additional linear span. Taking logs bounds the right side's logarithm by \(O_g(n^2\log(n+2))\), which proves the displayed order estimate after adjusting the genus constant for small \(q\). To invert it for large \(q\), put \(y=\log(q+3)\), \(x=J_{\rm ng}+2\). If \(x\ge\sqrt y\) the claimed asymptotic lower bound is immediate. Otherwise \(\log x\le\tfrac12\log y\), and \(y\le C_gx^2\log x\) gives \(x\ge c_g\sqrt{y/\log y}\). The additive two is immaterial asymptotically.

## 3. Actual lens-space controls show why one short class is different

Glue the two actual solid tori with the opposite meridian attached to the primitive slope \(\mu+q\lambda\) in the first torus's meridian/longitude convention. The actual van Kampen presentation is \(\langle x\mid x^q\rangle\). Stabilize that actual torus level \(g-1\) times using the original standard genus-one sphere blocks. The genuine first summing neck has a separating level rim \(c\) essential in the final level, bounding a true disk in each original bank. Thus \(c\) is a nontrivial simple common-kernel class.

Give the actual level a hyperbolic pants metric with all cuff lengths equal to one sufficiently small \(\epsilon>0\), including \(c\) in the pants system. Hyperbolic pants with prescribed geodesic boundary lengths glue in this actual marking. The classical collar lemma gives each equal cuff a collar of half-width \(w=\operatorname{arcsinh}(1/\sinh(\epsilon/2))\), and a geodesic crossing one has length at least \(2w>\epsilon\). An ordinary shortest essential geodesic is simple by the two essential return argument; if not one of the pants cuffs it must cross a cuff. Hence \(\sigma=\epsilon\), attained in \(K\) by the actual \(c\). This proves the optimized \(I_K=1\), while §2 gives unbounded \(J_{\rm ng}\) as \(q\) grows. No classification of finite original groups or inference for unknown simply connected splittings is used.