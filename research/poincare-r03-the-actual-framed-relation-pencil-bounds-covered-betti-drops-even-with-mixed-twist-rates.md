# The actual framed relation pencil bounds covered Betti drops even with mixed twist rates

Supply one closed oriented 3-manifold \(Z\) and its actual framed link \(K_1,\ldots,K_m\). This may be the genuinely lifted active link of a supplied finite cover on a marked level-twist line. Use the actual meridians \(\mu_i\), genuine framing longitudes \(\lambda_i\), and fill at \(\mu_i+n d_i\lambda_i\), with all \(d_i\in\mathbb Z\setminus\{0\}\). The signs may be mixed. Let \(D=\operatorname{diag}(d_i)\). No assertion is made that an arbitrary \(Z\) or its link admits a supplied marked level realization.

## 1. The actual homological relation space and its symmetric linking form

Write \(X\) for the actual drilled link exterior, \(V=\mathbb Q^m\) for the oriented tube-coordinate space, and \(L:V\to H_1(Z;\mathbb Q)\) for the true core-column map \(e_i\mapsto [K_i]\). Put \(T=\ker L\) and \(r=\operatorname{rank}L\). The maps \(\mu,\lambda:V\to H_1(X;\mathbb Q)\) read the actual marked meridians and push-offs. In the relative homology sequence of those genuine tubes the map \(H_2(Z;\mathbb Q)\to V\) records the oriented intersections with the old core classes. Duality identifies its image as \(T^\perp\) in the standard tube pairing. Thus \(\ker\mu=T^\perp\), \(\operatorname{im}\mu=\ker(H_1(X)\to H_1(Z))\), and \(\dim H_1(X)=b_1(Z)+m-r\).

Identify \(\operatorname{im}\mu\) with \(T^*\) by sending \(\mu(w)\) to \(u\mapsto u^Tw\). This is well-defined because \(\ker\mu=T^\perp\). For \(v\in T\), the actual marked pushed longitude combination \(\lambda(v)\) lies in \(\operatorname{im}\mu\). Its corresponding functional is
\[
            u\longmapsto \mathcal L(u,v)=
            \operatorname{lk}_Z\bigl(\textstyle\sum_i u_i K_i,\ \sum_j v_j K_j^{\mathrm{fr}}\bigr).
\]
Both rational combinations are nullhomologous in \(Z\), so bounding rational chains give an unambiguous linking number. The equality with the functional follows by computing it on each genuine meridian disk. The linking form on \(T\) is symmetric: ordinary linking of disjoint nullhomologous combinations is symmetric, and moving the old core slope to one small framed parallel and the already pushed one back to the core in the actual disjoint tubes gives the same comparison. The other displaced copy keeps the same true framing (opposite parallel translates are isotopic off the core). This checks the diagonal as well as the cross terms. There is no claim that arbitrary individual cores with nonzero homology admit an intrinsic rational linking number.

## 2. Exact Betti formula and the mixed-sign test

For \(n\ne0\), the true slope map \(\mu+n\lambda D\) projects to \(n L D\) in the reference \(H_1(Z;\mathbb Q)\), of rank \(r\). Its domain projecting to zero is \(D^{-1}T\), mapped into the actual meridian subspace. Write an input there as \(D^{-1}v\). Under the preceding identification of the codomain with \(T^*\), the restricted map has matrix
\[
               B+n\mathcal L,\qquad B(u,v)=u^TD^{-1}v\quad(u,v\in T).
\]
Thus for every nonzero integer \(n\), exactly
\[
             b_1(Z_n)=b_1(Z)-r+\operatorname{nullity}(B+n\mathcal L).
\]
Indeed the full slope rank is \(r+\operatorname{rank}(B+n\mathcal L)\) and \(\dim T=m-r\). The formula intentionally does not use \(n=0\), where the projection of the slope map to \(H_1(Z)\) is zero rather than rank \(r\).

At a generic integer the nullity of this pencil is at most \(\operatorname{nullity}B\), since a maximal nonzero minor at zero is a nonzero polynomial. Choose any basis of the actual span of the core classes so \(L\) has full row rank \(r\) on this span. Then
\[
          \operatorname{nullity}B
             =\dim(D^{-1}T\cap T^\perp),\qquad
          r-\operatorname{nullity}B=\operatorname{rank}(L D L^T).
\]
The first identity follows by applying \(D^{-1}\) to a vector in the radical on \(T\); the second follows because \(L^T\) identifies the row-coefficient space with \(T^\perp\). Consequently the generic Betti drop is at least \(\operatorname{rank}(L D L^T)\). This number is independent of the chosen basis of the core span by congruence. A genuine nonzero weighted core matrix therefore suffices for a strict drop even in mixed signs; if the matrix vanishes the complete relation pencil can still be checked, and no nullity conclusion is made from its vanishing. The same-handed situation gives \(\operatorname{nullity}B=0\), recovering the old exact generic condition.

When the link is the actual lifted one in a supplied connected degree-\(N\) cover, carry out the true common refinement preserving the entire degree-\(N\) tuple inventory. This replaces the lifted rates by a nonzero common multiple if necessary, which neither changes the exact notion of generic drop nor whether the weighted core matrix is nonzero. A genuine strict drop is then an input to the [actual covered Betti sum veto](poincare-r03-one-actual-degree-n-cover-betti-drop-vetoes-finite-homology-sphere-returns-on-a-marked-twist-line.md), without asserting existence of such a cover or using a sign assumption beyond the stated sufficient condition.
