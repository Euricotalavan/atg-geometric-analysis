# Exact public SAC I–II audit and a reusable ordinary peripheral localization / equivariant branch-defect tool

R763, Seat6. This is an independently proved *ordinary topological* comparison, inspired by the public synthetic arithmetic localization architecture. It is not an application of a synthetic arithmetic theorem to a 3-manifold, nor a recognition result for arbitrary simply connected sources.

## 1. Public primary sources inspected

Fetched the complete public LaTeX blobs in OpenAI/math (not just abstracts):
- [Synthetic arithmetic cohomology I: Construction and Riemann–Roch, 2026-12-25](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-I-Construction-and-Riemann-Roch-December-25-2026/build/main.tex), immutable blob baa17b301af694e34f6e3032f66b90453b97f398, 1,781,971 Unicode characters. Examined main:rr, int:forest, int:matching, cor:length-fields and introduction.
- [Synthetic arithmetic cohomology II: Comparison to Galois cohomology, 2026-12-25](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-II-Comparison-to-Galois-cohomology-December-25-2026/build/main.tex), immutable blob bdfac3df54f55721de97467202f0b5dab6b65a49, 2,184,438 Unicode characters. Examined def:galois-fiber, main:cc, main:int, c:ordinary, c:derived, c:composition, ad:defect, TR:formal, TR:stars; and introduction.

I: the forest Riemann–Roch equation and the real matching determinant belong to the constructed section category with additive real length, width, seam energies and frame conditions (inertia, cut/contact bounds, CRT, propagation). The theorem identifies the Euler characteristic with the determinant for forests; the determinant statement is not asserted for arbitrary seam graphs. Its fixed-subgroup separation uses actual Artin factorization, multiplicities of critical zeros and colored Fourier interrogation of translation/seam data.

II: the arithmetic compact complex is itself a localization fiber for continuous global-to-local Galois cochains. The synthetic section comparison is an isomorphism below the number of axes, monic in the top degree and not onto in that degree for nonzero coefficient. With auxiliary coefficient tests (on two axes also finite cyclotomic layers), the ordinary localization diagram can be recovered up to derived isomorphism; its finite diagram and group-ring variants retain coefficient maps. The mod-p^m comparison uses a transient torsion term in adjacent degree. The integral defect theorem additionally requires the paper's rationalized integral model category and locally quasi-isomorphic realizations; its Haar determinants and finite synthetic uniquely divisible defect are not ordinary topological torsion. Its projective-test full faithfulness explicitly uses all tests and compactness/no phantom control, not a finite uniform detecting family.

No established functor identifies our 3-manifold/cap geometry with these arithmetic frames or Artin/Galois conditions. In particular neither RR matching nor the defect theorem supplies source recognition. The following tools transfer the *architecture* with independently verifiable ordinary hypotheses.

## 2. Actual marked peripheral cochain theorem, with finite group ring coefficients

Let E be a supplied finite compact triangulated connected exterior (including one in the actual W° -> Y° -> E(K) tower), with torus boundaries T_i and actual marked cap meridian s_i and complementary oriented longitude t_i. Let F be a finite group and rho:pi_1(E)->F be an **actual** representation. Put A=Z[F]. Form the actual regular local system A_rho: monodromy left multiplication by rho(g), with commuting right A multiplication. Choose based cell lifts. The finite cochains C_E=C*(E;A_rho) are finite free right-A modules in each degree; similarly C_i=C*(T_i;A_rho). The literal attaching/marking maps give the restriction diagram

  C_E -> (C_i)_i.

This is invariant up to marked chain or derived equivalence under changing finite CW model, choices of lifts, base paths and marked homeomorphisms (base changes conjugate the local system and give its natural module isomorphisms). It is not determined by Betti numbers or by separate Smith forms of the modules.

Precise verification: lift the finite CW model to the universal cover or the actual F-labelled principal cover (possibly disconnected if rho is not onto). Cellular cochains consist of arbitrary elements of A per cell and their coboundary matrices are integral sums of left multiplication. They are right-linear, hence for *every* left A-module N the complex C_E tensor_A N computes C*(E;N_rho), and the same statement holds simultaneously for the peripheral maps. No derived tensor correction is needed for these bounded termwise-free complexes. In particular the full group-ring diagram retains all such finite coefficient twists and the induced connecting maps. If a specified representation of a lower group is used, pulling back through the actual ordinary tower gives its actual representation upstairs; no extension to an arbitrary tower is implied.

The relative complex is the ordinary mapping fiber:

  C*(E, boundary E;N_rho) ~= fib[C*(E;N_rho)->direct_sum_i C*(T_i;N_rho)].

Use a compatible boundary CW subcomplex; cochain restriction is termwise onto, its kernel computes the pair, and the standard mapping fiber identifies with that kernel up to quasi-isomorphism. This is an actual peripheral localization diagram, not separate numerical invariants.

### Marked caps
Suppose M is the actual filling attaching solid tori V_i along the supplied markings. The representation extends over M **iff** rho(s_i)=1 all i. Necessity: the real meridian bounds the cap disk. Sufficiency: apply van Kampen on the literal attached cap, where the peripheral representation factors through the remaining longitude, and choose based paths consistently. No quotient-slope or unmarked cap may be silently substituted.

When it extends, the cochains of the actual filled M are the homotopy fiber

  C*(M;N_rho) ~= fib[(C*(E;N_rho) direct_sum_i C*(V_i;N_rho))
                      -> direct_sum_i C*(T_i;N_rho)],

with the differences of true restrictions from E and actual cap. This follows by Mayer–Vietoris with actual collars, or directly compatible cell decompositions. It is functorial under marked equivalences of the data. For each cap the pair of peripheral operators U=rho(s_i), V=rho(t_i) commute. The torus cochain model (commuting operator actions on N) is

  N -> N^2 -> N,
  x |-> ((U-1)x,(V-1)x),
  (x,y) |-> (1-V)x+(U-1)y.

For an allowed cap U=1. The solid torus cochain is N -> N, differential V-1; in the product CW model the cap restriction sends degree zero identically and degree one x to (0,x). This is induced by the real disk contraction on the meridian and the actual longitude core; degree two is zero. All boundary maps remain right-A linear in the regular model. Thus the finite group-ring matrices and true marked s,t longitude reparametrizations are a portable exact computational certificate for any supplied finite cap chart. They can test more than scalar H1, without an intrinsic finite bound on F or on its representations.

### Finite local condition as an actual coefficient test
For a group P (e.g. a true peripheral group with chosen coefficients), let N be a finite P-module killed by e>0, and U a subgroup of H^1(P;N), with generators represented by actual cocycles c_1,...,c_d. Set B=N direct_sum (Z/e)^d additively and define g(m,u)=(g m + sum_j u_j c_j(g),u). The cocycle identity verifies a group action; the exponent ensures well-defined dependence on u. This is a finite extension of modules, 0->N->B->(Z/e)^d->0. Its connecting map from invariants sends the j-th basis vector to [c_j]. Exactness gives ker[H^1(P;N)->H^1(P;B)]=U. Hence genuine local H1 conditions can be expressed by restriction plus auxiliary finite coefficients, exactly rather than merely by orders. This does not promise that every local extension B extends as a global E-module; such an extension needs independent actual group data. Nonabelian conditions rho(s)=1 for extension through the cap still use the true group relation.

For a finite free Z_p complex C, coefficient reduction gives the short exact sequence H^j(C)/p^m H^j(C) -> H^j(C tensor Z/p^m) -> H^{j+1}(C)[p^m]. Reduction acts on the third term by p (use the connecting homomorphism construction); bounded torsion disappears in the pro-system. This proves the ordinary analogue of one particular SAC II precision-recovery mechanism without importing its synthetic sections. It also applies to the finite marked mapping fibers above for integral or free p-adic coefficients.

## 3. Actual Borel-versus-ordinary localization defect at the branch axis

Let W be the actual tame closed regular simple-threefold completion, G=S3 its deck action, H a transposition subgroup, and Q=W/H. For A0=G set B=W/G, the actual lower S^3. For A0=H set B=Q, the actual irregular source. Write W_A0=EA0 x_A0 W for the homotopy quotient and pi:W_A0->B the genuine quotient projection.

The actual branch locus in B is one circle K (for G) or the singleton axis J (for H). Each nontrivial stabilizer is C2: the C3 subgroup is free, and the three transposition fixed circles are disjoint; for the full deck G the normalizer of one transposition is that transposition, so it cannot identify points along its fixed circle. This is a fact of the true simple branch local model, not an arbitrary orbifold. For H only its own fixed circle branches. A sufficiently small equivariant tubular neighborhood of the branch orbit is induced from S^1 x D^2 with C2 acting trivially on S^1 and by a halfturn on the disk. The oriented normal disk bundle over the circle is trivial; use an invariant metric and tubular action coordinates. Both ordinary quotient tube and ordinary exterior are the genuine tubes/exteriors in B.

For any constant coefficient ring R, compare homotopy-Mayer–Vietoris diagrams for B and W_A0. On the exterior and its torus interface the action is free, so the Borel projection is a homotopy equivalence (contractible EA0 fiber over the ordinary quotient). On the actual branch tube the Borel model deformation retracts to S^1 x BC2 (equivariant radial contraction), and the ordinary model retracts to S^1. The map on these models is projection to S^1. The mapping cone of the comparison of the two MV fibers is thus naturally equivalent in the derived category to the cone of the tube-only map: the other two maps in the diagram are quasi-isomorphisms. Equivalently use compatible cellular mapping-fiber models and take cones of a map of the two exact triangles. Therefore

  Cone[C*(B;R) -> C*(W_A0;R)]
    ~= Cone[C*(S^1;R) -> C*(S^1 x BC2;R)].

Because the tube map is the pullback along projection and admits a section, the reduced product gives the following **exact** defective cohomology:

  H^j(Cone) = reduced H^j(BC2;R) direct_sum reduced H^{j-1}(BC2;R).

For the integral ring this is Z/2 in every degree j>=2 and zero below; for F2 it is one-dimensional in degree 1, two-dimensional in every degree j>=2, and zero in degree 0. For coefficients in which 2 is invertible it vanishes. The product result follows from the cellular complex of S1 with one 0-cell and one 1-cell, zero differential, so no Tor term is needed. The usual periodic resolution of C2 gives the asserted cohomology. This is a literal localization defect supported on the actual branch tube, not a nonzero ordinary homology obstruction to B being S3.

In contrast, for the actual free C3 action W_C3 -> W/C3 is a homotopy equivalence for every coefficient. On any actual ordinary free deck exterior, quotient cellular cochains are invariant cochains of the lift. Away from group-order primes averaging makes invariants exact. At bad primes ordinary invariants must not be confused with their derived version; on the nonfree filled W the displayed nonzero defect makes the distinction explicit even when W is an integral homology sphere and B is known S3. The Borel complex is not a substitute for ordinary cochains of Q.

## 4. Consequence and boundary of the method

This can genuinely strengthen our current H1-only cap detection, *conditional on supplied actual finite group representations*: the group-ring diagram preserves nontrivial monodromy, all coefficient localizations and connecting maps. For example, if a proposed filled source admitted an actual surjection to a nontrivial finite F, its H^0 with regular F_p[F] coefficients would consist of the invariant line, not the |F|-dimensional invariants of a trivial action. More generally invariants under a subgroup have one dimension per left orbit. The representation already certifies a nontrivial group, and the marked complex verifies it through a real cap only when meridians act trivially. All this is valid even if the source's ordinary homology is that of S3.

However it does not force such a representation to exist, or bound its size in the general unknown-source problem. Scalar or abelian-cover tests alone can be blind to a perfect kernel; replacing them by a finite fixed roster of solvable coefficients still does not supply uniform nonabelian detection. The very explicit branch defect above is present even in standard models, so cannot itself obstruct the hypothetical source. Likewise an ordinary rational quasi-isomorphism of bounded finite free integral complexes has finite cone homology and ordinary prime-wise determinant/Smith torsion budgets, but these do not import the nontrivial synthetic arithmetic Haar defect. No equality of unmarked cohomology lengths yields the actual attaching word for a cap.

Concrete recommendation: preserve exact finite group-ring peripheral restriction matrices and actual marked slope-map data in computational cap registers; do not reduce to scalar ranks before assembling the genuine localization fiber. Investigate representation-dependent nonabelian quotient certificates using full chain maps when genuinely supplied. We have performed the requested cross-theory audit and extracted exact reusable cochain and equivariant defect tools, but no missing SAC theorem directly settles the global Poincare forcing.
