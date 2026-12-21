# R154b. Five long, comparably separated pages via a full Fermi continuation

There exist five distinct marks on five distinct open pages of a literal Euclidean book, of uniformly bounded strictly positive heights, whose ten distances are exactly matched in curvature \(-1\) hyperbolic plane at every sufficiently large prescribed longitude scale. More precisely, the five book spine coordinates are \(t_i/s\) for fixed distinct \(t_1<\cdots<t_5\), with \(s>0\) sufficiently small. Three heights vary smoothly with \(s\) and tend to fixed positive limits; the other two are fixed. Thus the normalized gaps stay comparable while the span tends to infinity. This is a purely metric result. It does not assert a spectral construction, an intrinsic book capacity beyond these marks, or an equal-height result.

## 1. A literal positive leading control

Let \(A=1+\sqrt2\), \(M=2A^2=(A+1)^2\). Take the positive roots \(\ell_1>\ell_2\) of \(\ell^2-7\ell+1=0\), and \(r_4<r_5\) of \(r^2-3r+1=0\). Set
\[
 t_1=-\ell_1,\quad t_2=-\ell_2,\quad t_3=0,\quad
 t_4=r_4,\quad t_5=r_5;
 \qquad h_1=h_2=A,\quad h_3=1,\quad h_j=A+2Ar_j\ (j=4,5).
\]
All these heights and gaps are positive. In this paragraph write \(W_{ij}=(h_i+h_j)^2/(t_j-t_i)\) for \(i<j\). Put
\[
 u_i=Mt_i+4Ah_i-4A^2\quad(i=1,2,3),\qquad
 v_j=Mt_j+7M\quad(j=3,4,5).
\]
These give \(W_{ij}=u_i+v_j\) on the eight intervening pairs. Indeed \(W_{i3}=M(7-\ell_i)\), \(W_{3j}=M r_j+5M+4A\), and for a left and a right point
\[
(\ell+r)(u_i+v_j)=M(r^2+7r+1)=2M(1+r)^2=(h_i+h_j)^2.
\]
Define the remaining coefficients \(v_2=W_{12}-u_1\) and \(u_4=W_{45}-v_5\). Thus all ten pairs are additive at leading order.

## 2. Define the exact ten smooth matching equations

The book points use heights \(h_1,h_5\) fixed as above and three unknown \(h_2,h_3,h_4\) near their indicated values. For every \(i<j\) put \(\Delta=t_j-t_i>0\). The scaled book distance correction has the smooth formula
\[
 D_{ij}^{E}(s;h)
 =\frac{d_{ij}^{E}-\Delta/s}{s}
 =\frac{(h_i+h_j)^2}{\sqrt{\Delta^2+s^2(h_i+h_j)^2}+\Delta},
 \qquad D_{ij}^{E}(0;h)=\tfrac12 W_{ij}.
\]
The last expression extends across \(s=0\), and the distance interpretation is for \(s>0\).

For the hyperboloid take one fixed axis and use longitudinal coordinates
\[
 \sigma_i=t_i/s+sA_i,\quad A_1=0,\quad A_2,A_3,A_4,A_5\text{ free},
\]
and signed Fermi altitudes \(\varrho_i\), with
\[
 \varrho_1=\varrho_5=0,\quad B_1=B_5=0,\qquad
 \log\cosh\varrho_i=sB_i,\quad B_i>0\ (i=2,3,4).
\]
One may choose each internal altitude positive (or fix any three signs in advance). Fixing the Fermi axis through the endpoints and \(A_1=0\) uses the longitudinal translation gauge; all four independent longitudinal offsets remain free. In particular no endpoint distance is presumed to be matched.

Here is a smooth extension through \(s=0\) of every normalized hyperbolic distance correction. Let \(S=\Delta/s+s(A_j-A_i)\), \(X=S+s(B_i+B_j)\), and \(\tau_i=\tanh\varrho_i\). The exact Fermi formula for \(s>0\) gives
\[
 \cosh d_{ij}^{H}=\tfrac12 e^X G,\qquad
 G=1+e^{-2S}-2\tau_i\tau_j e^{-S}.
\]
Whenever both indices are internal, the signed radicand product is
\[
 \tau_i\tau_j=s\,\xi_i\xi_j
 \sqrt{J(s,B_i)}\sqrt{J(s,B_j)},\qquad
 J(s,B)=\frac{1-e^{-2sB}}{s}=2B\int_0^1 e^{-2sBv}\,dv ,
\]
where \(\xi_i\in\{\pm1\}\) are the fixed choices of altitude sign. The product is zero when an index is an anchor. The right side for internal indices continues smoothly across zero, with positive radicands locally wherever \(B_i>0\); a negative \(s\) is used only in the smooth extension, not as a hyperbolic height specification.

The exponential \(e^{-\Delta/s}\) for \(s>0\) continues by zero for \(s\le0\) as a smooth function flat at zero. Consequently both \(G-1\) and \(e^{-2X}G^{-2}\), written using this factor, are smooth and flat in \(s\), uniformly for the unknowns in a neighborhood of their base values. The exact log formula for \(\operatorname{arcosh}\) gives
\[
 d_{ij}^{H}=X+\log G+
 \log\!\left(\frac{1+\sqrt{1-4e^{-2X}G^{-2}}}{2}\right).
\]
Near zero the logarithm arguments are positive and the square-root radicand stays positive; the last two terms are smooth and flat. Dividing those flat terms by \(s\) preserves smoothness and gives zero at \(s=0\). It follows that
\[
 D_{ij}^{H}(s;A,B)=\frac{d_{ij}^{H}-\Delta/s}{s}
\]
extends smoothly, with \(D_{ij}^{H}(0;A,B)=A_j-A_i+B_i+B_j\). The ten equations are \(D^E_{ij}=D^H_{ij}\) for all \(i<j\), including the endpoint pair and all consecutive pairs.

## 3. Base solution and the full ten-variable Jacobian

There are seven Fermi variables (four free \(A_i\) and three free \(B_i\)) and the three varying book heights. At \(s=0\) write \(L_{ij}=W_{ij}/2\). The endpoint and anchor wires determine the seven Fermi variables uniquely:
\[
 A_5=L_{15},\qquad
 A_i=\tfrac12(L_{1i}-L_{i5}+L_{15}),\qquad
 B_i=\tfrac12(L_{1i}+L_{i5}-L_{15})\quad (i=2,3,4).
\]
These are explicit inverses for the block of **seven equations**: \(15\) and \(1i,i5\) for \(i=2,3,4\). In the leading control the three \(B_i=(u_i+v_i)/4\) are strictly positive. For \(i=2\), \(u_2+v_2=u_2-u_1+W_{12}>0\); for \(i=3\) it is \(4A+10A^2>0\); for \(i=4\) it is \(W_{45}-M(r_5-r_4)=54A^2/\sqrt5>0\). Thus the entire calculation takes place in a positive internal Fermi chart.

After eliminating that invertible block, the **three remaining equations** at \(s=0\), for \(ij=23,24,34\), are one half of
\[
 {\cal R}_{ij}=W_{ij}-W_{1j}-W_{i5}+W_{15}=0 .
\]
They vanish by leading additivity. To see exact rank in \(h_2,h_3,h_4\) let \(E_{ij}=2(h_i+h_j)/(t_j-t_i)\), the derivative of \(W_{ij}\) in either of its endpoint heights. The Jacobian of \(({\cal R}_{23},{\cal R}_{24},{\cal R}_{34})\) is
\[
 \begin{pmatrix}
 E_{23}-E_{25}&E_{23}-E_{13}&0\\
 E_{24}-E_{25}&0&E_{24}-E_{14}\\
 0&E_{34}-E_{35}&E_{34}-E_{14}
 \end{pmatrix}.
\]
Each of the six displayed differences is strictly positive at the stated control:
* \(E_{23}>E_{13}\), \(E_{24}>E_{14}\) use \(h_1=h_2\) and the shorter longitudinal gap from site 2.
* \(E_{2j}=4A(1+r_j)/(\ell_2+r_j)\) decreases in \(r_j\) since \(\ell_2<1\); thus \(E_{24}>E_{25}\). Also \(E_{23}>E_{24}\): using \(A+1=\sqrt2 A\) and \(\ell_2=r_4^2\), the comparison reduces to \(r_4<1/\sqrt2\), true since \(r_4=(3-\sqrt5)/2<1/2\).
* \(E_{34}>E_{35}\), since \(E_{3j}=4A+2(A+1)/r_j\). Also \(E_{34}>4A>E_{14}\) because \(\ell_1>1\).

A matrix of the displayed pattern with all six entries positive has determinant \(-ade-bcf<0\) when the rows are \((a,b,0),(c,0,d),(0,e,f)\). Thus the remaining height block is invertible. The Schur complement of the seven-anchor-wire block is this matrix up to the nonzero factor \(1/2\) on each row (or a common sign with the opposite residual convention). Therefore the actual ten-equation Jacobian in the ten unknowns is nonsingular at \(s=0\), without leaving any distances out of the count.

The smooth implicit function theorem now gives matching solutions for every sufficiently small \(s>0\). The internal \(B_i\) stay positive and the book heights remain bounded and bounded away from zero. Both endpoint and consecutive wires, and every other wire, satisfy the original exact positive-distance equations, because the normalized equations for positive \(s\) differ from them only by subtraction of their common base term and division by \(s\). The H² realization uses genuine positive signed altitudes at each internal label (or their prescribed negative signs), hence is noncollinear, with endpoints on its Fermi axis. All five distinct page marks are therefore realized.

Combining this positive construction with the [six-comparable-gap obstruction](R153f-variable-height-longitude-obstructions.md) shows that the count five is sharp for *arbitrarily large spans within this bounded-height, positive-comparable-gap regime* (for some fixed height and gap bounds in the positive direction). It does not rule out larger finite configurations at other scales or with unbalanced gaps.
