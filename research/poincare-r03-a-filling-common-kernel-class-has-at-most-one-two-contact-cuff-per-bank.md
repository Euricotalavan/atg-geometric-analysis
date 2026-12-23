# A filling common-kernel class has at most one two-contact cuff per bank

In a genuine distance-at-least-three genus-\(g\) splitting of an integral homology sphere, fix any nontrivial actual common-kernel class \(c\). For either named actual bank \(H\), there is at most one unoriented essential simple curve class \(b\) with \(i(c,b)=2\) for which the [actual arbitrary-two-contact theorem](poincare-r03-an-arbitrary-actual-two-contact-curve-forces-one-whole-twisted-bank-at-high-distance.md) assigns the genuine whole twisted interval bundle to \(H\). In particular there are at most two such curves total, before any exclusion of the opposite-bank dihedral locus. This uses no closed recognition and does not make a claim about two-contact curves for different supplied kernel classes.

## 1. Same-bank reflections differ on homology by an actual shear

Suppose two actual cuffs \(b_1,b_2\) are assigned to the **same** bank \(H\). Each gives a real fibre flip \(r_i\) on the true common surface, orientation reversing and reversing the supplied oriented \(c\) class, by [the original two-contact count](poincare-r03-a-filling-common-kernel-class-has-at-most-four-g-plus-two-actual-two-contact-curves.md), §1. In particular the marked product \(r_1r_2\) belongs to the finite orientation-preserving stabilizer of the oriented \(c\) class, as proved in that note, §3. If there are two \(b_i\), that argument already also shows that \(c\) is primitive; no new representative is used.

Let \(L=\ker(H_1(\Sigma;\mathbb Z)\to H_1(H;\mathbb Z))\) be the one actual primitive Lagrangian of this *same* bank. Each map \(R_i=(r_i)_*\) is the identity modulo \(L\): the actual boundary-to-base projection of its own geometric interval-bundle description is unchanged by that flip, and the projection induces the precise original bank homology map up to an isomorphism of its target. Also \(R_i\) preserves \(L\). For \(x\in L\), \(R_i y-y\in L\) and \(L\) is isotropic, so
\[
 \omega(R_i x,y)=\omega(R_i x,R_i y)=-\omega(x,y)\qquad(y\in H_1(\Sigma;\mathbb Z)).
\]
The original surface intersection form is nondegenerate; hence \(R_i|_L=-I\). In any chosen integral complementary summand (for instance the other original Lagrangian) the matrices and their product therefore have the forms
\[
 R_i=\begin{pmatrix}-I&U_i\\0&I\end{pmatrix},
 \qquad R_1R_2=\begin{pmatrix}I&U_1-U_2\\0&I\end{pmatrix}.
\]
A finite-order integral shear of this form is the identity, since its \(k\)-th power has off-diagonal block \(k(U_1-U_2)\). Thus the marked product acts trivially on the actual integral \(H_1\).

## 2. A finite oriented class cannot hide in that trivial action

Simultaneously realizing the finite orientation-preserving \(c\)-stabilizer by [Kerckhoff, Theorem 5, printed p. 235 / physical PDF p. 2](https://people.math.harvard.edu/~ctm/home/text/others/kerckhoff/nielsen/nielsen.pdf#page=2), the product is represented by a finite-order orientation-preserving isometry of a marked hyperbolic surface of genus at least two. If this isometry is nontrivial, any fixed point is isolated, with derivative a nonidentity rotation and local Lefschetz index \(+1\); otherwise it is fixed-point-free. But triviality on actual \(H_1\) gives Lefschetz number \(2-2g<0\), impossible in either case. It follows that the product is the identity mapping class, so \([r_1]=[r_2]\). The original count, §2, recovers each literal fixed cuff from the marked outer class of its reflection (the deck centralizers of its reversing order-two lifts), so \(b_1,b_2\) are isotopic. This proves one cuff per bank, using only actual bank homology, the actual \(c\) stabilization and the genuine cuff recovery.