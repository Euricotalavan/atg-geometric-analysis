# Nonseparating compression of a genus-three bank reduces same-source comparison to marked genus-two caps or a genus-three recognition guard

R811. Supply a compact connected oriented irreducible 3-manifold W with connected genus-three boundary, an actual essential nonseparating compression disk D, and two genuine marked genus-three handlebody caps H₀,H₁ inducing closed oriented simply connected Q₀,Q₁. Let U be the connected cut bank along D (irreducible by disk-cut inheritance), with genus-two boundary and the two actual disk scars. Use the actual genus-two standard-sphere recognition and the two-disk comparison theorem cited below.

**Result.** Under these hypotheses:

1. If \(U\) is compressible but not a handlebody, then \(Q_0\cong_+Q_1\), including the mixed solid/non-solid separating case.
2. If \(U\) is boundary-injective, **each original source admits an actual genus-two handlebody cap on the same marked \(U\)** giving an orientation-preservingly homeomorphic source. Thus the remaining comparison is precisely a genus-two boundary-injective comparison problem.
3. If \(U\) is a handlebody, the unrestricted assertion is equivalent to genus-three simply connected Heegaard recognition. This exception can itself be localized to a boundary-injective torus-bank recognition guard, but not discharged by R810's two-slope uniqueness alone.

The key additional mechanism is a **single-curve handle-addition argument followed by transverse solid-torus replacement**.

## 1. Transfer the supplied disk

Write
\[
X_i=H_i(d_i),\qquad Q_i=U\cup_{\Sigma_2}X_i,
\]
where \(d_i\) is the actual image of \(\partial D\) under the \(i\)-th cap marking, and parentheses denote 2-handle addition.

Integral Mayer–Vietoris gives
\[
H_2(U)=H_2(X_i)=0,\qquad
H_1(U)\oplus H_1(X_i)\cong H_1(\Sigma_2).
\]
Euler characteristic therefore makes both banks integral homology genus-two handlebodies. In particular,
\[
H_1(X_i)=\mathbb Z^3/\langle[d_i]\rangle\cong\mathbb Z^2.
\]
Thus \([d_i]\) is nonzero and primitive in \(H_1(H_i)\). We use this only to control an actual curve after cutting, **not** to infer geometric primitivity.

## 2. Compressible \(U\): exhaust the disk cases

Choose a genuine compression disk \(G\subset U\). Isotope its rim off the two fixed scars of \(D\), extending the isotopy through a boundary collar. It becomes a genuine compression disk of \(W\) disjoint from \(D\): essentiality survives undoing the boundary compression along \(D\).

There are exactly two cases:

- **Nonseparating rim:** \(U\mid G\) is connected with one torus boundary.
- **Separating rim:** \(U\mid G=E_1\sqcup E_2\), each with one torus boundary.

Indeed, \(H_2(U;\mathbb F_2)=0\), so the relative boundary map
\[
H_2(U,\partial U;\mathbb F_2)\longrightarrow H_1(\partial U;\mathbb F_2)
\]
is injective. A separating rim therefore forces a separating disk. In particular, the potentially troublesome connected two-torus output cannot occur.

All cut banks are irreducible by disk-cut inheritance.

If any resulting torus bank is non-solid, the supplied R810 theorem applies directly to the actual pair \(D,G\). Consequently
\[
\boxed{Q_0\cong_+Q_1.}
\]
This includes two non-solid banks, one solid and one non-solid, and a single non-solid bank.

If all resulting banks are solid tori, restoring \(G\) makes \(U\) a genus-two handlebody; restoring \(D\) makes \(W\) a genus-three handlebody. Section 5 treats precisely this exception.

## 3. Boundary-injective \(U\): actual cap replacement

We prove the stronger individual assertion
\[
\boxed{Q_i\cong_+U\cup K_i,\qquad K_i\text{ an actual }HB_2.}
\]

Suppress \(i\). Since \(U\) is boundary-injective, \(X\) must admit a compression disk: otherwise injective amalgamation would inject \(\pi_1(\Sigma_2)\) into the trivial group.

### 3.1. Obtain a physical handlebody disk

Apply the classical Jaco handle-addition theorem in its handlebody form: if \(\partial H-\operatorname{int}N(d)\) is incompressible in \(H\), then the compressed boundary is incompressible in \(H(d)\).

Its contrapositive supplies a genuine meridian disk of \(H\) disjoint from \(d\).

We may choose such a disk \(A\) nonseparating. If the first disk separates, take a nonseparating meridian in the positive-genus handlebody on the side not containing \(d\), avoiding the disk scar.

Now
\[
L=H\mid A\cong HB_2.
\]
The surviving \(d\subset\partial L\) is nonseparating: otherwise its homology class in \(L\), hence in \(H\), would vanish. Cutting the transferred cap X on the actual A gives the connected Y; thus the disk remains nonseparating in X. The original D and A scars remain literal throughout.

Consequently
\[
Y=L(d)
\]
has one torus boundary, and \(X\) is obtained from \(Y\) by restoring the actual 1-handle dual to \(A\).

Importantly, **every solid-torus filling of \(Y\) has Heegaard genus at most two**, by reading the 2-handle backwards as a compression body and filling its negative torus.

### 3.2. Transfer the new disk and repair the cap

Let \(a\) be the marked rim of \(A\) on \(\partial U\). Transfer its product to \(U\), obtaining
\[
B=U(a),\qquad Q=B\cup_TY.
\]

We retain the marked torus \(T\) and the two attachment spots for restoring the 1-handle.

**Case A: \(Y\) compresses.**

An actual compression disk gives
\[
Y=V\#N,
\]
where \(V\) is a solid torus with recorded meridian \(m\), and \(N\) is closed. Hence
\[
Q=B(m)\#N,
\]
so \(N\) is simply connected.

Choose a slope \(\lambda\) on the marked \(T\) with \(\Delta(\lambda,m)=1\). Then
\[
Y(\lambda)\cong N.
\]
The genus-two filling bound and the quoted genus-two recognition input give \(N\cong S^3\).

Thus \(Y\) is genuinely a solid torus, and restoring the 1-handle makes \(X\) a genus-two handlebody.

**Case B: \(Y\) is boundary-injective.**

Injective amalgamation now forces \(B\) to compress. Its actual compression disk gives
\[
B=V\#M
\]
with recorded meridian \(m\) on \(T\). Therefore
\[
Q=M\#Y(m).
\]
Both summands are simply connected. The genus-two filling bound recognizes
\[
Y(m)\cong S^3.
\]

Choose any actual slope \(\lambda\) satisfying \(\Delta(\lambda,m)=1\), and replace \(Y\) by a solid torus \(V_\lambda\) marked with meridian \(\lambda\). Then
\[
B\cup_TV_\lambda
\cong M\#(V\cup_TV_\lambda)
\cong M\cong_+Q.
\]

Restore the original 1-handle on the two recorded spots of \(V_\lambda\), retaining the original annular identification. This produces a genuine marked genus-two handlebody \(K\) on \(U\).

This is a replacement, not a claim that the original \(X\) was a handlebody. Indeed, in Case B, \(\pi_1X\) contains \(\mathbb Z^2\).

Applying the construction independently to both original caps proves the asserted reduction.

## 4. The exact remaining genus-two comparison guard

It now suffices to establish:

> **G2 comparison guard.** An irreducible boundary-injective integral homology genus-two handlebody \(U\), with two actual marked genus-two handlebody caps producing simply connected closed sources, has orientation-preservingly homeomorphic sources.

This reduction is exact in the reverse direction too. Given any such genus-two comparison instance, drill a boundary-parallel arc from each cap with endpoints on the same two marked disks of \(\partial U\). Transfer its neighborhood to \(U\). Both constructions give the same abstract irreducible \(W=U+\text{one 1-handle}\), with actual genus-three caps and common nonseparating co-core \(D\).

Thus the one-disk hypothesis imposes no additional restriction capable of bypassing this guard.

One useful further exclusion (using irreducible prime decomposition and the actual one-cusp uniqueness input): if the resulting genus-two caps share a nonseparating meridian on \(\partial U\), transfer that disk to \(U\). The comparison becomes two fillings of the same torus bank. Split off its common closed prime summands. The remaining irreducible torus bank is either solid, giving simply connected genus-one fillings, or boundary-injective, where R810's one-cusp uniqueness applies. The common closed summands need not be recognized.

Hence a genuinely unresolved comparison may be restricted to caps **without a common nonseparating meridian**.

## 5. The all-solid exception and its smallest torus guard

Here \(W=HB_3\). Any genus-three Heegaard presentation of a simply connected source occurs in this case, and the same \(W\) also admits a standard \(S^3\) cap.

More precisely, transfer \(D,G\) as in R810, absorb all but one of the actual solid-torus banks, and call the remaining cap \(Z_i\). Then
\[
Q_i=Z_i(m_i),
\]
where \(Z_i\) has relative Heegaard genus at most three and every filling has genus at most three.

Each \(Z_i\) is a homology solid torus. It is also irreducible: a sphere separates and gives \(Z_i=Z'\#N\), with \(N\) simply connected. Filling along the homological longitude leaves positive first Betti number, so closed genus additivity gives
\[
g(N)+1\le3.
\]
Genus-two recognition makes \(N=S^3\).

Thus compressible \(Z_i\) are solid tori, and relative genus at most two also settles the source immediately. What remains is exactly:

> **T3 recognition guard.** An irreducible boundary-injective integer homology solid torus of relative Heegaard genus three, with an actual simply connected filling, has that filling homeomorphic to \(S^3\).

This guard is equivalent to genus-three simply connected Heegaard recognition by the reduction above and the converse filling genus bound.

The obstruction is precise: the two original caps generally produce **different** marked banks \(Z_0,Z_1\). One-cusp slope uniqueness compares slopes on one bank; it neither identifies these banks nor recognizes a lone simply connected filling.

**Conclusion.** The compressible non-handlebody branch is settled by R810. The boundary-injective branch admits the actual genus-two transfer proved above. The all-solid branch requires a single-source recognition guard, not merely another application of marked slope comparison. No unrestricted recognition theorem is used.

## Exact public inputs
- `research/atg_r810_any_actual_genus_three_bank_cut_by_two_compression_disks_into_torus_banks_with_at_least_one_non_solid_torus_has_the_same_oriented_simply_connected_source_for_both_caps.md` (R808 blob 287c2b28584fad130ee0b5ea521ecd78ab465c93).
- `research/atg_r808_any_actual_compressible_irreducible_genus_two_bank_with_two_simply_connected_handlebody_caps_has_the_same_oriented_source_for_both.md` (R807 blob 981250d25dc7d1d74354ac80e3211f0cc6487968).
- `research/poincare-r03-seat2-R807-an-actual-irreducible-boundary-incompressible-integer-homology-solid-torus-has-at-most-one-su2-cyclic-homology-sphere-filling-by-direct-perturbed-instanton-nonvanishing.md`.
- `research/atg_r802_an_actual_compressible_one_bank_solid_torus_completion_or_unmarked_six_ended_double_cover_recognizes_its_simply_connected_source_by_the_marked_hyperelliptic_quotient.md` §3. The actual genus-two handlebody recognition uses the classical double over known S³, not general genus-three recognition.

This result is conditional on a genuine supplied compression of W and not a proof that arbitrary genus-three sources admit such comparison or a proof of the Poincaré conjecture.
