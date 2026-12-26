# The actual regular threefold-closure preferred-zero cap has an exact equivariant homology and torsion-linking register

Supply a genuine simple irregular threefold knot covering Q→S³ of the independently known sphere, with actual oriented integral homology sphere source Q, ramification B and pseudobranch J. Let N be the actual regular S3 closure, with its three actual transposition-fixed core circles F_1,F_2,F_3, oriented by their degree-one maps to the actual base knot K. Set T=H_1(N;Z), k=lk_Q(B,J)/2. Use the exact [integral determinant and inertia linking register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md). In particular T is finite odd, S3 acts on it by sign, every actual F_i is integrally nullhomologous, and all its genuine pairwise oriented linking numbers are k∈Z. No disk hypothesis on B or J is required here.

Let W_reg denote the actual ordinary degree-six S3 regular covering of S³_0(K) extending the actual regular closure exterior along the base preferred longitude. Put E=Z³ with its actual permutation basis e_i, let j=(1,1,1)^T, and A=k(3I−jj^T). The actual marked integral homology is the equivariant decomposition

\[
          H_1(W_{\rm reg};\mathbb Z)
             \cong T_{\rm sign}\oplus E/A E.
\]

Each e_i is the corresponding genuine meridian μ_i, and the marked covering pushforward to the actual H1(S³_0(K))=Z is zero on T and sends every e_i to twice the positive generator. Abstractly as Abelian groups,

\[
 H_1(W_{\rm reg})\cong
 \begin{cases}
 T\oplus\mathbb Z\oplus C_{|k|}\oplus C_{3|k|},\quad & k\ne0,\\
 T\oplus\mathbb Z^3,&k=0 .
 \end{cases}
\]

The free plus torsion splitting of E/AE in this abstract display is not asserted equivariant. For k≠0 write L={x∈E : j^Tx=0}. Its actual torsion subgroup has the orthogonal linking-form decomposition

\[
  \operatorname{Tor}H_1(W_{\rm reg})\cong T\oplus L/AE,
 \qquad b_{W_{\rm reg}}\cong b_N\perp b_k,
 \qquad
 b_k(\bar x,\bar y)=\frac{x^Ty}{3k}\pmod{\mathbb Z}.
\]

The linking convention is the oriented chain formula (C·y)/n mod Z for ∂C=nx, n>0, as in [the actual irregular zero-cap linking register](poincare-r03-the-actual-lifted-preferred-zero-cap-has-an-exact-marked-torsion-linking-register.md). For k=0 the torsion form is just b_N. These are marked surgery and homology data, not identification of a recipient manifold from its homology.

## 1. Actual regular exterior and zero-cap marking

Write X_N=N−int(νF_1∪νF_2∪νF_3). This is the genuine degree-six regular ordinary covering of the actual base knot exterior, each genuine boundary torus of degree two, since the genuine meridian has transposition image and the actual preferred longitude has identity image. The latter follows because it commutes with that transposition, whose centralizer in S3 is precisely its two-element subgroup, and has trivial sign (zero meridional exponent). The local core maps in the genuine original regular branch have longitudinal degree one. Every F_i is nullhomologous by the referenced actual inertia theorem, so it has a genuine integral preferred longitude λ_i in N (using a Seifert-framed longitude, not a rational half-longitude). The actual exterior meridians satisfy p_*μ_i=2μ. Each λ_i has longitudinal coefficient +1 downstairs by the degree-one oriented core maps.

For clarity the genuinely marked link homology sequence is

\[
 0\longrightarrow E\overset{e_i\mapsto\mu_i}{\longrightarrow}
 H_1(X_N;\mathbb Z)\longrightarrow T\longrightarrow0.
\]

This is the actual pair sequence with excision to the three solid torus pairs: H2(N;Z)=0 by orientable duality and finite H1, each relative H2 is a true meridian-disk generator, and relative H1 is zero. Because every genuine F_i is integrally nullhomologous, the ordinary integer linking numbers with those three oriented circles define homomorphisms H1(X_N;Z)→Z individually (intersection with an oriented spanning 2-chain for F_i is independent of its choice; H2(N;Z)=0). Their simultaneous map to E is a retraction of the meridian map, by the actual positive meridional linking convention. Its kernel projects isomorphically onto T by exactness; thus H1(X_N)=T⊕E. The actual S3 deck action permutes the genuine oriented F_i and preserves orientation of N, so the splitting and retraction are equivariant; on the kernel it has the exact previously proved sign action on T.

The genuine preferred λ_i has zero own linking and linking k with each of the other two actual cores, so it has E coordinates k∑_{j≠i}e_j. Its projection to T is [F_i]=0; consequently those are its entire integral H1(X_N) coordinates, not just a rational free part. The downstairs meridional cohomology pulls back to twice the sum of these free coordinates. Hence the true peripheral map is

\[
                 p_*\lambda_i=\lambda+4k\mu .
\]

The actual primitive upstairs preimage of λ is therefore s_i=λ_i−2k μ_i, with degree one to the base longitude. Every genuine boundary torus has two such parallel degree-one elevations. Attaching actual solid tori with these marked meridians extends the ordinary boundary coverings over genuine solid tori of degree two on their longitudinal cores, with no branching, since λ has trivial actual monodromy. Equivalently the exact regular exterior cover extends over the actual base zero surgery because its killed loop λ has identity monodromy. The resulting W_reg is connected, genuinely ordinary regular with deck S3, and the real cap relation associated to s_i is

\[
                      [s_i]= k\sum_{j\ne i}e_j-2k e_i=-A e_i.
\]

The ordinary primitive Dehn fills impose exactly these relations on actual H1, by the same Mayer–Vietoris meridian and complementary-longitude elimination as for the genuine irregular zero cap. They lie entirely in the permutation summand, and give the claimed equivariant quotient.

## 2. Integral register and actual torsion pairing

For k=0 the matrix A is zero. For k≠0 its kernel over Q is the single j-line, because 3I−jj^T has eigenvalues 0,3,3, and its image is in L. The gcd of its entries is |k|. The gcd of its nonzero 2×2 minors is 3k²: all 2×2 minors of 3I−jj^T are divisible by three because modulo three the matrix has rank one, and a principal 2×2 minor has determinant 4−1=3. These are its first two Smith determinantal divisors, giving invariant factors |k|,3|k| and a free infinite cyclic quotient. The primitive sum E→Z factors through E/AE, is onto, and its kernel L/AE is exactly the finite torsion group. The actual covering pushforward on T must be zero since the target H1 of the genuine base zero cap is torsion-free; its values on actual meridians were already checked in section 1.

For the linking convention above, choose actual oriented Seifert surfaces C_i^0 for the nullhomologous knots F_i in N, transverse to the other cores, and puncture them in X_N. As chains C_i the oriented boundaries are λ_i−k∑_{j≠i}μ_j (using signed contact counts and boundary-supported torus chain adjustments as in the irregular zero-cap linking calculation). Choose an oriented actual filling meridian disk D_i for the real slope s_i. On the genuine W_reg the actual chain C_i−D_i with boundary-supported adjustments then satisfies

\[
  \partial(C_i-D_i)=2k\mu_i-k\sum_{j\ne i}\mu_j=A e_i.
\]

An inward push of the meridian μ_j in the genuine X_N boundary collar intersects this chain with signed multiplicity δ_ij. For j=i this is the positive linking with the oriented core F_i, visible in the actual Seifert-framed collar. For j≠i the true puncture rims are meridians, and one chooses a parallel inward meridian avoiding their finitely many collar strips. The filling disk and all boundary-supported adjustments miss those inward pushes. The surfaces and pushed meridians can be put in this actual collar position simultaneously (or use each individual chain computation by bilinearity).

For x,y∈L, the oriented sum ∑x_i(C_i−D_i) has genuine boundary A x=3k x. Its intersection with the inward-pushed meridian cycle y is exactly x^Ty. If k<0 reverse the bounding chain to use the positive multiple |3k|. This proves the stated linking formula, including sign. It descends to the quotient because for z∈E and y∈L one has (Az)^Ty/(3k)=z^Ty∈Z. It is nonsingular: if x∈L has x^Ty∈3kZ for all y∈L, take the actual lattice vectors e_i−e_j to see all coordinate differences divisible by 3k. Write x=a j+3kz with z∈E and use j^Tx=0 to get a=−k j^Tz, hence x=Az. Thus the formula is a genuine nonsingular linking form on the marked meridian torsion group.

Finally each element of the actual T summand of H1(X_N) is torsion already in H1(X_N) because its canonical linking-kernel lift projects isomorphically onto finite T. Represent x and y of that summand by interior X_N cycles and take a positive bounding multiple chain of x wholly in X_N. It may be pushed into its interior and away from a small boundary collar by a collar deformation fixing the chosen cycles. This same chain calculates b_N on the original cycles upon restoring the actual branch tubes of N, and b_Wreg upon attaching the actual zero-cap tori; their intersection is unchanged. The same chain misses all inward-pushed meridians in a sufficiently thin collar, proving orthogonality with the meridian torsion group. This also proves the torsion assertion when k=0. All these identities use physical genuine embeddings and actual oriented cap slopes, and do not assume the regular cap group is finite. □
