# A genuine four-contact essential sphere with a compressing or same-strand boundary-compressing disk admits a two-contact reduction

This is an elementary scoped cut-and-paste criterion, not an assertion that a compression disk exists in general or that all four-contact configurations can be reduced. It supplies the exact gateway to the reviewed R806 two-contact reciprocal surgery theorem when its hypotheses hold.

**Lemma (four-contact bank disk reduction).** Let \(R\) be an oriented integral homology sphere, \(K\subset R\) a tame knot, and \(S\) an essential separating sphere meeting \(K\) transversely four times. Write
\[
F=S\setminus\operatorname{int}\nu K,
\]
and let \(X\) be either twice-arc bank exterior, with lateral strand annuli \(C_1,C_2\).

It suffices that \(F\) admit in \(X\) either:

- a genuine compressing disk; or
- a boundary-compressing disk whose boundary consists of an essential proper arc in \(F\) and a proper arc in one \(C_i\).

Then there exists an essential separating sphere meeting \(K\) exactly twice, with the original oriented surgery source \((R,K,\alpha)\) unchanged up to orientation-preserving homeomorphism.

**Proof.** For a compressing disk \(D\), the circle \(\partial D\) partitions the four punctures nontrivially. Capping \(D\) by either complementary disk in \(S\) produces a sphere. Every sphere in an integral homology sphere has even mod-two intersection with \(K\). Consequently the partition is \(2+2\).

Compress \(S\) along \(D\), obtaining two embedded spheres, each meeting \(K\) twice. At least one is essential: otherwise both bound balls, and reversing the compression tubes two ball-bounding spheres together. If the tube runs outside both balls, their union with the tube is a ball; if it runs inside one ball, the tubed sphere lies in a slightly enlarged ball and bounds a ball by ordinary tame Schoenflies. Either contradicts essentiality of \(S\). Both resulting spheres separate since \(H_2(R)=0\).

Now suppose \(\partial D=a\cup b\) is a boundary compression, with \(a\subset F\) and \(b\subset C_i\).

- **Spanning case.** If \(b\) joins the two rims of \(C_i\), extend it radially through the strand neighborhood to its core strand, first straightening the spanning arc in annular coordinates. This enlarges \(D\) to a genuine bridge disk disjoint from the other strand. Sliding across that disk and just past \(S\) removes exactly two contacts. Equivalently, apply the inverse ambient isotopy to \(S\), keeping \(K\) fixed.
- **Returning case.** If both endpoints of \(b\) lie on the same rim, then \(b\) cuts off a disk in \(C_i\). Adjoin that disk to \(D\) and push slightly inward. The resulting disk has boundary in \(F\), non-nullhomotopic there because \(a\) was essential. The preceding parity argument makes its puncture partition \(2+2\), so the compression argument applies.

Throughout, one may leave \(R,K,\mu,\lambda\), and hence \(\alpha=\mu+q\lambda\), literally unchanged by modifying only the sphere. \(\square\)

**Consequence.** If four contacts are minimal among all essential separating spheres for this \(K\), neither bank admits either disk above. If minimality is only within the isotopy class of \(S\), the spanning boundary-compression case still contradicts minimality; ordinary compression need not preserve that class.

No existence of such a disk is asserted.