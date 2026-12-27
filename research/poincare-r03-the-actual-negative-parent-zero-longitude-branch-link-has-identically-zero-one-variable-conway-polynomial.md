# The actual negative-parent zero-longitude branch link has identically zero one-variable Conway polynomial

**R621 — actual oriented two-component branch link, not a general source recognition.** Retain the genuine negative hyperbolic axis parent in its branched fixed-index row \(3\mid q_0\), exactly as in [the actual zero-longitude mirror-component theorem](poincare-r03-in-the-actual-negative-parent-branched-fixed-index-row-the-zero-longitude-branch-link-has-mirror-components-and-linking-zero.md). Its actual known-sphere zero-longitude order-two branch link \(L_0=J_1\cup J_2\) admits orientations in which the exact one-variable Conway polynomial is identically zero:
\[
                              \nabla_{L_0}(z)=0\in\mathbb Z[z].
\]
In fact the assertion holds for the two simultaneous-reversal choices of the orientations transported by the genuine negative involution. It is not a claim of vanishing of the multivariable polynomial, a split-link inference, or a recognition of the original simply connected source.

**Proof.** The preceding actual theorem identifies one genuine orientation-reversing PL involution \(h\) of the lower known sphere, interchanging the two real link components. Choose either orientation on \(J_1\) and transport it by this actual map to \(J_2\). Since \(h^2=1\), it now preserves the resulting oriented link as a whole, permuting its components without changing either transported orientation. The normalized Conway polynomial is an invariant of an oriented link with unordered components. Use the classical unique normalization, invariant under ambient isotopy, \(\nabla_U=1\) for the unknot and \(\nabla_{L_+}-\nabla_{L_-}=z\nabla_{L_0}\) for the oriented skein triple. See [Kauffman, *The Conway polynomial*, Topology 20 (1981), §2 and normalization on printed pp.101–102](https://doi.org/10.1016/0040-9383(81)90017-3), with [author-uploaded original article](https://www.researchgate.net/publication/256364305_The_Conway_polynomial).

An orientation-reversing PL homeomorphism of the known sphere interchanges the positive and negative crossing in any oriented skein ball and carries its oriented smoothing to the corresponding smoothing. Applying such a homeomorphism \(h\) to links and replacing \(z\) by \(-z\) therefore gives another invariant with the original normalization and skein relation (ambient isotopies conjugate by \(h\), and an actual unknot maps to an unknot). By uniqueness,
\[
                       \nabla_{h(L)}(z)=\nabla_L(-z).
\]
This argument uses the genuine marked map and does not need an isotopy of \(h\) to a chosen mirror transformation. For our transported orientations \(h(L_0)=L_0\) as an oriented set, so the polynomial equals its substitution at \(-z\).

For any oriented link \(L\) with \(c(L)\) components, the same uniqueness gives its parity. Define \(G_L(z)=(-1)^{c(L)-1}\nabla_L(-z)\). In any oriented skein triple the two crossed links have the same component number \(c\); their smoothing has \(c+1\) or \(c-1\) components. Thus precisely
\[
 G_{L_+}(z)-G_{L_-}(z)=(-1)^c z\nabla_{L_0}(-z)
                     =z G_{L_0}(z).
\]
The unknot value remains one. Consequently \(G_L=\nabla_L\). In our real two-component case it follows that \(\nabla_{L_0}(-z)=-\nabla_{L_0}(z)\), whereas the genuine negative involution preserving the transported orientations gave equality. The coefficient ring \(\mathbb Z\) has no two-torsion, proving the asserted zero polynomial. Starting with the opposite orientation on \(J_1\) reverses both transported orientations and repeats the same proof. \(\square\)
