# Three actual marked crossing-core differences have an exact three-by-three ordinary meridional linking matrix

**R587 — additional necessary full-three-link relative path constraints.** Supply a genuine connected simple threefold cover \(f:Q\to Y\) of closed oriented integral homology spheres, and a genuine ordinary oriented knot \(L\) in the actual complement of the forward branch \(K\), with trivial forward monodromy. Write its three actual degree-one elevations as \(F_1,F_2,F_3\), oriented by their maps to \(L\). Supply two actual ordinary oriented core intervals \(c_0,c_1\) for crossing ribbons, agreeing in their genuine small first and last terminal contact charts and having the same actual ordinary sheet pairing. **Truncate both intervals at fixed common ordinary points of those terminal charts off \(L\)**, so the interiors and the new terminal points miss \(K,L\). The truncated paths then lie in the genuine ordinary two-curve exterior; the three lifts of each have fixed common actual first and last endpoints after matching. Form their actual closed difference paths, with identical orientations from first to second end,
\[
         \gamma=c_1\overline{c_0},\qquad
         \delta_i=c_{1i}\overline{c_{0i}}\quad(i=1,2,3).
\]
All these concatenations are ordinary integral cycles in the real complements of \(L\) and its entire actual inverse, respectively. Define
\[
        t=\operatorname{lk}_Y(\gamma,L),\qquad
        n_{ij}=\operatorname{lk}_Q(\delta_i,F_j).
\]
Then every row and every column of the genuine integral matrix \((n_{ij})\) has sum \(t\):
\[
                \sum_{j=1}^3 n_{ij}=t\quad(i=1,2,3),\qquad
                \sum_{i=1}^3 n_{ij}=t\quad(j=1,2,3).        \tag{1}
\]
In particular if two of the actual upper core ribbons retain their genuine relative core path classes in the complement of the **entire three-component ordinary link**, with the stipulated terminal markings, then the third cannot change any of its three signed relative meridional linkings there. This cannot be inferred merely from preserving individual naked knot types; the complement-relative path hypothesis is essential. It is a necessary obstruction to arbitrary third path prescription, not a characterization of which path triples or framed ribbon triples are realizable.

For proof, use the actual ordinary cover
\[
 Q-(B\cup J\cup F_1\cup F_2\cup F_3)\ \longrightarrow\
 Y-(K\cup L)
\]
with all the indicated real markings. Its first homology downstairs is the integral free meridional basis of the two link components, and upstairs the integral free meridional basis of the five actual components, by the IHS link-exterior Thom sequence. Write \(\phi_L,\phi_{F_j}\) for the real integral meridional linking classes. Because the actual transverse cover around each \(F_j\) over \(L\) is degree one, whereas meridians of \(B,J\) lie over \(K\), the genuine pullback is \(f^*\phi_L=\phi_{F_1}+\phi_{F_2}+\phi_{F_3}\). Evaluation on \(\delta_i\), projecting once to \(\gamma\), proves the row identities.

Use the actual ordinary integral degree-three transfer as in the [marked interval true branch-linking identities](poincare-r03-three-actual-marked-crossing-core-elevations-have-an-exact-interval-linking-transfer-obstruction-to-independent-relative-path-prescription.md). Because the physical terminal points and sheet match agree, \(\operatorname{tr}[\gamma]=\sum_i[\delta_i]\) as ordinary cycle classes. In the genuine thin \(L\)-meridian chart all three inverse meridians are ordinary degree-one full circles of \(F_1,F_2,F_3\), so \(\operatorname{tr}[\mu_L]=\sum_j[\mu_{F_j}]\). The true transfer of \(\mu_K\) is \(\mu_B+\mu_J\) in the same physical markings by the genuine double-pair and singleton transverse charts. Thus the \(F_j\)-meridional coefficient of \(\operatorname{tr}[\gamma]\) is exactly \(t\) for each \(j\), giving the column identities. In particular two zero rows (the actual fixed relative path hypotheses give those rows zero) imply \(t=0\) and then (1) forces the remaining entire row zero column-by-column. These identities concern actual fixed-end relative paths before any crossing surgery or framing comparison. Nothing asserts that the necessary integer matrix constraints suffice to realize arbitrary interval classes, or that a comparison of the resulting individual knots automatically preserves the old full-link complement paths. \(\square\)