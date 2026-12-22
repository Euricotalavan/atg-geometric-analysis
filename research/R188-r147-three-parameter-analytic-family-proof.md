# A locally identifiable three-parameter family through the exact R147 seven-mark book

**Result.** In a nonempty open box of three independent real parameters, a real-analytic family of distinct seven-point curvature \(-1\) hyperbolic distance tables is realized in four literal Euclidean book pages with counts \(2+2+2+1\), all sites strictly off the spine and no three hyperbolic sites collinear. Each table still needs at least four pages. The family is a locally injective analytic immersion of rank three in the distance coordinates, hence distinguishable modulo labeled isometry. In fact there is no cross-label identification anywhere inside the certified small family. This is a field-independent metric result about the local branch through the [public R147 witness](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R147-seven-hyperbolic-points-in-four-euclidean-pages.md), not a classification of all seven-point representations or a resolution of \(N(4)\) versus eight.

## 1. Three coordinates that were frozen in the public witness

Use the public R147 chart and label order \(A,B,P_-,P_+,Q_-,Q_+,D\), with its actual folded Euclidean comparisons, physical spine and chosen positive \(D^\star\) circle branch. Its eleven solved variables are
\[
 X=(L,r,\ell_H,\ell_E,\tau,\rho,s_E,s_H,\epsilon,t_P,t_Q).
\]
Introduce independent external parameters
\[
 Y=(c,\lambda,d_0),\quad Y_0=(.9,1,.044).
\]
In R147's definitions replace the bearing of the hyperbolic \(P\)-midpoint by \((c,\sqrt{1-c^2})\). Keep the \(P\)-marks at signed arclength \(\pm\epsilon\) about that midpoint, but take the \(Q\)-marks at signed arclength \(\pm\lambda\epsilon\) on their unchanged R147 heading branch. Replace the \(Q\)-internal squared normalization by \(4\lambda^2\epsilon^2\), without changing the \(P\)-internal row or the \(P\)-based singleton circle formula. Finally replace the artificial fourth-page depth row by \(n\cdot D^\star-h-d_0\). No true distance equation is removed. This defines eleven scalar analytic equations \(F(X;Y)=0\), reducing to the published ones at \(Y_0\).

The nine anchor wires, both internal companion wires, four \(P\)-to-\(Q\) wires, both anchor-to-\(D\) wires and all four companion-to-\(D\) wires are accounted for just as in R147. The raw singleton \(d=S(D^\star)\) keeps its own positive second coordinate in the anchor chart; all three wing-page rosters are strictly on the negative side of the actual spine, opposite to \(A,B\). The seventh depth is \(d_0>0\), and varying it does not discard any of the 21 distances.

## 2. Uniform directed interval proof, then analyticity

The exact replay is \(\texttt{scripts/r147-three-parameter-analytic-family-q54.mjs}\), independently adapted from the [public R147 Q54 runner](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/scripts/r147-exact-seven-four-page-q54.mjs). It takes the original exact rational \(X\)-center, the original \(X\)-box with radius \(10^{-20}\) in sup norm, and a closed independent \(Y\)-box of radius \(10^{-36}\) in sup norm about \(Y_0\). The preconditioner \(M\) is rational and was proposed at the centered external parameters. All acceptance bounds use directed integer intervals on the entire \((X,Y)\) box, not floating Newton samples. The explicit tests give
\[
 \sup_{X,Y}\|I-MD_XF(X;Y)\|_\infty<.028051,\qquad
 \sup_Y\|MF(X_0;Y)\|_\infty<1.15\cdot10^{-22}.
\]
The latter is a displacement bound for the full **parameter box**, not the much smaller residual at its center. The first computed interval endpoint is approximately \(.02805071278896497\), the second about \(1.14410424861\cdot10^{-22}\). At the original centered parameters the independent public replay gave \(3.77045562152\cdot10^{-29}\) for the displacement. The uniform upper sum
\(.028051\cdot10^{-20}+1.15\cdot10^{-22}\) is strictly less than \(10^{-20}\).

Thus at every fixed \(Y\) the map \(X\mapsto X-MF(X;Y)\) contracts the closed \(X\)-box into its interior, giving a unique fixed point there. \(MD_XF\) is invertible at every tested point, so \(M\) and \(D_XF\) are invertible and the fixed point is an actual zero. Strict sign checks preserve the real analytic branches and physical interpretation throughout, including \(d_y>.43\) for the raw singleton, normal-construction length \(>1.21941\), and all 35 Lorentz triple determinants \(>.00664077\) in absolute value. Here \(d_y\) is the Euclidean second component of \(d=S(D^\star)\), not its spine depth. The analytic implicit function theorem through each solution on the open \(Y\)-box gives a local analytic graph. Uniqueness on the closed \(X\)-box patches these graphs to one analytic \(X(Y)\). Its 21 hyperbolic distance rows are analytic as well because distinctness and the strict inverse-cosh domain persist.

Four-page necessity is uniform: use the exact R147 argument on the 35 strict noncollinearity tests. Any at most three-page book representation puts five of the seven sites into the union of two pages, with spine points assigned to any page for counting. They unfold into five Euclidean points in general position, which contain a convex four-point quartet. Its distances conflict with the strict hyperbolic diagonal-crossing comparison. Thus the four-page occupancy attained by this construction is the minimum for every table in this family.

## 3. An analytic left inverse depending only on the labeled distance table

Let \(D_{ij}\) denote the intrinsic hyperbolic table entries. Define \(\epsilon_P=D_{P_-P_+}/2\). The hyperboloid midpoint identity \(P_-+P_+=2\cosh(\epsilon_P)P\) gives
\[
 \cosh d(A,P)=\frac{\cosh D_{A,P_-}+\cosh D_{A,P_+}}{2\cosh\epsilon_P},
 \qquad
 \cosh d(B,P)=\frac{\cosh D_{B,P_-}+\cosh D_{B,P_+}}{2\cosh\epsilon_P}.
\]
With \(L=D_{AB}\), the hyperbolic cosine law at \(A\) recovers
\[
 c=\frac{\cosh L\cosh d(A,P)-\cosh d(B,P)}
          {\sinh L\,\sinh d(A,P)} ,
 \qquad
 \lambda=\frac{D_{Q_-Q_+}}{D_{P_-P_+}} .
\]
The denominator signs are strict. Neither recovery requires choosing a hyperbolic coordinate frame or orientation.

The book depth is also encoded in the intrinsic table on this branch. Using only \(D_{A,U},D_{B,U},L\), construct \(f_U\) by the positive-height Euclidean two-anchor formula of public R147, now including the singleton \(D\). Our certified \(d_y>.43\) ensures that for \(D\) the comparison point is the *same* raw point \(d\) in the actual negative-side folded chart, not its reflection over the anchor baseline. For \(U,V\) in distinct wing pages set
\[
 B_{UV}=D_{UV}^2-\|f_U-f_V\|^2.
\]
All these differences are \(4h_Uh_V\), where \(h_U,h_V>0\) are the actual unsigned book depths: only the squared normal-coordinate difference changes under the needed spine reflection, from \((h_U-h_V)^2\) to \((h_U+h_V)^2\). In particular, with \(P_-,Q_-\) on two distinct other sides,
\[
 d_0=h_D=\frac12
   \sqrt{\frac{B_{D,P_-}\,B_{D,Q_-}}{B_{P_-,Q_-}}}.
\]
All three \(B\)-entries are strictly positive in the family. The formula requires this certified folded sign layout; it does not assert identification of a remote different book representation.

These equations are analytic on an open neighborhood of the image tables, because their radicals and denominators are strictly positive at every family point. Composing this explicit left inverse with the map \(Y\mapsto(D_{ij}(Y))_{i<j}\) gives the identity on the \(Y\)-box. This proves injectivity and derivative rank three in intrinsic table coordinates, not just local movement of the chosen realization. The rank and local graph can also be read as an exactly three-dimensional branch of the R147 gauge-fixed realization chart: the eleven residual rows have an invertible \(X\)-Jacobian and the three \(Y\) coordinates are now independent. Other distant branches, page assignments, or a global uniform open set of all seven-site hyperbolic metrics are not claimed.

Optionally forget labels inside **this** certified family. For each site's table rows the directed checker orders its six incident lengths with strict separation. Across every pair of distinct site labels at least one of the same-index sorted-length intervals is disjoint uniformly over the entire family (minimum separating gap \(>.001\), numerical interval lower about .4628495). Thus every isometry between two members must match each site label to itself. This does not classify automorphisms or overlap for any larger, uncertified parameter region.

**Replay:** from the repository root, run `node scripts/r147-three-parameter-analytic-family-q54.mjs`. The directed interval runner was independently replayed and the analyticity, intrinsic inverse and page-count arguments independently checked. This is a computer-assisted proof of this local open family, not a Lean formalization.
