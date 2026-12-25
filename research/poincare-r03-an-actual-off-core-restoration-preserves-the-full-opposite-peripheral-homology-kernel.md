# An actual off-core restoration preserves the full opposite peripheral homology kernel

Supply a closed oriented comparison manifold \(Z\) with a specified actual embedded core \(\mu\) and a true restoring surgery slope meeting its meridian once. Suppose \(N\subset Z\) is an actual connected compact submanifold with one separating torus boundary \(T\), and write \(E=\overline{Z\setminus N}\) for its actual connected exterior. Supply a genuine closed oriented surface \(F\subset\operatorname{int}E\) whose algebraic intersection with the specified \(\mu\) is \(1\), after orienting the core. In particular this hypothesis tracks the actual old closed surface, not a homology sphere surgery on an unspecified core.

For every actual isotopic representative of \(\mu\) missing \(T\), that representative is on the \(E\)-side. After performing the genuinely transported restoring surgery there, write \(E^\ast\) for the actual restored complement of the same \(N\), with its unchanged boundary \(T\). Then
\[
 H_1(E^\ast;\mathbb Z)\ \cong\ H_1(E;\mathbb Z)/\langle[\mu_E]\rangle,\qquad
 \ker\!\bigl(H_1(T;\mathbb Z)\to H_1(E^\ast;\mathbb Z)\bigr)
 =
 \ker\!\bigl(H_1(T;\mathbb Z)\to H_1(E;\mathbb Z)\bigr).                        \tag{1}
\]
The first relation uses the class of the actual representative on the \(E\)-side. That class need not be identified independently of the chosen isotopy; the equality of full integral peripheral kernels is independent of this choice. In particular if \(N\) has injected boundary and the actual restored closed group is finite, the true opposite compression slope is the primitive generator of the **already fixed** original exterior kernel in (1), not just an unspecified homology-sphere cap. The same true cap group must be trivial if the restored group is trivial. No core-avoidance isotope is asserted to exist.

## 1. The genuine drilled pair and the marked reverse slope

An embedded representative missing the actual separating \(T\) is wholly in one side. It cannot be inside \(N\), since the actual \(F\) is disjoint from \(N\) and its algebraic intersection \(1\) is unchanged by the ambient core isotopy. Orient the representative coherently with the specified core, and choose its true tube inside \(\operatorname{int}E\), transporting the old restoring slope. Set \(W=E\setminus\operatorname{int}\nu\mu_E\). Excision through the true torus collar identifies the relative classes
\[
 H_2(E,W;\mathbb Z)=\mathbb Z[\text{actual meridian disk}],\qquad
 H_1(E,W;\mathbb Z)=0
\]
with those of the actual solid torus relative to its whole boundary. The map \(H_2(E)\to H_2(E,W)\) sends the genuine \([F]\) to the signed intersection of \(F\) with the actual core, times the indicated meridian disk. This is seen by making \(F\) transverse to the core and restricting to the small real tube at the signed crossings. It is therefore onto. The pair exact sequence gives the natural isomorphism \(H_1(W)\to H_1(E)\), fixing all classes of the untouched \(T\).

In these groups the meridian of the real drilled tube vanishes, and any longitude of that tube maps to \([\mu_E]\) up to orientation. The true restoring slope has distance one from the meridian; it thus has longitude coefficient \(\pm1\) in *any* genuine meridian-longitude basis. Its homology image under the displayed isomorphism is exactly \(\pm[\mu_E]\). Filling that actual slope imposes its single class in \(H_1(W)\): in the Mayer–Vietoris presentation the complementary peripheral generator eliminates the new solid-torus generator. This gives the first identity in (1), with the map from \(H_1(T)\) equal to the old map followed by the indicated quotient.

## 2. The unchanged kernel fixes the real compression cap

The genuine oriented \(F\) defines \(\chi:H_1(E;\mathbb Z)\to\mathbb Z\) by algebraic intersection. Its value on \([\mu_E]\) is \(1\); it vanishes on the entire peripheral image from \(T\) because \(F\) is closed and disjoint from that torus. Consequently the image of \(H_1(T)\) intersects \(\langle[\mu_E]\rangle\) only in zero, including with integral torsion allowed in \(H_1(E)\). This proves the second identity in (1). It uses the actual \(F\)-class, not merely the existence of a rational class dual to the core.

If the genuine restored \(\pi_1\) is finite and \(T\) injects on its \(N\)-side, it fails to inject on the \(E^\ast\)-side, by van Kampen and amalgam normal form. The Loop Theorem gives an actual opposite-side compressing disk whose primitive rim belongs to the right kernel in (1). That kernel has rational rank one: the standard half-lives-half-dies argument for the single actual torus boundary follows from the pair sequence and Poincaré–Lefschetz duality (the boundary kernel is its own intersection annihilator). For precision, the integral kernel is a subgroup of a rank-one primitive lattice, and containing the actual primitive disk rim forces equality with that lattice. Thus this primitive unoriented slope is uniquely given by the original \(E\)-kernel. Attaching a real disk 2-handle to \(N\) and capping the resulting genuine sphere gives the actual Dehn filling of \(N\) at that slope. Cutting and capping the two sides of that separating sphere gives the connected-sum free product; the actual cap group embeds in the restored group. If the latter is an integral homology sphere, the cap is one as well by the same sphere-cut homology sum. None of this identifies the restored manifold without the corresponding actual cap and, where needed, independent information on the other side.