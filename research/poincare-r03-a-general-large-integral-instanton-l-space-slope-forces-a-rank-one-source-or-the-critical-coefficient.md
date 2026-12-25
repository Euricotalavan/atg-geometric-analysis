# A general large integral instanton L-space slope forces a rank-one source or the critical coefficient

Let \(K\) be any actual knot of positive Seifert genus \(g\) in an arbitrary oriented integral homology sphere \(Y\), with irreducible compact exterior. No fibering or Floer condition on the source is stipulated. Write \(r=\dim_{\mathbb C}I^\#(Y)\). Choose either surgery sign and reverse the whole orientation if needed so that sign is negative. With the genuine bent complexes \(A_s\) for that orientation as in Li–Ye, the full large-integer rank register is
\[
 \dim I^\#(Y_{-m}(K))=
 \sum_{-g<s<g}\dim H(A_s)+r(m-2g+1),\qquad m\ge2g-1 .
\]
The middle sum is at least \(2g-1\), with congruence to \(2g-1\) modulo two. Consequently an integral surgery of magnitude **strictly greater than** \(2g-1\) that gives an instanton L-space forces \(r=1\). At the critical magnitude \(2g-1\), an instanton L-space surgery forces every middle source to be one-dimensional and
\[
                         r\le 2t+1,
          \qquad t=\dim_{\mathbb C}KHI(Y,K,g).
\]
In particular if the source is not an instanton L-space, all its integral instanton L-space surgery magnitudes are at most \(2g-1\), of either sign. This statement is independent of any sphere-recognition theorem.

## 1. Exact large-integer cone without a critical filling assumption

Use [Li–Ye, *Knot surgery formulae for instanton Floer homology I*, Theorem 1.1, physical pp.2–3](https://arxiv.org/pdf/2206.10077#page=3), on the actual null-homologous knot. The graded chain space \(C=KHI(-Y,K)\) has support in \([-g,g]\) and symmetric extreme dimensions. These are the general actual top-grading facts of [Kronheimer–Mrowka, §7.6, physical p.63](https://arxiv.org/pdf/0807.4891#page=63) and the symmetric grading of [Li–Ye 2107.11005, §3.3, equation (3.6), physical p.21](https://arxiv.org/pdf/2107.11005#page=21); the true genus cut and support are explained in [the general integral threshold proof, §1](poincare-r03-a-nonzero-integral-instanton-l-space-surgery-over-any-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md). This basic support assertion does not require that the source be an instanton L-space. Set \(B^\pm=(C,d_\pm)\), with homology dimension \(r\). In the surgery formula the projection \(\pi_s^-\) retains degrees at most \(s\), \(\pi_s^+\) retains degrees at least \(s\), and the nonzero integer parameter \(m>0\) gives the genuine map
\[
 D_m=\pi^-+\Xi_m\pi^+:\bigoplus_s H(A_s)\longrightarrow\bigoplus_j H(B_j^-),\qquad
 \Xi_{m,s}:H(B_s^+)\xrightarrow{\cong}H(B_{s+m}^-)
\]
for slope \(-m\).

Use exactly the linear algebra of [the critical rank-three theorem, §1](poincare-r03-a-critical-integer-instanton-l-space-filling-of-a-fibred-knot-bounds-the-source-rank-by-three.md), before its assumption of a critical L-space filling or of a one-dimensional top group. At \(m=2g-1\), both whole tails \(s\le-g\), \(s\ge g\) are pivot sources with principal isomorphisms to the disjoint ranges \(j\le g-1\) and \(j\ge g\). The possible two endpoint secondary projections are canceled by their strict tail columns exactly as there, so the pivot restriction is an isomorphism onto the whole target. For \(m>2g-1\), choose instead the right whole tail \(s\ge g\) and strict left tail \(s\le g-1-m\). Their principal images again partition the target, and the right endpoint secondary projection is canceled by the strict right-tail column at \(s=g+m\), as there. All these pivot isomorphisms and cancellations use only the actual degree support and the formula's shift, not fibering.

In both cases the full \(D_m\) is onto and its kernel projects isomorphically to the omitted source summands. These are the middle summands \(-g<s<g\) and, at larger \(m\), precisely \(m-2g+1\) further left-tail summands of dimension \(r\). The displayed rank register follows. The genuine Euler characteristic of \(I^\#(Y)\) is one for an IHS (Scaduto as recalled in [Baldwin–Sivek, §4, physical p.31](https://arxiv.org/pdf/1611.05629#page=31)); hence \(r\) is positive odd. The common chain dimension \(\dim C\) has the same parity as \(r\), and so all \(\dim H(A_s)\) are positive odd. This proves the middle sum and its parity.

If the genuine filled rank is \(m\), the displayed formula gives
\[
 (r-1)(m-2g+1)+\sum_{-g<s<g}(\dim H(A_s)-1)=0.
\]
All terms are nonnegative. Thus for any \(m>2g-1\), \(r=1\). At \(m=2g-1\), all middle dimensions equal one.

## 2. The general top-group critical bound

With the latter critical conclusion, still without fibering, apply the uppermost middle index \(s=g-1\). Remove the \(C_g\) column of \(d_-\) to get \(D_0\), and note \(d_{A_{g-1}}=D_0+d_+|_{C_{g-1}}\). The last summand has image in \(C_g\), of dimension \(t\) by the true symmetric Alexander grading and orientation duality. Hence \(\operatorname{rank}d_-\ge\operatorname{rank}D_0\ge\operatorname{rank}d_{A_{g-1}}-t=(\dim C-1)/2-t\), proving \(r\le2t+1\). When \(g=1\), the index \(g-1=0\) is still the unique middle source and the same computation applies. Since the surgery sign was chosen at the outset through actual ambient reversal and ranks are preserved by reversal, the assertions apply to both signs. No inference about the smaller slopes' maps or the actual fibering has been made.
