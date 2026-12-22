# Arbitrarily many relative old and fresh circle labels in H⁴, with ambient openness

**Theorem.** Fix an admitted finite field and a genuinely compatibly priced old \(P=\mathbb H^2\times_2 H\), with its entire given old tensor price and enough real Hilbert directions for the requested finite roster. Fix any \(k,m\ge1\), distinct angular lists for each size, and any desired fresh radius \(\tau>0\). There are actual selected native old marks \(A_1,\ldots,A_k\) and one relative compatible book preserving **all** of old P as follows:

* The abstract target old marks are on one circle of radius \(r\) in a complete H² plane in curvature \(-1\) \(\mathbb H^4\).
* The target fresh \(m\)-tuple starts on the circle of radius \(\tau\) in the true perpendicular H² plane through the same center (orthogonal tangent planes).
* Keeping the \(k\) **actual chosen old source labels** fixed, all fresh marks may be perturbed independently in a full ambient \(\mathbb H^4\) neighborhood of the fixed target tuple. For every such perturbed tuple its exact complete target distance table is realized in the one relative book, by a joint assignment of all its fresh marks, retaining every old price.

The old target radius \(r\) and the actual native old source marks are chosen in the construction, not prescribed in advance. The actual old source marks are **not** all in the unshifted \(\mathbb H^2\times\{0\}\) slice: their Euclidean-factor placement is essential. This does not prescribe target mixed rows from spectators in old P, create an arc of arbitrary ambient perturbations at once, or realize an H⁴ ball. The [separate H³ theorem](R191-relative-open-h3-rosters-with-fixed-tilted-old-anchors.md) uses two or three tilted old anchors; here the normal two-plane and the old target two-plane are genuinely perpendicular in H⁴.

## 1. Put finitely many fixed true old circle rows at independent native factor coordinates

Use \(\mathcal F(x)=\operatorname{arsinh}(\sqrt x)^2\). In the target choose a center o and old unit directions \(u_1,\ldots,u_k\) in its old H² tangent plane. Their target radial circle has squared chords
\[
 D_{ij}^2(r)=4\mathcal F(\sinh^2r\,v_{ij}),\qquad
 v_{ij}=\tfrac14\|u_i-u_j\|^2 .
\]
In the actual old base choose a center o and the same angular directions there. For a radius \(b<r\) close to r, use actual native base circle sites \(b_j\) of radius b. Their base chord squared residual to be restored in the factor is \(D_{ij}^2(r)-D_{ij}^2(b)\).

For \(s>0\) the derivative of \(4\mathcal F(sv)\) in s is a strict CND kernel on these distinct finite directions:
\[
 4v\mathcal F'(sv)=4\int_0^\infty\frac{v}{1+\cosh t+2s v}\,dt .
 \tag{1}
\]
For clarity, \(\mathcal F'(x)=\operatorname{arcosh}(1+2x)/\sqrt{(1+2x)^2-1}\), with analytic continuation at 0, so the reciprocal hyperbolic integral from the tube proof gives (1). For \(A=1+\cosh t>0\), the fraction \(v/(A+2s v)=(1-A/(A+2s v))/(2s)\). The kernel \(A/(A+2s v)\) is strictly PD: it is \(\int_0^\infty A e^{-A\lambda} e^{-2s\lambda v}\,d\lambda\), a positive mixture of strict Euclidean Gaussian Grams on distinct directions. Its constant complement is strictly CND on nonzero real zero-sum coefficients. The outer integral is finite, since \(v/(A+2s v)\le 1/A\); finite coefficient sums can be interchanged. Integrating (1) for \(s\in[\sinh^2 b,\sinh^2r]\) proves strict CND of the old squared residual.

Consequently this old residual is a genuine finite Euclidean squared distance matrix with strictly positive anchored Gram. The \(k\) factor points may be realized affinely independent, and translated to their actual affine circumcenter to give \(a_j\) of one common norm \(R_0\). Take them in a Euclidean subspace of the common factor \(E\), with actual \((k-1)\)-dimensional span \(S\) after centering. As \(b\uparrow r\), \(R_0\to0\): writing \(\eta=\sinh^2r-\sinh^2b\), the anchored Gram divided by \(\eta\) tends to the strictly positive anchored Gram from (1) at \(s=\sinh^2r\). The circumradius formula \(d^{\mathsf T}G^{-1}d\), \(d_i=G_{ii}/2\), is therefore \(O(\eta)\) for the squared radius. For \(k=1\) just take \(a_1=0\), \(S=0\), and \(R_0=0\).

Decompose the genuine old product as
\[
             P=(\mathbb H^2\times_2\mathbb R e_\perp)\times_2 E
\]
and select the actual old labels
\[
                     A_j=((b_j,0),a_j).
\]
Their native pure distances in P now agree with the true target old circle table, not just its radius from the seam. The \(A_j\) are fixed from now on. Add one registered fresh copy along the literal common fibre \(\{(o,0)\}\times E\), by the audited complete factor-fibre relative gluing theorem. All old native prices are retained, together with the inherited full price of that one copy.

## 2. Exact baseline and independent ambient tip perturbations

The true target H⁴ right-angle formula between any old radius-r tip and any new radius-\(\tau\) tip in the perpendicular H² is the **same**
\[
                  D=\operatorname{arcosh}(\cosh r\cosh\tau).
\]
Let \(R_\tau\) be the genuine centered Hilbert norm of the whole polar circle of radius τ, whose true squared chord metric is CND by the Gaussian-deficit formula. Its restriction to any finite distinct angular list is strictly CND by the same strict Gaussian argument. Fix \(0<h<\ell=\log\cosh\tau\). Choose r large so that \(D^2-(r+h)^2>R_\tau^2\); indeed \(D\ge r+\ell\) by elementary cosh comparison. Next choose \(b<r\) sufficiently close to r in §1 so that
\[
                Z^2=D^2-(b+h)^2-R_0^2>R_\tau^2.
 \tag{2}
\]
This is an exact strict choice via \(R_0\to0\), not an equality asserted from asymptotics.

Use the common transverse base \((o,h e_\perp)\) in the actual fresh page. Its factor coordinates will be \(w_i+U_i\), with \(w_i\in S\), \(U_i\in S^\perp\cap E\). The actual relative fibre book gives the exact mixed square
\[
             (b+h)^2+\|w_i-a_j\|^2+\|U_i\|^2.
 \tag{3}
\]
At baseline choose \(w_i=0\) and common norm \(Z\) for \(U_i\), so (3) equals \(D^2\). The finite baseline tip Gram of norm Z is strictly positive definite: it is the centered circle Gram (strict on zero-sum vectors) plus the positive constant reserve \((Z^2-R_\tau^2)\mathbf1\mathbf1^{\mathsf T}\). Realize its dimension in \(S^\perp\). With infinite-dimensional reserve the whole fixed baseline circle can also be represented by its continuous centered feature plus padding; the ambient openness proved here is only for a finite menu.

Now keep the selected old \(A_j\) fixed, and move each target tip arbitrarily in a small whole-ambient H⁴ neighborhood. Denote its true distance to the j-th old target label by \(D_{ji}\), and the exact new pair distances by \(d_{ii'}\). For each i solve the linear system
\[
 \langle a_j-a_1,w_i\rangle
          =\tfrac12(D_{1i}^2-D_{ji}^2),\quad j=2,\ldots,k .
\]
It has a unique actual solution in \(S\) because the differences form a basis, and equals 0 at baseline. This is the precise difference of the genuine squared rows (3); the base term and \(\|a_j\|^2=R_0^2\) cancel. Put
\[
 Z_i^2=D_{1i}^2-(b+h)^2-\|w_i-a_1\|^2,\qquad
 G_{ii'}=\tfrac12\left[Z_i^2+Z_{i'}^2+\|w_i-w_{i'}\|^2-d_{ii'}^2\right].
\]
The exact baseline matrix is the strictly PD Gram from (2), and all entries depend continuously on the actual finite target tuple. Thus a common open neighborhood preserves \(G\succ0\), including its positive diagonal entries. Realize G in the actual orthogonal factor \(S^\perp\), giving the \(U_i\). The pure fresh pair squared rows \(\|w_i-w_{i'}\|^2+\|U_i-U_{i'}\|^2\) are then exactly target rows, and (3) matches all old-to-fresh targets by construction. Every fresh tip has positive genuine transverse base distance h from the seam, so is not an old native point. No target labels or old prices move during these comparisons, and all marks use the same registered relative source.

Only the named k old labels and chosen fresh marks carry the target H⁴ table. In particular the other old product points retain their given full price but are not identified with an enlarged target H⁴ region, and the construction presupposes no Hadamard-space gluing across nonflat seams.

**Review status.** Independent analytic review passed on the explicit construction or obstruction and its scope; not Lean-formalized.
