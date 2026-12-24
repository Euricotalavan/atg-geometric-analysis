# The actual odd multiprobe grid has an exact cyclic-cover torsion law in every degree

Use the same supplied fixed original splitting and actual \(r\ge2\) three-twist probe links of the [simultaneous odd, individually Alexander-trivial theorem](poincare-r03-simultaneously-odd-actual-multiprobes-can-all-have-trivial-individual-alexander-modules.md), with its genuine tree \(\mathcal T\) and actual mixed Seifert matrices \(D_n\). For \(m\ge2\) take the **marked** total character \(\mu_i\mapsto1\) in \(C_m\) on the actual signed meridian basis, and the associated actual exterior cover \(E_n^{(m)}\) and degree-\(m\) branched cover \(M_n^{\mathrm{br},m}\). The same marked character is canonical on the unmarked exterior only in degree two; no unmarked assertion here is made for its choice in other degrees.

There is a single \(n_0\) such that, for **every** \(n\ge n_0\) and **every** \(m\ge2\), the integral homology groups have free ranks and common finite torsion as follows:
\[
 \begin{aligned}
 H_1(E_n^{(m)})&\cong\mathbb Z^{\,1+m(r-1)}\oplus T_{n,m},\\
 H_1(M_n^{\mathrm{br},m})&\cong\mathbb Z^{\,(m-1)(r-1)}\oplus T_{n,m}.
 \end{aligned}
\]
If \(u_n=-1+2\varepsilon n\) is the trace of the true principal Seifert block, the common exact torsion order is
\[
 \boxed{\displaystyle
 |T_{n,m}|=\prod_{\zeta^m=1}\prod_{\lambda\in\operatorname{spec}(A_\mathcal T)}
 \left|\zeta+(1-\zeta)^2(\lambda^2+\lambda u_n)\right| .}
\]
Here eigenvalues of the genuine tree adjacency are counted with multiplicity. In each fixed degree \(m\ge2\) this order is eventually strictly increasing in positive \(n\), and its exact leading growth exponent is \((m-1)\operatorname{rank}(A_\mathcal T)\). The uniform \(n_0\) is for the stated ranks, not for strict inequalities simultaneously across all degrees. No branch-cover hyperbolicity is asserted.

## 1. Use the marked integral \(m\)-vertex chain, then compute its determinant

The genuine cut along all the actual pages gives one connected vertex piece \(X\), with its two actual faces at each cusp and its integral linking basis for \(H_1(X)\). The marked meridian map to the \(r\)-petal rose comes from these actual page crossings; pull it back to the \(m\)-vertex graph where each color goes from \(j\) to \(j+1\) modulo \(m\). In the resulting true graph of spaces the \(H_1\)-incidence of the page faces is, up to shifting the deck convention and taking a common sign,
\[
 C_{n,m}=D_n^{\mathsf T}-tD_n
       :\bigl(\mathbb Z[C_m]\bigr)^{2r}\longrightarrow
        \bigl(\mathbb Z[C_m]\bigr)^{2r}.
\]
Use the actual integral positive and negative face matrices from the [real two-vertex calculation](poincare-r03-actual-simultaneously-odd-multiprobe-exteriors-are-distinguished-by-their-intrinsic-double-cover-torsion.md#1-the-intrinsic-character-and-the-genuine-two-vertex-cover-calculation), putting the literal next-vertex shift \(t\) on one face. In particular this is an integral \(2rm\)-by-\(2rm\) homomorphism. Its cokernel injects in the actual cover \(H_1\), with free quotient the graph cycle group of rank \(1+m(r-1)\), by Mayer–Vietoris. The sequence splits as abelian groups because that quotient is free, without requiring a compatible splitting over the group ring.

The genuine filling slope on the \(i\)-th lifted torus for the branched cover is its primitive lifted meridian \(\mu_i^m\), paired with the true lifted longitude. Its graph image is the complete directed \(m\)-edge cycle of precisely that color, by following a true meridian crossing its own page once. These \(r\) cycles generate a primitive rank-\(r\) subgroup of graph homology: their sums on the disjoint color edge blocks span a direct summand of the whole integral edge chain group (choose one edge coefficient \(1\) in each block), hence a primitive subgroup of the graph cycle subgroup as well. The actual \(\mu_i^m\) classes project isomorphically onto this subgroup, so their span meets the injected incidence cokernel trivially. Actual branched filling kills just these \(r\) slopes in first homology; the remaining graph quotient is free of rank \(1+m(r-1)-r=(m-1)(r-1)\). Thus the same integral incidence cokernel contributes to each claimed homology. We do not replace the actual filled slopes by arbitrary homologous exterior slopes.

To compute the determinant of \(C_{n,m}\), diagonalize the cyclic shift **over the complex numbers for the determinant only**. Every \(m\)-th root \(\zeta\) supplies one block \(D_n^{\mathsf T}-\zeta D_n\), up to the chosen inverse shift. Its genuine cross blocks give the matrix
\[
 I_r\otimes (U_n^{\mathsf T}-\zeta U_n)
              +(1-\zeta)A_\mathcal T\otimes I_2 .
\]
Diagonalize the real symmetric adjacency matrix. The block for \(\lambda\) has determinant
\[
 \det(U_n^{\mathsf T}-\zeta U_n)
 +(1-\zeta)\lambda\,\operatorname{tr}(U_n^{\mathsf T}-\zeta U_n)
 +(1-\zeta)^2\lambda^2
        =\zeta+(1-\zeta)^2(\lambda^2+\lambda u_n).
\]
Indeed the first determinant is \(\zeta\), using the actual principal block with zero determinant and skew entry of magnitude one, and the trace is \((1-\zeta)u_n\). This computes the determinant of the actual integral matrix in the chain above. Whenever it is nonzero, the integral incidence cokernel is finite of order its absolute value. No eigenspace splitting over \(\mathbb Z\), or decomposition of its integral torsion as a product of specialized cokernels, is inferred.

## 2. A genuine uniform cyclotomic obstruction bounds all exceptional twists

The factors for \(\zeta=1\) or \(\lambda=0\) never vanish. For all others a zero would force
\[
              2-\zeta-\zeta^{-1}=(\lambda^2+\lambda u_n)^{-1}
                     \in\mathbb Q(\lambda).
\]
Thus \(\zeta\) satisfies a quadratic equation over \(\mathbb Q(\lambda)\), and \([\mathbb Q(\zeta):\mathbb Q]\le2[\mathbb Q(\lambda):\mathbb Q]\le2r\): the adjacency matrix is integral of size \(r\). If \(\zeta\) has exact order \(d\), this bounds \(\varphi(d)\) by \(2r\). There are only finitely many such orders. Indeed each prime power \(\ell^a\) dividing \(d\) has \(\ell^{a-1}(\ell-1)\le\varphi(d)\), bounding both the primes and their exponents. Hence there are finitely many candidate nontrivial \(\zeta\), **independent of \(m\)**. For each such \(\zeta\) and fixed nonzero \(\lambda\), the displayed equation determines at most one integer \(n\), since \(u_n\) is affine with nonzero slope. Only finitely many twist integers can therefore cause a vanishing determinant in any cyclic degree. Take \(n_0\) beyond all those integers. This proves the stated uniform finite cokernels, and hence the actual homology formulas.

For fixed \(m\), the absolute nonconstant factors can instead be read as
\[
 \left|1-(2-\zeta-\zeta^{-1})(\lambda^2+\lambda u_n)\right|.
\]
They are absolute values of real affine functions of \(n\) with nonzero slope for every \(\zeta\ne1\), \(\lambda\ne0\). Each is positive and strictly increasing for all sufficiently large positive \(n\), and there is at least one because \(r\ge2\) and the true tree adjacency is nonzero. All other absolute factors equal one. With \(s=\operatorname{rank}(A_\mathcal T)\), the exact asymptotic leading constant is also explicit:
\[
 |T_{n,m}| \sim
       m^{\,2s}\left(2^s\left|\prod_{\lambda\ne0}\lambda\right|\right)^{m-1}
          n^{\,s(m-1)} .
\]
Here \(\prod_{\zeta\ne1}(2-\zeta-\zeta^{-1})=m^2\), since each factor is \((1-\zeta)(1-\bar\zeta)\) and the product of the \(1-\zeta\)'s is \(m\). Thus each fixed marked cyclic degree has its own pairwise distinct late actual closed branched covers by their differing torsion orders, without changing the actual simultaneous odd conclusion or the individual trivial Alexander modules of the link family.