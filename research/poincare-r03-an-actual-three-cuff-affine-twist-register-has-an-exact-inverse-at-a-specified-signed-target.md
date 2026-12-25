# An actual three-cuff affine twist register has an exact inverse at a specified signed target

Keep a supplied three-cuff twist register with its true marked retained \(2\times2\) signed matrix \(M_0\) at a fixed actual phase reference. Suppose its actual affine update is
\[
 M(n)=M_0+\sum_{i=0}^2 n_i u_i v_i^{\mathsf T},\qquad
 u_i,v_i\in\mathbb Z^2,\quad
 \sum_i u_i=\sum_i v_i=0 .
\]
Here \(n_i\) are the three integral twist exponents of the actual oriented annular cuffs, and the two vector assignments are expressed in their unchanged marked retained disk bases. These are exactly the update and signed cuff-sum conditions of the [true three-collar mixed-coefficient register](poincare-r03-three-actual-theta-collar-twists-have-one-common-signed-mixed-determinant-coefficient.md). Fix a specified signed target matrix \(M_*\). The following is an exact inverse for the **signed phase equation**, not geometric realization of that signed matrix.

## 1. Both true cuff lists have rank two

Set \(D=M_*-M_0\), \(U=[u_1\ u_2]\) and \(V=[v_1\ v_2]\). Both \(U,V\) are invertible over \(\mathbb Q\): any linear dependency of the second and third entries forces all three cuff vectors to span at most a line by their actual sum condition. Then compute
\[
 X=U^{-1} D V^{-\mathsf T}.
\]
The target is represented by an integral phase if and only if \(X\) is an integral symmetric matrix. If it is, the only possible phase is
\[
 n_0=X_{12},\qquad n_1=X_{11}-X_{12},\qquad n_2=X_{22}-X_{12}.
\]
Indeed \(U^{-1}u_1,V^{-1}v_1\) are the first unit vector, \(U^{-1}u_2,V^{-1}v_2\) the second, and \(U^{-1}u_0=V^{-1}v_0=(-1,-1)^{\mathsf T}\). Thus the transformed actual update is exactly
\[
 \begin{pmatrix}n_0+n_1&n_0\\n_0&n_0+n_2\end{pmatrix}.
\]
This also proves that the three actual affine direction columns are independent in this branch. The inverse can be tested without a floating computation: use \(\operatorname{adj}(U)D\operatorname{adj}(V)^{\mathsf T}\) and the signed integer divisor \((\det U)(\det V)\).

## 2. Any rank, with a supplied actual weighted bound

Put the four signed cells in a fixed order and flatten the three outer-product matrices to the three columns of an integer \(4\times3\) matrix \(L\). The signed equation is \(L n=\operatorname{vec}(D)\). Suppose an actual application supplies an independently verified weighted box
\[
 \sum_{i=0}^2 h_i\max(0,|n_i|-D_i)\le B,
 \qquad h_i\in\mathbb Z_{>0},\quad D_i\in\mathbb Z_{\ge0}.
\]
Here the \(D_i\) are box parameters, not entries of the target difference. Choose any nonzero minor of maximal order \(r\) of \(L\), using its row and column indices as pivots. In rank zero use the empty minor, of determinant one.

Enumerate just the nonpivot coordinates with integral values in their weighted intervals. In order, their current range is
\[
 |n_i|\le D_i+\left\lfloor \frac{B-\text{weight already used}}{h_i}\right\rfloor .
\]
Every solution inside the box reaches one such choice. For that choice, solve the pivot rows for the pivot coordinates over \(\mathbb Q\) using that very nonzero determinant. Discard a nonintegral result. Check all four signed equations and the remaining total weighted bound. This yields precisely the integral phases in the box with the given signed target, since the pivot variables are unique for each enumerated nonpivot tuple and conversely every retained tuple satisfies the same original equations and bound. In rank zero the same test enforces that the entire target difference vanishes.

In particular a finite true signed target list may be inverted directly instead of using a determinant scan of all three exponents. This procedure has no dependence on diagram realization, a change of actual cap generator, or the source of the physical weighted bound. Return-contact lower bounds, geometric signed and unsigned tests in actual gauges, and chronology must still be verified by the application.
