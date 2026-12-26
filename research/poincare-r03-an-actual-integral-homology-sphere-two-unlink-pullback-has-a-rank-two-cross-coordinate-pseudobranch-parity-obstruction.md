# An actual integral homology sphere two-unlink pullback has a rank-two cross-coordinate pseudobranch parity obstruction

**Theorem.** Supply a genuine disjoint-branch two-unlink Piergallini pullback of the independently known sphere with actual oriented integral homology sphere source \(Q\), its actual \(S_3^2\) regular closure \(R\), and the two genuine full singleton branch sublinks \(J^{(1)},J^{(2)}\) in \(Q\). Let their actual component counts be \(m,n\) respectively. Write
\[
 C_{\rm low}=(\operatorname{lk}_{S^3}(K_{1,i},K_{2,j})\bmod2)
             \in M_2(\mathbb F_2),\qquad
 D_{\rm up}=(\operatorname{lk}_{Q}(J^{(1)}_i,J^{(2)}_j)\bmod2)
             \in M_{m,n}(\mathbb F_2)
\]
for the genuine lower and upper cross-link matrices in their actual component markings. Then:

* If \(C_{\rm low}=0\), the entire actual \(D_{\rm up}\) is zero.
* Otherwise the number of odd-sum columns of \(D_{\rm up}\) is either zero or two, as is the number of odd-sum rows. If \(o\) is the odd column count and \(r\) is the rank of the span of the even-sum columns, then \(o+2r\le2\); the exchanged row statement also holds. In particular \(\operatorname{rank}D_{\rm up}\le2\).
* More precisely, if both odd-sum counts are two, the actual support is exactly two ones in a two-by-two permutation pattern. If just the column count is two, the two nonzero columns are equal odd-weight vectors; if just the row count is two, the transposed statement holds. If both counts are zero, the rank is at most one, and if rank one it is an outer product of two nonzero even-weight vectors.

This concerns individual genuine upper link-component parities, irrespective of simple connectivity or an asserted low-contact realization. It requires the actual two-unlink regular closure and integral homology-sphere source. The converse is not asserted, and zero algebraic linking does not imply actual split or local links.

## 1. Genuine two-step branch over the source and its actual first-link classes

Use the original actual degree-thirty-six construction and its genuine subgroup quotient charts. Over the supplied \(Q\), the actual regular map \(R\to Q\) has true group \(C_2^{(1)}\times C_2^{(2)}\), and its entire genuine branch is the disjoint union \(J^{(1)}\sqcup J^{(2)}\), each on its own factor and with no joint inertia. Quotient first by the second factor. The actual intermediate \(N\) is the ordinary double branch of \(Q\) along \(J^{(1)}\), and the remaining actual ordinary double map \(R\to N\) branches along the full true inverse link \(L_2\) of \(J^{(2)}\). All these assertions are actual disjoint-branch subgroup-cover and meridional completion identities, exactly as in the previous degree-thirty-six theorem. The component counts \(m,n\) are also the genuine corresponding inverse-link counts in the two known coordinate spheres, by the actual singleton branch computation.

Let \(k=\mathbb F_2\). The ordinary linking meridians of \(J^{(1)}\) generate \(H_1(Q-J^{(1)};k)=k^m\), by integral homology-sphere duality. The actual order-two branch orbifold group
\[
       \Pi=\pi_1(Q-J^{(1)})/
                 \langle\!\langle\mu_1^2,\ldots,\mu_m^2\rangle\!\rangle
\]
has the same mod-two abelianization, as the imposed squares vanish there. Its actual sign character sends all true meridians to one, and its actual kernel is \(\pi_1N\): lift the genuine ordinary double exterior and then fill each actual ramified meridional chart, which kills exactly its doubled meridian slope. Therefore restriction of the genuine \(\Pi\) abelianization to \(\pi_1N\) surjects onto
\[
                              V=\{z\in k^m:\sum_i z_i=0\}.
\]
Indeed any chosen even-sum abelianization vector has a loop representative in \(\Pi\), and its sign zero places that representative in the actual kernel. This gives a surjective linear map \(H_1(N;k)\to V\). Its dimension is exactly \(m-1=\dim V\): the standard actual double-branch cellular transfer short exact sequence
\[
 0\longrightarrow C_*(Q,J^{(1)};k)\longrightarrow C_*(N;k)
                     \longrightarrow C_*(Q;k)\longrightarrow0
\]
identifies its first homology with \(H_1(Q,J^{(1)};k)\) since \(Q\) is an integral homology sphere. The latter has dimension \(m-1\) by the ordinary pair sequence. The true transfer sends each nonfixed projected cell to the sum of its two actual lifts, identifying the relative chain kernel; this is the exact same chain-sequence model used in the previous actual double-double Betti-number theorem. Thus the restriction map to \(V\) is an isomorphism in these actual ordinary branch markings.

Write \(d_j\) for the actual \(j\)-th column of \(D_{\rm up}\). Its sum is the actual first-double sign of \(J^{(2)}_j\). If it is even, that true inverse consists of two genuine degree-one ordinary elevations, and the mod-two homology class in \(H_1(N;k)\cong V\) of each is exactly \(d_j\): its projected word has this actual abelianization by linking in \(Q\), and the two genuine possible accesses conjugate it without changing the abelianization. If its sum is odd, its true inverse is one connected degree-two elevation and its projected word is the square of that original ordinary loop, so its abelianization is zero in \(k^m\). Thus with \(o\) the number of odd-sum columns,
\[
       \ell:=\#\pi_0 L_2=2n-o,\qquad
       r:=\operatorname{rank}\bigl(H_1(L_2;k)\to H_1(N;k)\bigr)
            =\operatorname{rank}\operatorname{span}\{d_j:\sum_i d_{ij}=0\}.
                                                               \tag{1}
\]
This uses the true ordinary longitudinal degrees, not a count of meridional lifts.

## 2. Actual connecting-map rank bound

Apply the same ordinary mod-two cellular exact sequence to the actual second double branch:
\[
 0\longrightarrow C_*(N,L_2;k)\longrightarrow C_*(R;k)
                       \longrightarrow C_*(N;k)\longrightarrow0 .
\]
Let \(\delta:H_2(N;k)\to H_1(N,L_2;k)\) be the connecting map and \(e\) its rank. The ordinary pair sequence and (1) give
\[
                    \dim H_1(N,L_2;k)=(m-1)-r+\ell-1 .
\]
The ordinary relative \(H_0(N,L_2;k)\) is zero because \(N\) is connected and the actual link is nonempty. The exact sequence of the genuine double branch therefore gives
\[
        \beta_1(R;k)=2(m-1)+\ell-1-r-e
                         =2(m+n)-3-o-r-e .                    \tag{2}
\]

We require the true lower bound \(e\ge r\), not an assumption about the rest of this connecting map. It follows from the ordinary relative boundary of the actual connecting map. For clarity the second genuine branch character on \(N-L_2\) takes value one on every true link meridian. Let \(v\in H_2(N,L_2;k)\) be its genuine relative dual class, with \(\partial v=[L_2]\). One can choose an actual mod-two spanning surface for this class using the zero surface of a generic section of the real line bundle of the covering character, with an actual peripheral zero section continued on each true meridian/longitude boundary chart and joined radially to the link core; this is the construction in §1 of [the actual double-double relative-chain theorem](poincare-r03-the-actual-double-double-closure-of-two-unlinks-has-an-exact-mod-two-betti-number-from-the-cross-linking-matrix.md). It works in any actual oriented base \(N\), not just the sphere-bundle specialization there. On a genuine representative of a mod-two two-cycle in \(N\) transverse to the branch and the relative dual, lift its regions according to the sign trivialization off that zero surface. Along genuine cut edges the jumps are exactly transfer of the two opposite chosen sheet terms; their endpoints at the true branch are relative endpoints. Thus the connecting class is the mod-two intersection with \(v\), exactly the physical chain calculation of that theorem's equation (7) for a general actual two-cycle. Its relative boundary in \(H_0(L_2;k)=k^\ell\) is the vector of intersections of this two-cycle with each actual link component. Such cycles may be represented by mod-two embedded surfaces using ordinary duality (or use the same transverse chain argument). The rank of that vector map is \(r\): by the actual closed three-manifold mod-two Poincaré pairing it is the dual of the inclusion \(H_1(L_2;k)\to H_1(N;k)\). Consequently the composition of \(\delta\) with the relative boundary has rank \(r\), so \(e\ge r\).

Now the [exact degree-thirty-six Betti register from the true lower cross-link matrix](poincare-r03-the-actual-double-double-closure-of-two-unlinks-has-an-exact-mod-two-betti-number-from-the-cross-linking-matrix.md), equation (4), gives
\[
 \beta_1(R;k)=
       \begin{cases}
       2(m+n)-3,& C_{\rm low}=0,\\
       2(m+n)-5,& C_{\rm low}\ne0 .
       \end{cases}
\]
Comparing with the actual source-side computation (2) proves
\[
 o+r+e=\begin{cases}0,&C_{\rm low}=0,\\2,&C_{\rm low}\ne0.\end{cases}
                                                               \tag{3}
\]
In particular \(o+2r\le2\) in the latter case. The same exact argument applies with the two genuine factors interchanged, giving the row inequality. No equality \(e=r\) or stronger connecting-map rank assertion is assumed.

## 3. Exact support consequences

The total parity of \(D_{\rm up}\) equals that of \(C_{\rm low}\): by [the actual cross-coordinate sheet-path linking statistic, §2](poincare-r03-actual-two-unlink-pullbacks-have-an-exact-cross-coordinate-pseudobranch-linking-statistic-from-their-true-sheet-paths.md), summing actual inverse components of any fixed lower component over the full true singleton boundary sublink in the other factor counts each physical lower contact exactly once. Sum over both lower components in each direction and reduce modulo two. The lower total is even by the actual IHS contact parity obstruction. Hence both odd-sum counts in the upper matrix are even.

If \(C_{\rm low}=0\), (3) gives \(o=r=0\), so all columns are even and their span zero; thus \(D_{\rm up}=0\). If \(C_{\rm low}\ne0\), its genuine odd-sum column and row counts are each zero or two, by the bound just proved and even total. If the column odd count is two, the even columns span zero since \(o+2r\le2\); thus precisely two columns are nonzero, both odd. The analogous conclusion holds for rows. This already gives rank at most two, and when neither odd count occurs the even-column span is the entire matrix so rank at most one.

When both counts are two, the support is contained in the actual two nonzero rows and two nonzero columns, with each such row and column odd. A binary two-by-two matrix with odd row and column sums is precisely a permutation matrix. When the odd column count is two but odd row count zero, each row has even sum across the only two possibly nonzero columns; those two actual columns must therefore be equal odd-weight vectors. The symmetric statement holds for two odd rows and no odd columns. If both counts vanish and the rank is one, write the rank-one matrix as a product of two nonzero binary vectors; vanishing row and column sum then requires both vectors to have even weight. This proves all asserted actual support restrictions without claiming numerical sufficiency, any protected geometric unlinking, or recognition of the simply connected source. \(\square\)