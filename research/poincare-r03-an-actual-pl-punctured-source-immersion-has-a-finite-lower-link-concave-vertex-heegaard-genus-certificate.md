# An actual PL punctured-source immersion has a finite lower-link concave-vertex Heegaard-genus certificate

R765, Seat4. Discrete genuine geometric strengthening of the smooth boundary-height/concave curvature theorem @04:53:47.056057Z16309B. It works directly in the PL category of Hilden–Montesinos–Thickstun, with an explicit actual handle construction from lower-link geometry, so no possibly uncontrolled smoothing of the boundary curvature is needed. No arbitrary geometric forcing or source recognition without the actual certificate.

## Theorem

Supply an actual closed connected orientable PL 3-manifold Q, a genuine embedded 3-ball B and an actual piecewise-linear immersion \(f:P=Q\setminus\operatorname{int}B\to\mathbf R^3\), locally the restriction of a genuine local PL homeomorphism in a neighborhood of each point of P, including boundary points. Take a genuine finite abstract simplicial triangulation of P, with its actual boundary triangulated, such that f is affine on every simplex and locally injective (refine the actual PL presentation if needed). The image need not be globally injective: each physical vertex and face is counted separately even if two image vertices or tetrahedra coincide.

Choose a generic unit linear height direction v such that all distinct positions of images of actual vertices have different heights. In particular height is nonconstant on every actual edge. Two physical vertices with identical image may have equal height and are kept as different physical labels. At an actual boundary vertex x, let \(L_x\) be the actual local image direction disk on the small target direction sphere centered at f(x). Its boundary is the genuine embedded radial direction circle of the boundary link of x; \(L_x\) is the marked domain-interior side of this circle. These are actual local image directions because f is locally an embedding at x, not a global immersed-overlap register.

Call x a **concave height maximum** if every actual edge direction of the boundary at x has negative height derivative and \(+v\) lies in the interior of \(L_x\). Equivalently x is a strict local maximum of the actual boundary height and the locally higher direction is on the actual P side. Let \(c(v)\) count those actual vertices. Then
\[
 \boxed{\mathrm{Hg}(Q)\le c(v).}
\]
The same argument for −v gives the other signed height-minimum certificate. In particular no curvature estimate or isotopy of the boundary to an embedding is required to use an actual supplied finite height register.

Let \(r_{x,i}\) be the unit radial directions of the finitely many actual boundary edges through x, and set
\[
 N_x=\{w\in S^2:\langle w,r_{x,i}\rangle<0\ \text{for every }i\}.
\]
This is an open convex spherical normal-direction region, possibly empty; if nonempty it is connected, since it is the radial projection of a convex open cone with no nonzero antipodal pair. Its dilated direction ray is disjoint from the actual link circle. All its w are therefore on the same marked side of that actual circle. Define \(N_x^{\rm conc}=N_x\) if that side is \(L_x^\circ\), and the empty set otherwise. Put
\[
 A_{\rm PL}=\sum_{\text{actual boundary }x}\operatorname{area}(N_x^{\rm conc}).
\]
Then an exact finite analogue of the concave Gauss-curvature bound is
\[
 \boxed{\mathrm{Hg}(Q)\le\lfloor A_{\rm PL}/(4\pi)\rfloor.}
\]
Each set in the sum is computed from actual finite boundary edge vectors and one actual domain-side test. This is *not* a discrete signed total Gaussian curvature formula. It measures only the specified concave normal-direction regions. Each region has area at most \(2\pi\), since it lies in an open hemisphere. Consequently if at most five physical boundary vertices have nonempty concave regions, or if \(A_{\rm PL}<12\pi\), an actual simply connected Q reaches the separately established genus≤2 recognition threshold. No universal bound on these regions is inferred.

## 1. Actual PL radial stars and height gaps

Use the true local PL charts. At any physical vertex x, its small enough actual truncated star U_x is the cone on its actual link and a genuine 3-ball (for an interior vertex the link is S², for a boundary vertex a disk). Since f is locally a PL homeomorphism in the ambient neighborhood, its image near f(x) is a genuine Euclidean polyhedral cone cut with a small radial link surface. In an actual affine simplex, take a common sufficiently small truncation from x along its incident edge rays (same small barycentric parameter on all incident simplices); then the radial link is an embedded polyhedral sphere for interior x or disk for boundary x, meeting each ray of its direction subset once. The radial projection gives the actual link \(L_x\) on the unit direction sphere. The marked boundary direction circle is the radial projection of the genuine boundary star, not inferred from lower self-intersections.

Let a be an occurring vertex height. Group all physical vertices of that height. Distinct such vertices are never vertices of the same simplex: f sends every simplex affinely injectively, and generic v separates distinct target vertex positions. Choose mutually disjoint small actual truncated stars \(U_x\) of these physical vertices, each within its local embedding chart, and for each an outer radial buffer slightly beyond \(U_x\) still in its conical chart. In the outside complex \(T=P\setminus\bigcup_x\operatorname{int}_P U_x\), the truncated simplex pieces are convex polytopes in their own simplex coordinates. Triangulate them coherently without new vertices, e.g. by a global pulling order on the original and truncation-edge vertices. Their new vertices are on radial incident edges of an a-height vertex at a nonzero small height offset (the edge height derivative is nonzero); all original outside vertices differ in height from a. Thus take a small \(\varepsilon>0\) so that no outside triangulation vertex has height in \([a-\varepsilon,a+\varepsilon]\). Similarly no vertex of any actual radial link polyhedron has local height in \([-\varepsilon,\varepsilon]\).

The actual outside sublevels \(T_-=\{h\le a-\varepsilon\}\cap T\) and \(T_+=\{h\le a+\varepsilon\}\cap T\) are PL homeomorphic by the elementary no-vertex slicing argument, preserving the corresponding trace patches on the truncation faces. For clarity, in each outside simplex the two sublevel polytopes have identical face incidence: the same old below-level vertices survive and each edge between a below-level and an above-level vertex is cut once. Label each inserted cut vertex by its original edge. Choose compatible pulling triangulations of these corresponding slice polytopes using the same order on old labels and edge labels. The induced piecewise affine correspondence glues on all common faces, including each actual truncation face, to give the required homeomorphism. One can also do this for the containing band of every untouched subcomplex. It uses actual simplicial pieces and actual source labels, not a quotienting of image-overlapping pieces.

## 2. Genuine attachment pieces at a vertex

Normalize radial coordinates on each \(U_x\) so that its link surface has radius parameter one, the outer buffer has some fixed parameter \(R>1\), and its apex has radius zero. Along each ray of the actual link, if \(\ell(d)\) is the local height offset at radius one, actual height is \(a+s\ell(d)\) at radius parameter s. On this polyhedral link \(\ell\) is piecewise linear; zero height corresponds under radial projection exactly to the great circle orthogonal to v. No link vertex is on zero height.

At height \(a-\varepsilon\), the part of \(U_x\) in the actual sublevel consists of a tapered radial collar of the actual truncation link patch
\[
 A_-=\{d:\ell(d)\le-\varepsilon\}.
\]
For such a direction the radial interval is \([\varepsilon/(-\ell(d)),1]\), possibly ending at a single point on the patch boundary. It is attached along radius one to the existing outside sublevel. It is only a collar extension, and can be absorbed without changing the homeomorphism type of the outside sublevel. This has a direct actual radial proof: in the buffer up to radius R the old full sublevel interval is \([\varepsilon/(-\ell(d)),R]\) whenever nonempty. The outside interval is instead \([\max(1,\varepsilon/(-\ell(d))),R]\) when the former reaches the inner part. For directions with \(\varepsilon/(-\ell(d))<1\), linearly reparametrize this radial interval onto the latter interval, fixing its endpoint R; for all other directions use the identity. These homeomorphisms fit continuously across the threshold, are the identity at the outer buffer, and take the old actual sublevel onto the outside one. This is an ordinary collar absorption of the taper, including rays on the genuine boundary. It can also be expressed as the corresponding PL collar extension after a subdivision. In particular no singular attachment at the original vertex is used; the vertex is not in the lower sublevel.

At height \(a+\varepsilon\), \(U_x^+=U_x\cap\{h\le a+\varepsilon\}\) contains the apex, with full radial intervals out to radius
\[
 s_{\max}(d)=
 \begin{cases}
 1,&\ell(d)\le\varepsilon,\\
 \varepsilon/\ell(d),&\ell(d)>\varepsilon .
 \end{cases}
\]
This is a genuine star-shaped ball in its conical local chart, homeomorphic to \(U_x\) by radial scaling. It is a PL ball as well: the cap boundary opposite the apex is a polyhedral surface met once by every link ray, with a finite common directional subdivision of the old truncation faces and the level cap faces; identify their corresponding vertices and cone their matching face triangulations from the apex. In the boundary-vertex case the actual side faces remain conical and supply the remaining boundary; the local cone on an actual link disk is a ball. Its intersection with \(T_+\) is precisely the actual patch
\[
 A_+=\{d:\ell(d)\le\varepsilon\}
\]
on the link surface at radius one. The no-vertex argument on the link surface itself (no link vertex near zero height) identifies this patch with the actual lower link
\[
 A=L_x\cap H_-,
 \qquad H_-=\{d\in S^2:\langle d,v\rangle\le0\}.
\]
This identification preserves the actual component and boundary-circle topology. The gluing patch is a tame compact subsurface of the actual sphere boundary of \(U_x^+\) and of the actual boundary of the outside sublevel, allowing usual corner collars.

Thus the actual change of topology through the grouped vertices at height a is precisely, up to the outside homeomorphism and the harmless old radial collar absorptions, attachment of the genuine balls \(U_x^+\) along their real lower-link surface patches A. The physical stars at equal heights are disjoint; they can be attached in any order. The arguments use actual PL neighborhoods in P; the radial homeomorphisms, if only taken as topological, still give locally flat handlebody decompositions of the same actual manifold. Standard relative collar triangulations can express these absorptions in PL form. No use is made of simple connectedness to conclude any local or global ball not already described; all \(U_x^+\) are explicitly local star balls.

## 3. Classification of the actual lower-link surfaces in dimension three

For an actual interior vertex, the link is the entire direction sphere and A is a closed hemisphere, hence a disk.

For a boundary vertex, the actual \(L_x\) is a closed PL embedded disk in the direction sphere. Its boundary is a genuine embedded polygonal circle. The open complement \(O=S^2\setminus L_x\) is an open disk (ordinary two-dimensional Jordan/Schoenflies theorem for this actual PL circle). The complement of \(A=L_x\cap H_-\) is precisely
\[
 S^2\setminus A=O\ \cup\ H_+^\circ,
 \qquad H_+^\circ=\{d:\langle d,v\rangle>0\}.
\]
Both terms are open connected disks. The equator intersects the boundary link transversely in the PL sense: no link vertex has zero height, and any crossed boundary edge passes across the two signs. Thus A is an actual compact planar subsurface with boundary and corners, possibly empty or disconnected, and not a pinched two-complex. Its components can be classified by its actual complement.

If \(O\cap H_+^\circ\ne\varnothing\), the complement of A is connected. Every nonempty component of the planar compact surface A is then a disk: any planar surface with at least two boundary circles separates the ambient sphere into at least two complementary regions, and adding other disjoint components of A cannot reconnect those complementary regions (their removal only decreases the complement). Equivalently each boundary component cuts off a distinct corresponding complementary side of that connected surface; a complementary side cannot be completely occupied by another component since the components are disjoint compact surfaces with disjoint boundaries. The lower patch is therefore a finite disjoint union of actual disks, possibly empty.

If \(O\cap H_+^\circ=\varnothing\), the entire open exterior disk is on the low side. In this case its actual boundary circle cannot cross the equator: such a transverse crossing would have points of O on the high side locally. Nor can it be tangent to the equator or contain an equator arc, because of the generic nonzero vertex and crossed-edge condition. So the actual boundary link is strictly in the open low hemisphere. The upper hemisphere lies on the actual interior \(L_x\) side, and A is the complement of two disjoint open disk regions with disjoint boundaries, hence a genuine annulus. Conversely, if all actual boundary edge directions are on the low side and +v lies in the actual \(L_x^\circ\), the whole upper hemisphere is on that same side (it misses the boundary circle), so the exterior disk is strictly on the low side. We are exactly in this annular case.

Consequently the only possible non-disk-component attachment patch is one actual annulus, and it occurs exactly at the specified concave height maximum. Its number is \(c(v)\).

## 4. Actual handle and genus count

An attachment of a genuine 3-ball along an empty patch is one 0-handle. Along a disjoint union of k physical disks on its boundary, it can be realized by a 0-handle and k genuine 1-handle attachments to the respective actual old boundary disks (one of the handles could be canceled against the new ball if k>0). To see this without any inference from a numerical graph, take a small ball with k disjoint tapered 1-handle arms, each attached at one actual disk foot of the ball and ending at another disjoint specified old disk. This new ball-with-arms is homeomorphic as a marked ball with k terminal boundary disks to the given attaching ball: disjoint finite disks on a sphere admit a boundary PL homeomorphism carrying the ordered disks to the chosen ones, and it extends across the actual ball by coning. The union thus implements the given actual attachment. The number of 0/1 handles need not be minimal, but no 2-handle is required. An attachment of a genuine 3-ball along one actual annulus is precisely an ordinary 2-handle \(D^2\times I\) attached along its lateral annulus boundary. Again a PL homeomorphism of its sphere boundary carries the actual annulus to that model and extends over the ball. Thus each concave maximum supplies exactly one ordinary actual index-two handle.

Starting below all vertices and applying the real truncated-star modifications gives a genuine handle decomposition of P with exactly \(c(v)\) 2-handles, some 0/1-handles, and no 3-handle. At the end cap its actual spherical boundary with the old ball to give the same Q and one final 3-handle. Rearrange ordinary handles by index, as in the smooth theorem, to exhibit an actual Heegaard splitting: the 0/1 graph portion is connected because higher handles do not connect components, and the dual 0/1 portion consists of one dual ball and exactly \(c(v)\) dual 1-handles. Its true genus is \(c(v)\). Therefore \(\mathrm{Hg}(Q)\le c(v)\), with no arbitrary recognition theorem invoked. The piecewise-linear proof did not require an immersion without double images; it used only the genuine local charts of the physical source vertices.

## 5. Exact finite normal-cone area average

For an actual boundary vertex x, the whole direction boundary link lies in the low open hemisphere for direction w exactly when all its boundary edge ray endpoints satisfy the strict negative inequality. This follows because the actual boundary link consists of positive radial combinations of consecutive generating boundary rays in each true local triangle. Thus the set of such directions is exactly \(N_x\) in the theorem. It is connected if nonempty (radial normalization of convex combinations stays in it; no zero combination can occur because every one of the strict inequalities has the same negative sign). The point w itself is then not on the actual direction boundary circle, so the connected set \(N_x\) lies in just one of its two complementary regions. The actual marked interior-side check therefore precisely selects \(N_x^{\rm conc}\), which is exactly the set of directions for which x is a physical concave maximum. Under genericity, all endpoints and tie-direction exceptional sets are finite unions of great circles and hence measure zero.

It follows by integrating the finite indicator sum \(c(v)=\sum_x1_{N_x^{\rm conc}}(v)\) that
\[
 \int_{S^2}c(v)\,d\omega(v)=\sum_x\operatorname{area}(N_x^{\rm conc}).
\]
The bound \(\mathrm{Hg}(Q)\le c(v)\) holds for all generic v, so averaging gives \(4\pi\,\mathrm{Hg}(Q)\le A_{\rm PL}\). All areas can be computed from the finite actual collection of spherical halfspace inequalities with the one genuine local side test supplied by the actual link. No signed curvature sum or homology-only proof is involved.

The theorem applies in particular to HMT's actual punctured immersion after finite PL subdivision. A marked equivariant/hyperbolic normalization might constrain such real normal cones, but no uniform bound on their area or count is proved here. This is a genuine finite geometric criterion and a concrete remaining target for chart/immersion simplification. Independent hostile WHOLE requested.
