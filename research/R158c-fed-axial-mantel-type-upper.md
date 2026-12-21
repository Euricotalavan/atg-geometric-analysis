# R158c. Mantel-type upper bound for arbitrarily many fed axial stations

Under the hypotheses and triangle/diamond lemmas of the [sharp \(n=5,6\) note](R158b-sharp-five-six-station-omission-thresholds.md), let \(g(n)\) be the maximum possible number of good axial edges on \(n\) stations, with every off-line \(P\) feed exact. Then
\[
    g(n)\le \lfloor n^2/4\rfloor\qquad(n\ge6).
\]
This upper bound uses the genuine-geometric prohibition of two diamonds sharing their missing leaf pair. Usual triangle-free Mantel alone would not suffice, since calibrated axial \(K_4\) components do exist. Metric sharpness beyond \(n=6\) is not asserted.

**Induction.** The initial \(n=6\) ceiling is nine. For an induced subgraph on fewer stations use the same \(P\), so its smaller bound is applicable. A triangle-free graph has at most \(\lfloor n^2/4\rfloor\) edges by Mantel.

If there is a \(K_4\) triangle component, each outside vertex meets it in at most one good link, else a triangle enlarges the component past four. Remove that \(K_4\) to bound the edges by \(n+2+g(n-4)\). For \(n=7,8,9\) the upper values are \(12,16,18\), using \(g(3)\le3,g(4)\le6,g(5)=7\). For \(n\ge10\), induction gives \(\lfloor n^2/4\rfloor-n+6\), which suffices.

If all triangle components have exactly three vertices, remove one. Each outside vertex has at most one link to it, giving an upper bound \(n+g(n-3)\). At \(n=7\) the remaining four can have at most four edges in this case, since five would form a diamond component. At \(n=8\) use \(g(5)=7\), and at \(n=9\) use \(g(6)=9\). The claimed bound follows in these cases and by induction for \(n\ge10\).

Finally, if there is a diamond but no \(K_4\), put \(m=n-4\), remove that diamond, and let \(M\) be the outside vertices having two links into it. A vertex with two links must meet its two missing leaves; no outsider has three. The set \(M\) is independent: an edge within it would produce a second diamond with the same missing leaves, impossible by the two common signed-height positions and the exact \(P\) feeds. Hence
\[
  |E|\le 5+m+|M|+|E_{\mathrm{out}}|.
\]
For \(m=3\), \(|E_{\mathrm{out}}|\le\binom m2-\binom{|M|}2\) gives at most 12 total. For \(m=4\), use the same independence bound and \(|E_{\mathrm{out}}|\le5\) (no \(K_4\)), giving at most 16. For \(m=5\), use independence and \(g(5)=7\), giving at most 20. For \(m\ge6\), induction and \(|M|\le m\) give at most \(\lfloor n^2/4\rfloor+1\). Reaching that extra integer would require \(|M|=m\) *and* \(|E_{\mathrm{out}}|=\lfloor m^2/4\rfloor>0\), contrary to independence. This closes the induction.

Thus at least \(\binom n2-\lfloor n^2/4\rfloor\) axial wires fail in this geometry for \(n\ge6\). At \(n=5\) the sharp missing count is three, not four. No minimum total number of bad wires is asserted for mixtures where some \(P\)-to-station feeds are themselves missing.

For the small diamond remainders, here is the literal finite table. For \(k=|M|\) use \(5+m+k+\min\{c_m,\binom m2-\binom k2\}\), where \(c_3=3,\ c_4=5,\ c_5=7\) as above:
\[
\begin{array}{c|c|l|c}
m & n & k=0,1,\ldots,m\text{ bounds in order} & \max\\
3&7&11,12,12,11&12\\
4&8&14,15,16,15,13&16\\
5&9&17,18,19,20,18,15&20
\end{array}
\]
For completeness the three-vertex-component removal bounds at \(n=7,8,9\) are \(7+4=11,\ 8+7=15,\ 9+9=18\), respectively; the \(K_4\) removal gives \(9+3=12,\ 10+6=16,\ 11+7=18\). The \(n=6\) base is the independently established sharp nine-edge lemma, not an extrapolation from \(m=3\) or higher.
The geometric common-leaf obstruction and every induction case were independently reviewed. This is not an existence theorem for the extremal graphs.
