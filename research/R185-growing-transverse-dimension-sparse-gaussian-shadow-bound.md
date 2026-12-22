# A stronger finite shadow bound using sparse Euclidean directions

This supplements the bounded-transverse-dimension Tverberg estimate. The underlying setting and hypotheses are unchanged: one actually priced \(C\times_2\mathbb R^n\), a convex F whose finite widths are all \(\le w\), and covering dimension \(\le d\) for the compact transverse barycentric image. We do **not** assume or prove that a general price-preserving extension of a tripod has this property. The conclusion below extends vanishing-deficit regimes to growth \(d=o(\sqrt n)\), when such extensions exist.

## 1. Finite statement

Put \(D=2d+1\), \(L=2(D+1)\) and \(s=2L\). Choose an integer \(M\ge s\) with
\[
 2(17M)^s e^{-n/128}<1.                                     \tag{1}
\]
For any power of two \(q\ge4\) with \((D+1)(q-1)+1\le M\), if the Euclidean shadow of F contains a ball of radius \(\beta\), then
\[
 w\ \ge\ \beta\sqrt{\pi/L}\,\mathbb E\max_{1\le j\le q/2}G_j .  \tag{2}
\]
The \(G_j\) are independent standard real Gaussians. This bound uses M directions of Euclidean norm at most 1, not merely n pairwise orthogonal directions.

## 2. Existence of the finite set of directions

Let \(A\) be an \(n\times M\) matrix of independent \(N(0,1/n)\) real entries. For any fixed unit vector x its squared image norm is a chi-square variable with n degrees divided by n. Gaussian integration or the usual one-line moment-generating-function Chernoff calculation gives
\[
 \Pr\{\,|\|Ax\|^2-1|\ge1/4\,\}\le 2e^{-n/128}.
\]
For clarity the two exponents at tolerance \(a=1/4\) are \(n(a-\log(1+a))/2\) and \(n(-a-\log(1-a))/2\), each \(>n/128\). For the upper use \(\log(1+a)\le a-a^2/2+a^3/3\); for the lower use \(-\log(1-a)\ge a+a^2/2\).

Each coordinate-support subspace of dimension s has a \(1/8\)-net in its unit sphere of cardinal at most \(17^s\), by comparing Euclidean volumes of disjoint balls of radius \(1/16\) centered at a maximal \(1/8\)-separated set with the containing ball of radius \(17/16\). There are at most \(M^s\) such supports. By (1) choose A for which \(|\|Ax\|^2-1|\le1/4\) at every such net point. On each support let \(B=A^*A-I\) restricted as a symmetric quadratic form. For any unit x and a chosen net point z with \(\|x-z\|\le1/8\), the quadratic values differ by at most \(2(1/8)\|B\|\). Taking the supremum over unit x shows \(\|B\|\le1/3\). In particular
\[
 \frac23\|v\|^2\le\|Av\|^2\le\frac43\|v\|^2
 \quad\hbox{whenever }v\hbox{ is supported on at most }s\hbox{ coordinates}.
\]
Define \(a_i=(\sqrt3/2)A e_i\). The single-column upper bound gives \(\|a_i\|\le1\). For all s-sparse v,
\[
 \bigl\|\sum_i v_i a_i\bigr\|^2\ge \tfrac12\|v\|^2.            \tag{3}
\]
This is only an existence argument for a real finite family of placements. No randomness is used on a spectral price, and no probabilistic limit enters the width claim.

## 3. Tverberg and the Gaussian width estimate

Use any first \(N=(D+1)(q-1)+1\) available directions and lift the points \(b+\beta a_i\) inside the shadow ball. As in the original bounded-dimensional note, ordered geodesic interpolation is continuous on the simplex including zero weights, and its H-coordinate is exactly \(b+\beta\sum_i\lambda_i a_i\). Apply the classical Nöbeling embedding to the compact transverse image and the prime-power topological Tverberg theorem into \(\mathbb R^D\). This gives q pairwise disjoint faces landing at one genuine transverse coordinate, of which at least \(q/2\) use at most L vertices. No uniform metric covering or dimension estimate for arbitrary extensions is inferred.

Let \(\lambda,\kappa\) be two of the retained probability vectors. Disjointness gives \(\|\lambda-\kappa\|^2=\|\lambda\|^2+\|\kappa\|^2\ge2/L\), and their difference is s-sparse. Thus the two retained H coordinates are separated in squared distance by at least \(\beta^2/L\) by (3). All retained points are in one actual Euclidean fibre, with finite diagonal price equal to their Gaussian mean width via EGT Theorem 5.3. For a standard Gaussian vector \(g\in\mathbb R^n\), the Gaussian variables \(X_j=g\cdot(u_j-b)\) therefore have pair difference variances at least \(\beta^2/L\). Compare to independent \(Y_j=(\beta/\sqrt{2L})G_j\), whose pair difference variance is exactly \(\beta^2/L\).

Here is the finite Gaussian comparison explicitly. For independent realizations of the centered vectors X,Y, set \(Z_\theta=\sqrt{\theta}X+\sqrt{1-\theta}Y\) and apply the smooth log-sum-exp \(f_\tau(z)=\tau^{-1}\log\sum_j e^{\tau z_j}\), \(\tau>0\). Gaussian integration by parts gives the derivative of \(\mathbb E f_\tau(Z_\theta)\) as the half-contraction of the covariance difference with its expected Hessian. With softmax weights \(p_i\) the Hessian is \(\tau(p_i\delta_{ij}-p_i p_j)\), so the derivative equals
\[
 \frac{\tau}{4}\,\mathbb E\sum_{i,j}p_i p_j
    \left[\mathbb E(X_i-X_j)^2-\mathbb E(Y_i-Y_j)^2\right]\ge0.
\]
One can add common arbitrarily small independent Gaussian perturbations to avoid degenerate covariances; the expectation comparison is continuous under removal. Send \(\tau\to\infty\), using \(0\le f_\tau(z)-\max z\le(\log(q/2))/\tau\). Hence \(\mathbb E\max X_j\ge(\beta/\sqrt{2L})\mathbb E\max G_j\). Multiplication by \(\sqrt{2\pi}\) and the common width upper w prove (2).

## 4. Dimension growth and capacity scope

Choose \(M=\lfloor\exp(n/(512s))\rfloor\), and let q be the largest power of two fitting \((D+1)(q-1)+1\le M\). Whenever \(d=d_n=o(\sqrt n)\), eventually \(M\ge s\), (1) holds (take logarithms and use \(\log2+s\log17+n/512<n/128\)), and \(\log q\ge n/(1024s)\). For the last bound use \(M\ge e^{n/(512s)}/2\), \(q\ge M/[4(D+1)]\) for large n, and \(\log[8(D+1)]\le n/(1024s)\). The standard elementary lower \(\mathbb E\max_{j\le k}G_j\ge c\sqrt{\log k}\) for all sufficiently large k follows, for example, by integrating the Gaussian density on \([u,u+1/u]\) for \(u=\sqrt{\log k}\); the probability at least one G exceeds u tends to 1 and the expectation of the negative part of the max is bounded by that of \(G_1\). Thus (2) implies a universal constant bound
\[
 \beta \ \le\ C\,w\,\frac{d+1}{\sqrt n}
\]
in this regime. All finite statements precede the asymptotic interpretation, and no sharp constant is claimed.

As in the bounded-dimension application, a uniform positive capacity deficiency in all axial directions forces a Euclidean shadow ball of any smaller radius in a genuinely priced common product containing those minimizing free points: with \(z=(c,u)\), \(d(V_e,z)\ge|h-\langle u,e\rangle|\), then separate the convex shadow. Width \(\le w\) of every finite free set follows by intersecting submodularity over S. Consequently a sequence of such wide extensions with fixed controller width bound and transverse covering dimensions \(o(\sqrt n)\) yields some directions of vanishing **absolute** deficiency. This remains conditional on fitting the actual minimizing points in such products; no such dimension control on every spectral extension is known or asserted here.
