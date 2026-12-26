# A genuine numerator-two minimum torus cannot have two cuff-crossing rims on a sutured annulus

**R565 — actual two-page handlebody comparison.** In the genuine size-three same-corner \(X_q=E_Y(c)(2\mu+q\lambda)\), \(q\) odd, supply an actual embedded essential torus in positive minimum position with the true deep \(\Sigma\). No one of its actual \(W\) cut annuli has two genuine rims of positive geometric \(c\)-contact. The proof uses the signed actual page matrix at both \(1\) and \(-1\), and an actual annular collar-parallelism on the sutured side. It does not by itself classify the \(c\)-disjoint tori.

## 1. The actual two-page register determines the true rims

Use the [genuine coherent page matching, §1](poincare-r03-a-genuine-numerator-two-minimum-torus-cannot-change-between-cuff-crossing-and-cuff-disjoint-rims.md#1-the-genuine-crossing-rim-has-an-exact-signed-page-match). Both claimed crossing rims each have genuine \(c\)-contact two and primitive integral vectors on each of the actual punctured pages. Orient the two rims coherently along their true \(W\) annulus. Give them coordinates \((x_+,x_-)\) and \((y_+,y_-)\) in the actual \(H_1(\Sigma)=H_1(Q_+)\oplus H_1(Q_-)\). The complementary matching at either rim gives
\[
                      A_+x_+=A_-x_-,\qquad A_+y_+=A_-y_-.
\]
These equalities are independent of which of the two orientations of each rim was first used in the complementary comparison. On the true \(W\) side, coherently oriented boundary loops have the same actual homology, giving
\[
                      B_+x_++B_-x_-=B_+y_++B_-y_- .
\]
For \(\Delta_i=x_i-y_i\), these three relations say exactly
\[
 \begin{pmatrix}A_+&A_-\\-B_+&+B_-\end{pmatrix}
 \binom{\Delta_+}{-\Delta_-}=0.
\]
The displayed matrix is the true marked \(M(-1)\) of the [actual two-page Alexander theorem](poincare-r03-the-actual-same-corner-two-page-alexander-matrix-detects-its-casson-coefficient-and-the-zero-case.md#1-actual-pages-bridge-degree-and-the-alexander-matrix). In that same normalization
\[
        \det M(t)=t\det M(1)\Delta_c(t),\qquad
        \Delta_c(-1)=1-4a_c\ne0,\qquad \det M(1)=\pm1 .
\]
Thus \(M(-1)\) is invertible over \(\mathbb Q\), and the actual primitive page coordinates agree with sign: \(x_i=y_i\).

The two actual disjoint page arcs on either genuine \(Q_i\) are parallel: cutting on one essential arc gives an actual annulus, in which a disjoint essential nonparallel arc would have to span and hence would give determinant of absolute value one for the two primitive closure vectors, as in the [genuine punctured-page arc proof](poincare-r03-every-actual-numerator-two-cuff-crossing-annulus-has-parallel-page-arcs-of-exact-page-index-divisibility.md#2-full-divisibility-and-the-true-parallel-arc-geometry). The determinant here is zero. In each true punctured page there is then a genuine nonperipheral essential circle off both actual arcs: take the core of the cut annulus off its boundary-parallel copies of the other arc. Deleting thin annular neighborhoods of these two real circles leaves a connected actual four-holed sphere containing both rim curves and the actual cuff \(c\), obtained by gluing the resulting two pairs of pants across their true \(c\) boundary. Neither rim is a peripheral curve of that sphere, since every true peripheral class is disjointable from \(c\) in the actual \(\Sigma\). Both are essential because they were genuine injected torus rims. Two disjoint essential nonperipheral circles in a four-holed sphere are parallel: cutting on one separates the sphere into pairs of pants, where the other has to be a genuine boundary-parallel curve and cannot be parallel to an original boundary. Hence the supplied rims are in the same actual isotopy class on \(\Sigma\).

## 2. The actual primitive mod-two image precludes an annular root

At least one true geometric bridge contact of this common rim class is positive. Otherwise each signed bridge coefficient is zero, so the two primitive page vectors are \(x_i=\pm f_i\). The real \(A_+\) and \(A_-\) equality would make the true Near determinant \(\det(A_+f_+,A_-f_-)\) vanish, which is impossible by the genuine cap.

The integral vector \((x_+,-x_-)\) is primitive since either actual page vector is primitive. The real unimodular map \(M(1)\) sends it to
\[
                 \bigl(0,\; -B_+x_++B_-x_-\bigr).
\]
Thus the displayed \(W\)-vector is primitive in its true \(\mathbb Z^2\), and its mod-two reduction is nonzero. That is also the mod-two reduction of the actual genuine rim class \(B_+x_++B_-x_-\) in \(W\). The [marked W root theorem](poincare-r03-an-actual-bridge-crossing-same-corner-boundary-rim-can-have-only-a-square-root-in-the-sutured-side.md) now applies: the actual positive bridge contact allows only a square as proper power, and the actual nonzero mod-two class rules out even that square. By the same real marked theorem the incompressible \(W\) annulus with the two genuine parallel rims is boundary-parallel (true centralizer and relative annular isotopy). This contradicts minimality of the supplied torus. ∎
