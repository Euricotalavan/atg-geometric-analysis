# Fixed homology order and circuit amplitude give an exact signed residue corridor

Keep the genuine simply connected least-genus-three connected four-cuff order-five planar chart, actual \(N_A=L(5,2)\), old positive reducing slope \(5s\), and infinite genuinely left-orderable opposite
\[
             N_B=\epsilon S^3_{s/q}(T_{2,3}),\qquad
             q=(s+\chi p)/6,\qquad \epsilon,\chi\in\{+1,-1\}.
\]
Here the true oriented model and actual circuit amplitude \(a\in\{1,3,5\}\) satisfy \(5a^2\epsilon q\equiv1\bmod s\), by the [actual trefoil orientation](poincare-r03-actual-left-orderable-opposite-marked-trefoil-linking-orientation.md) and [signed-square test](poincare-r03-even-planar-opposite-exact-signed-square-excludes-cones-34-46-50.md). The latter originally treats even \(p\), which is sufficient for every row below. Let \(u\in\{1,\ldots,s-1\}\) be the inverse of \(5a^2\bmod s\), and \(C=\operatorname{cf}(s,s-u)\) the negative continued fraction. The marked cap satisfies **either** \(\epsilon=+1,\ q>0\), **or** the reduced lattice
\[
                         P(2,3)\oplus P(C)
              \ \hookrightarrow\ \mathbb Z^{|C|+3}
\]
embeds primitively with the genuine primitive trace complement of norm \(5s\). This is a necessary constraint at the fixed pair \((s,a)\) for every true \(p\), not just the finite heads where the nine specific lattice failures were first found.

## 1. The reduced denominator and direct removal of genuine norm-one axes

If \(\epsilon=-1,\ q<0\), the [actual mirror negative crossing theorem](poincare-r03-left-orderable-opposite-mirror-crossing-negative-lattice-ten-row-exclusions.md), §1, gives exactly this primitive embedding: its reduced denominator \(q\bmod s=s-u\), by the actual signed square. This uses the true negative cobordism given by a crossing on the actual standard left trefoil, not the reverse of a positive definite arbitrary cap.

In each of the two remaining signs with \(\epsilon q<0\), the [genuine negative trace theorem](poincare-r03-left-orderable-opposite-negative-trace-primitive-lattice-and-five-row-exclusions.md), §1, gives a primitive embedding with the full chain \(\operatorname{cf}(s,|q|)\), where the standard diagonal lattice and norm-\(5s\) complement come from that actual four-manifold. Write \(|q|=(s-u)+js\) with \(j\ge0\). For the positive-form lattice convention \(P\), the identity
\[
 [1,c_1+1,c_2,\ldots,c_\ell]^-=
             \frac{s}{r+s}
 \quad\text{if}\quad
 [c_1,\ldots,c_\ell]^-=\frac{s}{r}
\]
splits off one literal positive norm-one direct summand. Indeed if \(e_0,e_1\) are the first two chain vectors (inner product \(+1\)), keep \(e_0\), replace \(e_1\) by \(e_1-e_0\), and leave the higher rows unchanged. This is unimodular, the new square of \(e_1-e_0\) is \(c_1\), and all later adjacent products are unchanged. Apply this \(j\) times. In the actual standard diagonal ambient lattice the \(j\) norm-one rows have mutually orthogonal distinct coordinate axes up to sign. Their complement contains the actual A chain, the remaining B chain and the same trace vector. The original primitive inclusion and projection off these actual axes give primitive inclusion of the reduced chain: the quotient by all the old chain images is precisely the quotient of the complementary coordinate lattice by the reduced images. The old norm-\(5s\) vector keeps both its norm and primitivity there. This is an integral lattice operation; it does not change the physical trefoil surgery slope or presume a physical blowdown of a chosen surface.

These two arguments account for every sign except \(\epsilon=+1,\ q>0\). No implication of negative definiteness is asserted for that remaining positive surgery on the right trefoil.

## 2. Nine marked pairs and their sole possible positive phase

For the nine pairs below, \(\operatorname{cf}(s,s-u)\) is exactly the corresponding nine chains already tested exhaustively and found not to admit even an isometric embedding in the [mirror lattice theorem](poincare-r03-left-orderable-opposite-mirror-crossing-negative-lattice-ten-row-exclusions.md), §2. Thus any actual occurrence of one of these pairs has \(\epsilon=+1,\ q>0\). Since the opposite is left-orderable, the [actual normalized window](poincare-r03-order-five-infinite-planar-opposite-is-left-orderable-and-normalized-window.md), §§1–2, implies \(\chi=+1\) and \(q>s\): in the genuine slope window the positive case is \(q=\beta=(p+s)/6\) with \(5\beta<p\), so \(q>s\). In particular \(p=6q-s>5s\).

For the actual oriented spins the [signed spin chain and exact shift](poincare-r03-even-planar-opposite-marked-spin-scan-through-cone-five-hundred.md), §§1,3, give the two entries below evaluated at \(q=u\) and \(q=u+s\) in the positive right-trefoil model. Iteration gives both phases at all \(q\equiv u\bmod s\); the proof of the chain shift itself works already from positive \(u\), irrespective of whether that initial test slope satisfies the normalized window. The target column is \(\{1,1-5s\}\bmod16\).
\[
\begin{array}{r|r|r|c|c|c}
s&a&u&\operatorname{spin}(u)&\operatorname{spin}(u+s)&\operatorname{target}\\\hline
22&5&3&1,3&9,11&1,3\\
38&5&7&1,3&9,11&1,3\\
58&5&13&1,15&7,9&1,15\\
82&5&21&1,7&9,15&1,7\\
212&3&33&1,13&5,9&1,13\\
92&5&53&1,5&9,13&1,5\\
208&3&37&1,1&9,9&1,1\\
298&5&31&1,15&7,9&1,15\\
272&5&37&1,1&9,9&1,1
\end{array}
\]
The table can be reproduced with the exact \(\operatorname{circle\_spin}\) function in that signed spin note, as follows.
~~~python
rows=[(22,5,3),(38,5,7),(58,5,13),(82,5,21),(212,3,33),
      (92,5,53),(208,3,37),(298,5,31),(272,5,37)]
for s,a,u in rows:
    assert 0<u<s and (5*a*a*u-1)%s==0
    target=sorted([1,(1-5*s)%16])
    assert sorted(circle_spin(s,u)[1])==target
    assert sorted(circle_spin(s,u+s)[1])!=target
~~~
Consequently the only remaining necessary signed phase for each named pair is
\[
                 \epsilon=+1,\quad q>s,\quad q\equiv u\bmod 2s,
        \qquad p\equiv 6u-s\bmod12s .
\]
The result leaves these positive phases open. It does not realize a row, exclude a whole cone order with varying \(s\), or relax any original geometric hypothesis.
