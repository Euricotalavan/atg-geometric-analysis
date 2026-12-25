# A finite nontrivial original homology-sphere group obstructs orientation reversal on the actual manifold

Let \(M\) be a genuine closed oriented integral homology 3-sphere with finite nontrivial fundamental group. Then \(M\) has no orientation-reversing self-homeomorphism. The obstruction is the nonsingular torsion linking pairing of a particular actual cover; it uses no geometric recognition of \(M\), no spherical uniformization, and no hypothesis on a Heegaard splitting.

## 1. The actual 40-sheeted cover carries a canonical orientation test

By the [group-only classification for an actual finite homology-sphere group](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md), \(G=\pi_1(M)\cong SL_2(\mathbb F_5)\) has order \(120\). Fix any actual connected cover \(p:N\to M\) from a Sylow \(3\)-subgroup \(C\le G\). It has degree \(40\), is closed and oriented by \(p\), and \(\pi_1(N)=C\cong\mathbb Z/3\), so \(H_1(N;\mathbb Z)=\mathbb Z/3\).

An actual self-homeomorphism \(f\) of \(M\) induces an outer automorphism of \(G\). It sends \(C\) into its conjugacy class by Sylow conjugacy, exactly the unbased lifting criterion to the **same** connected cover \(N\). A lift \(\widetilde f\) is a homeomorphism: it is a local homeomorphism and, by degrees in \(p\widetilde f=fp\), has absolute degree one. It reverses orientation if \(f\) does. There is no need for the cover \(N\to M\) to be normal.

## 2. Reversal is impossible on this actual cover

Because \(H_1(N;\mathbb Z)=\mathbb Z/3\), the rational cohomology in degrees one and two vanishes by duality. The Bockstein for \(0\to\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\to0\) is an isomorphism \(\beta:H^1(N;\mathbb Q/\mathbb Z)\to H^2(N;\mathbb Z)\). With the genuine oriented Poincaré duality map, the torsion linking pairing can therefore be written
\[
\ell_N(x,y)=
\left\langle\beta^{-1}\mathrm{PD}^{-1}(x),y\right\rangle
\in\mathbb Q/\mathbb Z.
\]
It is nonsingular because the map to \(\operatorname{Hom}(H_1(N),\mathbb Q/\mathbb Z)\) obtained by duality, \(\beta^{-1}\), and evaluation is an isomorphism. In particular for any generator \(x\) of \(H_1(N)\), its self-pairing is \(1/3\) or \(-1/3\), never zero. Natural evaluation and the oriented fundamental class show that an orientation-reversing homeomorphism must negate \(\ell_N\). But on \(\mathbb Z/3\) it sends \(x\) to \(x\) or \(-x\), and both preserve \(\ell_N(x,x)\) by bilinearity. Neither nonzero class \(\pm1/3\) equals its own negative. This contradiction rules out reversal on \(N\) and hence on the actual original \(M\).

The proof applies as well with a conjugacy-invariant class of actual order-\(p\) subgroups for any prime \(p\equiv3\pmod4\): a lifted reversal would require a square to be \(-1\) mod \(p\). No inference about an original manifold with trivial or infinite group is implicit in this calculation.
