# R169: exact Lorentz recognition of a fixed 27-wire book table

This is an exact test and rigidity statement for a specified literal Euclidean-book distance table on eight distinct labels. It does not claim a new 27-wire example, general spectral realization, or sufficiency of the balanced cut minors alone. It incorporates the geometric fixed-book proposal in the 04:55 UTC research note, checked here against the hypotheses of the no-five-collinear result R157d.

## Anchored iff test

Take a triple \(T\) whose three book distances have strict triangle inequalities, and require that all wires incident to \(T\) are retained. Let \(A=(\cosh d_{\rm book}(a,b))_{a,b\in T}\), diagonal 1, using the Lorentz form \([u,v]=u_0v_0-u_1v_1-u_2v_2\). The strict positive hyperbolic side lengths give an actual noncollinear triangle of future unit vectors: fix one angle by the hyperbolic cosine law, whose cosine is in \((-1,1)\) by the strict triangle inequalities. The three vectors are independent, so their Gram \(A\) is invertible of signature \((1,2)\) (in particular \(\det A>0\)).

For each of the five remaining labels \(i\), let \(b_i\) be the vector of its three cosh book feeds to \(T\). The only candidate Lorentz vector with these products is the linear combination of anchor vectors with coefficients \(A^{-1}b_i\). Therefore the exact conditions are:

* The five diagonal values \(b_i^{\mathsf T}A^{-1}b_i\) each equal 1. The resulting unit vectors are future, since their product with the first future unit anchor is a positive cosh. Equivalently move that anchor to \((1,0,0)\) to see the positive time coordinate.
* Every reconstructed exterior off-diagonal value \(b_i^{\mathsf T}A^{-1}b_j\) is strictly bigger than 1, to ensure distinct hyperbolic labels. The anchor feeds and anchor triangle already ensure all other distinctness. 
* Among the ten exterior off-diagonal values, at most one differs from the corresponding \(\cosh d_{\rm book}(i,j)\). For a preassigned omitted edge, all the other nine must equal exactly. If all ten agree it is an exact 28 table; otherwise the computed cosh on the one discrepant edge specifies its unique value in the anchored hyperbolic table.

These conditions are necessary by Lorentz coordinates and sufficient by building the five vectors just described. No independent hyperbolic placement or per-edge selection is needed. Multiplying by the positive \(\det A\) and using \(\operatorname{adj}(A)\) removes division, including in the strict off-diagonal tests. An interval enclosure containing equality is not proof of equality; an existence claim still needs a shared exact, analytic, or certified interval zero.

For any noncollinear hyperbolic realization matching at least 27, there is a triple \(T\) to which the test applies. Exclude the endpoints of the sole omission (or pad by arbitrary endpoints if all agree); at least six labels remain whose every incident wire agrees. By R157d a noncollinear eight-label hyperbolic configuration agreeing with a literal book on at least 26 distances has no five collinear marks. These six cannot all lie on one hyperbolic line, so some three have strict triangle inequalities. Testing all 56 book triples is therefore complete; only nondegenerate triples are tried and one may reject any reconstructed discrepancy incident to the chosen triple by its construction.

## The viable single omission is unique for the fixed book

Suppose two noncollinear labeled hyperbolic configurations each match the same fixed book table on at least 27 wires. Delete the union of their at most two discrepant edges. The configurations agree on every remaining wire. There are at least four labels incident to neither deleted edge; call them untouched.

If three untouched anchors are noncollinear, their common distances allow a labeled hyperbolic isometry aligning them. All other vectors have the same three feeds to them and hence are equal by independence, so the full labeled configurations coincide up to that isometry.

Otherwise all untouched labels are collinear (each triangle degenerates, so fixed distinct two-anchor line contains them). R157d applies separately to both configurations and prohibits at least five collinear labels, so exactly four labels are untouched and all four other labels are off this common anchor line in both configurations. Align two labeled anchors. Every other untouched point is then fixed on that line (or solve the same two feed equations). For an off-line site, the distances to these same two anchors fix its axial position and unsigned perpendicular Fermi height: equivalently the two Lorentz feed equations determine \(u_0,u_1\) in line coordinates, and the unit equation fixes \(|u_2|>0\). This leaves one reflection sign per off-line label. On any agreed pair of these labels, its Lorentz product determines their relative signs because the nonzero signed \(u_2u_2'\) term is the only ambiguity. Their agreed graph contains \(K_4\) minus at most two edges, hence is connected. Thus all signs in one configuration agree with those in the other up to one overall reflection in the anchor line. This gives the same full labeled table again.

Therefore either the fixed book table is exactly hyperbolic, or **at most one true omitted edge** has a noncollinear hyperbolic completion. Indeed a common full table agreeing outside two different sole discrepancies would agree everywhere. Neither uniqueness nor the anchored complement asserts existence of a 27-table on any book, and different book tables can have different masks.

## Search use

For a fixed book-coordinate family, after gauge fixing, the constructive equations consist of five exterior unit norms and nine exterior cosh equalities for a declared exterior omission; the anchor/feeds are automatic. The ten strict exterior \(>1\) comparisons and book occupancy remain separate checks. This direct reconstruction provides a sufficiency complement to R167's necessary balanced-cut minors and is valid regardless of page counts or spine assignments. The Dreamer replay of the audited R166 fixed 26 table is a negative control for 27, not a new exhibited witness.
