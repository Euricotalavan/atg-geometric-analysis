# R62: A low-price direct sum passes every flattening but fails local restriction

Keep the five labels and tensors \(T_P(n)=\operatorname{EPR}_P(n)\otimes\operatorname{GHZ}_{P^c}(n)\) of [R61](R61-slice-rank-book-additive-probe.md). Write tip indices modulo three. Consider the three-term source
\[
 S_n=\bigoplus_{i=0}^2 T_{\{A,C_{i+1}\}}(n)\otimes T_{\{B,C_i\}}(n)
\]
and target \(T_{\{A,B\}}(n^2)\). The source passes all 15 ordinary bipartition flattening-rank tests, but is **not** a partywise linear source for this target for any \(n\ge4\), over any field.

## Why ordinary flattenings miss it

Across a singleton cut each term has rank \(n^2\), the target rank. Across the \(AB\) cut the target has rank 1. Across a pair of tips each factor of each term has rank at least \(n\), since its complementary triple is split, so each product branch reaches the target rank \(n^2\). Across a mixed cut \(\{A,C_i\}\) the branch indexed by \(i\) has rank \(n^4\), the target rank, while the other branches have ranks \(n^3,n\). The \(B\)-cuts follow by symmetry. A direct sum adds flattening ranks, so none of these tests rejects the source.

For the hypothetical book prices let \(s\) be the full scale and \(c\) the three-tip price. The normalized physical cost of the direct sum, in the same units as R61, is
\[
 (1+2\sqrt2)\log_2(n^2)+s\log_2 3 ,
\]
whereas the target costs \((2+c)\log_2(n^2)\). Already at \(n=9\) the source cost is smaller throughout \(8/3\le c\le2\sqrt2,\ 2\sqrt2\le s\le3\sqrt2-1\). Indeed \(81=3^4\) and \(4(11/3-2\sqrt2)>3\sqrt2-1\), since \(47^2>2\cdot33^2\). The bound therefore holds for larger \(n\) as well. The price comparison would therefore be informative **if** the restriction existed.

## A quotient of the flattening remembers more than its rank

Fix the cut \(\{A,C_i\}\mid\{B,C_{i+1},C_{i+2}\}\) and suppose local maps give the target from the source. Each local map restricts to the block of each summand. In the dedicated branch, index the pair and triple variables so that the local input indices are
\[
 A=(x,w),\quad C_i=(y,z),\quad B=(y,z),\quad
 C_{i+1}=(x,w),\quad C_{i+2}=(y,w).
\]
Each variable ranges over \(n\) values. On the column side \(B,C_{i+1},C_{i+2}\), the factors \(B\) and \(C_{i+2}\) depend on only \(y,z,w\). Even after arbitrary local maps the column space is contained in \(K\otimes V_{C_{i+1}}\), up to reordering, for a subspace \(K\subset V_B\otimes V_{C_{i+2}}\) of dimension at most \(n^3\).

The target column space is \(U=V_B\otimes\operatorname{span}_{\ell}(e_\ell\otimes e_\ell)\) in the two remaining tips. The intersection of \(U\) with \(K\otimes V_{C_{i+1}}\) has dimension at most \(\dim K\): a vector in it is \(\sum_\ell v_\ell\otimes e_\ell\otimes e_\ell\), and contraction on \(C_{i+1}\) shows \(v_\ell\otimes e_\ell\in K\). The coordinate subspaces \(K\cap(V_B\otimes e_\ell)\) are in direct sum. So projection to the quotient by \(U\) loses at most \(n^3\) from the dedicated rank.

The other branches contribute total rank at most \(n^3+n\), before or after projection. In the quotient the target is zero, hence the dedicated branch can have projected rank at most \(n^3+n\) because the other branches cancel it. Back in the original flattening, subadditivity gives
\[
 n^4\le [n^3+(n^3+n)]+(n^3+n)=3n^3+2n,
\]
impossible for \(n\ge4\).

The same argument also rejects the six-term source consisting of both same-spine mixed factors for every unordered pair of tips, for \(n\ge7\). For the cut above the unique dedicated term is \(T_{AC_{i+1}}(n)\otimes T_{AC_{i+2}}(n)\), and the other ranks total \(2n^3+3n^2\). On the column side one tip and \(B\) again share one of their two indices, so the bound on \(K\) is still \(n^3\). This gives \(n^4\le5n^3+6n^2\), yielding the stated threshold.

These are exact one-shot obstructions to these sources, including arbitrary local maps and cancellations. They do not rule out other mixed-product direct sums, restrictions after taking powers of the whole sum, or the existence of a spectral point for the book.
