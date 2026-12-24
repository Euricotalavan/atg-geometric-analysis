# Actual bindings in homology spheres have planar bases, coprime roots, and a three-root obstruction

Let a genuine compact connected orientable Seifert block \(U\) with nonempty torus boundary embed in an actual closed orientable integral homology sphere \(M\). Its base is planar, its genuine exceptional orders \(m_1,\ldots,m_r>1\) are pairwise coprime, and the divisibility of its regular-fibre class in the torsion-free \(H_1(U;\mathbb Z)\) is exactly \(P=\prod_i m_i\) (one if the list is empty). This applies in particular to each **originally restored** block of the [actual two-sided binding construction](poincare-r03-two-sided-actual-root-bindings-carry-all-torus-obstructions-in-a-distance-three-level-drill.md), where the genuine proper-winding vertices give those cone orders. If \(r\ge3\), the original filled \(\pi_1(M)\) surjects onto a nontrivial triangle group. Thus an original simply connected member has **at most two** proper-winding vertices in each actual binding component. These are obstructions on the supplied physical chart; no claim that an arbitrary Heegaard splitting supplies it or that the surviving charts give simply connected fills is made.

## 1. The whole actual boundary map forces the planarity and the exact divisibility

Write \(b>0\) for the number of actual boundary tori. Put \(R=\operatorname{cl}(M\setminus U)\), retaining all of its components and the original gluings. Mayer–Vietoris has the exact segment
\[
 0=H_2(M;\mathbb Z)\ \longrightarrow\
 H_1(\partial U;\mathbb Z)\ \longrightarrow\
 H_1(U;\mathbb Z)\oplus H_1(R;\mathbb Z)\
 \longrightarrow\ H_1(M;\mathbb Z)=0.
\]
It is valid for a disconnected \(R\), using collar thickenings and the full disjoint interface. Thus \(H_1(U)\) is free, and its genuine boundary map is surjective. In rational homology the pair exact sequence now shows \(H_1(U,\partial U)\) injects into \(H_0(\partial U)\) with image the kernel of \(H_0(\partial U)\to H_0(U)\), of rank \(b-1\). Poincaré–Lefschetz gives \(b_2(U)=b-1\). Also \(2\chi(U)=\chi(\partial U)=0\), by doubling and the vanishing Euler characteristic of the closed oriented double, so \(b_1(U)=b\).

For the exact Seifert calculation, remove true fibre neighborhoods around the cone points and use the ordinary circle bundle on the remaining compact base with boundary. A section exists over this surface, which retracts to a graph; in a nonorientable base some loop reverses the fibre because the total space is orientable. Basing the true boundary generators in that section and abelianizing, eliminate one original outer boundary generator using the base boundary relation, where it occurs with coefficient one. The actual exceptional meridians then impose the relations \(m_i q_i+\beta_i f=0\), with \(\gcd(m_i,\beta_i)=1\), on the fibre \(f\) and the actual section loops \(q_i\) around the excised exceptional disks. This is the model slope construction of [Hatcher, §2.1 and Proposition 2.1, physical PDF pp. 33–35](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=33); the eliminated outer generator absorbs any choice of relative section exponent, so there is no additional relation on the fibre in the orientable-base case.

If the base is nonorientable, the orientation-reversing monodromy gives in addition \(2f=0\). The fibre/cone relation block on \(f,q_1,\ldots,q_r\) has determinant up to sign \(2\prod_i m_i\), with the unaffected base generators free after the one outer elimination. This produces nontrivial torsion, impossible by actual Mayer–Vietoris. In the orientable base of genus \(h\) the free base factor has rank \(2h+b-1\), and the fibre/cone block has rank one over \(\mathbb Q\). Thus \(b_1(U)=2h+b=b\), whence \(h=0\).

For each prime \(p\), if two orders \(m_i,m_j\) are divisible by \(p\), their two relation rows are nonzero multiples of the same fibre coordinate mod \(p\); the rational relation rank drops mod \(p\), contradicting torsion-freeness by Smith normal form. Conversely when at most one order is divisible by \(p\), the other rows have separate nonzero \(q_i\)-coordinates mod \(p\), and the possible last row has nonzero fibre coefficient, so no rank drops. This gives the pairwise coprime condition exactly. The rank-one fibre/cone lattice is free. The homomorphism to \(\mathbb Z\) sending \(f\) to \(P\) and \(q_i\) to \(-\beta_i P/m_i\) is surjective: any prime dividing \(P\) divides just one order and then does not divide that indicated \(q_i\)-value. It is therefore an isomorphism on the rank-one block. The free base factor is independent, so the actual fibre has content exactly \(P\) in all of \(H_1(U)\). This is a statement about its homology class in the **whole actual restored block**, not a claim that this fibre has a proper root in its fundamental group.

For a restored binding from the two-sided construction the base Euler characteristic is the number of actual graph vertices minus the number of actual edges. Planarity with \(b\) outer contours means the first Betti number of this connected graph is \(b-1\); in particular an actual one-outer-boundary homology-sphere binding has a tree as its binding graph, even if it contains two proper-winding vertices.

## 2. The old complement quotient sees the real cone orders

In the van Kampen presentation for the old closed \(M\), kill the groups of **all** actual components of \(R\) and any stable letters for the incidence graph of its attachments to \(U\). There is then a surjection
\[
       \pi_1(M)\ \longrightarrow\
       \pi_1(U)\big/\langle\!\langle
              \operatorname{im}\pi_1(T):T\subset\partial U
                        \rangle\!\rangle .
\]
Indeed every genuine annular or toral connector in the presentation has its end on the \(R\)-side killed, so the imposed \(U\)-relations are precisely the actual boundary subgroup images. The presentation argument does not require those boundary maps to inject in the *filled* \(M\). Since there is an outer boundary, these relations kill the regular fibre and every true outer base loop. The ordinary Seifert base presentation on the now planar base therefore becomes exactly
\[
       \left\langle q_1,\ldots,q_r\;\middle|\;
       q_i^{\,m_i}=1,\quad q_1q_2\cdots q_r=1\right\rangle ,
\]
the orientable sphere-orbifold group with the original cone orders. If \(r\ge3\), kill all but three of those actual cone generators. The remaining presentation is the triangle group of those three nonunit integer orders; it is nontrivial, as the corresponding spherical, Euclidean, or hyperbolic triangle reflection construction gives an orientation-preserving vertex rotation of the indicated positive order. This construction also covers the spherical triples, so no infinitude assumption is hidden in the obstruction. Thus the original closed group cannot be trivial if this chart contains a binding with at least three nonunit vertices. The two-root case is left open by this quotient, as the two orders there are coprime.
