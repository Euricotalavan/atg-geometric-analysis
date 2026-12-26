# A genuine fibred genus-six alternating Alexander knot has no root-regular SU(2)-cyclic surgery between five and sixteen at denominator four or more

Supply an actual fibred knot of degree six in an oriented Casson-zero integral homology sphere. Assume its genuine normalized symmetric Alexander polynomial has alternating nonzero coefficients of unit magnitude, with actual leading positive support containing six and five. At an actual reduced preferred nonzero slope with \(q\ge4\), \(5\le |p|/q<16\), suppose the actual Alexander polynomial is nonzero at all \((|p|/\gcd(|p|,2))\)-th roots. Then the true filling admits an irreducible SU(2) representation. The same conclusion holds in particular for an actual genus-six irreducible knot exterior over an SU(2)-cyclic integral homology sphere if a counterexample is assumed to have an actual finite SU(2)-cyclic recipient: the true finite rank-minimality and fibre argument gives the coefficient and covering hypotheses. No topology is inferred from any polynomial alone.

## 1. Exact finite arithmetic certificate

Mirror the true pair to arrange \(p>0\), and write \(b=\gcd(p,2)\), \(N=p/b\), \(D=\Delta''(1)/2\). The supports all begin with \(6,5\) and take an arbitrary subset of \(4,3,2,1\), so there are precisely sixteen actual coefficient registers. Each polynomial is determined by symmetry, alternating signs and augmentation one. For example with positive exponents \(d_1>\cdots>d_s\), write \(R_j(y)=t^j+t^{-j}\), \(y=t+t^{-1}\); then \(R_0=2,\ R_1=y,\ R_{j+1}=yR_j-R_{j-1}\), and the true polynomial as a polynomial in \(y\) is
\[
            P(y)=1-2\sum_i(-1)^{i-1}+\sum_i(-1)^{i-1}R_{d_i}(y),
      \qquad D=\sum_i(-1)^{i-1}d_i^2 .
\]
Here is the complete integer certificate. Support digits mean the listed descending exponents; in the factorized rows the entry is the true monic polynomial \(t^6\Delta(t)\). The numbers \(V\) are the nine signed Sturm variation counts, \(M\) the number of upper unit roots, \(I\) an integral upper bound on thirty times their total interval weight, and \(J=30D-4I-3M\):
\[
\begin{array}{c|r|c|r|r|r}
\text{support}&D& V & M & I & J\\\hline
65&11&543211111&4&50&118\\
654&27&\multicolumn{4}{c}{\text{coarse}}\\
653&20&543222221&4&60&348\\
6543&18&543333221&4&70&248\\
652&15&\multicolumn{4}{c}{\Phi_{10}\Phi_{20}}\\
6542&23&543332221&4&69&402\\
6532&16&654422110&6&110&22\\
65432&22&544432221&4&79&332\\
651&12&543211111&4&50&148\\
6541&26&\multicolumn{4}{c}{\text{coarse}}\\
6531&19&543222221&4&60&318\\
65431&19&655322110&6&110&112\\
6521&14&\multicolumn{4}{c}{\Phi_6\Phi_{12}\Phi_{18}}\\
65421&24&\multicolumn{4}{c}{\text{coarse}}\\
65321&17&554322110&5&100&95\\
654321&21&654321110&6&104&196
\end{array}
\tag{1}
\]

For complete exact reproduction use the [integer and rational Sturm replay](poincare-r03-actual-genus-six-coherent-signature-sturm-replay.js), exported \(\texttt{run()}\), no inputs. It generates all sixteen supports and polynomial coefficients using integer arithmetic, verifies both displayed cyclotomic factorizations by exact multiplication in \(\mathbb Z[t]\), and computes the signed Sturm remainder sequence in rational BigInts for the other eleven non-coarse rows. The nine exact cuts in increasing order are
\[
                   -2,\ -7/4,\ -1,\ 0,\ 1,\ 3/2,\ 17/10,\ 19/10,\ 2 .
\]
At each of these cuts evaluate the Sturm sequence exactly, deleting zero entries when computing sign variation. Every tested row's final remainder is a nonzero constant so its real roots are all simple. The endpoints \(\pm2\) are nonroots; at a possible interior root the variation obtained by deleting zero entries is the right-hand limit (for a simple initial-polynomial root, the sign immediately to its right equals the derivative sign). Thus differences count roots in right-closed subintervals of \((-2,2]\). Equivalently the program uses the standard Sturm identity for this one-sided convention. A real \(y\) root in \((-2,2)\) gives exactly one actual upper-half angular root; nonreal or exterior real roots do not. The replay outputs three coarse, two cyclotomic, eleven Sturm rows and minimum strict integer \(J=22\).

For an upper angle \(x=\arg(t)/(2\pi)\), the interval weight \(1-2x\) increases with \(y=2\cos(2\pi x)\). On the eight subintervals ending at the above noninitial cuts, respective upper bounds for thirty times that weight are \(5,10,15,20,24,25,27,30\). The first follows from \(-7/4<-\sqrt3\); the next three come from \(y=-1,0,1\), exactly; the fifth uses \(3/2<2\cos(\pi/5)\); the sixth uses \(17/10<\sqrt3\); and the seventh uses \(19/10<2\cos(\pi/10)\). The last is the trivial weight bound one. The exact trigonometric comparisons in the fifth and seventh are \(2\cos(\pi/5)=(1+\sqrt5)/2>3/2\) and \(2\cos(\pi/10)=\sqrt{(5+\sqrt5)/2}>19/10\) (since \(\sqrt5>111/50\)). Multiplying the exact bin counts by these eight integers proves the stated \(I\), without evaluating a floating root or angle.

## 2. Apply the genuine signed root-regular surgery equation

If the actual filling had only cyclic images, the [actual odd/even signed equation](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger) prior to its degree estimates would give
\[
                         qD=-\frac b8\sum_{\zeta^N=1}\sigma_K(\zeta).
\]
With \(M\) simple upper roots of total interval weight \(L=\sum(1-2x)\), the exact root-regular counts \(N-1-2\lfloor Nx\rfloor\le N(1-2x)+1\) at those roots give
\[
                          D\le\frac L4\frac pq+\frac{Mb}{4q}.
\tag{2}
\]
For the coarse rows one may use the total upper multiplicity at most six and the universal pointwise signature bound from that same signed proof, yielding \(D\le6p/(4q)<24\), contrary to their actual \(D\ge24\); this does not need simple roots. In all rows \(b/q\le2/5\): if \(p\) is odd, \(b=1\) and \(q\ge4\), and if \(p\) is even then coprimality gives odd \(q\ge5\). For each Sturm row, (2), \(p/q<16\) and (1) give the strict contradiction \(D\le4I/30+M/10<D\) where the last inequality is precisely \(J>0\).

In the actual \(\Phi_{10}\Phi_{20}\) row, the \(\Phi_{10}\) upper angles \(1/10,3/10\) contribute total weight \(6/5\); the \(\Phi_{20}\) upper angles \(1,3,7,9\) divided by 20 contribute two. All six upper roots are simple, so (2) yields \(D<4(16/5)+3/5=67/5<15\). In the actual \(\Phi_6\Phi_{12}\Phi_{18}\) row, the four upper angles of \(\Phi_6\Phi_{18}\) are \(1,3,5,7\) divided by 18, giving weight \(20/9\); the two of \(\Phi_{12}\) contribute one. Again all are simple, and (2) yields \(D<4(29/9)+3/5=607/45<14\). These inequalities exhaust the complete sixteen supports and prove the signed obstruction.

For the genuine finite SU(2)-cyclic specialization, apply the [genus-independent finite recipient rank-minimality argument](poincare-r03-an-actual-knot-of-genus-at-most-five-with-a-finite-su-two-cyclic-filling-has-atoroidal-exterior.md) and the actual arbitrary-IHS rational rank-minimality theorem linked there. They give the true fibre and coherent degree-six leading support. The actual ordinary cyclic numerator-cover, finite-group and hence rational-homology, gives the full root guard via the genuine lifted bundle and cap just as in the [actual genus-four denominator proof](poincare-r03-a-genuine-hyperbolic-genus-four-knot-with-finite-su-two-cyclic-surgery-has-denominator-at-most-three.md). Thus the primary argument applies to those actual exteriors without a supplied finite spherical classification. ∎