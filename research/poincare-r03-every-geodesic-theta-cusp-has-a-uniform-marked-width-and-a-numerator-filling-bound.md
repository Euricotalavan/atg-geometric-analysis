# Every geodesic theta cusp has a uniform marked width and a numerator filling bound

Keep the [actual marked theta drill split into three geodesic two-pants blocks](poincare-r03-the-actual-marked-theta-drill-splits-geometrically-into-three-two-pants-blocks.md), with the two actual old-bank turn tests satisfied. Then for each genuine cuff cusp
\[
       r_i=\widehat{\operatorname{len}}_i(\ell_i)^{-2}\ \ge\ \frac34 .
\]
Here \(\ell_i\) is the actual primitive cuff direction and the circumferences and sector widths have the same horospherical convention as in the marked construction. In particular, for any nonempty subset \(I\) of the three cusps, consider the genuine primitive filling slopes \(p_i\mu_i+q_i\ell_i\), \(i\in I\), with all \(p_i\ne0\). The partial or complete filling is hyperbolic if
\[
       \frac43\sum_{i\in I}\frac1{p_i^2}\ \le\ \frac1{(7.5832)^2}.
\]
Uniform sufficient integer bounds on every \(|p_i|\) in the filled subset are respectively \(9,13,16\) for one, two or three filled cusps, independent of the two old banks and all meridional shears. In particular these fillings have infinite fundamental group. This is not a test excluding the actual old meridian restoration with numerator one.

## 1. A geometric lower bound in the actual annular sector

Work in the convex hyperbolic universal cover of one genuine geodesic block. Each of its geodesic-boundary lifts is a complete plane (the covering of a complete thrice-punctured geodesic surface); distinct boundary lifts are disjoint. Indeed they are distinct connected components of the inverse image of the embedded disjoint boundary surfaces of the block, and the convex universal cover is embedded in \(\mathbb H^3\). At the genuine sector put its parabolic point at infinity and let the first boundary plane have ideal boundary the extended real line. Let the second have ideal boundary \(\mathbb R+iw\) together with infinity for \(w>0\). Use a similarity so that translation by the true cuff has absolute displacement \(1\): on a fixed horosphere the ratio \(w/1\) is exactly width divided by circumference of the actual strip. A reversal of horizontal sign does not matter. Denote the translation for the first pants cuff by \(T:z\mapsto z+\sigma\), \(\sigma\in\{1,-1\}\); it is primitive because the true annular section is the quotient by that cuff subgroup with no added root.

On this same genuine geodesic pants take the next actual cuff parabolic \(U\), coherently based so that \(TU\) is the inverse of the third cuff. This is the ordinary directed boundary relation in the actual pants. The three cuffs are nontrivial parabolics since they are the three actual rank-one feet of that pants. The stabilizer of the first plane acts on its extended real line by real Möbius maps preserving the plane orientation. Choose the trace-\(+2\) lift of \(U=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)\) in \(\mathrm{SL}_2(\mathbb R)\). Then \(c\ne0\): otherwise both \(T\) and the parabolic \(U\) would fix infinity and commute, contrary to the injection of the intrinsic two cuff generators of the actual pants. Since \(TU\) is parabolic, \(2+\sigma c=\operatorname{tr}(TU)\) is \(2\) or \(-2\), so \(|c|=4\).

Write \(D\) for the second boundary plane of our actual sector. The boundary plane \(U(D)\) is a genuine translate of it and is distinct, since its ideal circle contains \(U(\infty)=a/c\in\mathbb R\) whereas the ideal circle of \(D\) does not contain that point. For \(x\in\mathbb R\) the exact height in the ideal complex plane is
\[
     \operatorname{Im} U(x+iw)
          =\frac{w}{(cx+d)^2+c^2 w^2}.
\]
It tends to zero at both ends and has maximum \(1/(16w)\). If \(w<1/4\), then this maximum exceeds \(w\), so the ideal circle of \(U(D)\) crosses the ideal line of \(D\) at two distinct finite points. Complete hyperbolic planes with those transversely crossing ideal boundaries intersect: both contain the geodesic joining the two intersection points. This contradicts disjointness of the actual boundary lifts. Thus \(w\ge1/4\) in the chosen circumference-one scale. This uses no estimate on a maximal ambient cusp and claims no sharpness of the sector constant.

## 2. Sum the three exact sectors and fill on any subset

At each genuine theta cusp the three sector ratios add to \(r_i\) by the actual cyclic strip gluing. Section 1 gives \(r_i\ge3/4\), so the exact slope formula, retaining its actual horizontal shear, implies
\[
        \widehat{\operatorname{len}}_i(p_i\mu_i+q_i\ell_i)^2
          \ge \frac34 p_i^2 .
\]
For the nonempty subset \(I\), keep the other cusp ends complete and let \(L_I\) be the combined normalized length of the meridians of the actual added cores. Its convention is the reciprocal-square sum
\[
    L_I^{-2}=\sum_{i\in I}\widehat{\operatorname{len}}_i(p_i\mu_i+q_i\ell_i)^{-2}
       \le \frac43\sum_{i\in I} p_i^{-2}.
\]
Use the Hodgson–Kerckhoff cone-filling criterion in [Futer–Purcell–Schleimer, Definition 1.3, following paragraph, and Theorem 5.17, physical PDF pp. 6 and 30](https://arxiv.org/pdf/1907.13502#page=30). The threshold \(L_I\ge7.5832\) suffices; in their theorem take the actual filled manifold with any unfilled torus boundary and take the link \(\Sigma\) to consist of precisely the actual added cores, so its drilled manifold is the actual \(X\). This verifies the subset normalization without inserting slopes at unfilled cusps. The resulting complete finite-volume hyperbolic structure gives infinite group. For \(|I|=k\), a uniform lower bound \(N\) on \(|p_i|\) gives \(L_I\ge N\sqrt{3}/(2\sqrt{k})\). For \(k=1,2,3\) this exceeds the threshold at \(N=9,13,16\), respectively (the squares are \(243/4,\ 507/8,\ 64\) versus \((7.5832)^2<58\)). Neither arbitrary diagrams without the old-bank tests nor small-numerator original restoration are decided.
