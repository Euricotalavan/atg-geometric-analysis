# An actual six-circle kernel surgery has an exact dihedral convolution determinant and integral preservation register

## 1. Genuine oriented inverse circles and their rational surgery frames

Supply an actual simple irregular threefold knot covering of the known sphere with oriented integral homology sphere source \(Q\), its actual regular closure \(N\) and ordinary double branch \(W=N/A_3\). Put \(D=|H_1(N;\mathbb Z)|\), so \(|H_1(W;\mathbb Z)|=3D\) by the true exact homology sequence; in particular all three old closed manifolds are rational homology spheres. Supply an actual kernel surgery unknot \(L\) of the actual base colour, with a genuine transverse spanning disk, and true base coefficient \(\epsilon=\pm1\) relative to its disk longitude. This operation produces another coloured base knot in the known sphere, with actual irregular, regular and double recipients \(Q',N',W'\). They are not assumed integral homology spheres.

The trivial actual local monodromy on \(L\) gives its six genuine degree-one regular inverse circles, permuted freely by the actual deck group \(G=S_3\). Choose one, label it \(L_e\), and label the others \(L_g=gL_e\) using the actual left deck action. Orient all six by their degree-one projections to the oriented \(L\); thus all deck maps carry these orientations without signs. Let \(r\) be the genuine order-three deck rotation and \(s_0\) one reflection, with \(s_i=s_0r^i\), \(i=0,1,2\). Define
\[
 a_i=\operatorname{lk}_{N}(L_e,L_{s_i}),\qquad
 d=\operatorname{lk}_{N}(L_e,L_r)=\operatorname{lk}_{N}(L_e,L_{r^2}),
 \qquad A=a_0+a_1+a_2.
\]
Here these are rational linking numbers, with equality for the rotations by linking symmetry and actual deck orientation equivariance. Every offdiagonal entry of the actual six-circle linking matrix is the function of \(g^{-1}h\) given by these four numbers. If \(D=1\), all are genuine integers.

The full inverse of the physical spanning disk is an oriented surface with its total boundary precisely the six circles (possibly several surface components). The base disk-longitude lifts to the corresponding genuine parallel inside this surface at each boundary; the actual filling slopes on all six degree-one inverse tori are \(\epsilon\mu_g+\lambda_g^{F}\), with no preferred-longitude assumption on the latter. Push its true inward parallel slightly off the full surface: its total linking with the oriented full boundary is zero, by that actual surface as a bounding chain. Its self-linking plus the other five linkings consequently sums to zero. In particular the common rational self-framing of the pulled-back longitude is \(f_0=-A-2d\). This argument uses the orientations of the actual disk inverse, not arbitrary orientation choices for individual surgery circles.

In the old regular manifold's actual link exterior the meridians form a rational basis. Their integral subgroup injects with quotient \(H_1(N;\mathbb Z)\), by the genuine relative meridian Thom sequence and \(H_2(N;\mathbb Z)=0\); its index is thus exactly \(D\). The actual slope matrix in this rational basis is
\[
  M_{gh}=\epsilon\delta_{gh}+f(g^{-1}h),\quad
  f(e)=-A-2d,\quad f(s_i)=a_i,\quad f(r)=f(r^2)=d .
\]
For any such filling coefficient matrix of nonzero determinant, the homology order after filling is the old order times the absolute rational determinant. To verify the integral assertion, quotient the exterior homology by its finite torsion of order \(t\). The actual meridian lattice has index \(D/t\) in the resulting free lattice, and the nonzero determinant makes the new slope subgroup inject therein with index \((D/t)|\det M|\); restoring the torsion multiplies the order by \(t\). Actual abelianized filling kills exactly the genuine meridians of the incoming cap tori. If the determinant vanishes there is positive rational first Betti number instead. The identical argument applies to the old \(W\) with meridian index \(3D\), or old \(Q\) with index one.

## 2. Genuine regular convolution and the two quotient surgeries

The six-circle matrix commutes with the left regular action because its entries depend on \(g^{-1}h\). In the real group algebra it is right convolution by the element (using symmetry under inversion)
\[
       (\epsilon-A-2d)e+\sum_{i=0}^2 a_i s_i+d(r+r^2).
\]
In the real regular representation of \(S_3\), the trivial and sign blocks have dimension one and the standard real two-dimensional representation occurs twice. One can obtain this directly from the group characters \(1,\operatorname{sgn},(2,0,-1)\) on the three conjugacy classes, whose multiplicities in the regular character are \(1,1,2\). Equivalently the real group algebra has scalar trivial and sign summands and a full two-by-two matrix summand, on which right multiplication acts on both rows. The trivial eigenvalue of the displayed convolution is \(\epsilon\); the sign eigenvalue is \(\epsilon-2A\). In the standard plane, \(r+r^2=-I\); distinct reflection matrices have products \(r\) and \(r^2\) in the two orders, so their anticommutator is \(-I\). Each reflection has trace zero and square \(I\). Hence for \(U=\sum a_i s_i\) in that standard representation,
\[
 \operatorname{tr}U=0,\qquad
 U^2=(a_0^2+a_1^2+a_2^2-a_0a_1-a_1a_2-a_0a_2)I .
\]
The determinant of the actual standard block is
\[
 P=(\epsilon-A-3d)^2-(a_0^2+a_1^2+a_2^2-a_0a_1-a_1a_2-a_0a_2).
\]
Its two occurrences give \(\det M=\epsilon(\epsilon-2A)P^2\). The actual six fillings therefore have, when finite,
\[
             |H_1(N';\mathbb Z)|=D\,|(\epsilon-2A)P^2|.
\]

For clarity the quotient computations can be checked directly with actual frames and are not merely a formal representation multiplicity. For the irregular quotient choose the reflection \(s_0\); its actual degree-two map \(N\to Q\) is branched along the pseudobranch, away from the surgery circles. Its three actual surgery cores are the images of the pairs \(L_{r^i},L_{s_0r^i}\), \(i=0,1,2\); every component in a pair projects with degree one. In the old \(Q\), linking of two distinct projected oriented cores equals the sum of the linkings of one chosen actual upper core with the two inverse circles of the other. To check this, take a genuine oriented rational bounding chain for the downstairs core, transverse to the branch in its interior, and lift it with the two genuine ordinary sheets and the local branched completions; its boundary is the sum of the two inverse knots. Intersection with the chosen degree-one lift computes the downstairs rational linking. Equivalently in this IHS one may use an actual Seifert surface. The same calculation works for a chosen actual surface parallel. Thus the three offdiagonal linkings in \(Q\) are \(d+a_{i+j}\) for \(i\ne j\) (indices modulo three), by \(r^{-i}s_0r^j=s_0r^{i+j}\); equivalently the three distinct numbers \(d+a_0,d+a_1,d+a_2\). The true surface self-framing on its \(i\)-th core is \(f_0+a_{2i}\), which is the negative sum of its two other linkings. The actual three-core matrix is therefore as in the [kernel disk homology theorem](poincare-r03-an-actual-four-contact-kernel-disk-has-a-genus-one-or-pants-irregular-inverse-and-an-exact-framed-homology-test.md), and direct expansion in these three entries gives
\[
 \det M_Q=\epsilon\left(1-2\epsilon(A+3d)+3\sum_{i<j}(d+a_i)(d+a_j)\right)=\epsilon P.
\]
Here the equality follows by expanding the previous definition of \(P\) and using \(\epsilon^2=1\). Thus \(Q'\) is an IHS exactly when \(|P|=1\), and otherwise \(|P|\) is its homology order if nonzero.

In the actual ordinary quotient \(W=N/\langle r\rangle\), there are two genuine surgery circles, the rotational orbit and the other coset orbit. Each has three degree-one inverse circles. Ordinary transfer of a rational bounding chain shows that their mutual rational linking is \(\sum_i a_i=A\), and each actual surface-parallel self-framing is \(f_0+2d=-A\). Consequently the genuine two-by-two surgery matrix in the old \(W\) is
\[
                       M_W=\begin{pmatrix}\epsilon-A&A\\ A&\epsilon-A\end{pmatrix},
                \qquad \det M_W=1-2\epsilon A .
\]
Crucially the old \(W\) is not an IHS even in the case \(D=1\); the preceding meridian-index argument gives the factor \(3D\), so the actual determinant of the new base knot is
\[
                  |H_1(W';\mathbb Z)|=3D\,|\epsilon-2A|.
\]
It is always finite since it is the genuine double branch of a knot in the known sphere. Thus \(\epsilon-2A\ne0\). If \(P=0\), the irregular and regular surgery recipients have positive rational first Betti number by their actual matrices; otherwise their finite orders are the ones just computed. When \(Q'\) is an IHS, \(|P|=1\), agreeing with the genuine post-surgery index-three homology relation. These computations include the torsion of the old quotients, rather than treating their meridians as an integral basis without index.

## 3. Exact necessary and sufficient integral-homology rows when the old determinant is three

In particular suppose the supplied old regular closure is an IHS, \(D=1\), so \(a_0,a_1,a_2,d\) are integers. Then both actual \(Q'\) and actual \(N'\) are IHS exactly when
\[
                |P|=1,\qquad |\epsilon-2A|=1.
\]
Equivalently the latter condition is \(A=0\) or \(A=\epsilon\). Since
\[
                   P\equiv 1-2\epsilon A\pmod3
\]
by its explicit integer expression, its sign in these two rows is respectively \(+1\) or \(-1\). In terms of the genuine transposition and rotation linkings the complete **homology** conditions are therefore
\[
 \begin{array}{c|c|c}
    A&P& a_0^2+a_1^2+a_2^2\\ \hline
    0&+1&6d^2-4\epsilon d\\
    \epsilon&-1&6d^2+1 .
 \end{array}
\]
This follows by writing \(\sum_{i<j}a_i a_j=(A^2-\sum_i a_i^2)/2\) in the formula for \(P\); reversing the calculation proves sufficiency for the two determinant conditions. For example at \(d=0\) the first row forces all \(a_i=0\), and the second forces the three transposition linkings to be a permutation of \((\epsilon,0,0)\). Every IHS recipient in this register has actual new base determinant three.

These are restrictions on genuinely supplied lifted-link data for a single actual kernel surgery, with its true surface framings and actual oriented quotient maps. They neither assert that any numerical row is realized by some actual kernel disk or circle, nor that an IHS recipient is simply connected, that the lifted surgery circles are local, or that a same-source geometric comparison exists.