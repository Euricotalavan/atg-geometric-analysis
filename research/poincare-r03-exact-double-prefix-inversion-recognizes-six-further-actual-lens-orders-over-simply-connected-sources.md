# Exact double-prefix inversion recognizes six further actual lens orders over simply connected sources

**R615 — portable exact algebra and six genuinely excluded nonstandard lens rows.** Let \(Q\) be an actual closed oriented simply connected three-manifold and \(K\) an actual knot in it. If a genuine preferred rational surgery along \(K\) is a lens space of order \(26,28,33,42,48,\) or \(60\), then \(Q\) is the independently known sphere. This is a conclusion about six specified lens orders, not all orders through \(60\). The following portable integer inverse tests the actual simultaneous lens torsion constraint at arbitrary fixed \(p\) without an exponential search over supports. The necessity of its structural genus interval is applied only in the supplied hypothetical nonstandard source row.

## 1. Actual geometric input and the integer inverse

In a hypothetical nonstandard simply connected \(Q\), the [actual structural lens theorem](poincare-r03-every-actual-lens-surgery-over-a-nonstandard-simply-connected-source-must-have-a-hyperbolic-fibred-exterior-and-integral-middle-range.md) and [actual torsion-free lens bound](poincare-r03-an-actual-positive-genus-knot-in-an-integrally-rank-one-homology-sphere-has-two-torsion-in-its-unit-surgeries-and-a-strict-torsion-free-integral-l-space-threshold.md) give a genuine hyperbolic fibred exterior, a genuine integral slope of absolute value \(p\), and actual connected genus \(g\ge5\) with \(2g\le p\le4g-2\). Reverse the entire actual orientation if needed to use \(+p\). The genus restriction makes \(p>2g-1\), so the genuine inverse lens cap, coherent knot Floer chain and nonzero next-to-top degree arguments of [the small-order lens theorem, §1](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md) give the actual normalized symmetric Laurent polynomial with top two terms \(T^g-T^{g-1}\) and alternating nonzero coefficients \(\pm1\). These structural deductions precede the smaller finite-order specializations in that proof.

Write \(R=\mathbb Z[T,T^{-1}]/(T^p-1)\) with the true meridian generator \(T\) in the actual lens homology. Let \(c=(T-1)^2\) and \(D_i=T^i-1\) as an operator on the cyclic coefficient vectors. The genuine two directed Heegaard cores of any actual genus-one splitting are generators; their exponents \(i,j\) are units modulo \(p\). By the [actual group-ring torsion identity, §2 of the same theorem](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md), the actual normalized polynomial determines a residue vector \(B\) with
\[
                 D_iD_j B=\epsilon T^u c,\qquad
                  \operatorname{aug} B=1,\qquad \epsilon=\pm1.
\]
This is one single phase for all nontrivial characters, including proper-divisor-order characters. Independent reversals of the true core orientations change only the signed phase. Hence it suffices to check each unordered pair \(i,j\) of relatively prime positive residues less than \(p/2\), with repetitions allowed, together with all \(2p\) signed phases.

Here is the exact inverse for such a pair. Put \({\bf 1}=1+T+\cdots+T^{p-1}\), so its cyclic coefficient vector is all ones. For an integral vector \(f\) of augmentation zero and a unit \(i\), define \(v_0=0\), and go once around the \(i\)-step cycle by
\[
            v_{ki}=v_{(k-1)i}-f_{ki}\quad (1\le k<p),
            \qquad A_i(f)=p v-(\operatorname{aug}v){\bf 1}.
\]
All indices are modulo the actual \(p\). The final recurrence equation at residue zero holds because \(\operatorname{aug} f=0\). Therefore \(\operatorname{aug} A_i(f)=0\) and \(D_i A_i(f)=p f\). Both operations are integer operations on coefficients; in particular no numerical approximation or separate choice at individual roots is made. Take \(W=A_j(A_i(c))\). It has augmentation zero and \(D_iD_jW=p^2c\). Since \(i,j\) are units, the individual \(D_i,D_j\) rational kernels each consist exactly of constant coefficient vectors. The product kernel is also constants: \(D_j x\) in the \(D_i\)-kernel is constant of augmentation zero, so it vanishes. Thus the unique rational vector for the given phase and augmentation is
\[
                      \boxed{\ B=\frac{\epsilon T^u W+p{\bf 1}}{p^2}\ } .
\]
The displayed \(p{\bf 1}\) normalizes the augmentation to one, because \(\operatorname{aug}{\bf 1}=p\). This formula is both necessary and sufficient for the rational residue equation. It does not assume integrality of a solution.

## 2. Complete actual Laurent recovery and exact replay

Reject a phase if any numerator coefficient is not divisible by \(p^2\). Then require integral inversion symmetry \(B_k=B_{-k}\). The actual permissible support window is \([-\lfloor p/2\rfloor,\lfloor p/2\rfloor]\). Its exponents have all distinct residues when \(p\) is odd; when \(p\) is even the only collision is the pair of endpoints \(p/2,-p/2\). Their actual Laurent coefficients are equal by symmetry, so the residue there must be even and its two coefficients are both half of it. This reconstructs the unique possible symmetric Laurent polynomial in the entire necessary window. Keep it only if the actual top exponent \(g\) lies in
\[
         \max(5,\lceil(p+2)/4\rceil)\le g\le\lfloor p/2\rfloor ,
\]
its next positive support is \(g-1\), all its nonzero positive coefficients alternate starting at \(+1\), and its constant is the required \((-1)^{\#\text{positive support}}\). These tests are exact counterparts of the actual coherent-chain and genuine genus conditions. No loss is caused by a degree alias or by a rational solution having integral Fourier values but not integral coefficients. Conversely this algorithm returning a vector is only a necessary algebraic row, not a real knot or lens surgery.

The [executable exact BigInt replay](poincare-r03-actual-lens-uniform-torsion-double-prefix-inversion-through-selected-sixty-orders.js) tests each pair and every signed phase, checks the exact difference identity at each inverse and verifies each retained row by direct cyclic convolution. For each unordered pair the two prefix differences take \(O(p)\) integer operations and the full scan of \(2p\) shifted vectors takes \(O(p^2)\) integer operations. This avoids a \(2^{g-2}\) support loop. Its full finite roster is:

| Order \(p\) | Unit representatives | Signed pair phases | Retained rows |
|---:|---:|---:|:---|
| 17 | 8 | 1224 | none |
| 18 | 3 | 216 | \(g=5,\ (5,4,2,1);\ (i,j,u,\epsilon)=(5,7,5,-1)\) |
| 22 | 5 | 660 | \(g=6,\ (6,5,3,2);\ (3,7,15,-1)\), and \(g=11,\ (11,10,6,5,2);\ (5,9,6,+1)\) |
| 24 | 4 | 480 | none |
| 26 | 6 | 1092 | none |
| 28 | 6 | 1176 | none |
| 33 | 10 | 3630 | none |
| 42 | 6 | 1764 | none |
| 48 | 8 | 3456 | none |
| 60 | 8 | 4320 | none |

For example, the pairs for each order include equal choices; their count is \(h(h+1)/2\) for \(h\) unit representatives, multiplied by \(2p\) for the signed phase count. The entries at \(17,18,22,24\) are controls: they also reproduce exactly the previously verified support-enumeration results, including the genuine endpoint alias at order \(22\), genus \(11\). The six new indicated orders have no row after the exact integer and Laurent tests alone. Each would have had to supply such a row in the hypothesized nonstandard source by §1. This proves their claimed portable recognition without an additional Casson–Walker, singularity, symmetry or filled-manifold recognition assumption. \(\square\)
