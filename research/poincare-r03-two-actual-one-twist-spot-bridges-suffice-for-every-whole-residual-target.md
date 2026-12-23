# Two actual one-twist spot bridges suffice for every whole residual target

Fix a genuine handlebody \(A\) of genus \(g\ge2\), an actual nonseparating meridian \(a\), and one genuine separating spot bridge \(e_0\) for its two spots. Let \(R_0\) be the actual once-spotted residual carrier and fix a nonseparating genuine residual disk rim \(s\subset R_0\) off its spot. There are **two fixed** actual bridge charts \((e_0,R_0)\), \((e_1,R_1)\), both containing the same actual \(s\) in their residual carrier, with \(i(e_0,e_1)=4\). For every pants vertex \(Q\) on the original level, some \(j\in\{0,1\}\) satisfies
\[
                   d_{R_j}(P,Q)\le C_g
\]
for every genuine \(A\)-meridional pants completion \(P\) containing \(a,e_j,s\). Here \(C_g\) depends only on the genus. The two charts are chosen before \(Q\); there is at most one power of one physical spot move, not a large twist depending on \(Q\). This estimate is for the **whole chosen** residual only and does not bound the proper domains inside it or demand that the old and new residuals are simultaneously close to the target. The two-residual Behrstock argument was independently suggested by the moving-bridge author.

## 1. Both physical charts and one common landmark

Use the actual band from the fixed \(s\) to exactly one of the two \(a\)-spots in [the moving-bridge construction, §1](poincare-r03-a-moving-actual-spot-bridge-can-match-its-whole-residual-carrier-to-a-fixed-target.md) and [its fixed-chart band proof, §1](poincare-r03-a-fixed-actual-spot-bridge-can-force-large-residual-cost-even-under-sphere-remarking.md). Its third actual rim \(c\) is disjoint from \(s\) and crosses \(e_0\) exactly twice in minimal position: its true return on \(R_0\) reads the essential \(s\), and the other return separates the real spots and stays essential after restoring the \(a\)-handle. The actual \(A\)-extension \(u=T_cT_s^{-1}\) fixes both \(a\) and \(s\) as curves. After the two spots are capped, its twist curves bound the same physical annulus, which is why the extension really exists on the cut \(A\); it restores the same \(a\)-handle with the actual spots fixed. Set
\[
                   e_1=u(e_0),\qquad R_1=u(R_0).
\]
These are the actual transported separating \(A\)-disk rim and carrier. In particular \(s\) is genuinely essential and nonperipheral in both carriers. Since the original \(e_0\) is disjoint from \(s\), its image has curve class \(T_c(e_0)\). The physical intersection formula for a Dehn twist [Farb–Margalit, Proposition 3.2, printed p. 69 / PDF p. 86](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=86) gives \(i(e_1,e_0)=i(c,e_0)^2=4\), and \(i(c,e_1)=i(c,e_0)=2\). Thus \(R_0,R_1\) overlap (their essential boundaries meet). For each \(j\), both the other boundary \(e_{1-j}\) and \(c\) have nonempty nonannular projection to \(R_j\): they cross its boundary essentially, hence supply essential actual cut arcs in \(R_j\). The argument includes the once-holed-torus case when \(g=2\).

The two landmarks in \(R_j\) are uniformly comparable:
\[
                       d_{R_j}(e_{1-j},s)\le L_g\qquad (j=0,1).
\]
Indeed, \(d_{R_j}(c,s)\) is bounded by the standard disjoint-multicurve projection diameter, because \(c,s\) are disjoint and both project. Also \(d_{R_j}(e_{1-j},c)\) is uniformly bounded. One can see the latter without any large-intersection estimate: the original triple \((e_0,e_1,c)\) is in pairwise minimal position with precisely eight crossings in total. Take a transverse generic minimal representative of each pair simultaneously by perturbing simple geodesics in balls about any triple points. Its finite oriented ribbon graph, the ordered actual curve labels, and the genera and boundary gluings of its complementary components determine its simultaneous surface-homeomorphism type. There are finitely many possibilities at fixed genus, including the choice of side \(R_j\) of \(e_j\). Each nonempty projected pair has finite diameter in the connected curve graph of \(R_j\), with the Farey convention in complexity one. Equivariance and the triangle inequality prove the asserted \(L_g\).

## 2. One of the two whole residual coefficients is uniformly small

Choose a clean marking whose base is \(Q\). Its nonannular projections are those of this actual base, and both residual projections are nonempty since \(Q\) is a full pants system and both residuals have positive complexity. Apply [Clay–Leininger–Mangahas, Proposition 3.5, PDF p. 10](https://arxiv.org/pdf/1007.1129#page=10) to the two overlapping domains:
\[
 d_{R_0}(Q,e_1)\ge10\quad\Longrightarrow\quad d_{R_1}(Q,e_0)\le4 .
\]
If the left side is below \(10\), use \(j=0\); otherwise use \(j=1\). In either case the genuine comparison from §1 gives \(d_{R_j}(Q,s)\le 10+L_g\). The cuffs \(a,e_j,s\) bound a true disjoint \(A\)-disk system, by construction and transport; they extend to actual \(A\)-meridional pants by the usual completion in the cut handlebodies. The projection of any such \(P\) contains \(s\), and its diameter is at most the standard disjoint-multicurve projection bound (or the elementary nonannular collar-surgery bound). The triangle inequality proves the theorem with one additional absolute constant. Neither original bank nor the target is re-marked, and this proves no claim for arbitrary pairs of retained complementary domains.
