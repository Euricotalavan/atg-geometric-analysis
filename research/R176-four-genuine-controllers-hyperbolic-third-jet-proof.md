# Four genuine planar controllers match the full hyperbolic third mixed jet

**New proof, submitted for independent review.** For every fixed \(A,B>0\), in the same admitted fixed-field planar-price regime as R145b/R176, a five-bank chain with four genuine disjoint consecutive convex seams has actual positive O-based unit-speed axes and matches the full \(3\)-jet of \(h(a,t)=\operatorname{acosh}(\cosh a\cosh t)\) at \((A,B)\). The mixed local distance is smooth with error \(O((|a-A|+|t-B|)^4)\). This does not claim an exact local mixed continuum, signed copies, or a way to identify prices from separate caps.

## 1. Keep the exact second jet while splitting two lenses

Use the R176 two-lens decomposition for \(J=h(A,B)>0\), with \(C=\cosh J,\ S=\sinh J,\ L=\tanh(J/2)\), taking the right outer length \(r>0\) sufficiently small as in R176. Initially \(l+r+m=J\), \(l,r<L\), and the two positive stiffnesses are \(k_1,k_2\). Write \(T(d)=(\begin{smallmatrix}1&d\\0&1\end{smallmatrix})\) and \(Q(k)=(\begin{smallmatrix}1&0\\k&1\end{smallmatrix})\). Fix \(r\). For a small split arm \(\epsilon>0\), solve for \(l,k_1,k_2\) near the original values with
\[
 T(r)Q(k_2/2)T(\epsilon)Q(k_2/2)T(J-l-r-2\epsilon)
 Q(k_1/2)T(\epsilon)Q(k_1/2)T(l)
 =\begin{pmatrix}C&S\\S&C\end{pmatrix}. \tag{1}
\]
All five lengths and four stiffnesses are then positive. To prove the exact solve, strip both outer travels from the target as well as the candidate. Use the \(12,11,22\) entries as residuals. At zero split the candidate \(12\) equals \(J-l-r\) independently of the stiffnesses, while the target stripped \(12\) equals \(S-C(l+r)+S l r\). The derivative of target minus candidate in \(l\) is \(S(r-L)\ne0\). The candidate two diagonals are \(1+(J-l-r)k_1,\ 1+(J-l-r)k_2\), giving independent stiffness derivatives. Thus this three-row derivative is invertible. The implicit function theorem preserves exact equality of those entries, and determinant one with positive \(12\) gives the last entry. This preserves the exact Dirichlet effective Hessian, not a proximity to the target transfer.

## 2. Four actual separated convex seams, with both exact O rays

Use five genuine registered planes in the traversal order \(F\)-side through the common O middle plane to the \(G\)-side. In their shared Euclidean coordinate system set \(e=(1,0)\), \(e^+=(\cos\theta,\sin\theta)\), \(e^-=(\cos\theta,-\sin\theta)\), with a fixed sufficiently small \(\theta>0\) to be chosen. Let the four mixed contacts be
\[
 P_1=0,\quad P_2=P_1+\epsilon e^+,\quad
 P_3=P_2+(J-l-r-2\epsilon)e,\quad P_4=P_3+\epsilon e^- .
\]
In particular \(P_4-P_1=(J-l-r-2\epsilon(1-\cos\theta))e\). The exact total length of the planned five mixed arms will be \(J\). Choose O above this horizontal line as in the genuine R176 construction, by its two distances
\[
 |P_1-O|^2=A^2+l^2-2l A u,\qquad
 |P_4-O|^2=B^2+r^2-2r B v,
\]
where \(u=h_a,\ v=h_t\) at the cap. Existence remains strict for small \(\epsilon\) by the original nondegenerate triangle. Put \(F=P_1+lf,\ G=P_4+rg\) for unit vectors satisfying \(f\cdot(P_1-O)=Au-l,\ g\cdot(P_4-O)=Bv-r\). Select the sign choices making both original endpoint transverse projections negative, namely
\(\det(f,O-P_1)<0,\ \det(g,O-P_4)>0\).
These inequalities are strict because \(\alpha=\sqrt{1-u^2},\beta=\sqrt{1-v^2}>0\). They are just the convenient common-sign choice of R176.

The planned specular normals, with inward sign, are
\[
 n_1=-f-e^+,\quad n_2=e^+-e,\quad n_3=e-e^-,\quad n_4=e^--g.
\]
At \(\epsilon=0,\theta=0\), the outer two have exactly the positive O reserves of R176 and F/G are strictly outside their own gate halfplanes. For small \(\theta,\epsilon\) both facts persist. The two inner normals point into the O side: their vertical coordinate is \(\sin\theta>0\), and the horizontal coordinate has size \(1-\cos\theta=O(\theta^2)\); at these bounded gates O has a strictly positive height. So select axes' inner passage sites strictly in the corresponding halfplanes near O.

Here are precise disjointness choices; arbitrary small disk insertions without the axial witnesses would not suffice. Work first at \(\epsilon=0\) with the limiting O,F,G,P_4, and later continue by the same strict fractions. Take \(S_1\) on \(OF\) strictly inside its outer inward halfplane, near O and with positive height. Take \(S_4\) on \(OG\) strictly inside its outer inward halfplane with positive height and \(S_4=P_4+O(r)\). In the original construction this last choice is obtained by moving a fraction \(Cr\) from \(G\) toward O, with fixed \(C\) large enough for both inward reserve and positive height; \(r\) was chosen small first. Both choices are possible at \(\theta=0\) and persist for small \(\theta>0\).

Choose \(S_2\) strictly between O and \(S_1\), sufficiently near O to meet the inner left halfplane, and \(S_3\) strictly between O and \(S_4\), to be chosen even closer to O if needed, in the inner right halfplane. The following separations prove the real topology:

1. For \(\epsilon>0\), \(P_2\) and \(S_2\) are strictly on the same side of the line through \(P_1,S_1\): \(\det(S_1-P_1,e^+)<0\) for small \(\theta\) since \(S_1\) has positive height, and \(\det(S_1-P_1,S_2-P_1)<0\) by their strict order on \(OF\) and \(\det(f,O-P_1)<0\). Thus \([P_2,S_2]\) misses \([P_1,S_1]\).
2. Likewise \(P_3=P_4-\epsilon e^-\) and \(S_3\) are strictly on the same side of the line through \(P_4,S_4\): \(\det(S_4-P_4,-e^-)>0\) for small \(\theta\), and \(\det(S_4-P_4,S_3-P_4)>0\) by their order on \(OG\) and \(\det(g,O-P_4)>0\). Thus \([P_3,S_3]\) misses \([P_4,S_4]\).
3. For the two inner segments use their limit \(\epsilon=0\). The segment \([P_1,S_2]\) except its \(P_1\) endpoint is strictly in the halfplane opposite \(P_4\) across the line \(OP_1\), because \(\det(P_1-O,S_2-O)<0<\det(P_1-O,P_4-O)\). Thus it is disjoint from the compact segment \([P_4,O]\). Choose \(S_3\) sufficiently close to O that \([P_4,S_3]\) remains disjoint from \([P_1,S_2]\) with positive distance. This inner separation now persists for small \(\epsilon\). The first and last separations are only needed for positive \(\epsilon\), where their strict determinant signs have been proved.

At each gate choose the inward-facing boundary of a tiny convex cap with required positive curvature \(K_i=\kappa_i c_i/2\), where \(\kappa_i=k_1/2,k_1/2,k_2/2,k_2/2\) respectively, and \(c_i>0\) is the incoming dot product with \(n_i/|n_i|\). Each bend is truly non-grazing, including the two new tilted bends. Choose any finite prescribed inward arclength derivative \(K'_i\) of curvature: in tangent-inward coordinates a local graph \(y=K_i x^2/2+K_i' x^3/6\) has the correct first three arclength derivatives at zero, and is strictly convex after restricting its window. Its small bounded convex epigraph cap can be made arbitrarily small. Take the convex hull with \(S_i\), which lies strictly inside all nearby supporting halfplanes, so the local cap arc is unchanged and its tangent at \(P_i\) has just one contact. Make the cap small enough to preserve all three disjoint consecutive compact-segment pairs just proved.

The actual O−F route traverses the true \(S_2\) then \(S_1\) in order, with every segment on its registered pure plane; O−G traverses \(S_3,S_4\). Their lengths are exactly the straight folded chords. The same remains true for small local radius changes on the two cap lines; all same-ray axial distances are exact. Use the [R145b exact separated-chain price theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R145b-recursive-priced-planar-banks-and-separated-seams.md) with one admitted full pure planar price on all five banks. In this actual one-price space the mixed distance is the minimum of the five Euclidean leg lengths through the four real seams. Convexity of the joint length and the permanent positive inward tangent support at the cap give the prescribed unique minimizing route. Its positive definite tangential Hessian from (1) and the positive arms give a smooth local stationary branch whose strict inward normals still certify global minimality. No independently chosen chart characters are being merged.

## 3. Third-jet formula and independent local modes

Let \(x=(a-A,t-B)\). Parameterize each local cap by directed arclength \(s_i\) with its zero at \(P_i\). With the same first and second seam jets, change only the four inward curvature derivatives by \(\Delta K_i'\). The cap regular minimizers before and after have the same first derivatives \(s'_i(x)\) (linear functions of \(x\)), since the positive definite stationarity system uses only the shared two-jet. Their displacement difference is \(O(|x|^2)\). At fixed seam parameters the length objectives differ in degree three by
\[
 \sum_{i=1}^4 \frac{2c_i\,\Delta K_i'}{6}\,s_i^3.
\]
Indeed the seam displacement begins with \((\Delta K_i')\widehat n_i s_i^3/6\), and the cap joint length gradient there is \(2c_i\widehat n_i\). The error is \(O((|x|+|s|)^4)\) on the true positive-arm neighborhood. Moving the former stationary branch to the new one costs only \(O(|x|^4)\) when evaluated in the former length objective. Hence the directional third derivative of the actual mixed value changes by the binary cubic
\[
 \Delta(D^3d[x,x,x])=\sum_{i=1}^4 2c_i\Delta K_i'\,(s_i'(x))^3 . \tag{2}
\]
In signed transverse coordinates the factors between \(s_i'\) and \(z_i\) are nonzero constants of magnitude \(c_i\). They include the sign flip of the tangent projection at each reflection. There are four reflections, so the endpoint scaling is the same common-sign invertible diagonal \(\operatorname{diag}(\alpha,\beta)\) as in R176 up to an irrelevant overall sign.

For the internal quadratic solution write \(z_i=A_i z_0+B_i z_5\) with \(i=1,\ldots,4\), where \(A,B\) solve the discrete positive-length positive-lens Dirichlet system with respective endpoint values \((1,0)\) and \((0,1)\). Both sequences are strictly positive at internal vertices: a negative minimum contradicts the positive stiffness equation, and an internal zero with nonnegative neighbors forces both neighbors zero, impossible by propagation. The discrete Wronskian
\[
 \frac{A_iB_{i+1}-B_iA_{i+1}}{\ell_i}
\]
is constant across arms, by the same internal tridiagonal equation (or determinant-one transfers), and is \(B_1/\ell_0>0\) on the first arm. Thus \(B_i/A_i\) strictly increases through the four internal gates. Consequently the four binary cubics \((A_i z_0+B_i z_5)^3\) form a basis: divide each row by the nonzero \(A_i^3\), each coefficient by the corresponding binomial factor, and obtain the ordinary Vandermonde matrix of four distinct ratios. Equation (2) therefore allows matching the arbitrary remaining third-derivative tensor exactly, in particular the hyperbolic one. Any necessary finite curvature derivative changes preserve each positive base curvature on a suitably small physical arc; no negative curvature seam is required.

Equation (1) and the actual first variation give the already exact lower jets, so \(C^\infty\) regularity of the local optical value gives the claimed fourth-order remainder. The theorem is per cap and does not itself supply a uniform cross-price gluing theorem.
