# A genuine nearby-branch perpendicular tube in a volume-minimal dihedral presentation forces an explicit separation or thin-cusp bound

**R616 — quantitative source-retaining volume comparison with the actual rational tangle caps.** Supply the genuine marked hyperbolic dihedral tower and its actual short perpendicular tube of [the transitive rational tube theorem](poincare-r03-two-sufficiently-nearby-distinct-branch-elevations-in-an-actual-hyperbolic-dihedral-tower-force-a-transitive-rational-four-hit-perpendicular-tube.md). Keep the true distance \(d=d_X(J_i,J_j)<\epsilon/(2p)\) of two distinct branch elevations, with \(\epsilon<0.111\) the genuine Margulis cutoff there. Write \(Y\) for the actual ordinary double, \(E=Y-C_Y\) for its actual one-cusped drilled hyperbolic exterior, and \(V=\operatorname{vol}(Y)\). The genuine drilled geodesic has \(\ell(C_Y)\le2d\). Let \(a\) be the normalized systole (shortest nonzero lattice-vector length on the area-one Euclidean cusp torus) of this actual drilled \(E\); supply an explicit positive lower bound \(a\ge\eta>0\). Set
\[
 B_p(\eta)=7.515+2p\left(1.1+\sqrt{0.55^2+\eta^{-2}}\right),
 \qquad
 D_p(\eta)=\frac{\pi}{2(B_p(\eta)^2+20\pi^2)}.
\]
If \(d<D_p(\eta)\), the true marked rational replacement from that tube can be made with a genuine lower knot and the **same oriented source \(Q\)** but a closed hyperbolic ordinary double of strictly smaller volume than \(V\). In particular an actual volume-minimizing hyperbolic presentation for this same source cannot satisfy both \(d<\epsilon/(2p)\) and \(d<D_p(\eta)\) for a verified lower bound on its actual drilled cusp systole.

In the actual global minimizing simple-threefold presentation of R615 (so \(p=3\)), the systole bound can indeed be supplied in terms of its **own** actual volume \(V\):
\[
 \eta(V)=\bigl(2(V+0.111\pi)\bigr)^{-1/2}.
\]
Consequently every pair of distinct actual branch elevations in that presentation satisfies
\[
 \boxed{\ d_X(J_i,J_j)\ \ge
       \min\left\{\frac{\epsilon}{6},\ 
                 \frac{\pi}{2(B_3(\eta(V))^2+20\pi^2)}\right\}\ . }
\]
This is explicitly volume-dependent, not a uniform separation independent of \(V\). The conditional volume comparison works for any supplied odd prime \(p\) tube as above; only the existence of the specified global minimum for \(p=3\) is used in the displayed application. The conclusion is not a recognition of the original source.

## 1. Choose an actual admissible normalized long slope with upper control

Use the actual (unoriented primitive) cusp lattice of \(E\) and normalize its Euclidean area to one. Choose a shortest nonzero vector \(u\) of length \(a\); it is primitive because a proper multiple could not be shortest. Choose a genuine integral lattice complement \(v\), then add an integral multiple of \(u\) to \(v\) so that its component along \(u\) has absolute value at most \(a/2\). Its perpendicular component has absolute value \(1/a\) by the actual area-one determinant, so with \(b=\|v\|\),
\[
        a\le b,\qquad b^2\le a^2/4+a^{-2},
        \qquad a^2\le2/\sqrt3 .
\]
The last follows by combining the first two. Hence \(a<1.1\) and \(b\le\sqrt{0.55^2+\eta^{-2}}\).

The transitive tube theorem supplied the actual cyclic character \(\chi:H_1(\partial E)\to C_p\) with kernel test for a true ordinary cover extension. It also supplied the actual forbidden nonzero mod-two class determined by the outside endpoint pairing (all other pairings produce one lower knot). We now choose a primitive admissible slope \(s\) in this precise lattice:
* If \(\chi(u)\ne0\), set \(s=xu+v\). A unique class \(x\bmod p\) solves \(\chi(s)=0\). There are two possible parities of \(x\) because \(p\) is odd, giving two distinct nonzero mod-two slope classes; at least one is not forbidden. Choose \(x_0\) satisfying both tests with \(|x_0|\le p\) (one residue class modulo \(2p\)). All \(x=x_0+2pn\), \(n\in\mathbb Z\), preserve the tests and the actual slope is primitive because its other coordinate is one. If its initial normalized length is less than \(7.515\), take successively \(n=1,2,\ldots\) until the length is first at least \(7.515\); this terminates since the norm tends to infinity. The single last step changes the norm by at most \(2pa\). Thus the chosen length is at least \(7.515\) and at most \(\max\{pa+b,7.515+2pa\}\).
* If \(\chi(u)=0\), then \(\chi(v)\ne0\) by the genuine surjectivity. Set \(s=u+yv\) with \(y\equiv0\bmod p\). The two possible parities of \(y\) again give two distinct nonzero mod-two classes, at least one allowed. Choose \(y_0\) of the required class modulo \(2p\) with \(|y_0|\le p\). Vary \(y\) by \(2p\) until its norm first reaches \(7.515\) if necessary. The slope is always primitive, and the chosen length is at most \(\max\{a+pb,7.515+2pb\}\).

In both cases the real primitive slope has normalized length \(\widehat L\) satisfying
\[
                           7.515\le\widehat L\le B_p(\eta).
\]
This uses the actual character and actual forbidden pairing, not an unrelated approximate rational slope or a nonprimitive filling. The exact preceding cap theorem gives the actual ordinary double \(Y'=E(s)\), arising from a genuine lower knot with the same oriented underlying \(Q\). In particular the cap is an actual rational ball on the lower side and one actual ball on the \(Q\)-side.

## 2. Lower volume loss of the new filling and upper loss of drilling the original core

The primary analytic input throughout is Hodgson–Kerckhoff (HK), [*Universal bounds for hyperbolic Dehn surgery*, Annals of Mathematics 162 (2005), 367–421](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n1-p06.pdf). Their Theorem 5.9 (printed p. 411) gives an actual complete hyperbolic metric on \(E(s)\) by the deformation from the original complete one-cusped \(E\), because \(\widehat L\ge7.515\); Theorem 5.7 and Remark 5.8 show throughout that path \(R\ge0.531\) and \(\alpha\ell\le h_{\max}\), where \(\alpha\) increases from zero to \(2\pi\). Here \(\ell\) is the actual core length of this new filling along that deformation, not the old geodesic length. The following conservative bound follows directly from their scalar inequalities and not from a first-order asymptotic expansion.

In HK notation put \(t=\alpha^2\), \(U=\alpha/\ell\) and \(z=\tanh(h^{-1}(\alpha\ell))\) on the decreasing packing branch. Equation (37), printed p. 407, gives \(U(0)=\widehat L^2\) as the continuous cusp limit; Proposition 5.6 and equation (41), printed p. 408, give
\[
 \frac{dU}{dt}\le\widetilde G(z)=
 \frac{(1+z^2)^2}{6.7914\,z^3(3-z^2)},\qquad
 z\ge\tanh(0.531)>0.4 .
\]
Indeed \(\tanh(0.531)>0.4\) follows from \(e^{1.062}>7/3\) by the first three positive Taylor terms. Since \(z<1\), the numerator is at most \(4\), while the denominator is strictly greater than \(6.25(0.4)^3(2)=0.8\). Thus \(\widetilde G(z)<5\) throughout the valid interval, and integration yields
\[
 U(t)\le\widehat L^2+5t\le B_p(\eta)^2+20\pi^2,\qquad
                   0\le t\le4\pi^2 .
\]
Schläfli's formula gives \(d\operatorname{vol}/dt=-1/(4U)\) along this genuine one-cone path (HK equation (50), printed p. 416). The exact positive loss of volume in the **new** filling is consequently bounded below:
\[
 \Delta V_{\rm new}=\operatorname{vol}(E)-\operatorname{vol}(Y')
 =\int_0^{4\pi^2}\frac{dt}{4U(t)}
 \ \ge\ \frac{\pi^2}{B_p(\eta)^2+20\pi^2}.
\]

For the actual **old** \(Y\), the drilled geodesic \(C_Y\) has length at most \(2d<0.111\). HK Corollary 6.3 and Remark 6.10 (printed pp. 414 and 418–419) give the actual deformation from this short smooth core to its complete drilled exterior and the upper volume increase bound
\[
 \Delta V_{\rm old}=\operatorname{vol}(E)-\operatorname{vol}(Y)
 \ \le\ \pi\ell(C_Y)\ \le\ 2\pi d .
\]
These statements concern the actual drilled exterior and its old smooth filling, so its complete hyperbolic volume is the same one used in the new deformation (the genuine one-cusped metric is unique by Mostow–Prasad rigidity). If \(d<D_p(\eta)\), then \(\Delta V_{\rm old}<\Delta V_{\rm new}\). Subtract from \(\operatorname{vol}(E)\) to obtain the strict inequality \(\operatorname{vol}(Y')<\operatorname{vol}(Y)\). Even if one initially selected the same oriented slope as the old meridian, this strict quantitative comparison proves that cannot be the case under the stated inequality. Neither equality nor an arbitrary slope is used to force descent.

## 3. Supplying the actual systole bound from the actual volume

The conditional argument so far does not require a universal lower bound on a normalized cusp systole (there is none for abstract area-one flat lattices, as the preceding tube note emphasized).

Here, however, there is a lower bound depending on the volume of the *actual* one-cusped hyperbolic exterior \(E\). Take a maximal embedded horocusp on this true end and its Euclidean boundary torus, with its unnormalized area \(A_{\mathrm{cusp}}\). Its Euclidean shortest lattice vector has length at least one. For the elementary geometric check, place the maximal horoball at infinity, normalize its boundary horosphere to height one, and lift the actual parabolic lattice to horizontal translations. Maximality gives another translate of a cusp horoball of diameter one tangent to the reference horoball, or a sequence with diameters approaching one. The other horoball has finite Euclidean center; each nonzero genuine parabolic lattice translation takes it to a distinct horoball with disjoint interior. The two equal-diameter Euclidean horoballs' centers therefore have horizontal distance at least their diameter. Taking the tangent case or its limit gives the bound one for every nonzero lattice vector. This is the ordinary maximal-cusp waist estimate in its elementary horoball proof, and uses the actual embedded cusp, not an arbitrary flat metric on the same torus. Rescaling to unit area gives \(a\ge1/\sqrt{A_{\mathrm{cusp}}}\). The hyperbolic volume of the actual embedded cusp is \(A_{\mathrm{cusp}}/2\) by integration of the horospherical metric, so \(A_{\mathrm{cusp}}\le2\operatorname{vol}(E)\). By the old-core HK estimate above,
\[
 \operatorname{vol}(E)\le V+\pi\ell(C_Y)<V+0.111\pi .
\]
Hence the actual normalized systole satisfies \(a\ge\eta(V)\) as stated. This supplies a true positive bound, but worsens with \(V\); it does not contradict the abstract thin-lattice obstruction to an independent universal upper bound.

For the actual R615 global minimizing simple-threefold presentation of each hypothetical fixed nonstandard simply connected prime \(Q\), its norm is hyperbolic volume divided by the universal regular ideal-tetrahedron volume. Every genuine lower knot replacement retaining the same \(Q\) is in the same actual minimization class. If a pair of its distinct \(J_i,J_j\) had \(d<\epsilon/6\) and \(d<D_3(\eta(V))\), §§1–2 would give a genuine strictly lower-volume ordinary double, contradicting that minimum. This proves the displayed volume-dependent separation. It asserts neither a uniform absolute volume bound for that minimizer nor a universal forbidden short geodesic away from the actual distinct-branch perpendicular chart.