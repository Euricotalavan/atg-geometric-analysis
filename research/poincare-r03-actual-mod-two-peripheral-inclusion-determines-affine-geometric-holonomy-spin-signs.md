# The actual mod-two peripheral inclusion determines the entire affine cusp spin-sign coset

Let \(M\) be a compact orientable three-manifold with torus boundary \(T_1,\ldots,T_k\). In the complete finite-volume hyperbolic case, the theorem below determines the attainable boundary trace signs of **all geometric holonomy lifts** from the actual marked peripheral inclusion on mod-two first homology alone. In particular, already normalized lift signs can be imposed before solving any shape or matrix equations. The criterion is necessary for candidate faithful holonomy; arbitrary representations satisfying it are not thereby geometric.

## 1. Topological determination without a geometric reference

Write \(W=H^1(\partial M;\mathbb F_2)\) and \(L=\operatorname{im}(i^*:H^1(M;\mathbb F_2)\to W)\), where \(i\) is the actual inclusion. The intersection form is \(\omega(a,b)=\langle a\smile b,[\partial M]\rangle\). In an actual chosen basis \((m_i,l_i)\) on every \(T_i\), define
\[
  Q(a)=\sum_i (1+a(m_i))(1+a(l_i))\in\mathbb F_2 .
\]
A torus has its preferred Lie spin structure, from its group framing; changing the origin or a linear coordinate basis preserves its isomorphism class. Measured relative to that structure, the four spin structures are the characters on its first homology. The Lie structure has Arf invariant one, and the other three are bounding. Thus \(Q(a)\) counts the Lie boundary components mod two and is independent of the choices of bases. A spin structure on \(M\) has \(Q(a)=0\) on its restriction; equivalently, cap the bounding tori and pair the Lie tori as in [Bär, printed p. 37](https://arxiv.org/pdf/math/0010233#page=37). Spin structures on an orientable three-manifold exist and form a torsor over \(H^1(M;\mathbb F_2)\), and restriction uses \(i^*\); see [Martelli–Reid, §1.1, pp. 2–3](https://arxiv.org/pdf/2212.06811#page=2).

The actual \(L\) is its own symplectic orthogonal. Indeed for \(a\in W\) and \(b\in H^1(M;\mathbb F_2)\),
\[
       \langle a\smile i^*b,[\partial M]\rangle
           =\langle \delta(a)\smile b,[M,\partial M]\rangle,
\]
where \(\delta\) is the connecting homomorphism for the pair. This is the cup product boundary identity. Poincaré–Lefschetz duality makes the last pairing perfect between \(H^2(M,\partial M;\mathbb F_2)\) and \(H^1(M;\mathbb F_2)\); hence \(L^\perp=\ker\delta=L\). In particular \(\dim L=k\).

The restrictions of the actual spin structures form one affine coset \(a_0+L\). Now
\[
                 Q(a+\ell)=Q(a)+Q(\ell)+Q(0)+\omega(a,\ell).
\]
If \(a=a_0\) then \(Q(a)=Q(a+\ell)=0\) for every \(\ell\in L\). Therefore the actual affine coset is exactly the solution set
\[
 \boxed{\quad \omega(a,\ell)=Q(\ell)+Q(0)\quad\text{for all }\ell\in L .\quad}
\]
Indeed these are linear equations in \(a\). Their right side is linear on \(L\) by isotropy, and the kernel of the left map is \(L^\perp=L\); all actual restrictions solve them and occupy one full solution coset. The equation need only be checked on a basis of \(L\). No generally unsupported claim that every spin structure on the boundary extends is involved: exactly the prescribed affine coset extends.

## 2. Geometric trace translation and how to use the gate

If the interior is complete orientable finite-volume hyperbolic with these actual torus cusps, use the parallel horosphere frame with the outward unit normal on each compact truncation torus. [Menal-Ferrer–Porti, Corollary 2.3 and Lemma 3.1, printed p. 8](https://mat.uab.cat/departament/Publ/prep/p03_12.pdf#page=8) identify spin structures with the actual \(\operatorname{SL}_2(\mathbb C)\) lifts of the geometric holonomy, and identify the spin character on each boundary loop with the sign of its actual peripheral trace. In this framing the Lie structure corresponds to \(a=0\); on a genuine parabolic direction the trace is \((-1)^{a(\gamma)}2\). Both diagonal signs at a true cusp are measured in the same upper translation chart, and twice the primitive element is not being substituted for the old slope.

One can compute \(L\) as the row space of the matrix of actual peripheral inclusion in mod-two homology (an arbitrary generating set/relations for \(H_1(M;\mathbb F_2)\) may be used to compute it). In a candidate normalized geometric lift, convert each genuine peripheral trace into its bit \(a\), then impose the boxed linear equations. These may be combined with the fixed lift-normalization values on named generators using the actual homology exponent rows for trace-sign twists. They identify the entire affine boundary sign coset even when several global lifts have the same boundary signs. In particular, the [actual sixteen-hit theta application](poincare-r03-sixteen-hit-theta-phase-two-holonomy-is-quartic-by-actual-cusp-spin-parity.md), §1, fixes all four previously unknown traces before its exact quartic calculation. This gate neither finds actual embedded low-contact meridians nor recognizes an arbitrary Dehn filling.
