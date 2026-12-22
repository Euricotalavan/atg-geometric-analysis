# Exact small hyperbolic affine circuits by one scalar warp

**Theorem.** Let \(d\ge 3\) and let \(x_0,\ldots,x_{d+1}\) be distinct vectors affinely spanning \(T_o\mathbb H^d\cong\mathbb R^d\) (curvature \(-1\)). Choose the unique nonzero affine dependence up to scalar:
\[
 \sum_i\lambda_i=0,\qquad \sum_i\lambda_i x_i=0,\qquad
 A=\sum_i\lambda_i x_ix_i^{\mathsf T}.
\]
Assume \(\operatorname{rank}A\ge2\). For every sufficiently small common \(\epsilon>0\), the full distance table of \(\exp_o(\epsilon x_i)\) embeds isometrically into one actual complete convex scalar warp over a Euclidean base. By the fixed-field R188 scalar-warp construction, it therefore has one compatible spectral price over each admitted finite prime field, with the audited finite-table field transfer. The threshold depends on the pattern. The matrix condition holds on an open dense set of such configurations. No assertion is made for \(\operatorname{rank}A\le1\), arbitrary larger menus, or a fixed-radius window.

## 1. The one lost squared-distance direction in Euclidean coordinates

Let \(m=\binom{d+2}{2}\) and \(\mathcal D=(|x_j-x_i|^2)_{i<j}\). The derivative in all positions has kernel precisely infinitesimal Euclidean rigid motions. To verify this, choose a \(d+1\)-site affinely independent simplex and subtract a constant velocity to fix its first site. Assign to its \(d\) independent edge vectors the corresponding relative velocity vectors using a linear map \(L\). The zero derivatives on its radial and mutual edges imply
\[
 \langle u_i,Lu_i\rangle=0,\qquad
 \langle u_i,Lu_j\rangle+\langle u_j,Lu_i\rangle=0,
\]
so \(L\) is skew. Subtract its velocity field; the simplex is now stationary. For the remaining site its velocity is orthogonal to every vector joining it to a simplex vertex, hence is zero since their differences span. Thus the rank is
\[
 d(d+2)-d(d+1)/2=m-1.
\]
On edge vectors use the stress functional \(\mathcal L E=\sum_{i,j}\lambda_i\lambda_j E_{ij}\) (symmetric array, diagonal zero). This functional annihilates the derivative: expand \(\mathcal L(2\langle x_j-x_i,\dot x_j-\dot x_i\rangle)\) and use the two affine-dependence identities. It is nonzero: distinct sites preclude a dependence supported on just two labels. Therefore the derivative image is exactly \(\ker\mathcal L\). Remove one edge \(ij\) with \(\lambda_i\lambda_j\ne0\); the other \(m-1\) rows, restricted to a linear transversal of Euclidean motion velocities, have an invertible derivative.

## 2. Hyperbolic stress and scalar-warp stress

Identify the fixed Euclidean coordinate frame in the tangent space. Normalize physical positions by \(\epsilon\). For \(\epsilon\ne0\) the hyperbolic squared target rows divided by \(\epsilon^2\) extend smoothly and evenly across zero. The hyperbolic cosine law and the analytic inverse to \(u\mapsto\cosh\sqrt{u}-1\) at zero give
\[
 \frac{d_{\mathbb H}(\exp_o(\epsilon x_i),\exp_o(\epsilon x_j))^2}{\epsilon^2}
 =|x_i-x_j|^2+\frac{\epsilon^2}{3}
  \bigl(|x_i|^2|x_j|^2-\langle x_i,x_j\rangle^2\bigr)+O(\epsilon^4).
\]
The expression is valid when one \(x_i=0\) by the regular \(\sinh r/r\) function. Applying \(\mathcal L\) to the second coefficient gives \(T/3\), where
\[
 S=(\operatorname{tr}A)A-A^2,\qquad
 T=\operatorname{tr}S=(\operatorname{tr}A)^2-\operatorname{tr}(A^2).
\]

Choose a unit vertical direction \(n\) and \(\gamma>0\). In the fixed coordinates the normalized scalar-warp metric is
\[
 g_{\epsilon,\gamma,n}=|dX|^2+
 \bigl[(1+\tfrac{\epsilon^2\gamma}{2}|\pi_{n^\perp}X|^2)^2-1\bigr]\,\langle n,dX\rangle^2 .
\]
It is complete smooth Hadamard for these parameters: this is a convex positive scalar warp with lower bound \(1\) in its own axes. Label endpoints initially at the fixed \(x_i\); write \(x_i=(y_i,z_i)\) in the \(n^\perp\oplus\mathbb R n\) splitting. First variation of the energy at the true limiting Euclidean chord gives the \(\epsilon^2\) coefficient of its squared distance in the normalized metric:
\[
 \frac{\gamma}{3}(z_j-z_i)^2
 (|y_i|^2+\langle y_i,y_j\rangle+|y_j|^2).
\]
The endpoints are fixed for this calculation, so no endpoint term appears. If endpoint positions subsequently vary by \(O(\epsilon^2)\), their additional \(\epsilon^2\) term is in the image of the Euclidean derivative, hence annihilated by \(\mathcal L\).

Write \(A\) in \(n^\perp\oplus\mathbb R n\) as \(\begin{pmatrix}C & c\\ c^{\mathsf T}&a\end{pmatrix}\). Expanding the displayed chord coefficient in the stress leaves exactly two terms: \(2a\operatorname{tr}C\) from the opposite \(z^2|y|^2\) terms, and \(-2|c|^2\) from the \(-2z_i z_j\langle y_i,y_j\rangle\) term. All others vanish by \(\sum\lambda_i=0\) or \(\sum\lambda_i (y_i,z_i)=0\). Thus the scalar-warp stressed coefficient is
\[
 \frac{\gamma}{3}L(n),\qquad L(n)=2(a\operatorname{tr}C-|c|^2)=2n^{\mathsf T} S n .
\]

## 3. Choose one strictly physical warp parameter

If \(T\ne0\), the spherical average \( \int L(n)\,d\sigma(n)=2T/d\) (probability sphere measure). Choose a fixed unit \(n\) with \(L(n)\) the same strict sign as \(T\). Then \(\gamma_0=T/L(n)>0\) and the stressed coefficient \(\gamma L(n)-T\) has nonzero derivative in \(\gamma\).

If \(T=0\), the rank assumption still gives \(S\ne0\): diagonalize \(A\); if \(S=0\), all its nonzero eigenvalues must equal \(\operatorname{tr}A\), forcing rank one when that trace is nonzero, and rank zero otherwise. Thus trace-zero \(S\ne0\) has a positive and a negative eigenvalue. On the circle of their eigenvectors choose a mixed unit \(n_0\) with \(n_0^{\mathsf T}S n_0=0\); its angular derivative is nonzero since both components are nonzero and the eigenvalues have opposite signs. Fix \(\gamma=1\) and use this local angle as the one parameter. In either case denote the variable by \(t\), its base value by \(t_0\), and retain positivity of \(\gamma\) near \(t_0\).

## 4. Two local implicit function theorems give all exact rows

The genuine normalized warp squared distances of mutually distinct points are smooth jointly near \((\epsilon,t,X)=(0,t_0,(x_i))\). Indeed invert the smooth endpoint map in the initial velocity at the Euclidean chord, then use the complete Hadamard property to identify the found segment with the unique global minimizer. The metrics, as functions in fixed coordinates even when \(n\) varies, are smooth and even in \(\epsilon\). The normalized hyperbolic targets enjoy the same parity.

First solve the \(m-1\) retained rows for site corrections in the fixed linear transversal, by the nonsingular derivative in §1. These corrections are jointly smooth in \((\epsilon,t)\), vanish for \(\epsilon=0\) at each nearby \(t\), and are even in \(\epsilon\) by uniqueness. They are therefore \(O(\epsilon^2)\). Apply \(\mathcal L\) to the remaining error vector (all retained rows now vanish) and divide by \(\epsilon^2\). This extends smoothly at zero by the vanishing constant/linear terms, with value exactly \((\gamma(t)L(n(t))-T)/3\): the order-two endpoint corrections are killed by \(\mathcal L\). It has a simple root at \(t_0\) by §3. The second IFT supplies \(t(\epsilon)\), so the stressed row, and hence the unique removed actual wire, vanishes exactly.

Undo normalization by taking physical sites \(\epsilon X_i(\epsilon,t(\epsilon))\) in the scalar warp
\[
  F_{\epsilon}(y)=1+\gamma(t(\epsilon))|y|^2/2
\]
in the selected axes. No higher-order bumps are necessary for this one-stress case. The R188 admissibility proof uses genuine Euclidean convex epigraph attachments with fixed-field metric completion and therefore supplies a single common price on each resulting full target menu, not separate wire fits.

For genericity, use the signed maximal cofactors of the affine coordinate matrix as \(\lambda\) on the full-rank open set. They are polynomial in the coordinates; the exceptional rank condition is the joint vanishing of its \(2\times2\) minors in \(A\). It is a proper algebraic subset: use \(x_0=0\), the \(d\) standard basis vectors, and \(x_{d+1}=e_1+e_2\); then a nonzero dependence has \(A=e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T}\), which has rank two. The theorem addresses a complementary arbitrary-point regime to R188's independent radial axes and does not extend that theorem's bound to a fixed scale.
