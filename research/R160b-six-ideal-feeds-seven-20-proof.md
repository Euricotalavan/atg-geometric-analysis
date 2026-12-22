# R160b: seven finite points with a spine label and exactly 20 of 21 matching distances

We construct seven distinct labels in one standard four-page Euclidean book and seven distinct hyperbolic labels, such that precisely twenty distances agree, with one book label on the spine. There are two positive-height double pages and two singleton pages. The only unmatched wire lies **within** a double page and is strictly too short in the book. This is a genuine finite family for sufficiently distant spine label; it is not an exact seven, 26/28 eight, or a minimum-page assertion.

## Six-feed ideal certificate with one omitted within-page wire

For each of six old sites write \((x_i,h_i)\) for its book longitude and positive height and \((v_i,y_i)\) for its hyperbolic upper-half-plane coordinates. Assign the page indices \(1,2,3,4,3,2\) in order. At the ideal limit impose \(y_i=e^{x_i}\) for **all six**. In particular the nonlocal new mark 6 in page 2 is an ideal feed, unlike the nonfeeds in R159.

For a pair write \(s=x_i-x_j\), \(u=v_i-v_j\), and \(g=h_i-h_j\) if same page, \(g=h_i+h_j\) otherwise. Book minus hyperbolic cosh is then
\[
 C_{ij}=\cosh\sqrt{s^2+g^2}-\cosh s-\tfrac12e^{-x_i-x_j}u^2.
\]
Keep the fourteen equations \(C_{ij}=0\) for all unordered pairs except \(\{2,6\}\). In particular \(\{3,5\}\), the other within-page pair, is retained with the height difference; all thirteen interpage pairs are retained with height sums. Fix \((x_1,h_1,v_1)=(-1,1.7,0)\) and \(x_3=1\). The active variables are
\[
 (x_2,h_2,x_4,h_4,x_5,h_5,v_2,v_3,v_4,v_5,h_3,x_6,h_6,v_6).
\]
The sixth site is not obtained by splitting a seed point infinitesimally. Instead its longitude is around \(-6.1274\) while its host's longitude is around \(-.8809\).

The standalone checker \(\texttt{atg-r160-six-ideal-feeds-seven-20-q54.mjs}\) verifies a radius \(10^{-20}\) box around a fourteen-dimensional simple zero. The center is generated from a rational proposal and rational preconditioner \(M\), then verified by outward integer enclosures. In the entire box
\[
 \|I-M\,DC\|_\infty < 9.675\cdot10^{-11},\qquad
 \|M C(X_0)\|_\infty < 1.047\cdot10^{-30}.
\]
The first bound certifies invertibility of \(M\) and \(DC\); together they give a contraction into the box and an actual zero. For example, its \(h_3\) is about \(0.2598931015780083\), with \(h_6\approx2.56025046335311\), \(v_6\approx .703754737097938\). These decimal approximations are not used to assert equality.

The same checker proves \(h_i>.24\) for all six, \(v_1<v_6<v_5<v_4<v_2<v_3\) with all successive gaps \(>.014\), and \(x_2-x_6>5.24\). It verifies the omitted same-page cosh residual \(C_{26}<-184.45\) using the correct difference \(h_2-h_6\) on that omitted pair. Thus the single omission is distinctly inequivalent and the alleged seventh point is separated in both actual metrics.

## Finite spine replacement

For \(t=1/\lambda>0\), place the seventh book label at spine coordinate \(\lambda\) and its hyperbolic label at \(E=(0,e^\lambda)\). For each **of the six** sites let \(L_i=\sqrt{(\lambda-x_i)^2+h_i^2}\), \(\rho=e^{-1/t}\), \(\kappa_i=e^{L_i-\lambda}\), \(\mathcal B_i=\kappa_i+\rho^2/\kappa_i\), and
\[
 Y_i=\frac{2(1+\rho^2v_i^2)}
 {\mathcal B_i+\sqrt{\mathcal B_i^2-4\rho^2(1+\rho^2v_i^2)}}.
\]
As in R158,
\[
 L_i-\lambda=-x_i+\frac{t h_i^2}{\sqrt{(1-t x_i)^2+t^2 h_i^2}+1-tx_i}.
\]
This identity and the flat extension \(\rho=0\) for \(t\le0\) give a smooth, not claimed analytic, family near \(t=0\), with \(Y_i=e^{x_i}\) identically in the active variables there. At positive \(t\) all radicands remain positive and the quadratic \(\mathcal B_iY_i=1+\rho^2(v_i^2+Y_i^2)\) gives exactly \(d_H((v_i,Y_i),E)=L_i\). These are **all six** spine wires.

Replace each hyperbolic cosh expression in the fourteen retained old rows by the actual upper-half-plane expression of \((v_i,Y_i),(v_j,Y_j)\). At \(t=0\) both residuals and their active-variable derivative equal the certified ideal system. Smooth IFT gives exact solutions for all sufficiently small positive \(t\). The single strictly negative omitted residual, all positive book depths and all label separations persist. Thus there are fourteen old matched wires plus six spine wires, precisely 20/21. No explicit threshold on \(\lambda\) is required for this existence theorem.

## Precise square target for 26 of 28

The verified full-rank system admits two near parameters \(h_1,x_3\) while retaining \(x_1=-1,v_1=0\). Add one new ideal feed \(N\) in **one of the singleton pages**, omitting its within-page wire to its host in addition to \(\{2,6\}\). Its five interpage wires are prescribed, and it has three ideal variables \((x_N,h_N,v_N)\). These and the two existing shape parameters leave a square five-row problem. A simultaneous simple noncollapsed zero of those rows, with the two actual omitted gaps strict, produces the exact finite 26-wire branch by the same common spine normalization for seven feeds. The new ideal feed changes the off-spine page sizes to \(2+2+2+1\). Neither a second exact mate nor this transverse zero is assumed in the seven-site theorem.

Replay: `node code/atg-r160-six-ideal-feeds-seven-20-q54.mjs`. The interval root certificate, label separation, omitted-wire sign and finite continuation were independently checked.
