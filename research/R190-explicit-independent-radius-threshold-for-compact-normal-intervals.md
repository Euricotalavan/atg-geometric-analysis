# An explicit independent-radius threshold for compact normal intervals

This is a conservative finite threshold for the [compact normal-segment theorem](R190-fixed-many-compact-normal-segments-by-hinge-tree-products.md) and its [independently large radii pair-prefix extension](R190-independently-large-radii-compact-normal-segments-by-pair-prefixes.md). There are \(n\ge2\) prescribed distinct bearings in the common base plane in curvature \(-1\) hyperbolic three-space. Suppose their minimum angular separation is \(\theta_*>0\), and all prescribed offset intervals are contained in \([-T,T]\), with \(T\ge1\). The theorem applies whenever **each** physical base radius \(R_i\) exceeds the common explicit threshold below. No ratio condition on the radii is imposed. The resulting feet are fixed for all finite menus and the whole compact union has one joint fixed-field compatible price. For \(n=1\) no threshold is needed: the target itself lies on a true normal geodesic.

## 1. Constants and sufficient radius

Use the common interval \([-T,T]\) to make all hinge constants uniform. Define
\[
\begin{gathered}
 S=(1+\tanh T)/2,\quad v=1-S^2,\quad
 P=n(n-1)/2,\quad B_\theta=\log\!\bigl(2/\sin^2(\theta_*/2)\bigr),\\
 C_L=\max\{\cosh^2 T,\;2/(1-\tanh T)\},\quad
 C_X=\max\{1,\;4\tanh T/(1-\tanh T)\},\\
 L_T=4\cdot16^4(20T+35),\qquad w(d)=(d+1)e^{-d}.
\end{gathered}
\]
Take any integer \(d_*\ge4\) satisfying the two explicit decreasing tests
\[
 L_T w(d_*)\le \min\{1,2\operatorname{sech}^2 T\},
 \qquad
 (P/2) C_L^2 L_T w(d_*)\le\min\{1/2,\,1/[4(n-1)C_X]\}.
\]
Such an integer exists since \(w(d)\to0\). In the independent-radius prefix construction choose \(K=1\), and set
\[
 \begin{split}
 Y &=4(T+1)+2,\\
 Z &=T+1+\tfrac12+2(n-1)C_XY,\\
 H &=2T+1,\\
 B_W&=2Z+2H+(P+1)B_\theta,\\
 E_*&=4T^2+B_W^2+1,\qquad E_0=E_*+2B_\theta,\qquad B_\ell=E_*/T .
 \end{split}
\]
One sufficient common lower radius is
\[
 R_{\min}\ \ge\
 \max\!\left\{
 \frac{d_*+B_\theta}{2},\
 1+Z+\frac{P B_\theta}{2},\
 1+\frac{nE_0+(nB_\ell)^2/v}{4}
 \right\}.                                                     \tag{1}
\]
This bound is intentionally generous; it is not a measured minimal radius.

## 2. Uniform finite-distance and derivative bounds

Between two distinct base feet write \(d=d_B(x_i,x_j)\). The hyperbolic cosine law gives
\[
 0\ge c_{ij}:=d-R_i-R_j\ge -B_\theta .
\]
This uses the triangle upper bound and \(\cosh d\ge\sin^2(\theta_*/2)e^{R_i+R_j}/2\). Thus the first condition in (1) ensures \(d\ge d_*\). All expansions below use this **actual** \(d\), so the estimates do not depend on radial ratios.

Let \(D(t,s)\) denote the actual mixed Fermi distance, and set \(\Lambda(t,s)=d+\log\cosh t+\log\cosh s\). Over the real square \([-T,T]^2\), the function \(D^2-\Lambda^2\) and all its indicated mixed partial derivatives of orders at most two in each variable are bounded by \(L_T w(d)\) in absolute value. Here is an elementary verification of the constants. Extend \(t,s\) to complex disks of radius \(1/16\) about the real coordinates. Their imaginary parts have absolute value at most \(1/16\); \(|\tanh t|,|\tanh s|\le1\), and \(\cosh t,\cosh s\) have positive real parts and moduli at least \(\cos(1/16)\). The exact Fermi cosine is
\[
 W=\tfrac12 e^d\cosh t\cosh s
       \bigl(1+e^{-2d}-2e^{-d}\tanh t\,\tanh s\bigr).
\]
For \(d\ge4\), the parenthesized correction from 1 is bounded by \(3e^{-d}\); its logarithm by \(4e^{-d}\). Also \(|W|\ge e^d/3\), and the analytic branch of the distance near its positive real values is
\[
 D=\log(2W)+\log\bigl((1+\sqrt{1-W^{-2}})/2\bigr).
\]
The second logarithm is bounded in modulus by \(9e^{-2d}\le e^{-d}\), using the square root close to 1. Thus \(|D-\Lambda|\le5e^{-d}\). On these disks \(|\log\cosh t|,|\log\cosh s|\le T+1\) (real part controlled by modulus, imaginary part by the argument bound \(1/16\)). It follows that
\[
 |D^2-\Lambda^2|\le (20T+35)(d+1)e^{-d}.
\]
Cauchy's estimates on the two radius-\(1/16\) component disks add at most \(2!2!16^4\). This proves the uniform \(L_Tw(d)\) claim, including at offset endpoints by using disks centered there.

## 3. Positive selector, bounded shifts, positive actual stems

The common hinge probability has interval density \(A''(t)/(2S)\) and each outer atom has mass \((1-\tanh T)/(4S)\). The signed hinge inverse therefore has relative sup bound \(C_L\), and the mean-zero outer-atom extension for the directed shifts has operator norm at most \(C_X\) (left atom set to zero). Double-centering subtracts only one-variable terms, so in the **mixed** derivatives relevant to the tensor hinge inverse it introduces no extra factor. The sum of all signed pair densities is consequently bounded in absolute value by
\[
 \epsilon_p=(P/2) C_L^2 L_T w(d_*).
\]
This is at most \(1/2\), giving strict positivity of the joint probability. The difference of the directed conditional operator from the identity is at most \(2(n-1)C_X\epsilon_p\le 1/2\); the means remain exact because the one-coordinate marginals are unchanged. Thus the simultaneous Neumann inverse has norm at most 2.

Use the discrete independent pair topology with probability \(1/P\) per pair, and with the single selected common stem prefix of length \(-Pc_{ij}/2\). This is nonnegative and at most \(P B_\theta/2\). In the conditional equation of the supplement the independent prefix contributes exactly \(c_{ij}\), leaving the subtraction of \(d\). After subtracting the desired means \(\bar z_i=b_i-1/2\), the right-hand side has norm at most \(Y\): the derivative quotient differs from \(d+A(t)-1\) by at most \(\tfrac12\cosh^2 T\,L_Tw(d_*)\le1\); \(|A(t)-1|\le T+1\); \(F_j(\tau_j,0)\le T+1\); and \(|\bar z_i+\bar z_j|\le2(T+1)+1\). Here \(|b_i|=\mathbb E F_i(\tau_i,0)\le T+1\). Thus each interval-shift unknown has norm at most \(2Y\), and
\[
 |z_i|\le T+1+\tfrac12+2(n-1)C_XY=Z .
\]
The second radius condition in (1) now leaves at least one positive unit of physical stem even after subtracting the longest allowed shared prefix. The factors are genuine real trees, with their complete lines attached at actual stem ends.

## 4. Explicit Schur bound for every finite sampling menu

In a fixed cross pair the actual tree distance is \(d+W_*\), where the random bounded shift satisfies \(|W_*|\le B_W\) and has mean \(A(t)+A(s)-1\). The term \(B_W\) includes both radial shifts, two hinges bounded by \(H\), and the physical pair-prefix correction relative to its mean. Subtract its expected square from the true squared distance and use §2. The exact residual satisfies
\[
 \bigl|C_{ij}(t,s)-2d\bigr|\le E_* .
\]
Indeed the remaining target square term is \((A(t)+A(s))^2\le4T^2\), the remaining tree moment is at most \(B_W^2\), and the true expansion error is at most 1. With the exact additive-quadratic structure from the hinge and conditional equations,
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v t^2+v s^2,
\]
this gives \(|a_{ij}-2(R_i+R_j)|\le E_0\), and \(|\ell_{ij}|\le B_\ell\) by comparing the \(t=\pm T,s=0\) rows.

For total-zero finite signed coefficients let \(g_i\) be their group masses, and \(p_i\) their first moments. All second moments cancel exactly as in the compact-segment proof. The group quadratic is at most
\[
 (-4R_{\min}+n E_0)\|g\|^2
\]
because \(\sum_{i\ne j}2(R_i+R_j)g_ig_j=-4\sum_i R_i g_i^2\). The absolute mixed contribution is at most \(2nB_\ell\|g\|\|p\|\), and the internal term is \(-2v\|p\|^2\). Absorb the mixed term by
\[
 2nB_\ell\|g\|\|p\|\le (nB_\ell)^2\|g\|^2/v+v\|p\|^2.
\]
The last radius condition in (1) makes the total nonpositive for every such coefficient vector. This is one uniform CND bound, independent of all sample counts and spacings. The centered real Hilbert correction, actual finite quadrature trees with a finite independent topology selector, and fixed-field cofinal limit then give the stated single price on the continuum union of the fixed normal segments.
