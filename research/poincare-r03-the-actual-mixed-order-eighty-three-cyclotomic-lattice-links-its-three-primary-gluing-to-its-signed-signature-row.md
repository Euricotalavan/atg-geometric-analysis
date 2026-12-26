# The actual mixed order-eighty-three cyclotomic lattice links its three-primary gluing to its signed signature row

## 1. True mixed lattice and its two finite-index marks (R563)

Keep the genuine positive order-83 half-integer icosahedral hyperbolic row over the actual SU(2)-cyclic integral homology sphere in the [eight actual residual theorem](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md). Its genuine oriented fibred page has an integral unimodular alternating pairing, preserved by the genuine return \(H\); the characteristic polynomial is \(\Phi_{20}\Phi_6\Phi_{14}\Phi_{42}\). By the [actual integral Bézout computation](poincare-r03-a-genuine-integral-cyclotomic-symplectic-block-has-a-prime-ramified-signature-parity-without-a-class-number-assumption.md#2-exact-sharpening-of-all-six-actual-icosahedral-rows), the \(\Phi_{20}\)-block splits off integrally and orthogonally. Write \(L\) for the actual integral rank-20 complementary unimodular alternating lattice. Here \(J=-H|L\) has order 21 and characteristic polynomial \(\Phi_3\Phi_7\Phi_{21}\), as in the [actual all-degree branched homology theorem](poincare-r03-an-actual-integral-cyclotomic-block-gives-an-exact-all-degree-branched-cover-homology-register.md).

Consider the genuine rational \(\Phi_{21}\)-block for \(J\), equivalently the actual \(\Phi_{42}\)-block for \(H\). Write \(F=\mathbb Q(\eta)\), where \(\eta\) is a primitive twenty-first root of unity, and identify this rational block with \(F\) so that \(J\) is multiplication by \(\eta\). Put \(I=L\cap F\) in this identification and write \(\widehat I\subset F\) for the image of \(L\) under the genuine rational block projection. Both are fractional ideals of the maximal cyclotomic order \(O=\mathbb Z[\eta]\). They are not assumed to agree. All rational complementary blocks are orthogonal to \(F\), by the same reciprocal-eigenvalue argument. Because \(I\) is a primitive abelian sublattice of \(L\), every integral linear functional on \(I\) extends integrally to \(L\). By true unimodularity of \(L\), the extension is pairing with some \(x\in L\); its restriction to \(I\) is pairing with the projection of \(x\). Conversely every such projection pairs integrally with \(I\). Hence
\[
                     \widehat I=I^\vee
\]
is exactly the dual for the genuine alternating pairing on this block.

Write \(\zeta=-\eta\), a primitive forty-second root (so the actual \(H\) is multiplication by \(\zeta\)). As before the true pairing on \(F\) is \(\Omega(x,y)=\operatorname{Tr}(b x\bar y)\), \(b\ne0,\ \bar b=-b\). The canonical skew codifferent generator for this actual \(H\)-factor is \(b_0=\zeta^5/\Phi_{42}'(\zeta)\), as proved in the general prime-ramified norm theorem. Put \(u=b/b_0\in F^+\), the maximal real subfield, and the integral ideal
\[
                          A=I\widehat I^{-1}\subset O.
\]
Indeed \(\widehat I=b^{-1}O^\#\bar I^{-1}\) by the dual trace formula with the invertible maximal-order ideals. Therefore
\[
                               uI\bar I=A.                   \tag{1}
\]
This identity keeps the true finite index between intersection and projection rather than claiming unimodularity of the separated rational \(\Phi_{42}\)-block.

The actual complementary polynomial \(\Phi_3(J)\Phi_7(J)\) kills the other two blocks. Applied to an element of \(L\) it gives an element of \(I\) whose \(F\)-coordinate is multiplication by \(\Phi_3(\eta)\Phi_7(\eta)\) of the old projection. Thus
\[
                          (\Phi_3(\eta)\Phi_7(\eta))
                                   \subset A\subset O.        \tag{2}
\]
Here \(1-\eta\) is a unit (its norm is \(\Phi_{21}(1)=1\)). Consequently \(\Phi_3(\eta)=(\eta^3-1)/(\eta-1)\) generates precisely the product of the two primes above 7, each to exponent one; \(\eta^3\) has order seven, and \(7\) splits in the quadratic field \(\mathbb Q(\eta^7)\) of third roots. Likewise \(\Phi_7(\eta)=(\eta^7-1)/(\eta-1)\) generates the unique prime above 3 to exponent one; the order of \(3\bmod7\) is six, so this prime has residue degree six. For an explicit valuation verification, on the prime-conductor subfields \(1-\eta^3\) and \(1-\eta^7\) are the uniformizers at their respective totally ramified primes, and adjoining the other prime-conductor roots is unramified at each of those primes, of residue degrees one and six respectively. This is the usual cyclotomic prime factor calculation [Milne, Theorem 6.4 and its proof, physical p.101](https://www.jmilne.org/math/CourseNotes/ANT.pdf#page=101), or follows by reduction of the other prime cyclotomic polynomial, whose roots have the indicated multiplicative orders. The two primes over 7 are exchanged by conjugation, and the prime over 3 is unique. Since (1) is conjugation invariant, (2) gives exact binary gluing marks of the actual integral lattice:
\[
                           A=\mathfrak P_3^{\,\epsilon_3}
                       (\mathfrak P_7\bar{\mathfrak P}_7)^{\epsilon_7},
                \qquad \epsilon_3,\epsilon_7\in\{0,1\}.         \tag{3}
\]
In particular the true index \([\widehat I:I]=N_F(A)=3^{6\epsilon_3}7^{2\epsilon_7}\), independently of a choice of fractional ideal coordinates. These exponents measure the actual gluing of this rational primitive block with the other integral pieces; there is no claimed simultaneous topology of the sloped caps.

## 2. Exact sign–gluing relation for the genuine primitive 42-root jumps

Scale both fractional ideals by the same principal scalar to make \(I\) integral and coprime to 7, as in the explicit CRT step of the general norm proof. This leaves \(A\) unchanged and divides \(u\) by a totally positive element, preserving every real sign. Each prime-ideal norm in \(I\) is \(1\bmod7\) because the reduction of the primitive seventh root at any prime not over 7 still has order seven. Thus \(N_F(I)\equiv1\bmod7\). Taking norms in (1) with the two exact prime norms in (3) gives
\[
                    |N_{F^+/\mathbb Q}(u)|
                       ={3^{3\epsilon_3}7^{\epsilon_7}\over N_F(I)} .
\]
It remains to determine its sign even when \(u\) itself is not a local unit at 7.

Use the explicit real field element
\[
                         \pi=(\eta^3-\eta^{-3})(\eta^7-\eta^{-7}).
\]
Each factor is purely imaginary, so their product is real. At both primes over 7, the first factor has valuation one (divide by \(\eta^3-1\), leaving a unit since \(7\ne2\)), and the second is a unit (a primitive third root remains primitive there). Its exact absolute real norm is \(7\cdot27\), because the norms to \(\mathbb Q\) from \(F\) of these two factors are \(7^2\) and \(3^6\) respectively. This also follows by multiplying their absolute values on the full primitive seventh and third root sets, repeated in the appropriate compositum degrees. Its **signed** real norm is
\[
                              N_{F^+/\mathbb Q}(\pi)=-189.
\]
Indeed the six embeddings of \(F^+\) into \(\mathbb R\) are represented by the embeddings of \(F\) that fix the chosen primitive third root \(\eta^7\): each complex-conjugate pair has one with that property. These send \(\eta^3\) to the six primitive seventh roots. The factor \(\eta^7-\eta^{-7}\) is therefore a common nonzero pure imaginary constant, while the sine of the argument of the varying seventh root has three positive and three negative signs. Their products have three negative and three positive real signs, proving the sign.

By (1), (3), and the local neutrality of \(I\) at 7, the real element \(v=u/\pi^{\epsilon_7}\) is a unit at the unique prime of \(F^+\) over 7. This prime is totally ramified of real degree six and residue field \(\mathbb F_7\), by the previous exact inertia argument for conductor \(3\cdot7\). Thus the norm of \(v\) is \(1\bmod7\), since every conjugate has the same nonzero reduction and its sixth power is one. If \(s=\operatorname{sgn}N_{F^+/\mathbb Q}(u)\), the exact norm equation gives
\[
             N_{F^+/\mathbb Q}(v)
                ={s(-1)^{\epsilon_7}\,3^{3(\epsilon_3-\epsilon_7)}
                              \over N_F(I)}
                \equiv s(-1)^{\epsilon_3}\pmod7 .
\]
All rational denominators are prime to seven. We used \(3^3\equiv -1\bmod7\), so also its inverse has that same residue. Hence \(s=(-1)^{\epsilon_3}\).

The canonical skew generator \(b_0\) for the actual primitive \(\Phi_{42}\)-block has alternating imaginary signs at its six upper embeddings, by the derivative computation of the general norm parity theorem. Multiplication by \(u\) changes the product by its real norm sign. The genuine half-jumps at those six upper roots therefore satisfy the exact relation
\[
                              \boxed{\prod_{\operatorname{ord}t=42,\ 0<\arg t<\pi}
                                 e_t=-(-1)^{\epsilon_3}.}       \tag{4}
\]
No integral Bézout splitting of \(\Phi_{42}\) from \(\Phi_{14}\) or \(\Phi_6\) was used here. This is the corrected sign relation retaining the actual integral gluing.

## 3. The true branched-cover torsion detects these same two gluing marks

In the notation of the actual all-degree branched homology theorem, for even \(d\) with \(g=\gcd(d,21)=3\) or \(7\), put \(\ell=21/g\). The actual \(T=J^d\) has order \(\ell\); split locally at \(\ell\) by \(U=J^\ell\) of order \(g\) as in that theorem. The \(U\)-fixed block contributes one \(\mathbb Z/\ell\). On the actual other \(U\)-block the rational \(T\)-fixed block is the primitive \(g\)-root factor and the rational \(T\)-nonfixed block is precisely \(F\). Consequently its actual \(T\)-norm kernel lattice is the localization \(I_\ell\) of \(I\), and its true projection to that kernel's rational block is \(\widehat I_\ell\): the projection of the \(U\)-fixed lattice to \(F\) is zero. The \(T-I\) map kills the rational fixed part, so its image on the entire actual other \(U\)-lattice is exactly \((T-I)\widehat I_\ell\), contained in \(I_\ell\). The actual torsion of the cokernel on this part is
\[
                            I_\ell/(T-I)\widehat I_\ell.
\]
This is precisely the norm-kernel description of torsion proved in the all-degree theorem, now with the actual projected image retained.

On \(F\), the multiplication \(T-I\) is nonzero and has exact determinant absolute value \(\ell^{12/(\ell-1)}\), since each primitive \(\ell\)-th root occurs \(12/(\ell-1)\) times. Applying this injective map to the inclusion \(I_\ell\subset\widehat I_\ell\) preserves its index; from (3) the index is \(3^{6\epsilon_3}\) if \(\ell=3\), and \(7^{2\epsilon_7}\) if \(\ell=7\). Since all this torsion is annihilated by \(\ell\) from the true norm-kernel argument, its rank over \(\mathbb F_\ell\) is exactly \((g-1)(1-\epsilon_\ell)\). Including the one fixed-\(U\) block contribution, the actual mixed factor of the genuine branched-cover homology is
\[
                      \boxed{C(d)=\mathbb Z^{g-1}
                           \oplus(\mathbb Z/\ell)^{\,1+(g-1)(1-\epsilon_\ell)}.} \tag{5}
\]
The true \(\Phi_{20}\) block contributes independently \(G_{20}(d)\) from the earlier exact article.

Finally the [actual signed parity table](poincare-r03-a-genuine-integral-cyclotomic-symplectic-block-has-a-prime-ramified-signature-parity-without-a-class-number-assumption.md#2-exact-sharpening-of-all-six-actual-icosahedral-rows) gives exactly three necessary sign sequences at \(p=83\), in the fixed actual upper-angle order. Their primitive 42 positions are \(1,4,8,9,12,14\). The sequences \(\texttt{----------+--+}\) and \(\texttt{--------+-----}\) each contain one positive sign on these positions, whereas \(\texttt{---------+--+-}\) has none. Thus (4) forces \(\epsilon_3=0\) in the first and third cases, and \(\epsilon_3=1\) in the middle case. In particular for the genuine meridional degree-14 branched cover, \(G_{20}(14)=0\) and (5) gives
\[
\boxed{
\begin{array}{c|l}
\text{actual signed row}&H_1(W_{14};\mathbb Z)\\\hline
\texttt{----------+--+}\text{ or }\texttt{--------+-----}
    &\mathbb Z^6\oplus(\mathbb Z/3)^7\\
\texttt{---------+--+-}
    &\mathbb Z^6\oplus\mathbb Z/3 .
\end{array}}
\]
The independent binary mark \(\epsilon_7\) remains undetermined here, retaining the genuine two possible exponents in \(H_1(W_6)\) of (5). This is a genuine signed correlation of the true integral page and its actual branched covers, not an existence or old sphere recognition result. ∎
