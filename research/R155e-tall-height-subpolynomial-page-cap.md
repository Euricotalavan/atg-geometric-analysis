# R155e. Subpolynomial tall-height page cap at bounded height ratio

Fix \(C\ge1\). For \(h\ge1\), let a finite labelled table occur both in a literal Euclidean book and in the curvature \(-1\) hyperbolic plane. The number of distinct book pages carrying a label of height in \([h,Ch]\) is at most
\[
 \exp\bigl(O_C(\sqrt{\log(eh)})\bigr).
\]
This is uniform in longitude span and ambient page count. It improves the elementary tall-height \(O_C(\sqrt h)\) estimate obtained directly from the [global bounded-band theorem](R155a-global-bounded-height-page-cap.md). It does not prove a scale-free \(O_C(1)\) bound.

## 1. Coarse separation is linear in h after normalizing the algebra

In the global bounded-band proof use \(H=Ch,\ R=200C^3,\ \eta_0=(2R+1)^{-1}\). The lacunary cutoff \(L_0=\max\{1,2H,2K+3,4\log(1728e^{2K}/h^2)\}\), \(K=4H+\log2\), is \(O_C(h)\) for \(h\ge1\).

For the comparable six-site cutoff, apply only the normalized rectangle-obstruction part of [R154h](R154h-explicit-comparable-gap-six-site-cutoff.md) after dividing every height by \(h\). At longitude coordinates already normalized to span 1, the rectangle defects are quadratic in the heights. Thus any six comparable data with heights in \([h,Ch]\) have physical coefficient defect \(>h^2 \varepsilon_C\), where \(\varepsilon_C>0\) is the R154h algebraic threshold for \((1,C,\eta_0)\). The physical-span half of R154h then applies with \(\varepsilon_*=h^2\varepsilon_C\) and actual upper bound \(H=Ch\). Its square-root threshold is \(\sqrt{32C^4/(\eta_0^3\varepsilon_C)}\,h\). Its logarithmic threshold is \(O_C(h)\), since \(K=O_C(h)\) and \(-2\log h\le0\). Therefore there is a coarse separation \(A\le D_C h\), with \(D_C\ge1\) independent of \(h\), satisfying both cutoffs. The global bounded-band separation tree now gives at most 3125 greedy longitude windows of width \(A\), covering one chosen mark per represented page.

## 2. Four-site competitive matchings in one relative height bin

Write \(D=D_C\). For a parameter \(0<\theta<1/4\), set
\[
 k_D=\frac4{(D^2+4)^{3/2}},\qquad \kappa=\frac{k_D\theta^2}{2}.
\]
In a single coarse window, split the heights into bins \([u,(1+\kappa)u]\), with \(u\ge h\) and \(u\le Ch\), truncating at the top as needed and assigning each boundary marker to just one bin. The number of bins is \(O_C(\theta^{-2})\). Consider any one-bin subcollection of longitude diameter \(T\le D u\). Suppose four ordered labels in it have first and last consecutive gaps \(a,c\ge\theta T\); write \(b\) for their middle gap. Put \(S_1=d_{12}+d_{34}\), \(S_2=d_{13}+d_{24}\), \(S_3=d_{14}+d_{23}\).

At equal heights \(u\) write \(f(v)=\sqrt{v^2+4u^2}\). Then \(S_2\ge S_1\) by monotonicity, with strict inequality for \(b>0\), and
\[
 S_3-S_2=\int_0^a\int_0^c f''(b+s+t)\,dt\,ds
      \ge k_D ac/u \ge k_D\theta^2 T^2/u,
\]
since \(f''(v)=4u^2/(v^2+4u^2)^{3/2}\) and \(a+b+c\le T\le D u\). For general heights in the bin, write one edge as \(s+g(v,s)\), where \(s\) is its sum of heights and \(g(v,s)=\sqrt{v^2+s^2}-s\). The \(s\) terms cancel in \(S_3-S_i\). Since
\[
 |\partial_s g(v,s)|=1-\frac{s}{\sqrt{v^2+s^2}}\le\frac{v^2}{2s^2}\le\frac{T^2}{8u^2},
\]
the change per \(g\) term from \(s=2u\) is at most \(\kappa T^2/(4u)\). Thus \(S_3-S_i\ge k_D\theta^2T^2/(2u)\) for both \(i=1,2\).

On the other hand, for any four H² points with all distances at least 2, the top two matching sums differ by less than 3. In the Poincaré disk, \(\sinh(d_{ij}/2)=|z_i-z_j|/\sqrt{(1-|z_i|^2)(1-|z_j|^2)}\). Euclidean Ptolemy gives the ordinary product inequality for the three opposite products of these hyperbolic sines, since all denominators cancel. If \(S_3\) is the largest matching sum and \(S_*=\max(S_1,S_2)\), use
\[
 \tfrac12(1-e^{-2})e^{d_{ij}/2}\le\sinh(d_{ij}/2)\le\tfrac12e^{d_{ij}/2}
\]
to conclude \(S_3-S_*\le2\log(2/(1-e^{-2})^2)<3\). All book distances of the four chosen marks are \(\ge2u\ge2\), so this applies. Consequently the four ordered labels with \(a,c\ge\theta T\) cannot occur if
\[
 T\ge b_u:=\sqrt{\frac{6u}{k_D\theta^2}} .
\]

## 3. Read off the tall asymptotic

Within a one-bin subset of a coarse window, whenever its longitude diameter \(T\ge b_u\), greedily split it into windows of width \(\theta T\). There are at most three nonempty children: four distinct starts would provide the forbidden outer gaps in §2. Every child has diameter at most \(\theta T\). Stop as soon as diameter is less than \(b_u\). The initial diameter is at most \(D u\); hence its depth is at most
\[
 1+\frac{\log_+(D u/b_u)}{\log(1/\theta)}
 \le 1+\frac{\frac12\log h+O_C(1)}{\log(1/\theta)}.
\]
For the case \(D u/b_u<1\) the root is already terminal; the displayed real upper bound for depth also covers exact equality at a threshold. A terminal piece of diameter \(<b_u=O_D(\theta^{-1}\sqrt u)\) can be partitioned into \(O_D(\theta^{-1})\) narrow strips of width \(\delta(u)=\frac12\sqrt{u\tanh u}\), because \(u\ge1\). R152d gives at most four distinct pages per strip.

Multiplying the 3125 coarse windows, \(O_C(\theta^{-2})\) height bins, maximum three-ary leaf count, and \(O_D(\theta^{-1})\) terminal cap gives
\[
 O_C\left(\theta^{-3}\,3^{(\frac12\log h+O_C(1))/\log(1/\theta)}\right).
\]
Take \(\theta=\tfrac14\exp(-\sqrt{\log(eh)})\). The resulting bound is the claimed subpolynomial dependence. The input needed from R154h is only its normalized affine-obstruction constant and physical Fermi comparison; the new smaller-scale rejection is the four-site Ptolemy argument, not an extrapolation of the comparable-gap expansion into that range.

## 4. Scale-free corollary at bounded additive thickness

For every fixed \(B\ge0\), the number of pages carrying marks in \([h,h+B]\) is \(O_B(1)\) uniformly for \(h\ge1\). In particular one absolute constant suffices for the number of pages represented at any one exactly equal height \(h\ge1\).

Indeed apply §1 with \(C=1+B\), obtaining at most 3125 coarse windows of width at most \(D h\), where \(D=D_{1+B}\). In one coarse window put \(J=\sqrt{(8B+3)/k_D}\) and greedily start new longitude intervals of width \(J\sqrt h\). If there are four starts, compare their book distances to those obtained by replacing all heights by exactly \(h\). In the replacement table, the proof of §2 gives \(S_3-S_2\ge k_D ac/h\ge k_DJ^2\), and \(S_2>S_1\). The change in any edge is at most \(2B\) by the reverse triangle inequality on the unfolded length \(\sqrt{v^2+s^2}\), so each matching difference changes by at most \(8B\). The actual table therefore has \(S_3-S_1,S_3-S_2\ge3\), contradicting the hyperbolic Ptolemy bound of §2. Thus at most three such intervals cover each coarse window. Each interval splits into at most \(\lceil2J/\sqrt{\tanh1}\rceil\) strips of width at most \(\delta(h)\); each strip represents at most four pages. An explicit uniform bound is \(37500\lceil2J/\sqrt{\tanh1}\rceil\). No uniform-in-\(B\) assertion follows.