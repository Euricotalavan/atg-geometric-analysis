# An actual two-positive-genus knot sum with irreducible summand caps has no nonzero instanton L-space surgery over rank one

Supply the actual knot connected sum \((Y,J)=(Y_1,K_1)\#(Y_2,K_2)\) of two positive-genus knots in **irreducible closed** oriented integral homology spheres \(Y_1,Y_2\). Assume the actual exterior of \(J\) is irreducible and that \(\dim_{\mathbb C}I^\#(Y)=1\). Then no nonzero rational preferred surgery on \(J\) is an instanton L-space. The two closed summand irreducibility assumptions are explicitly retained so that the primary graded Künneth theorem is used within its stated scope. There is no assumption of SU(2)-cyclicity, a special Alexander root, or a known standard old cap. In the known sphere the corresponding instanton L-space primeness is [Li–Ye, Corollary 1.10](https://faniel.wiki/paper/SU2%20representations%20and%20a%20large%20surgery%20formula.pdf#page=4).

## 1. The actual annular cut and genuine grading normalization

The genuine summing sphere meets \(J\) twice and gives a meridional annulus in the actual exterior. Cutting along it gives the two actual exteriors \(E_i=Y_i\setminus\operatorname{int}N(K_i)\). They are irreducible: a sphere in the interior of one side bounds a ball in the actual irreducible exterior of \(J\); the ball avoids the annulus because the annulus is connected, disjoint from the sphere, and has boundary on the outside boundary of that exterior. This same ball therefore lies in the summand exterior. Each \(E_i\) has genuine incompressible boundary: it is irreducible, and a compression of its single torus boundary makes it a solid torus, giving genus zero for the actual old meridional core in the homology-sphere cap. Thus the actual summands have the required genuine positive genus and injected boundaries.

Use [Li–Ye, *SU(2) representations and a large surgery formula*, Proposition 5.15, printed pages 42–44, equation (5.5)](https://faniel.wiki/paper/SU2%20representations%20and%20a%20large%20surgery%20formula.pdf#page=42). Its hypotheses are actual irreducible rational homology spheres and irreducible exteriors on both sides, verified here since the actual closed \(Y_i\) are supplied irreducible integral homology spheres. In our integral-homology-sphere case the supplied genuine minimal-genus Seifert surface of \(J\) has one actual preferred-longitude boundary. In the proposition's proof that actual boundary is isotoped to meet each of the two parallel meridian rims once. After removing closed circle intersections as in that proof, it follows there is exactly one actual spanning arc on the annulus. Cutting along it gives one connected surface on each side, each with a single boundary of the corresponding preferred longitudinal marking. These surfaces minimize genus there: replacing one by a lower genus Seifert surface and joining by the same boundary band would make a lower genus Seifert surface for \(J\). Hence these are the actual centered Seifert gradings with \(g(J)=g_1+g_2\), \(g_i=g(K_i)\), and equation (5.5) reads
\[
 KHI(Y,J,k)\ \cong\
     \bigoplus_{i+j=k} KHI(Y_1,K_1,i)\otimes KHI(Y_2,K_2,j).
\]
Only the two adjacent sums of actual surface grades below are used, so shifting all grading origins coherently would not change the contradiction.

## 2. The actual two next-to-top summands contradict a single chain

If the supplied rank-one ambient admits a genuine nonzero rational instanton L-space surgery on \(J\), [the actual rational rank-one theorem, §§1,3](poincare-r03-a-nonzero-rational-instanton-l-space-surgery-over-rank-one-determines-the-entire-signed-rank-ray-and-alexander-threshold.md) puts every genuine Alexander-graded \(KHI(Y,J,k)\) in dimension at most one by the integral coherent chain. The nonzero rational slope is sufficient; no root-regular or representation hypothesis is being substituted.

For the actual irreducible exteriors \(E_i\), the genuine top group \(KHI(Y_i,K_i,g_i)\) is nonzero by [Baldwin–Sivek, *Instanton L-spaces and splicing*, Corollary 4.3, physical page 13](https://arxiv.org/pdf/2103.08087#page=13): the actual minimal Seifert surface cut is taut and its sutured instanton homology is the top graded group. The preceding tensor summand at \(g_1+g_2\) forces both top dimensions to be one. This implies actual fibres on both sides: cut along each of these genuine minimal Seifert surfaces; the balanced taut cut has its actual top group of rank one and \(H_2=0\), since cutting along a genuine connected surface with boundary injects \(H_2\) of the cut into that of \(E_i\) by Mayer–Vietoris, and \(H_2(E_i)=0\). The [Ghosh–Li rank-one product criterion, Theorem 1.2 and Remark 1.3, physical page 2](https://arxiv.org/pdf/1910.10842#page=2) gives a true product cut with the actual two horizontal surfaces. Glue back to obtain the genuine fibration.

By [Baldwin–Sivek, Theorem 1.7, physical page 3](https://arxiv.org/pdf/1801.07634#page=3), each true positive-genus fibre has \(KHI(Y_i,K_i,g_i-1)\ne0\). Neither actual \(Y_i\) is the excluded \(\#^{2g_i}(S^1\times S^2)\), by homology. Now the actual Künneth register at \(g_1+g_2-1\) includes two distinct direct summands:
\[
 \big(KHI(Y_1,K_1,g_1-1)\otimes KHI(Y_2,K_2,g_2)\big)
 \ \oplus\
 \big(KHI(Y_1,K_1,g_1)\otimes KHI(Y_2,K_2,g_2-1)\big).
\]
Both are nonzero. This grade has dimension at least two, contradicting the rank-one chain. The argument is genuinely about the supplied knot decomposition, not about prime factorization of an arbitrary closed homology sphere or of an arbitrary Dehn filling.
