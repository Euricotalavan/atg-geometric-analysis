# A positive surface bank swap: even genus at order two, and recognition at higher finite order

**R610 — opposite orientation sign to the earlier bank-swap obstruction.** Supply an actual genus-\(g\ge2\) Heegaard splitting \(Q=A\cup_S B\) of an oriented integral homology sphere. Use the common orientation \(S=\partial A\), opposite to the induced orientation of \(\partial B\). Suppose a supplied **orientation-preserving surface** mapping class \(x\) of finite order interchanges the two actual meridian disk sets (or, for the algebraic order-two obstruction alone, their homology lattices). Then:

* If \(x\) interchanges the actual disk sets and has order \(2m>0\), it is realized by a genuine finite action on the original marked \(Q\) whose odd powers exchange the banks and **reverse the ambient three-dimensional orientation**. Its even powers preserve both banks and ambient orientation.
* If \(x\) has order two and interchanges even just the two actual meridian lattices, \(g\) is even. For a genuine disk-set exchange the realized negative involution has exactly two fixed points, both on \(S\); its actual surface quotient has genus \(g/2\). These order-two conclusions need only the integral homology-sphere assumption.
* If \(Q\) is additionally simply connected and irreducible and \(x\) interchanges actual disk sets at order \(2m>2\), \(Q\) is the independently known sphere. Thus for a hypothetical nonstandard irreducible simply connected source, no finite positive-surface bank swap of any order occurs at odd genus.

This is the complementary sign case to the [actual higher cyclic bank swap](poincare-r03-an-actual-higher-order-cyclic-bank-swap-has-an-exact-quotient-genus-and-bockstein-parity-register.md), whose surface class reverses orientation but whose ambient action is positive. Here neither an actual bank swap nor a symmetry of an arbitrary given splitting is asserted to occur.

## 1. Actual finite negative swap on the marked source

The order of a genuine swapping class is even, since its action on the two distinct actual meridian sets induces the transposition. They are distinct because their integral meridian lattices are transverse in a homology sphere. Choose the common periodic representative group \(F=\langle s\rangle\) of order \(2m\) on the given actual \(S\) by [Kerckhoff, Theorem 5, p. 235](https://people.math.harvard.edu/~ctm/home/text/others/kerckhoff/nielsen/nielsen.pdf#page=2). All of its surface isometries are positive. The index-two subgroup \(H=\langle s^2\rangle\) preserves each actual disk set. Give the actual \(A\) an \(H\)-action with this *exact* boundary restriction, using the genuine invariant simple-family, disk-tube and ball-orbit construction of [the finite common-bank action theorem, §1](poincare-r03-every-actual-finite-bank-preserving-heegaard-subgroup-over-a-nonstandard-simply-connected-source-is-free-and-has-no-elementary-abelian-rank-two-subgroup.md), or the trivial action if \(m=1\). Write \(A_0\) for this rel-boundary marked bank model.

Induce \(F\times_H A_0\), using the relation \((ak,z)\sim(a,kz)\) and the left group action, exactly as in the earlier marked higher-order swap construction. It consists of two actual handlebodies. On their boundaries identify \([a,z]\) with the actual \(a(z)\in S\); then glue those two boundaries by equality in the given \(S\). Orient the copy with coset \(H\) as \(A_0\) and the copy with coset \(sH\) oppositely. Indeed the actual map \(s:\partial A\to\partial B\) now reverses their induced boundary orientations (it preserves the single common-surface orientation). The true disk-set exchange extends \(s\) to an ordinary orientation-reversing map \(A_0\to B\) by matching actual complete disks and the known disk-cut balls, as in the earlier swap proof. Thus the two copies identify respectively with the original \(A,B\), retaining the actual old shared boundary when they are glued by the specified equality. The left \(F\)-action respects this gluing by equivariance of the boundary map. Its even powers preserve each oriented bank; its odd powers exchange copies of opposite orientations by positive copy-coordinate maps, hence reverse the original ambient orientation. In the actual common normal collar this has the same sign: the surface map is positive and an odd power reverses the normal coordinate. The product collars give a genuine smooth action on a marked model of the original \(Q\). The action is faithful because that was the order on \(S\).

If \(Q\) is simply connected and irreducible and \(m>1\), the actual negative generator has a fixed point by the ordinary Lefschetz number \(2\) on this closed integral homology sphere. Its nonidentity square is a positive finite symmetry and fixes that same point. The actual positive nonfree cyclic action on the simply connected irreducible original \(Q\) now recognizes it by the pre-Poincaré [Boileau–Porti 1998 Corollary 1](https://arxiv.org/pdf/math/9805073#page=3): there are no incompressible tori, so it is geometric, hence spherical by compactness and simple connectivity. This uses only that actual square action, with its real fixed point. It is not a general recognition theorem without the supplied class.

## 2. Exact integral lattice parity at order two

Let \(\mathcal L_A,\mathcal L_B\) be the two actual meridian lattices in \(H_1(S;\mathbb Z)\). By the Mayer–Vietoris sequence for the integral homology sphere they are primitive complementary Lagrangians, with their cross pairing unimodular. Choose dual integral bases in them, so the full symplectic matrix is
\[
                    J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}.
\]
Since the orientation-preserving surface map \(x\) exchanges these lattices, its symplectic action has block form
\[
                    M=\begin{pmatrix}0&C\\D&0\end{pmatrix},
                    \quad C,D\in\operatorname{GL}_g(\mathbb Z).
\]
When \(x^2=1\), \(M^2=I\) gives \(D=C^{-1}\). The symplectic identity \(M^tJM=J\) reads \(D^t C=-I\) and \(C^tD=-I\). Substitution yields \(C^t C^{-1}=-I\), or
\[
                                C^t=-C.
\]
An invertible skew-symmetric integral matrix has even size (for odd size \(\det C=\det C^t=\det(-C)=-\det C\), impossible for determinant \(\pm1\)). Thus \(g\) is even. This calculation uses only the actual homology lattices, not a periodic extension or an assumption of simple connectivity.

For an actual disk-set swap at order two, the genuine modeled involution of §1 exchanges the bank interiors, so every fixed point lies on the original \(S\). Its surface involution is nonidentity, positive, and periodic; every surface fixed point is isolated, of local index \(+1\). The matrix \(M\) has trace zero by its off-diagonal form. The actual surface Lefschetz number is therefore \(2-\operatorname{tr}M=2\), proving exactly two actual fixed points, both on \(S\), and no other fixed points in \(Q\). The local three-dimensional model is the central inversion, since the tangent plane at each is rotated by \(\pi\) and the normal direction is reversed. On the original actual surface quotient, Riemann–Hurwitz for these two genuine branch points gives
\[
              2-2g=2(2-2h)-2,\qquad h=g/2.
\]
This is a genuine genus register for the supplied involution and an independent check of the parity. Combining with the higher-order recognition above proves the stated odd-genus nonstandard obstruction for this opposite-sign bank swap. \(\square\)
