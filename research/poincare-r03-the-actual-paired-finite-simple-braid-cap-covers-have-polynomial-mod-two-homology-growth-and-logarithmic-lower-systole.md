# The actual paired finite-simple braid-cap covers have polynomial mod-two homology growth and logarithmic lower systole

**R627 — genuine fixed-parent quantitative derivative.** Fix an actual sufficiently long compatible reciprocal hyperbolic triple \(X_q,Y_q,Q_q\) of a single actual all-three-hyperbolic zero-linking odd-prime braid axis as in the [actual paired finite-simple covering theorem](poincare-r03-the-actual-long-zero-linking-braid-caps-have-paired-finite-simple-ordinary-covers-with-unbounded-marked-branch-winding-and-component-count.md), current 07:44:00.153004Z. In that theorem the branch of the actual \(X_q\to Q_q\) double is precisely the singleton elevation \(J_q\) of the lower knot relative to the irregular threefold map. For cofinite actual good finite places \(v\) of the invariant trace field \(k\) of this **one fixed** \(Q_q\), write \(s_v=|\mathbb F_v|\), \(H_v={\rm PSL}_2(\mathbb F_v)\) and use the actual paired connected ordinary regular finite covers \(\widetilde Q_v,\widetilde X_v\) of respective degree \(|H_v|\) over those fixed old caps.

There are constants \(c>0,C\), depending on this fixed actual \(Q_q\) and its holonomy, but **not** on \(v\), such that
\[
\begin{split}
 b_1(\widetilde X_v;\mathbb F_2)&\ \ge\
       \frac{s_v(s_v-1)}{\gcd(2,s_v-1)}-1
       \ \ge\ \frac14\left(\frac{\operatorname{Vol}(\widetilde X_v)}
                                      {\operatorname{Vol}(X_q)}\right)^{2/3}-1,\\
 \operatorname{sys}(\widetilde Q_v)&\ \ge\ c\log s_v-C .
\end{split}
\tag{1}
\]
Here the systole is the length of the shortest noncontractible closed geodesic for the pulled-back actual complete hyperbolic metric. In particular the actual upper cover exhibits unbounded mod-two homology with a positive polynomial-in-volume lower bound, while the companion ordinary lower cover has injectivity radius tending uniformly to infinity. The lower systole bound does not assert any analogous increase in the upper systole, since its ordinary covering character factors through a genuine branched quotient homomorphism, not a faithful representation of \(X_q\). There is no assertion that either lower or upper cover has positive rational Betti number. If the supplied particular upper cover has \(b_1(\widetilde X_v;\mathbb Q)=0\), its actual finite integral first homology has order at least \(2^{b-1}\), where \(b=|H_v|/\operatorname{ord}(\rho_v(J_q))\). No rational-homology or torsion-growth occurrence assumption is imposed to prove (1).

## 1. True branch link and mod-two ranks

Use the actual pullback double involution on \(\widetilde X_v\), commuting with its actual \(H_v\)-deck group, furnished by the paired-cover theorem. Its fixed locus is the full lift of the actual branch \(J_q\); specifically it consists of
\[
             b=\frac{|H_v|}{\operatorname{ord}(\rho_v(J_q))}
\]
embedded circles, by its genuine local double normal disk charts and the ordinary monodromy cycles of the true singleton knot in \(\widetilde Q_v\). This is the actual fixed locus, not an estimate on possible extra components. The classical compact-manifold Smith inequality for a genuine involution gives the inequality of total mod-two Betti numbers of its fixed set and of \(\widetilde X_v\) (the local charts are genuine and may be equivariantly triangulated). The fixed set total is \(2b\). For the connected closed oriented upper ordinary 3-manifold the total is \(2+2 b_1(\widetilde X_v;\mathbb F_2)\) by Poincaré duality. Thus its first mod-two Betti number is at least \(b-1\).

The verified actual paired-cover theorem gives \(b\ge s_v(s_v-1)/\gcd(2,s_v-1)\), from the elementary bound on projective element order in the **same** actual simple residue group. This proves the first displayed estimate in (1). For \(s_v\ge2\), this last bound on \(b\) is at least \(s_v^2/4\); and \(|H_v|=s_v(s_v^2-1)/\gcd(2,s_v-1)\le s_v^3\). The actual upper cover is ordinary and has degree \(|H_v|\), so \(\operatorname{Vol}(\widetilde X_v)=|H_v|\operatorname{Vol}(X_q)\), proving the second inequality. If the upper cover has rational first Betti number zero, its integral first homology is finite and its quotient modulo two has dimension \(b_1(\widetilde X_v;\mathbb F_2)\) by the integral universal coefficient theorem. Hence its order is divisible by \(2^{b_1(\widetilde X_v;\mathbb F_2)}\), giving the stated conditional torsion estimate. These estimates use no assumption about the unknown mod-two homology of \(\widetilde Q_v\).

## 2. Exact matrix-height lower bound in the genuine fixed lower holonomy

Let \(\Gamma=\pi_1(Q_q)\), acting as its actual torsion-free cocompact hyperbolic lattice on \(\mathbb H^3\). By the [actual finite-simple approximation proof](poincare-r03-a-genuine-hyperbolic-zero-linking-irregular-braid-axis-gives-finite-simple-marked-approximations-through-actual-reciprocal-source-caps.md), it has the actual unique faithful determinant-one holonomy lift into its actual invariant quaternion algebra \(A/k\): its squared subgroup is the whole lifted perfect group, so no enlarged trace field is needed. Write this lift as \(g\mapsto a_g\in A^\times\) of reduced norm one, and fix a \(k\)-basis \(e_0=1,e_1,e_2,e_3\) of that actual algebra. The cofinite finite places used in that proof admit the full good reduction of this actual algebra and its norm-one lifted group. After excluding finitely many additional places we may take the reduction of these particular basis elements to be an actual basis of \(M_2(\mathbb F_v)\) in the good reduction chart: an order lattice from that proof and the chosen basis become identical free lattices locally away from finitely many prime divisors of their two change-of-basis matrices and their Gram determinants. In particular a scalar residue has zero coordinates on the three reduced noncentral basis elements. No single common integral basis at every prime is being asserted.

Choose a compactness radius \(R>0\) in this one actual cocompact lattice: every point of \(\mathbb H^3\) has distance at most \(R\) from an orbit point of a fixed \(o\). Discreteness and properness make
\[
                 \mathcal S=\{g\in\Gamma:\ d(o,go)\le2R+1\}
\]
a finite symmetric set. This set generates \(\Gamma\); indeed a geodesic from \(o\) to \(go\) can be divided into \(\lceil d(o,go)\rceil\) segments of length at most one. At each intermediate division point choose an orbit point within \(R\), using the exact endpoints \(o,go\). Consecutive chosen orbit points differ by a translate of an element in the indicated set, so \(g\) is a product of at most \(\lceil d(o,go)\rceil\) such actual group elements. For a nonidentity element \(g\) let \(L\ge1\) be its word length in this fixed set.

There is a positive integer \(D\) such that \(D\) times each multiplication structure constant of \(A\) in the chosen basis and \(D\) times each coordinate of the finitely many \(a_s\), \(s\in\mathcal S\), lie in the ring of integers \(\mathcal O_k\). Discard the finitely many finite places dividing \(D\). A product of \(L\) generator lifts then has every coordinate in \(D^{-2L}\mathcal O_k\): for length one this holds, and multiplying by one generator incorporates at most one further factor \(D^{-1}\) from its coordinates and one \(D^{-1}\) from the multiplication constants. This states exactly the polynomial ring arithmetic of the genuine algebra, not arithmeticity of the real lattice.

For all embeddings \(\iota:k\hookrightarrow\mathbb C\) the absolute values of structure constants and generator coordinates have a common finite bound \(A_0\ge1\). In a product in a four-element algebra basis each resulting coordinate is a sum of at most \(16\) products of two coordinates and one structure constant. Thus an induction, simultaneously at every embedding, gives a uniform bound \(|\iota(c_j(g))|\le (16A_0^2+ A_0)^L\) on each of the coordinates \(c_j(g)\) of the word product \(a_g\). Choose a fixed real \(B>1\) at least \(D^2(16A_0^2+A_0)\).

Suppose \(g\ne1\) lies in the actual kernel of the projective residue epimorphism \(\rho_v\). Since the given holonomy is faithful projectively, \(a_g\) is not scalar in \(A\), so one of \(c_1(g),c_2(g),c_3(g)\) is nonzero. Because \(g\) is trivial in the projective residue map, that very coordinate reduces to zero in the good local basis specified above. Its cleared algebraic integer \(\alpha=D^{2L}c_j(g)\) is therefore nonzero and is divisible by the actual prime ideal \(v\) (the excluded denominator is a unit there). Its nonzero integral absolute field norm is a multiple of the actual residue cardinality \(s_v=[\mathcal O_k:v]\), and all its Archimedean absolute conjugates are at most \(B^L\) by the preceding bound. Consequently
\[
                  s_v\ \le\ |N_{k/\mathbb Q}\alpha|
                                      \ \le\ B^{[k:\mathbb Q]L}.
\tag{2}
\]
This controls every actual nonidentity element of the projective kernel, not only one marked branch word.

For the genuine closed geodesic of the lower cover associated to any such \(g\), let \(\ell(g)\) be its translation length. Move some point of its actual invariant axis to within \(R\) of \(o\) by conjugating \(g\) by an element of the actual cocompact \(\Gamma\). This new conjugate \(g'\ne1\) remains in the projective kernel because it is normal. Its displacement at \(o\) is at most \(\ell(g)+2R\), by following the short path to the carried axis, its translation, and the translated short path back. The preceding geodesic subdivision now gives \(L(g')\le \ell(g)+2R+1\). Use (2) on \(g'\) to obtain
\[
         \ell(g)\ge \frac{\log s_v}{[k:\mathbb Q]\log B}-2R-1 .
\]
Minimizing over all actual closed geodesics of the cover proves the second estimate of (1), with \(c=([k:\mathbb Q]\log B)^{-1}\), \(C=2R+1\). These are honest constants for the one fixed cocompact base; there is no uniformity in varying \(q\). Since there are finitely many finite places of bounded residue cardinality in the fixed number field, the systoles and hence their global injectivity radii (half the systole) tend to infinity outside finite sets. The height argument only requires cofinite good places and the fixed actual faithful arithmetic-coordinate description, not an arithmetic hyperbolic lattice or a uniform archimedean bound over different filled sources. Nothing here identifies the original simply connected source with any actual nonzero reciprocal cap. \(\square\)
