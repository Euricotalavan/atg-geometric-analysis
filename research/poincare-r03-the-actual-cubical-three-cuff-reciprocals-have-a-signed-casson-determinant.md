# The actual cubical three-cuff reciprocals have a signed Casson determinant

Keep the [genuine disjoint cubical three-cuff link](poincare-r03-three-actual-complementary-commutator-cuffs-can-be-chosen-disjoint-with-a-cubical-triple-zero.md) on a supplied actual strong genus-three integral-homology-sphere diagram. Use its actual oriented meridian and preferred longitude \((\mu_i,\lambda_i)\) and take the simultaneous reciprocal restorations \(\mu_i+n_i\lambda_i\), \(n_i\in\mathbb Z\). There is an integral numerical \(3\times3\) matrix \(U\), assembled from the three true Seifert page matrices, for which the genuine filled homology spheres satisfy
\[
 \lambda_{\mathrm{Casson}}(M_{\mathbf n})
   =\lambda_{\mathrm{Casson}}(M)+\det(\operatorname{diag}(n_1,n_2,n_3)-U)+\det U .
\]
In particular the true mixed cubic coefficient is \(+1\). The matrix is a way of organizing three real page pairings; it is not the Seifert matrix of a new common embedded surface.

## 1. Common page diagonals and the actual pair framings

In the genuine cubical near model let \(F_i\) denote the physical coordinate once-holed torus spanning \(K_i\), and \(x_j\) the true coordinate orbit for \(j\ne i\) on \(F_i\). These are the same actual oriented interior loops wherever they occur on two different pages. At their one intersection with the other coordinate orbit in \(F_i\) they give a genuine basis of its first homology. Their pushed parallels in the Seifert form are taken in the actual positive page normal direction. Give each page an orientation and transport the cubical coordinate normal fields by the one actual near homeomorphism. At \(x_j\) the two page normals are two constant coordinate axes of the true normal framing of that loop. Rotating between them through a fixed angle in that framing (changing the direction by a fixed \(\pi\) if a page orientation is reversed) homotopes the two push-offs through nonzero normal fields. The induced embedded parallels in the thin genuine tube are isotopic there. The resulting diagonal integer \(a_j=\operatorname{lk}(x_j,x_j^+)\) therefore does not depend on which of these two physical pages is used.

Likewise \(F_i\cap F_j\) is exactly the true \(x_k\) for the remaining index \(k\), with its induced orientation. The parallel used in the Sato–Levine term is a page-normal parallel of this intersection, equivalently a parallel obtained by pushing the two transverse coordinate sheets jointly. In the actual reference normal coordinates these are fixed vectors in the same framed normal plane along the whole \(x_k\); all are related by constant rotations. Thus its true self-linking is precisely \(a_k\). Reversing the common orientation of the two copies of \(x_k\) does not change this linking number. This argument uses the actual thickened coordinate field transported into \(A\), not geometric framing from an unrelated torus or an arbitrary clasp.

For each unordered pair \(j,k\), use the real Seifert pairing of \(F_i\) in its ordered basis \((x_j,x_k)\), where \(i\) is complementary, to define the off-diagonal entries \(U_{jk},U_{kj}\), and set \(U_{jj}=a_j\). The genuine normalized knot polynomial of \(K_i\) has coefficient \(d_i=\Delta_{K_i}''(1)/2=\det U_{\widehat i,\widehat i}\), by the usual genus-one Seifert determinant. This formula uses the actual orientation convention for the linking form; taking its transpose where a negative push convention is chosen leaves both this determinant and the diagonal intact.

## 2. The exact oriented surgery formula and the determinant

Use [Lescop, *Surgery formulae for finite type invariants of rational homology 3-spheres*, Proposition 6.1, physical PDF p. 15, printed p. 993](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=15), in its normalization equal to the Casson invariant on integral homology spheres. All three old linking numbers vanish by the actual cube pages, their classes have order one in the old integral homology sphere, and each \((1,n_i)\) filling has the stated actual preferred slope. Consequently each subset of fillings produces an integral homology sphere. If \(n_i=0\), its true meridian filling simply omits that component. For the other entries interpret the proposition's alternating sum with its displayed \((-1)^{|I|}\) as the corresponding forward difference with sign \((-1)^{|N|}\). The forward differences are therefore the indicated products of the \(n_i\) times \(\lambda'(L_{N})\), with no extra overall sign. For one component this coefficient is \(d_i\); for two \(i,j\), it is the negative of the Sato–Levine self-linking, hence \(-a_k\) by §1. For all three it is the square of the true triple intersection, hence \(+1\) since the three physical cube pages meet transversely exactly once. These are statements about genuine surfaces in the original complement and not about unmarked reference curves.

Summing the subset differences gives the exact polynomial
\[
 \lambda_{\mathrm{Casson}}(M_{\mathbf n})-\lambda_{\mathrm{Casson}}(M)
     = n_1n_2n_3-\!\sum_{\{i,j,k\}=\{1,2,3\},\,i<j} a_k n_i n_j
             +\sum_i d_i n_i .
\]
Expanding \(\det(\operatorname{diag}(\mathbf n)-U)\) by its diagonal variable choices yields the same three terms and constant \(-\det U\), proving the stated identity.

In particular \(|\lambda_{\mathrm{Casson}}(M_{\mathbf n})|>1\) once the three \(|n_i|\) are jointly sufficiently large: after division by \(|n_1n_2n_3|\), the coefficient of the leading term is of magnitude \(1\), while the normalized pair, single and constant terms are uniformly small as \(\min|n_i|\) increases. Thus those genuine reciprocal fills have infinite fundamental group by the [finite-IHS Casson bound](poincare-r03-a-finite-original-has-casson-absolute-value-at-most-one-and-even-cable-reciprocals-separate.md). Neither this polynomial nor this finite-group exclusion identifies the untouched original or decides arbitrary exceptional filling pairs.
