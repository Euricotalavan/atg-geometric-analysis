# Commuting Killing stations on phase trees with genuine curved vertex sheets

**Theorem.** Fix a field in the admitted amenable reflective-tree and relative shadow scope. Let \(B\) be a complete finite-dimensional smooth Hadamard manifold with a smooth free proper isometric \(\mathbb R^m\)-action \(\Phi\). Retain the exact weighted-source hypothesis of the [commuting Killing station-curve theorem](R191-reflective-station-curves-for-commuting-killing-fields.md): every finite positive weighted squared-distance power of B, jointly with the same complete separable CAT(0) spectator \(C\) and a separate wide separable Hilbert factor, has one genuine compatible price over the fixed field.

Let \(T\) be a finite metric tree, allowing complete rays, and prescribe on every metric edge a smooth regular parameterized curve in \(\mathbb R^m\), with smooth one-sided regular germs at finite endpoints. On a ray require infinite Euclidean arclength to infinity. Give each edge the real arclength coordinate \(s\) of its curve. Replacing the edge length by that arclength is simply a specification of the phase coordinate; if one keeps the original coordinate \(t\), the coefficient below uses \(\alpha_e'(t)\) instead. Translate each curve, working outward from a chosen root, so that their maps agree at all common vertices. Denote the resulting continuous development by \(\alpha:T\to\mathbb R^m\). The edge curves need not be injective or separated, and the different incident directions at a vertex are entirely independent.

On \(B\times T\) use the length metric specified on open edge pieces by
\[
   \sqrt{|\dot p|_B^2+|K_{\alpha_e'(s)}(p)|^2\,|\dot s|^2},
 \qquad K_\xi(p)=\left.\frac{d}{dt}\right|_0\Phi_{t\xi}p .
\tag{1}
\]
While the phase is at a vertex, the speed is just \(|\dot p|_B\); each vertex sheet is the genuine full \(B\). Then the whole metric is complete CAT(0) and has one compatible full price, and the same is true for any finite weighted powers jointly with the specified \(C\) and spare. There is no preassigned old full price. This is a one-dimensional **phase tree**; it is not a cyclic station mesh, a theorem for noncommuting actions, or a warp of the fibre metric by a varying base-tree coordinate.

The same conclusion holds for an arbitrary set-size complete arclength phase tree presented by such edges provided every phase interval between two given points passes through only finitely many edge pieces. Restrict to the finite subtree connecting the phase labels at each approximation stage.

## 1. Metric and removal of phase excursions

Use the global stationary coordinates of the station-curve theorem, with horizontal quotient \((X,h)\), connection \(A\) and smooth positive Gram \(M(x)\):
\[
 g_B=h_x+(du+A_x)^TM(x)(du+A_x).
\]
The norm in (1) is \(|\alpha_e'(s)|_{M(x)}\). Since \(s\) is Euclidean arclength, \(|\alpha_e'|=1\) in open edges. On any bounded B-ball the coefficients are bounded above and bounded away from zero, independently of the edge or curve, by the largest and smallest eigenvalues of \(M\) on its compact quotient image. Thus the length definition makes sense for absolutely continuous paths in the ordinary product. At times spent at a fixed vertex the phase metric derivative vanishes almost everywhere; for general paths only the finitely many vertices on the retained finite phase arcs will be needed. Equivalently, one may define the phase part at vertices to be any positive value within the above eigenvalue bounds; it does not change the arcwise lengths.

Let \(\Gamma\) be the oriented interval in T between the endpoint phases. Project any competing phase path to \(\Gamma\), keeping its B path unchanged. The 1-Lipschitz tree projection fixes phase points on \(\Gamma\). It is constant on each component outside \(\Gamma\), so on those times the new phase speed is zero. At times whose original phase lies in \(\Gamma\), the coefficient is unchanged and the phase speed cannot increase. Thus this projection never increases length. Then use oriented arclength \(s\) along \(\Gamma\) and replace its scalar AC path by its running maximum. This is AC, with derivative zero off the contact set and equal to the old derivative almost everywhere on that set. At every time of nonzero new derivative the phase point is unchanged, so the path comparison holds **even with the phase-dependent coefficient in (1)**. The endpoints stay fixed. This proves that distances are infima of ordered phase paths. The same projections show that pruning all phases outside a finite rooted span preserves that span's intrinsic warped rows. For same-phase labels the B distance is exact by the B-projection lower bound and the constant-phase pure path.

Completeness: if a sequence is Cauchy in (1) its B coordinates converge, since B-projection always contracts. Paths of small length connecting its late members stay in one bounded B-ball, where the lower coefficient bound shows that all their T coordinates are Cauchy. They converge in the assumed complete arclength T. The converse local upper comparison follows by moving first in B at fixed phase and then along the true phase segment at fixed B (the global-in-phase upper eigenvalue bound at that B point applies). Thus the warped metric is complete. The product path definition is a length metric, since projecting each admissible AC path gives a metric path of no greater length by subdividing its subarcs.

## 2. One genuinely registered page tree and the exact upper estimate

For a finite joint menu take its finite phase span and mesh each compact edge piece separately, with maximum physical arclength step \(\delta\), retaining all named phases and branch vertices. The actual native page is \(P=(B\times_2 B)/\sqrt2\), with the reflective seam
\[
 D_a=\{(p,\Phi_{2\alpha(a)}p):p\in B\}.
\]
Give each station its own vertex page and each elementary mesh interval its own interval page. Between a vertex page a and an incident interval page identify the literal \(D_a\) in their common coordinates. The bipartite incidence is a genuine finite tree. Several seams in a vertex page may coincide; the actual reflective-tree construction handles coincident final incidences by prior distinct auxiliary heights and the uniformly controlled height-zero limit. In an interval page, sufficiently close distinct edge phases have distinct \(\alpha\)-values by regularity on the fixed compact roster of edge pieces, and their graph seams are disjoint by freeness, although distant stations may have the same raw value in independent pages. No additional identification of those distant vertices is made.

The seam reflections interchange the two actual B-factors with opposite action shifts. They generate a subgroup of an abelian translation group extended by the two-element swap, hence are amenable. The original weighted B-powers regroup to all actual P-powers. Apply the same [amenable reflective-tree theorem](R191-reflective-seam-trees-with-amenable-generated-groups.md) and [true spectator product induction](R191-reflective-tree-products-with-genuine-cat0-spectators.md) as in the station-curve theorem. This prices one whole intrinsic finite registered page tree, all its named pairs, the given actual geometric C, and a wide reserve in one compatible price; additionally it gives genuine weighted products of any number of these finite trees with the same C and reserve.

Place \((p,a)\) at \(Q(p,a)=(\Phi_{-\alpha(a)}p,\Phi_{\alpha(a)}p)\in D_a\). The map on that vertex sheet is an isometry of the entire native B. Along an ordered target competitor the two lifted velocities, pulled back by the real action, are \(\dot p\pm K_{\alpha_e'(s)}(p)\dot s\). Their half sum of squares is exactly (1). The same identity with zero phase speed holds for stays at vertices. Sample its vertices/stations at their genuine visited phases. Between consecutive stations take native product chords in the appropriate interval page; during a vertex stay use the exact common pure seam. The route is permitted in the intrinsic tree and is no longer than the lifted path. Hence \(d_{\rm tree}\le d_{\rm target}\) for all named pairs, without requiring beforehand that the target be geodesic.

## 3. True lower comparison; the only new clamp

As in the station-curve theorem it is enough to examine bounded ordered competing page routes, now along the unique graph itinerary between the endpoints. This ordered gate-sum formula is the actual intrinsic tree formula for gluing along closed convex seams; excursions from the itinerary can be replaced by pure within-page segments. Use native product geodesics on all ordered legs. The starts and ends on vertex pages mean every used interval leg starts and ends on its two actual bounding seams. At a vertex page any entering and leaving contacts are both on the same \(D_a\); their pure path may be taken in \(D_a\), isometric to B, and projects to precisely that actual target B sheet. This includes zero length and multiple-incident-station cases.

Fix the compact compared phase span and a bound \(L\) on target menu distances. Along any candidate of length \(\le L+1\), the two developed B factors have total lengths bounded by \(\sqrt2(L+1)\), with continuous literal coordinates across gates. They stay in a fixed compact B-region. On an interval leg between \(s,t\) in one given edge, apply the audited local estimates of the station-curve theorem, §§3–4, to its actual \(\alpha_e\). Briefly, translating factor 2 by \(-2\alpha_e(s)\) makes its start coincide with factor 1 and its end differ by an action of size \(O(\delta)\). CAT(0) synchronization implies the quotient coordinates are \(O(\delta)\) apart and the difference of action coordinates is \(2\alpha_e(s)+O(\delta)\). Both translated traces are in a fixed compact region. Use the local quotient midpoint \(x\), \(u=(u_1+u_2)/2\), and
\[
 w=(u_2-u_1+\textstyle\int_{x_1\to x_2}A)/2 .
\]
The unique weighted-foot equation near \(s\),
\[
     \langle w-\alpha_e(v),\alpha'_e(v)\rangle_{M(x)}=0 ,
\]
has a smooth branch by a uniform strictly negative \(v\)-derivative on each relevant compact edge piece (extend its germ locally at finite endpoints). It takes the exact phase values \(s,t\) at the true gates. With \(N\) the native product speed, differentiation of the connector integral gives
\(\dot w=(c_2-c_1)/2+O(\delta)N\), \(c_i=\dot u_i+A_{x_i}\dot x_i\); the derivative of the foot equation gives \(F(x,v)|\dot v|\le(1+O(\delta))|\dot w|_{M(x)}+O(\delta)|\dot x|\). The quotient midpoint differential is the transported average plus \(O(\delta)N\). The native fibre polarization and smooth square root of \(M\) bound the total projected target speed by \((1+C_0\delta)N\). These are the same estimates as in the one-edge theorem, with one constant taken over all finitely many relevant edge pieces.

The local foot can leave \([\min(s,t),\max(s,t)]\) between the gates; clamp it to that exact interval, without changing \((x,u)\). Where the output phase differs from the local foot phase, its derivative is zero almost everywhere, so its speed is just the B speed, no greater than the old projected target speed. Where it equals the original phase, both the coefficient and derivative agree almost everywhere on the equality set. This exact observation does not require estimating a coefficient at an altered nonzero-speed phase. The clamped route is therefore a true target path in the prescribed edge, with the same exact gate labels, and loses none of the comparison. Concatenating through the B vertex sheets from the preceding paragraph gives a continuous target path. Taking infima,
\[
          (1+C_0\delta)^{-1}d_{\rm target}
                  \le d_{\rm tree}\le d_{\rm target}.
\]
The bound applies to all competitors of bounded lengths, independent of their station count, and all finite specified pairs in the same priced tree.

## 4. Closure and an explicit native branched example

Apply directed fixed-field finite-menu completion, using the jointly priced weighted products of the actual finite trees for simultaneous power claims. Metric CAT(0) can also be checked separately: embed the exact length metric into the pointed CAT(0) limit of the approximating pure trees. Its image is closed by completeness; approximate midpoints in a length space converge to the true ambient midpoint by the CAT(0) squared midpoint inequality. Thus the image is convex and the target is CAT(0). All steps preserve the original physical scale and do not require countable rosters.

For example let \(B=\mathbb H^2\times_2\mathbb H^2\) with the independent Fermi transvections in \((u_1,u_2)\). They have Gram \(\operatorname{diag}(\cosh^2 x_1,\cosh^2 x_2)\). Use a phase star and take straight regular edge curves of unit directions \((\cos\theta_i,\sin\theta_i)\) with distinct freely chosen angles, developed from the same vertex. Its actual smooth branches have
\[
 g_B+\bigl(\cosh^2 x_1\cos^2\theta_i+
           \cosh^2 x_2\sin^2\theta_i\bigr)\,ds^2
\]
and meet along a single literal common copy of the **entire curved** \(B\), with one actual compatible price. Nonconstant edge directions give independent phase-dependent profiles on separate arms. This price is selected jointly from the given actual weighted B-source; no assertion about arbitrary pre-registered B prices is inferred.
