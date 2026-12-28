# The actual KnotInfo through-twelve fibered-genus-two three-colorable census has exactly three integral-homology-sphere irregular sources and eight zero-surgery-class obstructions

**R663 — exact finite census of a specified real knot-table dataset and its actual covers, with independent integer replays; not an extrapolation to arbitrary lower knots.** Use the official KnotInfo knot invariant workbook, dated by its asset's last file commit 13 December 2026, retrieved 28 December 2026 UTC. Restrict from its actual entries to knots with 3 through 12 crossings, and to the actual labels of fibered knots of three-genus two. The genuine lower manifolds are the known \(S^3\) with the actual table knot diagrams. Do not substitute an abstract Alexander polynomial for an actual diagram or assume that any other knot of a given determinant is in the list.

There are 2,977 prime knot entries in this exact crossing range, no missing genus or fibered-status labels there, 39 entries labeled fibered genus two, and 16 of those have determinant divisible by three. For these latter 16 actual knots there are altogether **37** conjugacy classes of actual connected simple threefold meridional monodromies. We compute the full integral first homology of both the genuine irregular branched source \(Q\) and the associated genuine connected ordinary degree-three cover \(N\) of the actual lower zero surgery, for all 37 classes.

The exact result is:

* Exactly three of the 37 actual monodromies, on the actual \(7_7,\ 10_{136},\ 11n_1\), have integral-homology-sphere irregular branched sources. All three have just one nonconstant monodromy class up to conjugation. Their determinants are \(21,15,27\), respectively, and the genuine absolute linking numbers of their ramified and singleton elevations are \(6,10,10\), respectively. In particular the IHS condition is nonvacuous in this supplied ordinary genus-two setting. No embedded ramified spanning disk or relative page symmetry is inferred from these homology tests.
* The three actual determinant-three cases \(10_{145},11n_{38},11n_{102}\) have respective source first homology \(\mathbb Z/5,\mathbb Z/2,\mathbb Z/7\); none is an integral homology sphere.
* For each of the eight actual lower knots
\[
 8_{20},\ 8_{21},\ 10_{140},\ 11n_{28},\ 11n_{38},\ 11n_{74},\
                         11n_{142},\ 12n_{282},                            \tag{1}
\]
**every** lower knot in the known sphere having zero surgery homeomorphic to that actual lower knot's zero surgery is excluded as the lower branch of a connected simple threefold integral-homology-sphere source. This last conclusion is an unrestricted zero-surgery-class obstruction once one of the eight actual zero-surgery classes is supplied; the new lower knot need not have small crossing number, be fibered, or have genus two. The reason is a genuine necessary ordinary-cover homology condition, not equality of lower knot determinant alone.

## 1. Exact supplied data and scope

The source is C. Livingston and A. H. Moore et al., *KnotInfo: Table of Knot Invariants*, [official site](https://knotinfo.org/), [official download page for scripts and data](https://knotinfo.org/homelinks/database_download.php), and its direct asset \(\texttt{knotinfo_data_complete.xlsx.zip}\) ([actual download](https://raw.githubusercontent.com/knotinfo-org/assets/main/knotinfo_data_complete.xlsx.zip)). The official asset repository [LICENSE](https://github.com/knotinfo-org/assets/blob/main/LICENSE) declares MIT, copyright (c) 2025 knotinfo-org. We preserve the source attribution, select only the 16 relevant mathematical fact/diagram rows for replay, and do not redistribute the complete workbook. The further database credits are given on its [actual about page](https://knotinfo.org/homelinks/about.html). The actual asset file's last GitHub commit is [a6ea69a0566012c8946698f4467a3db1acc98130](https://github.com/knotinfo-org/assets/commit/a6ea69a0566012c8946698f4467a3db1acc98130), with committer date 2026-12-13T19:26:40Z. The accessed `main` bytes are exactly:

\[
\begin{array}{ll}
\text{ZIP SHA256}&\texttt{b69dcf6afe5e48c32fe20508ec530253d855387ffb60e41a7c7a915c1c791d93}\\
\text{XLSX SHA256}&\texttt{fd0d3a520226a02305bf3a7f077ccfef0c1daff35dbe67033e6f13daf4b93b48}.
\end{array}
\]

The Python extraction reads the one actual `sample_dat` sheet with genuine internal column names in its first row, friendly labels in its second, and the actual records thereafter. It uses the displayed `crossing_number`, `three_genus`, `fibered`, and `determinant` labels with their explicit integer/string normalization, not a polynomial heuristic. It checks that every actual 3–12 crossing entry has numeric genus and a Y/N fibered label. It selects exactly genus label 2, fibered Y, and determinant divisible by three. The counts by actual crossing number were
\[
\begin{array}{c|rrrrrrrrrr|r}
c&3&4&5&6&7&8&9&10&11&12&\text{total}\\\hline
\text{prime entries}&1&1&2&3&7&21&49&165&552&2176&2977\\
g=2,\ \text{fibered}&0&0&1&2&2&3&4&6&11&10&39\\
g=2,\ \text{fibered},\ 3\mid\det&0&0&0&0&1&2&1&3&6&3&16 .
\end{array}
\]
We retain the explicit dataset-label scope: the input knot invariants and actual PD diagrams are the source database facts; our new independent calculation is the actual cover homology and complete all-color register. No independent proof of every primary knot-table classification or of its eventual updates is implicit. Nothing about crossing number 13 or larger is inferred. The actual through-12 crossing dataset provides actual complete status labels for the finite restriction here. The 16 selected rows keep their true PD notation, determinant, Alexander polynomial and available monodromy/symmetry labels, the latter being descriptive only and not used to infer relative symmetry in this calculation.

**Exact replay files**, same basename prefix `poincare-r03-actual-knotinfo-fibered-genus-two-threecolorable-through-twelve-`:

* `source-selection-replay.py` @02:02:16.863614Z (2,443 B): checks the two actual archive hashes, extracts the stated label restriction and asserts the complete per-crossing counts; takes the official ZIP or an explicitly supplied byte-identical local ZIP.
* `invariant-selected-rows.jsonl` @01:57:43.608396Z (4,655 B; 16 rows), the exact selected fact/diagram register.
* `independent-smith-replay.py` @01:57:46.051851Z (4,469 B), with the selected-row file as standard input; independent finite-field row reduction, reduced and full Schreier presentations, exact integer Smith normal forms using SymPy over \(\mathbb Z\).
* `independent-smith-output.jsonl` @01:58:33.705885Z (3,158 B; 16 rows containing all 37 color orbits), exact output from that Python replay. A homology group is encoded by \([\beta_1,[d_1,\ldots,d_s]]\), omitting trivial invariant factors.
* `brute-color-ordinary-replay.js` @01:59:05.004744Z (5,749 B) and `brute-color-ordinary-output.jsonl` @01:59:07.138900Z (4,000 B; 16 rows). Run \(\texttt{new Function("INPUT","console",raw)(rowsText,collector)}\) on the original selected JSONL text. This independent replay uses brute-force normalized Fox color vectors, ordinary integer row-lattice reduction by Euclidean operations (not the Python Smith routine) and different graph/tree conventions. For all 37 normalized color orbits its ranks and finite orders for \(Q\), and its free ranks and finite residual orders after the primitive time-coordinate deletion for \(N\), match the independent Python results exactly. It checks each sign convention, both sheet label choices and both graph trees. Its output order entry is “infinite” if the pertinent presentation has free rank remaining (for \(N\), after the known time summand); the complete invariant factors are in the Python output.

## 2. Genuine diagram, color and filled-cover presentations

In every actual selected PD diagram, an oriented crossing is given by a true quadruple \((a,b,c,d)\), with under strand \(a\to c=a+1\bmod 2n\), and the two over labels \(b,d\) consecutive in one of their two actual cyclic directions. Here \(n\) is the number of crossings, arc labels retain the indicated cyclic diagram orientation, and the finite replays verify these checks directly for all 16 actual diagrams. Identify the two over labels at each crossing (ordinary union-find); this gives exactly \(n\) genuine Wirtinger arcs. Let the true under-in, over, under-out generator indices at such a crossing be \(i,j,k\). The actual Wirtinger conjugation relation is
\[
                    x_k=x_j^\varepsilon x_i x_j^{-\varepsilon}.
\]
Choose the consistent sign convention by the direction of the recorded over pair (one convention uses \(\varepsilon=+1\) if \(d+1=b\bmod 2n\)). The full replay also checks the reverse global convention, not arbitrarily changed individual crossing signs. For the actual oriented Wirtinger longitude convention see M. Eisermann, *Homological characterization of the unknot*, [author paper Theorem 13 and Remark 14, pp. 6–7](https://pnp.mathematik.uni-stuttgart.de/igt/eiserm/publications/chartriv.pdf#page=6). The detailed diagram and peripheral argument for the two earlier determinant-three PD examples was given at @01:37:38.884659Z; we give the complete portable procedure here so the whole-class obstruction below does not depend on a presumed numerical knot identity.

Assign a color \(v_i\in\mathbb F_3\) to meridian \(x_i\), represented by the actual sheet transposition \(s\mapsto2v_i-s\) on \(s=0,1,2\). Each crossing is exactly \(v_i+v_k=2v_j\) in \(\mathbb F_3\); its genuine sign has no effect for a transposition representation. Every nonconstant coloring gives a surjection onto \(S_3\), since two distinct transpositions generate it, and every meridional \(S_3\) representation is obtained this way from the actual generating system. Sheet conjugations are the six affine permutations \(v_i\mapsto\pm v_i+b\). Normalize the first arc to color zero, and the first nonzero entry to one; this gives exactly one vector per genuine conjugacy orbit. The Python script enumerates the nullspace using finite-field row reduction and all free-variable vectors, and the independent V8 script checks all \(3^{n-1}-1\) nonzero normalized-first-arc vectors. They agree on the complete finite orbit roster. In particular no abstract determinant-equality argument assumes a unique representation when the mod-three rank is larger.

For clarity the genuine ordinary covering group presentations are computed without any relation from Poincaré recognition. Take the ordinary three-sheet lift of the directed meridional graph: for each \(x_i\) an oriented edge from each sheet \(s\) to \(2v_i-s\). This gives \(3n\) directed positive generator edges on three vertices, two actual connecting tree edges can be collapsed, and lifting each actual Wirtinger relation to all three starting sheets gives all genuine lifted relators. For a word \(x_i^{\pm1}\), a positive traversal uses the edge starting at its current sheet and a negative traversal uses the inverse of the edge starting at the resulting sheet. This ordinary graph presentation is the degree-three Schreier presentation of the actual knot exterior cover, not a hypothetical covering diagram.

Filling to the genuine irregular branched source \(Q\) adds the actual meridian loop of each branch lift: the fixed sheet of a transposition is the singleton and its local meridian is \(x_i\); at either swapped sheet the local primitive ramified meridian is the lift of \(x_i^2\). Lifts indexed by all arcs and base accesses give redundant conjugate copies of precisely those actual caps. These are the true branched local filling slopes, following the models \((u,z)\mapsto(u,z)\) and \((u,z)\mapsto(u,z^2)\). Hence the integral abelianization of the actual filled presentation, after the tree collapse and these lifted true cap words, is \(H_1(Q;\mathbb Z)\).

Independently the squared meridian caps kill the inverse-paired edges, and the singleton caps kill the fixed-sheet loops. Consequently one can also calculate this same \(H_1(Q)\) using just one undirected edge per generator \(x_i\) between its two actually swapped sheets. Collapsing two ordinary tree edges leaves \(n-2\) generators. The actual squared-meridian relations make the two oriented swapped lifts inverse to each other and the genuine lifted crossing word becomes the length-four expression \((k,j,i,j)\) in the corresponding oriented edges. The two replays compute this reduced branched matrix and also the complete ordinary-graph cap matrix with \(3n-2\) columns, and compare their ranks and invariant factors/orders as stated in §1.

For the genuine ordinary cover \(N\) of the lower **zero surgery**, restore neither original branched cap. Instead fill the degree-three ordinary exterior cover along every actual lift of the preferred lower longitude. The oriented cyclic undercrossing order, with the actual access conjugations above, gives the framed longitude word \(V\) as the product of the successive crossing over-meridians, in reverse traversal order in the stated Wirtinger convention. At each undercrossing the real over-meridian conjugates the incoming based meridian to the outgoing; following the actual parallel push-off around the oriented diagram gives the product in that order. The actual meridian exponent of the framed longitude is its signed writhe \(w\); multiplying by the base meridian \(x_{i_0}^{-w}\) gives the preferred longitude \(\lambda=Vx_{i_0}^{-w}\), in the actual convention of Eisermann's oriented peripheral formula. Our scripts check the actual cyclic underarc order and both global sign conventions. The actual lower longitude commutes with its meridian and has even sign (indeed exponent zero), so its image is an even element of the centralizer of a transposition, necessarily identity. Thus it extends the actual \(S_3\) representation over zero surgery, with three genuine degree-one lifts of the filling slope. The ordinary graph relators plus the three true lifted longitude words give the genuine \(H_1(N)\). This group always has the primitive time character inherited from \(H_1(S^3_0(K))=\mathbb Z\), because the actual singleton meridian lift is a closed loop of time exponent one. The Python replay uses the full integral presentation for Smith form; the V8 replay additionally removes the exact primitive coordinate represented by that singleton time edge after checking the lifted zero-time relations.

## 3. Full resulting homology table

Here \(C_d\) denotes \(\mathbb Z/d\mathbb Z\), \(0\) means the trivial group, an exponent on \(\mathbb Z\) or a finite cyclic group denotes its direct-product power, and the first column labels only the actual specified descending knot table entries. Grouped integer multiplicities in a row count distinct actual monodromy orbits with the displayed **joint** homology record; they are not a multiplication of a group's order. The exact individual color vectors are in the primary computed output.

| Actual knot | \(\det\) | Orbit multiplicity | \(H_1(Q)\) | \(H_1(N)\) |
|---|---:|---:|---|---|
| \(7_7\) | 21 | 1 | \(0\) | \(\mathbb Z\oplus C_3\) |
| \(8_{20}\) | 9 | 1 | \(C_2\) | \(\mathbb Z^2\oplus C_2\) |
| \(8_{21}\) | 15 | 1 | \(C_2\) | \(\mathbb Z\oplus C_2^2\) |
| \(9_{48}\) | 27 | 3 | \(C_3\) | \(\mathbb Z\oplus C_5\) |
| | | 1 | \(\mathbb Z\) | \(\mathbb Z\oplus C_2^2\) |
| \(10_{136}\) | 15 | 1 | \(0\) | \(\mathbb Z\oplus C_5\) |
| \(10_{140}\) | 9 | 1 | \(C_4\) | \(\mathbb Z^2\oplus C_4\) |
| \(10_{145}\) | 3 | 1 | \(C_5\) | \(\mathbb Z\oplus C_3\) |
| \(11n_1\) | 27 | 1 | \(0\) | \(\mathbb Z\oplus C_5\) |
| \(11n_{28}\) | 21 | 1 | \(C_2\) | \(\mathbb Z^2\oplus C_2\) |
| \(11n_{38}\) | 3 | 1 | \(C_2\) | \(\mathbb Z\oplus C_2^2\) |
| \(11n_{74}\) | 9 | 2 | \(C_6\) | \(\mathbb Z^2\oplus C_6\) |
| | | 1 | \(\mathbb Z\oplus C_2\) | \(\mathbb Z^2\oplus C_2\) |
| | | 1 | \(C_6\) | \(\mathbb Z\oplus C_2\oplus C_6\) |
| \(11n_{102}\) | 3 | 1 | \(C_7\) | \(\mathbb Z\oplus C_5\) |
| \(11n_{142}\) | 33 | 1 | \(C_2\) | \(\mathbb Z\oplus C_2\oplus C_6\) |
| \(12n_{282}\) | 21 | 1 | \(C_2\) | \(\mathbb Z\oplus C_2\oplus C_6\) |
| \(12n_{582}\) | 9 | 2 | \(C_3\) | \(\mathbb Z\oplus C_3\) |
| | | 1 | \(C_6\) | \(\mathbb Z^2\oplus C_6\) |
| | | 1 | \(\mathbb Z\) | \(\mathbb Z^3\) |
| \(12n_{642}\) | 27 | 6 | \(C_3^2\) | \(\mathbb Z\oplus C_3\) |
| | | 4 | \(\mathbb Z\oplus C_3\) | \(\mathbb Z\oplus C_2\oplus C_6\) |
| | | 2 | \(\mathbb Z^2\) | \(\mathbb Z^2\oplus C_4\) |
| | | 1 | \(\mathbb Z^2\) | \(\mathbb Z^3\) |

Each source here is a genuine connected closed oriented manifold by the ordinary and simple-order-two local branch charts. Thus zero integral first homology implies the other homology-sphere equalities by integral Poincaré duality and the universal coefficient theorem. This establishes exactly the three IHS source entries and the separate three determinant-three exclusions, without inferring that a homology-sphere source is the known sphere.

## 4. The actual integral-homology-sphere zero-surgery restriction

For an arbitrary actual simple connected threefold branched knot source \(Q\) which is an integral homology sphere, let the actual two elevations be \(R,J\) (ramified and singleton) with their genuine signed linking \(\ell\). Orient their longitudinal directions consistently over the actual lower knot \(K\), and choose actual meridians \(\mu_R,\mu_J,\mu_K\) and preferred longitudes \(\lambda_R,\lambda_J,\lambda_K\). The genuine branched normal cusp charts give \(p_*\mu_R=2\mu_K,\ p_*\mu_J=\mu_K\); the longitude coefficient of each upper preferred longitude in the actual lower peripheral torus is one. In the actual ordinary link exterior upstairs the genuine homology classes are \([\lambda_R]=\ell[\mu_J]\) and \([\lambda_J]=\ell[\mu_R]\). The true map of ordinary exteriors to the lower exterior, whose genuine meridian is a basis, therefore gives the full peripheral coefficient identities
\[
                  p_*\lambda_R=\lambda_K+\ell\mu_K,\qquad
                  p_*\lambda_J=\lambda_K+2\ell\mu_K .
\]
The actual Cappell–Shaneson congruence gives \(\ell\equiv2\bmod4\) in this mod-two homology sphere situation. The primary source is S. E. Cappell and J. L. Shaneson, *Linking numbers in branched covers*, Contemporary Mathematics 35 (1984), Theorem I, pp. 167–168 ([actual proceedings PDF at printed Theorem I, PDF page 170](https://www.maths.gla.ac.uk/~mpowell/1982_Gordon%20C.%20Kirby%20R.%20%28eds%29%20-%20Four-Manifold%20Theory%20-%200821850334.pdf#page=170)), for the index-one elevation and the index-two elevation in the 3-fold irregular row; its signed linking convention modulo four is invariant under reversal of either orientation. Write \(\ell=2m\) with \(m\) odd and nonzero. The actual primitive slopes lifting the preferred lower longitude degree one are then
\[
               \lambda_R-m\mu_R,\qquad
               \lambda_J-2\ell\mu_J .
\]
They are genuine longitude lifts since the true lower preferred longitude has trivial \(S_3\) monodromy as noted above. These actual primitive fillings give the ordinary degree-three cover \(N\) of the actual zero surgery: the lower filling meridian lifts degree one on both R/J cusps, and the corresponding ordinary cap torus covers have the actual longitudinal degree two and one respectively (this is the ordinary filling of the determined cusp lattices). This statement concerns the actual unbranched covering of zero surgery rather than the original branched filling.

The integral link-exterior homology is the free direct sum on the two real meridians because \(Q\) is an integral homology sphere. The two actual filling relations in it are \((-m,\ell)=(-m,2m)\) and \((\ell,-2\ell)=(2m,-4m)\), the second minus twice the first. The vector \((-1,2)\) is integral primitive. Consequently the true necessary homology test for any such actual irregular IHS presentation is
\[
                     \boxed{H_1(N;\mathbb Z)
                         \cong\mathbb Z\oplus C_{|m|},\quad m\text{ odd}.} \tag{2}
\]
This includes the case \(|m|=1\) (trivial second summand). No disk-bounding hypothesis or page symmetry or fibering entered this calculation. In the three exact IHS rows of §3, their actual available \(H_1(N)\) therefore gives precisely \(|\ell|=2\cdot3,\ 2\cdot5,\ 2\cdot5\), respectively. This is an actual signed-linking magnitude register, not the geometric intersection minimum of an unspecified spanning disk.

## 5. Eight whole zero-surgery-class exclusions

For each actual lower knot in (1), the table exhausts **all** surjective meridional \(S_3\) representations up to conjugation. Its genuine ordinary connected degree-three cover of zero surgery corresponding to any of these representations has \(H_1\) either of rank at least two or rank one with nontrivial even-order torsion (as well as in several rows noncyclic torsion). Each violates (2).

It remains to justify the transfer to an arbitrary knot with the same zero surgery. Suppose \(K'\) in a known sphere has its actual zero surgery homeomorphic to the actual zero surgery of one of (1), and admits an actual connected simple irregular threefold IHS source. Its actual transitive \(S_3\) meridional representation extends over zero surgery because the preferred longitude commutes with its meridian and has even sign; it is an even element of the centralizer of a transposition and hence identity. Transport this surjective representation along the actual assumed zero-surgery homeomorphism, reversing its source identification if necessary. In each of these closed zero surgeries the first homology is exactly \(\mathbb Z\) generated by the image of the actual ordinary knot meridian. The sign of a surjective \(S_3\) map is a nonzero \(C_2\) character, so the image of that meridional generator has nonzero sign. Its image is necessarily a transposition (the odd elements of \(S_3\) are exactly the transpositions). Thus the transported representation restricts to one of the actual meridional representations in the table on the original lower knot's actual exterior. That restriction is still surjective, since the actual exterior group surjects the genuine closed filling group. The associated degree-three ordinary connected covers of the closed surgeries are actually homeomorphic via the transported action, up to genuine sheet conjugacy; connected ordinary covers are classified by the actual stabilizer subgroup, and the transported representation carries it to the corresponding subgroup. Hence their first homologies are identical. But (2) requires an allowed odd-cyclic rank-one homology from the assumed IHS source over \(K'\), impossible in each of the eight complete original orbit rosters.

No claim of recognizing the original source of an arbitrary knot, of supplying actual ramified disks in the three positive homology rows, or of exhaustive computation beyond the specified crossing range is made in this note. These are genuine finite diagram-based controls together with the stated portable eight zero-surgery-class exclusion. \(\square\)
