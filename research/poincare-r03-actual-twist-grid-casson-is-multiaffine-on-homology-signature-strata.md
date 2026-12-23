# The Casson invariant on an actual twist grid is multiaffine on fixed homology-sign and signature strata

Let \(M\) be an actual oriented integral homology sphere, and let \(b_1,\ldots,b_k\) be disjoint actual framed knots in \(M\), with the true framing longitudes \(\lambda_i\), oriented together with their actual meridians \(\mu_i\). In particular these may be the actual framed level cuffs of a Heegaard splitting. For \(n\in\mathbb Z^k\), let \(M_n\) denote the actual fillings at \(\mu_i+n_i\lambda_i\). Write \(A\) for the integral framed linking matrix of the knots in \(M\), using the actual surface framings when these are level cuffs, \(D_n=\operatorname{diag}(n_i)\), and \(d(n)=\det(I+D_nA)\). In a fixed integral surgery presentation specified below, write \(\sigma(n)\) for the real signature of its linking matrix. On the part of the actual grid with fixed \(d(n)=\epsilon\in\{+1,-1\}\) and fixed \(\sigma(n)\), \(\lambda_{\rm Casson}(M_n)\) is the restriction of a rational multiaffine polynomial in \(n_1,\ldots,n_k\). Here multiaffine means degree at most one in each individual variable, not that the total degree is one.

In particular if \(A\) has rank one then the signature is automatically constant on each signed real homology hyperplane. For two such cuffs the actual Casson invariant is a polynomial of degree at most two on each of
\[
                   a m+b n=0,\qquad a m+b n=-2,
   \qquad A=\begin{pmatrix}a&\ell\\ \ell&b\end{pmatrix}.
\]
This does not require that the two cuffs be homologous in the level surface. Each line with a nonzero polynomial has at most two simply connected outputs. A polynomial identically zero on that line is not a test.

## 1. One fixed integral link, with the actual zero exponents included

Present \(M\) by [Lickorish's integral surgery theorem](https://doi.org/10.2307/1970373) on a fixed link \(J\) in \(S^3\), with unimodular symmetric integral matrix \(P\). The actual framed cuff link and its small tubes can be isotoped off the surgery cores and then into the original \(J\)-exterior. Indeed the complement of the cores in the attached solid tori consists of torus product collars; push the compact cuff tubes out through those collars. The physical framed longitudes then have fixed integral framings in that \(S^3\) presentation. This use of a surgery presentation does not recognize \(M\) as \(S^3\).

Add one small genuine meridional unknot about each lifted cuff knot, linking it \(+1\), with integer framing \(-n_i\). Give the cuff itself its fixed actual framing (an integer in the \(S^3\) presentation). The local marking can be checked without any restriction \(n_i\ne0\). In the original outer solid-torus neighborhood of the cuff, the link consisting of its core and this meridional circle has exterior \(S^1\times\)pair of pants, where the product direction is the old meridian. The true preferred longitude of the meridional circle is that product direction (the parallel meridional circles have linking zero). Filling the cuff with its fixed integral framing is distance one from this fibre and leaves a torus product. In its homology the inner preferred longitude of the cuff differs from its outer preferred longitude by \(+\mu_{\rm small}\); the sign is that of the genuine linking \(+1\) with the small meridian, equivalently the relation between the two sections in the punctured original annulus. If the fixed cuff framing is \(f\) in the \(S^3\) presentation, the two filling relations in the local model are
\[
      \lambda_{\rm out}^{0}+f\mu_i+\mu_{\rm small}=0,
          \qquad \mu_i-n_i\mu_{\rm small}=0 .
\]
After the first product filling the second one gives a genuine solid torus and its outer meridian is \(\mu_i+n_i(\lambda_{\rm out}^{0}+f\mu_i)=\mu_i+n_i\lambda_i\), a primitive slope. In particular \(n_i=0\) gives the original outer meridian, without deleting any variable component from the diagram. Other slopes are unchanged because the construction is inside this true outer tube.

If \(C\) is the fixed \(J\)-to-cuff linking block and \(R\) the fixed cuff framed block in \(S^3\), the whole integral linking matrix for this *same underlying link* is
\[
                 B(n)=
             \begin{pmatrix}
                    P&C&0\\ C^{\mathsf T}&R&I_k\\ 0&I_k&-D_n
             \end{pmatrix}.
\]
The linking matrix in the actual \(M\) is \(A=R-C^{\mathsf T}P^{-1}C\): in the genuine exterior, eliminating the auxiliary meridians through \(P\mu_J+C\mu_{\rm cuff}=0\) gives exactly this longitude matrix. Eliminate the \(P\) block, then interchange the last two block columns and take the Schur complement of \(I_k\). This gives
\[
                 \det B(n)=\det(P)(-1)^k d(n)
\]
as a polynomial identity, including zero exponents. Thus \(d=\pm1\) is exactly the integral homology condition in this grid.

## 2. In degree one, all Gaussian contractions are minors

Use [Bar–Natan–Lawrence, Theorem 6, Eq. (23), PDF p. 15](https://www.math.toronto.edu/~drorbn/papers/RationalSurgery/RationalSurgery.pdf#page=15), with all coefficients integral, so every denominator is one and every Dedekind term vanishes. The coefficient of its closed theta diagram is a fixed nonzero multiple of the Casson invariant on the integral homology outputs ([Remark 5.4, PDF p. 21](https://www.math.toronto.edu/~drorbn/papers/RationalSurgery/RationalSurgery.pdf#page=21)). The exponential in (23) gives a degree-one contribution linear in the signature and in the trace of \(B(n)\). In the remaining formal Gaussian integral, all diagrams after removing the complete strut exponential are independent of \(n\): the underlying zero-framed link and the one wheel factor per component are fixed, and each framing occurs only in the diagonal strut exponential. The remaining Gaussian pairing attaches legs using the signed inverse linking matrix, as in [their §2.2](https://www.math.toronto.edu/~drorbn/papers/RationalSurgery/RationalSurgery.pdf#page=7).

For the theta coefficient there are exactly two trivalent vertices before pairing, since the operation only glues legs. A tadpole vanishes by antisymmetry. The strut-free diagrams that remain and can contribute have zero, two, four, or six legs. The no-leg terms are constant; the two-leg terms give entries of the inverse matrix. In the four-leg case the two vertices are joined by one original edge, with two legs at each vertex. Pairings joining leaves at the very same vertex would give a tadpole; the two possible cross-pairings give theta diagrams with opposite signs by interchanging the two half-edges at one vertex. Their signed sum is a \(2\times2\) minor of the inverse matrix. In the six-leg case there are two disjoint \(Y\)'s. Again only cross-pairings survive, and the permutation of the three half-edges changes the theta orientation by its sign. The signed sum of the six cross-pairings is a \(3\times3\) minor. Repeated colours cause no exception: these same signed sums then vanish if the corresponding rows or columns repeat. Multiplicities from the Gaussian exponential are fixed constants, as it counts each leg matching once apart from the common normalized coefficient. Thus the parameter-dependent contribution is a fixed linear combination of minors of orders one through three, not arbitrary products of inverse entries.

By the complementary minor identity for an inverse, each such minor is, up to sign, \(\det B(n)[J^c,I^c]/\det B(n)\). Every complementary determinant is multiaffine in the \(n_i\), since each variable occurs in just its own single diagonal entry of \(B(n)\). On a fixed \(d=\epsilon\) the denominator is constant, and on a fixed signature stratum the extra signature and trace terms give a constant and an affine polynomial respectively. This proves the assertion for the whole stated stratum, with no sign restriction on the exponents.

## 3. Rank one, and the actual two-cuff residual lines

If \(A\) has rank one, then \(\det(I+D_nA)=1+\operatorname{tr}(D_nA)\), since every higher principal minor of \(D_nA\) vanishes. Each real level \(d(n)=\epsilon\) is an affine hyperplane, and along it the real symmetric matrix \(B(n)\) is nonsingular. Its signature is therefore constant on the entire connected hyperplane. In two variables, a multiaffine polynomial restricts to an ordinary polynomial of degree at most two in any affine integer parametrization of either homology line. A simply connected integral homology sphere has Casson invariant zero directly from the signed irreducible-representation definition. Hence a nonzero polynomial rules out all but at most two points on that line, giving at most four candidates if both signed lines have nonzero polynomials. Three distinct actual points of a line suffice to recover its quadratic when available; a lower-dimensional or empty integer line needs no extrapolation. No claim is made in any identically zero case, or that a zero of the invariant must be simply connected.
