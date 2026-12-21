# R153a: a projective first-profile continuation criterion

This is a conditional optical control tool. It does not prove that the intermediate Y gaps are closed. The calibration sites and charts may be jointly reselected at one physical price; an arbitrary previously selected mixed price is not changed.

## Exact reflection matrix

At an inward transverse physical hit let \(n\) be the inward unit normal, \(T=Jn\), \(J\) the positive quarter turn, and \(\ell>0\) the forward arm from the previous hit. The inward normal points to the right of the oriented tangent \(T\), so a smooth convex controller has signed curvature \(\kappa=d\arg(T)/ds\le0\). For an incident unit ray \(e\) with \(e'=\omega Je\), set \(M=q'\cdot Je\). Differentiating the ray intersection gives \(Q'\cdot Je=M+\ell\omega\). Since \(T\cdot Je=n\cdot e>0\), the oriented arclength rate is \((M+\ell\omega)/(n\cdot e)\). Ordinary Euclidean reflection gives
\[
 \binom{M_{\rm out}}{\omega_{\rm out}}=
 -\begin{pmatrix}1&\ell\\ k&1+k\ell\end{pmatrix}
 \binom{M}{\omega},\qquad
 k=-2\kappa/(n\cdot e)\ge0 .
\]
The unsigned matrix is entrywise nonnegative and has determinant one. These are actual physical hits and derivatives; no virtual folded focus is considered a price label.

## One exact interval of admissible curvature for each terminal ray

Freeze the locations, slopes and curvatures of the genuine downstream hits for a specific source, then vary only the curvature \(u=f''(x)\) of the first lower controller at a specified physical abscissa \(x\), while keeping \(f(x)\), \(S=f'(x)\) and all downstream data fixed. Let \(e_0\) be the first incident ray, \(\omega_0\) its angular derivative. At a positive-speed first hit \(M_1>0\) and
\[
 z:=\omega_1/M_1
 =\frac{2u}{(1+S^2)(e_{0,y}-S e_{0,x})}-\omega_0/M_1 .
\]
Here \(M_1=x'_{\rm hit}(e_{0,y}-S e_{0,x})\). Thus \(z\) increases affinely and strictly with \(u\).

With \(m\) subsequent reflections, their unsigned product is \(A=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\) of determinant one, with nonnegative entries and \(d>0\). The alternating controller architecture has terminal inward \(N_y\) of sign \(-(-1)^m\). Suppose the exact ellipse solution has forward arm \(0<\rho<D\) and positive denominator. Then positive terminal abscissa derivative and correctly signed strict curvature are equivalent to
\[
 F(\rho)<z<F(D),\qquad F(s)=-\frac{a+sc}{b+sd}.
\]
Indeed \(W/M_1=(-1)^m[(a+\rho c)+(b+\rho d)z]\) and \(C/M_1=(-1)^m[(a+Dc)+(b+Dd)z]\). The derivative conditions are \(-N_yW>0\) and \(N_yC>0\). The one-ray interval has exact width
\[
 F(D)-F(\rho)=\frac{D-\rho}{(b+\rho d)(b+Dd)}>0 .
\]
Thus one individual ray always has a nonempty **turning interval** for \(z\), assuming its geometry and signed terminal normal. Pull back to \(u\), intersect with \(u>0\), positive inherited abscissa-rate conditions if needed, and the intervals of the other sources sharing the physical first abscissa. These additional turning/velocity tests are affine strict sign conditions in \(u\) when the downstream physical data truly are fixed. The intersection may be empty; determinant one does not give a joint interval or automatically enforce \(u>0\).

The Q54 origin tape [`atg-r152-projective-curvature-origin-window-q54.mjs`](../code/atg-r152-projective-curvature-origin-window-q54.mjs) checks the R151f **frozen-state limiting** joint turning interval contains \([.12273,.12482]\) (bounds approximately \(.12272398994,.12482172609\)). The chosen \(u=.123888\) is strictly interior. This is not free motion of the exactly coincident axial point while holding earlier curvatures fixed; actual independence of the first-curvature control requires separated downstream ancestry as below.

## Where a genuine backwards control step is valid

Parameterize the first profile by \(x\), rather than by four different incident times. The target \(H_j(t)=\operatorname{arcosh}(\cosh j\cosh t)\) prescribes the exact first incident direction. At a chosen \(x,f(x)\) the time \(t_j\) is the physical root of
\[
 t_j-x=f(x)\coth j\,\sinh t_j.
\]
The appropriate nonzero positive root derivative is \(1-f(x)\coth j\cosh t_j>0\); positive abscissa speed corresponds to the numerator \(1+f'(x)\coth j\sinh t_j>0\). Retain these as genuine checks.

The optical geometry, tangent and curvature of the downstream bank at one of its inherited hits are recursively functions of \(f,f',f''\) at finitely many earlier-in-the-route but potentially **later-in-abscissa** K1 ancestors. When every one of these inherited K1 abscissae at the matching point exceeds the direct \(x\) by a strict gap, the first profile has already been constructed to the right, and all inherited contacts in the full dependency tree lie strictly inside their previously verified physical parameter windows, the downstream data remain available on a sufficiently short step to the left. This is a true method-of-steps condition, not a proposed numerical stage ordering. The exact inward first-hit and positive-budget guards are open; solving the transverse hits and examining the above open joint interval therefore supplies a local backward step whenever these hypotheses remain strict. For example, with a matching second derivative strictly in the intersection, a short extension using that second derivative as a constant gives the desired local profile. Continuity gives matching terminal contacts and slopes across a junction; along increasing terminal abscissae the correct signed graph curvature then gives cross-supports across the junction on the same connected graph. Distinct retained graph pieces or tails still need their own mutual support checks. This local construction is a joint mathematical calibration, not a theorem that old price characters admit arbitrary exact extensions.

This future-dependence is real at the known ends:
- At the R151f cubic origin, Q36 directed script [`atg-r152-advanced-first-profile-origin-q36.mjs`](../code/atg-r152-advanced-first-profile-origin-q36.mjs) checks that every nested K1 ancestor for targets \(j=2,3,4\) has \(x'\) exceeding that of its own direct K1 hit by more than \(0.2133\) (minimum display \(.21333863\)). Thus for positive sufficiently small times each physical route's ancestors are strictly to the right.
- On the unchanged eventual auxiliary \(a_0=1/2\) tail, direct K1 abscissa for target \(j\) is \(t+\delta_j-1/2+o(1)\), with \(\delta_j\) strictly increasing. After the \(i\)-th bank, the old terminal contact for source \(i\) is at \(s+\chi_i^{(i)}-1/2+o(1)\), while the later target \(j>i\) hits it at \(t+\chi_j^{(i)}-v+o(1)\) with \(0<v<1/2\). Therefore \(s-t=(\chi_j^{(i)}-\chi_i^{(i)})+(1/2-v)+o(1)\). At the first bank \(\chi_j^{(1)}=\delta_j-1/(4\delta_j)\); every later horizon update increases differences in \(\chi\) because \(v\) decreases strictly with target radius and \(\chi\mapsto\chi-v-v/(1-2v)\) then subtracts a smaller term for the larger target. So the earlier source's direct K1 abscissa exceeds the new source's direct K1 abscissa by at least \(1/(4\delta_i)-1/(4\delta_j)+(1/2-v)+o(1)>0\). Induction gives the same strict ordering for all deeper inherited ancestors on an eventual tail.

No ordering or nonempty common curvature interval has yet been certified throughout the middle gap. A genuine bounded-interval closure would require continuing the physical hits and the joint strict interval backward across that entire phase band, with correct join and support geometry and viable reassignment if the inherited delay vanishes. These are concrete checkable requirements, not a proof by sampling or by adding another isolated radius.
