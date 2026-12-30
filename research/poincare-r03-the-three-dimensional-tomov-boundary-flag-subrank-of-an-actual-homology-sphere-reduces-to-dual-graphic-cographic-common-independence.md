# Three-dimensional Tomov boundary-flag subrank of an actual integral homology sphere reduces to dual graphic/cographic common independence

R763 new external ATG-inspired author calculation. Primary reference Tomov v1, https://hexagonmath.org/pdf/2612.06018v1, Lemma 4.1 p13 (arbitrary rank-one-slice matrices) and Theorem 6.1 p16 (paired torsion for actual consecutive simplicial boundaries). This proposal applies the arbitrary-matrix lemma to actual 3D cellular boundaries and identifies a limitation of unmarked boundary-flag rank as source recognition. It does not use the external surface classification theorem on 3-manifolds.

Supply a genuine connected closed orientable integral homology 3-sphere Q with actual finite triangulation and coherent tetrahedron orientations. Use actual finite oriented simplicial chains C_i over Z. Let E be the real triangle occurrences, D the real tetrahedron vertices of the dual graph G*, with one dual edge for each actual triangle. Its actual endpoint identities are the adjacent tetrahedra, connected since Q connected. Write A=∂_2 (edge-by-triangle matrix), B=∂_3^t (tetrahedron-by-triangle matrix). Coherent orientation means each triangle contributes opposite coefficients in its adjacent two tetrahedra, so B is the oriented graph incidence of the true dual graph, up to changing individual column signs. If one uses a genuine Δ-complex with repeated face incidence, count both real side occurrences; a self-adjacent tetrahedron yields the zero incidence column/loop. For a usual simplicial manifold no such loop occurs. All arguments below use the actual chain complex.

For nonzero integer weights w_e define Tomov-style actual rank-one-slice tensor
   T_w=Σ_{e∈E} w_e a_e⊗u_e⊗b_e
using independent triangle labels u_e. We make no assertion this unmarked tensor retains the actual fundamental group relators or Heegaard geometry.

## 1. Exact cographic independence from homology
Over every field k, H_2(Q;k)=0 because Q is an integral homology sphere. Thus ker A=im ∂_3=im B^t. Regard a vector of tetrahedron coordinates as a potential on the real dual graph vertices. Its image B^t is the actual oriented edge-gradient; two potentials have same gradient iff their difference constant on the genuine connected dual graph. For a chosen subset I⊂E, a gradient is supported in I exactly when the tetrahedron potential is constant on every connected component of the complementary spanning dual subgraph (edges E\I). Hence
    nullity(A_I)=c(G*\I)−1,
    rank(A_I)=|I|+1−c(G*\I).
Here c counts all actual tetrahedron vertices, including isolated ones. In particular A_I columns independent iff deletion of all the real edges I leaves the dual graph connected. This is the cographic matroid of the genuine dual graph. Independently B_I columns are independent iff the actual I-edge subgraph is a forest, the graphic matroid. The rank calculation works over any characteristic; no concealed sign coefficient or simply connected group operation is used.

## 2. Exact integral primitivity
For a common independent I, both matrix column families admit integral left inverses. For B_I this is the usual rooted actual graph forest minor ±1. For A_I use H_2(Q;Z)=0 and H_1(Q;Z)=0. The independent A_I span is a subgroup of im A=ker∂_1, which is a primitive sublattice of C_1 (quotient im∂_1 free). Moreover
    im A / span_Z A_I ≅ Z^E / (im B^t + Z^I)
       ≅ Z^{E\I}/im(B_{E\I}^t).
The last gradient image is primitive in the complementary graph edge lattice: use a spanning forest of the actual complementary graph, normalize one potential root per component, and solve integer potentials along its tree edges. Equivalently the graph incidence matrix has unimodular maximal minor, so the quotient is free. In the common independent case the complementary graph is connected, but primitivity of gradients holds even if disconnected. Thus im A/span A_I and C_1/im A are torsion-free finitely generated abelian; C_1/span A_I is torsion-free, and the independent A_I have integral left inverse. This argument proves the actual integral unit-minor property without assuming Tomov's local/global torsion conditions for an unrelated matrix.

## 3. Tensor subrank and exact graphical interpretation
For a field k use active support S={e:w_e≠0 in k}. Tomov Lemma4.1 now gives
    Q_k(T_w)=sr_k(T_w)
      = max{|I| : I⊂S, I is a true dual-graph forest, G*\I connected}.
Equivalently, by the matroid minmax,
    =min_{J⊂S} ( |J|+1−c(G*\J) + |D|−c(D,S\J) ).
The last c is components of actual spanning graph on tetrahedron vertices with only S\J edges. In the unweighted Z case the same subrank follows from §2's integral individual left inverses after restricting middle labels, with rational upper bound. If arbitrary integer nonunit weights are present, use actual field support or verified arithmetic divisibility; no assertion that rational common independence by itself extracts a full unit diagonal over Z.

The simultaneous condition can also be described as I lying in one genuine dual spanning tree, while a second genuine dual spanning tree avoids I, since forest extends and complementary graph is connected. In the actual dual handlebody of the standard triangulation splitting, those trees determine genuine root omissions: the actual corresponding connector co-core disks can be omitted in one complete root selection and retained in another, with additional true tree choices. The tensor therefore gives an exact combinatorial resource for flexible actual root selection. It does not compare the literal intersection counts between primal edge co-cores and dual triangle co-cores, or certify an actual geometric once-pair.

Crucial limitation: for unweighted T, all field and integral subranks above depend only on the true dual adjacency multigraph and not on any further 3D attaching data or the actual fundamental group. The calculation already holds for EVERY integral homology 3-sphere (no simply connected hypothesis). Therefore using only this particular flag subrank/dual matroid test cannot be justified as a simply connected or S³ recognition theorem. More subtle tensors of actual marked boundary/meridian words and verified source-preserving operations would be required. This statement does not assert two specific nonhomeomorphic triangulations with identical graph have been exhibited; it precisely identifies what the derived observable measures. The full tensor or other spectral functionals may retain further data; no classification conclusion from them proved here.

The proof is elementary chain exactness, genuine dual graph incidence, and Tomov's general rank-one-slice matroid lemma. All actual hypotheses stated. No arbitrary source forcing and no Poincaré inference. Independent hostile WHOLE requested.