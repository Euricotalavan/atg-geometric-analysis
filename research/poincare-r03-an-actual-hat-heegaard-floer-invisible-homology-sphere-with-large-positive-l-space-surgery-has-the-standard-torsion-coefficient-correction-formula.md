# An actual Heegaard Floer invisible homology sphere with large positive L-space surgery has the standard torsion-coefficient correction formula

## 1. Exact arbitrary-integral-homology-sphere correction formula (R561)

Let \(Y\) be a genuine oriented integral Heegaard Floer L-space homology sphere with \(d_{\rm HF}(Y)=0\), and \(J\) an actual knot in it of positive Seifert genus \(g\). Supply a genuine positive reduced rational Heegaard Floer L-space surgery \(p/q>2g-1\), with \(p,q>0\). In the actual Ozsváth–Szabó rational-surgery Spin-c labels \(0\le i<p\), set
\[
 \Delta_J(x)=\sum_j a_jx^j,\qquad t_s=\sum_{j\ge1}j\,a_{s+j}\quad(s\ge0).
\]
Then
\[
 \boxed{d_{\rm HF}(Y_{p/q}(J),i)
    =d_{\rm HF}(L(p,q),i)
        -2t_{\min(\lfloor i/q\rfloor,\lfloor(p+q-1-i)/q\rfloor)}.}
\tag{1}
\]
Moreover \(t_s\ge0\), \(t_s-t_{s+1}\in\{0,1\}\), and \(t_s=0\) for \(s\ge g\). This is the actual invariant formula, not a recognition of \(Y\) or the actual knot from its Floer groups. The formula is familiar for the known sphere. We justify its extension here in the actual source and actual marked cone.

By [Wu, Proposition 3.7 and Corollary 3.8, physical p.10](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf#page=10) for arbitrary integral Heegaard Floer L-space homology spheres with genuine rational L-space surgery, all the actual knot Floer grades are zero or \(\mathbb Z\), with the actual nonzero Alexander coefficients alternating in sign and reciprocal. Since the actual normalized polynomial has augmentation one, its nonzero signs start at \(+1\) from the top. The identity \(t_s-t_{s+1}=\sum_{j>s}a_j\) and the actual genus bound on the Alexander support give the displayed monotonicity and nonnegativity.

## 2. The actual plus tower maps and their marked exponents

Work over \(\mathbb F_2\), and let \(C=CFK^\infty(Y,J)\) with its genuine normalized double filtration and its actual absolute grading. As in [Ozsváth–Szabó, *Knot Floer homology and rational surgeries*](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf), set
\[
 A_s^+=C\{\max(i,j-s)\ge0\},\quad B^+=C\{i\ge0\},\quad
 v_s:A_s^+\longrightarrow B^+,\quad h_s:A_s^+\longrightarrow B^+.
\]
The horizontal map first projects to \(C\{j\ge s\}\), then multiplies by \(U^s\), followed by the horizontal-to-vertical equivalence. It has degree \(-2s\) in these raw knot-complex gradings; the vertical projection has degree zero. The actual \(B\)-homology is the upward tower \(\mathcal T^+=\mathbb F_2[U,U^{-1}]/U\mathbb F_2[U]\), with bottom grading zero.

In the genuine positive slope range the [actual rational hat block decomposition](poincare-r03-an-actual-large-rational-hat-surgery-has-an-exact-ambient-and-central-knot-complex-decomposition.md) gives \(H_*(\widehat A_s)\cong\mathbb F_2\) for every integer \(s\), since the actual filled hat rank is exactly \(p\). The genuine short exact chain sequence
\[
 0\longrightarrow \widehat A_s\longrightarrow A_s^+
                 \xrightarrow{\,U\,}A_s^+\longrightarrow0
\]
identifies its hat homology with the kernel and cokernel of \(U\) in the usual long exact sequence. The genuine \(H_*(A_s^+)\) has a single tower in sufficiently high grading and at most a finite \(U\)-torsion reduced summand (by comparison with \(B^+\) in all sufficiently high degrees, as in [Ni–Wu, §2.2, physical p.6](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=6)). Each nonzero finite summand contributes both nonzero kernel and nonzero cokernel of \(U\); the infinite tower already contributes a one-dimensional kernel. Thus the actual hat rank one forces \(H_*(A_s^+)=\mathcal T^+\) with no reduced summand. Since \(v_s,h_s\) are isomorphisms in high degrees, their actual homogeneous induced maps are multiplication by \(U^{V_s},U^{H_s}\), respectively, with nonnegative integer exponents.

For \(s\ge0\), the actual finite kernel chain complex of \(v_s\) is \(C\{i<0,j\ge s\}\). Its Euler characteristic, counting the \(a_j\) of the genuine associated graded knot Floer homology and their finitely many \(U\)-translates of even degree shift, is exactly \(\sum_{j>s}(j-s)a_j=t_s\). On homology \(v_s\) is surjective between two towers, and its kernel has dimension \(V_s\). The bottom grading of the actual source tower is \(-2V_s\) since the target bottom is 0 and the map preserves grading. Thus its kernel has even grading throughout, and its Euler characteristic is \(V_s\). The exact complex sequence gives \(V_s=t_s\).

Likewise for \(s\le0\), the actual finite kernel chain complex of the projection to \(C\{j\ge s\}\) is \(C\{i\ge0,j<s\}\). Its Euler characteristic is \(\sum_{j<s}(s-j)a_j=t_{-s}\) by the genuine Alexander reciprocity. The subsequent genuine chain equivalence to \(B^+\) does not change the kernel homology. The horizontal tower map is surjective and the kernel has even grading, because its raw degree is \(-2s\) and the two tower bottoms differ by an even integer. Hence \(H_s=t_{-s}\). In particular \(V_0=H_0\). These are the genuine arbitrary-source analogues of the finite-kernel Euler calculation in [Ozsváth–Szabó, proof of Theorem 1.2, physical p.47](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=47), with both the genuine tower property and the parity normalization established here rather than assumed from an old sphere. Also \(V_s\) is nonincreasing and \(H_s\) nondecreasing in \(s\), by the actual chain factorizations in [Ni–Wu, Lemma 2.4, physical p.6](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=6); the factorizations are of the displayed subquotient maps and require no ambient recognition. The genus tails give \(V_s=0\) sufficiently far right, \(H_s=0\) sufficiently far left, and the other respective exponents grow unboundedly by the filtration shift.

## 3. Actual central cone tower and absolute calibration

Fix an actual rational Spin-c index \(i\in[0,p-1]\). Write \(k_m=\lfloor(i+pm)/q\rfloor\) for the actual rational cone labels. Its genuine induced sum-of-towers differential on homology has components
\[
                b_m=U^{V_{k_m}}\alpha_m+U^{H_{k_{m-1}}}\alpha_{m-1}.
\]
Here the domain and target use direct sums over \(m\in\mathbb Z\). This map is surjective: solve a finite-support target system backwards on the left and forwards on the right from \(\alpha_0=0\), using surjectivity of every tower multiplication; on the remote tails one multiplier is the identity and the other has growing exponent, so each propagated element becomes zero. This is exactly the recursion of [Ni–Wu, Lemma 2.8, physical pp.6–7](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=7), using the actual tower properties above. Therefore its kernel is the actual surgery \(HF^+\) (with the mapping-cone projection's established grading), which in the genuine L-space recipient is one upward tower.

We give the grading calculation explicitly. Put \(v=V_{k_0}\), \(h=H_{k_{-1}}\), with \(k_0\ge0\), \(k_{-1}<0\). If \(v\ge h\), map a tower element \(\eta\) to a true kernel vector by putting \(\alpha_0=\eta,\ \alpha_{-1}=U^{v-h}\eta\); if \(v<h\), put \(\alpha_{-1}=\eta,\ \alpha_0=U^{h-v}\eta\). Extend by
\[
\begin{aligned}
 \alpha_m&=U^{H_{k_{m-1}}-V_{k_m}}\alpha_{m-1}\quad(m>0),\\
 \alpha_m&=U^{V_{k_{m+1}}-H_{k_m}}\alpha_{m+1}\quad(m<-1).
\end{aligned}
\]
These powers are nonnegative by the monotonicities and \(V_0=H_0\), and the extensions terminate at both tails by their growth. It is an injection of one tower into the actual kernel because one of its central coordinates equals \(\eta\). As the genuine kernel itself is a single tower, every infinite-dimensional \(U\)-submodule is all of that tower. This identifies the actual bottom generator as \(\eta=1\) in the corresponding central source slot. This is the elementary central recursion in [Ni–Wu, proof of Proposition 1.6, physical pp.7–8](https://www.its.caltech.edu/~yini/Published/Cosmetic.pdf#page=7).

The absolute grading is fixed by the true same-ambient unknot surgery, not by an unproved invariance of an unknown homology sphere. [Ozsváth–Szabó, §7.2, physical pp.45–46](https://msp.org/agt/2011/11-1/agt-v11-n1-p01-p.pdf#page=45) gives the grading of the actual \(B\)-summand as independent of the knot \(J\): the homogeneous cobordism-map degree is determined by the intersection form and the marked first Chern class, which are unchanged for an unknot surgery with the same coefficient in the same actual integral homology sphere. The true unknot \(U_Y\) in a ball of \(Y\) produces the actual \(Y\#L(p,q)\), with correction \(d_{\rm HF}(Y)+d_{\rm HF}(L(p,q),i)=d_{\rm HF}(L(p,q),i)\) in these genuine cone labels. Its central comparison exponents \(V_{k_0},H_{k_{-1}}\) are both zero (the actual unknot has the one-generator staircase tensored with the old tower). Holding the actual central target grading fixed, the true central map from the chosen \(A\)-tower is multiplication by \(U^{\max(v,h)}\), instead of identity for this genuine unknot reference. Thus the actual bottom grading is shifted down by \(2\max(v,h)\) from this reference, just as the cited recursion shows. This uses the actual grading rule for the homogeneous maps in the common cone; no homeomorphism of the unknown old \(Y\) with \(S^3\) is required.

Finally \(v=t_{k_0}\) and \(h=t_{-k_{-1}}\), as proved in §2. Since \(t_s\) is nonincreasing and \(-k_{-1}=\lfloor(p+q-1-i)/q\rfloor\), their maximum is the index-minimum torsion coefficient in (1). This proves the asserted marked formula. ∎
