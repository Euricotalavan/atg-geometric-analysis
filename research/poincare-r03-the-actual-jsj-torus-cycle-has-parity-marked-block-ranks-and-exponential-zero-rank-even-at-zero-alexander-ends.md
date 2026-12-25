# The actual JSJ torus cycle has parity-marked block ranks and exponential zero rank even at zero Alexander ends

Keep the genuine preferred-zero filling \(Z=Y_0(K)\) of a genuine knot in an oriented integral homology sphere, its actual meridian marking \(\mu\), and the actual irreducible non-Seifert nonseparating injected torus hypotheses of the [marked cycle excision theorem](poincare-r03-the-actual-nonseparating-torus-cycle-has-a-marked-multiplicative-instanton-block-factorization.md). Use its \(n\ge1\) real cycle blocks \(W_i\), true two boundary faces per block, and individually marked top ranks \(d_i>0\). The two actual face homology maps into \(H_1(W_i;\mathbb Z)=\mathbb Z^2\) have equal ranks, either both one or both two. In the first case set \(m_i=0\); in the second let \(m_i\ge1\) be their common integral index. Then in **both** cases,
\[
                      d_i\equiv m_i\pmod 2,\qquad d_i\ge m_i .
\]
In particular a rank-deficient block has positive **even** top rank, at least two. If the actual \(Z\) is not a torus bundle, then a unit-index block has odd top rank at least three. With
\[
        L(0)=2,\qquad L(1)=3,\qquad L(m)=m\ (m\ge2),
\]
one has the exact restrictions
\[
  \dim I^\#(Z,\mu)=2\prod_i d_i\ \ge\ 2\prod_i L(m_i)\ \ge\ 2^{n+1}.
\]
Also \(\dim I^\#(Z,\mu)/2\) is divisible by \(2^s\), where \(s\) counts the blocks of zero or even index. The Alexander polynomial is constant precisely when at least one \(m_i=0\); otherwise its two actual end coefficients have magnitude \(\prod_i m_i\). Thus in the nonbundle monic breadth-two case every \(m_i=1\) and
\[
                         \dim I^\#(Z,\mu)\ \ge\ 2\,3^n .
\]
These constraints do not presume a prescribed Alexander degree or nonzero leading end, a rank-one original, or a particular JSJ piece topology.

## 1. Every actual block admits an auxiliary integral-homology-sphere zero model

The [actual block homology and marked nonzero-end theorem, §1](poincare-r03-nonzero-actual-cuff-alexander-ends-bound-the-number-and-orders-of-nonseparating-jsj-blocks-by-instanton-rank.md) proves integrally, without requiring nonzero ends, that the two actual face images generate the torsion-free rank-two \(H_1(W_i)\), and that the actual cyclic Laurent presentation has constant/degree-two terms the two products of face determinants. Use its notation \(A,B\) for the two matrices of this particular block in coherent torus orientations.

For clarity the ranks must agree even when their determinants vanish. Neither face map can have rank zero: then the entire corresponding rank-two rational boundary summand would lie in the kernel of the actual total boundary-to-interior map, contrary to its isotropy for the boundary intersection form (proved by the actual relative two-chain intersection argument in that same theorem). If \(A\) has rank two and \(B\) rank one, the projection of the kernel of \((A,B)\) to the second rational boundary summand is onto, since for any second vector \(y\) one can solve \(Ax=-By\). But the kernel also contains \((0,y_0)\) for any nonzero \(y_0\in\ker B\); isotropy then contradicts the nondegenerate intersection form of the second torus. Interchange the two faces for the reverse case. Thus the ranks are equal, either one or two.

In the rank-two case their equal determinant signs and magnitudes (coherent orientations) follow from half lives, half dies exactly as in that theorem. Its §2 constructs the actual self-rejoin with \(H_1=\mathbb Z\) using just the two equal-rank face maps and their sum generation. In particular neither its cyclic quotient argument nor its orientation-compatible integral gluing calculation needs any of the *other* blocks to have nonzero face determinants. Apply this local construction to the present block: in its genuine oriented lattice bases the face matrices are \(\operatorname{diag}(m_i,1)\) and \(\operatorname{diag}(1,m_i)\), and the actual matcher from first to second is
\[
                           M=\begin{pmatrix}2m_i-1&-1\\1&0\end{pmatrix}.
\]
Then \(\det(A-BM)=1\). The required self-rejoin uses \(M^{-1}\) in the second-to-first boundary direction, with a real torus translation if needed to match the two fixed arc endpoints.

In the rank-one case the two actual image subgroups are complementary primitive cyclic subgroups of \(H_1(W_i)=\mathbb Z^2\): they generate the whole lattice by the genuine surjection, each has rank one, and the two primitive generators therefore give a lattice basis (the sum of their actual images is all). Choose these generators for the actual target basis. Choose in each true boundary torus an integral generator mapping to its indicated primitive generator and a primitive kernel generator, with the latter sign chosen to give the coherent orientation. The resulting oriented torus bases are actual and their maps have the forms
\[
                   A=\begin{pmatrix}1&0\\0&0\end{pmatrix},
            \qquad B=\begin{pmatrix}0&0\\1&0\end{pmatrix}.
\]
Choose the actual first-to-second matcher
\[
                            M=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
\]
It is orientation-compatible as above, can match the two fixed points by translation, and \(A-BM=I_2\). The actual self-rejoin \(H_1=\mathbb Z\) in this case follows from the genuine Mayer--Vietoris face difference and the once-crossing cycle, as in the rank-two case. The actual single-block cyclic first homology presentation is \(A-tBM=\operatorname{diag}(1,t)\), so its determinant is \(t\), a Laurent unit. In the rank-two case the two end determinants have absolute magnitude \(m_i\) as previously verified.

For each such chosen auxiliary self-rejoin, drill its genuine once-crossing marking loop and fill the longitudinal generator in the actual drilled torus. The complete genuine calculation is the one in §2 of the nonzero-end block theorem: intersection of the true rejoin torus with the loop gives surjectivity \(H_2(\text{self-rejoin})\to H_2(N,\partial N)\cong\mathbb Z\), hence \(H_1(\text{drilled exterior})\cong\mathbb Z\). Its actual old meridian is primitive nullhomologous, its longitudinal push-off generates, and filling on that generator gives an actual integral homology sphere. The core knot of that genuine filling has old drilled meridian as its preferred longitude, so the selected self-rejoin is its actual preferred-zero filling, with the real rejoin marker the required meridian class. This proof uses no nonzero Alexander end and applies unchanged to the rank-one face case. Its auxiliary normalized Alexander polynomial is \(1\) in the rank-one case, and has symmetric end magnitude \(m_i\) in the rank-two case. These auxiliary markers are the fixed block-arc markers; the original filling and its true core are not being altered.

## 2. The parity of the actual distinguished top factor

Use the actual admissible ordinary instanton group of each one of these auxiliary closed self-rejoins, with the odd marking on its real torus. Write this group as \(I\). The degree operator of [Baldwin--Sivek, equation (2.1) and Lemma 2.3, physical p.11](https://arxiv.org/pdf/1910.13374#page=11) is an invertible linear map after choosing an origin for the relative \(\mathbb Z/8\)-grading; it multiplies the degree-\(j\) summand by \(i^{\lfloor j/2\rfloor}\). In particular it preserves the canonical parity. As their Lemma records, it sends a simultaneous eigenpair \((a,b)\) of the surface and point operators to \((ia,-b)\). Their Theorem 2.5 applies because the actual admissible marking meets a genuine genus-one surface oddly; hence the point operator has the two honest eigenvalues \(+2,-2\), with its square equal to \(4I\). Their Theorem 2.4 on this torus forces the sole generalized surface eigenvalue zero on the whole ordinary group. It follows that the \(+2\) point-eigenspace is exactly the genuine distinguished top group \(I_*(\,\cdot\mid R_i')_{\mu_i'}\), and the indicated parity-preserving degree operator identifies it with the \(-2\) point-eigenspace. Consequently
\[
                   \chi(I)=2\chi\bigl(I_*(\,\cdot\mid R_i')_{\mu_i'}\bigr).
\]
The actual self-rejoin torus and marker satisfy all these hypotheses, independently of whether the face indices are zero or positive.

The independent ordinary Euler formula [Poudel, §4, physical p.5](https://arxiv.org/pdf/1304.3070#page=5) for the genuine preferred-zero of a knot in an integral homology sphere is minus the second derivative of its actual normalized Alexander polynomial. By §1 this is zero in the rank-one face case, and has absolute value \(2m_i\) otherwise. Thus the distinguished top Euler characteristic has absolute value \(m_i\) in either case (with \(m_i=0\) for rank-deficient faces). Its total dimension is at least that magnitude and has the same parity. The marked closure independence in the actual block excision theorem transfers this dimension, not an assumed chain-level identification, to the original chosen factor \(d_i\). This proves
\[
                             d_i\ge m_i,\qquad d_i\equiv m_i\pmod2 .
\]
In particular if \(m_i=0\), nonvanishing of the actual block factor supplies a positive even integer, so \(d_i\ge2\). The actual nonvanishing was proved for all the genuine connected irreducible self-rejoins with torus marker crossing once in the block excision theorem.

## 3. The actual count restriction

When \(m_i=1\) the two genuine face inclusions are integral homology isomorphisms by the actual block homology calculation. If in addition this actual block factor had rank one, [Baldwin--Sivek, Theorem 3.2, physical p.19](https://arxiv.org/pdf/1910.13374#page=19) would make the genuine self-rejoin a surface bundle with the actual named rejoin torus as fibre: the genuine irreducibility, once-crossing marking, and **homology-product** hypothesis all hold. It would follow that the block is genuinely a torus product. For distinct cycle edges this would give two parallel canonical JSJ tori in the actual original, impossible for a minimal family. For a single cycle edge it would make the actual \(Z\) itself a torus bundle, contrary to the extra stated hypothesis. Thus in the stipulated nonbundle case \(d_i\ne1\), and its already established odd parity gives \(d_i\ge3\).

The marked excision rank identity now gives exactly the numerical lower bounds, and the stated power-of-two divisibility follows from each block parity separately. Finally the actual Laurent determinant of the whole real cycle has degree at most two and value \(\pm1\) at one. If some \(m_i=0\), both its constant and quadratic terms are zero, so the determinant is \(\pm t\) and the actual normalized polynomial is \(1\). If all \(m_i>0\), both ends are nonzero and of magnitude \(\prod m_i\); they are the actual normalized Alexander ends by the true cyclic-cover comparison. In the monic breadth-two case each positive integer \(m_i\) must therefore be one, giving the factor-three lower bound. The zero-end case is now covered by the parity argument, not by an application of a fibre criterion lacking its homology-product hypothesis.
