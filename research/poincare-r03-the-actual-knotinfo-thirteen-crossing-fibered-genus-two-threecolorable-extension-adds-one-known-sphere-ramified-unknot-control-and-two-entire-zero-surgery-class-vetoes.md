# The actual KnotInfo thirteen-crossing fibered genus-two threecolorable extension adds one known-sphere ramified-unknot control and two entire zero-surgery class vetoes

**R664 — finite official workbook-label extension, with four independently witnessed low-bridge positive controls.** Use the literal KnotInfo archive and actual simple irregular degree-three covers defined by the exact conventions of the through-twelve census @02:04:20.620786Z and its positive geometric derivative @02:08:40.573809Z. The archive specifies exactly 9988 rows labeled crossing number thirteen, of which fourteen have genus two and fibered="Y". Exactly five of those fourteen have determinant divisible by three. This is a finite result for the supplied authoritative labels and actual PD representatives; it asserts neither the completeness of an arbitrary knot presentation nor an invariant bound on crossing number for a hypothetical source.

All five selected thirteen-crossing knots have exactly one actual nonconstant Fox three-color orbit. Exactly one, \(13n_{62}\), has integral-homology-sphere irregular source. Its actual irregular source is the known \(S^3\), and its genuine degree-two ramified knot bounds an embedded disk there. Its nonzero linking magnitude with the singleton knot is six. The two actual whole zero-surgery classes represented by \(13n_{612}\) and \(13n_{973}\) cannot contain a knot admitting a simple irregular degree-three integral-homology-sphere source, even without retaining a genus, crossing, or ramified-disk restriction.

The cumulative through-thirteen labeled census therefore has four actual IHS cases (all known spheres with disk-bounding ramified knots), no determinant-three IHS case, and ten **representative-labeled** zero-surgery class obstructions. We do not assert these ten oriented zero-surgery classes are pairwise distinct. Independently, the lower knots of all four positive controls have direct PD-based Wirtinger seed certificates of bridge number at most three, so their known-sphere conclusions are not dependent just on the bridge-index values of KnotInfo.

## 1. Exact thirteen-crossing selection and two independent homology computations

The same official archive is the scientific input specified in the earlier exact through-twelve census. The actual ZIP received from [KnotInfo's bulk dataset](https://knotinfo.org/homelinks/database_download.php), [source archive](https://raw.githubusercontent.com/knotinfo-org/assets/main/knotinfo_data_complete.xlsx.zip), has SHA-256
\[
 \texttt{b69dcf6afe5e48c32fe20508ec530253d855387ffb60e41a7c7a915c1c791d93}
\]
and its inner XLSX SHA-256 is
\[
 \texttt{fd0d3a520226a02305bf3a7f077ccfef0c1daff35dbe67033e6f13daf4b93b48}.
\]
This is the same workbook associated with assets commit a6ea69a0566012c8946698f4467a3db1acc98130 (2026-12-13); [MIT license](https://github.com/knotinfo-org/assets/blob/main/LICENSE), copyright 2025 knotinfo-org. The original combined in-memory extraction succeeded with these exact ZIP bytes and gave all the counts through thirteen and the five archived selected rows; the independently reviewed through-twelve extraction used the same archive and inner worksheet. A later attempt to re-fetch it during this extension received HTTP 503; that transient failure is not a second independently successful fetch. The exact single-crossing extraction replay below checks both hashes and the counts from supplied ZIP bytes or from the public archive URL when available. It is not a redistribution of the entire workbook. The crossing count of each PD is independently checked against the actual selected row.

The five rows and outputs are supplied by the following exact compact immutable sources, with common filename prefix
\[
\texttt{poincare-r03-actual-knotinfo-fibered-genus-two-threecolorable-thirteen-}.
\]
* \(\texttt{source-selection-replay.py}\) @02:19:03.631029Z, 2303 B (exact restricted extraction replay; see transient re-fetch disclosure above).
* \(\texttt{selected-rows.jsonl}\) @02:10:24.447494Z, 1885 B, five rows.
* \(\texttt{smith-output.jsonl}\) @02:10:26.375183Z, 625 B, five lines.
* \(\texttt{brute-output.jsonl}\) @02:10:28.432434Z, 665 B, five lines.

Use the previously frozen independent Smith Python engine
\(\texttt{poincare-r03-actual-knotinfo-fibered-genus-two-threecolorable-through-twelve-independent-smith-replay.py}\) @01:57:46.051851Z and independent brute Fox-color ordinary V8 engine
\(\texttt{poincare-r03-actual-knotinfo-fibered-genus-two-threecolorable-through-twelve-brute-color-ordinary-replay.js}\) @01:59:05.004744Z, on this new five-row selected input, not the earlier through-twelve input. The actual computations were performed on those five rows. These use the genuine PD Wirtinger generators obtained by joining just the overstrand labels at every crossing, the transitive dihedral Fox homomorphism and actual Schreier kernel of its degree-three sheet action, and the literal meridian branch and peripheral fillings established in the through-twelve theorem. The Smith engine uses independent mod-three RREF, both actual sign presentations, and integer Smith normal form; the V8 engine uses exhaustive ternary color states and an integer index/rank computation. No floating numerical rank or inferred invariants from knot-name alone are used.

Write \(Q\) for the actual irregular threefold branched source and \(N\) for the ordinary threefold cover of the actual lower zero-surgery associated with the same coloring. The two runs agree on all five actual normalized color vectors, free ranks, and finite-order calculations. The Python result gives the complete integer invariant factors:
\[
\begin{array}{c|r|c|c|c}
K&|\Delta_K(-1)|&\dim_{\mathbb F_3}\text{normalized Fox colors}
&H_1(Q;\mathbb Z)&H_1(N;\mathbb Z)\\\hline
13n_{62}&9&1&0&\mathbb Z\oplus C_3\\
13n_{572}&9&1&C_5&\mathbb Z\oplus C_5\\
13n_{612}&9&1&C_8&\mathbb Z^2\oplus C_8\\
13n_{973}&9&1&C_4&\mathbb Z^2\oplus C_4\\
13n_{2915}&39&1&C_5&\mathbb Z\oplus C_5
\end{array}
\]
Normalization sets the first arc color to zero, and a remaining nonzero vector is considered modulo simultaneous sign, the exact conjugacy stabilizer of that normalization in \(S_3\). The one-dimensional normalized vector space thus gives exactly one actual nonconstant orbit per row, without assuming uniqueness of coloring for arbitrary knots.

The zero-surgery class conclusions follow from the actual portable criterion in the exact through-twelve theorem. For a true IHS source over a knot in the known sphere, write the actual oriented linking number of degree-two ramified knot \(R\) and singleton \(J\) as \(\ell=2m\). The sign linking parity theorem of Cappell–Shaneson forces \(m\) odd. The two actual preferred-longitude images under the unbranched ordinary covers of their drilled tubes are respectively \(\lambda_K+\ell\mu_K\) and \(\lambda_K+2\ell\mu_K\); hence the actual ordinary cover of lower zero-surgery fills the two true upstairs slopes \(\lambda_R-m\mu_R\) and \(\lambda_J-2\ell\mu_J\). In the actual drilled IHS link exterior, the preferred longitudes have meridian-coordinate vectors \(\ell\mu_J,\ell\mu_R\). The integral filling relations are
\[
 -m\mu_R+\ell\mu_J=0,\qquad
 \ell\mu_R-2\ell\mu_J=0.
\]
Their rows are dependent and their rank is one, with gcd of entries \(|m|\ne0\); thus \(H_1(N)=\mathbb Z\oplus C_{|m|}\).

As proved in that criterion, any actual oriented or unoriented homeomorphism of the lower zero-surgery to such an \(N\)-base carries a transitive \(S_3\) representation to one on the other zero-surgery. Its sign character is nonzero (surjectivity), and the actual zero-surgery has \(H_1=\mathbb Z\), so its pullback sends a true knot meridian to an odd permutation, necessarily a transposition. Restriction to that knot exterior remains surjective because filling is a quotient. Conversely legitimate Fox monodromy extends over zero-surgery since its true longitude maps trivially (longitude commutes with a transposition and has zero sign exponent). Thus the complete genuine color-orbit register on the given lower knot detects all such ordinary threefold covers of its zero-surgery. Rank two in either of the two designated rows precludes the required rank one for every putative IHS irregular source of every knot with that actual zero-surgery. Their nonzero IHS obstruction is not merely the homology of the irregular cover of the named knot.

## 2. Actual drilled \(R\)-exterior for the sole new IHS case

For \(13n_{62}\) the genuine normalized Fox color vector is
\[
(0,1,2,0,2,2,0,1,2,0,1,2,1).
\]
Use the genuine Reidemeister–Schreier graph presentation from the exact through-twelve positive computation, with only the actual singleton meridians capped (and the two degree-two ramified sheets not capped) to compute \(\pi_1(Q-\operatorname{int}\nu R)\). This distinction is essential: using both branch caps at this stage would incorrectly compute the closed source instead. The actual group generators from the three-sheet Schreier graph and all relators from the signed genuine crossings and only the actual singleton filling are retained in the explicit archive.

The additional exact archived files under the thirteen-prefix are:
* \(\texttt{ramified-group-cases.jsonl}\) @02:19:05.961863Z, 278 B.
* \(\texttt{ramified-group-replay-output.jsonl}\) @02:19:08.533665Z, 8596 B, three actual records.
* \(\texttt{ramified-group-independent-output.jsonl}\) @02:19:10.661619Z, 572 B, three actual records.

Execute the unchanged exact earlier source
\(\texttt{poincare-r03-actual-three-genus-two-fibered-ihs-positive-knot-ramified-drilled-group-replay.js}\) @02:05:13.070920Z with the new one-case JSONL through the supplied CASES argument. The independent Python certificate checker
\(\texttt{poincare-r03-actual-three-genus-two-fibered-ihs-positive-knot-ramified-drilled-group-independent-certificate-check.py}\) @02:05:38.726690Z receives a JSON object whose cases are the one actual parsed case and cert is the three parsed V8 records. It independently reconstructs every true initial relator and checks each one-occurrence Tietze deletion with its oriented substitution, then separately runs fresh eliminations from each of eight combinations of tree direction, sheet inversion and global crossing-sign inversion.

The actual \(J\)-only cap eliminates thirty-six generators and all relators, leaving exactly one free generator. The separate full \(JR\) cap eliminates thirty-seven generators and all relators; triviality of the full closed-source group is an independent check but is not used in the known-sphere proof below. The \(R\)-only cap remains with three generators and three relations after the same greedy elimination, and no group identification is asserted for that intermediate case. The independent Python replay confirms both \(J\) and \(JR\) final ranks and relation emptiness in every one of its eight alternate gauges. In particular
\[
                 \pi_1(Q-\operatorname{int}\nu R)\cong\mathbb Z.
\]

For this actual IHS \(Q\), \(H_1(Q-\operatorname{int}\nu R)\cong\mathbb Z\) is generated by the true meridian, and the true preferred longitude is homologically zero. Because the exterior's fundamental group is now actually abelian, the preferred longitude is nullhomotopic. It is an essential primitive boundary curve on the real peripheral torus. The actual Loop theorem gives a proper embedded compressing disk with essential boundary in the kernel; its oriented primitive slope has zero meridian coefficient in \(H_1(Q-\operatorname{int}\nu R)\), hence it is the preferred longitude up to sign. One may use Dehn's lemma directly on the actual nullhomotopic longitude. Attach the literal annulus in \(\nu R\) between this boundary and its true core \(R\), after harmless relative collar smoothing. The result is a genuine embedded spanning disk for \(R\) in \(Q\), not a singular nullhomotopy or another knot. No recognition of \(Q\) has yet been used. The actual IHS zero-surgery equation above gives \(|m|=3\), hence \(|\ell|=6\). In particular any such spanning disk has at least six true transverse singleton intersections, without asserting the exact minimum.

## 3. Direct PD bridge certificates for all four actual IHS controls

Independently of the official bridge-index column used in the previous geometric positive note, we give actual diagram certificates establishing bridge number at most three for every positive lower knot. They are not merely abstract meridional-generator bounds: the diagrammatic condition is stronger than general meridional rank. In R. Blair, A. Kjuchukova, R. Velazquez and P. Villanueva, [Wirtinger systems of generators of knot groups, arXiv:1705.03108v1](https://arxiv.org/pdf/1705.03108), printed p.2 defines the actual seed coloring moves and diagrammatic Wirtinger number. Its Theorem 1.3 (printed p.3) identifies the minimum diagrammatic Wirtinger number with bridge number. In particular any one actual diagram with a successful \(k\)-seed coloring gives \(\beta(K)\le k\). The authors' own explicit algorithm on printed p.10 colors an uncolored adjacent understrand when the other understrand and overstrand at a true crossing are both colored. This is exactly the finite rule used below, rather than an assumption of the general meridional rank conjecture.

Let the literal PD tuple \((a,b,c,d)\) represent incoming/outgoing under-edge labels \(a,c\) and over-edge labels \(b,d\). The actual strands after deleting open underpasses are the connected components obtained by joining \(b,d\) at every crossing, retaining separate components through different underpasses. Therefore our actual arc index \(0,\ldots,n-1\) from the sorted representatives of that union calculation is a genuine diagram strand label, not a formal vertex of a different knot graph. Let \((u_j,o_j,v_j)\) denote the resulting genuine three strand labels at each crossing \(j\). Seed indices carry distinct integer colors. At every recorded step exactly one new understrand is given the color of the already colored adjacent understrand, with the actual overstrand already colored too. No equation with a separate knot group element or new projection is substituted for this actual crossing move.

The exact output uses the following four actual positive knot PD inputs and gives these seed sets:
\[
\begin{array}{c|c|l}
K&k& \text{initial actual seed labels (zero based)}\\\hline
7_7&2&0,3\\
10_{136}&3&0,1,3\\
11n_1&3&0,2,6\\
13n_{62}&3&0,1,6.
\end{array}
\]
For clarity, the complete \(13n_{62}\) crossing-order register is
\[
\begin{array}{c|c|c|c}
j&\text{new under}&\text{previous under}&\text{over}\\\hline
0&2&1&0\\
4&7&6&2\\
5&3&2&7\\
8&8&7&0\\
9&12&0&8\\
10&9&8&12\\
11&11&12&9\\
12&10&9&11\\
2&4&3&1\\
3&5&4&2
\end{array}
\]
Beginning at \(\{0,1,6\}\), each new label is fresh and both indicated older labels have acquired colors. All 13 actual strands are reached. The remaining three unused crossing indices are not necessary, and their presence does not invalidate a successful coloring. This is a direct certificate of an actual embedding with at most three maxima by the primary theorem.

The exact five compact files, with prefix
\(\texttt{poincare-r03-actual-four-genus-two-fibered-ihs-positive-knot-pd-bridge-witness-}\), are:
* \(\texttt{cases.jsonl}\) @02:19:12.649929Z, 1196 B.
* \(\texttt{replay.js}\) @02:19:14.677362Z, 1611 B.
* \(\texttt{output.jsonl}\) @02:19:16.772454Z, 867 B, four exact rows.
* \(\texttt{independent-check.py}\) @02:19:18.697010Z, 1681 B.
* \(\texttt{independent-output.jsonl}\) @02:19:20.670688Z, 362 B, four exact rows.
Invoke the V8 script with the literal CASES JSONL and a console collector; concatenate its output with newlines. The Python checker receives one JSON object with cases equal to the parsed four input rows and witness equal to the parsed four V8 output rows. It uses the actual graph-component sets rather than the DSU union representative ordering, independently verifies the bijection between graph components and the literal output indices, verifies distinct seed colors, every actual recorded move including its distinct current colored/uncolored underpasses, and the complete resulting color assignment. It is an independent certificate checker, not a claimed second full search of all seed sets. Only the upper bound, not minimality, is needed. These checks establish
\[
 \beta(7_7)\le2,\qquad
 \beta(10_{136}),\ \beta(11n_1),\ \beta(13n_{62})\le3 .
\]

Use a genuine bridge splitting of the indicated lower knot into two jointly trivial \(b\)-string tangles, \(b\le3\). The actual boundary sphere minus its endpoints maps onto the ordinary fundamental group of each actual trivial tangle exterior, because real boundary meridians give the complete free meridian system of the product trivial tangle (one real meridian per string). The whole lower knot-group pushout is consequently generated by the image of this genuine boundary group: both tangle groups are generated by it. Its actual Fox \(S_3\) image is transitive. Thus the simple degree-three branched inverse of each tangle is connected. Choose an actual jointly trivial product model \(D^2\times I\) with \(b\) fixed vertical branch strings; the real simple inverse is the product of its connected degree-three branched disk surface with \(I\). Its Euler characteristic is \(3-b\). This oriented compact connected disk cover has nonempty boundary, so for \(b=2\) it is the genuine disk and for \(b=3\) the genuine annulus. The transitive case with \(b=1\) cannot occur because the true tangle meridian subgroup would be cyclic order two. The upper two banks are therefore actual known balls or actual known solid tori, both via their explicit product descriptions.

For the former their gluing is the known \(S^3\). In the latter case, the actual genus-one gluing of the known solid tori has a genuine meridian intersection determinant whose absolute value is the order of \(H_1(Q)\) when finite; this is the Mayer–Vietoris presentation from the two actual meridian slopes. Since in the four designated cases \(H_1(Q)=0\), the meridian intersection determinant is \(\pm1\). The two primitive slopes on the true interface torus are a unimodular basis. Use ordinary meridian-preserving homeomorphisms extending over each true solid torus to put this gluing into the usual meridian-longitude exchange for the standard known \(S^3\). The elementary extension is obtained by composition of genuine torus meridian Dehn twists (extending across the meridian disks) and allowable sign reversals. This establishes \(Q\cong S^3\) directly from the real trivial-tangle product banks for all four controls. It does not use simple connectedness plus a general source-recognition conjecture, nor a claimed arbitrary genus-two Heegaard recognition. In particular the new \(13n_{62}\) source is actually known, independently of the full \(JR\) group calculation.

## 4. Scope of the combined extension

With the exact earlier through-twelve table, the combined selected count is 21 of the official genus-two fibered rows with determinant divisible by three, with 42 independent nonconstant normalized color orbits. Only four actual irregular sources are IHS. The three earlier cases \(7_7,10_{136},11n_1\) and new \(13n_{62}\) are known spheres with true disk-bounding ramified knots; the known-sphere results now have independent direct PD bridge witnesses. The earlier exact \(7_7\) marked symmetric Hopf-chain page is unaffected. The new lower knot has determinant nine. We make no determination of its actual relative hyperelliptic page class here: its known source sphere and disk result need no relative page symmetry.

The two additional zero-surgery veto representatives augment the eight prior named representatives, without asserting pairwise distinct classes. The finite survey does not prove a bound on crossing number of the lower knot of any arbitrary hypothetical source, does not construct a same-source fibered genus-two normalization, and does not identify a marked projection with these finite diagrams without a genuine equality of lower knot type or oriented zero-surgery where the latter criterion applies. \(\square\)
