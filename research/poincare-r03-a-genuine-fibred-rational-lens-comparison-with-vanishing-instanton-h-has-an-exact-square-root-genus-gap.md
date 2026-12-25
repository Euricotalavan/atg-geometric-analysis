# A genuine fibred rational lens comparison with vanishing instanton h has an exact square-root genus gap

Supply the actual rational lens comparison of [the cable sharp-trace theorem](poincare-r03-a-genuine-strict-rational-lens-surgery-has-an-actual-cable-sharp-trace-and-vanishing-instanton-h-forces-zero-d.md). Thus Y is an actual integral homology sphere, J an actual knot, Y_{p/v}(J) an actual lens space, with positive coprime p,v and p>(2g−1)v. Strengthen the surface hypothesis here: the actual exterior X of J has an actual primitive fibration over the circle with connected one-boundary fibre of genus g≥1. Assume h(Y)=0 for the rational-coefficient instanton Frøyshov invariant (in particular this holds for SU(2)-cyclic Y). Then
\[
                 \boxed{\quad p-(2g-1)v\ \ge\ \sqrt{3pv+1}.\quad}
\]
Equivalently the positive integer gap obeys (p−(2g−1)v)²≥3pv+1. The hypothesis on the true fibre genus is essential to the application: one cannot replace g by an arbitrary upper-bound surface genus in this conclusion. We do not infer any finite group or standard-sphere recognition from the inequality. This is a useful stronger necessary screen for actual primitive Floer-simple rank-one lens comparisons, in which SU(2)-cyclicity had already forced the strict inequality but not the larger gap.

## 1. Exact actual cable genus, including the Alexander module lower bound

For v=1 the cable is J and its genus is g: its actual fibre is minimum by the Alexander polynomial breadth 2g (the infinite cyclic cover is the product of the fibre with a line, with its actual deck monodromy). For v≥2 use the actual positive (p,v)-cable J_c and its actual genus-G₀ surface from the preceding theorem, where
\[
 G_0=vg+(p-1)(v-1)/2,\qquad N_0=pv .
\]
We verify the matching lower genus bound in this arbitrary actual homology sphere, rather than invoke a standard-sphere satellite genus theorem.

Let Λ=ℤ[t,t⁻¹] act by the actual meridional deck transformation on the infinite cyclic cover of the actual cable exterior X_c=X∪_T C, where C is its cable space and T the true companion torus. Restrict the actual primitive character of X_c to X. Its degree is v times the old primitive meridian character, since the cable winds v in the genuine tubular carrier. Thus the inverse image of X consists of v connected copies of its usual infinite cyclic meridian cover; t permutes them transitively, and t^v acts in each by the original meridional deck transformation. The inverse image of T similarly has v connected annular covers: the original longitude λ of J has degree zero, and its lifts generate their H₁. Each lifted λ bounds a lift of the original true fibre F in the corresponding covered X, because the actual fibre's π₁ lies in the kernel of the meridional character. It follows that the boundary map H₁(\widetilde T)→H₁(\widetilde X) vanishes. The map H₀(\widetilde T)→H₀(\widetilde X) is an isomorphism, as each boundary-cover component belongs to its corresponding X-cover component.

Apply the actual Λ-equivariant Mayer–Vietoris exact sequence to these lifted pieces. The last injection on H₀ cancels any connecting contribution, and the vanishing H₁ map into X gives the direct Λ-module sum
\[
 H_1(\widetilde X_c;\mathbb Z)
 \cong H_1(\widetilde X;\mathbb Z)\ \oplus\
 \operatorname{coker}\big[H_1(\widetilde T;\mathbb Z)
                            \longrightarrow H_1(\widetilde C;\mathbb Z)\big].
\]
Here the tildes on X and T denote the full inverse images in the actual X_c cover, not just one selected sheet. The second summand is exactly the Alexander module of the (p,v) torus knot in the known S³. Indeed glue the **same** marked cable carrier to the actual unknot exterior solid torus, preserving the original meridian-longitude coordinates. The character on C and T is unchanged. The lifted solid-torus exterior has v components, each contractible in positive homology (its cyclic cover is ℝ×D²), and the same H₀ cancellation occurs. Its Mayer–Vietoris sequence identifies that very cokernel with the torus-knot Alexander module. No homology or topology of the actual Y was replaced in the first sum.

The first summand is the induced module from the old coefficient ring ℤ[s,s⁻¹] via s↦t^v; Λ is free of rank v over this subring and the induced square presentation of the original fibre Alexander module is its original monodromy presentation with s replaced by t^v. In the chosen true fibre X the original Alexander polynomial is det(sI−M) up to Laurent unit, where M is the integral automorphism on its rank-2g fibre H₁. Therefore its breadth is exactly 2g. The torus-knot factor has breadth (p−1)(v−1): the usual two-generator presentation of the true (p,v) torus knot gives the Fox polynomial \((t^{pv}-1)(t-1)/((t^p-1)(t^v-1))\) up to Laurent unit. In particular both summands are torsion modules. Taking their normalized orders, using the actual square presentations (or the zeroth Fitting ideal of the direct sum), yields
\[
                 \Delta_{J_c}(t)=
                 \Delta_J(t^v)\Delta_{T(p,v)}(t)
\]
up to a Laurent unit, and breadth \(2vg+(p-1)(v-1)=2G_0\). Thus every orientable Seifert surface of the actual cable has genus at least G₀ by the ordinary Seifert-matrix bound on Alexander breadth in an integral homology sphere. Together with the real cable surface this proves its actual minimum genus G=G₀. For v=1 the same genus and formulas hold as noted at the start.

## 2. The actual diagonal-lattice arithmetic

Apply the preceding cable sharp-trace theorem to this actual cable. It produces the actual HF L-space Y, actual positive integer N₀ surgery of J_c bounding the sharp P, and actual Q_Z of rank n=b₂(P)+1. Our hypothesis h(Y)=0 makes Q_Z integrally diagonal and d(Y)=0. Let σ=(σ₁,…,σ_n) be the image of the actual reverse-trace generator in an orthonormal integral basis of the negative lattice. Its squared absolute norm is Σσ_i²=N₀. By sign changes and permutation of the lattice basis assume 0≤σ₁≤⋯≤σ_n; put s=Σσ_i.

[Caudell, Lemma 3.2, physical p.15](https://arxiv.org/pdf/2308.15569#page=15) applied to the actual HF L-space Y now gives the characteristic-vector inequality
\[
 c^2+n\le -8t_i(J_c),\qquad
 \langle c,\sigma\rangle+N_0\equiv 2i\pmod{2N_0},
 \quad |i|\le N_0/2 ,
\]
and equality for some c at every such integer i. Here t_i=t_{|i|}. For the actual positive L-space knot in this HF L-space IHS the torsion coefficients are nonnegative, and t_i=0 exactly when |i|≥G (the usual L-space-knot Alexander coefficient property used in Caudell §3, physical p.15). Notice G≤N₀/2 was established by the actual cable construction, so the indices below really exist.

A characteristic vector of the diagonal lattice has every coordinate odd; its minimal absolute square is n, attained exactly by the vectors with coordinates ±1. For any such vector c choose its sign so its lattice pairing with σ is nonpositive. Since
\[
 |\langle c,\sigma\rangle|\le s\le \sum_i\sigma_i^2=N_0,
\]
there is no wrap ambiguity in taking \(2i=\langle c,\sigma\rangle+N_0\) with \(0\le i\le N_0/2\). Parity holds since c is characteristic. The inequality gives t_i=0, so i≥G. Taking the sign vector with pairing −s gives 2G≤N₀−s. Conversely the sharp equality at i=G gives c²=−n since t_G=0; thus c is a sign vector, with pairing of absolute value at most s≤N₀. The congruence at this index gives a signed pairing of absolute value N₀−2G (including any endpoint representatives). Thus s≥N₀−2G, proving
\[
                            s=N_0-2G .
\]
The same sharp equalities at all i=G,G+1,…,floor(N₀/2), and changing the sign of c, give every pairing value of parity N₀ in the full range −s through s. When N₀ is odd the two central values are −1 and +1, so there is no omitted parity value. Both s and N₀ have the same parity. Converting each sign vector to a subset of its nonnegative integer entries proves that every integer 0 through s is a subset sum of the entries σ_i. In particular
\[
                         \sigma_i\le 1+\sum_{j<i}\sigma_j
\]
for each i, since otherwise the integer on the right would not be achievable using the smaller entries or any subsequent larger one. This is the changemaker condition, obtained here from the actual arbitrary-IHS sharp trace rather than assuming the ambient is S³. It is precisely the arithmetic used by [Greene, Proposition 3.1 and Lemma 3.2, physical pp.7–9](https://arxiv.org/pdf/1009.1130#page=7), whose standard-sphere topological hypothesis has been independently replaced by the actual diagonal trace established above.

Finally
\[
\begin{aligned}
 (s+1)^2
 &=1+\sum_i\sigma_i^2+2\sum_i\sigma_i(1+\sum_{j<i}\sigma_j)\\
 &\ge1+3\sum_i\sigma_i^2=1+3N_0 .
\end{aligned}
\]
Using the genuine cable genus of §1,
\[
                     s+1=N_0-2G+1=p-v(2g-1).
\]
This proves the advertised square-root gap. No claim is made that this arithmetic condition is sufficient for a lens fill, or that an arbitrary original supplies a true primitive fibred lens comparison.
