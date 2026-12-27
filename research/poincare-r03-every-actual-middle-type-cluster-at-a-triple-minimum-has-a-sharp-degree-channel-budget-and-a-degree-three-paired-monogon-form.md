# Every actual middle type cluster at a triple minimum has a sharp degree-channel budget and a degree-three paired-monogon form

**R638 — actual local curvature on the resolved source tree.** Retain the genuine nonempty singular graph of the ramified-unknot projection in the actual irreducible-source fixed-\(p\) lexicographic minimum \((b,t,I)\), and its real type-circle resolution tree from the [source type-circle theorem](poincare-r03-the-actual-triple-source-type-circle-resolution-has-an-extreme-leaf-tree-and-excludes-middle-leaves-at-a-contact-minimum.md). Let \(H\) be one actual middle (label-two) cluster, \(d(H)\) its true number of boundary type circles (degree in that actual tree), and \(q_H\) the number of genuine old source-triple channels in that cluster. Then
\[
                         \boxed{0\le q_H\le2(d(H)-2),\qquad q_H\equiv0\pmod2.}
\tag{1}
\]
In particular no middle-cluster leaf is possible, a middle vertex of degree two has no channels, and every channel-bearing middle vertex has degree at least three. Summing over all the middle vertices gives
\[
             3t=\sum_H q_H\le 2\sum_H(d(H)-2)
                       =2(v_{\rm ext}-v_{\rm mid}-1),
\tag{2}
\]
where \(v_{\rm ext}\) is the actual number of extreme vertices of the genuine type tree and \(v_{\rm mid}\) its actual number of middle vertices.

There is a sharp genuine local description when equality occurs in (1) and \(q_H>0\): \(H\) is assembled from exactly \(q_H/2=d(H)-2\) actual normalized original label-two quadrilateral disks, joined by the \(q_H\) true corner channels. There is no other old face in this cluster. Those normalized disks need not have embedded closures before normalization.

In particular an actual degree-three middle cluster with any channels has the following **exact paired-monogon form**:
* \(q_H=2\), and \(H\) is the actual pants made from precisely one normalized original label-two quadrilateral disk by its two true channels at two distinct actual source triple preimages \(x,y\).
* The normalized quadrilateral's four corner occurrences are the two opposite label-two sectors at \(x\) and the two opposite label-two sectors at \(y\). Its two genuine k1 arcs join \(x\) to \(y\), with distinct target triple image endpoints. Its two genuine k0 arcs each join the two k0 half-rays at one of \(x,y\), respectively.
* The actual resolved \(H\) has one k1 boundary circle of corner weight two (running through \(x,y\)) and two k0 boundary circles each of weight one (at \(x\) and \(y\), respectively). These are all its actual type boundaries; none is an isolated old rim.
* Its k1 neighboring extreme face cannot be a leaf in the supplied true minimum, since that would be a branch-free genuine label-three disk digon. Each k0 neighboring extreme face has that true one-corner rim, but need not be a disk: it may have other rims. If such a neighbor is a leaf, it is a genuine old label-one disk monogon and its actual branch contact count is odd and positive.

This last local model supplies two actual one-corner low rims on the same middle cluster; it does not assert that the two neighboring faces are necessarily monogon disks, that their target chamber is spherical, or that one can remove the pair by an arbitrary slide.

## 1. Actual local curvature of the old middle faces

Every genuine old label-two face is branch-free on the punctured-source boundary: a genuine neighborhood of an actual branch value has at most one ordinary \(C\)-germ, whereas a label-two face has an adjacent higher count two. At the true minimum the [corrected self-ending/digon and disk-curvature theorem](poincare-r03-an-actual-ramified-unknot-triple-boundary-has-no-self-ending-through-arc-or-self-corner-digon-and-an-exact-disk-curvature-register.md), current @13:14:45.558606Z, states that every actual branch-free normalized disk face in the nonempty singular graph has at least four actual triple corner occurrences. Its actual hypotheses include the genuine physical digon removal, corner parity and terminal isolated-disk reduction. Every genuine nondisk normalized planar face here has at least one boundary component and Euler characteristic at most zero. Consequently for each old actual label-two face \(F\), with its true corner count \(c(F)\),
\[
                             4\chi(F)-c(F)\le0 .
\]

Let \(F_1,\ldots,F_a\) be the actual distinct carried old label-two normalized faces in the actual cluster \(H\). The channel theorem gives
\[
          \chi(H)=\sum_i\chi(F_i)-q_H,\qquad
          \sum_i c(F_i)=2q_H .
\tag{3}
\]
The first equation is the actual planar boundary-band Euler calculation. For the second, each true channel arises from one actual source triple preimage and uses exactly its two opposite genuine middle corner occurrences. Both are in the same resulting cluster; every old label-two corner lies on exactly one such actual channel and none is omitted or counted again. Thus (3) counts occurrences, even if two are at the same physical old source point or target vertex. The resolved cluster is a connected actual genus-zero surface with \(d(H)\) distinct boundary circles, so \(\chi(H)=2-d(H)\). It follows that
\[
 0\ \ge\ \sum_i(4\chi(F_i)-c(F_i))
     =4\chi(H)+2q_H=8-4d(H)+2q_H .
\]
This proves the upper bound in (1), with no topology inference from homology of an arbitrary bank. The nonnegative integer \(q_H\) counts the actual supplied channels. Its parity is even by the [type-tree signed contact-flow theorem](poincare-r03-the-actual-resolved-type-tree-carries-integral-singleton-contact-flow-supported-only-on-k0-edges.md): every channel contributes once to the k1 boundary corner count of this same middle cluster, and every actual k1 type circle has even corner count by the true spanning-chain linking parity.

The actual connected type tree has \(v_{\rm ext}+v_{\rm mid}-1\) edges, each incident to exactly one middle vertex. All actual channels are counted once among the middle vertices, and there are \(3t\) of them from the \(3t\) source triple preimages. Summing the proved bound yields (2). This is a genuine degree/branch-budget restriction, not an independent existence or finite bound on \(t\) from \(b\) alone.

## 2. Equality and the exact degree-three form

If equality occurs and \(q_H>0\), the nonpositive individual old-face contributions in the displayed curvature sum all vanish. Every old face in this cluster must have a genuine corner occurrence: the only joins producing a connected cluster of several old middle faces are its actual channels, and a face without any corner is incident to no channel. Such a cornerless face would be a different cluster, except for the case of a singleton cluster with no channels, contrary to \(q_H>0\). Thus each contribution zero has \(c(F_i)>0\). A nondisk has \(\chi\le0\) and would have strictly negative contribution. Each actual \(F_i\) is therefore a normalized disk with exactly four corner occurrences. The total in (3) gives \(4a=2q_H\), i.e. \(a=q_H/2=d(H)-2\). This proves the asserted equality roster without attaching any assumed type to the original source bank.

For \(d(H)=3\) and \(q_H>0\), (1) and evenness force \(q_H=2\), equality. Thus precisely one normalized old middle disk \(F\) with four corners is present, joined twice to itself by the two genuine channels. There are exactly two distinct old source triple preimage points \(x,y\) carrying these channels; at each of them both genuine opposite middle sectors belong to the same \(F\). Thus its normalized boundary uses exactly those four corner occurrences. This is a normalized quadrilateral disk, not an assertion that its pre-resolution closure was embedded at its repeated corners.

On a true label-two corner the two genuine old incident double rays have different k-types, so the quadrilateral's four normalized boundary arcs alternate k0 and k1 around its sole genuine rim. By the corrected self-ending theorem no actual k1 arc can begin and end at the same target triple, and hence its two genuine k1 arcs must connect \(x\) to \(y\), whose target images are distinct. Each of the actual source points \(x,y\) has the two adjacent k1 rays; in the type resolution they are genuinely paired to one another there. Therefore those two k1 arcs yield one genuine simple type circle with both corner occurrences \(x,y\). There are no additional isolated true type circles on this cluster: the only old face \(F\) is a disk with one boundary component, and that boundary is exactly its four corner-containing edge arcs. A carried isolated old rim would have been another boundary component of this normalized disk. Inserting the genuine local resolution channels only pairs the carried corner incidences, and introduces no new closed edge without any original arc. Thus every actual boundary circle of this cluster contains at least one of those genuine old corner occurrences.

The actual degree is three and there is precisely the one k1 circle; consequently the two other actual boundary circles are k0. Their total corner weight is two by the genuine channel count on that boundary type. Since neither is isolated, each has one true corner occurrence. Equivalently the two genuine k0 arcs close at \(x\) and \(y\) separately using the true corner pairing of the adjacent k0 rays there. This establishes the exact three-circle pants description. No change of projection is made here.

The true k1 neighboring extreme vertex corresponds to its actual original label-three face. If this vertex were a leaf, that original face would be a normalized disk with this one weight-two rim. Its two distinct old corner image points and branch-free high-label chart make it the actual removable disk digon of the minimum theorem; contradiction. Thus the high-three neighbor is not a leaf. Each k0 neighboring extreme vertex has its one-corner rim just described; it gives a genuine normalized old label-one disk monogon if that vertex is a leaf. The true corner/contact parity theorem gives odd (hence positive) actual contacts on such a disk. More generally a neighboring planar low face with extra rims is not claimed to be a disk. The local connector and all its genuine corner marks are retained, but no physical cancellation of those low regions follows from this enumeration alone. \(\square\)
