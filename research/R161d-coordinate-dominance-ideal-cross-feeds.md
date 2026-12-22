# R161d: three coordinate-comparable double pages cannot share the ideal spine slate

This strengthens the vertical-pair branch cut using only the cross-page wires. In the seven-exterior all-spine-fed slate, suppose each of the three two-site pages has its two book coordinates \((x,h)\) comparable under coordinatewise order: one site has weakly larger longitude and weakly larger height, and they are not identical. The page comparisons may choose the endpoints in different orders. Under the common ideal feed calibration \(y_i=e^{x_i}\), the twelve exact interpage wires among the six double-page marks are impossible. No same-page wire or singleton feed is used. No claim for arbitrary anti-comparable pairs or for a fixed non-distant finite spine position is made.

## Strict longitude and height monotonicity

For an exterior reference \(P\) in another page, put \(d=x-x_P,\ s=h+h_P>0\), and \(G_s(d)=\cosh\sqrt{d^2+s^2}-\cosh d\). At an exact interpage ideal match the required horizontal upper-half-plane separation is
\[
 T((x,h),P)=|v-v_P|
 =\sqrt{2e^{x+x_P}G_s(d)}.
\]
This is strictly increasing in \(h\), immediately from \(G_s(d)\). It is strictly increasing in \(x\) as well. In fact
\[
 G_s(d)=\int_0^s \frac{r\,\sinh\sqrt{d^2+r^2}}{\sqrt{d^2+r^2}}\,dr.
\]
For \(r>0\), the logarithmic derivative in \(d\) of the positive integrand has absolute value
\[
 \frac{|d|}{R}\left(\coth R-\frac1R\right)<1,\qquad R=\sqrt{d^2+r^2}.
\]
Here \(R\coth R>1\) and \(\coth R-1=2/(e^{2R}-1)<1/R\). Thus \(e^d\) times that integrand strictly increases in \(d\), and so does \(e^dG_s(d)\). This establishes the needed strict monotonicity independently of any unsigned distance ordering.

## Global horizontal extremes

On a comparable double page call its coordinate-dominant mark \(H\) and its other mark \(L\). For **every** exterior mark \(P\) on another page, the exact interpage equations would give
\[
 |v_P-v_H|>|v_P-v_L|.
\]
In particular \(v_H\ne v_L\). All such \(v_P\) are strictly on the \(L\)-side of the midpoint between \(v_H,v_L\). Thus \(v_H\) is a strict global horizontal maximum or minimum among the six sites: the only site on its own page other than itself is \(L\), also on that side. Three different comparable double pages would need three distinct strict global horizontal extrema. This is impossible on a line. If two comparable pages are present in an ideal fit, their respective dominant marks instead have to be the two opposite horizontal extrema, an exact sign-chamber filter.

The equal-height aperture for a *retained* same-page wire follows independently as in the R161 Schur note: if both heights coincide and the sites are distinct, the exact within-page ideal equation forces their horizontal coordinates \(v\) equal (the \(\cosh d\) difference is zero), while any shared exterior feed makes their \(T\) values different by strict longitude monotonicity. That case too is impossible; the global-extreme argument above does not assume this same-page wire is retained.

## Bounded distant finite consequence

Fix compact bounds on all six \((x,h)\), a positive height floor, and a positive separation floor between the two sites on each double page. For book pairs comparable as above, the strict margin \(T(H,P)-T(L,P)\) has a uniform positive minimum over these compact data and the finitely many interpage choices. It remains positive on some compact neighborhood with sufficiently small departures from comparability. On this class exact finite triple-double matches with a common spine label are impossible for all sufficiently large **positive** spine longitude. Indeed the exact normalized upper-half-plane compactness argument in [R161c](R161c-three-near-vertical-double-pages-obstruction.md) takes any sequence of such finite fits to the common rightward ideal calibration, still in the positive-margin class. For the large negative tail, the same conclusion instead applies to pairs comparable after reflecting longitude \(x\mapsto-x\). Exactly vertical pairs satisfy both directional hypotheses. There is no finite cutoff or universal mid-spine assertion here.

The strict monotonicity, horizontal extreme argument and directional finite consequence were independently reviewed.
