# An actual reciprocal bank swap recognizes at every true seam winding

Let \(M=A'\cup_Q B'\cup W\) be the actual reciprocal gluing of two genus-two handlebodies along their same four-holed \(Q\), and an actual solid torus \(W\) whose boundary is the four alternating named annular panels \(A_1,B_1,A_2,B_2\) with their actual end identifications. Let \(c\) be the common essential panel slope, and \(\mu\) the true meridian of this very \(W\). No condition on \(\Delta(\mu,c)\) is required. Assume that the original \(\pi_1(M)=1\). Suppose the actual \(B'\) has an orientation-preserving locally standard involution \(h\) with solid-torus quotient, exchanging the two **whole** \(B_i\)'s and exchanging the two ends of each \(A_i\) on the four actual \(Q\)-labels. Then the original \(M\) is standard \(S^3\). This extends the [longitudinal adaptable matching theorem](poincare-r03-global-any-existing-correctly-marked-bielliptic-bank-swap-matches-the-original-four-rim-filling.md) to arbitrary winding including the [actual powered-panel reallocation](poincare-r03-global-an-actual-powered-reciprocal-panel-can-be-reallocated-but-there-cannot-be-two.md). No swap or new exterior chart is asserted to exist.

## 1. Correct the true meridian without changing the boundary involution at all

Give all four rims their common \(c\)-direction, possibly far from longitudinal. The coherent \(Q\)-boundary orientations at the two ends of each actual \(A_i\) are opposite in this direction, because \(Q\cup A_1\cup A_2=\partial A'\) as oriented surfaces. Hence the specified \(A\)-end pairing and orientation preservation of \(h|Q\) reverse \(c\) on the exchanged \(B\) panels.

Use the standard solid torus
\[
 W_{\rm mod}=S^1_\theta\times[-1,1]_x\times[-1,1]_y,\qquad
 \rho(\theta,x,y)=(-\theta,-x,y)
\]
with \(B\) on \(x=\pm1\) and \(A\) on \(y=\pm1\). Choose the whole chart of the first actual \(B\) on its model panel, respecting the chosen common direction and the actual \(A\)-end labels. Give the second \(B\) the forced chart by applying \(h^{-1}\), the first chart, and then \(\rho\). This chart again respects the \(c\)-direction and the actual \(A\)-end labels, since \(h\) and \(\rho\) both reverse the circle direction and both put each paired end in its specified \(A\)-panel. Hence the two chart pairs extend across the adjacent \(A\)-annuli, using the literal end maps with matching angular orientation, to a torus homeomorphism
\[
                           F:\partial W\longrightarrow\partial W_{\rm mod}.
\]
The resulting candidate boundary action \(F^{-1}\rho|_{\partial W_{\rm mod}}F\) is exactly \(h\) on both entire \(B\) panels, and exactly the corresponding reflected action on each actual \(A\) panel. Nothing so far says that \(F(\mu)\) is the model meridian.

Parametrize the perimeter of the model square by its arclength angle \(\varphi\) with origin at the midpoint of its \(y=+1\) side. The perimeter reflection \(x\mapsto-x\) fixes this origin and reverses arclength direction. Consequently on the actual model boundary torus, in the simultaneous \((\theta,\varphi)\) angle coordinates,
\[
                    \rho|_{\partial W_{\rm mod}}:(\theta,\varphi)
                         \longmapsto(-\theta,-\varphi)
\]
**pointwise**, not only on homology. The true meridian \(F(\mu)\) is some primitive slope in this angle lattice. Choose a matrix in \(\operatorname{SL}_2(\mathbb Z)\) taking that primitive slope to the standard model meridian, and realize it by its literal linear torus homeomorphism \(L\) in these coordinates. Such a matrix exists by completing the primitive integral vector to a lattice basis. It commutes pointwise with \(\rho|_{\partial W_{\rm mod}}=-I\). Therefore
\[
        (LF)^{-1}\rho|_{\partial W_{\rm mod}}(LF)
                      =F^{-1}\rho|_{\partial W_{\rm mod}}F
\]
on the **entire same old boundary**, even though the rechart by \(L\) need not preserve any model panel or preserve the direction \(\theta\) separately.

The corrected \(LF\) sends the actual meridian of \(W\) to the model meridian and thus extends over the actual solid torus. One can see the extension by first using an arbitrary product chart of \(W\), extending the resulting meridian-preserving linear mapping class over the model solid torus, and extending the identity-isotopic residual boundary map in a collar. Conjugate \(\rho\) by this extension. Its restriction to the true \(T\) is precisely the already matched boundary action. Thus the actual B maps and both actual A reflections are unchanged, while the correct original \(\mu\) is respected at every winding. The \(W\) quotient is a ball: in the model it is the product of the quotient disk of the annulus \(S^1\times[-1,1]_x\) under \((\theta,x)\mapsto(-\theta,-x)\) with the unchanged \(y\)-interval.

## 2. Match the exact other bank and recognize only the original gluing

The fixed points of the boundary of \(B'\) are precisely two by the two-fold Euler count for its torus quotient; they are on the actual \(Q\) because the actual \(B\) panels and their rims are exchanged. The pasted boundary action on the genuine \(\partial A'=Q\cup A_1\cup A_2\) has these two fixed points and two additional interior fixed points in each of the two invariant \(A\) annuli, and no seam fixed points. This orientation-preserving action is the exact genus-two hyperelliptic type. The [prescribed-boundary extension](poincare-r03-global-in-genus-three-the-actual-reciprocal-joined-bank-has-a-bielliptic-quotient.md), §1, using the actual Birman–Hilden commuting representative and an identity-isotopic collar conjugacy, extends it over this same \(A'\) with ball quotient.

Paste all three actions on the original sewings. The locally standard branch charts agree across the genuine invariant collars, as in the longitudinal proof. The quotient of \(A'\cup W\) is two true balls joined on the two \(A\)-quotient disks, hence a solid torus, and the other quotient is the given solid torus of \(B'\). The quotient of the original \(M\) therefore has a genuine genus-one splitting and a nonempty tame branch link. Its ordinary group is trivial: a loop avoiding the branch set can, without changing its ordinary class, be multiplied by a branch meridian if needed to make it lift closed, giving a quotient of the same original \(\pi_1(M)=1\). Thus the genuine genus-one quotient is standard \(S^3\). Its branch link has orbifold group \(C_2\) by the genuine two-fold branched-cover exact sequence; it is a knot by mod-two meridian abelianization. If nontrivial then the [Kronheimer–Mrowka traceless-meridian theorem](https://arxiv.org/pdf/0807.4891#page=63) gives an irreducible representation whose projective version factors through that \(C_2\), impossible since the inverse image of such a cyclic rotation group in \(\mathrm{SU}(2)\) is cyclic. So the branch knot is the unknot, and its actual double cover is the same original standard \(S^3\). There was no auxiliary modification of the original meridian; only the marked chart of its true solid torus was corrected.