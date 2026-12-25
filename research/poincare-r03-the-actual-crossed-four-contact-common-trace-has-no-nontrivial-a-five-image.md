# The actual crossed four-contact common trace has no nontrivial A5 image

Supply the [genuine shared coherent nonplanar four-contact zero rejoin](poincare-r03-the-actual-shared-coherent-nonplanar-four-contact-zero-filling-has-a-two-cable-jsj-cycle.md) and the [actual old cap-point trail marking](poincare-r03-the-actual-c-cap-point-trail-marks-the-old-meridian-in-a-shared-coherent-four-contact-zero-rejoin.md). Let \(Y\) be the original actual integral homology sphere and \(c\) its specified cuff knot. Then the genuine common trace
\[
           Q=\pi_1(Y_0(c))/\langle\!\langle\mu\rangle\!\rangle
              =\pi_1(Y)/\langle\!\langle c\rangle\!\rangle
\]
has no nontrivial homomorphism to \(A_5\). In particular any nontrivial \(A_5\) representation of the **original** group must send the genuine cuff to a nonidentity element. The assertion is about this marked quotient, not a claim of triviality, or of a finite or infinite original group. It works for every correcting word allowed by the true cap-point path, without bounding it or assigning it to a preferred face.

## 1. The actual signed relations survive an arbitrary correcting conjugation

In the genuine cable-layer marking let \(X=x^2,\ Z=z^2,\ U=X^{-1}z,\ V=xZ^{-1}\). The layer has relation \([X,Z]=1\) and marked lower and upper ordered fibre-section bases \((Z,U),(X,V)\). Write the actual lower-to-upper gluing in these bases as
\[
 G=\begin{pmatrix}a&c'\\ b&d\end{pmatrix},\qquad \det G=-1,\qquad
 \delta=8+4c'+2(d-a)+3b=\pm1.
\]
The sign and unit condition are the actual orientation and integral homology calculation in the cited rejoin, not new choices of matrix. The two peripheral relations after killing the true meridian are
\[
       \omega^{-1}Z\omega=X^a V^b,\qquad
       \omega^{-1}U\omega=X^{c'} V^d
\]
for one correcting word \(\omega\) in the layer group. Indeed the actual old core has the word \(u t\) in the upper-to-lower HNN convention; replacing \(t\) by \(u^{-1}\) and using the lower-to-upper map gives these two equations. The separately based lower and upper inclusions may differ from the fixed layer basis by one conjugation on each side. Absorbing both into \(\omega\) gives the displayed relations with a single common correction and the actual unchanged integer matrix. The identity defining \(Q\) follows also by killing the true meridian and preferred longitude together in the original exterior; the longitude after the meridional fill is the actual cuff core up to orientation. Thus \(Q\) is perfect, being a quotient of the group of the actual integral homology sphere.

Use the same lower-case symbols for images in \(A_5\). If one of \(x,z\) is the identity then the image is cyclic; if both are involutions it is dihedral, since their product generates a cyclic subgroup of index at most two. If neither is an involution or the identity, their orders are 3 or 5, so they are powers of their own squares. The commuting nontrivial squares then make the image abelian. A solvable image of a perfect group is trivial. It remains only to exclude one involution and one element of odd order \(n\in\{3,5\}\).

## 2. The odd-root and marked order-five comparisons

First let \(z\) be the involution, so \(Z=1\), \(V=x\). Write \(F=2a+b\) and \(E=2c'+d\). The two true relations give \(n\mid F\) and \(U=x^{-2}z\) conjugate to \(x^E\). Since \((F,E)=(2,1)G\) is a primitive integer row, \(E\) is a unit modulo \(n\); in particular \(U\) has order \(n\). If \(n=3\) this is \(U=xz\). Two such permutations of orders 3 and 2 with product of order 3 have a common fixed symbol: normalize the 3-cycle to \((0\,1\,2)\). If the involution fixes a symbol in \(\{0,1,2\}\), use powers of that 3-cycle to take the fixed symbol to 0. Its three choices on the others, \((1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\), give product orders \(2,5,5\). Otherwise the involution fixes a symbol already fixed by the 3-cycle. Thus the generated group in the order-three case is contained in the solvable point stabilizer \(A_4\).

For \(n=5\), work modulo 5. The primitivity equation \(F=0\) and \(\det G=-1\) give \(b=-2a\) and \(aE=-1\). Also \(\delta=8+2E-8a\). Multiplying this identity by \(a\) yields
\[
                       8a^2+(\delta-8)a+2=0.
\]
At \(\delta=-1\) the discriminant is 17, a nonsquare modulo 5. At \(\delta=1\) the discriminant is \(-15\), so \(a=2\) and \(E=2\) modulo 5. Hence the required conjugacy is to \(x^2\). But whenever \(x^{-2}z\) has order 5 it is in the \(A_5\) conjugacy class of \(x\), not \(x^2\). To see this, relabel in \(S_5\) so that \(x=(0\,1\,2\,3\,4)\). Conjugate by a power of \(x\) so the involution fixes 0. The three respective involutions \((1\,4)(2\,3),(1\,3)(2\,4),(1\,2)(3\,4)\) give products \(x^{-2}z\) of orders \(2,3,5\); in the last case the product is the cycle \((0\,3\,2\,4\,1)\). Its conjugator from \(x\), with image list \((0,3,2,4,1)\), is even. A conjugator from \(x\) to \(x^2\) has image list \((0,2,4,1,3)\), which is odd, and every other such conjugator differs by a power of \(x\), an even permutation. So the two \(A_5\)-classes really differ, regardless of which relabeling normalized \(x\).

Now let \(x\) be the involution and \(z\) have odd order \(n\). Thus \(X=1,\ U=z\); the relations say that one conjugation takes \((z^2,z)\) to \((V^b,V^d)\). As \(\gcd(b,d)=1\), \(V\) has order \(n\), \(b=2d\) modulo \(n\), and \(V\) is conjugate to \(z^{d^{-1}}\) modulo that order. The actual word \(V=xz^{-2}\) is conjugate to \(z^{-2}x\), so the product tests are exactly those just used. For \(n=3\) the image is again solvable. For \(n=5\), put \(L=a-2c'\). Then \(Ld=-1\) and \(\delta=8-2L+8d\) modulo 5, giving
\[
                       8d^2+(8-\delta)d+2=0.
\]
The same discriminants leave only \(\delta=1,\ d=3\), so \(d^{-1}=2\). This would make \(V\) conjugate to \(z^2\), whereas its order-five word is in the class of \(z\). Both remaining branches are impossible.

The [standalone exact replay](poincare-r03-actual-crossed-four-contact-a-five-trace-replay.js) independently enumerates all 60 even permutations, all 15 involutions for each chosen odd root, and the full mod-5 determinant-and-unit table. For the order-five root the product orders \(2,3,5\) occur five times each, and every order-five product is in the class of the original root. For the order-three root the product orders \(2,3,5\) occur \(3,6,6\) times respectively, with a common fixed symbol in all six order-three products. Each marked mod-5 branch has precisely five rows with \(\delta=1\) and none with \(\delta=-1\); the forced residues are as in the proof. This is a check of the finite local arithmetic, not a census of actual rejoin maps or of original groups.
