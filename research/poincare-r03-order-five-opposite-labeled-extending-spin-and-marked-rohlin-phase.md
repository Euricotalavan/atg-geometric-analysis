# The old extending spin selects a genuine marked Rokhlin phase

Keep the actual simply connected least-genus-three connected four-cuff order-five planar chart with \(s\) even, actual positive old surgery \(5s\), selected \(N_A=L(5,2)\), and genuine \(N_B=\epsilon S^3_{s/q}(T_{2,3})\) in its actual oriented trefoil model. Let the actual old meridian project to \(y\mu_T\) on the \(B\)-cap; the [true sector marking](poincare-r03-even-planar-opposite-exact-signed-square-excludes-cones-34-46-50.md), §1, has \(2y=\pm2a\bmod s\) and \(5y^2\epsilon q=1\bmod s\). The characteristic-sublink bit selecting the old extending spin is
\[
                           x_1=\frac{5y^2\epsilon q-1}{s}\bmod2 .
\tag{1}
\]
For that bit the actual oriented \(B\) Rokhlin invariant must be \(1\bmod16\). This is stronger than matching the two values as an unordered pair. It applies also to the positive right-trefoil orientation when its actual \(y\) is known, without implying a negative-definite filling in that orientation.

## 1. Calculate on the actual element \(5m\), in the genuinely extending spin

Use [Deloup–Massuyeau, printed pp. 527, 531, 533–535, §2.1, the spin-to-Chern comparison, Lemma 2.6 and (2.5)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/deloup5.pdf#page=25). In their convention the oriented boundary linking quadratic evaluated on the class represented by a dual vector \(v\) is the negative of the lattice discriminant quadratic, namely \(-\tfrac12(v^2-c(v))\bmod1\), with the extended Chern covector \(c\). Their Lemma 2.6 is formulated for any actual compact oriented filling carrying the Spin\(^{c}\) extension, not only for a surgery in standard \(S^3\). The chain calculation (2.5) makes the same convention on the standard auxiliary trefoil model.

For the actual old boundary, use the spin filling of the original \(M\) and the real even \(5s\) trace from the [actual relative Rokhlin calculation](poincare-r03-even-cone-planar-opposite-spin-rohlin-obstructions.md), §1. The real spin extension has Chern covector zero. The old handle generator is the genuine capped Seifert surface \(G\) of square \(5s\), orthogonal to classes of the old spin filling because it is made in the actual collar and trace and they can be represented below the collar. The rank-one summand is integral: the actual relative two-handle sequence has one new generator, which \(G\) represents once, and the old absolute classes supply the other generators. The old filling has unimodular absolute free intersection form because its boundary is an actual integral homology sphere (the boundary sequence and Poincaré–Lefschetz duality give the free pairing). Thus there is no old-filling contribution to the discriminant. The genuine cocore of the old 2-handle has boundary the old \(m\). In the discriminant calculation \(G/(5s)\) represents that class up to sign. Equivalently take a genuine boundary 2-chain with boundary \(5s\,m\) and subtract it from \(5s\) times the cocore chain; this absolute cycle has intersection \(5s\) with \(G\) and zero with the old absolute free lattice, so it is \(G\) rationally. Dividing by \(5s\) gives the actual class required in Deloup–Massuyeau Lemma 2.6 up to overall sign. In this genuinely extending spin the quadratic evaluation at \(5m\) is therefore \(-5/(2s)\bmod1\).

Now \(5m\) is wholly in the actual \(B\) summand, where it is \(5y\mu_T\), because the other cap has order five. The characteristic-sublink binary vector \(x\) in the physical auxiliary trefoil chain satisfies \(Qx=\operatorname{diag}(Q)\bmod2\), where \(Q\) is its actual oriented trace matrix. Under the cited spin-to-Chern identification the spin-covector class is represented by \(Qx\), not an arbitrary characteristic lift. Its pairing with the dual to the first chain generator is consequently \(x_1\). In the actual oriented cap this first dual has square \(\epsilon q/s\), by the exact rational meridian-chain slope. Thus this cap spin has quadratic evaluation on \(5y\mu_T\)
\[
                   -\frac12\left(\frac{25y^2\epsilon q}{s}
                                       -5y x_1\right)\bmod1.
\]
On the actual connected sum the quadratic restricts to this value on the \(B\)-summand; this follows by boundary connect-summing fillings extending the two spin-c structures and choosing the rational class entirely in the \(B\) filling. There is no contribution from the \(A\)-cap. Equating with the old value gives (1), since \(5y\) is odd. Reversing the old meridian, the transported meridian, or choosing another representative of \(y\bmod s\) does not alter it: the sign in the term \(5y x_1\) is invisible modulo two, and replacing \(y\) by \(y+s\) changes \((5y^2\epsilon q-1)/s\) by \(5\epsilon q(2y+s)\), which is even. Orientation reversal of the \(B\) model is already retained by \(\epsilon\) in \(\epsilon q/s\).

The genuine old extending spin has Rokhlin invariant \(1\bmod16\) by the actual even trace and \(\mu(M)=0\); the \(A\) cap contributes \(0\), as proved in the relative Rokhlin calculation. Thus the labeled \(B\) invariant at (1) is exactly \(1\). The binary chain has exactly two characteristic spins, one for each first bit by [the signed spin scan](poincare-r03-even-planar-opposite-marked-spin-scan-through-cone-five-hundred.md), §1; the formula selects one and does not reorder them.

## 2. Two exact residue consequences in the covered trace orientations

Suppose \(a=1\), and consider \(s=88\) or \(s=152\). In the three orientation signs covered by the [all-order marked lattice theorem](poincare-r03-left-orderable-opposite-all-order-marked-discriminant-lattice.md), the actual \(y\) can only be \(\pm1\), because the complete shifted \(a=1\) roster consists solely of \(s=8\). (This deduction about \(y\) is **not** asserted for the positive right-trefoil orientation.) For the six initial signed slopes below, the two actual \(B\) spin values in **first-bit order** are \((1,9)\):
\[
\begin{array}{r|r|r|r|r}
s&\epsilon& q_0& x_1\text{ at }q_0 & \epsilon q\text{ required mod }2s\\\hline
88&+&-35&0&141\\
88&-&-53&1&141\\
88&-&35&0&141\\
152&+&-91&1&61\\
152&-&-61&0&61\\
152&-&91&1&61
\end{array}
\]
Here \(q_0\) is the same-sign representative with \(0<|q_0|<s\), and the two-bit output is calculated by the exact surgery chain formula \((*)\) in the signed spin scan. To reproduce, apply its \(\operatorname{circle\_spin}(s,q_0)\) without sorting: its second return is in first-bit order. Multiply both values by \(\epsilon\) mod 16; this gives \((1,9)\) in each row. Substitution \(q=q_0+\operatorname{sign}(q_0)s\) flips \(x_1\) in (1). The chain shift sends a spin of bit \(x\) to bit \(1-x\) and adds \(8\bmod16\) to its oriented value (same signed spin scan, §3). Hence the **ordered** output \((1,9)\) is unchanged by that shift, and only the bit changes. Iteration proves precisely the displayed congruences, not just a finite test of six models.

For example this excludes the individual normalized rows
\[
 (p,s,q,\epsilon,a)=(406,88,-53,-,1),\
 (650,88,123,-,1),\
 (698,152,-91,+,1),\
 (826,88,-123,+,1).
\]
It does not exclude other homology orders or amplitudes at those cone heads. No row satisfying the new labeled test is claimed to exist.
