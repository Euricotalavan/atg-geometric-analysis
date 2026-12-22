# Unequal absolute offsets cannot share one fixed-base Hilbert correction

The entire single-leaf H³ construction from R189 uses the base point \(x\in\mathbb H^2\) as first coordinate and an independently constructed Hilbert correction as second. Here is an exact obstruction to extending **that geometric architecture** to two full leaves of different absolute offsets. It does not assume any particular compatible prices on the old leaf, and says nothing negative about arbitrary spectral realizations. The first argument fixes the base coordinate; the subsequent sections remove that restriction and establish a finite gap for any proper CAT(0) topological plane × Hilbert factor.

Let the signed offsets be \(a,b\), let \(c_i=\cosh i\) for \(i=a,b\), and write \(r=d_{\mathbb H^2}(x,y)\). For \(i,j\in\{a,b\}\) the exact mixed H³ distance \(D_{ij}(r)\) between their normal lifts satisfies
\[
 \cosh D_{ij}(r)=c_i c_j\cosh r-\sinh i\,\sinh j.
\]
In particular at the same base point the mixed distance is \(|a-b|\). Suppose there were a real Hilbert space and maps \(\Phi_i\) of the base for which their lifts simultaneously embed in \(\mathbb H^2\times_2\mathcal H\) as \((x,\Phi_i(x))\). Put \(V(x)=\Phi_a(x)-\Phi_b(x)\). Then \(\|V(x)\|=|a-b|\) and the standard squared-distance polarization identity gives
\[
 \langle V(x),V(y)\rangle
     =D_{ab}(r)^2-\frac{D_{aa}(r)^2+D_{bb}(r)^2}{2}.
\]
Indeed (for each pair) the base term \(r^2\) cancels and \(D_{ab}=D_{ba}\).

For \(r\to\infty\), expansion of \(\operatorname{arcosh}(C\cosh r-D)\) gives
\[
 D_{ij}(r)=r+\log c_i+\log c_j+O(e^{-r}).
\]
The \(r^2\) and \(r\) terms cancel in the polarization; the constant tends to
\[
 -(\log\cosh a-\log\cosh b)^2.
\]
If \(|a|\ne|b|\), let \(\kappa>0\) be half its absolute value. For all sufficiently distant \(x,y\) the inner product is at most \(-\kappa\). Pick arbitrarily many base points pairwise beyond that distance, for example along a complete geodesic with sufficiently large successive spacing. For N of them,
\(\|\sum V(x_i)\|^2\le N|a-b|^2-\kappa N(N-1)\), negative for sufficiently large N. This contradiction already uses finitely many sites of the two leaves but allows completely arbitrary Hilbert dimension.

Thus no set of three distinct full offset leaves can share the prescribed base-coordinate Hilbert architecture (two of them would have different absolute offsets). The **only** distinct full two-leaf case not excluded by this sign argument is a symmetric pair \(\pm a\), for which the Gram tends to zero and a different test is needed. The theorem does not preclude compatible prices from other geometries, nor does it contradict the unrestricted *single*-leaf construction.


---

# Two unequal absolute-offset leaves cannot use any full hyperbolic-plane × Hilbert embedding

Let \(S_a,S_b\subset\mathbb H^3\) be the two entire equidistant lifts of the same complete plane \(\mathbb H^2\), at signed finite offsets \(a,b\) with \(|a|\ne|b|\). Then \(S_a\cup S_b\) with its ambient metric has no isometric embedding into \(Y\times_2 E\) where Y is any complete real hyperbolic **plane** of constant negative curvature and E any real Hilbert space. In particular the conclusion is not restricted to unchanged base coordinates: both projected locations at a common foot can vary arbitrarily. It is a product-architecture obstruction, not a statement about general compatible prices. For a fixed Y the same proof with compactness gives a qualitative positive additive floor on some finite subtable.

Write \(i(x)\) for a point on leaf i over \(x\in\mathbb H^2\), and \(D_{ij}(r)\) for its ambient distance to leaf j over a base point at distance r. Put \(c_i=\cosh i\). The hyperboloid formula gives
\[
 \cosh D_{ij}(r)=c_i c_j\cosh r-\sinh i\sinh j,
 \quad D_{ij}(r)=r+\log c_i+\log c_j+O(e^{-r})
 \quad(r\to\infty).
\]
For each single leaf \(r\le D_{ii}(r)\le r+2\log c_i\): in \(D_{ii}=2\,\operatorname{arsinh}(c_i\sinh(r/2))\), the upper inequality follows by comparison with \(\sinh(r/2+\log c_i)\); the lower is immediate.

## 1. Any single leaf's Hilbert displacement is uniformly sublinear

Suppose \(i(x)\mapsto(f_i(x),H_i(x))\) is part of the alleged embedding. At any chosen base \(x\), take three base ray tips \(y_1,y_2,y_3\) at base radius R with directions separated by \(120^\circ\), including any prescribed \(y_1\) at base distance R. Distances from the image of \(i(x)\) to the image tips are \(R+O(1)\) and from one tip to another \(2R+O(1)\), uniformly over the basepoint and direction. For example the base tip-to-tip distance is \(2\operatorname{arsinh}((\sqrt3/2)\sinh R)\), between \(2R+2\log(\sqrt3/2)\) and \(2R\). In the CAT(0) product, the midpoint between any two image tips lies \(O(\sqrt{R+1})\) from the image of \(i(x)\) by the squared midpoint inequality: the leading \(R^2\) cancels exactly.

The Hilbert coordinate of each such midpoint is the corresponding ordinary average. Let \(w_j=H_i(y_j)-H_i(x)\). All three pair sums \(w_j+w_k\) have norm \(O(\sqrt{R+1})\); expressing \(2w_1\) as \((w_1+w_2)+(w_1+w_3)-(w_2+w_3)\) gives
\[
 \|H_i(x)-H_i(y)\|=O(\sqrt{1+d(x,y)})
\tag{1}
\]
uniformly. Subtract its squared contribution from the leaf squared metric and divide the squared comparison by the sum of distances. For \(r\ge1\), the sum is at least r, hence
\[
 \big|d_Y(f_i(x),f_i(y))-d_{\mathbb H^2}(x,y)\big|\le C_i
\tag{2}
\]
for a fixed finite constant. The bounded small-distance case follows directly from the single-leaf estimate. Thus \(f_i\) is a multiplicative-one rough isometric embedding; it is not assumed equal to x, injective at small scales, or onto on finite points.

## 2. The projected boundary sees every direction

For any rough isometric embedding between two real hyperbolic planes of fixed negative curvature, (2) bounds the change of every finite Gromov product, based at a matched reference pair, by \(3C_i/2\). For an actual base ray this product between radius-s and radius-t points is \(\min(s,t)\), so its projected points diverge and their mutual Gromov products tend to infinity. In a hyperbolic plane this forces a unique limiting ideal direction: in polar coordinates the cosine law is
\[
 \cosh(k\,d)=\cosh(k(s-t))+(1-\cos\theta)\sinh(ks)\sinh(kt)
\]
for curvature \(-k^2\). At large radii the quotient of the left side by \(e^{k(s+t)}\) tends to \((1-\cos\theta)/4\) along any angularly converging sequence. Thus the Gromov product diverges precisely for coincident limiting angles (possibly with different radial parameters). Compactness of the angle circle gives the unique limit above. Distinct ideal ends of the original plane have bounded pair Gromov products and therefore must map to different ideal ends. If original ends approach each other, their limiting Gromov product tends to infinity by the same polar formula; the bounded change of products makes their projected ideal ends approach each other. This proves a continuous injective map of the boundary circle into the boundary circle.

Such a map is onto: otherwise its compact image is a circle embedded in the complement of a point, which is a real line; no connected compact subset of a line is homeomorphic to a circle. Thus for the projection \(f_a\), every ideal end of Y occurs along some original base ray. No boundary regularity theorem or exact equality of curvature scales is required.

## 3. Compare asymptotics to two fixed same-foot lifts

Fix any one base x and put \(p=f_a(x)\), \(q=f_b(x)\). The two Hilbert images \(H_a(x),H_b(x)\) have bounded fixed separation, at most \(|a-b|\) since the corresponding actual hyperbolic sites are on one normal geodesic. Let y move out along any base geodesic ray from x with \(r=d(x,y)\to\infty\), and use its lift on leaf a. By (1) and the squared-distance difference Cauchy–Schwarz bound, the difference of the two Hilbert squared distances from \(H_a(y)\) to the fixed Hilbert sites above x is \(O(\sqrt r)\). On the other hand the difference of the **total** squared distances from \(a(y)\) to \(a(x)\), respectively \(b(x)\), is
\[
 D_{aa}(r)^2-D_{ab}(r)^2=2r(\log c_a-\log c_b)+O(1).
\]
Subtracting the Hilbert contribution and dividing by \(2r\), the remainder has the same limit. Both base Y distances to p and q are \(r+O(1)\) by (2) for leaf a and by the fixed \(d_Y(p,q)\). Consequently their ordinary base distance difference tends to
\[
 d_Y(f_a(y),p)-d_Y(f_a(y),q)\ \longrightarrow\ \log c_a-\log c_b.
\tag{3}
\]

If the projected ideal direction is \(\xi\), the left limit in (3) is the normalized Busemann difference for p and q at \(\xi\). It follows directly in the Lorentz model, for curvature \(-k^2\), by writing the escaping point as \((\cosh(kR),\sinh(kR)\omega_R)\) with \(\omega_R\to\xi\): the limit is \(k^{-1}\log[(p_0-p'\cdot\xi)/(q_0-q'\cdot\xi)]\). By §2, (3) holds for **every** ideal end of Y. If \(p\ne q\), take the two opposite ends of their complete geodesic; the limits are opposite signs of \(d_Y(p,q)\) and cannot be the same constant. If \(p=q\), all limits are zero. Hence in either case the common constant in (3) must be zero, contradicting \(|a|\ne |b|\).

The boundary circle is essential: an injection into the ideal boundary of a larger-dimensional hyperbolic factor need not fill every direction. The obstruction also does not exclude the exact full symmetric \(\pm a\) two-leaf result.

## 4. Fixed-curvature finite qualitative consequence

For a fixed isometry class of Y, if every finite table on these two leaves could be approximated arbitrarily accurately in \(Y\times_2 E_n\) with varying Hilbert dimension, use increasing dense finite menus and a pointed metric ultralimit. Move the basepoint of each Y factor to a common chosen origin by an isometry. Y is proper, so its pointed ultralimit is the same Y. Bounded Hilbert coordinate sequences give a genuine Hilbert ultralimit by taking limits of inner products. Squared product distances commute with those bounded limits. Thus the dense menus would yield an isometric embedding of the complete pair of leaves into \(Y\times_2 E_\infty\), contradicting §§1–3. Therefore some finite table has a positive uniform error floor for this fixed hyperbolic plane product family. No numerical floor, no statement for arbitrary CAT(0) surface factors, and no overall spectral impossibility are inferred.

## Uniform finite strengthening: arbitrary proper CAT(0) plane factors, not necessarily hyperbolic

If \(|a|\ne|b|\), some fixed finite subtable of the two H³ offset leaves has a positive additive error floor over **all** products \(Y\times_2 E\) with \(Y\) a proper CAT(0) metric space homeomorphic to the plane and \(E\) any Hilbert space. Both the projected maps and the plane metric may vary. This is stronger than the earlier fixed-curvature ultralimit argument and requires no compactness for the class of planes. The plane hypotheses are used exactly to ensure that true distance spheres are circles and every nontrivial geodesic segment lies on a complete line, as in [Chinen–Hosaka, Proposition 1.1 and Lemma 2.2(3)](https://arxiv.org/pdf/0811.1325). It concerns this product architecture only.

### A. Finite CAT(0) midpoint controls

Choose a fixed base point x in the common original hyperbolic plane. Ultimately choose a large radius T and an even regular angular grid \(y_0,\ldots,y_{N-1}\) on its base radius-T circle, with consecutive base distances at most 1. This is possible for each T by fine angular mesh. Include their lifts on leaf a, both lifts of x, and the following finite auxiliary marks on leaf a: for each base pair \((x,y_j)\) and each antipodal circle pair \((y_j,y_{j+N/2})\), include the two remaining \(120^\circ\) tips of the base 3-ray test centered at its first point, all with radius equal to that pair's base distance. Duplicate marks are a single label. This is a finite table determined entirely by the target, before choosing the approximating plane.

Suppose a product placement approximates this table within \(\epsilon\le1\). Set \(B=2\log\cosh a+1\) and \(D=\log(4/3)+1\). In each auxiliary test of base radius R (here R=T or \(2T\)), the three placed tip radii are at most \(R+B\) and their mutual distances are at least \(2R-D\), by the exact single-leaf inequality and the base \(120^\circ\) cosine law. At large R the CAT(0) squared midpoint inequality puts each tip-pair midpoint at squared distance at most
\[
 (R+B)^2-(R-D/2)^2\le (2B+D)R+B^2
\]
from its center. Projecting these midpoint identities to \(E\) and using the three pair sums shows that each Hilbert tip displacement in this test is at most \(K\sqrt{R+1}\), where \(K\) depends only on a and can be chosen independent of \(\epsilon,Y,E,T,N\). If \(f_a(y_j)\) denotes the corresponding plane projection, the relevant projected factor distance is then within a fixed \(C\) of its exact base comparison R: its square is the total squared distance minus an \(O(R+1)\) Hilbert square, while the total distance lies in \([R-1,R+B]\). For \(R\ge1\) divide the lower squared error by a sum of distances at least R, and use the immediate upper bound \(R+B\). Thus all projected sample radii about \(p=f_a(x)\) lie in \([T-C,T+C]\); their projected antipodal distances are at least \(2T-C\). Consecutive projected samples are at distance at most \(A=B+1\) by the full target single-leaf estimate at base distance at most 1.

### B. A finite approximate circle supplies actual opposite line directions

Let \(q=f_b(x)\) and \(s=d_Y(p,q)\le |a-b|+1=:M\). Join the consecutive projected samples by the actual short plane geodesics, parameterizing the resulting loop by the original circle parameter so the lower interval endpoint of an antipodal parameter belongs to its antipodal sample index (also at grid boundaries). Set
\[
 R_*=T-C-A-1>0.
\]
The loop stays outside this radius about p. Radially retract it to the actual metric sphere of radius \(R_*\) along the unique geodesics from p; the retraction is continuous by CAT(0) geodesic dependence on endpoints. Each retracted point of the interval indexed by j lies within
\[
 D_*:=2C+3A+1
\]
of its actual sample \(f_a(y_j)\): the old short edge point is within A of that sample and its radial radius is at most \(T+C+A\). Two antipodal parameters cannot retract to the same point when \(2T-C>2D_*\), since their associated projected samples have distance at least \(2T-C\). The retracted loop must therefore be onto this metric sphere, which is a circle by the cited plane theorem. Otherwise its image lies in the complement of one point, homeomorphic to a real line, and the continuous scalar loop would have equal values at some antipodal pair (subtract opposite values and use the intermediate value theorem). This uses neither a continuous embedding of the original sphere nor a global quasi-isometry of the approximating plane.

If \(s>0\), extend the actual segment p–q to a complete line in \(Y\). By surjectivity there are two projected **original samples** \(Y_+,Y_-\) within \(D_*\) of the line's forward and backward sphere points \(Z_+,Z_-\) at radius \(R_*\), respectively. For \(Z_+\) take \(R_*>M+D_*+1\), so q is on \([p,Z_+]\). Put \(L=d(p,Y_+)\ge R_*-D_*\); the CAT(0) squared chord inequality on \([p,Z_+]\) at fraction \(s/R_*\) gives
\[
 d(q,Y_+)^2\le (L-s)^2+\frac{s}{R_*}
       \bigl[d(Z_+,Y_+)^2-(L-R_*)^2\bigr]
 \le (L-s)^2+sD_*^2/R_* .
\]
The ordinary triangle lower is \(d(q,Y_+)\ge L-s\). Consequently
\[
 \left|d(p,Y_+)-d(q,Y_+)-s\right|
 \le \frac{sD_*^2}{2R_*(R_*-D_*-s)}=O(T^{-2})
\]
uniformly. For \(Z_-\) the same calculation with p and q swapped, using the segment \([q,Z_-]\) of length \(R_*+s\) and its point p at distance s from q, gives \(d(p,Y_-)-d(q,Y_-)=-s+O(T^{-2})\). If \(s=0\), both distance differences are exactly zero and no choice of a line is needed.

### C. A common nonzero slope contradicts these two signs

Put \(\kappa=\log\cosh a-\log\cosh b\ne0\). At any original base sample \(y_j\) of radius T, the target difference of squared distances from \(a(y_j)\) to \(a(x)\) and \(b(x)\) divided by \(2T\) equals \(\kappa+O(T^{-1})\) by the exact hyperboloid asymptotic. Replacing the two distances by the product placement changes this quotient by at most \(3\epsilon\) for sufficiently large T: each original distance is \(T+O(1)\), so each square error is at most \(\epsilon(2T+O(1))\).

The corresponding difference of the two Hilbert squared contributions is \(O(\sqrt{T+1})\), since the Hilbert displacement to \(a(x)\) is bounded by the auxiliary estimate and the same-foot Hilbert separation of the two fixed lifts is at most M. Divide by \(2T\) and subtract. The sum of the two plane distances in that difference is \(2T+O(1)\), by the projected sample radius estimate and \(d(p,q)\le M\). Their plain distance difference is bounded by M, so factoring the squared difference shows, uniformly for all samples,
\[
 \big|d(Y_j,p)-d(Y_j,q)-\kappa\big|
    \le 3\epsilon+O(T^{-1/2}).
\]
Apply to the two line-direction samples of §B, add the two estimates, and get
\(2|\kappa|\le6\epsilon+O(T^{-1/2})\). If \(p=q\), use any sample twice with the same conclusion. Fix T sufficiently large that the uniform error is below \(|\kappa|/2\), then fix \(0<\epsilon_0\le\min(1,|\kappa|/16)\). This is a contradiction for every \(\epsilon\le\epsilon_0\). The choices of T, grid and auxiliary marks depend only on the two offsets; the plane factor did not enter them. The proof is a finite qualitative gap and deliberately claims no small optimal witness or numerical universal floor independent of the offsets.
