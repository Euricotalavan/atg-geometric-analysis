# The whole actual genus-two eight-hit branch recognizes a simply connected original filling

Let \(M=A\cup_\Sigma B\) be a closed orientable 3-manifold with an actual genus-two Heegaard surface. Suppose there are actual opposite separating meridian rims \(a,b\) forming a filling pair on \(\Sigma\) in minimal position with intersection eight. Cut each handlebody on its named actual disk; this leaves two solid tori. Omit one genuine core tube from each of these four solid tori. Keep the original attaching marks of the four tubes, so restoring all four gives exactly \(M\) on the original splitting. If \(\pi_1 M=1\), then \(M\) is standard \(S^3\). Moreover its original genus-two splitting destabilizes. This is a recognition theorem for the **supplied actual eight-hit chart**, not a claim that a general splitting has such a pair.

## 1. Actual four-chain identification and exceptional classification

By the actual eight-hit classification and the [simultaneous marked four-chain recognition](poincare-r03-the-actual-genus-two-eight-hit-exterior-is-the-marked-four-chain-link-exterior.md), the compact original four-tube exterior \(N\) is the actual exterior \(M_4\) of the minimally twisted four-chain link \(L8n7\), with a homeomorphism carrying individual meridian and longitude directions as follows:
\[
\begin{array}{c|c|c|c}
 \text{port}&\text{geometric retained basis}&
       \text{catalogue meridian slope}&\text{catalogue longitude slope}\\\hline
 U&(x,y)&x&yx^{-1}\\
 V&(u,v)&u^{-1}&uv^{-1}\\
 W&(q,p)&p&qp^{-1}\\
 W'&(r,s)&r^{-1}&rs^{-1}.
\end{array}
\]
The table concerns unoriented slopes, so any overall ambient orientation in the four-chain identification is harmless here. The quotient directions \(\infty\) and \(0\) in the catalogue, respectively the meridian and preferred longitude, thus literally go back to a coordinate direction and a diagonal direction at the corresponding retained port. We do not need to identify signs of any numerical slope with a coordinate on the original \(N\).

A homeomorphism taking each actual prescribed meridian to its corresponding slope extends across the four actual solid tori. Hence \(M\) is homeomorphic to a full filling of \(M_4\) along these actual four slope images. An irreducible closed hyperbolic model is not possible for trivial \(\pi_1\): its universal cover \(\mathbb H^3\) would otherwise equal the closed manifold. Thus the full filling is exceptional (nonhyperbolic). The [Martelli–Petronio–Roukema Theorem 3.5 and Corollary 3.6, printed pp. 33–35](https://arxiv.org/pdf/1109.0903#page=33) classify all exceptional closed fillings of this exact \(M_4\). Up to homeomorphic filled manifolds given by their (18)–(23), the list is:
\[
\begin{gathered}
  (\infty,a/b,c/d,e/f),\qquad (0,a/b,c/d,e/f),\\
  (-1,-2,-1,a/b),\\
  (-1,-2,-3,-4),\qquad (-1,-3,-2,-3),\qquad (-2,-2,-2,-2).
\end{gathered}
\]
Here (18)–(21) are actual symmetries of the four-chain exterior. The two extra maps (22),(23) in the [authors' derivation, printed p. 32](https://arxiv.org/pdf/1109.0903#page=32) come from symmetries after the indicated earlier fillings to a smaller marked exterior. They preserve the homeomorphism type of the **full** filled manifold, not necessarily the markings of the original four-cusp exterior. Therefore a coordinate or diagonal appearing in the normal form does not assert one amongst the four original slopes.

## 2. Excluding the last four forms and recovering the original splitting

For the three fully specified rows, Corollary 3.6 identifies the actual closed manifolds as torus gluings of \(D,(2,1),(2,-1)\) to \(D,(2,1),(3,1)\), with the respective stated gluing matrices. Here each block is a Seifert manifold over a disk with two genuine singular fibres. Its true boundary group injects: the base boundary image is the product of the two cyclic generators in the free product of the cone groups, of infinite order, and the fibre has infinite order by the integral homomorphism explained in the [diagonal proof](poincare-r03-eight-hit-diagonal-cusp-restoration-gives-a-physically-marked-two-block-graph-manifold.md), §2. Hence their actual gluing gives a group containing \(\mathbb Z^2\), regardless of which of the three displayed matrices is used.

For \((-1,-2,-1,a/b)\), use the actual one-cusp partial filling \((-1,-2,-1,\varnothing)\), not an assumption about the last slope. The [primary Table 6, printed p. 39](https://arxiv.org/pdf/1109.0903#page=39) identifies it as one real pair-of-pants product with two torus boundaries self-identified by the displayed fibre/section exchange. The resulting internal torus is two-sided, and its complement is connected, as it comes from cutting open this single product. Filling the third torus cannot disconnect that complement. The actual internal torus is still nonseparating after **any** last slope, even if no injection is claimed: a loop can be run through it once and closed in the connected complement. Its signed crossing homomorphism therefore gives a surjection of the original full \(H_1\) onto \(\mathbb Z\), inconsistent with simple connectivity.

Only the \(\infty\) and \(0\) classes remain. Pulling their true filling instructions back via the same marked exterior homeomorphism gives a homeomorphic closed manifold with a genuine coordinate or a genuine diagonal filling in the displayed physical chart. This is an actual manifold comparison by §1, not a substitution in the original filled group. The [coordinate completion](poincare-r03-eight-hit-coordinate-cusp-restoration-is-an-actual-marked-pants-product.md), §2, and [diagonal completion](poincare-r03-eight-hit-diagonal-cusp-restoration-gives-a-physically-marked-two-block-graph-manifold.md), §2, exhaust these cases: the genuine complete fillings either have a nontrivial triangle quotient, an injected torus subgroup, or nonzero first homology, or are actual genus-one integral homology spheres or sums of two such spheres. Since simple connectivity is preserved, the latter case holds and the homeomorphic original \(M\) is standard \(S^3\).

Finally, this physical identification now permits the S³-specific [Waldhausen theorem, (3.1), printed p. 199](https://pub.uni-bielefeld.de/download/1782178/2313707/Waldhausen_020.pdf#page=5). It says an unstabilized splitting of the already standard \(S^3\) has genus zero; in his definition “minimal” means not a stabilization. Apply it to the image of the **original** positive genus-two level under the actual sphere homeomorphism. Pulling its genuine stabilizing pair of disks back gives stabilizing disks on the original opposite handlebodies and a genuine genus descent. The proof does not assume an original small-intersection pair among the four named restoration disks, or use the Poincaré theorem to infer \(S^3\) before Waldhausen.
