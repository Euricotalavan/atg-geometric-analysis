# Positive affine-null Gram blocks for small hyperbolic configurations

This is a higher-corank finite realization criterion, using one actual convex scalar warp with extra Euclidean coordinates. For the **one-stress** \(d+2\)-site case use the sharper independently developed [R188 proof without extra dimensions](R188-exact-small-affine-circuit-hyperbolic-patterns-by-one-warp.md); §3 below is only an alternate consistency calculation, not a second principal theorem. The new content is the full \(q\)-dimensional nullspace criterion in §2, explicit open families with more than \(d+2\) marks in §5, and the limit of this criterion in §4.

## 1. Curvature coefficients in normalized physical Gram values

Choose a Euclidean unit vertical n and write \(x_i=(v_i,t_i)\) in its horizontal and vertical coordinates. Let Q be a positive definite form on the horizontal \(\mathbb R^{d-1}\), and take the actual scalar warp \(g_Q=|dx|^2+(1+Q(x)/2)^2 dz^2\) in dimension d. Its product with \(\mathbb R^q\) in new Euclidean directions is also an admissible scalar warp (join the added coordinates to the convex Euclidean base); the true separated-epigraph construction gives an actual compatible price.

For tangent columns \(y_i\) near the \(x_i\), mark actual \(\exp^{g_Q}_0(\epsilon y_i)\). R188's moving-endpoint energy calculation gives the normalized squared-distance coefficient \(\tfrac13 Q(t_j v_i-t_i v_j)\) at order \(\epsilon^2\), with the formula here evaluated at \(y_i,y_j\). The radial normalized squares are exactly \(\|y_i\|^2\) by unit arclength. In hyperbolic space the corresponding target coefficient is \(\tfrac13|x_i\wedge x_j|^2\) by the cosine law. The constant terms are the ordinary squared Euclidean differences. Both normalized distance formulas are smooth and even in \(\epsilon\) near zero (the scaled pure warp is \(1+\epsilon^2Q/2\), and the normalized hyperbolic squares come from the analytic cosh inverse at zero).

Use root \(x_0=0\) and form the symmetric distance Gram table on the other marks, by half the sum of their two radial squares minus their pair squared distance, always normalized by \(\epsilon^2\). In the two metrics its order-\(\epsilon^2\) coefficients at the fixed tangent pattern are \(-K_W/6\), \(-K_T/6\), with
\[
 (K_W)_{ij}=Q(t_jv_i-t_iv_j),\qquad (K_T)_{ij}=|x_i\wedge x_j|^2 .
\]
These are matrices on the finite marked tangent label set, not abstract covariance costs.

## 2. General strict residual criterion and actual implicit correction

Let there be \(d+q+1\) marks including 0, and arrange their tangent columns as \(X=[P,V]\) with \(P\) invertible \(d\times d\). Define the invertible label-coordinate transformation
\[
 T=\begin{pmatrix}I&-P^{-1}V\\0&I\end{pmatrix}, \qquad XT=[P,0].
\]
Let \(Z\) be its last q columns, representing the exact affine-nullspace of the tangent configuration after reinstating the coefficient at 0. Suppose the choice of n and Q gives
\[
 B_0:= \tfrac16 Z^{\mathsf T}(K_W-K_T)Z \quad\text{positive definite}. \tag{*}
\]
Then the small finite target embeds exactly.

To see this, replace the physical warped tangent inputs \(\epsilon x_i\) by \(\epsilon y_i\), where \(Y=X+\epsilon^2 L\), and parameterize \(LT=[P^{-\mathsf T}H,\ P^{-\mathsf T}U]\) with \(H\) symmetric and \(U\) arbitrary \(d\times q\). Give the marks separate Euclidean coordinates \(\epsilon^2[0,D]\), with \(D\) a symmetric \(q\times q\) matrix. These are actual marked points given by the warped exponential and the separate Euclidean positions. The Euclidean coordinates contribute \(\epsilon^2[0,D]^{\mathsf T}[0,D]\) to the normalized Gram exactly; no approximation of product distances is used. Take the normalized Gram difference from the target, conjugate by \(T\), and divide by \(\epsilon^2\). It extends smoothly to zero (constant terms agree, warped metric and marks after coordinate rescaling are even). At zero, its exact block expression is
\[
 \begin{pmatrix}2H&U\\U^{\mathsf T}&D^{\mathsf T}D\end{pmatrix}
 -\tfrac16 T^{\mathsf T}(K_W-K_T)T.
\]
Set \(H,U\) according to the first two target blocks and take \(D=B_0^{1/2}\) positive definite. The derivative at this zero is invertible: the first blocks have linear derivatives \(2\Delta H,\Delta U\), and the last has \(D\Delta D+\Delta D D\), invertible on symmetric matrices (diagonalize D; coefficient sums are positive). Hence one implicit solution preserves the entire Gram, i.e. all actual distance rows, for sufficiently small positive \(\epsilon\). All marks lie in a single fixed genuinely priced warped product, with the same price for all configurations placed there; no agreement of wire distances between different \(\epsilon\) labels was requested or inferred. Field transfer transports each finite metric table, not an arbitrary character.

## 3. Why the criterion holds for any one affine circuit of covariance rank at least two

Include the origin coefficient so \(\sum\lambda_i=0\) and \(\sum\lambda_i x_i=0\). Writing \(A=\sum_i\lambda_i x_i x_i^{\mathsf T}\) (unchanged by tangent translation), in horizontal/vertical blocks write \(A=\begin{pmatrix}M&u\\u^{\mathsf T}&s\end{pmatrix}\). Direct expansion of the two kernels gives
\[
 \lambda^{\mathsf T}K_T\lambda=(\operatorname{tr}A)^2-\operatorname{tr}(A^2),\qquad
 \lambda^{\mathsf T}K_W\lambda=2(s\operatorname{tr}(QM)-u^{\mathsf T}Qu).
\]
If A has two same-sign nonzero eigenvalues, choose n to be one corresponding unit eigenvector. Then \(u=0\), and taking the positive Q sufficiently amplified along a second horizontal eigenvector of the same sign makes the second quantity arbitrarily large and positive. If A has rank at least two and no same-sign pair, its rank is exactly two with opposite eigenvalues. Then the first quantity is strictly negative and a sufficiently small positive Q makes the second as close to zero as needed. This proves (*) for q=1.

For clarity the rank hypothesis is generic: the unique affine circuit on its nonzero coefficients is minimally supported. If it has \(k+2\) points (affine rank k), translate one to zero and write the last in the other \(k\) independent coordinates with barycentric weights \(b_i\), and weight \(b_0=1-\sum b_i\) at zero. All are nonzero. In this span A is a nonzero multiple of \(bb^{\mathsf T}-\operatorname{diag}(b_i)\), whose determinant is \((-1)^k b_0\prod_i b_i\ne0\). Thus rank is k, at least two unless the circuit is just three collinear points (or repeated labels). This does not require the q=1 circuit to consist of radial axes.

## 4. A genuine limit of this quadratic lift method

If the affine-nullspace covariance map \(\lambda\mapsto\sum\lambda_i x_ix_i^{\mathsf T}\) is onto all symmetric \(d\times d\) matrices, then for \(d\ge3\) no choice of vertical n and positive Q satisfies (*). Indeed choose in its range A supported on a two-dimensional horizontal plane and positive definite there. Then \(s=u=0\), the warped kernel value is zero, and the target kernel value is positive, giving a negative direction in the proposed residual block. Such surjectivity occurs generically once the full quadratic evaluation can have rank \(1+d+d(d+1)/2\) (an explicit unisolvent list is \(0,e_i,2e_i,e_i+e_j\), \(i<j\)). This excludes only the single scalar-warp plus small Euclidean transverse Gram-lift criterion; it is not a geometric or spectral no-go for those finite hyperbolic tables, nor a bound for the separate higher-order bump construction on radial axes.

## 5. Open positive patterns with up to nine sites in \(H^3\)

For every \(1\le q\le d(d+1)/2-1\), there are open sets of tangent patterns with \(d+q+1\) distinct marks satisfying (*). Start from \(d+q+1\) carefully chosen points on a Euclidean sphere passing through the tangent origin 0, with the origin among the marks. Their affine coordinates span \(\mathbb R^d\). Since their sphere equation has the form \(\|x\|^2=2c\cdot x\), every affine dependence has \(\operatorname{tr}A=0\). Choose the points so evaluation of degree-at-most-two polynomials has full row rank on these marked sites. This is possible: the only such polynomial vanishing identically on a nondegenerate sphere is a scalar multiple of its defining quadratic (translate to the unit sphere, subtract values at opposite points to kill the odd part, and diagonalize the remaining quadratic). The dimension of the restrictions is \(d+d(d+1)/2\). Begin with \(d+1\) affinely independent sphere points including 0, whose evaluation rows are independent even on linear polynomials; while their rank is below the restriction-space dimension, some additional point has independent evaluation, as otherwise a nonzero restriction would vanish identically. Thus the covariance map is injective on the affine-nullspace: \(A=0\) would say the affine dependence also annihilates all quadratic monomials, contrary to full row rank.

On this nullspace \(-\lambda^{\mathsf T}K_T\lambda=\operatorname{tr}(A^2)>0\) for nonzero \(\lambda\). Therefore (*) holds even at \(Q=0\), which is the genuinely priced Euclidean source with the same transverse lift, or at any sufficiently small positive Q for a warped source. Strict positivity stays valid on a whole neighborhood of the pattern with coordinates varying (fix the same invertible first d columns to identify kernels continuously). In \(d=3\) this gives open finite patterns of up to **nine** marks admitting one exact compatible price after sufficiently small common hyperbolic scaling, including patterns with more than three radial directions. It is not a claim about every nine-site pattern, genericity in the entire nine-point configuration space, or any fixed lower bound on the admissible scale.
