# A genuine square-free finite SU(2)-cyclic surgery has a finite weighted actual cap descent with an exponential depth bound

Supply an actual positive-genus knot in an oriented SU(2)-cyclic integral homology sphere with genuine irreducible exterior, and one actual nonzero reduced preferred rational filling $r=p/q$, $q>0$, whose fundamental group is finite and SU(2)-cyclic. Assume $|p|$ is square-free (allowing $1$). Recursively split at a genuine essential torus in the current exterior whenever one exists, taking the two genuine marked capped comparison knots and their corresponding rational slopes at each split. This process terminates, and at every step the two actual descendants again have positive genus, genuine irreducible fibred exteriors, and actual finite SU(2)-cyclic recipients. In particular this is a descent along supplied or chosen actual tori in successive exteriors, not a claim that any particular old JSJ torus remains essential after a cap.

For each terminal actual knot $j$, let $g_j$ be its true genus and $W_j$ the product of the true absolute windings on the inner-side steps along its path (outer-side steps have weight one). Then the actual original genus and monic characteristic polynomial satisfy
\[
       g=\sum_j W_jg_j,\qquad D_E(t)=\prod_jD_j(t^{W_j}),
\]
and the actual terminal rational slopes are $r/W_j^2$, each with
\[
                    5W_j^2\le |r|\le W_j^2(4g_j+3).           \tag{1}
\]
If a terminal path takes $k\ge1$ inner-side steps, the actual original genus obeys the necessary sharp-at-first-depth bound
\[
                          g\ge 2^{\,k-1}(5\cdot2^k-3).
                                                                  \tag{2}
\]
In particular one inner step requires at least seven and two inner steps require at least thirty-four. These are necessary geometric bounds, not a realization of arbitrary trees.

## 1. Genuine square-free inheritance, slopes and generational weights

The actual finite SU(2)-cyclic surgery is cyclically finite and rank-minimal by the [genuine finite genus-at-most-five proof's initial argument](poincare-r03-an-actual-knot-of-genus-at-most-five-with-a-finite-su-two-cyclic-filling-has-atoroidal-exterior.md). This rank argument itself has no genus bound. The actual old integral homology sphere is rank one for framed instantons, so the genuine arbitrary-IHS rank-minimal surgery theorem gives the actual bundle when the exterior is irreducible. For an actual essential torus use [the genuine transfer and actual fibre cut, §§1–2](poincare-r03-a-single-actual-nonzero-su-two-cyclic-filling-in-genus-at-most-three-excludes-every-essential-exterior-torus.md), which are genus-independent once the present actual bundle is supplied. They give actual SU(2)-cyclic old comparison homology spheres, genuine irreducible once-bordered comparison bundles, and the exact local identities
\[
              g_{\rm cur}=g_P+w_0g_X,\qquad
              D_{\rm cur}(t)=D_P(t)D_X(t^{w_0}),
\]
where $w_0=|w|\ge1$ and $g_X\ge1$.

For the current genuine reduced surgery slope $p_{\rm cur}/q_{\rm cur}$, the outer daughter has the same marked slope. The inner daughter has the exact reduced pair
\[
        \left(\frac{p_{\rm cur}}{d},
                    \frac{q_{\rm cur}\,w_0^2}{d}\right),
                    \qquad d=\gcd(|p_{\rm cur}|,w_0^2).
\]
This reduction is exact since $\gcd(p_{\rm cur},q_{\rm cur})=1$. Both daughter absolute numerators still divide the original square-free $|p|$. Moreover square-freeness gives $d=\gcd(|p_{\rm cur}|,w_0)\mid w_0$. Thus [the actual two-sided relative degree-one pinch](poincare-r03-an-actual-splice-filling-pinches-to-both-marked-side-surgeries-exactly-when-the-companion-integral-index-allows.md) applies on both true sides; the actual filled daughter groups are quotients of the actual current group. Hence both are finite and SU(2)-cyclic, and consequently genuinely rank-minimal. This closes the induction on actual descendant hypotheses, not just on formal genus labels.

As in the [genuine genus-six argument, §1](poincare-r03-an-actual-finite-su-two-cyclic-filling-forces-atoroidality-through-genus-six-and-the-bound-is-sharp.md), $w_0=1$ is impossible here: if $g_P=0$ the actual annulus bundle gives a boundary product, and if $g_P>0$ both true positive fibred rank-minimal daughters have consecutive top coefficients $1,-1$, so their genuine product has next coefficient $-2$. For $w_0\ge2$, $g_P=0$ instead forces next coefficient zero in the old polynomial, since the actual capped pattern fibre is a disk and the remaining polynomial is evaluated at $t^{w_0}$. Both contradict the true positive rank-minimal next-to-top nonvanishing and alternating unit coefficients. Thus every actual split has $w_0\ge2$ and $g_P,g_X\ge1$. The two true daughter genera are then strictly smaller, so the process terminates. Applying the exact two-page product successively gives the stated global genus and polynomial identities; the actual slopes are the stated $r/W_j^2$ by composition of the real marked rational ratios before reduction.

Every genuine terminal exterior is atoroidal, hence actually hyperbolic or Seifert by compact-fibre hyperbolization. If hyperbolic, the [actual finite prong bound](poincare-r03-an-actual-hyperbolic-rank-minimal-fibre-over-su-two-cyclic-has-a-genus-bound-on-every-finite-surgery-slope.md) gives absolute slope at most $4g_j-1$. Otherwise the [actual Seifert exterior theorem](poincare-r03-an-actual-seifert-knot-exterior-over-su-two-cyclic-is-an-actual-marked-torus-knot-exterior-in-the-standard-sphere.md) realizes the true signed known-sphere torus knot of coprime absolute orders $A,B>1$. The actual finite torus slope is at most $AB+1\le4g_j+3$ by the genuine torus-knot genus computation and exact finite lens slope formula as used in the genus-six proof. For the lower bound, the actual genus-one/two finite SU(2)-cyclic slope rosters have absolute minimum $5$ and $9$ respectively; in true genus $g_j\ge3$ the genuine rank-minimal lower threshold $2g_j-1$ is at least five. Multiplying by the actual $W_j^2$ proves (1).

## 2. The depth budget uses all actual off-path outer leaves

Fix a genuine terminal path with $k$ inner-side steps, and let its final weight be $W$. For each $i=0,\ldots,k-1$, take the unused outer daughter at the $(i+1)$st inner-side step, and thereafter follow only outer daughters up to its terminal leaf. Call the genuine weight of that leaf $U_i$. It is the path weight just before that inner-side step, so $U_i\ge2^i$ and $W/U_i\ge2^{k-i}$. These leaves are genuinely distinct because they diverge at different nodes; none is the chosen terminal end. The $i=0$ leaf is the unique all-outer leaf of the whole descent, with weight one, since the chosen path takes only outer steps until its first inner step.

By (1) applied to the final chosen terminal and to this actual off-path terminal with genus $h_i$,
\[
       4h_i+3\ \ge\ |r|/U_i^2
                   \ \ge\ 5(W/U_i)^2
                   \ \ge\ 5\cdot4^{k-i}.
\]
Since $k-i\ge1$, integrality gives $h_i\ge5\cdot4^{k-i-1}$. The final chosen positive-genus terminal contributes at least its true weight $W\ge2^k$. Including all the displayed off-path terms in the genuine genus decomposition, and omitting any other nonnegative contribution, gives
\[
 g\ge 2^k+\sum_{i=0}^{k-1}2^i\,5\cdot4^{k-i-1}
      = 2^{\,k-1}(5\cdot2^k-3).
\]
No simultaneous isotopy or survival of previous marked tori is needed for the recursive identities. ∎
