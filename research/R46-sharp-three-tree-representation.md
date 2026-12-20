# R46: Exactly three tree factors suffice for the nine-point metric model

For the nine marks of [R41](R41-hyperbolic-nine-cross-routing-gap.md) at signed axis radii 1 and 2, we determine the minimum number of real-tree factors in a model with the \(\ell_2\) product metric and one arbitrary Hilbert factor. The minimum is **three**. This is a metric product result, not a product theorem for spectral points.

Put
\[
 k_{st}=\frac{h_{st}^2-s^2-t^2}{2st},\qquad
 (k_1,k_2,k_3)=(k_{11},k_{12},k_{22}).
\]
The rational enclosures in R41 imply
\[
.1450<k_1<.1453,\quad .2437<k_2<.2440,\quad .3959<k_3<.3962.
\]
In particular \(k_1<k_2<k_3\) and \(k_1k_3<k_2^2\).

## Two trees are insufficient

An isometric placement in the product sends the marked points of each axis to one constant-speed geodesic in each factor. Indeed the axis distances saturate triangle inequalities. The componentwise triangle inequality followed by the Euclidean triangle inequality on vectors of component distances must then have equality in both steps. This forces the same geodesic proportions in each component, including constant projections of zero speed.

Write \(a_j,b_j\) for the speeds of the two axes in tree \(j\). For a fixed pair of signed rays a tree contributes the distance \(a_js+b_jt-2m\), where \(m=\min(a_js,b_jt,\ell_j)\) and \(\ell_j\) is their common initial length in that tree. If both speeds are nonzero, positive overlaps in one tree form a partial matching of the two positive/negative ray sets: the opposite rays of an axis share no positive segment. A zero speed cannot contribute an overlap. Let \(\gamma\) be the dot product of the Hilbert velocities, and \(P=\sum_j a_jb_j\). The total component speed squared is 1 for either axis. Expanding the squared distance in the product gives
\[
k_{st}=P-\sigma\tau\gamma-\frac{2}{st}
  \sum_j F_{\ell_j}(a_js,b_jt),\quad
F_\ell(u,v)=m(u+v-m),
\]
for signs \(\sigma,\tau\). Without a positive overlap, \(k_{st}\) would be constant in \(s,t\) for that sign pair. Hence with at most two trees there must be exactly two, each contributing a complementary perfect matching, with one overlap term for each sign pair.

Fix a matching factor. Equality of the two interchanged mixed distances gives \(F_\ell(a,2b)=F_\ell(2a,b)\). If \(a>b\) and \(\ell\le b\) then the second term is larger by \(\ell(a-b)>0\). If \(a>b\) and \(\ell>b\), the second is \(2ab\); equality requires \(\ell\ge\min(a,2b)\) because \(m(u+v-m)\) is strictly increasing until \(m=\min(u,v)\). In that case the \(11\) and \(12\) terms are both saturated, so their values divided by \(st\) agree, contradicting \(k_1<k_2\). Swap \(a,b\) for the other case. We obtain equal positive speeds \(w\) in this factor and \(0<\ell<w\) (otherwise the \(11,12\) terms again saturate).

Then for its signed pair
\[
k_{st}=P-\sigma\tau\gamma-2w\ell(1/s+1/t)+2\ell^2/(st).
\]
The differences \(A=k_2-k_1=w\ell-\ell^2\) and \(B=k_3-k_1=2w\ell-\tfrac32\ell^2\) fix \(\ell^2=2(B-2A)\) and then \(w\). Thus the two factors have the same speeds and overlap lengths. The four signs force \(\gamma=0\), so \(P=2w^2\) and \(k_{st}=2(w-\ell/s)(w-\ell/t)\). This implies \(k_1k_3=k_2^2\), contradicting the strict interval inequality above.

## An explicit three-tree construction

Keep \(A=k_2-k_1,\ B=k_3-k_1\), and define
\[
\mu=B-2A,\quad C=2B-3A,\quad S=k_1+4(B-A),\quad
w^2=C^2/(2\mu),\quad \ell_0=\sqrt{2\mu},\quad \ell=\sqrt\mu.
\]
Choose positive \(a,b\) with \(a+b=C/\sqrt\mu\) and \(2ab=S-w^2\). Use \(\rho^2=1-4w^2+S\). To see that the construction is valid, the displayed brackets imply
\[
\begin{split}
.0529<\mu<.0541,\quad .2048<C<.2066,\quad .7526<S<.7553,\\
.387<w^2<.404,\quad .0374<(a+b)^2-4ab<.1108.
\end{split}
\]
They also give \(a+b>.878\) and \(\sqrt{(a+b)^2-4ab}<.334\), so both roots exceed \(.272>\ell\). Moreover \(w>.622>\ell_0\) and \(\rho^2>.1366\).

Use the following rooted trees. In each tree there are two disjoint trunks from the root. At the end of each trunk its two assigned signed rays fork.

* In tree 0 match like signs, with speed \(w\) for both axes and trunk length \(\ell_0\).
* In trees 1 and 2 match unlike signs, with speeds \((a,b)\) and \((b,a)\) and both trunk lengths \(\ell\).

Mark radii 1 and 2 along each ray at its assigned speed times its radius. The speed bounds place all marks beyond the forks. In the Hilbert plane use orthogonal axes of speed \(\rho\). The identities \(a^2+b^2=3w^2-S\) and \(\rho^2+w^2+a^2+b^2=1\) make all 20 axial/center distances exact. The common cross baseline in the squared distance is \(s^2+t^2+2stS\). For like signs tree 0 subtracts \(4[C(s+t)-2\mu]\) from it. For unlike signs the two remaining trees together subtract the very same quantity. Dividing the correction by \(2st\) gives \(4C-4\mu,\ 3C-2\mu,\ 2C-\mu\) for \(11,12,22\). Subtracting these from \(S\) gives \(k_1,k_2,k_3\) exactly. This proves all 16 remaining distances.

The [Lean 4.19 arithmetic audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50653806460/job/156301086844) verifies the strict determinant inequality and the bounds for \(\mu\) conditional on the stated rational enclosures. The two theorems use only `propext` and `Quot.sound`. It does not formalize the production of the enclosures, tree geometry, or spectral compatibility. The upper model uses one common metric product only. The constituent trees and plane being individually spectral does not supply a single compatible spectral point on their marked product. That finite compatibility step remains open here.
