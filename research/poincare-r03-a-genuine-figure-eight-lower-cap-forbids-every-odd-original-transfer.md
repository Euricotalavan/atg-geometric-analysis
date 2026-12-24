# A genuine figure-eight lower cap forbids every odd original transfer

R495, seat 1. In the actual two-contact four-cusp winding grid with genuine figure-eight lower exterior, **no** reciprocal original has an \(SU(2)\) representation taking the actual first-middle preferred longitude to \(-I\). The exclusion holds at every winding pair, for every true upper attachment in this grid with odd lower-left entry, and does not require selecting or identifying the true lower tunnel word. It does not exclude \(+I\) or noncentral longitude values.

## 1. An exact binary-sign field automorphism of each actual lower class

Any compatible odd projective restriction to the true figure-eight \(N\) lifts to an \(SU(2)\) character with trace-zero actual preferred longitude, by the [two-circle odd register](poincare-r03-the-actual-odd-longitudinal-zero-target-has-two-circles-over-each-trace-zero-lower-character.md). Use its actual meridian generators \(A,B\), set \(x=\operatorname{tr}A=\operatorname{tr}B,\ y=\operatorname{tr}(AB)\), and let \(M\) be the meridian eigenvalue on the chosen genuine longitude eigenline. The [exact actual four-circle figure-eight computation](poincare-r03-an-actual-figure-eight-longitude-target-has-exactly-four-dense-odd-character-circles.md) gives
\[
        a_0=x^2=(5-\sqrt {17})/2,\quad
        a_0^2-5a_0+2=0,\quad
        y^2-(a_0+1)y+2a_0-1=0 .
\]
These are the whole marked lower trace-zero possibilities, with each choice of the sign of \(x\) allowed. The quoted computation uses the literal figure-eight character curve and peripheral equation from [Heusener–Porti, Example 51, physical PDF pp.20–21](https://www.recercat.cat/bitstream/handle/2072/537050/SchemeofCharacters.pdf?isAllowed=y&sequence=1#page=21) and [Côté–Manolescu, §6.2, physical PDF p.29](https://web.stanford.edu/~cm5/sl2c_knots.pdf#page=29). Put \(u=M^2\), \(F=\mathbb Q(a_0)\), and \(\mathscr K_0=\mathbb Q(i,u,y)\). Then the **equality** of fields
\[
                   \mathscr K_0=F\big(i,\sqrt{2-a_0},\sqrt{3-a_0}\big)
\]
holds with either of the actual choices of \(y\) and \(u\). Indeed \(u+u^{-1}=a_0-2\), \(u-u^{-1}=\pm i\sqrt{2-a_0}\) by \(a_0(4-a_0)=2-a_0\), and \(2y-(a_0+1)=\pm\sqrt{3-a_0}\). These equations give both inclusions and do not impose any unmarked ordering of the two eigenlines.

The element \(a_0\) is **not** a square in \(\mathscr K_0\). For an elementary justification of the quadratic-extension test, if an element \(d\) of a field is a square after adjoining \(\sqrt c\) and the extension is nontrivial, expand \((v+w\sqrt c)^2=d\); the mixed term gives \(v w=0\), so \(d\) or \(d/c\) was already a square. Iterating, a necessary condition here would be that \(a_0\) times a product of some of \(-1,2-a_0,3-a_0\) is a square in \(F\) (multiplication and division have the same square class). But
\[
            N_{F/\mathbb Q}(a_0)=2,\quad
            N_{F/\mathbb Q}(-1)=1,\quad
            N_{F/\mathbb Q}(2-a_0)=N_{F/\mathbb Q}(3-a_0)=-4 .
\]
The norm of any such candidate has odd \(2\)-adic valuation, impossible for a rational square. Thus \(\mathscr K_0(x)/\mathscr K_0\) is quadratic and its nontrivial automorphism \(\sigma\) fixes \(i,u,y\) and sends \(x\) to \(-x\). It sends \(M\) to \(-M\) because \(x=M(1+u^{-1})\) and \(u\ne-1\).

For any actual lower word \(w\), \(\operatorname{tr}(w)\in\mathbb Q(x,y)\), and \(\sigma\) acts on it by the actual unique nontrivial meridian sign character. To see this without a chosen normal form of the actual tunnel, write the word in the two genuine meridians. Cayley–Hamilton removes inverses and squares, and the identity \(BA+AB=x(A+B)+(y-x^2)I\) for the two represented matrices reduces its trace to a polynomial in \(x,y\). Changing both meridian matrices to their negatives replaces \(x\) by \(-x\) while keeping \(y\), multiplying the word by the abelianization sign. In coordinates with the true preferred lower fibre \(h\) represented by \(\operatorname{diag}(i,-i)\), let \(A_k\) denote the upper-left entry of a genuine lift of the actual lower \(k\)-image. The exact formulas
\[
     A_k=\tfrac12(\operatorname{tr}(k)-i\operatorname{tr}(hk)),\qquad
     \bar A_k=\tfrac12(\operatorname{tr}(k)+i\operatorname{tr}(hk))
\]
put both in \(\mathscr K_0(x)\). The genuine \(h\) has zero abelianization, so \(\sigma\) multiplies both entries by the same sign. In particular \(A_k^2, |A_k|^2\), and \(A_k/\bar A_k\) when defined are fixed. This is why no actual \(k\)-word identification is required.

## 2. The genuine connector and opposite-frame diagonals have different field signs

Apply the [actual odd inverse-core screen](poincare-r03-the-actual-odd-inverse-core-transfer-has-a-finite-two-parity-screen.md) in the same winding grid. Fix the reference lift \(X_1=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\), and put \(Q=\operatorname{diag}(q,\bar q)\) for the actual lower section's lift in these same axes. Since the true section \(q_0\) maps to a generator of \(H_1(N)\), it is \(\mu^{\pm1}\lambda^m\) in the true peripheral group. Thus \(q\) is a product of \(M^{\pm1}\) and a fourth root of unity, and \(\sigma(q)=-q\). The genuine second section is projectively \(X_2=X_1Q^{-1}\). Its chosen lift and \(X_1\) and \(h\) generate lifts of every genuine connector word: multiplication of these diagonal or antidiagonal matrices gives first nonzero entry \(z\) a monomial in \(i,q\), up to sign. No representation of the connector need be lifted as a group homomorphism for this word computation. For either axial or transverse \(F\) of the actual comparison, therefore \(z\in\mathscr K_0(x)\), with \(\sigma(z)\) and \(\sigma(\bar z)\) equal to \(z,\bar z\) multiplied by the same sign.

At the reference axes put \(R=\mathrm{diag}(q^{1/2},q^{-1/2})\), taking either square root. It sends \(X_1\) to \(X_2\) by conjugation in the chosen lifts and fixes \(H\), so sends the actual upper \(V_1\) to \(V_2\) projectively. Every target \(C\) in the odd screen is the inverse of a genuine conjugator from \(V_1\) to \(V_2\), hence \(C=C_0R^{-1}\) with \(C_0\) in the binary normalizer of the standard Klein axes. Write \(d_0\) for the upper-left entry of \(C_0\), so the target upper-left entry is \(d=d_0 q^{-1/2}\). The real upper identification moves the \(H\)-axis to a perpendicular axis, hence \(|d_0|=|d|=1/\sqrt2\).

For precision, the normalizer of the three unoriented coordinate axes in \(SO(3)\) is the group of the 24 orientation-preserving signed permutations. Its binary lifts are the 48 distinct unit quaternions
\[
 \{\pm1,\pm i,\pm j,\pm k\},
 \quad\{(\pm1\pm i\pm j\pm k)/2\},\quad
 \{(\pm e_i\pm e_j)/\sqrt2: i<j,\ (e_0,e_1,e_2,e_3)=(1,i,j,k)\}.
\]
Each list acts by signed permutations, directly by quaternion conjugation (the middle type cycles the coordinate axes up to signs, while the last type is a coordinate quarter-turn or a half-turn about an axis bisector). The count exhausts the double cover of those 24 rotations. The complex diagonal entry is the scalar plus the \(i\)-component. At absolute value \(1/\sqrt2\), its square and its ratio to its complex conjugate are nonzero elements of \(\mathbb Q(i)\). In particular
\[
           d^2=d_0^2q^{-1},\qquad
           d/\bar d=(d_0/\bar d_0)q^{-1}
\]
belong to \(\mathscr K_0(x)\) and are both negated by \(\sigma\). This computation **does not** require \(q^{1/2}\) to lie in that field.

Now if the actual \(F\) is axial, the inverse-core screen's candidate top-left entry is \(D=A_k^2z-|b|^2\bar z\), with \(|b|^2=1-|A_k|^2\). Thus \(D^2\) is fixed by \(\sigma\), and cannot equal the nonzero anti-invariant \(d^2\). If \(F\) is transverse, that entry is \(D=-2A_k\operatorname{Re}(b_\alpha\bar z)\). A match with \(d\ne0\) would give \(D/\bar D=A_k/\bar A_k\), fixed by \(\sigma\), and cannot equal the anti-invariant \(d/\bar d\). There is no need to put the variable bending phase or \(b_\alpha\) in a number field. This excludes both rows for every actual wound core and all allowed exact lower trace-zero classes. By the actual odd transfer equivalence, it excludes the original negative-central longitude sector on every reciprocal filling in this grid. Noncentral original representations, and the distinct honest zero-target screen at \(+I\), remain outside this theorem.
