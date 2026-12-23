# Permutation quotients exclude cone orders divisible by four, seven or eleven in the actual opposite-direction mixed branch

Use the actual selected order-five connected four-cuff rank-three planar chart of original simply connected least-genus-three \(M\). Assume its genuine infinite noncyclic opposite has the actual mixed \((2,3)\) disk and the signed meridian from [the marked mixed-ribbon theorem](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §4. If its marked sector circuit directions are opposite, the cone order \(p\) is divisible by none of \(4,7,11\). This is proved directly in the marked base quotient, without new geometric disk supply or Floer assumptions.

## 1. The genuine opposite signs give the following presentation test

In the exact marking of that theorem the actual quotient has cyclic factor generator \(A\) of order five and true base presentation
\[
          G=\langle z,h\mid z^p=h^3=(hz^{-1})^2=1\rangle .
\]
The original \(m\)-word in \(C_5*G\) is \(A z^\epsilon A^{2\sigma}h^\delta\), with \(\delta=-\epsilon\) and \(\sigma,\epsilon\in\{1,-1\}\). Its normal quotient must be trivial. For a candidate image of \(A\), put
\[
                  B=A^{-1}R A^{-2\sigma},\qquad
                  S=R A^{2\sigma}R^{-1}A=RB^{-1}.
\]
It suffices to give permutations with \(A\) of exact order five, \(R^3=S^2=1\), and \(B\) of order dividing \(p\). Indeed set \(z=B^\epsilon,\ h=R^\epsilon\). If \(\epsilon=1\), then \(hz^{-1}=S\); if \(\epsilon=-1\), then \(hz^{-1}=R^{-1}B\), whose inverse \(B^{-1}R\) is conjugate to \(S\). The other two triangle relations hold by the orders. The actual meridian has image \(R\,R^{-1}\), and the surviving \(A\) gives the contradiction. This test does not drop a genuine sign or change the basing of either sector.

## 2. Six explicit permutation pairs

Compose permutations right to left. For \(d=4,7\), use \(A=(0\,1\,2\,3\,4)\) on \(\{0,\ldots,6\}\). For \(d=11\), use \(A=(0\,1\,2\,3\,4)(5\,6\,7\,8\,9)\) on \(\{0,\ldots,10\}\). Unlisted symbols are fixed. The last two columns record the direct products displayed in §1 for checking the genuine marked relations.
\[
\begin{array}{r|r|l|l|l}
d&\sigma&R&B=A^{-1}RA^{-2\sigma}&S=R A^{2\sigma}R^{-1}A\\\hline
4 &-1 &(1\,4\,2)(3\,5\,6)&(1\,5\,6\,2)(3\,4)&(2\,3)(4\,5)\\
4 &+1 &(1\,2\,3)(4\,5\,6)&(1\,5\,6\,3)(2\,4)&(2\,5)(3\,4)\\
7 &-1 &(1\,3\,4)(2\,5\,6)&(0\,5\,6\,1\,3\,4\,2)&(0\,5)(1\,2)\\
7 &+1 &(1\,5\,6)(2\,4\,3)&(0\,1\,2\,4\,3\,5\,6)&(0\,1)(2\,5)\\
11&-1 &(1\,5\,4)(2\,10\,6)(3\,7\,8)&(0\,10\,5\,7\,8\,3\,4\,9\,1\,6\,2)&(0\,10)(1\,9)(4\,7)(5\,6)\\
11&+1 &(2\,5\,6)(3\,10\,9)(4\,8\,7)&(0\,10\,8\,1\,7\,5\,6\,2\,4\,9\,3)&(0\,10)(1\,7)(4\,5)(8\,9)
\end{array}
\]
Here \(R\) has order three, \(S\) has order two, and \(B\) has exact order \(d\) in every row. If \(d\mid p\), the corresponding row for the actual \(\sigma\) applies independently of \(\epsilon\). This proves the exclusion.

The independent [agreeing-direction finite-field table](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §6, already excludes those same divisors for agreeing sector directions. Thus no actual **mixed** pattern remains for a cone order divisible by \(4,7,11\); in particular the cone-eight case cannot be mixed. The coherent arrangement is not treated by these permutation pairs, and no recognition of the original manifold is asserted.
