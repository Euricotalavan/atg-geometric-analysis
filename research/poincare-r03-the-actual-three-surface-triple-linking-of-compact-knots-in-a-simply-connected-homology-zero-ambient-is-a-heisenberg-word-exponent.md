# The actual three-surface triple linking of compact knots in a simply connected homology-zero ambient is a Heisenberg word exponent

**R593 — portable exact class-two word detector, not full word recognition.** Supply an actual connected oriented simply connected three-manifold \(U\) (possibly noncompact, and possibly with boundary), with \(H_2(U;\mathbb Z)=H_3(U;\mathbb Z)=0\). Supply three genuine disjoint oriented compact ordinary knots \(A,B,C\) in the interior, with all three integral pairwise linkings zero. These linkings use actual compact bounding chains, since \(U\) is simply connected and \(H_2(U)=0\). Let \(Y=U-\operatorname{int}(\nu B\cup\nu C)\) with sufficiently small actual disjoint ordinary tubes. Denote by \(\alpha,\beta:\pi_1Y\to\mathbb Z\) the actual two meridian linking characters, with \(\alpha(\mu_B)=1,\alpha(\mu_C)=0,\beta(\mu_B)=0,\beta(\mu_C)=1\). Use the integral Heisenberg group
\[
 \mathcal H=\{(p,q,r)\in\mathbb Z^3\},\qquad
 (p,q,r)(p',q',r')=(p+p',q+q',r+r'+pq').
\]
Then there is a genuine homomorphism \(\Phi:\pi_1Y\to\mathcal H\) above \((\alpha,\beta)\). For the actual based \(A\)-word, which has zero first two coordinates, its central exponent \(\Phi(A)_3\) is independent of the chosen such lift. It equals, up to the fixed sign convention described below, the signed geometric triple intersection number of compact oriented spanning surfaces of the three actual knots, each avoiding the other boundaries. In particular multiplying this true \(A\)-word by an actual conjugated commutator of a positive \(B\)-meridian and a positive \(C\)-meridian changes that triple integer by one signed unit; changing either sign changes the unit sign. Arbitrary conjugators of those actual meridians in the relevant pair exterior do not change this unit. Zero triple integer does not imply that the actual \(A\)-word is trivial.

The hypothesis applies to the common actual universal cover of the ordinary forward knot exterior in the [six-lift triple register theorem](poincare-r03-the-actual-six-lift-full-inertia-complement-has-a-finite-equivariant-triple-intersection-register-with-a-three-divisible-parity-augmentation.md), when the chosen actual three compact lifts have different physical regular labels and the full mutual register is zero.

## 1. Genuine meridian characters, the cup obstruction, and a lift

Use actual compact relative Thom chains for the two normal tube families. Since \(H_1(U)=H_2(U)=0\), the exact relative homology sequence identifies \(H_1(Y)\) with \(\mathbb Z^2\) on the true oriented meridians. Since also \(H_3(U)=0\), its next segment identifies \(H_2(Y)\) with \(H_3(U,Y)=\mathbb Z^2\), whose two real boundary images are the two oriented boundary tori (Thom over the two actual oriented core circles). All these statements are for ordinary integral compact chains; the support is finite. The universal coefficient theorem thus identifies \(H^2(Y;\mathbb Z)\) with \(\operatorname{Hom}(H_2(Y),\mathbb Z)\), because \(H_1(Y)\) is free. The cup \(\alpha\smile\beta\) evaluates to zero on both true boundary tori: on the \(B\)-torus \(\beta\) vanishes on the genuine meridian and longitude, the latter because \(\operatorname{lk}(B,C)=0\); on the \(C\)-torus the corresponding statement holds for \(\alpha\). Hence
\[
                              \alpha\smile\beta=0
                                  \text{ in }H^2(Y;\mathbb Z).     \tag{1}
\]

Choose actual compact oriented embedded surfaces \(F_B,F_C\) spanning \(B,C\) and avoiding the other actual boundaries \(A,B,C\), as appropriate. Their existence follows from ordinary meridian homology of the actual complements of the other two knots: the respective actual knot's two linking coordinates vanish, so it bounds a compact integral chain there and hence an embedded oriented Seifert surface by the actual compact relative fibre construction of the triple-register theorem. Shrink the true tubes so each relevant surface only meets its own core tube in the true boundary collar and misses the other's. The truncated \(F_B,F_C\) are genuine oriented proper surfaces in \(Y\), and are disjoint from the actual \(A\). Their ordinary dual signed-intersection classes are precisely the characters \(\alpha,\beta\). In particular use their actual relative Thom classes to represent \(\alpha,\beta\) by integral degree-one cocycles \(a,b\) **vanishing on the actual \(A\)-subcomplex**, in a triangulation of \(Y\) including \(A\). These represent the dual classes in \(H^1(Y,A;\mathbb Z)\) (their compact transverse tube cocycles have support off \(A\)), whose ordinary absolute images are \(\alpha,\beta\).

The absolute cup (1) is zero, so choose an integral absolute degree-one cochain \(e\) with
\[
                                      de=a\smile b .
\]
Here one uses ordinary simplicial cochains with ordered vertices on the actual triangulation. For a positively ordered directed edge \(ij\), assign the actual matrix element
\[
                               (a(ij), b(ij),-e(ij)).
\]
For the oppositely directed edge use the inverse group element, rather than simply negating its third coordinate. The cocycle identities for \(a,b\) and \(de=a\smile b\) imply on every ordered triangle \(012\)
\[
   -e(02)=-e(01)-e(12)+a(01)b(12),
\]
together with the corresponding additive first two coordinates. Thus the edge assignments obey exactly the Heisenberg multiplication across each actual triangle. Products along edge-loops give a genuine based homomorphism of the fundamental group, since these are precisely the edge-path relations of the actual two-skeleton; it has the stipulated first two coordinates. This elementary construction of \(\Phi\) does not assume that the whole pair exterior group or its cover is a free group. If \(\Phi'\) is another lift of the same characters, their pointwise third-coordinate difference is a central homomorphism to \(\mathbb Z\), by the exact multiplication formula. Since the actual \(A\)-loop has trivial class in \(H_1(Y)\), this difference evaluates to zero on it.

## 2. Triple intersection is the central word exponent

Choose an actual compact embedded oriented \(F_A\) spanning \(A\) in \(Y\), possible since \(A\)'s two meridian homology coordinates vanish. Take the relative orientations of the actual three surfaces compatibly with their knot orientations, and use their genuine transverse intersection signs in the oriented \(U\). On the actual oriented boundary \(A\) the cocycles \(a,b\) vanish edge by edge, so its assigned group element has third coordinate
\[
 \Phi(A)_3=-\langle e,A\rangle
          =-\langle de,F_A\rangle
          =-\langle a\smile b,[F_A]\rangle .
\]
The last pairing is the *relative* cup of the two actual surface dual classes in the pair \((Y,A)\) evaluated on the actual relative two-cycle \([F_A]\): the cocycles vanish on \(A\). By the ordinary relative Thom intersection product for transverse oriented surfaces disjoint from the relative boundary \(A\), this equals the genuine signed intersection of \(F_A\) with the closed compact oriented curve-cycle \(F_B\cap F_C\). One may see it directly by choosing the two transverse tubular cocycles to meet in their actual product normal neighborhoods at the pairwise intersection; their relative cup represents the dual of that intersection and its evaluation on the true transverse \(F_A\) counts precisely those signed points. Consequently, with the convention that the ordinary meridian cup orders \(B,C\), the identity is
\[
                            \Phi(A)_3=-\mu(A,B,C) .
\]
The cyclic permutation from \(B,C,A\) to \(A,B,C\) is positive; if the ambient triple intersection convention is globally reversed, both formulas carry the corresponding overall sign. The comparison of actual surfaces is independent of all choices by the direct compact closed-cycle intersection argument of the triple-register theorem. Basing \(A\) away from its own boundary point by an actual path only conjugates its central Heisenberg element and does not change it.

Finally the images of any actual positively oriented conjugated \(B\)- and \(C\)-meridians have first two coordinates \((1,0)\) and \((0,1)\), respectively. In \(\mathcal H\) their commutator in the convention \([x,y]=xyx^{-1}y^{-1}\) has central coordinate \(1\), independent of their own third coordinates. With signs it is the product of the signed first two coordinates, and further conjugation leaves the central element unchanged. Thus the claimed actual multiplication of the \(A\)-word changes this central integer exactly by that signed unit, and equivalently changes the triple intersection integer by its corresponding signed unit. This is a detector at this nilpotent level only, not an assertion that all nontrivial pair-complement words are detected. \(\square\)