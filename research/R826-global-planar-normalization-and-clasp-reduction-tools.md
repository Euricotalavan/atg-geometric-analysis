# R826 — Global planar normalization and clasp reduction tools

**Parent:** [R825](R825-portable-genus-three-recognition-and-unit-surgery.md), commit b7d2ee554bbe380ec842b1e68be3b8dd30f58f9e.

**Status:** Five independently cross-reviewed analytic proofs. These results are organized around a global source-preserving route and explicitly distinguish real geometric operations from unproved forcing. No new Lean proof or independent Poincaré proof is asserted.

## 1. Global rational planar presentation

An arbitrary closed orientable three-manifold admits a genuine planar open book (González-Acuña). Enlarge the class to actual planar mapping tori with arbitrary primitive Dehn caps and minimize the number of boundary components for a fixed irreducible simply connected source. A genuine reducing curve sweeps out a separating torus, and simple connectivity gives an actual boundary compressor. Its real punctured-solid-torus collar and the source's irreducibility allow a strictly smaller same-source presentation in this enlarged class. A pure periodic mapping class or small page has the specified elementary genus-one/Seifert recognition. Consequently any nonstandard irreducible simply connected source has a minimum presentation with pseudo-Anosov monodromy and known finite-volume hyperbolic interior; none of its actual caps is meridional along a page rim. This does not rule out all such hyperbolic fillings or imply that an ordinary minimum book has the same properties.

## 2. Weighted extraction and the ordered clasp criterion

A finite supplied singular disk register with bounded geometric crossings of disjoint marked curves admits an embedded disk register with no larger budget, normally covering the prescribed kernel classes. In particular a signed single-crossing singular disk yields a genuine single-crossing disk, and supplied signed coordinate-unit disks can be extracted simultaneously. The proof uses Meeks–Yau's short normal-generating geodesics and an actual stretched-collar metric, not merely the word length of a singular loop.

This provides a precise replacement for the delicate final loop extraction in Rêgo's 1988 ordered trivial-clasp criterion. The local actual regular homotopies of the maximal clasp supply the required one geometric intersection, and the real two-handle transfer retains the other singular maps. The other hypotheses (relative triviality of the clasp arcs, geometric ordering, and control of base intersections) remain necessary for this argument. It does not prove termination of the tagging process.

## 3. Same-source leaf deletion and exact signed graph constraint

Use Rêgo's genuine planar open book with embedded spanning disks having only disjoint clasp intersections. A disk with only one physical puncture by another binding admits an actual meridian-pattern split: Stallings fibering of the surviving exterior gives a genuine smaller ordinary planar book of the SAME source, retaining the other disks. Thus a minimum of this class is leaf-free.

For any actual planar binding, the page-framed surgery linking matrix is the signed clasp Laplacian, with all principal cofactors units. The actual full page caps give known S²×S¹; any omission gives known S³ after the remaining original meridian cap. The signed spanning-tree formula implies the genuine graph is connected and any leaf-free minimum has a mixed-sign cycle. A three-Hopf-fibre example in known S³ shows that these algebraic constraints alone do not guarantee a signed unit vertex or a geometric leaf.

## 4. Forced smoothing compression versus actual graph descent

The literal oriented clasp smoothing of the supplied disk complex is a connected Seifert surface of genus the graph cycle rank. Its actual inclusion into the binding exterior lifts to the fibre product cover, induces a degree-one map onto the page, and is onto the actual fibre group. The full compression process retains all binding boundaries on a single planar terminal component, with exactly as many nonseparating compressions as the original graph cycle rank. The genuine Hopf triangle in the previous note shows why this cannot be interpreted as a clasp-cycle decrease for an unchanged binding: its three nonzero pairwise linking numbers persist under any fixed-binding disk replacement. Converting compression to a legitimate same-source binding or surgery move remains a global forcing target.

## Notes
- [Global minimum rational planar page](atg_r828_every_actual_irreducible_simply_connected_source_has_a_minimum_rational_planar_page_presentation_whose_monodromy_is_pure_pseudo_anosov_and_whose_hyperbolic_exterior_has_no_page_meridional_cap_unless_the_source_is_standard.md)
- [Weighted normal-subgroup loop extraction and ordered clasp cancellation](atg_r828_a_genuine_finite_signed_or_normal_subgroup_weighted_singular_disk_register_has_a_disjoint_embedded_geometric_disk_register_with_no_larger_budget_and_repairs_the_ordered_clasp_cancellation.md)
- [Actual one-clasp leaf deletion](poincare-r03-an-actual-one-clasp-leaf-in-a-planar-binding-disk-complex-admits-a-genuine-same-source-planar-deletion-by-the-marked-meridional-pattern-and-stallings-fibering.md)
- [Signed clasp Laplacian of planar bindings](poincare-r03-every-actual-planar-clasp-binding-has-a-unimodular-signed-clasp-laplacian-and-a-leaf-free-minimum-must-have-a-mixed-sign-cycle.md)
- [Connectedness and actual smoothing genus reduction](atg_r828_the_actual_clasp_graph_of_every_planar_open_book_binding_is_connected_and_its_genuine_oriented_smoothing_has_a_forced_complete_genus_reduction_in_the_real_binding_exterior.md)

## Scope

The genuine ordinary planar page and the enlarged rational filling family are distinct. The existence of a legal terminating sequence of geometric clasp/tag or cap moves on every hypothetical nonstandard source is still open.
