# The genuine high-contact determinant-six residual is closed by the old Alexander polynomial

Keep the actual strict high-contact \(N2\) two-splitter chart of the [determinant-six surgery analysis](poincare-r03-native-N2-high-contact-dual-determinant-six-reduces-to-two-marked-seifert-alternates.md), §§1–3. Both banks have contact minimum at least five, and the actual signed dual meridian determinant satisfies \(|d|=6\). In this chart, if the **original** \(\mu\)-filled manifold has trivial group then it is the actual genus-one \(S^3\). The two remaining negative integral recovery pairs in that analysis are impossible under the trivial-group hypothesis. No wider determinant range, existence of this chart, or consequence for unspecified eight-hit branches is claimed.

## 1. The cyclic module of the actual recovered old knot

In the [actual reciprocal sphere transport](poincare-r03-native-N2-reciprocal-dual-two-bridge-surgery-keeps-the-actual-old-knot-and-longitude.md), §§1–2, write \(J_0,A^\vee,B^\vee\) for the true three-component link (dual labels \(AD,BE\), respectively). The genuine unknot \(J_0\) is the **carried original** knot before the two integral recovery fillings on the other components. Its genuine old peripheral basis is unchanged by those fillings: the old meridian is \(\lambda\) and the genuine preferred longitude is \(\ell\), by the relative Seifert surface there. Orient the components and the deck parameter \(T\) so the ordinary dual linking is \(+3\); if necessary change the orientation of just one dual component, which negates its oriented meridian and preferred longitude together and leaves its recovery coefficient unchanged. The two true recovery meridians are \(n_A m_A+l_A\) and \(n_B m_B+l_B\), where each \(l_i\) is the ordinary zero longitude of that actual component in the reciprocal \(S^3\), not an annular push from one of the old banks. Put \(\epsilon=n_An_B-9\in\{1,-1\}\).

The true infinite cyclic cover of the \(J_0\) exterior before deleting the dual components is \(D^2\times\mathbb R\). The cyclic character is the linking with \(J_0\); it vanishes on both dual curves by the actual signed endpoints. Thus there are locally finite disjoint lifts of their tubular neighborhoods, each a copy of its original solid torus, and their slope tori lift homeomorphically. Let \(\widetilde L\) be the exterior of all these lifted tubes in \(D^2\times\mathbb R\). Writing \(\Lambda=\mathbb Z[T,T^{-1}]\), the meridians of two chosen lifts give a free \(\Lambda\)-basis of \(H_1(\widetilde L;\mathbb Z)\). Indeed \(H_2(D^2\times\mathbb R)=H_1(D^2\times\mathbb R)=0\), so the connecting map from the relative \(H_2\) to \(H_1(\widetilde L)\) is an isomorphism. Excision computes that relative group as the direct sum over the lifted tubes of their meridional disk classes; the use of ordinary finite chains and local finiteness gives the direct sum, and translation acts by \(T\). Equivalently the coefficients of an oriented cycle in that meridian basis are its linkings with the individual oriented lifted cores, by intersections of a compact bounding chain in \(D^2\times\mathbb R\).

The old character extends across the two genuine recovery solid tori. It is still primitive there because it evaluates \(1\) on the retained \(\lambda\); the longitude agreements above identify it with the old-knot character in the recovered actual \(Y\). On the cyclic cover the fillings therefore attach one true solid torus at each lift of each recovery rim. Homology contributes exactly the two \(\Lambda\)-relations which are the images of their meridians: the boundary into any attached solid torus surjects on its \(H_1\), eliminating that core generator, and the direct-sum \(H_0\) boundary maps have injective component in the attached-torus summands. The lifts of the true zero longitudes are actual push-offs, so their coefficients are the linking numbers just described.

Choose the two reference lifts as in the [genuine four-pierced-disk return calculation](poincare-r03-native-N2-four-pierced-disk-gives-actual-dual-return-closure-slopes.md), §§1–3: each occupies the same two consecutive slabs, and a nonzero off-centre coefficient is supported only at shifts \(1,-1\). The same-label off-centre coefficients are zero by §2 there. For the diagonal longitude there is also zero at shift zero: the sum of all lifted linking coefficients is the ordinary zero-longitude framing downstairs. This sum identity holds because a compact bounding chain upstairs projects to a bounding chain of the push-off downstairs, and its intersections with the lifted core family project with their local signs. For the mixed longitude the same identity evaluates the coefficient polynomial at \(T=1\) as the true linking \(3\). The opposite mixed coefficients are obtained by replacing \(T\) with \(T^{-1}\), by symmetry of the linking in the oriented contractible ambient cover and deck translation of the two oriented curves. Thus, up to transposing a presentation, its true matrix over \(\Lambda\) is
\[
 \begin{pmatrix} n_A & F(T)\\ F(T^{-1})&n_B\end{pmatrix},
 \qquad
 F(T)=3+P(T-1)+Q(T^{-1}-1),
 \qquad P,Q\in\{-2,-1,1,2\}.
\]
The last set is the **signed** datum: the absolute values are the genuine Hopf or \(T(2,4)\) return linkings from §3 of the return calculation. The needed computation imposes no equality or sign correlation on the two actual signs.

## 2. Exact signed numerator and exclusion of the two negative recoveries

The determinant is nonzero because at \(T=1\) it is \(\epsilon\). The order of the actual old cyclic homology module, normalized to be symmetric with value \(1\) at \(T=1\), is consequently
\[
                 \Delta_{J;Y}(T)=
          \frac{n_A n_B-F(T)F(T^{-1})}{\epsilon}.
\]
This is the actual usual Alexander polynomial: the module is the \(H_1\) of the infinite cyclic cover of the genuine old exterior in the recovered integral homology sphere, and the square presentation gives its order up to the Laurent units. The determinant is already invariant under \(T\mapsto T^{-1}\), so the displayed normalization chooses the unit without a residual deck power.

With \(T=e^{h}\),
\[
  F(e^{h})=3+(P-Q)h+\tfrac12(P+Q)h^2+O(h^3).
\]
The variable \(T^{1/2}-T^{-1/2}\) is \(h+O(h^3)\); hence the second Conway coefficient is
\[
                    a_2(J;Y)=
              \frac{(P-Q)^2-3(P+Q)}{\epsilon}.
\]
All signed possibilities for the numerator, with rows indexed by \(P\) and columns by \(Q\) in order \((-2,-1,1,2)\), are
\[
                   \begin{pmatrix}
                   12 & 10 &12 &16\\
                   10 & 6 &4 &6\\
                   12 & 4 &-6 &-8\\
                   16 & 6 &-8 &-12
                   \end{pmatrix}.
\]
In particular its absolute value is never two. This conclusion is independent of the choice of deck orientation, the order of the two actual components, and the sign \(\epsilon\).

For the two genuine negative pairs \((-2,-4),(-2,-5)\) in the orientation of the determinant-six surgery analysis, §3 there shows that the actual original slope forces \(|a_2(J;Y)|=2\) if its filling group is trivial: the true old winding is two and the true alternate Casson absolute value is four. Both pairs are therefore impossible. The \(\pm1\)-coefficient recovery cases were already excluded by their actual odd Casson invariant, and the remaining positive pairs give a standard \(Y=S^3\). The genuine old marked nonintegral slope in this sphere is the one in §3 of that analysis, where the primary cyclic surgery corollary forces the actual \(J\) to be the unknot under the trivial-group hypothesis. Filling that actual unknot with the original slope is a union of two genuine solid tori whose meridians meet once. This recognizes the original \(\mu\)-filled manifold in the stated determinant-six chart, without recognizing any surrogate filling or invoking general Poincaré.