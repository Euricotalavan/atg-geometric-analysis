# The actual bounded-peripheral joint regluing kernel can retain the exact finite representation census of every bounded-degree intermediate cover and its marked Dehn fillings

**R656 — finite second-level census by true covering subgroups and wreath induction.** Supply an actual oriented simple threefold branched presentation \(p:Q\to S^3\) of an integral homology sphere, with its actual lower knot \(K\), ramified elevation \(R\), singleton elevation \(J\), and actual lower bridge presentation. Supply an integer \(d\ge1\), any finite list \(\mathscr B\) of finite lower target groups, and any finite list \(\mathscr F\) of finite target groups in which one wants representations of intermediate covering groups. The list \(\mathscr F\) is allowed to be all groups of order at most any supplied bound. All lists and the degree bound are fixed before the genuine bridge enlargement. 

Use the [actual bounded finite joint census theorem](poincare-r03-every-actual-ramified-marked-simple-threefold-presentation-has-a-common-pseudo-anosov-regluing-kernel-preserving-any-supplied-finite-quotient-census-and-all-its-combined-intermediate-cover-linking-registers.md) @21:56:31.686944Z and the [actual marked peripheral equality theorem](poincare-r03-the-actual-bounded-finite-joint-regluing-kernel-can-also-retain-the-entire-marked-peripheral-representations-and-all-intermediate-cusp-and-branch-core-degrees.md) @22:03:07.294991Z. Retain every actual hypothesis and common based seam marking of those theorems.

There is a genuine bridge enlargement, preserving the original projection before the regluing, and an infinite normal subgroup of the resulting actual finite-index pure liftable subgroup, containing pseudo-Anosovs, such that every genuine regluing in that subgroup retains the same oriented source, ramified marking and signed elevation linking, all earlier combined-cover homology/Alexander/linking registers for the enlarged finite list specified below, and has the following additional properties.

1. For every genuine connected ordinary cover of the original lower exterior of degree at most \(d\), there is a corresponding actual connected ordinary cover of the new lower exterior, matched by the literal based seam permutation representation with all sheet labels. All such original and new actual covers are accounted for, including nonnormal covers. For every \(F\in\mathscr F\) there is an exact bijection between the full sets of based homomorphisms of the two actual covering groups into \(F\), by their restrictions to their common based covering seam. The exact image subgroups, target conjugation, surjectivity, and actual base-sheet relabelings are respected.
2. This bijection retains the values on **every actual covered peripheral lattice loop**, with the common oriented \((\mu,\lambda)\) downstairs coordinates, base-sheet labels and common access choices prescribed below. Consequently the complete same finite-target representation census also agrees for the actual closed branched completions of these covers, and more generally for any supplied matching marked peripheral Dehn filling slopes on any subset of the actual covered boundary tori. This includes the actual upper simple threefold source when its given degree is within the bound, and all the other genuine upper groups, not just the lower knot group.
3. These identifications commute with restriction along actual intermediate inclusions, up to simultaneous basepoint conjugacy when one changes base sheets. Thus the finite subgroup and finite representation diagram of every actual ordinary covering tower of total degree at most \(d\) is matched, even when intermediate maps or the total cover are nonnormal. The actual canonical branch completions and their tower maps are matched as marked covering representations and local degree data. If two adjacent completions are connected by an unbranched cover, this property is retained; it is not assumed for an arbitrary tower.
4. In particular, by applying the exact high-distance normal-kernel construction of the earlier marked peripheral theorem to this enlarged finite list, such a finite tower census can coexist with the earlier actual lower and fully ramified regular upper distance conclusions, with the per-fixed-cover eventual thresholds of that construction. No high-distance claim for arbitrary nonnormal intermediate covers follows here.

These are exact **bounded** representation and genuine covering-diagram statements. They do not assert that the old and new infinite groups are isomorphic, that the same modification preserves the whole profinite completion, that arbitrary fixed infinite towers are retained, or that their actual marked filling manifolds are homeomorphic. The slope-filling assertion is about their finite representations, not the linking forms of arbitrary extra fillings. We do not use any recognition theorem for the original source.

## 1. The required finite list is formed downstairs before any change

For each \(1\le m\le d\) and each \(F\in\mathscr F\), put
\[
               W(F,m)=F^m\rtimes S_m ,
\tag{1}
\]
the actual finite monomial permutation group, with the usual action of \(S_m\) permuting the \(m\) factors. Its elements can equivalently be represented by maps of the set \([m]\times F\) of the form
\[
                    (j,u)\longmapsto(\sigma j,c_j u),
\tag{2}
\]
where \(\sigma\in S_m\) and \(c_j\in F\). This convention uses the source-block index \(j\); composition is the ordinary composition of the displayed maps. The projection \(W(F,m)\to S_m\) retains \(\sigma\). In the degenerate case of the trivial group \(F\), this is simply \(S_m\).

Supply the following finite list of downstairs targets to the two exact preceding theorems:
\[
 \mathscr B'=\mathscr B
     \ \cup\ \{S_m:1\le m\le d\}
     \ \cup\ \{W(F,m):F\in\mathscr F,\ 1\le m\le d\}.
\tag{3}
\]
This is a list of finite groups determined solely by the initial finite choices. In particular there is no circular enumeration of homomorphisms of a seam group whose rank has not yet been chosen.

Let \(G\) be the actual original based lower knot exterior group. The earlier theorem constructs \(F_*\) as the **genuine finite joint image** of the actual original threefold monodromy and all actual original based maps from \(G\) to the targets in (3). It chooses the actual original positive meridian character \(\chi\), actual combined quotient \(\gamma=(\chi,\theta)\) onto \(\widetilde{\mathcal G}\le\mathbb Z\times F_*\), and then enlarges the genuine bridge presentation to size at least \(4|F_*|+1\) without changing the projection. The earlier peripheral improvement gives a single infinite normal pseudo-Anosov-containing subgroup \(G_*^\partial\) in the resulting actual finite-index pure liftable subgroup. We use this very subgroup, with (3) supplied, not a new unstated assumption on a previous smaller finite list.

Write \(\Pi=\pi_1(P)\) for the genuinely punctured seam after this bridge enlargement. For a genuine \(f\in G_*^\partial\), let \(G'\) denote the actual new lower knot group. Both actual inclusion maps \(q:\Pi\to G\) and \(q':\Pi\to G'\) are onto. In the notation of the old same-bank proof these are the two literal quotients with respective normal closures of \(N_A,N_B\) and \(N_A,f_*^{-1}N_B\). We use the two exact already established assertions:

* For every \(T\in\mathscr B'\), the two restriction embeddings into \(\operatorname{Hom}(\Pi,T)\) have identical images. This applies to **all** based representations, not just epimorphisms.
* With the actual common fixed-bank access to the peripheral basepoint, the corresponding based representations \(\psi:G\to T,\psi':G'\to T\) satisfy
\[
           \psi(\mu)=\psi'(\mu'),\qquad
           \psi(\lambda)=\psi'(\lambda').
\tag{4}
\]
Here \(\mu,\mu'\) are the true positive meridians, and \(\lambda,\lambda'\) the actual preferred longitudes in their respective exteriors, not words chosen by identifying their infinite groups.

Indeed the previous theorem obtains (4) by the actual combined infinite-character component/cuff transport, which eliminates any longitude ambiguity by a meridian power. Thus (4) is a **based** equality in a single target with the common chosen access, not simply two independent conjugacies of the meridian and longitude. This exact distinction will matter when evaluating lifted peripheral words.

## 2. Every actual degree-\(m\) covering group inherits the entire finite census

Fix \(1\le m\le d\), and a genuine based transitive ordinary-cover permutation representation
\[
                    \rho:G\longrightarrow S_m .
\]
No regularity is assumed. By (3) and §1 there is a unique corresponding based representation \(\rho':G'\to S_m\) with \(\rho q=\rho'q'\); these have the same actual image and hence are both transitive. Conversely every actual new transitive representation in this degree occurs this way.

Mark any one sheet \(i\in[m]\). The actual fundamental groups of the respective connected ordinary covers, based at that sheet above the chosen downstairs basepoint, identify by ordinary covering theory with the stabilizer subgroups
\[
 H=\rho^{-1}\operatorname{Stab}(i)\le G,\qquad
 H'=(\rho')^{-1}\operatorname{Stab}(i)\le G'.
\tag{5}
\]
The old and new based **seam-covering** groups are literally the same subgroup
\[
                   \Pi_i=(\rho q)^{-1}\operatorname{Stab}(i)\le\Pi .
\tag{6}
\]
In fact the actual covered seam is connected, since \(\Pi\to G\) is onto and its image action is transitive; likewise the corresponding actual new seam and both covered banks are connected. The two maps \(q_i:\Pi_i\to H\) and \(q_i':\Pi_i\to H'\) in (6) are onto: for any given \(h\) in a stabilizer, its preimage under the surjective full seam map lies in that same stabilizer preimage. Thus restriction from an actual covering group into \(\operatorname{Hom}(\Pi_i,F)\) is injective.

Here is the other inclusion, and the whole reason for the wreath targets in (3). Choose elements \(r_j\in\Pi\) with
\[
               (\rho q)(r_j)i=j,\qquad r_i=1 .
\]
They exist by the actual transitivity of the common seam action. Use \(q(r_j),q'(r_j)\) as the corresponding downstairs words whenever working in \(G,G'\). In particular no claim of a bijection between other words of the two infinite groups is made.

For any actual based homomorphism \(\eta:H\to F\), define an induced homomorphism
\(\widehat\eta:G\to W(F,m)\) by its action
\[
 (j,u)\stackrel{\widehat\eta(g)}{\longmapsto}
 \left(\rho(g)j,\
 \eta\big(q(r_{\rho(g)j})^{-1}gq(r_j)\big)\,u\right).
\tag{7}
\]
The displayed argument of \(\eta\) fixes sheet \(i\), so lies in \(H\). This is a homomorphism: the argument for \(gh\) equals the product of the argument for \(g\) at sheet \(\rho(h)j\) and the argument for \(h\) at sheet \(j\); the intervening \(q(r_{\rho(h)j})\) factors cancel. Formula (2) then gives exactly composition of the maps in (7). Its projection to \(S_m\) is \(\rho\). Its action on the marked block \(i\) for \(g\in H\) has multiplier \(\eta(g)\), since \(r_i=1\).

Conversely any homomorphism \(\Xi:G\to W(F,m)\) whose permutation projection is \(\rho\) induces a homomorphism \(H\to F\) by its multiplier on the marked block \(i\). This follows just by composing two maps preserving that block. We do not require the induced wreath construction to give all such wreath lifts uniquely, nor make any gauge choices in order to count them.

Apply §1 to the actual target \(W(F,m)\). The unique matching based wreath representation \(\widehat\eta':G'\to W(F,m)\) agrees on \(\Pi\) with (7). Its permutation projection is exactly \(\rho'\): both agree on the common surjective seam. Retrieve \(\eta':H'\to F\) from its marked block \(i\). For every \(x\in\Pi_i\) the two induced marked-block actions on the **same** pair \((i,u)\) are identical. Therefore
\[
                         \eta q_i=\eta'q_i'.
\tag{8}
\]
Conversely start with any \(\eta':H'\to F\) and construct its wreath representation by the counterpart of (7), using \(q'(r_j)\). The same comparison in the reverse direction gives an old map having the same restriction. This proves the exact equality of the two subsets of \(\operatorname{Hom}(\Pi_i,F)\), and their restrictions are injective. In particular (8) uniquely specifies the matching, independently of auxiliary wreath lifts or the chosen \(r_j\).

Target conjugations act on the common subset by the same conjugation and the image subgroup of either map is precisely the image of its common restriction to the surjective seam. So all maps, images, epimorphism counts, and conjugacy classes are retained. If one chooses another marked sheet \(j\), conjugation by the appropriate genuine access word \(r_j\) identifies the two stabilizer subgroups, using the same conjugation on their respective common seam subgroups. Thus these identifications comport with base-sheet changes. They also comport with relabeling an ordinary cover by permutation conjugation, since (6) is expressed in the actual action with its corresponding marked sheet. No artificial chosen isomorphism \(H\cong H'\) is needed.

## 3. The actual covered peripheral values and filled-group census

We verify more than equality on a seam subgroup abstractly. Keep the common oriented actual based downstairs peripheral pair in (4). A boundary torus component of the ordinary cover (5) is specified by an orbit of the actual subgroup
\(\langle\rho(\mu),\rho(\lambda)\rangle\) on the \(m\) sheets. This subgroup and its orbit partition agree in the new actual cover by (4) for \(T=S_m\).

Choose one sheet \(j\) in the orbit, and use the genuine access path representing \(r_j\) on the common seam followed by the fixed actual peripheral basepoint access downstairs. This is an access to the corresponding upper peripheral torus from the marked base sheet \(i\). The actual covered boundary torus group in the downstairs oriented \((\mu,\lambda)\) coordinates is the finite-index integral lattice
\[
       \mathcal L_j=
        \{(a,b)\in\mathbb Z^2:\rho(\mu)^a\rho(\lambda)^b j=j\}.
\tag{9}
\]
The same lattice is obtained in the new cover by (4). A different sheet in that peripheral orbit gives the same lattice, because the two peripheral permutations commute. At the fixed choice \(j\) one obtains the actual based loop represented in \(H\) by
\[
       q(r_j)^{-1}\mu^a\lambda^bq(r_j)
                 \quad ((a,b)\in\mathcal L_j).
\tag{10}
\]
The convention for multiplication uses the left action of (2): the right-hand access sends \(i\) to \(j\), the peripheral word returns \(j\) to itself, and the left-hand inverse access restores \(i\). Formula (10) is the genuine lift of a peripheral torus loop with this access; it does not assert peripheral-group injectivity into the exterior group. In particular it remains legitimate in a lower unknot. In the corresponding new cover replace the actual meridian and longitude by \(\mu',\lambda'\), and \(q\) by \(q'\).

These two elements have equal images under the corresponding actual \(\eta,\eta'\) of §2. Indeed their values can be computed by the action of the respective wreath representation on its marked block. The actual \(\widehat\eta\) and \(\widehat\eta'\) agree on the chosen actual seam access word \(r_j\), and by (4) for \(T=W(F,m)\) agree on **both** of their actual peripheral generators. Hence the wreath values of the entire two based words (10) agree. They both preserve the block \(i\), and their multipliers on it are exactly the required values. This proves simultaneous equality for every lattice element in (9) and every boundary torus, using one common family of real access paths. Different choices of access conjugate the marked loop in the ordinary covering group and give the corresponding conjugations through (8) whenever made using the common seam changes.

To pass to the true branched completion, at each actual orbit component the transverse primitive filling meridian is exactly \((m_j,0)\), where
\[
              m_j=\min\{a>0:(a,0)\in\mathcal L_j\}.
\tag{11}
\]
Its longitudinal core degree is the positive generator of the second-coordinate projection of \(\mathcal L_j\). These are the actual radial branched-solid-torus completions of the old peripheral theorem, including transverse degree one. The group of this actual closed branched completion is the quotient of \(H\) by the normal closure of these true accessed filling meridians (10), one for each actual boundary torus. This is simply van Kampen on the solid-torus attachments. The same statement holds for \(H'\) with the corresponding genuine primitive slopes. Since the maps to every \(F\in\mathscr F\) agree in value on these loops, they kill the specified normal closure simultaneously. Thus the exact subsets (8) that extend over the actual closed completions agree. A based representation of the filled group is determined by its restriction to \(H\), and likewise for \(H'\), so this gives the claimed exact filled-group census. The same image and conjugation comparisons persist.

The argument actually works for any matching arbitrary primitive slopes in the indicated actual lattices, chosen separately on any subset of the actual boundary torus components. Their corresponding loop values agree by §3. Dehn filling with those actual slopes likewise kills exactly their normal closure. The argument has no requirement that these extra slopes be genuine meridians of a branched covering, but does not conclude anything about their linking forms beyond the previously established genuine branched completions. In particular the simultaneous claim holds for the complete family of all **marked slope choices** after the finite degree and target bounds have been fixed. This is not an unbounded-target claim.

## 4. Natural finite tower restrictions, degrees and scope

For clarity consider based connected ordinary covers with total downstairs degrees at most \(d\). Such an actual tower is a finite chain of finite-index stabilizer subgroups of \(G\),
\[
                         H_2\le H_1\le G ,
\]
or a longer analogous chain, with compatible marked sheets. Every \(H_a\) with total index at most \(d\) is the stabilizer of a genuine transitive action on its cosets, one of the targets already in (3), including all genuine nonnormal cases. The common preimages \(q^{-1}(H_a)\) in \(\Pi\) give exact based subgroup labels. The corresponding new \(H_a'\le G'\) have precisely the same preimages because the matched permutation actions agree on \(\Pi\). Hence subgroup inclusions are preserved in both directions: inclusion is equivalent to inclusion of these preimages under a surjection. Conversely the same correspondence accounts for every new chain. Compatible maps of marked coset actions are also retained, since a permutation-equivariant map is equivariant for the image of the common seam if and only if it is equivariant for the entire original or new group.

Now the restriction of homomorphisms from \(H_1\) to \(H_2\) commutes with the bijections of §2. Both sides restrict to exactly the same common preimage \(q^{-1}(H_2)\), and injectivity of restriction to that subgroup's surjective seam proves equality. This works for every supplied \(F\), for conjugations by common access words, and with all repetitions in a longer tower. It is naturality of these finite *representation sets*, not a homomorphism between the original and new infinite groups.

All these actual subgroups arise as respective finite intermediate covers of the single genuine joint ordinary cover from §1. For any of them this follows by factoring its matched \(S_m\) action through the actual joint quotient and taking the marked stabilizer preimage. Thus all the previously established combined intermediate-cover homology and genuine closed torsion-linking comparisons apply simultaneously. The correspondence also identifies all the actual peripheral orbit maps in a tower, since they are computed by its genuine marked coset maps and the common meridian/longitude values. At any boundary orbit the relative torus degree and relative longitudinal and transverse multiplicities are computed from the same genuine inclusion of the respective finite-index lattices (9). The relative transverse factor is the quotient of the genuine positive meridian degrees (11), and extends across the actual radial disks. Therefore the ordinary maps extend to the corresponding genuine branched tower maps with exactly the same transverse/core degree data. Such a map between adjacent completed manifolds is unbranched exactly when its transverse factor is one at every filled core; away from those cores it was already an ordinary cover. This criterion agrees by (11). We have not assumed that every tower has this property.

For naturality of the finite census along the branched-completed tower homomorphisms, the subgroup inclusion gives the ordinary covering map on the chosen based groups. A genuine filling meridian of the higher cover maps to a positive multiple of that of the lower cover on the specified torus, by their actual lattice inclusion. Thus this inclusion descends to a homomorphism of the actual filled quotient groups. It need not be injective for a branched map. Restricting representations along this actual homomorphism agrees with the ordinary restriction on the pre-fill groups, since the exact quotient maps are onto. Hence the previous naturality also holds for the matched filled representation sets.

Finally the key finite list (3) was chosen before genuine bridge enlargement. The earlier actual normal-kernel and high-distance theorems apply with that list. In the latter construction use the genuine universal lower pants-open witness and common normal peripheral subgroup for precisely the enlarged list; its conclusions concern the actual lower and each supplied fully ramified regular finite layer with meridian order at least two, with thresholds allowed to depend on the fixed layer. No uniform threshold over all degrees and no arbitrary nonnormal upper distance comparison is added here. The present theorem gives additional finite group census compatible with those conclusions because all its exact comparisons hold for **every** regluing in the very same normal peripheral subgroup. The actual ramified marking and signed linking are those of the earlier source-preserving subgroup, not inferred from finite representations.

The finite bound cannot be silently removed: list (3) has wreath targets of orders \(|F|^m m!\), and the joint image and genuine bridge-size lower bound depend on that finite list. We have proved a common marked finite tower census only for the explicitly supplied target and degree bounds. \(\square\)
