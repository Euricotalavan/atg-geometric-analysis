# An exact two-edge splice screen forces genus at least thirty-seven for actual JSJ depth two

Supply a genuine positive-genus knot in an actual oriented \(SU(2)\)-cyclic integral homology sphere. Require an irreducible actual exterior and infinitely many actual \(SU(2)\)-cyclic slopes. If its genuine rooted JSJ tree has a path of length \(d\ge2\), then
\[
                     g(K)\ \ge\ 38\cdot2^{d-2}-1 .
\]
In particular two actual successive JSJ interfaces require genus at least \(37\). This is a necessary obstruction only; no geometry at equality or occurrence of a numerical row is claimed.

## 1. Genuine nested cuts and exact exhaustion bounds

Take two actual successive child tori on a root-to-leaf path. Use the [actual marked JSJ tree theorem](poincare-r03-the-actual-jsj-tree-of-an-infinitely-cyclic-knot-has-weighted-genus-and-limit-bounds.md): the away side \(X\) after the first cut is a genuine knot exterior in its actual reciprocal meridional cap, with positive genus \(b\) and infinitely many genuinely cyclic slopes, and the second torus is essential in this actual \(X\). Cutting the second torus in \(X\) therefore gives the true second marked two-cap splice there. Put \(k\ge2\) for the winding of the first splice and \(a\ge1\) for the genus of its genuine nearer cap comparison \(P\). This comparison retains the same signed actual limit as the original. Other unused subtrees are retained in these still-real comparisons; no leaf or one-torus assumption is made.

By the [one-edge genus-ten bound](poincare-r03-an-exact-coherent-polynomial-splice-screen-forces-genus-at-least-ten-for-an-actual-infinitely-cyclic-toroidal-exterior.md), \(b\ge10\). The true first splice identity and its actual marked limiting-slope relation are
\[
              g=a+kb,\qquad F(t)=F_P(t)F_X(t^k),\qquad
              |r|=|r_P|=k^2|r_X|.
\]
Here every \(F_\bullet=t^{g_\bullet}\Delta_\bullet\) is in ordinary polynomial normalization. The same identities apply to the true second splice supplying \(X\). Consequently \(g\ge21\). To exclude \(g\le36\) it suffices to enumerate
\[
            10\le b\le17,\qquad 1\le a=g-kb\le16,\qquad k\ge2.
\]
For the second splice \(b=a'+k'b'\), its positive genuine comparison genera satisfy \(a'\le b-2\le15\) and \(b'\le\lfloor(b-1)/2\rfloor\le8\). These are bounds on the retained genuine comparison exteriors, not on an abstract proposed block. For depth \(d>2\) the ancestor at depth \(d-2\) in the actual original tree has such a genuine two-edge descendant path and inherits all hypotheses. Iterating the true \(g_{\rm parent}\ge1+2g_{\rm child}\) inequality up from its genus at least \(37\) gives the displayed bound.

## 2. Exact arithmetic replay

The [standalone replay](poincare-r03-actual-two-edge-jsj-depth-genus-thirty-seven-replay.js) uses the admissible polynomial and limit overcount from the one-edge theorem. For each true genus \(h\), the normalized polynomial is symmetric, has value one at 1 and nonzero coefficients \(+1,-1,+1,\ldots\) from the top down. Its first two exponents are \(2h,2h-1\); these conditions give one support bit for each remaining positive Laurent exponent, with coefficients and central coefficient then forced. The exact mean formula bounds the true possible absolute limits by
\[
      \frac{4D}{\left|\sum_i c_i(1-2j_i/m_i)\right|},
       \qquad D=\Delta''(1)/2 .
\]
Only the primitive upper cyclotomic roots \(e^{2\pi i j_i/m_i}\) enter. For multiplicity \(s\), the true signed half-jump is among \(-s,-s+2,\ldots,s\): analytic eigenvalue orders sum to that multiplicity, and exactly odd orders contribute a signed unit. Thus sign choices for each repeated factor copy only overcount. The replay enumerates all divisors \(\Phi_m\) in exact integer polynomial arithmetic: \(\varphi(m)^2\ge m/2\), since every prime-power term in \(\varphi(m)^2/m\) is at least one except the term \(1/2\) from \(2^1\). Orders beyond \(2(2g)^2\) therefore cannot contribute. Any residual noncyclotomic factor is allowed and is not used in this mean. Nonzero denominators and the real strict lower limit bound \(r>\max(2,2h-1)\) are checked by exact integers.

First the replay generates all true local-comparison candidate pairs (polynomial, absolute limit) through genus 16. For each prospective actual child genus \(b=10,\ldots,17\), it filters all actual second-split candidates by the winding-squared limit relation, the coherent product, and whether the computed product register allows that exact limit. The counts of those three stages are
\[
\begin{array}{c|rrrrrrrr}
 b&10&11&12&13&14&15&16&17\\\hline
 \text{scaled limits}&4&10&19&27&27&72&98&133\\
 \text{coherent product}&1&1&2&6&6&21&14&17\\
 \text{same product limit}&1&1&2&6&6&21&14&17
\end{array}
\]
The genus-ten control has exactly its previously audited support \((10,9,5,4,2,1)\) and limit \(120\). The code then performs the original first split, using the retained feasible child polynomial and limit from a **single** actual-comparison candidate, not independently combining different child records. For outer genus \(21,\ldots,36\) the scaled-limit counts respectively are
\[
          (0,0,0,0,0,0,0,0,1,0,7,7,11,13,73,74).
\]
Every one of these cases fails the actual outer coherent-product test. Counts may include duplicates from different internal candidate charts; retaining such duplicates is safe. All arithmetic on polynomials, slopes, and signature weights is exact. This excludes precisely the stated range in genuinely nested marked charts.
