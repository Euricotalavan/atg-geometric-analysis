# An actual odd dihedral cover has an exact prime-local homology defect from its prime-power intermediate

**R582 — genuinely realized intermediate covers, arbitrary source homology.** Supply a genuine connected irregular odd-degree-\(n\) dihedral knot branched cover \(Q\to S^3\) of the independently known sphere, \(n\ge3\), with actual onto \(D_{2n}\) monodromy in its natural action. Let \(N\) be its actual regular closure, \(W=N/C_n\) the actual ordinary double branch, and \(s\) an actual reflection with \(N/\langle s\rangle=Q\). For any odd prime \(p\) write \(n=p^k m\), \(\gcd(p,m)=1\), allowing \(k=0\). Let
\[
 N_p=N/C_m,\qquad Q_p=N_p/\langle\bar s\rangle,
\]
where the displayed actual \(C_m\) is the unique order-\(m\) subgroup of the genuine rotations. Then \(N_p\to W\) is the genuine ordinary free cyclic degree-\(p^k\) cover. For \(k\ge1\), \(Q_p\) is its actual irregular degree-\(p^k\) dihedral branch source over the **same actual base knot**; for \(k=0\), \(N_p=W\) and \(Q_p\) is the known sphere. In all cases
\[
 b_1(Q;\mathbb F_p)=b_1(Q_p;\mathbb F_p)
       +\frac12\big(b_1(N;\mathbb F_p)-b_1(N_p;\mathbb F_p)\big).
\]
The difference in parentheses is an even nonnegative integer. The first term on the right is exactly computed from the genuine primary Jordan lengths in the [actual prime-power Jordan register](poincare-r03-an-actual-odd-prime-power-dihedral-cover-has-an-exact-mod-prime-homology-jordan-and-character-lift-register.md) when \(k>0\), and is zero for \(k=0\).

In particular, whenever \(p\nmid n\),
\[
 2b_1(Q;\mathbb F_p)=b_1(N;\mathbb F_p)-b_1(W;\mathbb F_p).
\]
Over \(\mathbb Q\), for every such actual odd-dihedral cover (without a homology sphere assumption on \(Q\)),
\[
                          b_1(N;\mathbb Q)=2b_1(Q;\mathbb Q).
\]
If \(p\mid n\) and the actual downstairs \(H_1(W;\mathbb Z)_{(p)}\) is cyclic, then \(Q_p\) is an actual mod-\(p\) homology sphere, and the displayed difference alone detects whether \(Q\) is one. Thus the prime-to-\(p\) rotation part is an exact additional obstruction in a mixed composite degree. No assertion that this defect is nonzero for every mixed cover or that any abstract module is realizable is made.

## Proof

The subgroup \(C_m\) of the genuine rotation group is normal in \(D_{2n}\), and its actual action is free since the only nontrivial local stabilizers of the regular cover are the genuine reflections along singular curves, of order two. Its ordinary quotient gives the actual manifold \(N_p\) and the quotient rotation group \(C_n/C_m=C_{p^k}\). The full quotient group is \(D_{2n}/C_m=D_{2p^k}\) for \(k>0\); if \(k=0\), it is just \(C_2\). These actual quotient coverings preserve the prescribed meridional reflection marking: on ordinary fibres pass to the genuine cosets of \(C_m\), and across the actual branch cores each reflection orbit has either one sheet or two sheets with the corresponding actual local identity or disk-square model. On the natural \(n\)-vertex irregular fibre the reduction modulo \(p^k\) is precisely the equivariant map onto the \(p^k\)-vertex fibre (rotation acts additively and reflection negates). Quotienting \(N_p\) by the genuine induced reflection thus gives the claimed actual \(Q_p\), including the fixed known-sphere quotient in the case \(k=0\). In particular \(N_p\) is the real regular closure of that intermediate when \(k>0\), not a presumed group extension of an unrelated source.

Set \(V=H_1(N;\mathbb F_p)\), with its actual action of \(D_{2n}\), and \(U=V^{C_m}\). Since \(m\) is prime to \(p\), the average over the actual \(C_m\) deck maps is an idempotent projector \(V\to U\). Its kernel \(U'\) is invariant under the genuine reflection \(s\), since \(s\) normalizes and inverts the actual rotation subgroup. Consequently
\[
 V=U\oplus U',\qquad
 V^{\langle s\rangle}=U^{\langle s\rangle}\oplus (U')^{\langle s\rangle}.
\]
The actual ordinary covering quotient and averaging identify \(U\) with \(H_1(N_p;\mathbb F_p)\), equivariantly for the genuine residual \(D_{2n}/C_m\) action. Also both actual reflection quotients satisfy the invariant-homology equality with their actual quotient homology because two is invertible: one may subdivide the genuine equivariant triangulations to obtain stabilizers fixing simplices pointwise, identify the chain coinvariants with the actual quotient chain complex, and use exact averaging. In particular
\[
 V^{\langle s\rangle}\cong H_1(Q;\mathbb F_p),\qquad
 U^{\langle s\rangle}\cong H_1(Q_p;\mathbb F_p).
\]

To compute the remaining dimension extend the coefficient field to its algebraic closure. This preserves dimensions and commuting invariant kernels by scalar flatness. The actual generator of \(C_m\) has order dividing \(m\) and is diagonalizable there, since \(x^m-1\) has distinct roots in characteristic \(p\). The kernel \(U'\) is the sum of its eigenspaces with eigenvalues \(\lambda\ne1\). The actual reflection relation sends the \(\lambda\)-space isomorphically onto the \(\lambda^{-1}\)-space. These are distinct because every eigenvalue has odd order and \(\lambda=\lambda^{-1}\) would imply \(\lambda=1\). On each such pair of actual eigenspaces the reflection invariants consist exactly of the elements \(v+s(v)\) with \(v\) in the first space. Their dimension is precisely half the dimension of that pair, and the global pairing partitions the whole \(U'\). Hence \(\dim (U')^s=\frac12\dim U'\). The displayed Betti formula follows using the actual identifications.

When \(p\nmid n\), the calculation has \(m=n,k=0,N_p=W,Q_p=S^3\), giving the first specialization. The identical averaging and eigenvalue argument over \(\mathbb Q\) uses the entire rotation group \(C_n\) as the prime-to-characteristic group; its invariant part is \(H_1(W;\mathbb Q)=0\), because \(W\) is the ordinary double branch of a knot in the known sphere, hence a rational homology sphere. This proves the rational formula even if the actual \(Q,N\) have positive rational Betti numbers. Finally for \(p\mid n\), the actual primary character of the genuine \(N_p\to W\) is onto \(C_{p^k}\). If the actual downstairs primary group is cyclic, the [prime-power dihedral converse](poincare-r03-an-actual-odd-prime-power-dihedral-cover-has-mod-prime-homology-sphere-source-exactly-when-its-colour-is-unique.md) applies to this intermediate alone, and gives \(b_1(Q_p;\mathbb F_p)=0\). The remaining half-difference is therefore the exact obstruction for the original supplied mixed-degree source. All quotient maps and homology dimensions in this argument belong to the genuine provided cover and its actual intermediate manifolds. \(\square\)
