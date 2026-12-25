# An actual genus-two hyperbolic instanton L-space knot over SU(2)-cyclic has only one boundary prong

## 1. Actual statement and marked twisted-zero bound (R561)

Let \(J\) be an actual genus-two knot with hyperbolic exterior in an oriented integral homology sphere \(Y\). Give \(Y\) its actual meridional filling mark and suppose \(Y\) is \(SU(2)\)-cyclic and \(\dim_{\mathbb C}I^\#(Y)=1\). Suppose some true nonzero rational preferred surgery on \(J\) is instanton rank-minimal, meaning that its framed instanton dimension equals the order of its first homology.

Then \(J\) is genuinely fibred, and its freely isotopic pseudo-Anosov return has **one boundary prong**. If the actual meridional cap \(Y\) also has finite fundamental group, the true boundary twist is zero, the true stable-degeneracy slope is the meridian, and **every genuine finite nonmeridional slope is integral**. In particular no genuine genus-two hyperbolic half-integer finite rank-minimal companion occurs over an actual simply connected framed-rank-one integral homology sphere. No Heegaard Floer rank or supplied spherical geometry of the nonmeridional recipient is assumed.

By the [actual arbitrary-ambient rational rank-minimal theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md), true hyperbolicity, hence irreducibility, gives genuine fibredness and degree equal to genus. Orient the pair so that the supplied rank-minimal slope is positive, by taking its genuine mirror if necessary. In that orientation the actual signed rank law gives
\[
                 \dim I^\#(Y_{+1}(J))=3+|1-3|=5.
\]
Let \(Y_0=Y_0(J)\) be the actual preferred-zero filling and \(\mu\) the actual original meridian in it. Use the framed exact triangle of [Baldwin–Sivek, *Framed instanton homology and concordance*, Theorem 2.4, physical p.11](https://arxiv.org/pdf/2004.08699#page=11), for an arbitrary actual closed \(Y\), with the true preferred framing and empty auxiliary multicurve. Its three terms are \(I^\#(Y)\), \(I^\#(Y_0,\mu)\), and \(I^\#(Y_{+1}(J))\), with the meridian decoration retained precisely on zero. Exactness gives
\[
                      \dim I^\#(Y_0,\mu)\le 1+5=6.
\tag{1}
\]
There is no assertion that an undecorated zero group equals the decorated one.

## 2. A capped pseudo-Anosov would recognize the actual old sphere and contradict hyperbolicity

Suppose the true boundary has at least two prongs. Only in this case use the following closed-surface pseudo-Anosov argument. Collapse the boundary circle of the actual once-bordered page \(F\) to its marked point \(P\). The free isotopy from the true boundary-fixed return to its pseudo-Anosov representative collapses to an isotopy fixing \(P\); since there are at least two prongs, the representative extends to a genuine closed genus-two pseudo-Anosov \(\widehat\psi\) fixing \(P\) (regular if there are two prongs). By filling the actual preferred longitude, each actual time page acquires a disk and the zero filling is the bundle with this capped page return. The suspension of \(P\) is the true zero-filling core, isotopic, up to orientation, to the image of the original meridian. In particular it crosses the actual capped page \(\widehat F\) once. The usual meridian–longitude homology calculation gives \(H_*(Y_0;\mathbb Z)\cong H_*(S^1\times S^2;\mathbb Z)\); this is a homology identity, not an identification of the manifolds.

Take a Hermitian line bundle \(w\) with \(c_1(w)=\mathrm{PD}[\mu]\). Its odd pairing with the actual genus-two page makes it admissible. [Scaduto, *Instantons and odd Khovanov homology*, §9.8, first paragraph, physical p.62](https://arxiv.org/pdf/1401.2093#page=62), for a genuine nontrivial admissible bundle nontrivial on a surface of genus at most two, identifies \(I^\#(Y_0,\mu)\otimes H_*(S^4)\) with the full \(I_*(Y_0)_w\otimes H_*(S^3)\) over characteristic zero. Both sphere factors have dimension two, so the two instanton dimensions agree.

Now apply [Smith, *Floer cohomology and pencils of quadrics*, §1.5 and Corollary 1.8, physical p.4](https://arxiv.org/pdf/1006.1099#page=4), to the true closed genus-two bundle with the just-identified distinguished section and actual homology of \(S^1\times S^2\). In its \(SO(3)\) Floer theory the gauge quotient identifies the two copies related by the degree-four involution, so its dimension is half that of the full determinant-one instanton group. This is spelled out for exactly the marked homology-bundle setting in [Baldwin–Li–Sivek–Ye, *Small Dehn surgery and SU(2)*, proof of Proposition 2.4, formula (2.1), physical p.6](https://msp.org/gt/2024/28-4/gt-v28-n4-p07-s.pdf#page=6); that dynamical part uses the genus, section and homology of the zero bundle, not the ambient topology of the original knot. Smith gives the two additional one-dimensional summands on either side of the symplectic Floer group. Consequently (1) implies
\[
               \dim_{\mathbb C} HF_{\rm symp}^*(\widehat\psi)
                  =\tfrac12\dim_{\mathbb C} I_*(Y_0)_w-2\le1.
\tag{2}
\]
[Cotton-Clay, Theorem 3.6 and preceding smoothing construction, physical pp.23–24](https://msp.org/gt/2009/13-5/gt-v13-n5-p04-p.pdf#page=23), gives at least one generator per fixed point of the closed pseudo-Anosov and no differentials. The latter is valid over \(\mathbb C\) here by the Nielsen-class and index separation in the proof (as noted explicitly at (2.3) in the cited Baldwin–Li–Sivek–Ye proof). Thus \(\widehat\psi\) has at most one fixed point and \(P\) is its unique one.

The actual genus-two hyperelliptic covering involution from [Baldwin–Hu–Sivek, Lemma 3.7, physical pp.10–11](https://spiral.imperial.ac.uk/server/api/core/bitstreams/1527719d-799a-4bf2-b56c-3b1d35ce3677/content#page=10) commutes with this closed return and therefore fixes \(P\). Apply the [actual marked branch-point opening, §2](poincare-r03-a-genuine-hyperbolic-genus-two-fibre-over-a-finite-su-two-cyclic-homology-sphere-cannot-have-next-to-top-knot-floer-rank-one.md#2-branch-recognition-of-the-actual-old-meridional-cap), using only its genuine branched-page and marked-filling construction: remove the real branch point, choose a true boundary-fixed lift, retaining its actual integral boundary twist as an equivariant collar twist, take mapping tori, and fill their genuine time meridians. This gives the exact actual \(Y\) as a double branched cover of the known sphere. Only now apply the genuine \(SU(2)\)-cyclic branched-cover recognition to deduce that \(Y\) is the known sphere. This topological step does not use the finite-group hypothesis on \(Y\).

In that actual sphere \(J\) still has the given positive instanton L-space slope, so [Farber–Reinoso–Wang, Corollary 1.4, physical p.3 of the primary preprint](https://arxiv.org/pdf/2203.01402#page=3) makes it a cinquefoil. That contradicts the true hyperbolic exterior. Hence there were not two or more boundary prongs, proving that there is exactly one. Nothing in (1) or in the conclusion asserts that the closed foliation obtained by filling a **one**-prong puncture is pseudo-Anosov; the argument (2) has used only the discarded branch of at least two prongs.

## 3. Actual finite old cap excludes all actual nonintegral finite slopes

Now suppose the actual meridional cap has finite fundamental group. Write the true primitive degeneracy slope as \(\delta=a\mu+b\lambda\), \(a>0\), in the actual meridian–preferred-longitude basis. Its base degree is the length of the boundary prong orbit, so \(a=1\). The [actual stable-lamination persistence theorem and marking](poincare-r03-a-genuine-hyperbolic-fibred-knot-with-finite-meridional-cap-has-a-genus-bound-on-all-nonintegral-finite-slopes.md) gives
\[
                           |b|=\Delta(\delta,\mu)\le1.
\]
Here the inequality is immediate if \(\delta=\mu\), and otherwise follows by applying persistence at the actual meridian and using the finiteness of its group. The genuine prong-trace identity of [Honda–Kazez–Matić I, §3.1](https://arxiv.org/pdf/math/0510639#page=5) is \(|c|=|b|/a=|b|\) in these true open-book markings. If \(b=\pm1\), [Honda–Kazez–Matić II, Theorem 1.2](https://arxiv.org/pdf/math/0603626#page=2) after mirroring if necessary produces a taut foliation on the actual old meridional cap, contradicting finite fundamental group. Thus \(b=0\), \(c=0\), and \(\delta=\mu\).

For every true reduced nonmeridional slope \(u/v\), \(v>0\), its distance from this actual \(\delta\) is \(v\). If \(v\ge2\), the same genuine persistence gives an essential lamination in that actual filling and hence infinite fundamental group. This proves the full nonintegral finite exclusion, including the formerly isolated half-integer \(7/2\) row, without assuming that any old unidentified finite filling is elliptic or a Heegaard Floer L-space. The possible integral finite rows are not settled here. ∎
