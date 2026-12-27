# No actual compact hyperbolic cone lattice or its finite-index upper group has a nontrivial full-ambient splitting with all edge groups virtually free

R654, seat4. Retain a genuinely supplied compact hyperbolic lower cone orbifold from the fixed actual simple-threefold ramified-unknot presentation, with actual discrete cocompact orientable lattice \(\Gamma<\operatorname{Isom}^+(\mathbb H^3)\). For example when the actual relative failure disk occurs this is the true larger even cone layer of [the marked compact core theorem](poincare-r03-the-actual-order-two-failure-disk-subgroup-in-every-hyperbolic-higher-cone-layer-has-a-compact-geometric-core-with-one-marked-singular-arc-per-free-factor.md), exact @21:23:41.673338Z; its actual injected disk group \(P\) is virtually free. The assertion below in fact applies to any supplied compact hyperbolic lattice, independent of that specific disk geometry.

Then neither \(\Gamma\) nor any of its actual finite-index subgroups (including the actual upper index-three orbifold group) has a simplicial tree action without inversions, with finite quotient, no global fixed vertex, and all edge stabilizers virtually free. In particular a genuine nontrivial full-ambient one-edge amalgam over a virtually free subgroup is impossible, and so is a genuine nontrivial full-ambient HNN extension over a virtually free subgroup. This does **not** forbid a splitting of an infinite-index proper bank group, such as the actual splitting of the original \(B\)-bank along its true relative disk. It is a strict negative control on attempting to extend that disk splitting to the whole compact cone lattice.

## Proof: actual finite-index passage and cohomological tree obstruction

Write \(G_*\) for either the genuine full ambient group or any actual finite-index subgroup of it, and suppose such an action on a tree \(T\) is supplied. Take an actual torsion-free finite-index subgroup \(G\le G_*\), obtainable by Selberg's lemma for the given discrete linear cocompact hyperbolic lattice, or by its actual finite manifold cone cover. The group \(G\) is the group of a genuine closed oriented aspherical hyperbolic 3-manifold \(M=\mathbb H^3/G\). In particular it is a rational Poincaré duality group of dimension three, by local-coefficient Poincaré duality on this actual closed manifold. Its top group-ring cohomology satisfies
\[
                           H^3(G;\mathbb QG)\cong\mathbb Q.
\tag{1}
\]
For clarity this also follows by using finite-cell chains of the actual closed aspherical manifold and the usual group-ring cochain identification with rational compactly supported cochains of its genuine \(\mathbb H^3\) universal cover, whose top compactly supported rational cohomology is \(\mathbb Q\). No inference about the topology of the original unknown unbranched source is used.

The restricted action of \(G\) still has no global fixed vertex. More strongly each actual vertex stabilizer \(G_v\) has infinite index in \(G\). If some stabilizer had finite index, the \(G\)-orbit of that vertex would be finite. Since \(G\) has finite index in \(G_*\), the whole \(G_*\)-orbit of that same vertex would then be finite, by taking finitely many left coset representatives times its finite \(G\)-orbit. The finite tree convex hull of this orbit has an invariant center vertex or central edge. In the edge case the no-inversions hypothesis makes both endpoints fixed. In either case \(G_*\) would fix a vertex, contradicting the supplied nontrivial action. This argument does not presume an arbitrary restricted action stays minimal.

Use Ralph Strebel's primary theorem, *A remark on subgroups of infinite index in Poincaré duality groups*, Comment. Math. Helv. 52 (1977), 317–324, [actual theorem statement on printed p.318](https://www.e-periodica.ch/cntmng?pid=com-001%3A1977%3A52%3A%3A24#page=2): an infinite-index subgroup of a Poincaré duality group of dimension \(n\) over the coefficient ring has cohomological dimension at most \(n-1\) over that ring. Here the ambient \(G\) is the genuine rational PD3 group just identified; applying the theorem over \(\mathbb Q\) to each actual infinite-index \(G_v\) gives \(\operatorname{cd}_{\mathbb Q}G_v\le2\). For any edge \(e\), its actual \(G\)-stabilizer \(G_e\) is a subgroup of the corresponding virtually free stabilizer in \(G_*\). Intersect the free subgroup of finite index in that larger stabilizer with \(G_e\), obtaining a free finite-index subgroup \(F_e\le G_e\). Its rational trivial module has projective dimension at most one. Inducing a free-group projective resolution from \(F_e\) to \(G_e\) gives a projective resolution of length at most one of the finite permutation module \(\mathbb Q[G_e/F_e]\). The actual augmentation of that module onto \(\mathbb Q\) splits equivariantly over \(\mathbb Q\) by averaging the finitely many cosets. Thus the trivial \(\mathbb QG_e\)-module is a direct summand of a module of projective dimension at most one, so \(\operatorname{cd}_{\mathbb Q}G_e\le1\). This uses neither finite generation of arbitrary edge stabilizers nor the general theorem that a torsion-free virtually free group is free. For the actual relative disk edge subgroup one could alternatively use its explicit free-product tree with finite factor stabilizers.

The restricted quotient tree graph is finite, since the original quotient is finite and \(G\) has finite index. Let \(v,e\) range over its genuine vertex and unoriented edge orbit representatives, respectively. Since the action has no inversions, orient each representative edge and transport that orientation equivariantly; it is well-defined on each actual edge orbit. The augmented ordinary cellular chain complex of the actual tree gives the exact sequence of \(\mathbb QG\)-modules
\[
 0\longrightarrow\bigoplus_e\mathbb Q[G/G_e]
   \xrightarrow{\partial}
 \bigoplus_v\mathbb Q[G/G_v]
   \xrightarrow{\varepsilon}\mathbb Q\longrightarrow0 .
\tag{2}
\]
This is exact because the supplied tree is connected and contractible; \(\partial\) is its actual oriented edge boundary and \(\varepsilon\) sums the coefficients of its true vertices. Apply \(\operatorname{Ext}^*_{\mathbb QG}(-,\mathbb QG)\) to this exact sequence and use the induction-restriction isomorphism
\[
    \operatorname{Ext}^i_{\mathbb QG}(\mathbb Q[G/H],\mathbb QG)
                      \cong H^i(H;\mathbb QG|_H)
\]
for each actual stabilizer \(H\). To justify it directly, \(\mathbb Q[G/H]=\mathbb QG\otimes_{\mathbb QH}\mathbb Q\), and \(\mathbb QG\) is free as a right \(\mathbb QH\)-module, so induction of a projective \(\mathbb QH\)-resolution of \(\mathbb Q\) gives a projective \(\mathbb QG\)-resolution of this permutation module. Adjunction identifies its Hom cochain complex with the ordinary cohomology complex for \(H\) with the restricted group-ring coefficients. The finite sums in (2) present no product issue. The relevant exact segment is therefore
\[
       \bigoplus_e H^2(G_e;\mathbb QG)
          \longrightarrow H^3(G;\mathbb QG)
          \longrightarrow
       \bigoplus_v H^3(G_v;\mathbb QG).
\tag{3}
\]
The first term is zero since all actual edge stabilizers have rational cohomological dimension at most one; the last is zero since all actual vertex stabilizers have dimension at most two. Exactness forces \(H^3(G;\mathbb QG)=0\), contradicting (1).

A genuine proper-factor amalgam has the indicated nontrivial Bass–Serre tree action, with a single edge orbit and no fixed vertex; the same holds for a genuine HNN extension with stable-letter tree translation. These are the asserted in-particular cases. The proof requires its edge-cohomology hypothesis and the absence of any global fixed vertex; a tree modeled with inessential hanging edges and a globally fixed center does not satisfy the latter. In the actual relative disk chart the disk group sits in the actual proper bank \(B\), which is not the full ambient lattice. The proper bank's true disk splitting is thus not contradicted. Nor does the obstruction exclude full-ambient splittings over closed orbifold surface groups, whose torsion-free subgroups have dimension two rather than at most one. \(\square\)
