# Preferred-zero filling of an actual positive-genus knot over rank one preserves the capped Seifert genus and Thurston norm

Let \(Y\) be a genuine oriented integral homology sphere of framed instanton rank one. Let \(K\subset Y\) be a genuine knot with irreducible exterior and minimum Seifert genus \(g>0\). Denote by \(Z=Y_0(K)\) its actual preferred-zero filling, \(\mu\) its actual old meridian in \(Z\), and \(\bar F\) the cap of any actual minimum-genus connected Seifert surface. Then \(Z\) has no genuine nonseparating sphere, the named \(\bar F\) is \(\pi_1\)-injective in \(Z\), and every representative of the primitive class \([\bar F]\) by an orientable connected closed embedded surface has genus at least \(g\). Moreover, the full Thurston norm on the actual rank-one second homology is
\[
       x_Z(m[\bar F])=|m|(2g-2)\qquad(m\in\mathbb Z).
\]
This concerns the original preferred-zero framing and the actual capped minimum-genus surface; it neither recognizes an arbitrary ambient rank-one manifold nor asserts that every supplied higher-genus slicing surface is minimum genus.

## 1. The true nonzero top twisted grade

The actual zero marking \(\mu\) generates \(H_1(Z;\mathbb Z)=\mathbb Z\), and \([\bar F]\) generates \(H_2(Z;\mathbb Z)=\mathbb Z\), with algebraic intersection of magnitude one, as seen by the actual filling core crossing the cap once.

If the actual knot is nonfibred, use the [actual top-bent-rank identity](poincare-r03-the-actual-top-knot-instanton-rank-controls-the-next-bent-grade-and-the-full-denominator-defect-over-rank-one.md). Since \(K\) has irreducible nonfibred exterior over rank one, its true top rank \(k=\dim KHI(-Y,K,g)\) is at least two, and its actual bent dimension satisfies \(b_{g-1}\ge 2k-1\ge3\). By the [actual graded twisted preferred-zero rank bound](poincare-r03-actual-twisted-preferred-zero-filling-has-a-graded-bent-rank-bound-and-a-rank-one-surface-bundle-fibre-test.md) the genuine group \(I^\#(-Z,\mu;g-1)\) therefore has dimension at least two.

If instead \(K\) is genuinely fibred, its true boundary fibre curve is the preferred longitude, and the bundle extends across this actual filling by the product family of meridional cap disks, giving a true closed oriented genus-\(g\) surface bundle. The genuine section loop of this bundle meets a fibre once and has the actual meridian mod-two class since \(H_1(Z;\mathbb Z)=\mathbb Z\). The named homology class \([\bar F]\) of any minimum-genus actual Seifert surface is the fibre class up to sign. [Baldwin–Sivek, Proposition 4.4 and Theorem 2.25, physical pp.26 and 17](https://arxiv.org/pdf/1910.13374#page=26) consequently give dimension two on the actual top grade \(g-1\), using the symmetry between the two signs. Thus in both cases
\[
                   I^\#(-Z,\mu;g-1)\ne0.                    \tag{1}
\]

Every genuine closed connected oriented two-sided nonseparating surface \(T\subset Z\) represents a primitive class: join opposite short sides by a path in its actual connected complement, then cross the surface once along the normal interval to obtain an integral intersection of magnitude one. Conversely a separating surface represents zero, being the boundary of one actual side. Since \(H_2(Z;\mathbb Z)=\mathbb Z[\bar F]\), every nonzero such \(T\) represents \(\pm[\bar F]\).

In particular a genuine nonseparating sphere \(S\) would have odd marking pairing with the actual \(\mu\). In the genuine framed closure \((-Z)\#T^3\) choose the ball away from \(S\); the admissible bundle has nonzero \(w_2\)-evaluation on that unchanged sphere. No flat connection on that nontrivial sphere bundle exists, so the ordinary Floer group of the closure and its framed summand vanish, exactly the elementary vanishing step of [Daemi–Scaduto, Proposition 2.1, physical p.3](https://arxiv.org/pdf/2503.13350#page=3). This contradicts (1). This argument does not use the converse sphere criterion or distinguish any homeomorphism type of a closed simply connected factor.

## 2. Adjunction, actual compression and the whole norm

Take any genuine connected oriented embedded representative \(T\) of the primitive class up to sign. By §1 its genus \(h\) is positive. The nonzero generalized eigenspace in (1) corresponds to a homomorphism \(H_2(-Z;\mathbb Z)\to2\mathbb Z\) taking the value \(2g-2\) on the oriented generator, up to sign. By [Baldwin–Sivek, Theorem 2.25, physical p.17](https://arxiv.org/pdf/1910.13374#page=17), the actual adjunction inequality for \(T\) is
\[
                      2g-2\le 2h-2.
\]
Thus \(h\ge g\). The same lower bound includes genus one, using the separate sphere exclusion when the adjunction eigenvalue itself is zero.

If the actual capped surface \(\bar F\) has a genuine compressing disk, compress it using the two real disk copies. A nonseparating compression produces one connected representative of the same nonzero class of genus \(g-1\). A separating essential compression produces two actual components, each of genus less than \(g\), whose oriented homology classes sum to \([\bar F]\); at least one is nonzero. Both alternatives contradict the proved lower bound or sphere exclusion. Hence no genuine compressing disk exists. By the Loop Theorem applied to the cut on this actual two-sided surface, this proves \(\pi_1\)-injection: if both boundary maps of the cut inject, the genuine amalgam or HNN injects the surface in \(Z\), while a noninjecting boundary supplies exactly such a disk.

Finally, a possibly disconnected orientable embedded representative of \(m[\bar F]\) has each connected component either zero in homology (if separating) or a primitive class with sign as in §1. At least \(|m|\) components must contribute a nonzero class. Each such component has genus at least \(g\) and contributes at least \(2g-2\) to the genuine nonnegative complexity \(\sum \max(0,-\chi)\). Zero-class components contribute nonnegatively. This establishes the lower bound for the Thurston norm, including \(g=1\). The upper bound is furnished by \(|m|\) disjoint real parallel copies of \(\bar F\) with appropriate orientations; for \(m=0\) use the empty surface. The claimed exact norm follows, without invoking a general standard-sphere or fibre-recognition theorem.