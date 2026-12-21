# R133 supplement: Six hyperbolic marks in a genuine book with one point tail

This is a six-mark finite configuration, obtained from [the exact off-spine-center five-mark configuration](R133b-off-spine-five-hyperbolic-marks.md) by attaching **one genuine point tail**. It is not a six-mark realization inside a pure book, and it does not extend the old nine-mark R129 geometry. All five original marks and the compatible prices of their book are retained.

## The pure-book five

Put \(a=.3\), \(b=2\), \(\cos\alpha=.9\). In the hyperbolic plane take \(O\), \(Q_\pm\) at distance \(a\) and signed bearings \(\pm\alpha\) from the vertical, and \(P_\pm\) at distance \(b\) and signed bearings \(\pm\beta\). Write \(c=\cos\beta\), and
\[
 \mathcal H(r,s,z)=
 \operatorname{arcosh}\bigl(\cosh r\cosh s-z\sinh r\sinh s\bigr)
\]
for the hyperbolic length with directional cosine \(z\). Let
\[
 u=\tfrac12d(Q_+,Q_-),\quad w=\tfrac12d(P_+,P_-),\quad
 L=d(Q_+,P_+),\qquad M=d(Q_+,P_-),
\]
all given by \(\mathcal H\). In an actual three-page Euclidean book with horizontal spine, place \(O=(0,h)\), \(Q_\pm=(\pm u,q)\) in page A, \(P_+=(v,p)\) in page B, and \(P_-=(-v,p)\) in page C. Use
\[
 v=\frac{M^2-L^2}{4u},\qquad p=\sqrt{w^2-v^2},\qquad
 q=\sqrt{L^2-(u-v)^2}-p,\qquad h=\sqrt{b^2-v^2}-p.
\]
The only remaining equation for the five is \(E(c)=u^2+(q-h)^2-a^2=0\), from the two equal \(OQ\) wires. The original bracket \([-.885,-.88]\) has opposite endpoint signs and \(E'(c)<-.0198\) everywhere (128 outward derivative cells), so it determines a unique choice. In particular the tight interval
\[
 -.88275928097<c<-.88275928095
\]
brackets the **same** root, with verified endpoint signs \(E(c_{\rm lo})>2.1742\cdot10^{-13}\) and \(E(c_{\rm hi})<-1.9809\cdot10^{-13}\). Thus the construction below does not retune the five. All three page heights used by these marks are strictly positive. The ten wires come from the one Euclidean book, using its already certified compatible pricing. The five are non-Hilbert by their pure-page three-anchor trilateration, so the six are non-Hilbert as well.

## One vertical target and one real tail

Take the new hyperbolic mark \(S\) on the positive vertical ray from \(O\), at radius \(s\). Choose a gate \(G=(0,h+s-\tau)\) in the existing genuine page A and attach a new terminal interval of length \(\tau>0\) there. Then \(d(O,G)+\tau=s\) whenever \(s-\tau>0\). Reflected symmetry reduces the other four new wires to the \(SQ_+\) and \(SP_+\) equations. Let
\[
 L_Q(s)=\mathcal H(s,a,\cos\alpha),\qquad
 L_P(s)=\mathcal H(s,b,c),\qquad
 d_Q=q-h,\quad d_P=-(h+p),\qquad
 z_Q=u,\quad z_P=v .
\]
The two cap-length targets are
\[
 \sqrt{z_i^2+(s-d_i-\tau)^2}=L_i(s)-\tau,\qquad i=Q,P.
\]
The \(Q\) formula is inside the pure page; the \(P\) formula unfolds page A with the appropriate other page. Squaring gives the exact rational solve
\[
 \tau_i(s)=
 \frac{L_i(s)^2-z_i^2-(s-d_i)^2}{2[L_i(s)-(s-d_i)]}.
\]
Both denominators stay positive on \(s\in[.7752,.77525]\). The exact endpoint signs for \(T(s)=\tau_Q(s)-\tau_P(s)\) are
\[
 T(.7752)>3.3782\cdot10^{-6},\qquad T(.77525)<-6.3040\cdot10^{-6}.
\]
The intermediate value theorem produces \(s\) in the open bracket with a common \(\tau\). For the complete bracket the interval certificate gives \(.0564<\tau_i<.0615\), \(L_Q-\tau_Q>.46\) and \(L_P-\tau_P>2.66\). Thus neither squared identity changes the required sign. Also the gate lies above the other A-page marks, at height between \(1.5250\) and \(1.5301\), and \(s-\tau>.71\). The new terminal is distinct from all five old labels.

Use [Grenfell, Theorem 10.1](https://hexagonmath.org/pdf/2612.03435v1#page=21) to attach the genuinely priced interval at the already existing page-A gate. It preserves every old price on the book and adds the true interval length to each new wire from the other side, under a common physical normalization. Thus both old and new wires belong to one same-field compatible pricing. No generic convex-gluing or pure-book six-point claim is made.

Replay [the exact checker](../experiments/atg-r133-six-book-one-true-tail-q54.mjs) verifies the signs, radicals, derivative bound (for the old five’s uniqueness), and positive unsquared arms with outward BigInt Q54 arithmetic. The equalities themselves follow from the two IVTs and the displayed identities, not from small numerical residuals.
