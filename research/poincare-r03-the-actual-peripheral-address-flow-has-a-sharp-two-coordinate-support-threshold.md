# The actual peripheral address flow has a sharp two-coordinate support threshold

Retain the genuine two-cone planar peripheral register of the [actual signed-address flow theorem](poincare-r03-the-actual-mechanical-seifert-peripheral-register-has-a-signed-address-flow-obstruction.md). Thus in its true quotient by the actual central fibre, the supplied \(x,f\)-word has \(t\) unit \(x\)-contacts and true signed sum \(E\), and peripheral membership forces its actual signed array \(X_{ij}=u_i+v_j\) on \(\mathbb Z/b\times\mathbb Z/k\) to be integrally separable, with \(\sum X=E\), \(\sum|X|\le t\). The two real cone orders \(b,k\ge2\) are coprime.

If both coordinate sequences \(u,v\) are nonconstant, then
\[
                     \boxed{|\operatorname{supp} X|\ge b+k-2.}
\]
The support estimate for integral separable arrays is sharp: taking \(u\) zero except for one entry \(+1\), and \(v\) zero except for one entry \(-1\), gives exactly \(b+k-2\) nonzero entries. This sharpness example is only an array example, not occurrence as a true peripheral word.

Consequently for a genuinely supplied peripheral word with
\[
                              t<b+k-2,
\]
its actual \(X\)-array is independent of at least one of the two coordinates. In particular
\[
                              b\mid E\quad\hbox{or}\quad k\mid E.
\]
If \(X\ne0\) and is independent of the \(b\)-row coordinate \(i\), then \(t\ge b\) and \(b\mid E\). If it is independent of the \(k\)-column coordinate \(j\), then \(t\ge k\) and \(k\mid E\). A nonzero such array cannot be independent of both (since it would have \(bk\) nonzero entries, exceeding the stipulated bound on \(t\)). As a further consequence, given finitely many actual peripheral words of this same marked pair, with a total \(t<b+k-2\) unit contacts among them, the sum of their true signed counts is divisible by \(b\) or by \(k\). This last assertion just combines the actual words' arrays and does not infer their physical placement; the words' separate genuine accesses remain fixed when computing them.

## Proof of the support inequality and consequences

For the finite set of values occurring among the \(u_i\) or the \(-v_j\), let \(a_\ell\) be the number of occurrences of a value among the \(b\) entries of \(u\), and \(d_\ell\) the number of occurrences of the same value among the \(k\) entries of \(-v\), allowing zeros. Then
\[
     \sum_\ell a_\ell=b,\qquad \sum_\ell d_\ell=k,\qquad
        |\{(i,j):u_i+v_j=0\}|=\sum_\ell a_\ell d_\ell .
\]
Since neither sequence is constant, their largest multiplicities \(a_1,d_1\) satisfy \(1\le a_1\le b-1,\ 1\le d_1\le k-1\). Sort both finite lists in decreasing order for an upper bound on their dot product: the elementary rearrangement inequality follows by exchanging an inverted pair, whose dot-product increment is the product of two nonnegative differences. In these sorted lists the first two largest values are \(a_1,a_2\) and \(d_1,d_2\), with all further \(d_\ell\le d_2\). Therefore
\[
 \sum_\ell a_\ell d_\ell\le a_1d_1+(b-a_1)d_2
                       \le a_1d_1+(b-a_1)(k-d_1).
\]
For \(a_1\in[1,b-1], d_1\in[1,k-1]\), the last bilinear expression has its maximum among the four endpoint pairs: fix one coordinate, maximize its affine function at an endpoint, then maximize that chosen affine function of the other coordinate at an endpoint. The maximum is \((b-1)(k-1)+1\), since the other corner value \(b+k-2\) differs from it by \((b-2)(k-2)\ge0\). Thus at least
\[
                        bk-\big((b-1)(k-1)+1\big)=b+k-2
\]
entries are nonzero. This proves the claimed sharp support bound, including when either order equals two.

Every nonzero integer entry has absolute value at least one. Thus for a genuinely peripheral word under the strict contact threshold \(t<b+k-2\), the separable array cannot have both representing sequences nonconstant. If \(u\) is constant, every row is equal and \(E=b\sum_j X_{i_0j}\) for any row \(i_0\); a nonzero entry in some column appears in all \(b\) rows, so \(t\ge b\). If \(v\) is constant the symmetric assertions hold with \(k\). The zero array gives \(E=0\), and the nonzero constant array, as above, is impossible under the bound.

For finitely many supplied peripheral words, the total contact threshold ensures the same bound for each. If there were nonzero arrays of both possible coordinate types, one such word would have at least \(b\) contacts and another at least \(k\), forcing the total to be at least \(b+k\), impossible. Thus all nonzero arrays are of a single coordinate type, if any exist. Their signed sums are all divisible by that common order, and the zero arrays contribute zero. Summing proves the last assertion. This is a precise statement about signed sums and actual finite words in the preserved marked quotient; it does not require or imply any unproved geometric realization of them.