# The actual finite group of an integral homology three-sphere is trivial or binary icosahedral

If an actual closed oriented integral homology three-sphere \(M\) has finite fundamental group \(Q\), then
\[
                           Q=1\quad\hbox{or}\quad Q\cong\operatorname{SL}_2(\mathbb F_5)
\]
(the binary icosahedral group of order \(120\)). This is an algebraic consequence of classical periodic-group classification, not an assertion that the actual universal cover is homeomorphic to the standard sphere. In particular under an independently supplied finiteness hypothesis, simple connectivity is decided by the presence or absence of any nontrivial homomorphism of the actual closed group to this one finite matrix group. This does not decide finiteness.

## 1. The actual oriented finite cover gives the period and its restrictions

Use the actual finite universal cover \(\widetilde M\). It is compact, connected, oriented and simply connected. Its integral homology is \(\mathbb Z\) in degrees zero and three and zero otherwise by abelianization, universal coefficients and Poincaré duality. The orientation lifted from \(M\) is preserved by the deck group. Thus a finite actual triangulation downstairs supplies free \(\mathbb Z Q\) cellular groups \(C_i\) upstairs and an exact oriented sequence
\[
             0\longrightarrow\mathbb Z\longrightarrow C_3
              \longrightarrow C_2\longrightarrow C_1
              \longrightarrow C_0\longrightarrow\mathbb Z
              \longrightarrow0 ,
\]
with both outer modules trivial. Splice copies by the indicated augmentation and top fundamental cycle inclusion. This gives period dividing four in Tate cohomology, for all coefficient modules, by dimension shifting through the four free modules. No geometric model of the simply connected upstairs manifold is needed.

For every subgroup \(P\le Q\), restriction of this same sequence has free \(\mathbb ZP\) middle terms and the same trivial endpoint actions. The four connecting maps of this restricted exact sequence carry the class \(1\in\widehat H^0(P;\mathbb Z)=\mathbb Z/|P|\) to a generator of \(H^4(P;\mathbb Z)\): each connecting map is an isomorphism because the intervening free module has vanishing Tate cohomology. This generator is invariant under the actual normalizer of \(P\) in \(Q\). Indeed such a deck element acts semilinearly on the restricted sequence, with coefficient automorphism the corresponding conjugation on \(P\), and induces the identity on both trivial endpoint modules. Naturality of all connecting maps gives the invariance from \(1\). This also describes directly the restriction of the full four-period class and its genuine marking.

## 2. The classical finite group list and the odd Sylow test

The group \(Q\) is perfect because \(H_1(M;\mathbb Z)=0\). Use the classical Suzuki–Zassenhaus classification of finite groups with periodic cohomology, with the full types reproduced in [C. B. Thomas, Proposition 1.2 and Table 1.3, printed pp. 102–103 / PDF pp. 3–4](https://www.numdam.org/item/CM_1971__23_1_101_0.pdf#page=4). Types I–IV are solvable, so a perfect group in them is trivial. Type VI has an index-two subgroup and is not perfect. A perfect group of type V, which is a direct product of a type-I group with \(\operatorname{SL}_2(\mathbb F_p)\), has trivial type-I factor. Hence every nontrivial possibility is \(\operatorname{SL}_2(\mathbb F_p)\) for a prime \(p\ge5\). This use of the finite group classification is purely algebraic.

In that actual abstract group take the unipotent cyclic subgroup
\[
        P=\left\{\begin{pmatrix}1&u\\0&1\end{pmatrix}:u\in\mathbb F_p\right\}.
\]
The diagonal element \(\operatorname{diag}(t,t^{-1})\) normalizes \(P\) and acts on it by multiplication by \(t^2\), for every \(t\in\mathbb F_p^\times\). In the ordinary cyclic cohomology ring \(H^{2*}(P;\mathbb Z)=\mathbb Z[z]/(p z)\), \(\deg z=2\), the induced action on degree two multiplies by \(t^2\) (equivalently compute degree two as the character group); hence the action on \(H^4(P;\mathbb Z)\) multiplies by \(t^4\). The generator supplied by §1 is invariant, so \(t^4=1\) for every \(t\). The cyclic group \(\mathbb F_p^\times\) therefore has order dividing four, and \(p\ge5\) gives \(p=5\).

The order of \(\operatorname{SL}_2(\mathbb F_5)\) is \(120\) by the elementary matrix count. From a genuine finite presentation of the original closed group, testing every generator assignment to that fixed finite matrix group and every actual relator decides the promised alternative: a nontrivial \(Q\) admits the isomorphism, while \(Q=1\) admits no nontrivial assignment extending to a homomorphism. The conclusion is only about the group. It makes no simply connected topological recognition, and no claim about an original group for which finiteness has not been independently supplied.