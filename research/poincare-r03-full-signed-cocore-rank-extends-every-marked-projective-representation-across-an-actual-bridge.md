# Full signed co-core rank extends every marked projective representation across an actual bridge

Let \(C\) be a supplied connected orientable compressionbody built from a nonempty union of genuine lower surfaces and actual \(1\)-handles, with connected upper level \(F\). If the lower boundary is disconnected, choose an actual spanning tree in the incidence graph of the handles and their lower product components. Use the real remaining handles (all handles when the lower boundary is connected) to give \(r\) free passages \(t_1,\ldots,t_r\) in the original marked \(\pi_1(C)\). Denote their actual co-core rims on \(F\) by \(a_j\). Attach genuine \(2\)-handles along \(n\) pairwise disjoint actual essential rims \(b_i\subset F\); keep the indicated collars, and cap any actual spherical boundary created if desired. Call the resulting physical piece \(W\).

If the signed matrix
\[
                     M_{ij}=a_j\cdot b_i\quad (1\le i\le n,\ 1\le j\le r)
\]
has full row rank over \(\mathbb Q\), every supplied family of marked \(\mathrm{SO}(3)\) representations on the real lower surface groups extends to a representation of the genuine \(W\). In fact the marked \(b_i\)-word evaluations can be assigned any specified tuple before attaching the real handles, while keeping those lower values unchanged. This is an extension across one true bridge only; it does not bypass prescribed peripheral agreement with any other pieces.

## 1. Actual passages and the marked word map

Each genuine lower product gives its unchanged surface group. Edges of the actual spanning tree join these based factors by true accesses and contribute no free generator. Each remaining \(1\)-handle contributes its one free generator. This can be seen directly by deforming each genuine handle to its core and using van Kampen relative to the actual product collars. Any supplied lower representations, in the chosen access markings, define the factor images in this free product. This construction also applies if a lower component has sphere group; true ball caps or \(3\)-cells impose no extra \(\pi_1\) relations.

Read each \(b_i\) as its actual word \(u_i\) in the lower groups and the free passages. The curve crosses the genuine co-core rim \(a_j\) once for every transverse passage through the corresponding handle's middle cross-section, with its sign. Choosing each \(t_j\) orientation to agree with its positive crossing makes the signed total number of \(t_j\)'s in \(u_i\) exactly \(M_{ij}\). Basing changes, reductions, and collapsing the tree accesses do not change these exponents. The attached \(2\)-handles impose exactly these marked relations on the old group. This uses the supplied original level and actual disks, not a new unrelated presentation with the same abelian matrix.

Choose \(n\) columns giving a nonsingular square matrix \(M_0\) and keep the other free generator images fixed at any elements desired. With the lower images fixed as well, evaluation of the actual words defines
\[
  \Phi:\mathrm{SO}(3)^n\longrightarrow\mathrm{SO}(3)^n,\qquad
  (R_1,\ldots,R_n)\longmapsto (u_1(R),\ldots,u_n(R)).
\]
If \(n=0\) there is no extension equation and the conclusion is immediate.

## 2. Exact product degree and scope of the extension

For \(G=\mathrm{SO}(3)\), fix an oriented generator \(\omega\in H^3(G;\mathbb Q)\). As in [the single genuine bridge degree argument](poincare-r03-nonzero-signed-cocore-intersection-solves-the-actual-separating-middle-odd-port-test.md#2-the-marked-word-map-has-ordinary-degree-k), multiplication pulls \(\omega\) back to the sum from the two factors, and inversion negates it. Let \(\omega_j\) be its copy on the \(j\)-th source factor. Applied to each actual word, these rules give
\[
                        \Phi_i^*\omega=\sum_j(M_0)_{ij}\omega_j .
\]
By Künneth the rational cohomology of \(G^n\) is the exterior algebra on these degree-three classes, and their ordered product is the top orientation class over \(\mathbb Q\). Therefore
\[
          \Phi^*(\omega_1\cdots\omega_n)=(\det M_0)\,\omega_1\cdots\omega_n .
\]
This is its ordinary integer degree in the corresponding product orientations. The nonzero degree makes the word map surjective. Taking the desired tuple to be all identities gives the extension on the actual attached piece by van Kampen; a general target tuple gives the stated evaluation assertion in the real unfilled old \(C\).

When a true \(W\) has exactly two connected boundary surfaces, if the supplied lower representation is odd on one of them, every such extension is odd on the other: in mod-two homology their sum is the boundary of the actual relative fundamental class, and \(w_2\) is evaluated on that equality. With several boundary ports only the sum relation is automatic. A subsequent actual gluing still requires simultaneous matching of the marked edge representations by their individual conjugators. In particular this theorem says neither that arbitrary higher-genus odd surface representations are conjugate nor that full rank is forced in an arbitrary strong diagram.