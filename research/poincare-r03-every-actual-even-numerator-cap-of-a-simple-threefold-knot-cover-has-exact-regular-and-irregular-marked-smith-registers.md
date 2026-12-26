# Every actual even-numerator cap of a simple threefold knot cover has exact regular and irregular marked Smith registers

Supply a genuine simple irregular threefold knot cover Q→S³ of the independently known sphere with oriented integral homology sphere source Q and actual distinct ramification B and pseudobranch J over its base knot K. Let N be its genuine S3 regular closure, T=H1(N;Z), and k=lk_Q(B,J)/2. The [actual determinant and inertia register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md) gives T finite odd with actual sign action and all genuine pairwise inertia linkings k, and the [regular zero-cap register](poincare-r03-the-actual-regular-threefold-closure-preferred-zero-cap-has-an-exact-equivariant-homology-and-torsion-linking-register.md) supplies the genuinely marked equivariant regular exterior splitting. Neither B nor J needs to bound a disk.

Let p/q be an actual primitive slope with p even, i.e. gcd(p,q)=1, so q is odd and nonzero. Put

\[
         a=p/2,\qquad c=qk,\qquad d=a-3c.
\]

There are true ordinary unbranched degree-three irregular and degree-six regular coverings of the actual filled base S³_{p/q}(K), obtained from the corresponding real core exteriors by actual primitive marked fillings. Call their sources W_I,W_R. On their actual meridian coordinates, their first homology groups are exactly

\[
 H_1(W_I;\mathbb Z)=\mathbb Z^2/R_I\mathbb Z^2,
 \quad R_I=\begin{pmatrix}a-c&2c\\2c&2a-4c\end{pmatrix},
 \qquad
 H_1(W_R;\mathbb Z)=T_{\rm sign}\oplus\mathbb Z^3/R_R\mathbb Z^3,
 \quad R_R=d I+cjj^T,
\]

where j=(1,1,1)^T, and the regular display is equivariant for the actual S3 action permuting the true meridians, with the sign action on T. In the nonsingular case ad≠0 let l=gcd(a,c)>0 and b=gcd(a−c,2c)>0 (gcd denotes nonnegative gcd of signed integers). The exact abstract Smith registers are

\[
  H_1(W_I)=C_b\oplus C_{|2ad|/b},\qquad
 H_1(W_R)=T\oplus C_l\oplus C_{|d|}\oplus C_{|ad|/l}.
\]

The singular cases (C_1 trivial) are

| actual row | H1(W_I) | H1(W_R) |
|---|---|---|
| a=0,c=0 | Z² | T⊕Z³ |
| a=0,c≠0 | Z⊕C_|c| | T⊕Z⊕C_|c|⊕C_{3|c|} |
| d=0,c≠0 | Z⊕C_{2|c|} | T⊕Z²⊕C_|c| |

In the nonsingular case the oriented torsion linking forms on the displayed genuine meridian quotient summands are respectively \(-q x^TR_I^{-1}y\) and \(-q x^TR_R^{-1}y\) modulo Z, with genuine T summand of the latter orthogonal and carrying its original form b_N. These are actual cap identities, not finite-group or closed-manifold recognition.

## 1. Actual marked ordinary coverings at every even numerator

Both genuine exterior coverings arise from the original S3 monodromy, whose actual positive meridian is a transposition and whose actual preferred longitude is identity, as checked in the regular and irregular zero-cap marking theorems. The genuine killed loop pμ+qλ therefore has identity monodromy exactly when p is even. Under the present assumption the ordinary exterior coverings extend with their same deck/coset markings over the actual filled base: on each actual torus take the primitive slope mapping to pμ+qλ with degree one; the actual solid-torus filling extends each boundary cover unbranched along the core with its boundary covering degree. This gives genuine connected degree-three and regular degree-six manifold covers.

On the irregular exterior X=Q−int(νB∪νJ) the genuine images of the preferred bases were computed in the [irregular zero-cap lifting theorem](poincare-r03-the-actual-two-core-threefold-exterior-lifts-the-preferred-zero-cap-and-detects-the-base-fibre-class.md):
\[
  p_*\mu_B=2\mu,\quad p_*\lambda_B=\lambda+2k\mu,
  \qquad p_*\mu_J=\mu,\quad p_*\lambda_J=\lambda+4k\mu.
\]
Here p_* denotes the actual covering pushforward (distinct from the integer p in the slope). Thus the actual degree-one slopes on the two real tori are
\[
 (a-qk)\mu_B+q\lambda_B,\qquad (2a-4qk)\mu_J+q\lambda_J .
\]
There are two parallel elevations on the degree-two B torus and one on J. The vectors are primitive since a and q are coprime and q is odd. The two genuine preferred longitudes in the actual exterior H1=Z² represent 2k μ_J and 2k μ_B respectively, and the true primitive filling relations are exactly the two columns of R_I. As usual an actual solid torus contributes no additional H1 generator after its core is eliminated by the actual complementary boundary longitude.

On the regular X_N exterior there are three actual tori of degree two over the base, each with real preferred bases (μ_i,λ_i) of its integrally nullhomologous oriented F_i. The actual maps are μ_i→2μ and λ_i→λ+4kμ. Thus the genuine degree-one slopes are
\[
                       (a-2qk)\mu_i+q\lambda_i .
\]
They are primitive by gcd(a,q)=1, and each has two parallel actual elevations. The previously verified exact integral equivariant splitting of genuine exterior homology is T_sign⊕Z³ on the actual meridians. Each actual λ_i represents k times the sum of the other two meridians and has zero T coordinate. Consequently the three true primitive filling relations are precisely the columns of R_R, whose diagonal entries are d+c=a−2c and whose other entries are c. They lie in the actual permutation summand. This proves all the displayed marked quotients and the exterior origin of their deck actions.

## 2. Integral Smith calculations and nonsingular linking forms

Direct expansion gives det(R_I)=2a(a−3c)=2ad, while R_R has eigenvalue a on the j-line and d on its perpendicular two-space, so det(R_R)=a d². In the nonsingular case the first determinantal divisor of R_I is gcd(a−c,2c,2a−4c)=gcd(a−c,2c)=b, since 2a−4c=2(a−c)−2c. The second is |2ad|.

The first determinantal divisor of R_R is gcd(d+c,c)=gcd(a,c)=l. Every 2×2 minor is either a principal one d(d+2c), a distinct-row-and-column one ±dc, or zero; these values follow immediately from the diagonal-plus-constant matrix and occur among its minors. Their gcd is |d| gcd(d+2c,c)=|d|l. The third divisor is |a d²|. Dividing successive determinantal divisors gives exactly l,|d|,|ad|/l. In particular l divides d (as gcd(a,c)), so these are the ascending Smith factors.

If a=c=0 both matrices vanish. When a=0,c≠0, the regular matrix c(jj^T−3I) is rank two with determinants |c| and 3c² by the same computation, and the irregular matrix c[−1,2;2,−4] has rank one with entries of gcd |c|. When d=0,c≠0, a=3c and the regular matrix is cjj^T, rank one, and the irregular matrix is 2c times the all-ones 2×2 matrix, rank one. Their entries give precisely the remaining stated singular rows. These exhaust every singular case since det(R_I)=2ad and det(R_R)=ad².

For completeness the nonsingular linking formulas use the same physical chain construction as the actual preferred-zero cases. In either real exterior let C_i be a punctured oriented Seifert surface chain for the corresponding actual nullhomologous core in its genuine rational (or integral) homology sphere, with true boundary λ_i minus the signed pairwise linking meridian sum. The real filled meridian disk D_i has boundary equal to its actual slope m_i μ_i+qλ_i. Thus D_i−qC_i (with boundary-supported chain adjustments) has boundary equal to the i-th true relation column R e_i, and intersects a genuine inward push of μ_j in the original exterior collar with signed multiplicity −qδ_ij: the positive own meridian meets the Seifert surface collar once, the other true puncture rims are meridional and their parallel pushed meridians can be chosen disjoint. This is the same actual collar calculation proved for the preferred-zero cap and handles signed q directly. For x,y represented by integral meridian vectors choose a positive integer n with n R^{-1}x integral; the corresponding linear combination of these actual chains has boundary nx, and its intersection with y is −nq x^T R^{-1}y (R is genuinely symmetric). This proves the displayed convention for both nonsingular meridian forms. The actual T summand in the regular exterior is finite already before filling by the linking-kernel retraction. Its bounding-multiple chains live in that genuine exterior and can be moved away from a thin boundary collar while fixing the chosen interior cycles, so the pairing on T is exactly b_N and orthogonal to the meridian summand, as before. □
