# At even winding the actual positive opposite-label middle-book half-turn has exactly two spanning fixed arcs

**R616 — intrinsic actual fixed-set theorem, without interior stratum preservation.** Retain the genuine compact two-port book \(M=U(r)\) of [the nonannular filling theorem](poincare-r03-every-nonannular-filling-of-the-actual-middle-bank-is-a-marked-book-of-interval-bundles-with-two-injected-genus-two-ports.md), with \(r=\rho\gamma+d\tau\), \(d>0\) even and \(\gcd(\rho,d)=1\). Let a supplied smooth finite-order positive self-map \(J\) have intrinsic typed cuff permutation \(\sigma=(13)(24)\). Then its order is exactly two and its actual fixed locus consists of precisely two properly embedded arcs, each with one endpoint in each of the two actual genus-two ports. There are no fixed circles or same-port arcs. This holds even when the actual involution does not preserve the interior page and binding. It does not identify the isotopy classes or unknotting properties of the two arcs, supply any extension over the outside banks, or claim any result for odd \(d\).

## 1. The actual involution and the fixed binding-vertex veto

The [intrinsic positive action theorem](poincare-r03-every-actual-finite-positive-action-on-the-nonannular-middle-book-injects-into-dihedral-eight-and-has-the-same-port-preserving-fixed-register.md) proves that the actual action is faithful on the four cuff labels, so \(J\) is an involution, preserves each port and exchanges their scar-annulus pairs. Each port has exactly two actual fixed points, in the interior of its genuine invariant complementary four-holed sphere. We must still control the interior fixed locus.

Use the actual group notation \(G=\pi_1(M)\), \(P=\pi_1(S_{0,4})\), \(B=\langle z\rangle\) and the marked four stable access words \(g_i\) of [the intrinsic signed phase theorem](poincare-r03-the-actual-two-port-middle-books-have-an-intrinsic-signed-annular-phase-and-an-exact-unmarked-homeomorphism-classification.md). Its tree \(\mathcal T\) is the genuine Bass--Serre tree of the page-and-binding decomposition. Since \(d>1\), \(P\) and \(B\) each uniquely fix their respective reference vertices: \(P\) is nonabelian whereas edge stabilizers are cyclic, and \(z\) is in none of the proper index-\(d\) edge subgroups at the binding. In particular \(N_G(P)=P\) and \(N_G(B)=B\).

Fix any actual fixed point \(x\in M\) and a lift \(\widetilde x\) to the universal cover. There is a unique lift \(\widetilde J\) of \(J\) fixing this point. It is a genuine involution since its square is a deck transformation fixing \(\widetilde x\). Its deck-conjugation automorphism \(\alpha\in\operatorname{Aut}(G)\) hence satisfies \(\alpha^2=1\), not merely an outer equation. The associated intrinsic tree action is precisely the one established for arbitrary \(d>1\) in §1 of [the fixed quarter veto](poincare-r03-at-every-even-winding-an-actual-positive-middle-book-quarter-symmetry-has-no-fixed-point.md), whose construction works for any actual labeled symmetry: send each vertex to the unique vertex of its image stabilizer. The marked access formula there proves that its endpoint pairs really are adjacent. This action preserves the two different vertex types and the cuff edge labels up to the actual permutation; a finite automorphism of a tree therefore fixes a vertex, and here no edge is fixed because \(\sigma\) fixes none of the four edge types. Thus its fixed vertex is unique.

Suppose that unique fixed vertex is of binding type. By translating the reference marking with a deck element, arrange that it is the reference binding vertex. The actual ambient sign \(s\) and cyclic permutation sign \(o(\sigma)\) are both positive, so \(\delta=s\,o(\sigma)=+1\). Write the aligned formula, as in the fixed-quarter proof,
\[
 \alpha=\operatorname{Inn}(a_0)\alpha_0,\quad
 \alpha_0(P)=P,\qquad
 \alpha_0(z)=u z u^{-1},\qquad
 \alpha_0(g_i)=p_i g_{i+2}z^{l_i}u^{-1},\quad p_i\in P.
\]
All indices in the formula are taken modulo four. The binding condition gives \(a_0u=z^L\) since its normalizer is exactly \(B\). The true consecutive annular passage classes \(k_i=k_{i,i+1}\) have \(K_0=\sum_i k_i\equiv-\rho\pmod d\). The actual port phase equations are
\[
 l_i-l_{i+1}+k_i\equiv k_{i+2}\pmod d.
\]
The incident edges of the reference binding are \(E_{i,m}=z^m g_i^{-1}e_i\), \(m\bmod d\), where \(e_i\) is the actual edge from \(v_P\) to \(g_i v_B\). As in §2 of the quarter veto, the endpoint calculation gives
\[
 \alpha(E_{i,m})=E_{i+2,m+L-l_i}.
\]
Adding consecutive phase equations gives
\[
 \begin{aligned}
 l_i-l_{i+2}&\equiv K_0-2(k_i+k_{i+1}),\\
 2L-l_i-l_{i+2}&\equiv 2(L-l_i-k_i-k_{i+1})+K_0\pmod d.
 \end{aligned}
\]
The second expression is the actual star phase addition of the square \(\alpha^2\). Since \(d\) is even and \(\rho\) is odd, it is odd modulo \(d\) and cannot vanish. This contradicts the genuine order-two lift. Thus every actual lift fixing a point has its unique fixed tree vertex of **page** type.

## 2. Contractible covers and the precise mod-two fixed-locus argument

The universal cover \(\widetilde M\) is contractible. Indeed the genuine book is a graph of spaces with the aspherical page \(S_{0,4}\times I\), the aspherical solid torus, and its four actual annular edge spaces, all with injected fundamental groups. Insert edge collars if needed to use the equivalent genuine graph-of-spaces model. The simply connected cover is a tree of contractible lifted vertex spaces and contractible edge strips over the Bass--Serre tree. Over any finite subtree, inductively glue a contractible vertex and its cylinder along the contractible edge subspace. This union is contractible (the edge attachments are cofibrations, using the original manifold collars and compatible CW structures). The entire lifted union is a CW complex exhausted by these finite-subtree subcomplexes; a compact CW-domain map has image in a finite subcomplex and hence some such subtree. Thus all its homotopy groups vanish, and Whitehead's theorem gives contractibility. The genuine universal covers of the two boundary four-holed faces used below are likewise contractible surfaces.

We use the following mod-two Smith argument, including the potentially noncompact universal covers. For the original compact smooth manifolds with boundary, a smooth involution admits an equivariant triangulation (Illman, *Smooth equivariant triangulations of \(G\)-manifolds for \(G\) a finite group*, Math. Ann. 233 (1978), 199--220, [DOI](https://doi.org/10.1007/BF01405351); more generally his *The equivariant triangulation theorem for actions of compact Lie groups*, Math. Ann. 262 (1983), 487--502, Theorem 7.1 for manifolds with or without boundary). Lift that triangulation along the actual covering map, and barycentrically subdivide; a lifted involution acts simplicially and every stabilized simplex is pointwise fixed. To see fixed-subcomplex acyclicity directly, let \(C\) be the augmented simplicial chain complex over \(\mathbf F_2\) of the contractible cover, and let \(D=1+\widetilde J_*\). The finite-dimensional triangulation, not the number of simplices, bounds the degrees of \(C\). Write \(F\) for the lifted fixed subcomplex. Cell by cell
\[
 \ker D=DC\oplus \widetilde C(F;\mathbf F_2)
\]
as chain complexes: the fixed simplices form a subcomplex, and the other generators of the kernel are pair sums, giving \(DC\). The augmentation is included in degree \(-1\), where \(DC_{-1}=0\), with the fixed augmented complex having \(\mathbf F_2\) in that degree even for the empty fixed set. The short exact sequence
\[
 0\longrightarrow DC\oplus\widetilde C(F;\mathbf F_2)
   \longrightarrow C \xrightarrow{D} DC\longrightarrow0
\]
and acyclicity of \(C\) imply
\[
 H_{n+1}(DC)\cong H_n(DC)\oplus\widetilde H_n(F;\mathbf F_2).
\]
Beginning above the dimension bound and descending in degree gives \(\widetilde H_n(F;\mathbf F_2)=0\) for every \(n\), including \(n=-1\). In particular the fixed set is nonempty and connected (indeed path connected). This proof uses ordinary finite-support augmented chains, so no compactness assumption about the lifted fixed set is hidden. Apply the same argument separately to a finite involution of either genuine compact invariant boundary face and its contractible cover.

## 3. Every actual fixed-point lift has a fixed point over each port

For each port \(i=N,C\), the intrinsic positive action theorem §1 constructed the actual \(J\)-invariant complementary four-holed sphere \(F_i\), using the two invariant geodesic scar-core collars. Their scar collars are exchanged by \(J\), with no fixed point there. These complementary faces are carried from the original marked horizontal faces by ambient isotopies of the respective **boundary surfaces**. Hence their actual inclusions into \(M\) still inject fundamental groups, each with image a conjugate of the actual page subgroup \(P\): this follows from the old genuine graph-of-spaces injection and the actual boundary isotopy. No isotopy of the full internal book is needed.

For each such embedded face the connected components of its preimage in the universal cover are its universal covers (by that injection). They are acted on transitively by \(G\), with stabilizers the conjugates of \(P\). Choose one initial component with stabilizer \(P\), using a deck adjustment. Since \(N_G(P)=P\), its distinct translates have distinct stabilizers. The page vertices of the actual tree likewise correspond to the cosets \(G/P\) with distinct stabilizers. Thus for each page vertex there is **exactly one component** of the preimage of \(F_N\) and exactly one of the preimage of \(F_C\) whose stabilizer is the given vertex stabilizer.

Now return to any \(\widetilde J\) fixing \(\widetilde x\). By §1 its unique fixed tree vertex is of page type, with stabilizer \(P'\). Its actual deck conjugation preserves \(P'\), and \(J\) preserves each \(F_i\). It follows from the just-proved uniqueness that \(\widetilde J\) preserves the corresponding lifted component of each of \(F_N\) and \(F_C\). On either lifted surface its restriction is a genuine positive involution, nonidentity because it projects to the actual boundary-face involution that exchanges the cuffs. The surface involution has discrete fixed points in the interior (the four cuffs are exchanged). Its contractible surface cover thus has exactly one fixed point by the mod-two argument of §2 applied to the actual lifted face action. Consequently the connected fixed locus of the full lift \(\widetilde J\) contains \(\widetilde x\) and also one point lying over the interior of each actual boundary face, hence over each actual port.

Finally an actual nonidentity smooth positive involution of a connected orientable three-manifold has fixed locus a smooth one-dimensional submanifold, with any boundary exactly its intersection with the manifold boundary. For clarity, average a metric; at an interior fixed point the derivative of the nonidentity positive involutive isometry is a half-turn (the identity derivative would give the identity everywhere). At a boundary fixed point the positive surface derivative is \(-I_2\) and the inward unit normal is fixed, so the fixed locus meets the boundary transversely. These local statements hold for the lift as well. Thus the full lifted fixed locus is path connected by §2 and projects to a path-connected subset of the original fixed locus containing \(x\) and endpoints on **both** port components. The original fixed component containing any \(x\) therefore meets both ports; in particular it cannot be a circle or a same-port arc. The original fixed locus is compact and a smooth one-manifold, so all its components are intervals, each with exactly one endpoint on each port. There are precisely two endpoints on each port by the actual boundary register. There are exactly two spanning arcs. This uses only the genuine supplied involution, not a choice of a stratified representative with a possibly different fixed locus. \(\square\)
