# R164: eight separated marks, exactly 25 equal distances, and an actual finite book spine

There are eight distinct labels in a Euclidean four-page book, with one literal spine label at \(\lambda=50\) and open-page counts \(2+2+2+1\), whose labeled distances agree with the corresponding distances of one hyperbolic plane on exactly 25 of 28 pairs. The only unmatched pairs are \(\{1,7\},\{2,6\},\{4,7\}\), with the seven nonspine sites numbered \(1,\ldots,7\). This is a different mask and a different guarded region from R163. It is not a 26-wire example and makes no claim of global optimality.

## Book inputs and the exact finite two-center equations

Set \(S=(50,0)\). The positive-depth book coordinates are \((x_i,h_i)\), in page order \((1,2,3,4,3,2,1)\), and \(x_1=-1,\ x_7=-.84\) are fixed exactly. Write
\[
L_i=\sqrt{(50-x_i)^2+h_i^2},\qquad
D_{ij}=\sqrt{(x_i-x_j)^2+g_{ij}^2},\quad
g_{ij}=\begin{cases}h_i-h_j,&\text{same page},\\ h_i+h_j,&\text{different pages}.\end{cases}
\]
These are the literal book distances from \(S\) and between nonspine marks. Work in one upper-half-plane model with the counterpart \(E=(0,e^{50})\), and use \(a=3\) as the second center. This is not the singleton-page label: the spoke \(3,5\) is in the same page and uses \(h_3-h_5\) above; the other five spokes use sums. Put
\[
\rho^2=e^{-100},\quad \delta_i=L_i-50=-x_i+\frac{h_i^2}{L_i+50-x_i},\quad
B_i=e^{\delta_i}+\rho^2e^{-\delta_i},\quad y_a=e^{-\delta_a}.
\]
Define \(a_H=(0,y_a)\) and for \(i\ne a\) define \(i_H=(v_i,y_i)\) by
\[
y_i=\frac{1-\rho^2 y_a^2}{B_i-2\rho^2 y_a\cosh D_{ia}},
\qquad
v_i=-\sqrt{2 y_a y_i(\cosh D_{ia}-1)-(y_i-y_a)^2}.
\]
All six signs are prescribed negative. The certified box has positive denominator and strictly positive radicand; the numerator is \(1-e^{-2L_a}>0\). These formulas are direct, finite R161 star elimination:
\[
 2e^{50} y_i\cosh L_i=v_i^2+y_i^2+e^{100},\qquad
 2y_a y_i\cosh D_{ia}=v_i^2+y_i^2+y_a^2 .
\]
Subtracting yields the displayed \(y_i\); substitution yields \(v_i^2\). Conversely substitution in both equations verifies every spoke and \(S\)-wire, and \(E a_H=L_a\) by vertical distance. This uses no limiting ideal point and no assumed cross-page distance where the geometry is same-page.

## Twelve exact residuals in twelve book variables

The unknown vector is
\[
(h_1,\ x_2,h_2,\ x_3,h_3,\ x_4,h_4,\ x_5,h_5,\ x_6,h_6,\ h_7).
\]
With the two centers already fixed, use
\[
C_{ij}=\cosh D_{ij}-
\left(1+\frac{(v_i-v_j)^2+(y_i-y_j)^2}{2y_i y_j}\right).
\]
Generate every pair with \(i,j\ne3\), except the three omitted pairs. The exact remaining rows are
\[
12,14,15,16,24,25,27,45,46,56,57,67.
\]
This is a square nonlinear finite system. In particular the new retained \(5,7\) row and the omitted \(4,7\) row exchange the roles of the two possible added feeds from a related 24-wire pattern.

The standalone Q54 certificate \(\texttt{atg-r164-actual-finite-star-eight-25-q54.mjs}\) encloses a common root in a closed radius \(10^{-20}\) sup-norm box. It starts from the exact decimal proposal recorded in the tape, computes a decimal-rational fixed preconditioner \(M\) from a numerical inverse, and performs six point corrections solely to choose a new exact decimal center \(P\). The assertion is not based on the inverse proposal or the correction heuristic. Directed fixed-point rational interval arithmetic and product/chain-rule automatic differentiation certify
\[
\|M C(P)\|_\infty<1.724\,10^{-44},
\qquad
\sup_{U\in P+[-10^{-20},10^{-20}]^{12}}
\|I-M DC(U)\|_\infty<1.915\,10^{-9}.
\]
Thus \(U\mapsto U-M C(U)\) maps the whole box into itself and is a strict contraction by the integral mean-value estimate. Also \(M DC(P)\) is invertible by the same operator bound, so \(M\) is invertible and its fixed point solves the exact twelve equations. Square roots, denominators and signs are tested over the whole box; the exponential enclosures use a positive series through degree 168 plus twice the first omitted term on the checked range, with reciprocals for negative arguments.

For orientation the resulting book points are approximately
\[
\begin{array}{c|rr}
i&x_i&h_i\\ \hline
1&-1&3.121481253052\\
2&-3.709809355019&.805166093381\\
3&-2.358374984638&.125496807744\\
4&-9.335019636684&3.100037768128\\
5&-12.385589691574&4.144211104813\\
6&-9.792257902714&3.258040635389\\
7&-.84&3.234838584932
\end{array}
\]
The tape verifies all seven depths greater than \(.125\), successive gaps above \(.159\) in longitude order \(5,6,4,2,3,1,7\), and successive hyperbolic horizontal-coordinate gaps above \(.00068\) in order \(7,1,6,5,4,2,3\). The two marks in page 1 thus have a prescribed positive longitude separation \(.16\), not a collision limit. The book spine longitude is separately far to the right. Hyperbolic \(E\) has the same \(v=0\) as \(a_H\) but is distinct by \(L_a>0\), and all other \(v_i\) are strictly negative. In particular the hyperbolic configuration is not collinear, since \(E,a_H\) lie on a vertical geodesic and the other labels do not.

The actual omitted cosh residuals satisfy
\[
C_{17}<-.10530,\qquad C_{26}<-442.90,\qquad C_{47}>8.775.
\]
They are distinct strict losses with the first two too short and the last too long in the book, since \(\cosh\) is strictly increasing on positive distances. This verifies exactly \(7+6+12=25\) matching pairs in one common placement, with none of the three omitted pairs accidentally matched.
