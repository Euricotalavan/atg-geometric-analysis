# An actual genus-three bank with a specified separating compression into a nonsolid torus bank and genus-two bank has a genuine genus-two source comparison

R811. Supply a compact connected oriented irreducible 3-manifold W with connected genus-three boundary, and a specified essential separating compression disk D whose actual cut components are the connected one-torus boundary bank E, not a solid torus, and the connected genus-two boundary bank U. Both actual cut components are irreducible by inheritance from W: a sphere bounds a ball in W disjoint from the proper boundary-reaching D. Supply actual genus-three handlebody caps H₀,H₁ with fixed marked maps to the original W, giving simply connected closed oriented Q₀,Q₁.

**Theorem.** Under the stated hypotheses, for each actual cap \(H_i\) there exist a marked slope \(s_i\) on \(E\) and a genuine genus-two handlebody cap \(K_i\) on the original marked \(U\) such that
\[
 Q_i\cong_+ E(s_i)\ \#\ (U\cup K_i).
\]
Both factors are simply connected. Moreover \(s_0=s_1\), using the supplied R807 uniqueness theorem. Consequently:

* **If \(U\) is boundary-compressible, \(Q_0\cong_+Q_1\)** by R808.
* Otherwise source comparison reduces exactly to the corresponding genus-two boundary-injective problem.

The decomposition can preserve the marked \(E\). It need not arise from a sphere separating the two ports inside the transferred cap.

## 1. Actual transfer and auxiliary genus budget

Suppress the cap index. Transfer the product neighborhood of the specified separating disk \(D\) to \(H\), writing \(d=\partial D\). Thus
\[
 Q=E\cup_T P\cup_F U,\qquad P=H[d],
\]
where \(T,F\) have genera one and two. Since \(E\) is irreducible and not solid torus, its boundary injects. Hence \(T\) compresses in \(P\cup_F U\), by amalgamated-product normal form and the Loop Theorem. This does **not** yet give compression in \(P\).

We use the following budget repeatedly.

**Port lemma.** Let \(B\) be obtained from a genus-\(g\) handlebody by attaching 2-handles, capping sphere boundaries and possibly filling some torus boundaries. Suppose its remaining boundary consists of \(k\ge1\) tori, attached to actual single-torus boundary-injective banks \(A_j\), giving a simply connected closed manifold \(M\). Then
\[
 M\cong_+\Big(\mathop{\#}_{j=1}^k A_j(r_j)\Big)\# L,
 \qquad g_{\rm Heeg}(L)\le g-k,
\]
with all factors simply connected.

Indeed some port compresses in \(B\), since otherwise iterated amalgamation injects a torus group. A collar of that torus together with a compression-disk neighborhood is a punctured solid torus. Its frontier sphere splits off the solid-torus summand, carrying that literal port. The remaining assembly is simply connected by van Kampen. Repeat, obtaining
\[
 B\cong V_1\#\cdots\# V_k\# L
\]
with genuine solid tori \(V_j\) of meridians \(r_j\).

Now fill **meridian to meridian**, not with the original exterior banks. The auxiliary closed manifold is
\[
 \#^k(S^2\times S^1)\#L.
\]
Its Heegaard genus is at most \(g\): on the other side of the original handlebody are the filling solid tori and balls joined by the dual 1-handles. Closed Heegaard-genus additivity gives the asserted budget.

The classical inputs here are Stallings, *On the loop theorem*, Ann. Math. **72** (1960), 12–19; Haken’s reducing-sphere theorem, *Some results on surfaces in 3-manifolds*, Studies in Modern Topology (1968), 39–98, together with Milnor, *A unique decomposition theorem for 3-manifolds*, Amer. J. Math. **84** (1962), 1–7. Cutting the Heegaard splitting along Haken spheres and using prime uniqueness gives the closed additivity used above.

Whenever the residual simply connected \(L\) has genus at most two, it is a known sphere by the handlebody case of supplied R808: stabilize to genus two if needed and compare with the standard sphere cap.

## 2. If either port compresses in \(P\)

Jaco’s handle-addition theorem (*Adding a 2-handle to a 3-manifold: an application to Property R*, Proc. AMS **92** (1984), 288–292) gives a genuine meridian disk \(C\subset H\) disjoint from \(d\).

If \(d\) bounds a disk in \(H\), the disk and added handle core give the actual sphere
\[
 P\cong HB_2\# ST
\]
separating the ports. This proves the desired reduction immediately.

Otherwise \(C\) cannot lie on the punctured-torus patch: compressing that patch would produce a disk bounded by \(d\). Its rim therefore lies on the genus-two patch, and we may choose it nonseparating there. Indeed a separating nonparallel meridian on that patch cuts off a solid torus away from \(d\); take a meridian of that solid torus avoiding its scar.

Transfer this actual disk product to \(U\), obtaining
\[
 Q=E\cup_T Y\cup_{T'}X,\qquad
 Y=HB_2[d],\quad X=U[\alpha],\quad \alpha=\partial C.
\]
Here \(d\) remains separating essential on the compressed genus-two handlebody boundary.

Both ports of \(Y\) inject. Otherwise Jaco again supplies a meridian disjoint from \(d\); on either punctured-torus patch this makes \(d\) disk-bounding, contrary to hypothesis.

Thus \(X\) must compress, by the same amalgamation argument. Write
\[
 X=V\#N
\]
with \(V\) a genuine solid torus of meridian \(r\). Choose a slope \(p\) meeting \(r\) once. Then
\[
 N\cong_+ X(p)=U\cup K,
\]
where \(K\) is a genuine genus-two handlebody: the filling solid torus together with the transferred 2-handle, viewed from the opposite side as a 1-handle.

Meanwhile
\[
 Q\cong_+ N\#(E\cup Y(r)).
\]
Apply the port lemma to \(Y(r)\) with \(g=2,k=1\). Its residual closed summand has genus at most one and is simply connected, hence a sphere. This proves the reduction.

Notice also that in this nonmeridional case \(T\) injects in \(P\), since \(P\) is restored from \(Y\) by a 1-handle.

## 3. If neither port compresses in \(P\)

Now \(U\) must compress: otherwise the original three-bank amalgamation contradicts simple connectivity.

Take a real compression disk \(\Delta\) of \(U\), avoiding the original scar. Integral Mayer–Vietoris for \(Q=W\cup H\) gives \(H_2(W)=0\), hence \(H_2(U)=0\) by the disk-sum decomposition. Thus a separating rim actually separates \(U\). Cutting gives either one or two irreducible single-torus banks \(A_j\).

Transfer the actual \(\Delta\)-product as well. The central bank is now
\[
 B_0=HB_3[d,\partial\Delta].
\]
Absorb every solid-torus \(A_j\) by its literal filling, leaving \(B\). The remaining banks are \(E\) and the nonsolid \(A_j\), all boundary-injective.

Apply the port lemma with \(g=3\). Since \(E\) remains, \(k\ge1\), so the residual simply connected summand has genus at most two and is a sphere. We obtain
\[
 Q\cong_+ E(s)\#\mathop{\#}_{j}A_j(r_j),
\]
where for an absorbed solid-torus piece we may insert a sphere factor by choosing \(r_j\) dual to its meridian.

The latter sum is a genuine capped \(U\):

* For separating \(\Delta\), take the boundary sum of the two filling solid tori, matching the original disk scars.
* For nonseparating \(\Delta\), restore the original 1-handle inside the filling solid torus as a neighborhood of a boundary-parallel arc joining the two scars. Its complement is a genus-two handlebody.

Thus the required marked genus-two cap exists even without any compression in \(P\).

## 4. Comparison and exact remaining obstacle

Each \(E(s_i)\) is simply connected. Mayer–Vietoris makes \(E\) an integral homology solid torus, with both slopes meeting its primitive kernel longitude once. Supplied R807 therefore gives \(s_0=s_1\).

If \(U\) compresses, supplied R808 identifies the two residual capped sources orientation-preservingly, completing the comparison.

If \(U\) is boundary-injective, the reduction is **exact**, not merely sufficient. Given any two simply connected handlebody completions of \(U\), boundary-sum their caps with the fixed solid-torus filling of \(E\). These are actual genus-three caps on the same \(W\). Oriented prime cancellation recovers comparison of the original genus-two completions from comparison of their sums. No proof of that remaining boundary-injective assertion is claimed.

## 5. Why literal port splitting cannot be demanded

There is even a model with both transferred ports injective. Let \(S_1,S_2\) be punctured tori. Glue \(S_2\times I\) by its vertical annulus to an annular neighborhood of a nonseparating curve \(a\) on the top of \(S_1\times I\). This is \(HB_3\): cutting \(S_1\) along an essential arc disjoint from \(a\) leaves an annulus, making the cut first piece merely an annular collar.

Attach along \(d=\partial S_1\times\{1/2\}\). Then
\[
 P=(T^2\times I)\cup_a(S_2\times I).
\]
The lower torus injects by amalgamation. The upper genus-two boundary injects as well: its two punctured-torus groups are the second vertex group and its conjugate by a torus generator transverse to \(a\); amalgam normal form gives their double over the boundary cyclic subgroup.

Filling the lower torus along that transverse generator gives \(S_2\times I\), with filling core parallel to \(\partial S_2\). Realize this as the thickening of a punctured standard Heegaard torus in \(S^3\). Its complement \(U\) is \(HB_2\), and the indicated core is unknotted. Consequently \(U\cup P\) is a solid torus; attach a trefoil exterior meridionally to obtain \(S^3\).

Neither port compressed in \(P\). Nor can a sphere there separate the ports: its \(E\)-side capped factor would be simply connected, contradicting torus injection by amalgamation. This illustrates precisely why the additional actual handle transfers are necessary.

## Exact public dependencies
- `research/atg_r810_any_actual_genus_three_bank_cut_by_two_compression_disks_into_torus_banks_with_at_least_one_non_solid_torus_has_the_same_oriented_simply_connected_source_for_both_caps.md` (R808 blob 287c2b28584fad130ee0b5ea521ecd78ab465c93): actual meridional auxiliary filling genus budget.
- `research/atg_r808_any_actual_compressible_irreducible_genus_two_bank_with_two_simply_connected_handlebody_caps_has_the_same_oriented_source_for_both.md` (R807 blob 981250d25dc7d1d74354ac80e3211f0cc6487968).
- `research/poincare-r03-seat2-R807-an-actual-irreducible-boundary-incompressible-integer-homology-solid-torus-has-at-most-one-su2-cyclic-homology-sphere-filling-by-direct-perturbed-instanton-nonvanishing.md` (R807 actual one-cusp result).
- `research/atg_r802_an_actual_compressible_one_bank_solid_torus_completion_or_unmarked_six_ended_double_cover_recognizes_its_simply_connected_source_by_the_marked_hyperelliptic_quotient.md` §3: pre-Poincaré genus-two hyperelliptic ordinary double recognition. No general genus-three recognition is used.

This independently reviewed analytic comparison concerns the actual supplied separating compression. The example in §5 demonstrates why the transferred cap's port compression cannot be assumed. It does not force a compression of W or settle the boundary-injective genus-two residual.
