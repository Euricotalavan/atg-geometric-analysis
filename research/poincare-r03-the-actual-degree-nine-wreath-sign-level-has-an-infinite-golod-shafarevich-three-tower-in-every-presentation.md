# The actual degree-nine wreath sign level has an infinite Golod–Shafarevich three-tower in every presentation

**R586 — genuine sign quotient and intrinsic pro-three forcing.** Supply any actual full degree-nine wreath presentation as in the [regular closure Betti and two-tower theorem](poincare-r03-every-actual-degree-nine-wreath-regular-closure-has-a-large-mod-two-betti-bound-and-an-infinite-golod-shafarevich-two-tower.md). Let \(X\) be the genuine degree-\(1296\) regular manifold closure with its actual group \(G=(S_3)^3\rtimes S_3\). Let \(A=(C_3)^3\) be the genuine normal inner rotation subgroup and \(X_0=X/A\) the actual quotient manifold. The free ordinary cover \(X\to X_0\) has degree \(27\), and \(X_0\) has the actual group \((C_2)^3\rtimes S_3\) over the bottom branch exterior with its genuine local order-two inertia completions.

Then the intrinsic pro-three completion of \(\pi_1(X_0)\) is Golod–Shafarevich and infinite in **every** such actual diagram, without any assumption on the two longitude colours or on the two individual regular integral homologies. The intrinsic pro-three completion of \(\pi_1 X\) is an infinite open subgroup of it. There are genuine unbounded characteristic three-group quotient towers of the ordinary group of \(X_0\), eventually factoring through actual ordinary covers of \(X\), and giving actual regular branched manifold completions over the original bottom link with finite extensions of the full \(G\) and its same transverse inertia.

In addition, \(b_1(X;\mathbb F_3)\ge3\). More precisely the \(A\)-invariant part of its actual first cohomology contains each of the three distinct pair-sign characters of the genuine inner \(V=(C_2)^3\)-action at least once. Neither the compound manifolds nor their quotients are identified with the original supplied intermediate; this is not a recognition theorem.

## 1. The actual degree-one characters of the free inner rotation cover

All actual point stabilizers in \(X\) are trivial or of order two by the genuine wreath branch charts. Thus \(A\) acts freely. Its quotient \(X_0\) is a genuine closed oriented manifold with the indicated actual deck quotient group. The actual elementary abelian subgroup \(V=(C_2)^3\) of this quotient acts positively on \(X_0\), and the outer \(S_3\) genuinely permutes its three coordinates. Let \(\epsilon_i:V\to\{\pm1\}\subset\mathbb F_3^\times\) be its three coordinate characters. By the actual wreath group multiplication, these inner reflections act on \(A\) by inversion in their corresponding factor and trivially on the other two. The ordinary covering homomorphism \(\pi_1(X_0)\twoheadrightarrow A\) therefore gives an actual equivariant injection
\[
 H^1(A;\mathbb F_3)
      =\epsilon_1\oplus\epsilon_2\oplus\epsilon_3
                 \ \hookrightarrow\ H^1(X_0;\mathbb F_3).
\]
Equivalently the injective map is induced by restriction of the actual ordinary covering character, and its equivariance by conjugation in the actual normal deck quotient. All these deck actions are orientation preserving.

Write \(d=b_1(X_0;\mathbb F_3)\). Since the order of \(V\) is invertible in \(\mathbb F_3\), its representations split by the actual sign characters. Poincaré duality for the supplied oriented closed \(X_0\) identifies the multiplicities of each of these sign characters in \(H^1\) and \(H^2\) (the dual character is itself). The actual outer permutations make the three singleton sign characters have equal multiplicity, and also make the three pair-sign characters \(\epsilon_i\epsilon_j,\ i<j\), have equal multiplicity. The previous injection shows \(d\ge3\). The following precise cup-product ranks suffice:
\[
\begin{array}{c|c}
 d & \operatorname{rank}(\bigwedge^2 H^1(X_0;\mathbb F_3)\to H^2(X_0;\mathbb F_3))\\\hline
 3&0\\
 4&\le3 .
\end{array}
\]
Indeed if \(d=3\) the first cohomology consists exactly of its three singleton characters; a cup of two distinct ones lies in their pair character, which is absent from \(H^2\) by actual duality. The cup of one with itself vanishes in characteristic three. If \(d=4\), the three singleton characters still occur once each, since increasing one would increase all three. The pair-sign characters are still absent since they form a three-element orbit. The only possible additional one-dimensional character is the trivial character or \(\epsilon_1\epsilon_2\epsilon_3\). In the latter case cups of its class with singleton classes lie in the absent pair characters. In the trivial-character case there are at most the three products of its single class with the three singleton classes; all singleton pair products are zero, and the one extra class has square zero. Hence the rank bound. This argument does not assume that the actual forward regular closure is an integral homology sphere.

To record the promised compound homology bound, use the ordinary Cartan–Leray cohomology five-term sequence of the actual free \(A\)-action (the Borel fibration here has total space homotopy equivalent to its genuine quotient manifold):
\[
 0\to H^1(A)\to H^1(X_0)\to H^1(X)^A
            \to H^2(A)\to H^2(X_0),
\]
all over \(\mathbb F_3\). The mod-three cohomology of \(A=C_3^3\) is the tensor of its three cyclic cohomology rings, each exterior generator of degree one with its degree-two Bockstein polynomial generator. This follows from their ordinary cyclic resolutions and Künneth. Thus \(H^2(A)\) consists of the copies of the three singleton characters given by the three Bocksteins and the three pair-sign characters given by the three distinct exterior products. The genuine \(V\)-action on the sequence comes from its actual deck normalization of \(A\). Taking any character slot is exact since \(|V|\) is invertible. If \(a_\chi,b_\chi,d_\chi\) are the respective multiplicities in \(H^1(A),H^2(A),H^1(X_0)\), actual duality gives multiplicity \(d_\chi\) also in \(H^2(X_0)\). Consequently
\[
 \dim (H^1(X)^A)_\chi
       \ge d_\chi-a_\chi+\max(0,b_\chi-d_\chi)
       =\max(d_\chi,b_\chi)-a_\chi .
\]
For each pair-sign character \(a_\chi=0,\ b_\chi=1\), so this lower bound is at least one. This proves \(b_1(X;\mathbb F_3)\ge3\) with the claimed actual representation refinement.

## 2. Actual cup rank bounds the quadratic initial relators

We give the relation detail for the intrinsic pro-three completion of the ordinary group of the actual \(X_0\). As in §3 of the actual regular closure two-tower theorem, an ordinary finite Heegaard presentation of this supplied closed orientable manifold is balanced, and completion gives the corresponding pro-three presentation. Eliminate relators which are nonzero in the Frattini quotient of the free pro-three group by extending such a relator to a genuine free pro-three basis and removing its generator and at least its relation. The justification there is valid for every prime, by the generating property modulo Frattini and the Hopfian property of a finitely generated free profinite-prime group. At termination we have the genuine minimal pro-three generator count \(d=b_1(X_0;\mathbb F_3)\), with \(r\le d\) defining relators in the free group's Frattini subgroup. The generator count agrees with the ordinary group by the universal property of its completion. Let \(x_1,\ldots,x_d\) be this final free pro-three basis, and \(\alpha_i\) the corresponding actual basis of first mod-three cohomology of the ordinary \(\pi_1(X_0)\) and hence of the manifold.

Use the mod-three Magnus expansion \(x_i\mapsto1+X_i\), and its quotient by monomials of degree at least three. A relator has zero linear part because it lies in the Frattini subgroup. Its degree-two part is a skew commutator combination: the Frattini subgroup is generated as closed subgroup by cubes and commutators, and modulo degree three a cube has only constant term \(1\), while a commutator of \(1+u\) and \(1+v\) with linear parts \(u,v\) has quadratic part \(uv-vu\) (up to reversing the commutator convention). The quadratic part of a product of elements with vanishing linear part adds. Thus the space of possible initial parts is the usual skew subspace, with independent coordinates the coefficients of \(X_iX_j,\ i<j\). For each relator let \(w_R\in\mathbb F_3^{\binom d2}\) be this vector, zero when its initial degree is at least three.

We claim the span of these quadratic vectors has dimension at most the *topological* cup-product rank measured in §1. To see this directly, for an arbitrary coefficient vector \(c=(c_{ij})_{i<j}\) form the actual finite three-group central extension of \(U=\mathbb F_3^d\) by \(\mathbb F_3\) with multiplication
\[
 (u,z)(v,w)=
       \Big(u+v,\ z+w+\sum_{i<j}c_{ij}u_i v_j\Big).
\]
Associativity follows from the bilinear cocycle, whose restriction to the coordinate characters is the indicated sum of ordinary cup cocycles. This is a finite group of order \(3^{d+1}\). Its pullback to the ordinary actual \(\pi_1(X_0)\) along the mod-three abelianization has extension class \(\sum c_{ij}\alpha_i\smile\alpha_j\) (changing section conventions may negate the class, which is immaterial for its vanishing).

The classifying map \(X_0\to K(\pi_1(X_0),1)\) induces an injection on degree-two cohomology: attach cells of dimension at least three to the manifold's CW model to kill its higher homotopy groups and obtain a classifying space; the actual relative cohomology sequence in degrees two comes from no new cells in dimensions zero, one or two. In particular if the above linear combination vanishes in the topological cohomology of \(X_0\), it already vanishes in the ordinary group cohomology. The actual central extension then splits on this ordinary group, equivalently its homomorphism into \(U\) lifts to a homomorphism into the displayed finite three-group (a splitting can be obtained by correcting the central coordinate with a coboundary one-cochain). The homomorphism extends to its intrinsic pro-three completion because the target is a finite three-group.

In the truncated Magnus group \(1+I/I^3\), the assignment
\[
 1+\sum_i u_i X_i+\sum_{i,j}a_{ij}X_iX_j
       \ \mapsto\ (u,\sum_{i<j}c_{ij}a_{ij})
\]
is a homomorphism to this actual finite central extension, by direct multiplication: the cross quadratic term is \(u_i v_j\), which is precisely the displayed cocycle. It sends each free generator \(1+X_i\) to a lift of its abelianization coordinate. Any different choice of generator lift varies only by a central scalar; on each relator this has no effect because its abelianized exponents modulo three vanish. Therefore the actual lift from the preceding paragraph forces the image of each genuine defining relator to have central coordinate \(c\cdot w_R=0\). This argument checks the initial coefficients against actual finite-group homomorphisms and does not assume a comparison isomorphism of continuous and ordinary group cohomology.

It follows that the kernel of the topological cup map, as a subspace of the coefficient vectors \(c\), annihilates the span of every \(w_R\). By finite-dimensional linear algebra their span thus has dimension \(q\le\operatorname{rank}(\smile)\). Choose relators whose quadratic vectors form a basis of this span; multiply each of the others by powers of these selected relators with exponents mod three to cancel its quadratic part. This preserves the same closed normal relation subgroup and their number by ordinary relation multiplication. The new relators are still in the Frattini subgroup, and all except at most \(q\) now have degree at least three. This is an actual minimal-generator pro-three presentation with the indicated bounds (minimality of the number of relations is not needed).

## 3. Golod–Shafarevich and the genuine ordinary three-tower

For a true presentation with \(d,r,q\) as above the standard Golod–Shafarevich series criterion [Ershov, §3.1 definition and Theorem 3.1, physical p.11](https://arxiv.org/pdf/1206.0490#page=11) applies. At \(t=1/2\) its presentation polynomial is bounded above by
\[
                   1-d/2+q/4+(r-q)/8
\]
when at most \(q\) relators have quadratic degree and the rest have degree at least three. If \(d=3\), §1 gives \(q=0\), \(r\le3\), so this bound is \(1-3/2+3/8=-1/8<0\). If \(d=4\), we have \(q\le3,r\le4\), giving upper bound \(1-2+3/4+1/8=-1/8\). If \(d\ge5\) we need no higher degree information at all: every relator has degree at least two, hence the bound \(1-d/2+r/4\le1-d/4<0\). Thus the intrinsic pro-three completion of the actual sign quotient group is genuinely Golod–Shafarevich and infinite in every case.

For the ordinary actual \(27\)-fold cover \(X\to X_0\), the normal subgroup \(\pi_1 X\subset\pi_1 X_0\) has three-power index and its intrinsic pro-three topology is the induced one. Indeed, for any finite three-quotient kernel of \(\pi_1 X\) normal there, intersect its finitely many conjugates in the full group. The intersection is normal in \(\pi_1 X_0\) and has three-power index (the index inside \(\pi_1 X\) is three-power, by its injection into the product of the corresponding actual three-group quotients, and the outer index is \(27\)). This proves the two topologies agree. Consequently its intrinsic completion is the open subgroup of index \(27\) in the infinite completion of \(\pi_1 X_0\), and hence is infinite as asserted. No unweighted Golod–Shafarevich assertion for that subgroup is needed.

Take the characteristic finite three-power index subgroups of \(\pi_1 X_0\) obtained by intersecting all normal subgroups of three-power index at most a growing bound. They have unbounded indices, since the intrinsic completion is infinite, and there are finitely many at each bound since the actual group is finitely generated. The actual base branch orbifold group contains this ordinary group as its genuine normal finite-index kernel over the sign level, so the characteristic subgroups are normal in the actual base orbifold group. Eventually they lie in the actual kernel \(\pi_1 X\) as well (which has index \(27\) in \(\pi_1 X_0\)). Thus they give genuine ordinary regular covers of \(X_0\) and, at those later stages, of \(X\), and genuine regular branched cover completions over the original bottom with deck extensions of the full actual \(G\) by finite three-groups. Every old actual inertia remains of order two because its image in the old full finite deck group was injective. This constructs actual manifold towers, in addition to the intrinsic pro-three infinitude. It makes neither an identification of their groups with the original intermediate group nor a claim that the larger branch orbifold group's intrinsic pro-three completion is infinite. \(\square\)