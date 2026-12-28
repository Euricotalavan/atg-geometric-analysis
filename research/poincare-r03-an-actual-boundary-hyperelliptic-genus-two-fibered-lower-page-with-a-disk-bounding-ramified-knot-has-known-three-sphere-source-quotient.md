# An actual boundary-hyperelliptic genus-two fibered lower page with a disk-bounding ramified knot has known three-sphere source quotient

**Scope.** This is a recognition theorem for the genuine *quotient* of a supplied marked page-symmetry presentation, not for the original source. No assertion of general existence of a marked hyperelliptic page, no assertion that the actual branch knot of the quotient is trivial, and no use of Poincaré or geometrization.

## 1. Actual hypotheses and previously established construction

Let \(p:Q\to S^3\) be an actual connected simple threefold branched covering over one actual oriented knot \(K\), with two actual elevations \(R,J\) (ramified and singleton), with \(Q\) an integral homology sphere. Suppose that the lower knot has a genuine genus-two one-boundary fiber page \(F\), and that its actual boundary-fixed monodromy is isotopic relative to the entire boundary to a representative commuting pointwise with the supplied hyperelliptic involution of \(F\) (disk quotient with five actual branch marks and free half-turn on \(\partial F\)). This is the **relative page-symmetry hypothesis**, stronger than the automatic closed-genus-two mapping-class symmetry. Assume that the actual \(R\) bounds a smooth embedded disk in \(Q\).

Use the genuine quotient constructed in
* `poincare-r03-an-actual-boundary-hyperelliptic-fibered-lower-page-gives-a-marked-double-source-quotient-over-a-threefold-cover-of-two-unknots-and-retains-the-ramified-unknot.md`, exact source @00:27:19.427336Z;
* `poincare-r03-the-actual-marked-hyperelliptic-source-quotient-has-a-genus-one-lower-fibered-binding-after-ramified-half-slope-filling-and-an-exact-minus-one-alexander-unit.md`, exact source @00:33:52.759437Z.

The actual quotient \(\bar Q\) of the upper involution is an integral homology sphere; the actual original map \(Q\to\bar Q\) is a simple double branched cover over one actual singleton elevation \(L_J\) of the lower hyperelliptic fixed braid. The two actual capped original-axis elevations in \(\bar Q\) are \(\bar R,\bar J\); \(\bar R\) bounds a smooth embedded disk. In actual oriented meridian/longitude coordinates, the fiber slope at \(\bar R\) is \(2\lambda_{\bar R}-m\mu_{\bar R}\), where
\[
m=\operatorname{lk}_{\bar Q}(\bar R,\bar J)
=\tfrac12\operatorname{lk}_Q(R,J).
\]
The actual marked Alexander comparison forces \(m\) odd and \(|m|\in\{3,5\}\): its invariant quotient factor \(q(t)=t^2-st+1\) has \(|q(1)|=|m|\) and \(|q(-1)|=1\), so \(s=-1\) or \(-3\). (Changing the chosen orientation/sign convention for linking can change the sign of \(m\), not the conclusion.) The actual slope \((-m,2)\) is primitive. Filling \(\bar R\) along it gives the actual closed manifold \(Y=\bar Q_{-m/2}(\bar R)\) containing the actual remaining binding \(J^*\) of a genus-one one-boundary page. Its exterior is the mapping torus of that page, with genuine meridional time coordinate: this is an actual open book of \(Y\), not merely a homological fiber slope.

## 2. Recognition by a known ball and Heegaard genus

Since \(\bar R\) bounds an actual embedded disk, choose a small regular neighborhood of that disk, a known ball containing \(\bar R\) as a standard unknot. The \(-m/2\) surgery is confined to this ball. The punctured result of making the same surgery on an unknot in a known \(S^3\) is the punctured lens space \(L(-m,2)\), in the convention where surgery \((p,q)\) on the known unknot gives \(L(p,q)\). Glue this punctured lens space back into the unchanged complement of the actual ball. In particular, there is an actual oriented identification
\[
Y\cong \bar Q\# L(-m,2).
\]
The lens space is nontrivial, with \(|H_1|=|m|\in\{3,5\}\), and has Heegaard genus exactly one (two solid tori give at most one, and its nontrivial first homology excludes genus zero).

The actual genus-one one-boundary open book gives a Heegaard splitting of \(Y\) of genus two: divide the base circle into two closed semicircles, take the two unions of pages joined across the binding solid torus, and round the seams. Each resulting side is a handlebody obtained by thickening a once-punctured torus, and their common boundary is its double of genus two. Thus \(\operatorname{Hg}(Y)\le2\).

Use classical Heegaard genus additivity under connected sum, predating the Poincaré proof:
\[
\operatorname{Hg}(M\#N)=\operatorname{Hg}(M)+\operatorname{Hg}(N).
\]
For an explicit pre-Poincaré reference, see E. Sedgwick, *Genus two 3-manifolds are built from handle number one pieces*, Algebraic & Geometric Topology 1 (2001), 763–790, opening paragraph p. 763, [publisher PDF](https://msp.org/agt/2001/1-2/agt-v1-n2-p07-p.pdf#page=1), stating the exact connected-sum additivity as Haken's classical theorem; the original source is W. Haken, *Some results on surfaces in 3-manifolds*, Studies in Modern Topology, MAA Studies in Mathematics 5 (1968), 39–98. We use only this elementary connected-sum genus theorem, not any conclusion of a later geometrization/recognition theorem.

The actual connected sum above gives
\[
\operatorname{Hg}(\bar Q)+1
=\operatorname{Hg}(Y)\le2.
\]
Consequently \(\operatorname{Hg}(\bar Q)\le1\). A genus-zero splitting identifies \(\bar Q\) with a known \(S^3\) (two balls). If a genus-one splitting is supplied, both banks are genuine solid tori. In the actual meridian/longitude bases, the absolute algebraic intersection of the two meridian slopes on their common torus is \(|H_1(\bar Q)|=1\), where the order of the trivial group is one. A meridian-preserving reparametrization of either actual torus, which extends over its solid torus, carries the other meridian to its longitude: write the latter slope as \(a\mu\pm\lambda\) and remove \(a\) by a meridian twist, correcting signs if necessary. The resulting standard two-solid-torus gluing is the usual genus-one Heegaard presentation of a known \(S^3\). Thus \(\bar Q\cong S^3\), without assuming that the original \(Q\) is simply connected.

There is also a direct Haken-lemma route in this particular small-genus situation. If neither side of the displayed connected sum were a known \(S^3\), its actual separating sum sphere would be essential: an actual ball on either side, capped with the known deleted ball, would give a known sphere. Haken's lemma for the actual genus-at-most-two splitting of \(Y\) gives an essential sphere meeting its Heegaard surface in one essential circle. Since \(H_1(Y;\mathbb Z)\) is finite, every sphere separates (a nonseparating oriented sphere would have a closed transverse loop of algebraic intersection one). The single essential circle therefore separates the Heegaard surface into two positive-genus one-boundary surfaces: opposite sides of the circle are on opposite sides of the sphere, and neither side is a disk. Total genus at most two forces both genera one. Cut both handlebodies at the respective separating disks and cap the two actual sides of the sphere by known balls. This produces two actual genus-one closed splittings. The order of the first homology of their connected sum is the prime \(|m|=3\) or \(5\), so one of the two closed genus-one manifolds is an integral homology sphere. By the explicit torus gluing just proved it is a known \(S^3\). Its deleted ball has ball complement by Schoenflies in this *known* \(S^3\); that side of the essential sphere was a ball, contradiction. This alternative proves the same conclusion in the precise prime-order setting.

## 3. Exact consequence and limit

The original genuine double branched quotient can now be written
\[
Q\xrightarrow[\text{actual singleton branch }L_J]{\,2\,}\bar Q\cong S^3 .
\]
Thus the original \(Q\) in this marked genus-two row is a double branched cover of a genuine knot in a known sphere. In addition, the actual \(\bar Q_m\) above is the known lens space \(L(-m,2)\) and its actual \(J^*\) is a genus-one fibered knot there. The original two elevations of the actual lower braid axis and their knots are still the ones occurring in the constructed quotient; nothing was replaced in the original threefold covering.

Neither of these facts identifies \(Q\) with \(S^3\). For example, knowing only that a knot has an integral-homology-sphere double branched cover does not establish that it is trivial. To advance original-source recognition one would need a further genuine restriction on this *particular* singleton elevation \(L_J\), or an independent reduction of the original map. The hypothesis of a boundary-commuting page symmetry is explicit and is not inferred from closed genus two. The disk-bounding hypothesis is likewise essential to our use of the local unknot surgery. No statement about an arbitrary hypothetical source is asserted.
