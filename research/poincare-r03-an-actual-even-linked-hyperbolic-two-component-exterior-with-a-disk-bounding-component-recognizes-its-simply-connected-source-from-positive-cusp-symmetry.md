# An actual even-linked hyperbolic two-component exterior with a disk-bounding component recognizes its simply connected source from positive cusp symmetry

Supply an actual closed connected oriented irreducible simply connected 3-manifold \(Q\), with a genuine ordered oriented link \(B\cup J\) whose ordinary exterior \(E\) is hyperbolic. Suppose the actual \(B\) bounds a supplied disk and its actual signed linking number with \(J\) is \(\ell\ne0\). Write \(G\) for the group of positive isometries of the complete finite-volume exterior which preserve **each** of its two actual cusps (not assumed to preserve any of the original filling slopes).

If \(Q\) is not the independently known \(S^3\), then \(G\) is trivial or cyclic of order three. The order-three row requires every prime divisor of \(|\ell|\) to be congruent to \(1\bmod 3\), and its actual action on each oriented Euclidean cusp lattice is a nontrivial order-three rotation. In particular, if \(\ell\) is nonzero and even, every nonidentity positive isometry fixing the two cusps separately recognizes \(Q\) as the known \(S^3\). Over a hypothetical nonstandard source in that even-linking case, the entire exterior isometry group injects into the product of the orientation-sign and cusp-permutation groups, hence has order at most four, and its positive subgroup has order at most two (only a possible cusp swap survives). The arithmetic condition in the odd-linking case is necessary only, and no isometry is asserted to occur.

## 1. The actual positive isometries with half-turn or trivial linear part already cap

Put \(x=[\mu_B]\), \(y=[\mu_J]\). In the actual oriented IHS link exterior \(H_1(E;\mathbb Z)=\mathbb Zx\oplus\mathbb Zy\), with the exact preferred-longitude classes
\[
                        [\lambda_B]=\ell y,\qquad [\lambda_J]=\ell x.
\]
In particular each actual boundary torus maps injectively into \(H_1(E;\mathbb Z)\), with rank-two image. Its inclusion becomes an isomorphism over \(\mathbb Q\). The real isometries preserve the Euclidean cusp structures and act on each fixed small invariant horotorus by affine maps with linear rotations. To see that a cusp-preserving isometry has no scale change, its Euclidean similarity preserves the actual full 2-dimensional translation lattice, hence preserves its covolume. So it maps every chosen horotorus of that cusp to itself. The full finite group \(G\) can therefore be evaluated on any simultaneous sufficiently small disjoint horotori.

Let \(G_0\le G\) be the inverse image of \(\{I,-I\}\) under the actual linear action at the \(B\)-cusp. If \(g\in G_0\), naturality and the actual rank-two inclusion show that \(g_*\) on \(H_1(E;\mathbb Q)\) is that same scalar, hence so is its integral action. Injectivity of the actual \(J\)-peripheral homology then gives the very same scalar on its own cusp homology. Thus both *true* old meridian lines are preserved, not simply a pair of unspecified Euclidean slopes.

Here the entire \(G_0\) acts simultaneously across the two actual meridian caps. In true meridian–longitude angular coordinates of the affine torus, a member with scalar sign \(\varepsilon\in\{+1,-1\}\) has affine form \((z,w)\mapsto(\eta j_\varepsilon(z),\xi j_\varepsilon(w))\) on \(S^1\times S^1\), where \(\eta,\xi\in S^1\), \(j_+\) is identity, and \(j_-\) is complex conjugation. Extend that same formula on \(D^2\times S^1\); the extensions compose by exactly the same affine multiplication law. The isometries act in product fashion in cusp collars, so the resulting joint action is smooth. These caps are the supplied original tubular solid tori: the actual old meridian and preferred longitude were used, and a gluing map in these coordinates has the same isotopy class as the original torus map, so the collar can transport the model cap to the original one relative to its core. The two signs reverse both disk and circle or neither, hence the extension is positive. It is effective because it retains the original action in the open exterior, and it preserves the actual \(B\)-core setwise.

If \(G_0\ne1\), [the actual finite positive invariant-disk-knot recognition theorem](poincare-r03-a-genuine-finite-positive-action-preserving-a-disk-bounding-knot-recognizes-an-irreducible-simply-connected-source.md) now recognizes the supplied irreducible simply connected \(Q\) as the known sphere. Thus for the conditional nonstandard source, \(G_0=1\).

## 2. The order-three gate retains the actual link marking

Since \(G_0=1\), the actual rotational linear representation at the \(B\)-cusp is faithful and its image contains no \(-I\). A finite group of lattice-preserving planar rotations is cyclic; the trace of each lattice automorphism is the integer \(2\cos\theta\), so possible rotation orders are \(1,2,3,4,6\). Because the even orders contain \(-I\), the only possible nontrivial group here is \(C_3\). The genuine \(\lambda_B=\ell y\) inclusion identifies the induced \(H_1(E;\mathbb Q)\) action with the actual \(B\)-peripheral one, so this order-three action on \(H_1(E;\mathbb Z)\) is itself nontrivial and has trace \(-1\). The same inclusion statement at \(J\) proves that its actual peripheral rotation is nontrivial of order three as well.

Write this integral action in the ordered basis \((x,y)\) as
\[
                    F=\begin{pmatrix}a&b\\ c&d\end{pmatrix}.
\]
Its determinant is \(1\), since the \(B\)-cusp action has determinant \(1\). Preservation of the actual \(B\)-peripheral subgroup \(\langle x,\ell y\rangle\) gives \(\ell\mid c\); preservation of the actual \(J\)-peripheral subgroup \(\langle y,\ell x\rangle\) gives \(\ell\mid b\). With \(a+d=-1\) and \(ad-bc=1\), it follows that
\[
                        a^2+a+1=-bc\equiv0\pmod{\ell^2}.
\]
If \(3\mid\ell\), the congruence first forces \(a\equiv1\bmod3\), but then \(a^2+a+1\equiv3\bmod9\), impossible. If another prime \(p\) divides \(|\ell|\), reduction modulo \(p\) makes \(a\) a nontrivial cube root of unity: it satisfies \(a^3=1\), while \(a=1\) would imply \(p=3\). Thus \(3\mid p-1\). In particular \(2\mid\ell\) vetoes the \(C_3\) row. This rules out the nontrivial positive cusp-preserving group in the stated even case.

Finally, the kernel of the joint orientation-sign and actual cusp-permutation homomorphism of the full isometry group is precisely \(G\). Thus its triviality in the scoped even-linking nonstandard case gives the claimed injection \( \mathrm{Isom}(E)\hookrightarrow C_2\times C_2\). No preferred-meridian assertion for a possible swap or negative element has been used. \(\square\)
