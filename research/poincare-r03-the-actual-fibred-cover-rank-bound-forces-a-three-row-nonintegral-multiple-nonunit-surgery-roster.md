# The actual fibred cover rank bound forces a three-row nonintegral multiple-nonunit surgery roster

Supply an actual knot in a genuine oriented integral homology sphere of framed instanton rank one and an actual reduced nonzero preferred surgery of slope \(u/v\), \(v>0\), \(N=|u|>1\), with actual framed instanton rank \(N\). Consider its genuine oriented prime decomposition, and write \(k\) for the number of actual prime factors with homology order greater than one; genuine additional order-one prime factors are allowed.

If \(k\ge2\), the actual boundary-prime exterior is fibred with genus \(g\). Then \(k\le3\). If \(k=3\), the genuine surgery is integral, its nonunit orders are \(2,3,5\), its actual boundary-prime fibre genus is \(15\), and all three actual nonunit prime groups are cyclic. When \(v\ge2\), there can be only two actual nonunit prime factors, and the entire necessary arithmetic roster is:
\[
\begin{array}{c|c|c|c|c}
\text{actual orders}&v& |u/v|&g&
            \text{actual centered Alexander polynomial}\\\hline
5,2&3&10/3&2&T_{5,2,\mathrm{sym}}\\
3,2&5&6/5&1&T_{3,2,\mathrm{sym}}\\
5,3&2&15/2&4&T_{5,3,\mathrm{sym}} .
\end{array}
\]
Here \(T_{p,q,\mathrm{sym}}\) is the symmetric augmentation-one normalization of \((1-t)(1-t^{pq})/((1-t^p)(1-t^q))\). In every displayed row both actual nonunit prime groups are cyclic of their respective orders, and every extra order-one prime newly arising in the actual boundary-prime cap has trivial group. The genuine \(6/5\) row can only be the actual signed-unit Poincare trefoil dual with retained old closed factors, so it cannot occur over an actual \(SU(2)\)-cyclic original. Nothing is asserted about existence or general identification of the other two actual nonintegral rows.

These restrictions use the true cyclic filling-cover graph and rank-minimal fibre bound, not a general cabling conjecture or a closed-manifold group recognition theorem.

## 1. Exact actual rank inequalities and arithmetic

The genuine prime decomposition has pairwise coprime nonunit orders \(d_1,\ldots,d_k\) with product \(N\); this follows from the actual cyclic first homology of the filling. Extract the actual boundary prime \(E_0\) from the old knot exterior, retaining the actual closed factor \(C\) in every actual filling. The genuine old meridian cap \(Y_0\) of \(E_0\) and \(C\) are integral homology spheres since their true sum is the original. By genuine connected-sum rank multiplicativity both are rank one, and the true \(u/v\) cap of \(E_0\) is rank-minimal. Every actual nonunit prime of the total filled comparison is in this cap by genuine prime decomposition uniqueness, since the closed integral homology sphere \(C\) has only primes of homology order one. Any additional order-one factors of the boundary-prime cap remain in its actual sum decomposition. This is the extraction justified in [the actual fibred-cover graph theorem, §2](poincare-r03-an-actual-fibred-knot-filling-has-a-cyclic-cover-graph-rank-bound-and-rank-one-triples-saturate-it.md).

Since there are at least two nonunit prime factors, the boundary-prime exterior cannot have compressible boundary: in an irreducible one-torus-boundary prime that would give an actual solid torus, whose genuine filled comparison of order \(N>1\) is a single prime lens. Thus it is irreducible and boundary-injected; its true old knot core in \(Y_0\) has positive genus. The [actual arbitrary rank-one rational L-space theorem](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) gives that actual fibre, the equality of its genus \(g\) with Alexander Laurent degree, and \(2g-1\le N/v\). The [actual covering graph inequality (1)](poincare-r03-an-actual-fibred-knot-filling-has-a-cyclic-cover-graph-rank-bound-and-rank-one-triples-saturate-it.md) on this genuine fibred boundary prime therefore gives
\[
        b=1+N(k-1)-\sum_{i=1}^k N/d_i
                   \ \le\ 2g\ \le\ N/v+1 .
\tag{1}
\]
Any extra order-one factors in the cap add \(N\) edges and \(N\) vertices per factor to the true cyclic cover graph, leaving \(b\) unchanged. Their genuine group ranks and the genuine abelian-cover group ranks of all nonunit factors are additional nonnegative terms in the stronger graph inequality.

For \(k\ge4\), pairwise coprimeness and \(d_i\ge2\) give \(\sum_i1/d_i<k/2\le k-2\) (at most one actual order is two). Then \(b>N+1\), impossible. If \(k=3\), (1) requires \(\sum 1/d_i\ge2-1/v\). For \(v\ge2\) the right side is at least \(3/2\), impossible by the same strict inequality. For \(v=1\), the sum must be at least one. Sort the orders increasingly. If the smallest is at least three the three distinct denominators are at least \(3,4,5\), whose reciprocal sum is less than one. If the smallest is two but the second is at least five, the next two odd orders are at least five and seven, again sum less than one. Thus the first two are \(2,3\), and the third is at most six by its reciprocal being at least \(1/6\); coprimeness gives five. These orders yield \(N=30\) and \(b=30\); the even integer \(2g\le31\) then equals \(30\).

Now take \(k=2\), \(p>q>1\) the two actual orders (different by coprimeness), \(N=pq\), and \(v\ge2\). Inequality (1) is
\[
                    (1-1/v)pq\le p+q .
\]
Since \(v\ge2\), \((p-2)(q-2)\le4\). If \(q\ge4\), this product is already at least six, impossible. If \(q=3\), coprimeness and the bound give only \(p=4,5\). For \(p=4\), coprimeness of \(v\) with \(N=12\) requires \(v\ge5\), whereas \(N-p-q=5\le N/v\) fails. For \(p=5\), \(N-p-q=7\le15/v\) gives exactly \(v=2\), which is coprime. If \(q=2\), \(p\) and \(v\) are odd, \(p\ge3\), \(v\ge3\), and \((v-2)p\le2v\). For \(p\ge7\) this is impossible at every \(v\ge3\), since equivalently \(v\le2p/(p-2)<3\). At \(p=5\) it requires \(v\le10/3\), so \(v=3\), coprime to \(10\). At \(p=3\) it requires \(v\le6\), and coprimeness with six and \(v\ge2\) give exactly \(v=5\).

These are all possibilities. The values of \(b=(p-1)(q-1)\) are respectively \(4,2,8\); the corresponding upper bounds \(N/v+1\) in (1) are \(13/3,11/5,17/2\). Since \(2g\) is even, necessarily \(2g=b\) in each row. Thus the full actual graph inequality leaves **zero** allowance for any genuine abelian-cover vertex group's rank, including those of all additional order-one factors in the cap. Each of these actual groups is trivial, hence the original true nonunit factors' groups are their cyclic abelianizations. The same conclusion holds in the integral triple row. The actual retained old summand \(C\) is not inferred simply connected.

## 2. Saturated cases also give exact mixed-root multiplicities

There is an actual general multiplicity statement independent of the alternating-coefficient or rank hypothesis. In any genuine preferred rational surgery of nonzero numerator \(N\) on a knot in an integral homology sphere, with actual connected sum of \(k\) nonunit orders \(d_i\) (additional unit orders may be included and cancel in the formula), the actual normalized Alexander polynomial is divisible, up to its centering monomial, by
\[
             U(t)=\frac{(1-t)(1-t^N)^{k-1}}{\prod_{i=1}^k(1-t^{N/d_i})}.
\tag{2}
\]
This is a monic integral polynomial of degree \(b\) from (1), reciprocal with \(U(1)=1\).

Indeed fix any nontrivial \(N\)-th root \(\zeta\) and the true filled character sending the actual old meridian to \(\zeta\). Let \(l\) be the number of nonunit summands on which its actual restriction is nontrivial. In the genuine summing-sphere Mayer--Vietoris sequence the \(k-1\) actual sphere copies have one-dimensional \(H_0\), while the direct sum of the \(k\) actual punctured factor \(H_0\)'s has dimension \(k-l\). The precise map between them is onto because the actual global \(H_0\) is zero for this nontrivial character. Any additional order-one summand adds one to both of these dimensions, changing no difference. Exactness thus gives
\[
                    \dim_{\mathbb C} H_1(\text{recipient};\mathbb C_\zeta)
                                          \ge l-1 .
\]
The genuine filling torus and attaching torus have acyclic character complexes: its actual core represents a unit multiple of the old meridian even in rational surgery, by the genuine peripheral determinant calculation of [the graph proof, §1](poincare-r03-an-actual-fibred-knot-filling-has-a-cyclic-cover-graph-rank-bound-and-rank-one-triples-saturate-it.md). So the actual exterior first character homology has the same dimension. Specializing its genuine cyclic Alexander module over the PID \(\mathbb C[t,t^{-1}]\) computes this dimension: the possible universal-coefficient Tor from its \(H_0\cong\mathbb C[t,t^{-1}]/(t-1)\) vanishes at \(\zeta\ne1\). In its invariant-factor decomposition each cyclic summand with nonzero specialization contributes at least one factor \(t-\zeta\) to the module order. The order is the actual Alexander polynomial; replacing \(\zeta\) by its inverse if using dual local-system conventions changes no bound by reciprocity. Thus the root multiplicity of the actual \(D\) is at least \(l-1\).

In (2), at this same \(\zeta\), the factor \(1-t^{N/d_i}\) vanishes exactly when the true character is trivial on the \(i\)-th factor, whose image in the actual cyclic filled homology is the subgroup of order \(d_i\). Hence its multiplicity in (2) is \((k-1)-(k-l)=l-1\). At \(1\), numerator and denominator cancel all their simple-root orders; the limiting augmentation is \(N^{k-1}/\prod_i(N/d_i)=1\). There are no poles elsewhere, and monic integral polynomial division (up to the common sign of the displayed numerator and denominator) gives an actual integer polynomial. Replacing \(t\) by \(t^{-1}\) in the displayed factors, with equal total number of minus signs in numerator and denominator, gives reciprocity about its degree \(b\), and the highest coefficient is \(+1\). This proves the polynomial divisibility by the actual root multiplicities, not just vanishing at the mixed roots. For two factors (2) is the ordinary torus polynomial \(T_{p,q}\); when \(b\) is even its symmetric centering is \(t^{-b/2}U(t)\).

Apply (2) to the actual boundary-prime cap in each saturated case of §1. Its genuine centered Alexander polynomial has Laurent degree \(g=b/2\), hence support span \(2g=b\). Its augmentation is one and the divisor has the same degree, so the actual polynomial is exactly \(t^{-b/2}U(t)\) in every case. This proves the three displayed torus-polynomial rows. In the integral triple case the same argument independently gives
\[
                   D(t)=t^{-15}\,
                        \frac{(1-t)(1-t^{30})^2}
                             {(1-t^{15})(1-t^{10})(1-t^6)} .
\]
Neither this equality nor the cyclic group saturation in §1 requires an independent bound for binary cumulative coefficients.

## 3. The actual degree-one nonintegral row

In the real \(N=6,v=5\) row the actual boundary-prime exterior is the genuine genus-one fibre of §1. Its actual normalized polynomial is the trefoil's degree-one polynomial by §2. The true trace-one monodromy calculation and actual rank-one old meridian classification in [the two-rank-one-filling theorem, §2](poincare-r03-two-distinct-rank-one-integral-homology-sphere-fillings-of-an-actual-irreducible-torus-boundary-manifold-force-a-solid-torus-or-the-trefoil-exterior.md#2-obtain-unmarked-topology-first-then-recover-the-two-genuine-slopes) identify the real exterior as the genuine known-sphere trefoil of chirality \(\eta\), with original actual old meridian \(\mu_T+j_0\lambda_T\), \(j_0=0\) or \(\eta\). These classification calculations apply to the actual trace-one fibre and its actual old rank-one cap, not to a supposition of two distinct old caps.

The true new surgery vector is \(u\mu_T+(uj_0+5)\lambda_T\), and the regular fibre is \(6\eta\mu_T+\lambda_T\). If its actual transverse distance is nonzero, the genuine cap is Seifert fibred by the true torus-knot filling formula of [Moser, Proposition 3.1](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6). It is irreducible by [Hatcher, Proposition 1.13](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=24), since the reducible orientable Seifert exceptions have first homology different from the given cyclic order six. This contradicts the actual presence of two nonunit prime summands in that boundary-prime cap. Therefore the actual surgery is the true regular fibre slope, so
\[
                            u-6\eta(uj_0+5)=0.
\]
Since \(|u|=6\), this is impossible for \(j_0=0\). For \(j_0=\eta\) it gives \(u=-6\eta\). The genuine old cap is the signed-unit trefoil Poincare sphere and its real fibre-slope subsequent surgery is the actual \(L_2\#L_3\) torus-knot cabling comparison, with the old \(C\) retained. This realizes the marked possibility in the supplied genuine Poincare model; it does not infer an arbitrary occurrence of a chart. Any original \(Y=Y_0\#C\) with this actual old Poincare cap has a nontrivial \(SU(2)\) representation by the genuine retraction to its known binary icosahedral cap. In particular an actual \(SU(2)\)-cyclic original cannot give this row.