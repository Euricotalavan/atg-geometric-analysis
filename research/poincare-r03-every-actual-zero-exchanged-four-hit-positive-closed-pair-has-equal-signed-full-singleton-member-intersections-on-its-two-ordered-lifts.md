# Every actual zero-exchanged four-hit positive closed pair has equal signed full singleton-member intersections on its two ordered lifts

**R665 — portable signed necessary relation, without a full-singleton zero assumption.** Supply an actual oriented simple threefold knot presentation (p:Q\to S^3) of an integral homology sphere, its genuine ramified unknot (R) and singleton (J), and an actual prepared four-hit spanning disk (\Delta) with its normalized double-pair roster. Supply one preserved and one exchanged normalized interval, with zero visits to true ordinary triples on the exchanged interval. The sign pairing is the actual R644 statement `poincare-r03-the-actual-projected-ramified-spanning-disk-has-a-normalized-double-interval-pairing-with-exact-contact-sign-and-mixed-access-budget.md` @16:25:05.439924Z. No width/triple minimum or actual graph connectedness is needed for the relation below once these supplied actual rosters hold. Let (a_J) be the genuine singleton-to-singleton ordered member of the preserved interval, oriented in either chosen parameter direction. Let (c_0,c_1) be the two actual ordered members of any one positive closed normalized double component, both oriented by the *same* normalized parameter direction. Denote signed transverse crossing number on the oriented disk between two distinct oriented tracks by (I(alpha,\beta)), summing signs of the ordered tangent pair. Then
\[
                    I(a_J,c_0)=I(a_J,c_1).                 \tag{1}
\]
This is an equality, not an assertion that either side is zero.

## 1. The actual meridian class and lifting of a closed cycle

The complement (Q\setminus(R\cup J)) has integral first homology generated freely by the two positively oriented meridians of (R,J). This is the standard Alexander duality / tubular neighborhood relative homology calculation in an oriented integral homology 3-sphere; their coefficients on an oriented closed cycle (c) are (\operatorname{lk}_Q(c,R)), (\operatorname{lk}_Q(c,J)). It applies to immersed closed cycles as well as embedded knots, since these are homology coefficients. The restriction of (p) is an ordinary covering of the lower knot complement, and takes a positive meridian of (R) to twice the lower positive meridian, a positive meridian of (J) to one lower positive meridian. These degrees are exactly the actual normal-square and ordinary charts of the genuine presentation; the given knot orientations agree by the longitudinal degree-one maps. Consequently for every oriented closed cycle disjoint from (R\cup J),
\[
    \operatorname{lk}_{S^3}(p(c),K)
         =2\operatorname{lk}_Q(c,R)+\operatorname{lk}_Q(c,J).       \tag{2}
\]
Both actual ordered members of a closed normalized pair lie wholly in the interior of (\Delta) away from its singleton marks and map pointwise to the same oriented lower loop when directed by one common parameter. (The actual order cover splits, as in R644.) For each such curve, the first linking coefficient in (2) is zero: push its compact image off the actual disk along its positive normal collar, still missing (R,J), and measure linking with the bounding disk of (R). Thus (2) gives
\[
             \operatorname{lk}_Q(c_0,J)
                     =\operatorname{lk}_Q(c_1,J).                  \tag{3}
\]

## 2. The actual opposite marked tips give the signed full-crossing equality

Identify the oriented embedded disk with an oriented planar disk. For an oriented closed immersed cycle (c) in its interior, let (w_c(x)) be the ordinary integer winding index at a point off (c), with value zero in the boundary collar. The 2-chain in the disk bounded by (c) has coefficient (w_c(x)) at every complementary region (by planar local-degree or cellular winding). Its oriented intersection with the actual (J) therefore computes
\[
           \operatorname{lk}_Q(c,J)
                  =\sum_{x\in\Delta\cap J}\sigma_x w_c(x),
\]
where (\sigma_x) is the given transverse disk-hit sign. The same formula follows by triangulating the planar cycle and adjoining its winding 2-chain; no injectivity of the immersed cycle is required.

The two exchanged singleton tips lie at index zero for either (c_i). Indeed the actual exchanged interval has no triple occurrences, so its two genuine ordered members are embedded disjoint mixed arcs (one from each actual singleton tip to the actual ramified boundary). No intersection between such a member and a distinct normalized pair's actual ordered member is possible: an ordinary meeting on the disk would be over a true triple, by the normalized pair chart, whereas the exchanged interval has no visits there. Following either mixed arc to the cuff thus keeps (w_c) constant and gives zero. The two other actual singleton tips (j_-,j_+) are the genuine endpoints of (a_J), with opposite intersection signs by R644. Orient (a_J) from (j_-) to (j_+). Then
\[
            \operatorname{lk}_Q(c,J)=w_c(j_+)-w_c(j_-).
\]
The winding jump along the actual oriented path (a_J) is its signed transverse intersection with (c), with one fixed common sign according to the ordered tangent convention (with plane CCW and (I(a_J,c)) as defined, the sign is minus). This statement follows from the local index jump across each oriented branch of (c); all crossings of distinct actual ordered members are transverse and occur at ordinary true physical triple points. Thus the displayed linking value equals (\pm I(a_J,c)), with the same fixed sign for both ordered (c_i), and (3) proves (1). Reversing the chosen (a_J) direction changes both signs simultaneously and preserves equality. Self crossings of (a_J) or of (c_i) cause no exception; index jumps are counted along the parameterized path, and distinct members meet only at their actual transverse physical crossings.

## 3. Exact determinant-domain use

At each true target, the actual three unordered pair occurrences yield three genuine ordinary physical vertices. The ordered-role assignment mask and actual shared determinant sign determine each signed physical crossing, exactly as in the earlier R661 signed return kernel. Use role indices (0=P_R,1=P_J,2=C_0,3=C_1) for the selected pair, with its common closed parameter direction. For a fixed local assignment mask at true target (y), let (u_{02}(y)) denote the sum of its crossing signs for roles (1,2) at determinant (+1), and (u_{13}(y)) the corresponding sum for roles (1,3). (The subscripts are merely names; both sums use role (1) first.) Set (z_y=u_{02}(y)-u_{13}(y)). Then the exact genuine necessary row is
\[
                      \sum_y z_y\delta_y=0,\qquad
                \delta_y\in\{1,-1\}.                           \tag{4}
\]
There are just three physical crossing vertices per true target, so (|z_y|\le3). This permits the same three-bit coefficient encoding (3+z_y) for normalized row masks as the previous signed-closed-cycle rows. In an actual factorization that normalizes the overall local orientation by one known sign (\epsilon_y), replace (z_y) by (\epsilon_y z_y) and (\delta_y) by (\epsilon_y\delta_y); (4) is invariant. Every actual full-singleton/closed-member intersection is counted once in the real physical local chart. Consequently one may intersect an exact candidate determinant domain with this row as soon as all the local ordered-role assignments are known, independently of the closed parameter order. The analogous raw signed-domain computation may use the actual unnormalized local coefficients instead, giving a separate check.

For several genuine closed normalized pairs, the same argument applies separately to each pair, using the two truly corresponding ordered lifts of the same loop. This relation adds a whole-singleton **difference** equation; a whole-singleton intersection with just one closed cycle does not in general vanish. No actual realization or four-hit exclusion is inferred from the signed equation. \(\square\)
