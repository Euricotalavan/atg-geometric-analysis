# Fixed-price capacity along an axial ray: all-or-none saturation and the Busemann criterion

Work over one fixed admitted field in one genuinely priced \(T_3\times_2\mathbb R\). Let \(O\) be its root on the transverse slice at axial coordinate zero, \(S=\{O,X_1,X_2,X_3\}\) the controller with three positive transverse radii \(r_i\), and \(V_t=(o,t)\) the actual axial geodesic ray, \(t\ge0\). Write \(m(t)=M_{V_t}(S)\) for the Chessa controlled-vector capacity in this given price, and \(\delta(t)=t-m(t)\) for the **absolute** deficiency. All statements below concern this one fixed original price. They neither prove its saturation nor transfer to arbitrary reselected prices as t varies.

## 1. Exact ray dichotomy

For a nonzero controlled family of vector dimension \(d\ge2\) and tag count \(a\ge1\), its value
\[
 t\longmapsto
 \bigl[J(\sum_{i=1}^a e_i^{\otimes S}\otimes v_i^{(V_t)})
                      -W(S)\log a\bigr]/\log d
\]
is convex by actual geodesic placement convexity, and is 1-Lipschitz by moving just the output slot over the dimension-d wire. These are [EGT (2.2), Proposition 3.3 and Corollary 3.4](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=15). At \(t=0\) the output slot is grouped at the already controlling O; a local map appends its prescribed vector for each tag, so the price is at most the baseline. A constant nonzero vector family attains the baseline. Taking the supremum of the displayed functions shows that \(m\) is convex and 1-Lipschitz, \(m(0)=0\), and \(0\le m(t)\le t\). Equivalently \(\delta\) is nonnegative, concave, nondecreasing, and \(\delta(0)=0\).

Consequently either \(\delta\equiv0\) or \(\delta(t)>0\) for **every** positive t. Indeed if \(\delta(t_0)=0\) for \(t_0>0\), monotonicity gives zero before \(t_0\); concavity between 0 and any \(t>t_0\) gives \(0=\delta(t_0)\ge (t_0/t)\delta(t)\). For the same reason \(\delta(t)/t\) is nonincreasing for \(t>0\). Thus \(\lim_{t\downarrow0}m(t)/t=1\) is another exact reformulation of all-height saturation.

The axial extrusion plus page-rectangle bound, [R183], gives
\[
 0\le\delta(t)\le \tfrac12\sum_i(r_i+t-\sqrt{r_i^2+t^2})
                \le \tfrac12\sum_i r_i.                 \tag{1}
\]
The limit \(\Delta=\lim_{t\to\infty}\delta(t)\) exists. Saturation at any height is equivalent to \(\Delta=0\). On the other hand \(m(t)/t\to1\) as \(t\to\infty\) even in the nonsaturating alternative. In particular sending only the axial height to infinity in one seed cannot improve a positive absolute deficiency to \(o(\min_i r_i)\) for its fixed transverse arms. This distinction matters when long copied rays are shortened to the common transverse scale.

## 2. A common extension and Busemann interpretation

There is one complete same-field, same-old-price extension \(E\) in which every rational-height target admits a free minimizer at its capacity. Use [Chessa v1 Theorem 1 and Proposition 5](https://hexagonmath.org/pdf/2612.04680v1#page=4) and the fixed-field pointed price limit rather than assuming that minimizing free locations chosen in different extensions already coincide. Here are the details.

Enumerate a countable dense set of old book marks containing S and \(V_t\) for all nonnegative rational t, and enumerate those rational t separately. At stage \(n\), take a finite old restriction including the first \(n\) entries of both enumerations. Successively apply the same-scale attainment theorem for the first \(n\) rational targets, each time regarding the earlier free labels as part of the finite old base. Each extension preserves all older prices, so all outputs remain free over S. Each rational target's capacity in this operation is its original \(m(t)\), since the defining tensors use only S and the target, and all their full prices were retained. The stage-n realizations can be taken complete, geodesic and CAT(0) by the cited geodesic enlargement. The matched new label \(P_t\), defined once the stage includes t, has \(d(O,P_t)\le t+m(t)\le2t\). Thus all the labeled sequences are pointed-bounded. Take one fixed-field pointed ultralimit of these stages, with the old physical scale fixed. Marked prices, binary distances and zero diagonal increments pass to the limit by the spectral limit rule [EGT §2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=10). Complete if necessary. The old dense embedding extends to its true whole book by metric completeness and the transport continuity for each fixed tensor; all old full prices survive. The new labels retain \(W(S\cup\{P_t\})=W(S)\) and \(d(P_t,V_t)=m(t)\).

In this one \(E\), define the actual free set \(F=\{z:W(S\cup\{z\})=W(S)\}\). Every \(z\in F\) is eligible in the defining free-distance problem at V_t: restrict E to \(S,V_t,z\) and use the price-preserving comparison in Chessa Proposition 5 (equivalently use Reveal for that one output directly). Hence \(d(V_t,z)\ge m(t)\) for all t. Rational attainment yields equality of \(m(t)\) with \(d(V_t,F)\) on the rational heights, and then for all t because distance to a fixed nonempty set and m are both 1-Lipschitz. In fact attainment at irrational t is not needed here.

Use the Busemann function of the genuine old ray inside E with the sign convention
\[
 b_+(z)=\lim_{t\to\infty}\bigl(d_E(z,V_t)-t\bigr),\qquad b_+(O)=0.
\]
The limit exists by the triangle inequality and is finite for every fixed z. The pointwise expression \(t-d_E(z,V_t)\) increases in t. Therefore two suprema commute:
\[
 \Delta=\sup_{t\ge0}\delta(t)
       =\sup_{t\ge0}\sup_{z\in F}\bigl[t-d_E(z,V_t)\bigr]
       =\sup_{z\in F}\bigl[-b_+(z)\bigr].                 \tag{2}
\]
No properness, projected freeness, radial retraction, or compactness of F is invoked. In particular (1) says every free point of this extension lies in \(b_+\ge-\tfrac12\sum_i r_i\). All-height saturation is exactly the stronger halfspace statement \(b_+\ge0\) on F. This latter statement is **open here**, as is proving that opposite-side and same-side guarded mixed routes across the whole nonflat tripod can be priced jointly. A capacity statement for one coincident endpoint is not the distinct-endpoint tripod detour theorem.
