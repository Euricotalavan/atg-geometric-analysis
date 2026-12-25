# A genuine native fixed-leaf extraction has odd winding of the actual old core

Retain the actual native one-step theorem and its isolated-point meridional cap, with a supplied genuine fixed outside piece \(W\) for which the complementary compression produces the extraction alternative \(W(\delta)\cong Q\), rather than a longitude replacement. Thus \(W\) is preserved by the actual involution on the exterior, and the actual complementary region
\[
                         U=Q\setminus\operatorname{int}W
\]
is a genuine solid torus, containing the retained original meridional cap \(V\) and its actual core knot \(K\). The genuine meridian of \(U\) is the complementary compression slope \(\delta\); its complementary primitive longitude \(\lambda\) is the true kernel slope of the exterior \(W\). Then the actual winding number \(w\in\mathbb Z\) of this old core \(K\) in \(U\) is odd. This concerns a genuine extraction with its genuine cap and action, and requires no fibredness or assumption that \(K\) or \(W\) is forced to occur.

## 1. The two actual isolated points have different lift parities

Use the genuine extended orientation-reversing involution \(\tau_Q\) of the actual \(Q\) from [the one-step theorem, §1](poincare-r03-an-actual-toroidal-native-exterior-admits-a-marked-equivariant-jsj-orbit-extraction-or-longitude-replacement.md#1-genuine-disjoint-equivariant-tori-without-assuming-an-invariant-drawing). On the actual original cap \(V\) it has the isolated-point model
\[
                           (z,w_0)\longmapsto(-z,\overline w_0)
                           \qquad\text{on }D^2_\mu\times S^1.
\]
The only fixed points of \(\tau_Q\) are exactly the two distinct points \(z=0,w_0=\pm1\) on \(K\), because the original exterior action is free. The fixed piece \(W\) is preserved by this action, so its true complementary \(U\) is preserved and contains both points. The actual \(\tau_Q|_{\partial U}\) preserves the real \(\delta,\lambda\) lines; by the fixed-side homological calculation in the one-step theorem, \(\delta\) has sign \(+1\) and \(\lambda\) sign \(-1\). Since \(\lambda\) generates \(H_1(U)=\mathbb Z\) for its genuine solid-torus mark, the restriction \(\sigma=\tau_Q|_U\) acts by \(-1\) on \(\pi_1(U)=\mathbb Z\).

Take the genuine universal cover \(\widetilde U\cong D^2\times\mathbb R\) of this actual solid torus, with deck generator \(T\) translating the real coordinate by one. Every lift \(J\) of \(\sigma\) satisfies \(JTJ^{-1}=T^{-1}\). Its square is a deck transformation \(T^r\); commuting it with \(J\) gives \(T^r=T^{-r}\), hence \(r=0\). All lifts \(J_k=T^kJ\), \(k\in\mathbb Z\), are therefore involutions and
\[
                         T^sJ_kT^{-s}=J_{k+2s}.
\]
There are two conjugacy classes of these lifts under deck transformations, distinguished by parity of \(k\).

Each lift has a fixed point. Indeed write the second coordinate of \(J_k\) as \(h_k(z,t)\). The actual relation \(J_k T=T^{-1}J_k\) gives \(h_k(z,t+j)=h_k(z,t)-j\) for integral \(j\), so \(h_k(z,t)+t\) is bounded uniformly, by continuity on the compact fundamental domain \(D^2\times[0,1]\). Thus each lift extends continuously to the compactification obtained by adjoining the two end points to \(D^2\times\mathbb R\), and swaps those two points. This compactification is the suspension of the disk, a genuine standard three-ball (for instance normalize \(t\) to \(s\in(-1,1)\) and identify each transverse disk with the horizontal disk of radius \(1-|s|\) in a closed double cone). By Brouwer's fixed-point theorem the extended lift has a fixed point. It cannot be an added end point, since these are exchanged. Nor can it be a point of the original lateral boundary projecting to \(\partial U\), since the actual boundary glide is free. It is thus a fixed point of the genuine lift projecting to one of the two actual isolated points on \(K\).

The projections of fixed points belonging to lifts of different parities must be different. In fact if \(x\) fixed by \(J_k\) and \(y\) fixed by \(J_j\) project to the same downstairs point, then \(y=T^s x\) for some \(s\), and both \(J_j\) and \(T^sJ_kT^{-s}\) are lifts of the same \(\sigma\) fixing the same point \(y\). They agree by uniqueness of a lift with its value at one point, so \(j=k+2s\). Since both parities have genuine fixed points and there are exactly two downstairs fixed points, the two actual points occupy precisely the two distinct lift classes. This uses only the actual solid-torus universal cover and a compactification in a standard ball, not classification of a finite action on an unknown closed simply connected manifold.

## 2. Read the winding of the true retained core

The genuine old core \(K\) is preserved and reversed by the cap involution. Parametrize this actual circle by \(\mathbb R/\mathbb Z\) so that \(\sigma|_K\) is \(t\mapsto-t\). Its two genuine fixed points occur at \(0,1/2\). Let \(F:\mathbb R\to\widetilde U\) be a lift of the actual inclusion of this parametrized old core. Its winding number in the genuine \(U\) means exactly
\[
                              F(t+1)=T^w F(t).
\]
This holds also when the actual winding is zero, since it is simply the degree of the inclusion \(H_1(K)\to H_1(U)\). Choose the lift \(J\) of \(\sigma\) satisfying \(J F(0)=F(0)\); such a lift exists because the downstairs point is fixed. The two lifted maps \(t\mapsto JF(t)\) and \(t\mapsto F(-t)\) lift the same actual map of the line to \(U\) and agree at zero. Hence
\[
                           JF(t)=F(-t)
\]
by uniqueness of lifts. In particular
\[
                 T^wJ F(1/2)=T^w F(-1/2)=F(1/2).
\]
Thus the first real fixed point belongs to the class of \(J\), while the second belongs to the class of \(T^wJ\). By §1 these are distinct parity classes, so \(w\) is odd.

The result in particular excludes zero winding and every nonzero even winding in the actual fixed-leaf extraction alternative. We make no assertion that this odd winding has absolute value one, nor that a fixed-leaf extraction preserves group rank, fibre genus or Heegaard genus without further hypotheses.