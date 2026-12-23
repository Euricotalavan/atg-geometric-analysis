# Coherent instanton polynomials restrict the actual four-, eight- and twelve-framed cuffs

Use the actual genus-two primitive hyperbolic cuff in the supplied original simply connected \(M\). Keep the actual marked Klein integers \(p=|s|\), odd, and \(q=|r|\geq1\). Its actual positive surface framing is \(4q\), after orienting \(M\) accordingly; \(\epsilon\) is the orientation sign of its actual marked prism cap in the [Casson–Alexander theorem](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md). Then \(q=1\) is impossible for **any** actual determinant \(p\). If \(q=2\), necessarily \(p=5\), \(\epsilon=+1\), the actual knot's Seifert genus is two, and its normalized Alexander polynomial is
\[
                       t^2-t+1-t^{-1}+t^{-2}.
\]
At \(q=3\) only \((p,\epsilon,G)=(5,-1,2)\) or \((7,+1,3)\) remain, with the complete corresponding alternating Alexander polynomial supported on every degree from \(-G\) to \(G\). These are restrictions on the supplied original knot; no standard ambient or realization is presumed.

## 1. The single coherent chain bounds the support

The [actual fibre and Alexander theorem](poincare-r03-the-actual-primitive-hyperbolic-cuff-is-fibred-with-alexander-breadth-at-least-four.md) establishes the two necessary instanton L-spaces and applies [Li–Ye, Theorem 5.14](https://arxiv.org/pdf/2107.11005#page=48) in the actual orientation reversal. The meridian generates the original exterior homology, so there is one residue class in their Definition 5.9. In this one chain, the nonzero Alexander gradings are one-dimensional and are ordered by degree as alternating \(x_i,y_i\), as explicitly constructed in the proof of Theorem 5.14. Each adjacent pair is linked by one of the two displayed nonzero chain maps \(d_\pm\). These maps are odd in the actual relative \(\mathbb Z/2\) grading, by their [Proposition 3.37 in the \(\mathbb Z/2\)-grading subsection](https://arxiv.org/pdf/2107.11005#page=34). Therefore successive nonzero Euler coefficients alternate. The general knot Euler theorem and the actual meridian correction equal to one give the same pattern for \(\Delta_b\).

Symmetry and \(\Delta_b(1)=1\) make the constant coefficient \(\pm1\), and the top sign is positive (an odd alternating list sums to its leading sign). Write its positive exponents as \(1\leq n_1<\cdots<n_k=G\), where the actual Seifert genus is \(G\geq2\) by the cited fibre theorem. In particular \(k\geq1\). Then
\[
 \Delta_b(t)=(-1)^k+\sum_{j=1}^k(-1)^{k-j}(t^{n_j}+t^{-n_j}),
 \quad
 p=|\Delta_b(-1)|\leq 2k+1,
 \quad
 A=\frac{\Delta_b''(1)}2=\sum_{j=1}^{k}(-1)^{k-j}n_j^2.
\]
Here the actual branch determinant equality to \(p\) is the one in the cited Casson–Alexander theorem. Pair the positive squared term with its immediately preceding negative term, beginning at the largest; if \(k\) is odd, \(n_1^2\) remains positive. For each pair ending at \(j\) its difference is at least \(j^2-(j-1)^2=2j-1\), since \(n_{j-1}\geq j-1\) and \(n_j\geq n_{j-1}+1\). Any remaining first square is at least one. The sum is at least \(k(k+1)/2\), with equality exactly when \(n_j=j\) for all \(j\).

## 2. The actual small-framing consequences

The true Casson formula and its Dedekind estimate in the cited theorem give
\[
 \frac{k(k+1)}2\leq A
 \leq \frac p4+2q\,|s(p,q)|+\frac{(4q-1)(2q-1)}{12}
 \leq \frac{2k+1}{4}+\frac{10q^2-12q+5}{12}.
\]
Thus \(k^2\leq(5q^2-6q+4)/3\).

For \(q=1\) this gives \(k=1\). Then \(p\leq3\), and the exact Casson formula at \(q=1\) gives \(A=(1+\epsilon p)/4\leq1\). But \(A=n_1^2=G^2\geq4\), impossible. For \(q=2\), the bound gives \(k\leq2\). Since \(p\) is odd, \(s(p,2)=0\), and the exact formula is \(A=(7+\epsilon p)/4\). If \(k=1\), it is at most \((7+3)/4<4\), again impossible. If \(k=2\), then \(3\leq A\leq(7+5)/4=3\); equality gives \(p=5\), \(\epsilon=+1\), and \(n_1=1,n_2=2\). In this remaining case the earlier [actual downstairs linking residue](poincare-r03-the-actual-primitive-klein-cap-forces-a-square-linking-residue-modulo-four-r.md) does not give a further contradiction: \(2r+s\) is \(\pm1\bmod8\) for the true absolute data \(|r|=2,|s|=5\), and both are permitted signed square residues. No assertion that this eight-framed branch occurs is made.

For \(q=3\), the support bound gives \(k\leq3\) and \(p\leq7\). The actual \(p\) is odd and coprime to \(3\), so the only possibilities are \(1,5,7\). Unit squares modulo \(12\) are all \(1\), and the true downstairs pairing requires \(2r+s\equiv\pm1\bmod12\). With \(|r|=3\), this excludes \(p=1\), for which the two residues are \(5,7\). For \(p=5\), \(s(5,3)=-1/18\) and the Casson formula gives \(A=(55+19\epsilon)/12\); integrality forces \(\epsilon=-1\) and \(A=3\). Now \(p\leq2k+1\) forces \(k\geq2\), and \(A\geq k(k+1)/2\) forces \(k=2\) with \(n_1=1,n_2=2\). For \(p=7\), \(s(7,3)=1/18\) gives \(A=(55+17\epsilon)/12\); integrality forces \(\epsilon=+1\) and \(A=6\). Now \(p\leq2k+1\) forces \(k=3\), and equality in the lower bound gives \((n_1,n_2,n_3)=(1,2,3)\). No other \(q=3\) candidate remains in this calculation, and no occurrence of these candidates is inferred.
