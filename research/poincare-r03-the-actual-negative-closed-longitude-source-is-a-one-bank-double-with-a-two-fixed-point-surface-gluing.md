# The actual negative closed longitude source is a one-bank double with a two-fixed-point surface gluing

**R623 — a marked symmetric Heegaard diagram of the same original source.** Retain the actual negative fibred dihedral-axis parent and its actual hyperbolic closed longitude bundle \(W_0\) with selected positive reflection \(\sigma\) and ordinary quotient the original oriented simply connected \(Q\). Then \(Q\) has a genuine model \(H\cup_a(-H)\), a double of one folded genus-\(g\) handlebody \(H\) glued along an actual positive involution \(a\) of its closed boundary \(F\) with exactly two fixed points. The model has an actual negative involution interchanging its two genuine banks and restricting on their actual splitting surface to \(a\); its entire fixed set is the two indicated points on that surface. These are new bank coordinates for the actual \(\sigma\)-quotient. We do not assume simultaneous conjugacy to the given negative parent action.

In oriented dual integral meridional bases for these actual two banks, the half monodromy \(D\) and the gluing action \(A=a_*\) have the exact register
\[
 A=\begin{pmatrix}0&P\\ P^{-1}&0\end{pmatrix},\qquad
 D=\begin{pmatrix}X P^{-1}&-P\\P^{-1}&0\end{pmatrix},
 \qquad P^T=-P,\quad P\in\operatorname{GL}_g(\mathbb Z),\quad X^T=X.
\]
The actual upper monodromy matrix is \(D^2\), and
\[
 \det(tI-D)=\det((t^2+1)I-tXP^{-1}),\qquad
 |\det(2P-X)|=1.
\]
In particular a meridian rim and its own mate under \(a\) cannot form a destabilizing once-intersection pair, even after arbitrary isotopy of the two rims, since their actual signed intersection is zero. This does not assert existence or nonexistence of a general weak pair.

## 1. The genuine folded model with one actual bank doubled

Use the exact closed marking of the [actual negative fibre algebra](poincare-r03-the-actual-fibred-negative-dihedral-axis-parent-has-a-marked-antisymplectic-square-root-and-a-symplectic-reversing-involution-of-its-fibre-monodromy.md), retained after capping its true fibre longitude. Thus the actual closed fibre mapping classes \(d,e,s\) of the marked negative-base-preserving lift, negative-base-reversing lift, and positive selected reflection, respectively, satisfy \(d^2=b,\ e^2=s^2=1,\ ed=s,\ ede=d^{-1}\), with \(b\) the actual upper closed monodromy. On the fibre, \(d,s\) reverse orientation and \(e\) preserves it. The positive class \(e\) has a genuine smooth order-two closed-surface representative with exactly two fixed points by the same marked theorem. The class \(ses=d^{-1}s\) satisfies \(s(ses)=es=d\); we use \(a\) for its chosen surface representative below and \(A\) for its homology matrix.

Choose a genuine smooth negative involution \(j\) representing \(s\) as in the [actual folded theorem](poincare-r03-the-actual-hyperbolic-closed-longitude-bundle-recovers-its-simply-connected-source-as-two-genuine-handlebody-banks.md) (the pseudo-Anosov closed axis supplies its periodic representative). Choose an actual smooth positive involution \(a\) representing \(ses\) by conjugating the genuine two-fixed-point representative of \(e\) by \(j\). These are actual maps on the same marked closed fibre; no assumption is made that they generate a finite surface group. Use the smooth bundle representative
\[
 \beta=(ja)^2,\qquad [x,t+1]=[\beta x,t].
\]
It represents exactly the actual class \(b=d^2\). Since \(j^2=a^2=1\), \(j\beta j=\beta^{-1}\) holds pointwise, so \(S([x,t])=[jx,-t]\) is an actual positive smooth bundle reversal. Its endpoint maps at \(0,1/2\) are exactly
\[
 j,\qquad \beta^{-1}j=aja.
\]
The genuine conjugacy argument of the actual folded theorem applies to this choice of representatives: \(S\) has the actual outer action of \(\sigma\), since both reverse the base, restrict to \(s\), and an automorphism of the bundle group fixing the centreless fibre group pointwise and its primitive base character is the identity. Its genuine fixed point follows by lifting the order-two outer representative with a fixed point of the original \(\sigma\), exactly as in the folded theorem. The nonfree positive hyperbolic realization and marked Mostow conjugacy there then identify this actual model with the supplied \(\sigma\)-action, with its original \(Q\). This step uses only the positive involutions. In particular \(j\) and \(aja\) have one genuine fixed oval each, and their genuine ordinary folded banks are handlebodies.

In the actual interval fold for this model, \([0,1/2]\) with a reflected fibre at each end, the formula
\[
                         (x,t)\longmapsto(ax,1/2-t)
\]
induces an involution of the ordinary quotient, because \(a\) conjugates its two actual endpoint maps. It exchanges the two banks split at \(t=1/4\). On that true middle \(F\) it is precisely \(a\), and there are no fixed points away from this level. Its ambient sign is negative, because \(a\) is positive on the fibre and the interval direction reverses. Its two fixed points have local differential \(-I_3\), since the positive nontrivial surface involution acts as a half-turn in each true fixed-point disk. In the folded branch charts the formula is smooth in compatible ordinary coordinates (it acts between conjugate half-turn quotient product charts). Identifying the second bank with the first by this true exchange makes the two copies oppositely oriented; on their common original boundary the marking identification between copies is exactly \(a\), producing the asserted \(H\cup_a(-H)\) diagram.

## 2. Genuine half-monodromy matrix and the symmetric disk constraint

For this actual diagram let \(L_0,L_1\) be the two meridional lattices on \(F\). They are complementary integral Lagrangians by actual Mayer–Vietoris for the integral homology sphere \(Q\), and we choose an integral basis of \(L_0\) and its actual symplectic dual basis of \(L_1\), so the intersection form is \(\left(\begin{smallmatrix}0&I\\-I&0\end{smallmatrix}\right)\). The bank exchange \(a\) interchanges those two lattices. Its square being one, its two off-diagonal blocks are \(P,P^{-1}\), where \(P\) is integral unimodular. Preservation of the actual intersection form gives \(-(P^{-1})^TP=I\), equivalently \(P^T=-P\). In particular \(g\) is even and \(\det P=1\) by the integral skew-symmetric determinant formula.

The genuine fold reflection \(j\) acts as identity on the quotient by \(L_0\) and as \(-I\) on \(L_0\) by anti-symplecticity, as in the [actual integral product theorem](poincare-r03-the-two-actual-folded-handlebody-banks-have-disk-busting-two-contact-rims-and-an-exact-integral-product-monodromy-register.md). Its integral matrix is consequently \(\left(\begin{smallmatrix}-I&X\\0&I\end{smallmatrix}\right)\) with \(X\) symmetric, again by anti-symplecticity. Multiplying by the real gluing action \(A\) gives the stated matrix of \(ja\), representing the genuine marked \(d\). The characteristic identity follows by the Schur determinant with lower block \(tI\). Evaluating at \(t=\pm1\) in even \(g\) gives \(\det(I-D)=\det(2P-X)\), \(\det(I+D)=\det(2P+X)\). The two determinants agree by transposition and even dimension. Thus \(\det(I-D^2)=\det(2P-X)^2\); the actual closed bundle has \(H_1(W_0;\mathbb Z)=\mathbb Z\), so its genuine Wang determinant is a unit and \(|\det(2P-X)|=1\).

Finally for any \(x\in H_1(F;\mathbb Z)\), the positive symplectic involution \(A\) gives \(\omega(x,Ax)=\omega(Ax,A^2x)=-\omega(x,Ax)\), so this signed pairing is zero. If \(x\) is the carried class of a genuine meridian rim in the first bank, \(Ax\) is exactly the class of its actual exchanged meridian in the other bank. Their signed intersection is invariant under isotopy; geometrically one transverse crossing would have sign \(+1\) or \(-1\), impossible. This rules out only this particular symmetric once-intersection pattern; an asymmetric disk pair or an actual disjoint pair has not been excluded. \(\square\)
