# R167: an asymmetric exclusion for moving the unique miss into the anchor pair

This is a local result for the thin anchor chart, not a general obstruction to 27 matching distances. It does not assume a hyperbolic or book reflection, does not require a shared folded longitude between any two pages, and is independent of the other cross rows. In particular it excludes a regular near-symmetric large-anchor region without preserving its symmetry.

## The thin chart

In a common unfolded plane put \(A_\pm=(\pm a,0)\) and use a positive scale \(b\to0\). The intentionally omitted pair is \(A_-A_+\); its hyperbolic endpoints are on a common oriented axis at positions \(\pm(a+b^2\tau)\). We match all feeds from \(A_\pm\) to marks \((x_k,bY_k)\) by their exact ordinary unfolded Euclidean lengths. Thus every such mark is either on the anchor page or unfolded there from an exterior page. The third mark \(C\) in the anchor page provides the scale normalization \(Y_C=1\). It need not have \(x_C=0\). Use strictly bracketed longitudes \(-a<x_k<a\).

Write the hyperbolic Fermi coordinates of each fed mark as \(t_k=x_k+b^2u_k+O(b^4)\), \(v_k=bw_k+O(b^3)\), selecting either sign of \(w_k\). This expansion follows either from exact hyperboloid trilateration or the two feed expansions, with positive leading transverse radicands. For each mark, writing \(S(r)=\operatorname{sinhc}(r)\), these are
\[
 D_k=\coth(x_k-a)-\coth(x_k+a)<-2,\quad
 \alpha_k^2=\frac{S(x_k-a)S(x_k+a)}{S(2a)},\quad
 w_k^2=\alpha_k^2Y_k^2+\frac{4\tau}{D_k}.
\]
In particular the necessary inequality \(w_C^2\ge0\) gives
\[
 \tau\le \frac{a}{2(a^2-x_C^2)}.
\tag{1}
\]
Indeed \(-D_C\,\alpha_C^2=2a/(a^2-x_C^2)\) by subtracting the two coth terms. Also \(0<\alpha_k^2\le1\): \(\log S\) is even and convex, since its second derivative on positive arguments is \(r^{-2}-\sinh^{-2}r>0\), and \(\log S(0)=0\). Convexity applied to \(a+x_k\) and \(a-x_k\) as fractions of \(2a\) bounds the sum of their \(\log S\) values by \(\log S(2a)\). Hence
\[
 w_k^2\le Y_k^2+2(-\tau)_+.
\tag{2}
\]

## A double-page row cannot match in the opposite-bank region

Let \(i,j\) be on the same exterior open page with \(x_i>x_j\), and put \(g=x_i-x_j\). Their unfolded Euclidean distance really is the book distance for this pair. The coefficient \(\Delta\) of its squared hyperbolic minus book discrepancy, divided by \(b^2\), is
\[
 \Delta=2g(u_i-u_j)+g\coth g(w_i^2+w_j^2)-2w_iw_j/S(g)-(Y_i-Y_j)^2.
\]
Use the feed to the distant negative anchor for \(i\) and the distant positive anchor for \(j\):
\[
 u_i=\frac{Y_i^2}{2(x_i+a)}-\tau-\tfrac12w_i^2\coth(x_i+a),
 \qquad
 u_j=\frac{Y_j^2}{2(x_j-a)}+\tau-\tfrac12w_j^2\coth(x_j-a).
\]
They follow directly by expanding \(\cosh v\cosh(t\pm(a+b^2\tau))\) to order \(b^2\). The respective coefficients on \(w_i^2,w_j^2\) remaining after substitution into \(\Delta\) are \(g(\coth g-\coth(x_i+a))\) and \(g(\coth g-\coth(a-x_j))\). Both are nonnegative since \(g<x_i+a,a-x_j\). Drop these terms and use \(-2w_iw_j\ge -w_i^2-w_j^2\) and (2). If \(g\ge1\), the two \(\tau\)-terms admit the uniform bound
\[
 -4g\tau-\frac{4(-\tau)_+}{S(g)}
 \ \ge\ -\frac{2ag}{a^2-x_C^2}.
\]
For \(\tau\le0\) the left side is nonnegative using \(gS(g)=\sinh g>1\); for \(\tau>0\) use (1). Therefore the following signed necessary gate holds:
\[
 \Delta\ \ge\
 \left[\min\left\{\frac{g}{a+x_i},\frac{g}{a-x_j}\right\}
       -\frac1{S(g)}\right](Y_i^2+Y_j^2)
 -(Y_i-Y_j)^2-\frac{2ag}{a^2-x_C^2}.
\tag{3}
\]

For a concrete explicit region, suppose
\[
 a\ge8,\qquad |x_C|\le a/2,\qquad x_i\ge 3a/4,\qquad x_j\le-3a/4,\qquad
 Y_i,Y_j\ge3,\quad 1/2\le Y_i/Y_j\le2 .
\]
Then \(g\ge 3a/2\ge12\) and each displayed ratio of longitudinal gaps is at least \(3/4\), since both denominators are less than \(2a\). The positive sinh series gives \(S(g)>1+g^2/6\ge25\). The altitude-ratio condition is equivalent in this range to \((Y_i-Y_j)^2\le (Y_i^2+Y_j^2)/5\); the latter inequality reduces to \((2Y_i-Y_j)(Y_i-2Y_j)\le0\). Finally \(g<2a\) and \(|x_C|\le a/2\) bound the final loss by \(16/3\). Consequently
\[
 \Delta>18(3/4-1/25-1/5)-16/3=577/150>0.
\]

Thus **one retained same-page distance already fails** throughout this normalized leading region. No other row, spine slope, spine offset, or Fermi sign is assumed beyond the stated exact two-anchor feeds. At every fixed parameter tuple with positive leading radicands the strict sign persists for sufficiently small positive \(b\). The persistence is uniform on compact subfamilies with positive radicand and longitudinal bracketing margins, by the analytic expansions. Equivalently any regular thin family with a limit in this guarded domain cannot have both exact anchor feeds for each of \(C,i,j\) and the exact same-page wire \(ij\) with the stated anchor defect. No global claim is made outside the normalized thin chart or for a nonuniform escape of its shape parameters.

The R166 26-wire germ has both exterior mirror doubles in the displayed region (\(a\approx19.921,\ |x|\approx19.065,\ Y\approx3.892,\ x_C=0\)). The theorem makes no claim against that 26-wire witness: it proves that reselecting the unique missing pair to be the anchor wire, and consequently retaining either double-page wire, cannot succeed by a regular perturbation in this broader asymmetric region.
