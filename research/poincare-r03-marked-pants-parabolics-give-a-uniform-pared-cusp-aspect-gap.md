# The actual marked pants parabolics give a uniform pared cusp aspect gap

Use the same chosen-high maximal mixed pants chart and the same actual cusp marking as in [the marked shape and phase theorem](poincare-r03-maximal-pared-double-cusp-shape-and-phase-constrained-by-native-girth.md), §§1–2. In particular \(s\) is the scale-independent doubled span/core length ratio, the actual horizontal translation in the chosen coordinates is \(2\), and the relative pant phase has distance \(\delta=\operatorname{dist}(u,\mathbb Z)\). Then
\[
       s>\sqrt{\tfrac12-\left(\tfrac12-\tfrac1{4\sqrt2}\right)^2}
         =0.628909\ldots .
\]
This strengthens the strict \(1/2\) round-graph threshold to a uniform gap from the actual discrete deck group. It concerns only this named maximal cusp chart.

## 1. The two actual parabolics and the discreteness comparison

Use determinant-one lifts
\[
 T=\begin{pmatrix}1&2\\0&1\end{pmatrix},\qquad
 G=\begin{pmatrix}1&0\\2&1\end{pmatrix},\qquad
 H_\zeta=\begin{pmatrix}1+2\zeta&-2\zeta^2\\2&1-2\zeta\end{pmatrix},
 \qquad \zeta=u+is .
\]
Here \(G\) is the actual bottom pant parabolic at \(0\), and \(H_\zeta\) is the actual top pant parabolic at \(\zeta\) obtained by translating the real pants normalization to the other actual plane. One may choose \(0\le u\le1\): unit horizontal translation normalizes the real \(\Gamma(2)\) model (the kernel of reduction modulo two in \(\mathrm{PSL}(2,\mathbb Z)\)), so changing a top origin by an integer changes its chosen parabolic but not the actual top stabilizer or the phase. Thus these matrices, and the projective matrix represented by
\[
                         K=-G T^{-1}H_\zeta G^{-1},
\]
belong projectively to the genuine discrete deck group of the lifted hyperbolic half. The minus sign sets the lift's trace to \(2\) and is not an extra transformation of the half.

For the exact calculation set
\[
 N(p)=\begin{pmatrix}p&-p^2\\1&-p\end{pmatrix}.
\]
It is nonzero, trace zero, and square zero, with unique fixed projective line spanned by \((p,1)\) for \(I+cN(p)\), \(c\ne0\). One checks \(H_\zeta=I+2N(\zeta)\) and \(-T^{-1}H_\zeta=I-2N(\zeta-1)\). Also \(GN(p)G^{-1}=(2p+1)^2N(Gp)\) for \(2p+1\ne0\), by the column and row factors \((p,1)^{\mathsf T}(1,-p)\). Therefore
\[
          K=I-2(2\zeta-1)^2 N(q),\qquad
          q=G(\zeta-1)=\frac{\zeta-1}{2\zeta-1}.
\]
The actual two finite parabolic fixed points \(\zeta,q\) are distinct: equality requires \(2\zeta^2-2\zeta+1=0\), giving \(\zeta=(1\pm i)/2\), whereas the prior geometric triangle guard already gave \(s>1/2\). Finally \(\operatorname{tr}(N(p)N(q))=-(p-q)^2\), so
\[
                 \operatorname{tr}(H_\zeta K)-2
                    =4(2\zeta^2-2\zeta+1)^2 .
\]

Conjugate by \(z\mapsto 1/(2(z-\zeta))\), which takes \(H_\zeta\) to the unit translation. Let \(K'\) be the conjugated trace-two matrix, with lower-left coefficient \(c'\ne0\) because \(K\) does not fix \(\zeta\). The Shimizu–Leutbecher inequality gives \(|c'|\ge1\). For completeness, the unit-translation case follows directly: if \(A_1=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\), start at \(B_0=K'\) and set \(B_{j+1}=B_j A_1B_j^{-1}\). For entries \(a_j,b_j,c_j,d_j\) this yields \(c_{j+1}=-c_j^2\), \(a_{j+1}=1-a_jc_j\), \(b_{j+1}=a_j^2\), \(d_{j+1}=1+a_jc_j\). If \(0<|c_0|<1\), the \(c_j\) are nonzero with strictly decreasing moduli and tend to zero; \(a_j\) stays bounded by the recurrence, then tends to one. Thus these projectively distinct matrices converge to \(A_1\), contradicting discreteness. Equivalently the comparison here is the parabolic case of [Jørgensen's original inequality](https://doi.org/10.2307/2373814), also stated by the author in [*Comments on a Discreteness Condition*, Proposition 1 and the Fricke identity, printed pp. 87–88](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6BDE9DE2806F4A5B5744938995A7EE85/S0008414X0001141Xa.pdf/div-class-title-comments-on-a-discreteness-condition-for-subgroups-of-sl-2-c-div.pdf#page=1).

Since \(K'\) has trace \(2\), multiplication by the unit translation adds \(c'\) to the trace. It follows that
\[
                        |2\zeta^2-2\zeta+1|\ \ge\ \tfrac12 .
\]

## 2. Combining the two genuinely marked restrictions

Let \(x=u-\tfrac12\). In this range \(|x|=\tfrac12-\delta\), and direct expansion gives
\[
 |2\zeta^2-2\zeta+1|^2
     =4\left[\left(x^2+s^2+\tfrac14\right)^2-s^2\right].
\]
If \(s\ge1/\sqrt2\) the claimed bound is immediate. Otherwise set \(d=\sqrt{\tfrac12-s^2}\), so \(0<d<1/2\) from the earlier strict triangle guard. The actual quadrilateral phase inequality is \(s^2+\delta^2>1/2\), hence \(\delta>d\) and \(|x|<1/2-d\). Substitution into the increasing expression in \(x^2\) gives the strict bound
\[
 |2\zeta^2-2\zeta+1|^2
       <4\bigl[(1-d)^2-(\tfrac12-d^2)\bigr]=2(1-2d)^2 .
\]
Together with the discrete parabolic comparison this gives \(1/4<2(1-2d)^2\), so \(d<1/2-1/(4\sqrt2)\). Restoring \(s^2=1/2-d^2\) proves the claimed uniform strict bound. This does not convert a horotorus length to a meridian distance on the original surface or force a genus reduction.
