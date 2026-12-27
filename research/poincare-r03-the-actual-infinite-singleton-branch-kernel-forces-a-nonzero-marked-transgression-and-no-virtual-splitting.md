# The actual infinite singleton-branch kernel forces a nonzero marked transgression and no virtual splitting

**R628 — genuine homological obstruction in one fixed hyperbolic paired-cap tower.** Retain the actual sufficiently long fixed-\(q\) hyperbolic integral homology spheres \(X_q,Q_q\), their true twofold branch map \(f_q:X_q\to Q_q\) with genuine singleton branch \(J_q\) (relative to the irregular cover of the known sphere), and the genuine surjection
\[
1\longrightarrow N\longrightarrow G=\pi_1(X_q)
 \xrightarrow{f_{q*}}\Gamma=\pi_1(Q_q)\longrightarrow1.
\]
Use the [actual infinite branched kernel module theorem](poincare-r03-the-actual-infinite-branched-pullback-kernel-has-mod-two-first-homology-exactly-the-singleton-line-augmentation-module.md). With \(F=\mathbb F_2\), \(C=\langle j\rangle\cong\mathbb Z\) the genuine based branch subgroup, \(P=F[\Gamma/C]\) and \(A=\ker(P\to F)\), it gives \(H_1(N;F)=A\) equivariantly, \(H_i(N;F)=0\) for \(i\ge2\).

The actual \(\Gamma\)-module has homology
\[
 H_i(\Gamma;A)\cong
 \begin{cases}
 F &i=1,2,\\
 0 &i=0\text{ or } i\ge3 .
 \end{cases}
\]
In the genuine Lyndon–Hochschild–Serre homology spectral sequence, the transgression \(d^2_{3,0}:H_3(\Gamma;F)\to H_1(\Gamma;A)\) is an isomorphism. In fact for any finite-index subgroup \(U\le\Gamma\), set \(G_U=f_{q*}^{-1}(U)\); the actual restricted extension
\(1\to N\to G_U\to U\to1\)
has nonzero (injective) \(d^2_{3,0}:H_3(U;F)\to H_1(U;A)\). In particular the original extension and every such finite-index restriction are nonsplit. No freeness of the kernel, splitting after an arbitrary infinite-index restriction, or assertion about a general simply connected source is made.

More precisely let \(Q_U\to Q_q\) be the actual finite ordinary covering corresponding to \(U\), and \(X_U\to Q_U\) the actual connected ordinary pullback branched double. Write \(b\) for the number of genuine inverse singleton branch components, \(\alpha=\dim_F H_1(Q_U;F)\), and \(r\) for the rank of the span of the actual component classes in \(H_1(Q_U;F)\). Then
\[
\begin{aligned}
 \dim H_0(U;A)&=\alpha+b-1-r,\\
 \dim H_1(U;A)&=\alpha+b-r,\\
 \dim H_2(U;A)&=1,\qquad H_i(U;A)=0\quad(i\ge3).
\end{aligned}
\]
The first-row restriction has exact sequence
\[
 H_2(Q_U;F)\xrightarrow{d^2_{2,0}}H_0(U;A)
 \longrightarrow H_1(X_U;F)\xrightarrow{f_{U*}}H_1(Q_U;F)\longrightarrow0.
\]
In particular \(\dim H_1(X_U;F)=2\alpha+b-1-r-\operatorname{rank}d^2_{2,0}\). We do not claim that this rank is determined by the branch class rank alone.

## 1. Actual permutation module and Shapiro calculation

The genuine branch subgroup \(C\) is infinite cyclic because the carried singleton word \(j\) has infinite order in the actual hyperbolic lower manifold, as proved in the marked paired-cover theorem. Its coset module is the induced trivial module \(P=\operatorname{Ind}_C^\Gamma F\), with direct-sum (finite-support) convention. Restrict it to \(U\). The orbits of the \(U\)-action on \(\Gamma/C\) are precisely the actual lifted branch components in \(Q_U\), because the \(\Gamma\)-equivariant universal inverse of \(J_q\) consists of those lines. If \(g_iC\) is a representative of an orbit, its stabilizer is \(C_i=U\cap g_i Cg_i^{-1}\), a finite-index infinite cyclic subgroup of \(g_iCg_i^{-1}\). The based loop generating this \(C_i\) is precisely a generator along the actual oriented lifted component, by ordinary covering classification on the genuine embedded branch circle. Thus as \(U\)-modules
\[
 P|_U=\bigoplus_{i=1}^{b}\operatorname{Ind}_{C_i}^U F.
\]
Here \(b\) is finite, at least one. Shapiro's homological lemma (Brown, *Lectures on the cohomology of groups*, author-hosted [Cornell notes, Proposition 3.3](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf), or Löh, [*Group Cohomology*, Theorem 1.7.8](https://loeh.app.uni-regensburg.de/teaching/grouphom_ss19/lecture_notes.pdf)) gives \(H_i(U;P)=F^b\) for \(i=0,1\) and zero for \(i\ge2\). The map to \(H_*(U;F)\) induced by augmentation is the sum of the actual inclusion maps \(H_*(C_i;F)\to H_*(U;F)\): in the induced module chain description this augmentation sends the coset basis to one and gives precisely the subgroup-inclusion chain map under the free-resolution Shapiro identification. Equivalently, use the actual \(U\)-free cellular covering of the branch lines, a resolution of \(P\) by their free cellular chains, and its genuine inclusion into the \(U\)-free contractible lower universal chain resolution of \(F\). On coinvariant chains this is exactly the ordinary inclusion of the actual branch circles into \(Q_U\), identifying the same maps without any arbitrary choice of subgroup generator. Consequently the degree-one map has rank \(r\) and the degree-zero map is the sum onto \(F\).

The genuine lower finite ordinary cover is closed oriented hyperbolic, hence aspherical of dimension three and with ordinary homology dimensions \(1,\alpha,\alpha,1\) over \(F\) in degrees \(0,1,2,3\) by Poincaré duality; no higher homology. Its homology is the genuine group homology of \(U\). Apply the long exact group homology sequence of the actual restricted augmentation short exact sequence \(0\to A\to P\to F\to0\):
\[
\begin{gathered}
 0\longrightarrow H_3(U;F)\longrightarrow H_2(U;A)\longrightarrow0,\\
 0\longrightarrow H_2(U;F)\longrightarrow H_1(U;A)
 \longrightarrow F^b \xrightarrow{\iota_1} H_1(U;F)
 \longrightarrow H_0(U;A)\longrightarrow F^b\xrightarrow{\sum}F\longrightarrow0.
\end{gathered}
\]
Above degree two the homology of \(A\) is zero, by the same sequence. The dimensions stated follow directly from \(\operatorname{rank}\iota_1=r\). At \(U=\Gamma\) there is just one actual branch component, and \(\alpha=r=0\) from the true homology sphere, giving the first displayed table.

## 2. Actual extension and top-degree transgression

The homology Lyndon–Hochschild–Serre spectral sequence for the actual restricted extension has \(E^2_{p,q}=H_p(U;H_q(N;F))\) and abuts to \(H_{p+q}(G_U;F)\), with the natural quotient action and natural edge maps (Löh, *Group Cohomology*, [Theorem 3.2.12 and Proposition 3.2.13, printed pp.123–125](https://loeh.app.uni-regensburg.de/teaching/grouphom_ss19/lecture_notes.pdf)). Its only nonzero possible rows are \(q=0\) (coefficients \(F\)) and \(q=1\) (coefficients \(A\)), by the exact genuine kernel theorem. Thus the only possible nonzero differentials from the second page onward are \(d^2_{p,0}:H_p(U;F)\to H_{p-2}(U;A)\). In particular \(E^\infty_{3,0}=\ker d^2_{3,0}\) sits as the image of the genuine quotient edge map \(H_3(G_U;F)\to H_3(U;F)\): this is the ordinary homology map induced by the extension projection, by naturality of the spectral sequence under the projection to the extension with trivial kernel.

The supplied actual \(G_U\) is the fundamental group of the connected ordinary upper pullback \(X_U\), a closed oriented hyperbolic ordinary cover of \(X_q\), hence aspherical. The projection to \(U\) is the actual branched degree-two map \(f_U:X_U\to Q_U\). On top mod-two homology its map is zero since its actual ordinary degree is two: a point off the branch has two genuine positive preimages. Under these aspherical identifications the group quotient edge map is exactly this map. Therefore \(E^\infty_{3,0}=0\), and \(d^2_{3,0}\) is injective with domain \(F\). For \(U=\Gamma\) the target is also \(F\) by §1, giving the exact isomorphism. If a group-theoretic section \(U\to G_U\) existed for any finite-index \(U\), functorial group homology would give a right inverse to this zero quotient map on its nonzero target \(H_3(U;F)\). This is impossible. The conclusion uses actual asphericity and true degree, not a hypothetical splitting of a homology register.

Finally the standard first-degree edge sequence is also immediate from the two-row spectral sequence: the filtration has terms \(E^\infty_{0,1}=H_0(U;A)/\operatorname{im}d^2_{2,0}\) and \(E^\infty_{1,0}=H_1(U;F)\). By naturality its second map is the actual quotient map, while the first comes from genuine kernel inclusion and coinvariants. This is precisely the displayed exact sequence. Taking dimensions using §1 proves the marked first-degree formula. No assertion about the unknown ranks of \(d^2_{2,0}\) or higher integral kernel modules is made. \(\square\)
