# R556 Lean check: literal order-thirty triple-lens arithmetic

The exact [Lean source](R556TripleLensArithmetic.lean), staged at 2026-12-25 19:49:18.847238 UTC, was compiled independently on Lean 4.19.0 (commit 6caaee842e94), twice with exit status 0 using the exact source via stdin. Its SHA-256 was
`6c13fb90c34b46362a6f565df50e28563592b057fcc69f53cab9264d72143343`;
the independent compiler seat reported the same raw compile result directly to the root. Every one of the seven `#print axioms` checks reports that its theorem does not depend on any axioms.

The source checks the literal arithmetic used in the [actual multiple-sum width/Casson theorem](poincare-r03-an-actual-multiple-rank-minimal-summand-surgery-has-at-most-three-nontrivial-orders-and-three-lenses-force-nonzero-casson.md#2-equality-of-widths-forces-the-unique-actual-order-thirty-polynomial):

* The numerator of the three minimum grid widths is \(15+20+24=59\), with common denominator 30.
* The actual residual binary register is determined by \(15(n\bmod2)+10(n\bmod3)+6(n\bmod5)<30\), \(0\le n<30\). The source verifies its exact fifteen nonzero positions and all 31 ordinary polynomial coefficients obtained by finite differencing it with the final endpoint.
* Centering at exponent 15 gives the exact three cyclic coefficient vectors modulo 2, 3 and 5; the literal second derivative at 1 is 120.
* The four signed known-lens numerator magnitudes at denominator 180 are checked by the arithmetic identities \((d-1)(d-2)180=(24d)b\), for \((d,b)=(2,0),(3,5),(5,18),(30,203)\).
* Their difference after the actual integer-surgery Alexander contribution of two is \(-5-18-(-203)-2(180)=-180\), before the common orientation sign.

The compiler proves these finite arithmetic statements only. It does not prove the genuine surgery and rank assumptions, the Fourier support/CRT width theorem, the actual torsion markings or the Casson--Walker surgery formula. Those remain the separately written and independently audited mathematical proof.