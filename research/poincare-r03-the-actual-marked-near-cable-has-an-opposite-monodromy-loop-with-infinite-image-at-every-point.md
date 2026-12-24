# The actual marked near cable has an opposite-monodromy loop with infinite image at every point

On each supplied genuine genus-three order-\(n\) near cable chart, \(n\ge2\), there is a closed loop of honest near-block \(SU(2)\) characters on which both actual peripheral restrictions stay noncentral and have opposite axis-orientation monodromies, and **every near image is infinite**. Any honest inverse-core match with the actual far block anywhere on it gives a dense representation of the actual original integral homology sphere. In particular a finite original cannot have any such core match on this loop. The near loop itself gives no compatible far point.

## 1. The two actual port pairs and the loop

Use the actual near co-core access and basis of the [marked order-\(n\) cable calculation, §1](poincare-r03-the-actual-arbitrary-order-near-cable-gives-two-far-matching-relators-and-an-exact-fixed-handlebody-power-test.md#1-read-the-old-word-and-eliminate-the-actual-stable-loop). Thus the genuine group and ordered based pairs are
\[
 \pi_1(R_n)=\langle b,a\mid[b^n,a]=1\rangle,\qquad
 (f_0,s_0)=(b^n,a),\qquad(f_1,s_1)=(b^n,ba^{-1}).
\]
These formulas use the genuine second section \(ba^{-1}\) across the near co-core, not an independent basis on the second port.

Put \(\beta=\pi/n\), with perpendicular imaginary unit quaternions \(\mathbf i,\mathbf j\). Choose \(0<\alpha_0<\beta<\alpha_1<\pi\) with both \(\alpha_j/\pi\) irrational. For \(s\in[0,1]\) let
\[
 B=e^{\mathbf i\beta},\qquad
 \alpha=(1-s)\alpha_0+s\alpha_1,\quad \eta=\varepsilon\sin(\pi s),\qquad
 A=\cos\alpha+(\mathbf i\cos\eta+\mathbf j\sin\eta)\sin\alpha ,
\]
where \(0<\varepsilon<\pi/2\) will be restricted below. This sends \(b,a\) to \(B,A\); \(B^n=-I\). The two actual sections are noncentral: \(A\ne\pm I,\pm B\), by strict tilt in the interior and the endpoint angles. Return for \(t\in[0,1]\) with
\[
 A=e^{\mathbf i((1-t)\alpha_1+t\alpha_0)},\qquad
 B=e^{\mathbf i(\beta+\delta\sin(\pi t))},\qquad 0<\delta<\pi/n .
\]
These commute, and \(B^n\) is noncentral in the return interior. This is the [same literal two-segment construction](poincare-r03-the-actual-marked-near-cable-has-an-honest-loop-with-opposite-peripheral-axis-monodromies.md) with suitably chosen endpoint and excursion parameters. On the first segment the oriented section axis at port \(0\) starts and ends at \(+\mathbf i\), and at port \(1\) it starts at \(+\mathbf i\) and ends at \(-\mathbf i\), by the signs of \(\sin(\beta-\alpha_j)\). Both axis lines on the return are constant. Thus the loop has the stated opposite monodromies, regardless of the allowed parameters chosen below.

## 2. Parameter choices exclude every finite near image

On the return, finiteness requires both generator angles to be rational multiples of \(\pi\). The strictly monotone \(A\) angle is rational in this sense at countably many parameters. For each such \(t\in(0,1)\), \(\sin(\pi t)>0\), so only countably many \(\delta\) give the second rational angle. Choose \(\delta\) outside their countable union. The endpoints already have \(A\) of infinite order.

For the first segment, use this elementary finite-rotation test to see all exclusions. A nontrivial finite subgroup \(G\) of \(SO(3)\) acts on the finite set of poles of its nonidentity rotations. If \(m_\ell\) are the stabilizer orders of pole-orbit representatives, double-counting pairs (nonidentity rotation, fixed pole) gives \(\sum_\ell(1-1/m_\ell)=2-2/|G|\). There are two or three orbits, as \(m_\ell\ge2\). In the two-orbit case both stabilizers have order \(|G|\) and \(G\) preserves an axis. In the three-orbit case the ordered triple is \((2,2,m)\) or \((2,3,3),(2,3,4),(2,3,5)\), by the strict reciprocal-sum inequality. The first triple gives \(|G|=2m\); the orbit with stabilizer \(m\) consists of two poles, and its stabilizer fixes both, so they are the antipodal fixed points of its nontrivial rotation. Thus \(G\) preserves their axis line. For the three other triples every nonidentity rotation order is at most \(5\), since its cyclic group fixes a pole. Consequently every finite \(SU(2)\) subgroup not contained in a maximal-torus normalizer has all element traces in the fixed finite set
\[
 \mathcal T=\{\,2\cos(k\pi/m):1\le m\le5,\ 0\le k<2m\,\}.
\]
This uses only the \(SU(2)\to SO(3)\) double cover and includes scalar traces.

For first-segment interior parameters, \(A,B\) do not commute, and their axes are neither equal as lines nor perpendicular. In a torus normalizer each element outside the torus is pure imaginary and perpendicular to its axis, so if one generator is nonpure the pair cannot lie in any torus normalizer. If both are pure, necessarily \(n=2\) and \(\alpha(s)=\pi/2\), at most one interior parameter. Then \(BA^{-1}\) has scalar part \(\cos\eta(s)\); requiring \(\eta(s)/\pi\) irrational excludes finite image at that parameter, removing only countably many \(\varepsilon\).

At all other interior parameters a finite image therefore requires \(\operatorname{tr} A=2\cos\alpha(s)\in\mathcal T\), restricting to finitely many \(s\). For each of those interior parameters,
\[
 \operatorname{tr}(BA^{-1})
   = 2\bigl(\cos\beta\cos\alpha(s)+\sin\beta\sin\alpha(s)
                \cos(\varepsilon\sin\pi s)\bigr)
\]
is strictly decreasing in \(\varepsilon\) on the indicated interval. Its belonging to \(\mathcal T\) removes at most finitely many choices. Choose \(\varepsilon\) outside all the excluded values. This treats the whole loop, including the first-segment endpoints by their irrational \(A\) angles.

If an actual honest inverse-core match occurs, the corresponding representation factors through the original meridional restoration, keeping the genuine near block character. Its image is infinite because that near image is infinite. It is perfect as an image of the integral homology sphere group. A proper infinite closed subgroup of \(SU(2)\) has a circle as its identity component (no two-dimensional Lie subalgebra in the imaginary-quaternion cross product), and is contained in its solvable normalizer. The closure here cannot be such a subgroup, since a perfect subgroup of a solvable group is trivial. Hence the factored representation is dense. No pointwise far compatibility, far path, or core match is inferred from the construction.