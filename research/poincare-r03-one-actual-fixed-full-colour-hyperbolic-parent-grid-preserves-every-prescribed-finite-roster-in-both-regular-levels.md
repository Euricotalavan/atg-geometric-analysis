# One actual fixed full-colour hyperbolic parent grid preserves every prescribed finite roster in both regular levels

**R576 — finite roster, genuine fixed outside groups and marked slope congruence.** Supply an actual normalized simple threefold knot cover with actual source \(Q\), actual ramified circle \(B\) bounding a supplied disk, and a genuine full-colour trivial two-arc ball whose actual outside double \(X\) is hyperbolic. In particular the [actual fixed-parent normalized grid](poincare-r03-every-actual-hyperbolic-normalized-threefold-closure-has-one-fixed-hyperbolic-parent-grid-with-intrinsic-short-core-arcs.md) supplies such a ball when the actual starting regular closure is hyperbolic. Denote the original double and regular closures by \(W_0,N_0\), the fixed outside regular cyclic-three cover by \(\widetilde X\), and the actual initial rational meridian by \(s_0\).

For any finite roster of finite target groups \(G_1,\ldots,G_r\), there is a dense set of genuine normalization-preserving rational cap slopes on \(\partial X\) such that each open interval contains infinitely many arbitrarily long slopes \(s\) from that set. For all these rows the true marked \(Q,B\) and supplied spanning disk are unchanged. Furthermore, by restriction to the same actual outside groups, there are exact equalities of sets
\[
 \begin{aligned}
 \operatorname{Hom}(\pi_1 W_s,G_i)&=\operatorname{Hom}(\pi_1 W_0,G_i)
                          &&\text{as subsets of }\operatorname{Hom}(\pi_1X,G_i),\\
 \operatorname{Hom}(\pi_1 N_s,G_i)&=\operatorname{Hom}(\pi_1 N_0,G_i)
                          &&\text{as subsets of }\operatorname{Hom}(\pi_1\widetilde X,G_i).
 \end{aligned}
\]
The equalities retain the images of the maps to each finite target (hence also the surjective subset and target-conjugacy classes); the closed groups themselves are not identified. In particular if the roster includes all symmetric groups through any prescribed degree, the corresponding connected finite covering counts in that degree range agree, as genuine permutation actions restricted to the common parent groups. All sufficiently long rows are genuine hyperbolic manifolds in both registers by the fixed-parent Dehn filling theorem. No statement for all target groups simultaneously, or forced finite fundamental group, is made.

## 1. One actual liftable congruence kernel and dense orbit

Write \(e\ge1\) for a common multiple of the finite exponents of the \(G_i\). In the actual downstairs four-point sphere let \(\Lambda\) be the finite-index pure liftable subgroup and \(K\lhd\Lambda\) the nontrivial ramified lift-and-forget kernel of [the actual local four-point kernel theorem](poincare-r03-the-actual-local-four-point-threefold-cover-has-a-pseudoanosov-cap-kernel-preserving-ramified-normalization.md). It acts on the actual primitive rational slope lattice up to simultaneous sign. Let 
\[
 K_e=K\cap\ker\big(\Lambda\longrightarrow
                       \mathrm{SL}_2(\mathbb Z/(3e))/\{\pm I\}\big)
\]
using that genuine slope action, with the reduction interpreted modulo sign. This is a normal subgroup of \(\Lambda\). It is nontrivial because a nonidentity element of the torsion-free \(K\) has some positive power in the kernel of this finite homomorphism. Every such nonidentity element remains pseudo-Anosov by the actual four-point theorem. Use exactly the normal subgroup/parabolic conjugation proof of [actual dense normalization-preserving slope orbits](poincare-r03-every-actual-normalized-threefold-cover-has-dense-normalization-preserving-local-rational-cap-slopes.md): conjugate a chosen pseudo-Anosov by powers of an actual rational parabolic in \(\Lambda\) to put an attracting endpoint in any given interval, then take positive powers sending the rational \(s_0\) into that interval. Normality keeps these elements in \(K_e\). The slopes are all distinct and arbitrarily long there because the attracting and repelling endpoints are irrational. This yields the desired dense set using actual marked gluing maps, not merely arbitrary congruence-compatible slopes. Every resulting lift in the source ball is still isotopic to the identity relative to its physical ramified endpoints, preserving the original actual \(Q,B\) and disk.

In the true downstairs slope lattice \(P=H_1(\partial X;\mathbb Z)\), each slope \(s\) in this orbit has an orientation of its primitive vector chosen so that
\[
                        s-s_0\in 3eP .
\]
The simultaneous sign is immaterial for Dehn filling. The actual primitive meridian lift \(\widetilde s\) has degree one in the true boundary subgroup of \(\widetilde X\) by the genuine extending cyclic solid-torus cover. The downstairs image \(\widetilde P\) of that boundary lattice has index three in \(P\), hence contains \(3P\). Both \(s,s_0\) belong to \(\widetilde P\) and the congruence gives \(s-s_0\in e\widetilde P\). Pulling this equation back through the genuine lattice injection gives
\[
                  \widetilde s-\widetilde s_0\in
                         e H_1(\partial\widetilde X;\mathbb Z).
\]
Both of these are congruences of the actual primitive filling vectors, not a relation between arbitrary chosen bases or nonprimitive lifts.

## 2. Exact finite-map comparison on both fixed covers

An arbitrary homomorphism from the true \(\pi_1X\) to a target \(G_i\) sends the actual peripheral subgroup to commuting elements, since the peripheral torus group is abelian. Thus its restriction to the genuine integral boundary lattice annihilates \(eP\) (the exponent divides \(e\)). It sends \(s\) to the identity exactly when it sends \(s_0\) to the identity by the above marked congruence. The actual ordinary filling group is the quotient by the normal closure of that meridian. Hence the two sets of maps to \(G_i\), pulled back from the actual filled groups through their respective genuine quotient maps of \(\pi_1X\), are precisely equal. Likewise a map from the actual \(\pi_1\widetilde X\) annihilates \(eH_1(\partial\widetilde X;\mathbb Z)\) on the peripheral subgroup, so the same argument applies upstairs using the genuine lifted filling vectors.

The actual parent-to-filled group maps are surjections, so the image of a common map into \(G_i\) is literally the same subgroup regardless of which cap group it factors through. Target conjugation and, for a symmetric group target, the action on its finite specified sheet set, are unchanged. Connected degree-\(d\) ordinary covers correspond to conjugacy classes of transitive maps into the actual \(S_d\); thus their counts are the same under this comparison whenever that group was included. The actual \(C_3\) character of the ordinary cover \(N_s\to W_s\) also remains the one induced by the common outside cyclic character, as the actual rational cap extends it. This construction does not infer equality of the profinite completions or the respective finite-cover fundamental groups: a different congruence subgroup can be needed for each finite roster. It proves simultaneous finite-target matching over a dense family of genuine fixed-parent normalized caps, with no finite-group recognition implication. \(\square\)
