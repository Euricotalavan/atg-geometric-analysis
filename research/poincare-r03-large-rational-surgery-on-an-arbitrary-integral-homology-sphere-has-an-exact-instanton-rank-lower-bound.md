# Large rational surgery on an arbitrary integral homology sphere has an exact instanton rank lower bound

Let \(Y\) be an arbitrary actual oriented integral homology sphere, \(K\subset Y\) an actual knot of positive Seifert genus \(g\) with irreducible compact exterior, and \(r=\dim_{\mathbb C}I^\#(Y)\). Neither fibering nor an instanton-L-space source hypothesis is imposed. For coprime \(p,q>0\) with \(p/q\ge2g-1\), either sign of the actual preferred rational coefficient satisfies
\[
 \boxed{\quad \dim_{\mathbb C} I^\#(Y_{\pm p/q}(K))
         \ \ge\ p+(r-1)\big(p/q-(2g-1)\big).\quad}
\]
The integer on the left has parity \(p\) by its Euler characteristic. The bound may thus be rounded up to the least integer of that parity. In particular if \(r>1\), an instanton L-space surgery on this actual knot must have absolute rational coefficient at most \(2g-1\); for a nonintegral coefficient the inequality is strict. This is a necessary rank obstruction for the actual rational slopes, not a claim of exact rank or the existence of L-space fillings at the remaining slopes.

## 1. The same-marked cable and larger-integer rank

Reverse the actual ambient orientation to make the stipulated coefficient positive if necessary; ranks and genus are unchanged. If \(q=1\), the [general large-integer instanton rank theorem](poincare-r03-a-general-large-integral-instanton-l-space-slope-forces-a-rank-one-source-or-the-critical-coefficient.md) gives the stated bound directly, with \(m=p\), because the \(2g-1\) actual middle ranks are each at least one. This includes the critical coefficient.

For \(q>1\), use only the physical construction in [the general rational instanton theorem, §1](poincare-r03-a-rational-instanton-l-space-surgery-over-an-arbitrary-integral-instanton-l-space-forces-the-genus-threshold-and-fibering.md#1-the-actual-cable-filling-and-norm), before its application of a rank-one source hypothesis. In the given \(Y\) the actual cable knot \(J\) of slope \(p\mu+q\lambda\) in the true solid-torus neighborhood of \(K\) has irreducible exterior with injected boundary, and
\[
 Y_{pq}(J)\cong Y_{p/q}(K)\mathbin{\#}L(q,*),\qquad
 2g(J)-1=q(2g-1)+p(q-1).
\]
These are the actual cabling-annulus decomposition into real genus-one cap and stipulated rational filling, and the genuine cable genus via the norm on the injected companion torus. They use no Floer hypothesis on either filled manifold. In particular the actual original for \(J\) is still the given IHS \(Y\), with the same rank \(r\).

By the slope inequality in the statement, \(pq\ge 2g(J)-1\). Applying the genuine large-integer rank theorem, in the appropriate actual orientation, gives
\[
 \dim I^\#(Y_{pq}(J))
 \ge 2g(J)-1+r\big(pq-2g(J)+1\big)
 =pq+(r-1)\big(p-q(2g-1)\big).
\]
On the other hand the framed instanton Künneth formula and the real order-\(q\) lens rank give exactly
\[
            \dim I^\#(Y_{pq}(J))=q\,\dim I^\#(Y_{p/q}(K)).
\]
These are the same Künneth and lens facts cited in the rational theorem and [the actual all-exponent instanton cable proof, §1](poincare-r03-an-actual-injected-opposite-lid-over-an-integral-instanton-l-space-has-no-proper-power-cap-rim.md#1-the-actual-cable-and-its-forced-integral-l-space-alternate). Dividing by \(q\) proves the bound.

For a rational filling of an actual knot in an IHS its first integral homology order is \(p\), so the Euler characteristic of framed instanton homology is \(p\) (Scaduto, as recalled in [Baldwin–Sivek, §4, physical p.31](https://arxiv.org/pdf/1611.05629#page=31)). This verifies the asserted parity and the stated rounding, as well as the contradiction for an instanton L-space of magnitude strictly greater than \(2g-1\) when \(r>1\). If \(q>1\), coprimality excludes \(p/q=2g-1\), which is an integer. If \(q=1\) that equality is simply critical and carries the separate upper bound \(r\le2\dim KHI(Y,K,g)+1\) already proved in the large-integer theorem; it is not excluded by this argument. All sign reversals used the genuine ambient and preferred longitude. No assertion about general smaller rational ranks or sphere recognition follows.
