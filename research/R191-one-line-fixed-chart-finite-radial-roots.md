# A fixed nonvertical four-point line block permits only finitely many radial feed candidates

Fix the ordered true arclength quartet, a strict native middle cut \(t_0\), and signed native unit components \(k,m\), \(0<|k|<1\), \(m=\sqrt{1-k^2}>0\). The remaining exterior four-feed test is the [shared-cut Fermi graph and radial identity](R191-one-line-block-shared-cut-fermi-graph.md). If the exact Peano tail signs fail there is no candidate. If they hold, there are only finitely many positive radial roots of that identity. Each gives at most two true signed Fermi sites, and need not satisfy additional outside-to-outside distances. This statement does not give a uniform numerical bound over changing line data, does not handle the zero-longitudinal-slope case \(k=0\), and does not rule out the exactly one-line eight-point branch.

Write \(R>0\) for exterior radius on the graph, \(b_\pm(R)\) for the two secant slopes, and \(c_0(R)\) for their common extrapolated cut value after subtracting \((t-t_0)^2\). Put
\[
       A(R)=\tfrac14(b_-+b_+),\qquad B(R)=\tfrac14(b_+-b_-)>0,\qquad
       J(R)=c_0(R)-A(R)^2/k^2-B(R)^2/m^2 .
\]
Thus the exact exterior matching condition for the fixed line chart is \(J(R)=0\), with native \(x-a_0=-A(R)/k,\ h=B(R)/m>0\). In particular at any physical radius, \(c_0\ge(|A|+B)^2\) by Cauchy–Schwarz; the exact slope-magnitude gate for a prospectively variable \(k^2=z\) is the quadratic \(c_0 z^2+(B^2-A^2-c_0)z+A^2=0\), evaluated only on \(z\in(0,1)\). Neither bound substitutes for the actual radial equality.

## 1. No accumulation at radius zero

The Fermi graph \(T(R)\) is even and analytic through zero, including its purely formal normalized boundary \(R=0\). All finite endpoint functions in the definition of \(J\) are then analytic there as well (use \(\operatorname{arcosh}(C)^2\), analytic at \(C=1\)). If \(T(0)\ne t_0\), then at zero \(D^2-(t-t_0)^2=(t-T(0))^2-(t-t_0)^2\) is affine, so \(B=0,\ A=t_0-T(0),\ c_0=(t_0-T(0))^2\). The limiting \(J\) is strictly negative since \(0<|k|<1\).

If \(T(0)=t_0\), set \(x=t-t_0\) and write \(T(R)=t_0+\tau R^2+O(R^4)\). Expanding the squared true distance at the four named endpoints gives
\[
          D(t;T(R),R)^2-x^2=R^2\bigl(x\coth x-2\tau x\bigr)+O(R^4).
\]
This follows directly by differentiation of \(\cosh D=\cosh R\cosh(x-\tau R^2+O(R^4))\) in \(R^2\) at zero; the endpoints all have \(x\ne0\). Both \(A\) and \(B\) are \(O(R^2)\). On the positive side, denote the two endpoint distances from cut by \(0<p<q\). The cut extrapolation of the displayed coefficient has constant
\(p q(\coth p-\coth q)/(q-p)>0\), because the affine term in \(x\) vanishes at the cut. Thus \(J(R)>0\) for sufficiently small positive \(R\). These two cases also prove \(J\) is not identically zero on the positive real axis.

## 2. Analytic two-variable compactification at infinity

Set \(s=1/R\) and \(\zeta=e^{-2R}\). At bounded \(t,T\), put \(u=\cosh(t-T)\) and define the real analytic function
\[
 \ell(t,T,\zeta)=\log\frac{(1+\zeta)u+\sqrt{(1+\zeta)^2u^2-4\zeta}}{2}.
\]
At \(\zeta=0\) this is \(\log u\); the radicand and logarithm argument remain positive on a neighborhood of the compact t interval and any fixed bounded T. For physical \(s,\zeta\) one has exactly \(D=R+\ell\), by taking the positive exponential solution to the cosine equation. Let \(z=\zeta e^{-2\ell}\). The explicit identity
\[
       G(D)=4z\,\frac{(D-1)+(D+1)z}{(1-z)^3}
\]
gives the jointly analytic normalized extension
\[
 \frac{G(D)}{R\zeta}
    =4e^{-2\ell}\,
       \frac{1+s(\ell-1)+[1+s(\ell+1)]\zeta e^{-2\ell}}
            {(1-\zeta e^{-2\ell})^3}.
 \tag{1}
\]
At \(s=\zeta=0\) this is \(4\operatorname{sech}^2(t-T)\).

The limiting Peano equation with kernel \(4\operatorname{sech}^2(t-T)\) has one finite zero \(T_\infty\): its strict translated log-concavity gives the same ratio order as for the physical kernel, and the two assumed strict tail signs give existence by the uniform \(e^{\pm2t}\) limits after multiplying by \(e^{2|T|}\). Its \(T\)-derivative at the zero is strictly positive by the signed Peano argument with the increasing \(\partial_T\) log derivative. Integrating (1) against the compact K is jointly analytic near \((s,\zeta,T)=(0,0,T_\infty)\), and the analytic implicit function theorem gives an analytic branch \(T(s,\zeta)\) there. Its physical values give actual zeros for all sufficiently large \(R\), so by the uniqueness of the full shared-cut graph it coincides with \(T(R)\) along \(\zeta=e^{-2/s}\). No prior boundedness of the physical branch is assumed.

Compute the four endpoints with \(D=1/s+\ell(t,T(s,\zeta),\zeta)\). The \(1/s^2\) term cancels from the secant slopes, hence \(s A,s B\) and \(s^2c_0\) extend jointly analytically through \((0,0)\). It follows that \(P(s,\zeta)=s^2J(1/s)\) along the physical path has a joint real analytic extension. This extension cannot vanish identically: it would make \(J\) zero for every sufficiently large \(R\), and hence on \((0,\infty)\) by its real analyticity, contrary to §1. Let \(j\) be the least power of \(\zeta\) whose analytic coefficient \(p_j(s)\) is not identically zero. Joint analyticity gives
\[
             P(s,\zeta)=\zeta^j[p_j(s)+\zeta Q(s,\zeta)]
\]
with \(Q\) bounded near zero. The first nonzero Taylor coefficient of \(p_j\) gives \(p_j(s)= c s^n(1+O(s))\) with \(c\ne0\) and finite \(n\ge0\). Since \(e^{-2/s}=o(s^n)\), \(P\) never vanishes on the physical curve for sufficiently small positive \(s\). This is a joint analytic argument, not a claim of analyticity in the single variable \(s\) after restricting the exponential to it.

The real analytic function \(J\) is nonzero near both ends and nonidentically zero. On any remaining compact positive-radius interval it has finitely many zeros, proving the assertion.
