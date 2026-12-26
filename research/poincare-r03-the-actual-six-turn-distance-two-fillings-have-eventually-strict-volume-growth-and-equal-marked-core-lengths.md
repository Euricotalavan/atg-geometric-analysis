# The actual six-turn distance-two fillings have eventually strict volume growth and equal marked core lengths

Keep the genuine fixed hyperbolic two-cusp parent \(P\) and its true opposite reciprocal fillings \(U_j\) from [the six-turn rim-link theorem](poincare-r03-the-actual-six-turn-rim-link-is-hyperbolic-and-its-long-fillings-have-strong-distance-exactly-two.md), with \(j>0\). Then, for all sufficiently large \(j\), \(\operatorname{Vol}(U_{j+1})>\operatorname{Vol}(U_j)\). Hence these genuine strong distance-two homology spheres are pairwise nonhomeomorphic, even allowing orientation reversal. Their two actual twist-filling cores have equal hyperbolic geodesic lengths. More precisely, write \(Q\) for the actual normalized Euclidean quadratic form in the old \(c\)-cusp meridian and preferred-longitude basis, and \(a=Q(0,1)>0\). Then
\[
\begin{aligned}
 \operatorname{Vol}(P)-\operatorname{Vol}(U_j)
   &=\frac{2\pi^2}{Q(1,\epsilon j)}+O(j^{-4}),\\
 \operatorname{Vol}(U_{j+1})-\operatorname{Vol}(U_j)
   &=\frac{4\pi^2}{a\,j^3}+O(j^{-4}),\\
 \operatorname{length}(\mathrm{core}_{c,j})
   &=\operatorname{length}(\mathrm{core}_{d,j})
    =\frac{2\pi}{Q(1,\epsilon j)}+O(j^{-4}).
\end{aligned}
\]
The sign \(\epsilon\) is the one fixed by the actual old gluing. These statements do not recognize the isometry group or assert a minimum Heegaard genus.

## 1. The actual cusp forms and the core marks

Orient the genuine old rims by transporting the first orientation to the second by the actual orientation-reversing exchange \(\tau_B\) of the known sphere. Its map of actual peripheral lattices is then \((m_c,l_c)\mapsto(-m_d,l_d)\): the ambient orientation reversal negates oriented meridional linking, and preserves the positive core direction of the true preferred longitude. The \(\tau_B\) restriction to the genuine hyperbolic exterior \(P\) has an isometric representative by Mostow–Prasad. It exchanges the actual cusp conjugacy classes and has the same peripheral lattice action (the genuine abelian peripheral group is its own normalizer, so access conjugations do not alter the lattice map). For the fixed metric on \(P\) let \(Q_i(p,q)\) be squared Euclidean length of \(p m_i+q l_i\) divided by the Euclidean area of a cusp cross section. This ratio is independent of horotorus height. The actual isometric exchange gives
\[
   Q_d(1,-\epsilon j)=Q_d(-1,\epsilon j)=Q_c(1,\epsilon j).
\]
The given map also extends over the exchanged genuine reciprocal tori of \(U_j\), taking their real cores to each other, since it matches the actual opposite meridian slopes. Mostow on the hyperbolic \(U_j\) therefore sends the two marked geodesic classes to one another, hence their lengths are exactly equal; no equivariant-conjugacy claim about the old action is needed.

Apply [Neumann–Zagier, *Volumes of hyperbolic three-manifolds*, Theorem 1A and equation (2), printed pp.307–308 / physical PDF pp.1–2](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1) to the two **simultaneous** true marked coefficient pairs \((1,\epsilon j),(1,-\epsilon j)\). Their theorem has a uniform \(O(\sum_i (p_i^4+q_i^4)^{-1})\) error on the fixed parent; it is \(O(j^{-4})\) here. It gives the stated volume-defect formula and, by equation (2), the stated true filled-core length formula. The geodesic representatives in that equation are the cores of the two real attaching tori in the marked hyperbolic filling, not arbitrary short geodesics.

## 2. Taking the actual consecutive difference

Set \(Q(1,\epsilon j)=a j^2+bj+c\), with \(a>0\) by positivity of the real cusp form. Then
\[
 \frac1{Q(1,\epsilon j)}-\frac1{Q(1,\epsilon(j+1))}
  =\frac{a(2j+1)+b}{(aj^2+bj+c)(a(j+1)^2+b(j+1)+c)}
  =\frac{2}{a\,j^3}+O(j^{-4}).
\]
Subtract the **uniform order-four** errors at \(j\) and \(j+1\); their difference is still \(O(j^{-4})\), without differentiating an unknown error. The explicitly computed positive order-three main term dominates, giving the claimed strict inequality for every sufficiently large consecutive pair. Hyperbolic volume is a topological invariant by Mostow, including under orientation-reversing homeomorphism, so no two such actual recipients are homeomorphic. In particular the earlier unbounded sequence of powers hiding any prescribed finite target set retains infinitely many distinct actual hyperbolic strong distance-two originals. ∎
