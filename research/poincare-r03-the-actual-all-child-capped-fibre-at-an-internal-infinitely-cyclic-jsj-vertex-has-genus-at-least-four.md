# The actual all-child-capped fibre at an internal infinitely cyclic JSJ vertex has genus at least four

Take a genuine positive-genus knot in an actual oriented \(SU(2)\)-cyclic integral homology sphere, with irreducible actual exterior and infinitely many actual \(SU(2)\)-cyclic slopes. For each internal vertex \(v\) of its genuine rooted JSJ tree, the actual fibre of the genuine all-child-capped vertex comparison has genus \(\gamma_v\ge4\). In particular the exact weighted genus sum satisfies
\[
   g \ \ge\ \sum_{\text{leaves }v}W_v+4\sum_{\text{internal }v}W_v.
\]
Here \(W_v\) is the genuine product of primitive child windings along the root path. No actual graph or genus equality is asserted to occur.

## 1. An exact lower limit screen in genera four and five

The [actual small-genus theorem](poincare-r03-an-actual-positive-genus-at-most-three-knot-over-an-su2-cyclic-homology-sphere-has-only-integral-cyclic-accumulation-limits.md) gives the already known complete necessary limit lists through genus three. In genus four and five, the actual coherent Alexander conditions give, respectively, exactly four and eight algebraic candidate supports for the positive Laurent exponents: the first two exponents \(g,g-1\) occur, and \(\{1,\ldots,g-2\}\) is arbitrary. Nonzero coefficients alternate from \(+1\) and the central coefficient is forced by value one. These are an overcount, not possible-knot claims.

Here is the sign-independent lower bound on the true absolute limit for each candidate. For its upper cyclotomic angles \(u_i=j_i/m_i\), with primitive \(j_i\), repeat according to multiplicity and put \(H=\sum_i(1-2u_i)\). The actual signed half-jump at a root is at most its multiplicity in magnitude. The [actual mean formula](poincare-r03-the-actual-cyclotomic-signature-jumps-alone-determine-the-limit-of-a-su2-cyclic-rational-progression.md) therefore gives \(|r|\ge4D/H\), where \(D=\Delta''(1)/2\). If no cyclotomic factor occurs, there is no candidate:
\[
\begin{array}{c|l|l|c}
g&\text{positive support}&\text{cyclotomic orders with multiplicity}&4D/H\\\hline
4&4,3&10,12&140/11\\
4&4,3,1&15&15\\
4&4,3,2&-&-\\
4&4,3,2,1&6,18&18\\\hline
5&5,4&-&-\\
5&5,4,1&12,14&280/19\\
5&5,4,2&6,20&39/2\\
5&5,4,2,1&-&-\\
5&5,4,3&-&-\\
5&5,4,3,1&6,24&51/2\\
5&5,4,3,2&-&-\\
5&5,4,3,2,1&22&22
\end{array}
\]
The [standalone tiny exact replay](poincare-r03-actual-small-internal-jsj-vertex-genus-replay.js) checks the supports, performs monic division by all \(\Phi_m\) with \(m\le2(2g)^2\) and eligible degree, and then compares the integral total weights after clearing denominators. The order bound follows from \(\varphi(m)^2\ge m/2\), as in the [genuine one-edge arithmetic screen](poincare-r03-an-exact-coherent-polynomial-splice-screen-forces-genus-at-least-ten-for-an-actual-infinitely-cyclic-toroidal-exterior.md). Each nonempty row has \(4D/H>21/2\). Actual genus at least six already gives \(|r|>2g-1\ge11\). Thus **every actual absolute limit at most \(21/2\)** must lie in the true genus-one through genus-three list; the only possible ones there are \(6,10\).

## 2. Eliminate small genuine internal vertex caps

At any actual internal vertex retain just one genuine child of winding \(k\ge2\) and genuinely cap all other children as in the [partial-cap theorem](poincare-r03-the-actual-child-windings-at-each-infinitely-cyclic-jsj-vertex-are-pairwise-distinct.md). Both the actual all-capped vertex and this real one-child exterior retain the true same infinitely many old slopes and the same signed unique parent limit \(r\). The chosen actual child itself has limit \(r_X\) and satisfies \(|r|=k^2|r_X|\) by the genuine original winding-squared transfer; the genuine partial caps do not change its own earlier marked comparison, and the true all-capped vertex still has its original marked parent limit. In particular \(|r|\ge6k^2\).

If \(\gamma_v=1\), its only possible \(|r|=6\) is too small. If \(\gamma_v=2\), its possible limits are \(10,30\); only \(30\) is at least \(6k^2\), requiring \(k=2\) and \(|r_X|=15/2\), excluded by §1. If \(\gamma_v=3\), the two true all-capped polynomial registers have limits \(\{12,15,60\}\) for \(\Phi_6\Phi_{12}\) and \(\{14,21,42\}\) for \(\Phi_{14}\). The only parent magnitudes at least 24 are \(42,60\). At \(42\) only \(k=2\) is possible, giving \(|r_X|=21/2\), again excluded by §1. At \(60\) the choice \(k=3\) gives the impossible \(|r_X|=20/3\) by §1. The choice \(k=2\) fails directly in the actual one-child polynomial: reversed top coefficients of \(A=\Phi_6\Phi_{12}\) are \(1,-1,0,\ldots\); multiplication by the genuine child polynomial beginning \(1-x^2+\cdots\) produces \(1,-1,-1,\ldots\), violating coherence in the actual one-child \(E_{\{i\}}\). These exclusions use absolute values and therefore cover either actual sign. They prove \(\gamma_v\ge4\) at every genuine internal vertex.

The claimed weighted bound follows from the actual weighted genus identity and positive leaf genera. Combining with the [actual two-edge bound](poincare-r03-an-exact-two-edge-splice-screen-forces-genus-at-least-thirty-seven-for-actual-jsj-depth-two.md), at a genuine root-path length \(d\ge2\) this also yields
\[
                           g\ \ge\ 41\cdot2^{d-2}-4.
\]
Indeed start at depth \(d-2\), whose true inherited exterior has genus at least 37, and apply \(g_{\rm parent}\ge4+2g_{\rm child}\) at each of its actual ancestors. This last implication depends on the separate exact two-edge replay; the internal genus-four obstruction does not.
