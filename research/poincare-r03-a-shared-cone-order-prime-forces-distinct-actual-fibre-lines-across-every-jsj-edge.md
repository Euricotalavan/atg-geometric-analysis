# A shared cone-order prime forces distinct actual fibre lines across every JSJ edge

Supply the [actual canonical JSJ comparison](poincare-r03-a-nonseparating-torus-in-an-actual-integral-rank-one-jsj-manifold-forces-one-canonical-cycle.md) of an oriented closed irreducible non-Seifert manifold \(Z\) with \(H_1(Z;\mathbb Z)=\mathbb Z\) and a genuine nonseparating injected torus. Keep all actual canonical pieces \(M_v\), tori \(T_e\), and two incidences at each edge, including both distinct boundary occurrences for a loop. If an actual edge has Seifert pieces at its two ends, let \(f_0,f_1\) be their true regular fibre slopes on its common marked torus. For every cone order \(a\) in the piece at end 0 and every cone order \(b\) at end 1,
\[
                 \gcd\bigl(a,b,\Delta(f_0,f_1)\bigr)=1 .
\]
This includes actual separating bridges and actual nonseparating cycle edges, including a loop with its two separate incidences. There is no finite-rank, finite-original or nonzero-Alexander-end hypothesis. The independent [actual separating-edge representation theorem](poincare-r03-an-actual-separating-seifert-edge-with-a-shared-order-and-fibre-mismatch-forces-a-triangle-quotient-in-its-cycle-block.md) can impose stronger, different constraints under its own hypotheses; no triangle representation or restoration of \(Y\) is asserted here.

## 1. The complete actual edge difference is an isomorphism

Use the real torus collars, with each vertex piece slightly thickened across its incident boundary occurrences. For \(R=\mathbb Z\) or \(R=\mathbb F_p\), the actual graph-of-spaces Mayer–Vietoris sequence has the terms
\[
 \bigoplus_v H_2(M_v;R)\longrightarrow H_2(Z;R)\longrightarrow
 \bigoplus_e H_1(T_e;R)\xrightarrow{\mathsf D_R}
 \bigoplus_v H_1(M_v;R)\longrightarrow H_1(Z;R)
 \longrightarrow H_1(\Gamma;R)\longrightarrow0 .
\]
Here the map \(\mathsf D_R\) on edge \(e\) is the difference of its two marked inclusions, with the true gluing used to read both on \(T_e\). For a loop these are two separate occurrence maps to the very same vertex summand; they must not be replaced by a zero column. The last group shown identifies the kernel of the \(H_0\) edge-to-vertex incidence map, with exactly this same two-occurrence convention.

The actual canonical-cycle theorem gives \(b_1(\Gamma)=1\), and an actual oriented cycle torus has an oriented curve intersecting it once (pass through its collar and return in its connected complement). Its fundamental class therefore generates \(H_2(Z;\mathbb Z)\), by integral Poincaré duality and \(H_1(Z;\mathbb Z)=\mathbb Z\); over \(\mathbb F_p\) the same intersection shows that it generates the one-dimensional \(H_2(Z;\mathbb F_p)\). A parallel copy obtained by pushing that very torus into either of its actual incident vertex collars represents the same class up to orientation. This proves surjectivity of the first arrow above, even for a loop. Also the actual graph map is an isomorphism on \(H_1(-;R)\): it is onto in integral homology by a path passing through the consecutive connected real vertices and collars on the cycle, and identifies two copies of \(\mathbb Z\). The same conclusion over a field follows by reduction (or the same actual graph loop). Exactness at both ends proves that \(\mathsf D_R\) is an isomorphism. In particular this is the full actual map, with every attached tree kept, not a rational identification of just the two cycle-boundary maps.

## 2. Actual fibre slopes and the local congruence

Fix a prime \(p\) dividing \(a\) and \(b\). On each indicated side, the genuine oriented regular fibre is homologous, up to sign, to the fibre on the small fibred solid torus surrounding the specified exceptional core. A path in the true base avoiding all the other exceptional points gives this annular transport. In the actual local fibred solid torus that fibre represents the exceptional order times the core, as in the [true Seifert cycle index argument](poincare-r03-actual-seifert-cycle-cone-orders-divide-the-nonzero-alexander-ends-and-force-marked-rank-parity.md#proof). Consequently the corresponding boundary fibre has zero image in that vertex's \(H_1(-;\mathbb F_p)\). Each of \(f_0,f_1\), as an embedded primitive slope of its actual boundary occurrence, is nonzero upon reduction in \(H_1(T_e;\mathbb F_p)\).

If \(p\) divided their actual slope distance, the marked determinant of their primitive integral vectors would be zero modulo \(p\). Their two nonzero lines would coincide. A nonzero vector on the common line, supported only in edge \(e\), would then map to zero at each actual incidence and thus lie in the kernel of \(\mathsf D_{\mathbb F_p}\), impossible by §1. Therefore \(p\nmid \Delta(f_0,f_1)\) for every prime common to \(a,b\). This proves the gcd claim, including all signs and the zero-distance case. For example, two actual order-two cable pieces joined across any such edge have odd fibre distance with no shared-index hypothesis.