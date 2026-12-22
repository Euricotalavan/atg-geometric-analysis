# One compatible prime-field completion from varying-field finite menus

**Theorem.** Let \(X\) be any metric space, with no cardinality, separability, or prior CAT(0) hypothesis. Suppose every finite labeled menu in \(X\) has arbitrarily accurate **simultaneous** wire approximations by one scaled spectral point, where the field and the positive physical scale are allowed to depend on the menu and tolerance. Then all of \(X\) has one compatible full price over **one fixed field**, which may be chosen as \(\mathbb Q\) or one \(\mathbb F_p\). It extends to the metric completion over that same field. This discharges the fixed-field hypothesis for *existence* of compatible approximation limits, not for retaining any preassigned prices. It cannot use separate price fits for separate pairs within a menu.

Use the primary [Euclidean geometry in the asymptotic spectrum, §2.2–2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=9) for the finite-support normalization, grouping coincident slots, transport, and completion. The rational reduction below is the same elementary device as [EGT Lemma 7.1](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=31), applied on one common directed family of all finite supports. The [finite all-field closedness theorem](R191-all-field-closedness-of-finite-strassen-metric-arrays.md) does not by itself give a common output field and a compatible choice across all supports; the following ultrafilter and physical-log construction do.

## 1. One characteristic choice on all finite tails

The empty space and singletons are immediate with nonzero local tensor prices zero. Otherwise fix a reference label \(x_*\in X\) and a second label. Direct the indices \(i=(F_i,m_i)\) by inclusion of finite sets \(F_i\) containing these labels, and increase of the positive integer precision \(m_i\). At \(i\) choose one full spectral point on the whole labeled \(F_i\), over its actual \(k_i\) and with physical scale \(c_i>0\), giving binary table \(d_i\) with all errors at most \(1/m_i\). No particular point or scale is chosen independently for a subrow. Let \(\mathcal U\) be an ultrafilter containing every directed tail. Every finite collection of desired support labels, coefficient matrices and tolerances will be tested on its own \(\mathcal U\)-large tail, not on a potentially nonexistent simultaneous intersection of infinitely many such tails.

If some characteristic class is in \(\mathcal U\), restrict to that \(\mathcal U\)-large class and let \(k=\mathbb Q\) for characteristic zero or \(k=\mathbb F_p\) for that fixed positive characteristic. Use the canonical prime-subfield inclusion \(k\hookrightarrow k_i\). Otherwise set \(k=\mathbb Q\). In that case characteristic zero and any finite set of positive prime characteristics are avoided on a \(\mathcal U\)-large set. Every fixed finite collection of rational arrays and rational linear maps can then be reduced modulo \(\operatorname{char}(k_i)\) on a \(\mathcal U\)-large set, and the resulting prime-field arrays included in \(k_i\). Finitely many denominator primes are excluded for each such collection. Each fixed nonzero rational tensor stays nonzero there after additionally excluding the finitely many primes dividing the numerator of one of its nonzero coefficients. Direct sums, sitewise products, coordinate regrouping, trivial slots and each fixed rational restriction identity are exactly preserved on the appropriate \(\mathcal U\)-large sets. This is not an invocation of a converse extension of scalar fields or of an algebraic closure assumption.

## 2. Physical limits before local character normalization

For a nonzero tensor \(T\) over \(k\) in standard local coordinates and a fixed finite placement \(x=(x_1,\ldots,x_r)\) in \(X\), evaluate its included or reduced array on the exact \(F_i\) placement on the \(\mathcal U\)-large tail where this is defined and nonzero. Group indices sharing an actual site and adjoin trivial legs for all other \(F_i\) labels. Write \(H_i(T;x)\) for \(c_i\) times the full spectral logarithm of this tensor on the full \(F_i\). There is no claim that its naked restriction to fewer slots is additive. Move all indices to \(x_*\), where any nonzero local array has price zero. EGT transport gives
\[
                0\le H_i(T;x)
                            \le \sum_{\nu=1}^r d_i(x_\nu,x_*)\log_2\dim V_\nu .
\tag{1}
\]
Thus the physical log has a bounded ultralimit on its \(\mathcal U\)-large defining set, independent of arbitrary harmless choices elsewhere. Define \(H(T;x)\) as this limit, and \(H(0;x)=-\infty\). Base changes and exact array equality preserve the price because their fixed finite inverse or identity maps survive the field inclusions/reductions. Every nonzero placement on one site, or scalar on no sites, has price zero. Grouping coincident slots, inserting trivial slots and ordinary reindexing leave **the same physical logs** by the actual finite placement rules. This holds across any pair of finite supports before normalization, so no incompatible choices of characters on intersections occur. The physical binary wire values converge exactly to \(d_X\).

For a fixed finite nonempty \(S\subset X\) put \(W(S)=H(\Delta_S(2);S)\). On a \(\mathcal U\)-large tail, \(W_i(S)\) satisfies
\[
          \operatorname{diam}_{d_i}(S)\le W_i(S)
                        \le \sum_{\{p,q\}\in T_S} d_i(p,q)
\]
for any fixed spanning tree on \(S\), by the actual common-bit restriction. Hence for \(|S|\ge2\) the limiting \(W(S)>0\), bounded away from zero on the tail; no bound on the full scales \(c_i\) for the growing \(F_i\)'s is necessary. The finite-support normalization theorem in EGT says that \(\exp_2(H_i(T;S)/W_i(S))\) on \(S\) is one actual spectral point with its own correct full-support direct-sum rule. Therefore
\[
       \varphi_S(T)=
        \begin{cases}
          0,&T=0,\\[2pt]
          2^{H(T;S)/W(S)},&T\ne0
        \end{cases}
\tag{2}
\]
is a spectral point over \(k\): for every fixed local restriction and every fixed pair of tensors involved in a sum or product, normalize at that same \(S\) at each index, use the finite-field-array preservation on its \(\mathcal U\)-large set, and pass to the limit. Zero inputs need no logarithm and have exact zero evaluations throughout. \(\Delta_S(2)\) evaluates to 2 under (2) by construction. On a singleton the already assigned zero price for nonzero local vectors is exactly the usual convention. Thus the single family of physical logs \(H\) with (2) on every finite support is an actual compatible spectral price on all of \(X\), not a collection of separate normalized character limits guessed to agree.

Finally (1) and the two-placement transport inequality pass to the fixed output field \(k\). The usual fixed-field spectral completion extends this same compatible price to the metric completion, identifying any coincident limit labels by zero transport cost, not by collapsing independent tensor slots. The proof never assumes an uncountable set of targets has one countable exhaustion; the directed finite-support ultrafilter and finite recording of each constraint handle arbitrary label cardinalities.

For actual moving pointed priced geometries rather than one fixed target, see the independently checked [pointed-limit version and curved-capacity application](R191-compatible-pointed-price-limits-across-changing-fields.md).