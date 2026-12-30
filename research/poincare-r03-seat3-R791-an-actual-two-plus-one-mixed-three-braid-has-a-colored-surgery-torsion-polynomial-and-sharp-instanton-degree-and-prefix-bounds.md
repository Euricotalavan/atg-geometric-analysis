# An actual 2+1 mixed three-braid has a colored surgery-torsion polynomial and sharp instanton degree and prefix bounds

Supply the actual Hopf-pair-plus-knot surgery setup in the R791 companion note @17:57:13.147730Z11178B, with the further physical marking that A is the actual braid axis and B∪K is an actual three-strand closed braid, B its one-strand component and K its two-strand component. This is the supplied suspension with permutation type 2+1+1 when one fixed puncture is chosen as axis. Assume the nonstandard simply connected branch of that Hopf theorem; in particular r=lk(A,K)=2, the signed integral K coefficient is b, D≠0, the genuine dual fibered knot J has genus g≥2, and the genuine old core degrees R_A,R_B are units modulo D and of magnitude at least two. No global forcing or recognition from a braid word is asserted.

Write x_A=−q_A R_A, x_B=−q_B R_B, u=t^D, v=t^{x_B}. Let β be the actual mixed braid word, w_K its signed count of crossings of the TWO K strands with each other, ℓ=lk(B,K). On the punctured page use the one-dimensional local system whose K punctures have value u and whose B puncture has value v. The actual braid preserves this page local system at the end of its word (its permutation preserves the two colors). On its two-dimensional first twisted homology over Q(t), denote its actual return action by M_β(t). Define

    F(t)=det(I−t^{x_A} M_β(t)).

Use the return convention in which the classical axis meridian is the suspension direction and the positive Artin generator has usual Burau matrix, as in the R791 ordinary three-braid proof @17:48:41.935480Z10870B. Then

    F(t)=1−t^{x_A} tr M_β(t)−t^{2x_A+w_K D+ℓ(D+x_B)}

because the braid permutation is a transposition. More importantly, with ≍ denoting a unit ±t^j, one has

    F(t) ≍ ((t^{R_A}−1)(t^{R_B}−1)/(t−1)) Δ_J(t).

In particular F is a Laurent polynomial integral, and its exponent span satisfies

    span F=2g+|R_A|+|R_B|−1 ≤ |D|+|R_A|+|R_B|.

After an overall sign and monomial change and replacing the two R's by their magnitudes a=|R_A|, e=|R_B| in the displayed formula, its coefficients have the exact form

    F_i=P_i−P_{i−a}−P_{i−e}+P_{i−a−e},

where P_i are the partial sums of the normalized alternating Alexander polynomial of the actual dual J. In particular each P_i is 0 or 1 and |F_i|≤2. For a genuine even |D|, the actual lens surgery also forces |Δ_J(−1)|=1 and hence |F(−1)|=2 (both R's must be odd). These bounds apply to the actual weighted braid polynomial, not arbitrary polynomials or hypothetical geometric representatives.

## 1. Actual page local coefficient determinant

The known punctured disk deformation retracts to the actual three-meridian bouquet. Over Q(t) its twisted chain complex has dimension three in degree one and one in degree zero, with boundary row (z_1−1,z_2−1,z_3−1) where two z's are u and one is v. Since D≠0, this row is nonzero, even if x_B=0. Thus its twisted H0 vanishes and H1 has dimension two. The old braid is an actual boundary-based homeomorphism of the punctured disk (the basepoint on the axis-boundary fixed), so the induced page chain return acts identically on C0 over Q(t). Twisted H1 transforms by its restriction to the kernel of that row.

At each Artin positive crossing use the actual meridian substitutions x_i↦x_i x_{i+1} x_i^−1 and x_{i+1}↦x_i, with the corresponding permutation of colors for the next step. The Fox calculus matrix has the nontrivial two-variable block, using source/target basing and column conventions, with columns (1−z_{i+1},z_i) and (1,0). Its determinant is −z_i. The negative crossing has the inverse colored block and reciprocal monomial with negative sign. This is the same direct cellular Fox calculation as the ordinary braid case, now transporting the sheet colors after each actual crossing. The whole return matrix on C1 is the product of these actual blocks, with the z values at each step assigned on its current target strands. Its determinant equals the determinant on the kernel H1 since the quotient C0 carries the identity. Its trace on H1 equals the whole Laurent polynomial trace minus one, so there is no hidden rational denominator in the displayed F.

Every actual K–K crossing contributes the corresponding signed exponent D. For actual K–B crossings, the contribution from one crossing is from one of the two participating components, with sign. In the braid diagram the signed total of crossings of B over K equals its signed total of B under K, both equal ℓ: the ordinary linking number can be calculated from either of these crossing sums, by the usual push-off/linking intersection calculation for two oriented closed curves. The same holds for the complementary K-over-B sum. Thus the determinant of the colored matrix is (-1)^{w_K+2ℓ} t^{w_K D+ℓ(D+x_B)}. The parity w_K is odd (the full actual permutation is a transposition, and crossings between the two distinct components have even total parity). This gives the displayed minus sign. Choosing the inverse Artin/suspension convention reverses the return and the corresponding axis coordinate together, yielding the same torsion up to a unit; the convention here is fixed at the actual page dictionary.

## 2. Genuine cap correction

Let E be the actual exterior of A∪B∪K before caps and U the actual exterior of J after the TWO Hopf caps. Both have the integral homology character inherited from the marked Hopf surgery: the three meridians have values x_A,x_B,D. The local system on E is therefore the actual mapping-torus local system just described, with suspension factor t^{x_A}. The standard cellular mapping-torus cone computes its torsion as det(I−t^{x_A}M_β) because only the twisted H1 of the page survives. This follows directly by splitting the page chain over Q(t) into its contractible pair and its homology and taking the two mapping cones. The exterior U is acyclic over Q(t) for its actual meridian character since J is fibered and its return on ordinary H1 is a finite-dimensional automorphism (or use the nonzero Alexander polynomial). Its two filled solid tori and the attaching boundary tori are separately acyclic: on each core the actual character is R_A or R_B nonzero, so the chain complex of the solid torus is that of the circle with differential t^R−1, and the attaching torus has a product acyclic direction. Genuine Mayer–Vietoris of these twisted cellular chains implies E is acyclic too. The standard multiplicative torsion of the genuine inclusion/cap sequence gives

    τ(U) ≍ τ(E)/[(t^{R_A}−1)(t^{R_B}−1)],

since boundary tori have torsion one and the actual solid tori have torsion 1/(t^R−1) in the chain convention. For the actual fibered knot in the IHS Q, τ(U)≍Δ_J(t)/(t−1) (the ordinary meridian direction contributes the H0 denominator, and the actual monodromy on H1 gives the Alexander determinant). Consequently the stated formula for F holds. This argument allows x_A=0 or x_B=0; it uses nonzero D and the NONZERO core degrees, not imaginary generic specialization.

## 3. Actual coefficient and span restrictions

The actual Li–Ye coherent chain and genus detection (same as the companion Hopf theorem) give the normalized Alexander polynomial with highest and lowest signs +, nonzero coefficients alternating ±1, and support span 2g. After a monomial change make its lowest exponent zero and normalize its lowest sign +. Let Δ_i be its coefficients, zero outside support, and P_i=∑_{j≤i} Δ_j. Then P_i∈{0,1} because of alternation and ends at 1. For positive a,e the displayed product is the formal series (1−t^a)(1−t^e)Δ/(1−t), up to its overall sign. Hence the exact prefix formula and bound. Its Laurent span is the sum of the spans 2g and a+e−1 (extreme coefficients are nonzero); the actual general IHS integral filling genus bound of the R791 companion @18:01:42.712499Z5773B gives the inequality.

If D even, both true core degrees R_A,R_B are odd since they generate the cyclic lens homology. The classical integral filling twisted torsion at the order-two character of the actual lens is nonzero: the known two ST splitting yields absolute value 1/4 by the true primitive generator in each core. For the actual single integer filling on J in Q the same cap correction gives absolute value |Δ_J(−1)|/4. Thus |Δ_J(−1)|=1. Evaluate the exact numerator product at −1, whose denominator has absolute value two and whose two numerator factors have absolute value two each; this yields |F(−1)|=2. No identification of the actual source follows from this one numerical check.

All statements concern actual marked surgery data. In particular no abstract colored matrix is promoted to a geometric source; the bound does not yet force a small braid word in the mixed case.
