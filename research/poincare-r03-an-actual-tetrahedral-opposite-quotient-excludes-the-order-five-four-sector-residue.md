# An actual tetrahedral opposite quotient excludes the order-five four-sector residue

Keep the actual [order-five signed four-sector quotient](poincare-r03-a-noncyclic-opposite-cap-leaves-only-the-actual-order-five-primitive-lens-bank.md) with the two true directed other-bank generators \(b,d\):
\[
              L=(C_5*B)/\langle\!\langle x b x^2 d\rangle\!\rangle .
\]
If the opposite auxiliary has a surjection \(B\to A_4\), then this actual \(L\) has a nontrivial finite image. Consequently the original restoration is not simply connected. The argument uses the precise ordered images of \(b,d\), not a choice of a more convenient opposite pair. There is no assumption that \(B\) itself is finite or tetrahedral.

## 1. Enumerate the actual tetrahedral pair types

Write \(b_0,d_0\) for the ordered images in \(A_4\). They generate the whole \(A_4\), since the actual \(b,d\) generate \(B\). Also \(b_0+d_0\) generates \(A_4^{\rm ab}=C_3\), because the actual original knot meridian generates the cyclic homology of the alternate fill and its projection to the true opposite abelianization is the sum of these two named sectors. Neither image is trivial. The nontrivial tetrahedral rotation orders are two and three, and all elements of order two lie in the normal Klein four group. Thus either exactly one has order two, or both have order three and their images in \(C_3\) agree (if they were opposite the sum would vanish). Both order two cannot generate \(A_4\).

If the orders are three and two, the product is in a nonzero \(C_3\) coset and has order three. Thus the ordered pair satisfies, and generates the finite spherical triangle presentation with orders \(3,2,3\), or \(2,3,3\) if exchanged. These triangle groups are \(A_4\) of order \(12\); the actual maps onto \(A_4\) are isomorphisms. Hence there is exactly one identified type with each order of the two labels. If both orders are three with the same \(C_3\) residue, then \(b_0^{-1}d_0\) is a nontrivial Klein four element, of order two (equality \(b_0=d_0\) would make the pair cyclic). These are exactly the spherical triangle relations with orders \(3,3,2\) on \(b_0^{-1},d_0\), so again the actual generating marked \(A_4\) is the whole corresponding presentation. This exhausts the eligible ordered markings. Inverting a letter here specifies which presentation is used; the original sector word retains its prescribed letters and signs.

## 2. Check a finite witness on each eligible ordered marking

Use permutation composition rightmost first. For the first two order types, put
\[
             C=(234),\qquad D=(12)(34)\qquad\text{in } A_5 .
\]
They generate the tetrahedral subgroup fixing \(5\). The explicit witnesses for \((b_0,d_0)=(C,D)\) and \((D,C)\) are respectively
\[
                  x=(13245),\qquad x=(15324).
\]
Each displayed \(x\) has order five. In the first case direct composition gives \(x C x^2=D\); in the second it gives \(x D x^2=C^{-1}=(243)\). Therefore in each actual label order \(x b_0 x^2 d_0=1\).

For the last ordered pair use \(\operatorname{PSL}_2(\mathbb F_{11})\). Take the following determinant-one matrices, where \(U,V,X\) represent \(b_0,d_0,x\), respectively:
\[
 U=\begin{pmatrix}0&1\\10&1\end{pmatrix},\qquad
 V=\begin{pmatrix}1&5\\6&9\end{pmatrix},\qquad
 X=\begin{pmatrix}5&3\\0&9\end{pmatrix}.
\]
Residues throughout are modulo \(11\). Direct multiplication gives
\[
 U^3=-I,\quad V^3=I,\quad
 U^{-1}V=\begin{pmatrix}6&7\\1&5\end{pmatrix},\quad
 (U^{-1}V)^2=-I,\quad X^5=I,\quad X U X^2 V=-I .
\]
The four matrices \(U,V,U^{-1}V,X\) are nonscalar, so their projective orders are respectively \(3,3,2,5\). Thus the true last ordered tetrahedral presentation maps to this target with the specified generator images, and \(X\) supplies the remaining \(C_5\) generator while satisfying the literal four-sector relation. Each of the three cases therefore gives an actual homomorphism on \(L\), after composing the other factor with its supplied tetrahedral quotient. The order-five image is nontrivial. This computation excludes a tetrahedral opposite quotient in this branch, not all finite opposite auxiliaries or all possible charts.
