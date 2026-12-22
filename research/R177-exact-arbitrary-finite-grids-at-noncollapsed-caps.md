# Exact finite mixed grids near any positive hyperbolic cap

**Theorem.** Use the admissible pure-plane price regime of R145b and the actual two-controller second-jet block of R176. Fix \(A,B>0\) and any two finite lists of distinct real offsets \((s_i)_{i=1}^n\), \((t_j)_{j=1}^m\). For every sufficiently small \(\varepsilon>0\), there is one genuine three-bank, two-convex-seam price with a common actual origin O and positive axial labels
\[
 X_i=X(A+\varepsilon s_i),\qquad Y_j=Y(B+\varepsilon t_j)
\]
in their true O-based unit arclengths. Every mixed distance is exactly \(h(A+\varepsilon s_i,B+\varepsilon t_j)\), where \(h(a,b)=\operatorname{arcosh}(\cosh a\cosh b)\); all distances from O and all within-rail distances are exact too. The prescribed arrays need not be generic, and may be ordinary equally spaced arrays. The price is reselected as a function of the arrays and \(\varepsilon\); no promise is made about independently fixed full anchor prices, negative rails, or a dense family in a fixed positive-width rectangle.

The essential distinction from high-order jet matching is that the first seam is permitted independent local **position** corrections at finitely many separated contacts. The cost in its second derivative tends to zero because the baseline already matches the complete second jet.

## 1. Separate all first-seam contacts by reselecting the original free arm

Write \(J=h(A,B)\), \(\alpha=\sqrt{1-h_a(A,B)^2}>0\), \(\beta=\sqrt{1-h_b(A,B)^2}>0\). Fix the R176 branch including non-grazing geometry and the strict axial guards. Its final arm \(r\) can vary over an open positive interval. Its first arm
\[
 \ell=L-\frac{D}{L-r},\qquad L=\tanh(J/2),\quad D=(J-2L)/\sinh J>0
\]
varies strictly on that interval. All strict physical conditions in R176 continue to hold for sufficiently small positive \(r\). The first-seam arclength tangent coordinate has derivative proportional to the first transverse displacement \(z_1\), with nonzero proportionality from non-grazing. At the fixed cap, the transverse energy (3) of R176 gives total transfer
\(\left(\begin{smallmatrix}\cosh J&\sinh J\\\sinh J&\cosh J\end{smallmatrix}\right)\). Therefore its initial derivative and first-hit displacement satisfy
\[
 z'_0=\frac{z_3-\cosh J\,z_0}{\sinh J},
 \qquad
 z_1=z_0+\ell z'_0
       =(1-\ell\coth J)z_0+\ell\operatorname{csch}J\,z_3. \tag{1}
\]
The signed endpoint velocities are \(z_0=\pm\alpha\,da,z_3=\pm\beta\,db\), with the same sign as per R176. In the fixed orthonormal coordinate system along the first seam cap's tangent and inward normal, first-hit abscissa \(x\) differentiates by the same nonzero common multiple of \(z_1\): abscissa derivative equals signed seam-arclength derivative at the cap. Both coefficients in (1) are positive because \(\ell<\tanh(J/2)<\tanh J\), before multiplying by the signed nonzero tangential factor. Their coefficient ratio in actual endpoint parameter directions is
\[
 R(\ell)=\frac{\alpha}{\beta}\left(\frac{\sinh J}{\ell}-\cosh J\right)>0.
\]
This strictly varies with \(r\). For two distinct grid rows \((i,j),(k,l)\), equality of their first-hit derivatives in \(\varepsilon\) requires \(R(\ell)(s_i-s_k)+(t_j-t_l)=0\). If their \(s\) or \(t\) index agrees, equality is impossible by nonzero coefficients and distinct offsets; otherwise at most one \(r\) is bad. Choose any legal \(r\) outside this finite set. If R176 is built after interchanging the rails, use (1) in the constructed left/right order and swap the two offset lists as well. Nothing is changed physically by relabeling the outputs.

The exact unperturbed first contact for each row then has abscissa
\(x_{ij}(\varepsilon)=\varepsilon v_{ij}+O(\varepsilon^2)\) with all \(v_{ij}\) distinct. In particular the first contacts lie in the original smooth boundary arc and are mutually separated by \(c\varepsilon>0\) for all sufficiently small \(\varepsilon>0\). The single-row case does not need separation; take any fixed positive \(c\) and reduce \(\varepsilon\) as needed.

## 2. Exact scalar calibration for each row

Use coordinates \(P_1=(0,0)\) in the first seam's registered tangent graph \((x,f(x))\) with upward direction the fixed unit inward normal \(\widehat n_1\) at the cap. This original arc is smooth, \(f(0)=f'(0)=0\), \(f''(0)>0\). The second seam has the unchanged regular smooth arc of R176. The distance functional of its two contacts is the sum of three nonzero smooth Euclidean arm lengths.

Temporarily translate only the first local arc by \(d\widehat n_1\), and regard the endpoint offsets \(p,q\) from \(A,B\) and \(d\) as independent real parameters near \((0,0,0)\). The stationarity system on the two regular contact arcs retains its invertible tangential Hessian from R176, so it has unique nearby smooth contacts and stationary length \(F(p,q,d)\). This is a local definition; it does not assume the entire seam moved or that geometry with the temporarily shifted arc has already been priced. By differentiating at the cap and using stationary tangents,
\[
 \partial_d F(0,0,0)
 =(E_{\rm in}-E_{\rm out})\cdot\widehat n_1=2c_1>0, \tag{2}
\]
where \(c_1\) is the non-grazing normal incidence at gate 1. Smoothness gives a uniform positive lower bound near the cap. The parametric IFT applied to
\(F(p,q,d)=h(A+p,B+q)\) thus gives a unique small smooth adjustment \(d=d(p,q)\). At \(d=0\) the second-jet match gives a length residual \(O((|p|+|q|)^3)\); using the derivative lower bound in (2) by the mean value theorem, 
\[
 |d(p,q)|\le C (|p|+|q|)^3.
\]
Smooth dependence of the contacts on \(d\) gives the same order bound for the change of their local coordinates relative to \(d=0\). For grid row \((i,j)\), take \(p=\varepsilon s_i,q=\varepsilon t_j\). Its new first contact is within \(O(\varepsilon^3)\) of \(x_{ij}(\varepsilon)\). It still has both gradients pointing strictly into the corresponding seams, since stationarity eliminates tangential components and the inward components were strictly positive at the cap and vary continuously.

## 3. Assemble one actual convex first seam and certify all routes jointly

Fix a smooth bump \(\chi\) supported in \((-1,1)\), with \(\chi=1\) on \([-1/2,1/2]\). For \(\eta=c\varepsilon/4\), replace the first seam's lower boundary graph near its cap by
\[
 \widetilde f(x)=f(x)+
 \sum_{i,j} d(\varepsilon s_i,\varepsilon t_j)
       \chi\!\left((x-x_{ij}(\varepsilon))/\eta\right). \tag{3}
\]
The supports are pairwise disjoint and, in the tangent chart, are away from the boundary of a fixed small interval where the original \(f''\) has a positive lower bound. The sup perturbations of the function and its first and second derivatives are \(O(\varepsilon^3)\), \(O(\varepsilon^2)\), \(O(\varepsilon)\), respectively. Pairwise disjoint supports ensure no accumulation across rows in these sup bounds. For sufficiently small \(\varepsilon\), the new lower boundary is strictly convex there. The entire first seam is a convex body: its lower vertical fiber function equals the old convex lower function off this interval, agrees with it near both ends of the interval, and has positive second derivative on the modified part; its upper vertical fiber function is unchanged and concave. On a sufficiently small closed interval about the cap abscissa the original thickness is bounded below by a positive constant, since the original seam contains a truncated disk with interior just above its tangent cap. Thus the two graphs mean nonempty vertical fibers throughout. Equivalently, the new seam is the intersection of the epigraph of the new global lower function and the hypograph of the old upper function, on the same compact abscissa interval. It is within \(O(\varepsilon^3)\) Hausdorff distance of the old seam, so the separated-seam condition persists. This construction allows either sign of each \(d\).

The fixed actual axial guard \(S_1\in OF\) was strictly on the inward side of the first cap's tangent line. Its ordinate in this chart is therefore a fixed positive number. Modification (3) occurs only in a band whose abscissae tend to 0 and whose heights of modified fibers tend to 0. Consequently \(S_1\) remains in the new seam: if its abscissa is nonzero it is outside the bump supports for small \(\varepsilon\), and if it is zero its fixed positive ordinate stays above the modified lower graph, with upper graph unchanged. The second guard \(S_2\) and second seam are unchanged. The nearby axial labels lie on the original straight outer-page rays, beyond their respective fixed seam guards by a strict arclength gap. Each axial route through its fixed guard is still the true O-to-label geodesic: it attains the unfolded Euclidean endpoint separation and no broken path crossing the seam can do better by the Euclidean triangle inequality. Within-rail distances are those of the pure outer page. This explanation also covers an axial crossing region that meets a bump abscissa; no separation of every axial intersection abscissa from the mixed contact abscissae is needed.

Each contact computed in §2 for row \((i,j)\) stays in the \((i,j)\) bump's flat plateau, since its abscissa moved by \(O(\varepsilon^3)\), much less than the plateau width. As a result both it and its local arc are exactly the translated ones in that row's stationarity computation, while its second contact is unchanged from that computation. The joint Euclidean norm sum is convex in the contact positions in the product of the two actual convex seams. At these realized contacts both gradients are positive multiples of the actual inward normals; their supporting halfplanes therefore imply global minimality in the entire product, not just among contacts near the cap. In particular adding the other bumps does not create a cheaper route for an already calibrated wire. By R145b the two disjoint planar seams induce this exact three-arm min metric in **one** compatible price, using the same admissible pure-plane price on all banks. This proves all mixed distances simultaneously alongside the axial ones.

If 0 occurs among both offset arrays and retaining the original cap contacts is desired, the calibration in that row is exactly \(d(0,0)=0\), and no other bump reaches the original cap contact; the cap route and local jet there are unchanged. More generally this theorem only changes ports near the cap and retains its baseline geometry away from those ports. It does not infer retention of an older unrelated spectral character from retaining metric wires.

## 4. A quantitative example and its limit

For the regular \(N\times N\) arrays \(s_i=(i-1)/N,\ t_j=(j-1)/N\), choose once and for all a legal \(r\) with \(R(\ell)\) quadratic irrational (rational plus rational times \(\sqrt2\) are dense in the nonconstant range). Its nonzero first-hit coefficients are then fixed. For integers \(a,b\), \(0<\max(|a|,|b|)\le N\), the conjugate product of \(aR+b\), after clearing a fixed denominator, is a nonzero integer, and the absolute conjugate is \(O(N)\). Hence \(|aR+b|\ge c_0/N\). The distinct leading contact abscissae for the grid differ by at least \(c_2/N^2\) after the extra grid divisor \(N\).

All the §2 estimates have constants independent of \(N\) for these bounded normalized arrays. The baseline contact remainder is uniformly \(O(\varepsilon^2)\), so first-contact spacing is \(\gtrsim\varepsilon/N^2\) as long as \(\varepsilon\le c_3/N^2\). Taking bump widths \(\eta\asymp\varepsilon/N^2\), their differentiated sup bounds are \(O(\varepsilon^3),O(\varepsilon^2N^2),O(\varepsilon N^4)\). The normal-translation contact moves are \(O(\varepsilon^3)\), so the plateau incidence and strict convexity both hold for every \(0<\varepsilon\le c_4 N^{-4}\) with small fixed positive \(c_4=c_4(A,B,\text{chosen chart})\). This is a sufficient size bound, not an upper bound or optimum. It proves arbitrary finite exact grids but is **not a fixed-window mesh mechanism**: both arclength windows can shrink as the number of grid sites grows. No price gluing across such independently selected grids has been used.
