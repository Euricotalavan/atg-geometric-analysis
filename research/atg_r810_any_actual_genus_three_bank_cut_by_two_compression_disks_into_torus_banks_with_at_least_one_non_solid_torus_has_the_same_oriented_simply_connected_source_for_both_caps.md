# Any actual genus-three bank cut by two compression disks into torus banks with one non-solid-torus bank has the same oriented simply connected source for both handlebody caps

R810. Independent analytic candidate, whole-checked by two independent reviewers.

**Theorem.** Let \(W\) be a compact connected oriented irreducible 3-manifold with connected genus-three boundary. Supply two disjoint genuine compression disks \(D_1,D_2\) such that cutting along both gives
\[
W\mid(D_1\cup D_2)=E_1\sqcup\cdots\sqcup E_k,
\qquad 1\le k\le3,
\]
where each \(E_j\) has exactly one boundary component, a torus. Assume **at least one \(E_j\) is not a solid torus.**

Let \(H_0,H_1\) be actual genus-three handlebody caps under marked attaching maps, with both \(Q_i=W\cup H_i\) simply connected.

Then \(Q_0\) and \(Q_1\) are orientation-preservingly homeomorphic.

In particular, the theorem covers a jointly nonseparating disk pair cutting \(W\) to a single boundary-injective torus bank.

### Proof

**1. Transfer both disk products.** Each \(E_j\) is irreducible by inheritance from \(W\): a sphere in a cut component bounds a ball in \(W\), and such a ball cannot contain either proper boundary-reaching disk or intersect it after the sphere was chosen disjoint from the disks. Transfer both actual disk products to each cap, obtaining
\[
X_i^0=H_i(d_1,d_2),
\]
a genus-three handlebody with two actual 2-handles attached. Absorb every solid-torus \(E_j\) into \(X_i^0\) by its given filling. Relabel the remaining banks \(E_1,\ldots,E_r\), where \(r\ge1\), and call the resulting cap \(X_i\). Thus
\[
Q_i=X_i\cup_{\bigsqcup T_j}\bigsqcup_{j=1}^r E_j.
\]
Every remaining \(E_j\) is boundary-injective.

Crucially, **every simultaneous solid-torus filling of \(X_i\) has Heegaard genus at most three.** Indeed, reading the transferred 2-handles backwards gives a compression body with positive boundary of genus three and negative boundary the original tori. Filling all negative boundary components turns this compression body into a genuine genus-three handlebody.

**2. Peel off compressible ports.** Suppress \(i\). Some \(T_j\) compresses in \(X\): otherwise the normal-form theorem for the tree of injective amalgamations would inject \(\mathbb Z^2\) into \(\pi_1Q\).

Take an actual compression disk with slope \(m_j\). Since its rim is nonseparating on the torus, cutting \(X\) along it and capping the resulting sphere with a genuine ball gives a connected manifold \(X'\). Restoring the disk product gives the marked decomposition
\[
X\cong (S^1\times D^2)\#X',
\]
with \(m_j\) the meridian of the displayed solid torus. Consequently,
\[
Q\cong E_j(m_j)\#\left(X'\cup\!\!\bigsqcup_{\ell\ne j}E_\ell\right).
\]
Both summands are simply connected by van Kampen. Repeat on the remaining assembly.

This produces actual slopes \(m_{ij}\) and a closed simply connected residual manifold \(M_i\) satisfying
\[
Q_i\cong M_i\#\mathop{\#}_{j=1}^{r}E_j(m_{ij}).
\]
No punctured homotopy sphere has been declared a ball.

**3. Recognize the residual summand by a genus budget.** Fill \(X_i\) itself along the recorded slopes. Each displayed solid-torus summand now receives a meridian-to-meridian filling, so
\[
X_i(m_{i1},\ldots,m_{ir})
\cong M_i\#\left(\mathop{\#}^{r}(S^1\times S^2)\right).
\]
Classical closed Heegaard-genus additivity, from Haken's reducing-sphere theorem, and Step 1 give
\[
g(M_i)+r\le3.
\]
Since \(r\ge1\), necessarily \(g(M_i)\le2\).

The pre-Poincaré genus-two simply connected recognition input already used in R808 (Birman–Hilden genus-two hyperelliptic involution yields a genuine classical branch double; Wang–Zhou 1992, Corollary 2, recognizes the actual simply connected double) therefore gives \(M_i\cong S^3\), stabilizing a lower-genus splitting if necessary.

**4. Compare the marked fillings.** Each \(E_j(m_{ij})\) is simply connected. Integral Mayer–Vietoris makes \(E_j\) a homology solid torus and \(m_{ij}\) a unit slope. Both fillings are in particular \(SU(2)\)-cyclic. The actual one-cusp SU(2)-cyclic IHS slope-uniqueness theorem, applied to the irreducible boundary-injective integer homology solid torus of each marked port, yields
\[
m_{0j}=m_{1j}
\]
as unoriented slopes on the common marked torus \(T_j\).

The identity on each oriented \(E_j\) therefore extends across its two fillings. Taking oriented connected sums proves
\[
\boxed{Q_0\cong_+Q_1.}
\qquad\square
\]

### Exact scope

The useful new mechanism is the **auxiliary meridional filling**, which charges one unit of Heegaard genus for every surviving torus port. It avoids needing a simultaneous two-curve Jaco transfer theorem.

If every cut bank is a solid torus, the budget only gives \(g(M_i)\le3\). Indeed, restoring the two disk products then makes \(W\) a genus-three handlebody. That is precisely the unrestricted genus-three Heegaard recognition case, and is deliberately excluded here.

## Dependencies and scope
- `research/atg_r808_any_actual_compressible_irreducible_genus_two_bank_with_two_simply_connected_handlebody_caps_has_the_same_oriented_source_for_both.md` (R807 main blob 981250d25dc7d1d74354ac80e3211f0cc6487968).
- `research/atg_r802_an_actual_compressible_one_bank_solid_torus_completion_or_unmarked_six_ended_double_cover_recognizes_its_simply_connected_source_by_the_marked_hyperelliptic_quotient.md`, §3, exact genus-two recognition.
- `research/poincare-r03-seat2-R807-an-actual-irreducible-boundary-incompressible-integer-homology-solid-torus-has-at-most-one-su2-cyclic-homology-sphere-filling-by-direct-perturbed-instanton-nonvanishing.md`, exact one-cusp result.
- Classical Haken reducing sphere theorem, Heegaard-genus additivity. No arbitrary simply connected three-manifold recognition; no genus-three Heegaard recognition input. The result requires the supplied physical compression disks and non-solid-torus port and makes no claim that these exist in an arbitrary source.
