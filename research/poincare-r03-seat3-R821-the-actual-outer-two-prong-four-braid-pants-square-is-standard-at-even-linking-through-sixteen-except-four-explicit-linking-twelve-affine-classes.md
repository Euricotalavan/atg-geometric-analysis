# Small-linking affine reverser register for the actual outer-two-prong four-braid pants comparison

Supply the actual irreducible simply connected original source with both transverse caps, single lower branch closed four-braid, pseudo-Anosov lower exterior two-prong and actual affine torus model of
research/poincare-r03-seat3-R821-an-actual-outer-two-prong-pseudo-anosov-four-braid-pants-square-has-a-primitive-fixed-point-displacement-and-recognizes-the-source-at-linking-two.md
and the cap-preserving time-reverser recognition of
research/poincare-r03-seat3-R821-an-actual-outer-two-prong-four-braid-pants-square-with-an-integrally-cyclic-torus-monodromy-has-a-cap-preserving-time-reversing-involution-and-recognizes-the-source.md.
Assume the true linking coefficient has magnitude at most sixteen. Recall that it is nonzero even in this actual n=2 row.

Then Q is known S³, except possibly the following FOUR explicit signed integral conjugacy representatives, all at |L|=12:
\[
M=\begin{pmatrix}-8&-5\\-3&-2\end{pmatrix},\quad
\begin{pmatrix}-8&-3\\-5&-2\end{pmatrix},\quad
\begin{pmatrix}13&4\\3&1\end{pmatrix},\quad
\begin{pmatrix}13&3\\4&1\end{pmatrix}.
\]
These four are the remainder of a complete sufficient-reverser search, NOT assertions that they are distinct up to arbitrary GL2 conjugacy, realized by actual source charts, nonreversible by all methods, or nonstandard. In particular all actual n=2 rows with even 0<|L|≤10, and also |L|=14 or16, are recognized.

## 1. Finite exhaustive register of actual affine matrix possibilities

The actual capped page is an oriented Anosov torus with matrix M∈SL2(Z). The true both-page-cap torus-bundle homology gives
\[
|\det(M-I)|=|2-\operatorname{tr} M|=|L|,
\qquad \gcd(\text{entries of }M-I)=1.
\]
No assumption about the original Q's rank beyond SC is added here; this is the earlier genuine marked Smith calculation. In particular \(|\operatorname{tr}M|\le18\).

Put
\[
U=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad
V=\begin{pmatrix}1&0\\1&1\end{pmatrix}.
\]
Every hyperbolic integral SL2 matrix is, up to sign and SL2 integral conjugacy, a positive word in U,V containing both letters. This is the elementary modular normal-form argument: in PSL2Z=C2*C3 take generators S and SU (orders two and three, respectively); cyclically reduced infinite-order words alternate S with (SU)^{±1}. The two corresponding products lift, up to central sign, to U and V. A word in one letter alone is parabolic, so a hyperbolic matrix uses both. One can cyclically rotate the word by integral conjugacy to start UV, and then its matrix is strictly positive. This standard positive-conjugacy formulation is also given by Guéritaud, *On canonical triangulations of once-punctured torus bundles and two-bridge link complements*, Geometry & Topology 10 (2006), 1239–1284, §2, https://irma.math.unistra.fr/~gueritaud/canonical-triangulations.pdf, from the Farey cutting word. Choose the sign to give the original signed trace.

A positive word starting UV has trace3 initially; each subsequent letter increases trace by one of the strictly positive off-diagonal entries. Thus the complete search at absolute trace≤18 is obtained by recursively starting UV, appending either letter, and stopping only when trace exceeds eighteen. Canonicalizing cyclic rotations (lexicographically, with U denoted L and V denoted R in the literal artifacts) preserves all conjugacy possibilities. Retain only the two signed choices with |2−tr M| a positive even integer ≤16 and Smith gcd equal to one. This does not discard any genuine candidate.

Independently every strictly positive integral matrix \(\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\) of determinant one and trace≤18 can be listed by \(a,d>0,a+d≤18,bc=ad-1>0\), enumerate all positive divisors b of ad−1. Recover its positive word by deterministic first-letter subtraction of the smaller row from the larger row until identity. At a positive step of determinant one the rows are componentwise comparable: if \(a>c,b<d\), then writing a=c+x,d=b+y gives det=xb+cy+xy≥3; the opposite incompatible inequalities give negative determinant. The elementary row subtraction (or the final unit triangular matrix) determines the first U or V and decreases the sum of entries, keeping nonnegative determinant one. At a zero entry, the determinant condition either gives a unit triangular matrix or identity, and it terminates. This second search is independently complete for the positive matrices themselves; it does not rely on the trace-growth recursion.

## 2. Genuine compatible reverser certificate

Put \(D=\operatorname{diag}(1,-1)\). It conjugates U and V individually to their inverses, so \(D M(W)D=M(\operatorname{rev} W)^{-1}\) for every positive word W. For every split \(W=A B\) into two palindromic words (empty A is allowed), \(\operatorname{rev}W=B A\). Therefore
\[
R=M(A)D
\]
has determinant −1, square I (since A is a palindrome), and reverses the signed actual matrix M: \(RMR=M^{-1}\). Equivalently such palindromic splits are exactly positions where a cyclic shift of W equals its reversed word. This gives an explicit integral involution, not merely a rational conjugacy.

In the actual affine model the fixed point group of M is
\((M-I)^{-1}\mathbb Z^2/\mathbb Z^2\).
The actual displacement is one of its elements, indeed a generator by the earlier marked section difference result. We certify the stronger property that R acts as a UNIFORM sign \(\epsilon\in\{1,-1\}\) on the ENTIRE fixed-point group. It is equivalent to the division-free integral test
\[
(R-\epsilon I)\operatorname{adj}(M-I)\equiv0\pmod{|L|}
\]
entrywise: divide by \(\det(M-I)=\pm|L|\) to obtain integrality on the lattice. Alternatively independently enumerate the genuine finite fixed points with representatives \((x,y)/|L|\) where \(0≤x,y<|L|\) and \((M-I)(x,y)^T=0\bmod |L|\), then test the same sign on all. The denominator bound follows from the same adjugate identity. Every retained certificate therefore satisfies the actual reverser theorem's displacement hypothesis. If the sign is negative, use −R to fix the two genuine marked points.

## 3. Exact independent enumerations

The two complete authors' enumerations return the same full sorted literal array of fifty rows, including every actual signed matrix and every certificate (prefix split position, sign, R). Invocation and exact shared artifacts:
- research/poincare-r03-r821-seat3-affine-small-linking-reverser-A.js, positive-word recursion and adjugate congruence, run by Function("return "+src)()().
- research/poincare-r03-r821-seat3-affine-small-linking-reverser-B.js, exhaustive positive determinant-one entry listing/root-word peeling and direct fixed-point grid, same invocation.
- research/poincare-r03-r821-seat3-affine-small-linking-reverser-raw.json, full JSON.stringify of either sorted result; no summarized-count-only comparison.

Exact row counts:

| Linking magnitude | Certified by an explicit integral compatible R | Not certified by this test |
|---:|---:|---:|
| 2 | 2 | 0 |
| 4 | 2 | 0 |
| 6 | 6 | 0 |
| 8 | 6 | 0 |
| 10 | 8 | 0 |
| 12 | 4 | 4 |
| 14 | 10 | 0 |
| 16 | 8 | 0 |

The four uncertified rows are exactly positive words LLLLRRR and LLLRRRR with positive sign (trace14), and LLRLR and LRLRR with negative sign (trace−10), giving the displayed matrices. Again no failure of every possible involution is inferred. All other rows furnish a genuine R with uniform sign on fixed point group, and their actual marked affine time reversal extends both transverse original caps by the earlier theorem and recognizes the irreducible SC source without using Poincaré.
