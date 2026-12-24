# An actual joined-product cap has only the real co-core rim as a meridian

Suppose a genuine near cap \(Q\) is supplied as a compact connected product \(F\times[0,1]\), with \(F\) a closed connected orientable surface of positive genus, and one actual \(1\)-handle \(D^2\times[0,1]\) with its two feet in the **different** product ends. Let \(E_*\) be the actual joining co-core and let \(e=\partial E_*\subset S'=\partial Q\) be its true waist rim. Then
\[
 \ker\big(\pi_1(S')\longrightarrow\pi_1(Q)\big)
            =\langle\!\langle e\rangle\!\rangle_{\pi_1(S')}.
\]
Moreover **the only essential simple curve class on \(S'\) which becomes nullhomotopic in \(Q\) is the class of \(e\)**. In particular, when \(F\) is an actual torus, the genuine genus-two boundary of this supplied cap has just this one compressing disk boundary class. The claim concerns boundary isotopy classes of actual meridians; it does not presume this product cap exists along an arbitrary distance-three path.

## 1. The two actual boundary pieces inject after killing the waist

Cut the boundary along the actual waist: its two connected components \(F_-,F_+\) are the two product ends minus the respective foot disks, with collars on their boundaries. Capping their boundary circles by the two real copies of the joining co-core recovers the two actual product ends. With paths from a basepoint on the waist, van Kampen therefore gives
\[
 \pi_1(S')/\langle\!\langle e\rangle\!\rangle
   \cong \pi_1(\widehat{F_-}) *\pi_1(\widehat{F_+}).
\]
Let \(G=\pi_1(F)\). The product and the real joining handle give \(\pi_1(Q)=G*\langle t\rangle\), with \(t\) the loop formed by returning through the product after following the actual joining handle. Use the product to compare the two ends. The inclusion of the capped free product sends the first factor to \(G\), and the second to \(tGt^{-1}\) (replace \(t\) by its inverse if the joining orientation is reversed). The separation is literal: return paths for loops in the second boundary page cross the real joining handle first and last; paths between the actual feet taken through the product make the \(t\) generator. By the free-product normal form, every reduced word alternating nonidentity elements of \(G\) and \(tGt^{-1}\) stays nonidentity in \(G*\langle t\rangle\). This is the required injection and proves the exact kernel assertion.

## 2. An actual minimally crossing simple curve has nontrivial page letters

Choose an essential simple curve \(c\) in minimal position with the real \(e\). If it is disjoint from \(e\), it lies in a single page unless it is already parallel to the waist. A simple essential curve of a once-punctured closed surface becomes inessential after capping that puncture only if it is parallel to the puncture circle: a disk bounded by the curve in the capped surface either avoids the cap, or contains the cap and leaves an annulus in the punctured page. Thus a disjoint curve not parallel to \(e\) has a nontrivial letter in one capped end.

If \(c\) crosses \(e\), take its proper arcs in the two pages. None can be parallel into the page boundary: the corresponding bigon, or an innermost arc of \(c\) lying within it, gives an actual intersection-removing bigon. Each essential arc \(\alpha\) has a nontrivial capped letter. Indeed, close \(\alpha\) by an embedded chord in the real cap disk between its two endpoints. If the resulting embedded closed curve were nullhomotopic in that closed surface of positive genus, it would bound an embedded disk there. The chord cuts the cap into two subdisks in opposite local sides of the closed curve, so exactly one of them lies in the disk bounded by the closed curve. Removing this half of the cap disk gives a boundary-parallelism disk for \(\alpha\) in the original page, contradiction. This closure computes the corresponding capped letter up to the choice of paths in the contractible cap disk.

The two pages alternate because the actual waist separates. The quotient word is therefore a cyclic alternating word in nonidentity letters from the two distinct capped factors, and is nontrivial. This proves that an essential simple curve killed by inclusion cannot cross \(e\) minimally, and the disjoint case leaves only \(e\). Its physical joining co-core supplies the actual disk. This is a test within a supplied \(Q\) only. For a supplied near cap of a genuine distance-three path, it identifies the only possible carried boundary class of a disk for the second rim; the separate near-cap intersection obstruction still gives at least two physical intersections with the first dual arc.
