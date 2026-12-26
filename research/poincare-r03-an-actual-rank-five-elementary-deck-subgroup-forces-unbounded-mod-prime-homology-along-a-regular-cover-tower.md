# An actual rank-five elementary deck subgroup forces unbounded mod-prime homology along a regular cover tower

R566 portable, no recognition or geometrization input. The ordinary Golod–Shafarevich inequality and Lubotzky–Mann normal-index rank theorem are classical; the point is their use with the *supplied actual finite cover* and its characteristic, genuinely regular refinements rather than with an unrelated cover.

## 1. Exact theorem and the actual intermediate group

Let \(V\to M\) be a supplied connected finite regular cover of a closed connected oriented 3-manifold, with deck group \(Q\). Suppose for a prime \(p\) there is an actual subgroup \(U\le Q\) with \(U\cong C_p^f,\ f\ge5\). More generally it suffices that a supplied \(p\)-subgroup \(U\le Q\) has intermediate manifold \(N=V/U\) with \(d=\dim_{\mathbf F_p}H^1(N;\mathbf F_p)\ge5\).

Then the pro-\(p\) completion of the actual \(\pi_1(V)\) is infinite and non-\(p\)-adic-analytic. Put \(K_0=\pi_1(V)\) and
\[
 K_{j+1}=[K_j,K_j]K_j^p.
\]
There are genuine connected finite regular covers \(V_j\to M\), with \(V_0=V\) and each \(V_{j+1}\to V_j\) regular of positive \(p\)-power degree, on which
\[
 \dim_{\mathbf F_p}H^1(V_j;\mathbf F_p)\longrightarrow\infty.
\]
In particular, arbitrary-large mod-\(p\) homology can be found on actual refinements of the original cover, all regular over \(M\). This assertion does not force positive rational first Betti, a positive normalized rank gradient, or any such deck quotient to occur.

Indeed \(N=V/U\) is a genuine closed oriented manifold, and \(\Gamma=\pi_1(N)\twoheadrightarrow U\) has kernel \(K_0\). If \(U=C_p^f\), every independent \(U\)-character pulls back, giving \(d\ge f\). A genuine genus-\(g\) Heegaard splitting of \(N\) supplies a balanced discrete presentation \(\langle X\mid R\rangle\), \(|X|=|R|=g\): one handlebody supplies free generators, the opposite meridian disks supply \(g\) attached 2-cells, and 3-handles do not affect \(\pi_1\). This is valid for reducible \(N\) as well.

The completion \(P=\widehat\Gamma_p\) has the same presentation interpreted in the category of pro-\(p\) groups (by the universal property), and its minimum generator count is \(d\) by the pro-\(p\) Frattini quotient/Burnside basis theorem. In [Ershov, *Golod–Shafarevich groups with property (T) and Kac-Moody groups*, pp.1–2](https://m-ershov.github.io/Research/gosha_revised4.pdf#page=1), the definition and sufficient strongly Golod–Shafarevich inequality are explicitly
\[
 |R|<|X|-d+d^2/4,\qquad d>1.
\]
Here this reads \(g<g-d+d^2/4\), exactly \(d>4\). Thus the actual \(\Gamma\) is Golod–Shafarevich for \(p\). Equivalently, eliminate the \(g-d\) independent linear relators in the free pro-\(p\) presentation by successive changes of free basis via the Burnside basis theorem; the remaining at most \(d\) relators belong to Zassenhaus degree \(\ge2\). The Golod–Shafarevich polynomial at \(t=2/d\) is at most \(1-2+4/d<0\). There is no equality claim when \(d=4\) here. [Ershov Theorem 1.2(c), p.2](https://m-ershov.github.io/Research/gosha_revised4.pdf#page=2) now gives that \(P\) is not \(p\)-adic analytic (and is infinite).

## 2. Genuine induced topology, characteristic tower, and rank growth

Since \(U\) is a finite \(p\)-group, \(K_0\) is normal of \(p\)-power index in \(\Gamma\). Its full pro-\(p\) topology is exactly the induced topology: for any normal subgroup \(L\lhd K_0\) of finite \(p\)-power index, the intersection \(D\) of its finitely many \(\Gamma\)-conjugates is normal in \(\Gamma\), \(D\subseteq L\), and has \(p\)-power index in \(K_0\) (the quotient injects in a finite product of \(p\)-groups). Since \([\Gamma:K_0]\) is a \(p\)-power, \([\Gamma:D]\) also is. The converse inclusion of neighborhood systems is automatic by restriction. Hence the natural completion map identifies \(P_0=\widehat{K_0}_p\) with the closure of \(K_0\) in \(P\); the latter is the open kernel of \(P\twoheadrightarrow U\). This conclusion does not assume that \(\Gamma\) or \(K_0\) is residually \(p\).

The precise needed analytic input is [Lubotzky–Mann, *Powerful p-Groups. II. p-Adic Analytic Groups*, J. Algebra 105 (1987), 506–515, Theorem 3.2 and Corollary 3.3, printed p.511 / PDF p.6](https://www.math.uni-bielefeld.de/~baumeist/sommerschule/powerfulMann.pdf#page=6). The theorem states that for a finitely generated pro-\(p\) group \(G\) the normal-open-subgroup limit of the minimal generator count \(d(H)\), directed by reverse inclusion, exists (possibly infinity), and is finite exactly when \(G\) is analytic. Corollary 3.3 identifies that limit for \(G\) and any finite-index subgroup. Apply to \(P_0\le P\): \(P_0\) is nonanalytic, and its **normal** open-subgroup generator limit is infinity. No claim about the limit along arbitrary nonnormal open subgroups is needed.

Inductively \(K_j\) is a finitely generated characteristic subgroup of \(K_0\) of \(p\)-power index: finite index gives finite generation, and the kernel of the maximal elementary abelian \(p\)-quotient is characteristic, of finite \(p\)-power index. Since \(K_0\) is normal in \(\pi_1(M)\), every \(K_j\) is normal there, so these are actual finite connected regular covering spaces. By the core argument above, each \(\widehat{K_j}_p\) is the open subgroup \(P_j=\overline{K_j}\le P_0\), and
\[
 P_{j+1}=\Phi(P_j):=\overline{[P_j,P_j]P_j^p}.
\]
This follows either by continuity and density, or by the exact correspondence of all continuous and discrete \(\mathbf F_p\)-characters in the two completions. In particular \(d(P_j)=\dim_{\mathbf F_p}H^1(V_j;\mathbf F_p)\). Each \(P_j\) is infinite since it is open in infinite \(P_0\), so its finite Frattini quotient is nonzero and every degree is \(>1\).

For cofinality take any open normal \(A\lhd P_0\) with finite \(p\)-group quotient. The image of each \(P_{j+1}\) under the quotient map is the Frattini subgroup of the image of \(P_j\), since a surjection commutes with taking generated powers and commutators. Iteration eventually becomes trivial in a finite \(p\)-group (each nontrivial group has a maximal subgroup of index \(p\)). Thus some \(P_j\subseteq A\), proving this genuine characteristic tower cofinal among the normal open subgroups. The exact Lubotzky–Mann limit theorem therefore gives \(d(P_j)\to\infty\), as stated.

For example, any supplied actual \(Q\) containing \(\operatorname{PSL}_2(\mathbf F_{p^f})\), \(f\ge5\), contains the upper-unipotent additive subgroup \(C_p^f\); the central quotient is injective on it, including \(p=2\). The conclusion holds for its supplied actual \(V\to M\), not because an abstract finite field group is known to occur as a quotient of every homology sphere. No crypto, knot recognition, actual surgery or arbitrary quotient occurrence is being asserted.