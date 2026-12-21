# R143. Six points in general position and the exact triangle-calibration criterion

The two results below concern the standard metric book. They do not depend on the existence of a compatible spectral price. The six-point existence result uses the cyclic splitting of [R141b](R141b-all-shape-cyclic-six-corollary.md); the calibration classification uses the sufficiency theorem in [R141](R141-all-shape-angle-calibration.md).

## 1. Three collinear marks force a fourth in a doubled book

**Lemma.** Let a finite set of at least four distinct hyperbolic-plane points embed isometrically in a standard Euclidean book. If each occupied open page contains exactly two images, then either some four of the hyperbolic points are collinear, or no three are collinear. Marks on the spine are allowed.

A collinear triple has a middle point, so one of its distances is the sum of the other two. Conversely, this equality forces the middle point onto the unique geodesic segment in both target spaces. A book segment uses only the open pages of its endpoints and the spine; within two closed pages the metric is that of the ordinary Euclidean unfolding. In particular a collinear triple with no spine marks lies in at most two open pages. Since each has two marks, it occupies exactly two and their union contains a fourth mark.

If there are any spine marks and at least two occupied open pages, the two closed pages contain at least five marks. The planar lemma in [R134b](R134b-sharp-three-page-book-bound.md) makes all five hyperbolic points collinear. If at most one open page is occupied, the whole set is planar, so any collinear triple can be tested against a fourth point in the same flat. This also covers the case in which all marks are on the spine.

In each case with a flat triple and fourth mark, let $Q$ be the middle point of the triple, with its two endpoints $A,B$. Euclidean squared distance to the fourth image satisfies the chord interpolation equality at $Q$; if the fourth hyperbolic mark were off the complete line $AB$, the strict chord inequality in [R134b](R134b-sharp-three-page-book-bound.md) would make its squared distance to $Q$ strictly smaller, contradicting the isometry. Thus all four are collinear.

The lower bound on cardinality matters when spine marks are permitted: three collinear points can be represented by the spine origin and two points at heights $1,2$ on one page, yet no four exist. If there are no spine marks, the doubled-page property alone makes any triple occupy two pages with a fourth mark available.

**Corollary.** $N_{\mathrm{gp}}(3)=6$, with general position here meaning **no three collinear**. Indeed R141b gives six marks, two per open page, with no four collinear. The lemma rules out three collinear, and R134b gives the upper bound six for the weaker condition of not all being collinear.

## 2. A triangle can match sides and angles if and only if it has a unique longest side

**Theorem.** A strict hyperbolic triangle side shape admits a positive scale at which a standard book can match both its three sides and its three incident angles if and only if the shape has a unique longest side, provided the book has at least three pages.

Necessarily all three points are in distinct open pages: otherwise the triangle is in the Euclidean unfolding of at most two closed pages, where a nondegenerate triangle has angle sum $\pi$. The matched hyperbolic triangle is strict and has angle sum less than $\pi$. This disposes of all spine cases and of placements using fewer than three open pages.

Use physical offsets $X,Y,Z>0$ and sides $a=Y+Z,\ b=X+Z,\ c=X+Y$. For $K(t)=\sinh(t)/t$, put $Q_A=K(Y)K(Z)/(K(X+Y)K(X+Z))$ and define the other $Q_i$ cyclically; write $R_i=1-Q_i$. The Euclidean cosine law after unfolding at $A$ requires $4h_Bh_C=4YZR_A$, as shown in [R141](R141-all-shape-angle-calibration.md). The analogous positive product equations force precisely the R141 heights, $h_A=X\sqrt{R_BR_C/R_A}$ and its cyclic versions. There is no second choice of positive heights. The spine gaps $g_i$ are then determined; R141 establishes $g_i\ge d_i\sqrt{Q_i}>0$, with $d_A=a,d_B=b,d_C=c$.

In a non-equilateral longest-side tie, relabel so that $b=c>a$, hence $X>Y=Z$. Then $Q_B=Q_C$, and
$$
 \frac{Q_A}{Q_B}=\frac{K(Y)K(2Y)}{K(X)K(X+Y)}<1
$$
by strict increase of $K$. Symmetry forces $h_B=h_C=Y\sqrt{R_A}$ and $g_B=g_C$, while $g_A=2Y\sqrt{Q_A}<(X+Y)\sqrt{Q_B}\le g_B$. The maximum gap is tied. In the equilateral case all three gaps are equal and positive. Neither pattern can arise among three distinct real abscissas, since the distance between the extreme two is strictly greater than either remaining distance. This argument is independent of the ordering or orientation of the spine positions. Sufficiency follows from R141.

## 3. Every legal scale escapes near a nondegenerate longest-side tie

**Corollary.** Normalize the side offsets by $x+y+z=1$. For strict shapes converging to a strict shape with a longest-side tie, every sequence of legal scales $\lambda_n$ tends to $+\infty$.

Otherwise take a bounded subsequence with limit $\lambda_*\ge0$; take another subsequence on which the outermost spine pair is fixed. If $\lambda_*>0$, continuity gives the same spine equality at the limit. The gaps and heights at that limit are strictly positive by R141. This contradicts the classification above.

If $\lambda_*=0$, all three offsets in the sequence are bounded below by one positive constant. The R141 expansion $R_A=\lambda^2 x(x+y+z)/3+O(\lambda^4)$ and its cyclic versions are uniform there. In particular $h_i=O(\lambda^2)$ and $g_A/\lambda=y+z+O(\lambda^2)$, cyclically and uniformly. Each sum of two gaps minus the third, divided by $\lambda$, equals twice one positive offset plus $O(\lambda^2)$. All three are strictly positive for small $\lambda$; no legal spine equality can occur. This rules out the other bounded subsequence. No root-selection rule or uniqueness is assumed.

These arguments neither compute $N(4)$ nor establish uniqueness of the scale for an arbitrary legal shape. The conclusions are analytic, independently checked, and not Lean-verified.
