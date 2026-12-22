# A transverse defect-band test for straddling ultraparallel target lines

This is a necessary condition for the exact [two-collinear-four-block H² chart](R191-two-collinear-four-blocks-intrinsic-bilinear-book-chart.md), not an exclusion of all straddling placements. The axes are genuinely ultraparallel with true perpendicular separation \(\Delta>0\). Set \(A=\cosh\Delta\), use arclength coordinates \(t,u\) from the actual common-perpendicular feet, and orient them correspondingly by parallel transport. Write \(C(t,u)=\cosh D(t,u)=A\cosh t\cosh u-\sinh t\sinh u\) for true cross distance \(D>0\).

For **any** two B marks \(u<v\), let \(\alpha=\tanh u,\ \beta=\tanh v,\ w=\tanh((u+v)/2)\). Denote by \(Z_A\) the closed interval of \(\tanh t\) spanned by the four A marks. Necessarily \(Z_A\) meets
\[
(\beta/A,Aw)\ \cup\ (Aw,\alpha/A), \tag{1}
\]
where an interval with first endpoint greater than or equal to its second is empty. This gate can also be used with the blocks exchanged. These are possible derivative-defect bands only: an actual derivative defect is not asserted everywhere in either band.

In particular, if \(u\le0\le v\) (still \(u<v\)), then with \(M_{uv}=\max(|u|,|v|)\) necessarily
\[
        A^2\tanh\bigl(|u+v|/2\bigr)>\tanh M_{uv}. \tag{2}
\]
Thus any true perpendicular-foot symmetric pair \((-u,u)\), \(u>0\), rules out the exact chart. More generally each straddling or foot-touching block with maximum absolute marked foot distance \(M>0\) requires
\[
                       \sinh^2\Delta\,\cosh M>1. \tag{3}
\]
No upper bound on the within-page widths is required.

## Proof

Use the [shared-cut Peano kernel and elasticity inequality](R191-two-line-four-blocks-opposite-ultraparallel-closed-rays-impossible.md), §§1–2. Both statements apply here: the native shared-cut argument uses only the two affine squared pieces minus \(t^2\), and the elasticity inequality is a scalar property for all \(C>1\). In particular \(H(C)=\log G(\operatorname{arcosh}C)\), \(G(D)=(D\cosh D-\sinh D)/\sinh^3D>0\), and \(E(C)=-CH'(C)\) is strictly positive and strictly increasing. The A cut provides one kernel \(K(t)\) which is negative to the left of the cut, positive to its right, and required to satisfy
\(\int K(t)G(D(t,u))\,dt=0\) for each B mark \(u\). Indeed the true \(F_u''\) for \(F_u=D(t,u)^2-t^2\) is \(2\sinh^2\Delta\cosh^2u\,G(D(t,u))\), so the positive constant depending only on \(u\) cancels.

For \(z=\tanh t\), put \(Q_u=\partial_t\log C(t,u)\) and define \(Q_v\) likewise. Directly,
\[
 Q_u=\frac{Az-\alpha}{A-\alpha z}>\frac{Az-\beta}{A-\beta z}=Q_v,
 \qquad
 C(t,v)-C(t,u)=
    \cosh t\,(\sinh v-\sinh u)(Aw-z).
\]
The ratio inequality is strict because the derivative of the displayed rational expression in the parameter \(\alpha\) is \(-A(1-z^2)/(A-\alpha z)^2<0\); its denominators are strictly positive. The second formula uses \((\cosh v-\cosh u)/(\sinh v-\sinh u)=\tanh((u+v)/2)\).

For \(R(t)=G(D(t,v))/G(D(t,u))\) its logarithmic derivative is \(E(C(t,u))Q_u-E(C(t,v))Q_v\). If \(Q_u\ge0\ge Q_v\), this is strictly positive by \(Q_u>Q_v\). If \(Q_u>Q_v>0\) and \(z\ge Aw\), then \(C(t,u)\ge C(t,v)\); strict positivity follows from positive increasing \(E\) and the strict order of the Qs. Any remaining possibility in the positive-Q region has \(\beta/A<z<Aw\). If \(0>Q_u>Q_v\) and \(z\le Aw\), then \(C(t,v)\ge C(t,u)\), so multiplying by the negative Qs again gives strict positivity. The remaining negative-Q region requires \(Aw<z<\alpha/A\). This covers the Q-zero boundaries by the first case and the C-equality boundary by strict Q order.

If the A interval missed (1), then \(R\) would be strictly increasing on its whole marked span. Subtract \(R(t_0)\int K(t)G(D(t,u))\,dt=0\) from the integral for \(v\). Its integrand \(K(t)G(D(t,u))(R(t)-R(t_0))\) would be strictly positive on both open portions of the interval, by the sign of \(K\) and the strict ratio increase, contradicting the cut equality for \(v\). This proves (1).

If \(u\le0\le v\), at most one of the open bands in (1) is nonempty. When \(u+v\ge0\) this requires \(Aw>\beta/A\); when \(u+v\le0\) it requires \(Aw<\alpha/A\). If \(u+v=0\), neither is possible (since \(u<v\)). In the other two cases the necessary inequality is exactly (2), because the sign of \(u+v\) identifies the endpoint with greater absolute foot distance. Now \(|u+v|\le M_{uv}\) for such a pair. The elementary identity
\[
 \frac{\tanh(M_{uv}/2)}{\tanh M_{uv}}
               =\frac{\cosh M_{uv}}{\cosh M_{uv}+1}
\]
and (2) yield \((A^2-1)\cosh M_{uv}>1\), hence (3) for the whole block. In each direction a genuine straddling or foot-touching block supplies at least one such pair. In the absence of an opposite-or-zero-sign pair only the general test (1) is asserted.
