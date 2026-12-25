# The actual rank-one bent projection zero grades form one interval and their other one-sided types are ordered

## 1. Actual statement and elementary register

Supply an actual oriented integral homology sphere of framed instanton rank one, and an actual positive-genus knot with irreducible compact exterior. In either real Li–Ye orientation use the actual middle bent grades in integer order, of length a=2g−1, and the two genuine homological projections π^- and π^+ of each grade to the corresponding one-dimensional target groups. In the genuine negative-surgery cone the minus projection of source slot i targets slot i and its plus projection targets i+u (u>0). All scalar identifications following projection in this actual signed cone are isomorphisms. Define the five true types:

- O: both projections zero;
- P: only plus nonzero;
- M: only minus nonzero;
- D: both nonzero, with combined pair rank two;
- E: both nonzero, with combined pair rank one.

Let Z be the actual number of O grades. The [exact signed component law](poincare-r03-the-actual-signed-instanton-break-is-exactly-the-zero-projection-grade-count-in-one-physical-orientation.md) gives c_{u,v}=max(0,v Z−u) for every primitive u,v>0 in this orientation. Here c is the number of unanchored path components in the [genuine rank-one graph](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md), including isolated unanchored vertices, and is zero for the empty gap.

Then the actual grade word has the following form.
* If Z>0, all O grades occur in one nonempty consecutive interval of length Z. Every grade strictly before this interval is P,D, or E, and every grade strictly after it is M,D, or E.
* If Z=0, no M grade precedes a P grade. Equivalently, after disregarding the D and E grades, the remaining sequence has all its P grades before all its M grades.

In addition, in either orientation and at every actual primitive nonzero rational slope, **every unanchored component is an isolated vertex between two O slots**. In particular no unanchored nontrivial path with an E identification survives the actual gap cone. For Z=0 the gap map is surjective for every such slope. These are necessary consequences for real knot data, not a realization/sufficiency theorem for knots. The following proof also identifies exactly the formal path-count patterns compatible with the signed rank law, a purely combinatorial converse.

## 2. Necessity from actual integer surgery jumps

Use the translated middle rows indexed 0,…,a−1 when v=1; the true gap vertices at positive magnitude u≤a are u,…,a−1, as proved in the actual cone. Each gap vertex j has only two possible source columns: j−u (plus) and j (minus). If the type at i=j−u has zero plus projection and the type at j has zero minus projection then this true vertex receives no anchor or edge at all, regardless of all other projections. It is an isolated unanchored vertex. This argument uses actual integral slope u/1 (primitive automatically) and its actual middle map, not extra independently chosen grade indices.

Suppose Z>0 and the first and last O indices are i_0,j_0. If they are not all consecutive, then j_0−i_0≥Z. Set u=j_0−i_0, v=1. Here i_0≥0, j_0≤a−1, and u≥Z≥1, so j_0 is a genuine gap vertex. Its two sources are both O, making it isolated unanchored, but the actual component law says c_{u,1}=0. Thus the Z grades are consecutive.

If an M grade i occurs strictly before this O interval, take j=j_0. Then j−i≥Z, and choosing u=j−i,v=1 makes the gap vertex j isolated unanchored because the left M has plus zero and the right O has minus zero. The actual law again gives zero. If a P grade j occurs strictly after this interval, use i=i_0 instead. The left O has plus zero and the right P has minus zero, with the same contradiction. This proves the first claim, including cases when either or both of the outside sequences are empty.

If Z=0 and an M-grade i precedes a P-grade j, choose u=j−i≥1, v=1. The same genuine gap vertex is unanchored isolated while c_{u,1}=0. Thus all one-sided types have the asserted order with D and E ignored. There are no more restrictions asserted on those two both-nonzero types.

## 3. Formal converse and the actual nature of the surviving rows

For any primitive u,v>0 with u<va, the real middle source slots in the cone consist of v consecutive copies of each genuine middle grade. The target gap is their junction system: on each residue class modulo u the finite path of sources has consecutive steps of size u, and the target vertices are exactly its junctions, with first-minus and last-plus entries clipped. This is the actual path register from the preceding triangle and duplicate-column proof. P anchors the following existing junction, M anchors the preceding one, D anchors both, O does nothing. An E column with both junctions present joins them, and if exactly one is present anchors it. If neither is present there is no relation.

In each residue path delete its E source columns temporarily from the ordered list. An unanchored connected component of the junction graph must lie between two consecutive remaining non-E columns. In fact, interior E columns give a path of edges, so a component consists of all junctions between two non-E source columns, or an end segment before the first or after the last non-E source. A nonempty end segment made from E columns has a clipped endpoint E column and hence an anchor; the all-E case is anchored whenever any junction exists. If an end has no such columns then it has no junction at all. A path of just one source column has no junction. Thus any unanchored component comes from the indicated consecutive non-E endpoints, and it is unanchored exactly when the left endpoint lacks plus (O or M) and the right endpoint lacks minus (O or P). This includes adjacent non-E source columns, where the component is just their one intervening junction; a D endpoint supplies both existing individual anchors.

Now the grade pattern of §1 forbids any such pair except O followed by O: for Z>0, M can only be strictly after the O block, P only strictly before it, while for Z=0, M cannot precede P. Repeating each grade v times preserves this order. The O slots if any form one uninterrupted interval of length vZ. Any two consecutive non-E O endpoints along a residue path must be consecutive source slots on that path as well: every slot strictly between them in the full interval is also O, so there can be no intervening E. Therefore every surviving component is exactly one isolated gap junction between two O source slots at distance u. Its count is max(0,vZ−u), since these are exactly the pairs of integer positions in the single interval of length vZ with positive difference u. The true gap is empty when u≥va; as Z≤a the formula stays zero. This establishes the actual isolated-row assertion and, conversely, the formal sufficiency of the pattern in §1 for precisely that path-component law under the stated five-type register. The converse does not construct a knot, normalize scalar bypass maps, or assert that every formal grade pattern is realized by actual instanton homology.

No finite enumeration is needed for either direction.