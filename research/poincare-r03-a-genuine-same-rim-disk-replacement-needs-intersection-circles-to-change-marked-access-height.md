# A genuine same-rim disk replacement needs intersection circles to change marked access height

## 1. Resolve the actual interior circles

Use the same genuine matched zero-sector setting and the same fixed proper and closed angular reference points as in the [relative height comparison](poincare-r03-a-same-rim-disk-change-with-disjoint-interiors-can-shift-actual-access-height-by-at-most-one.md). In particular for each actual disk \(D\) of the same nonseparating rim, avoiding both chosen collars, its height is
\[
                    d(D)=e_x q(\gamma)-\gamma\cdot D
\]
for any actual path \(\gamma\) between those fixed references, transverse to \(D\). Use the same original map and orientation of the rim throughout.

Take two such genuine disks \(D_0,D_1\) in a true relative transverse position with their interiors disjoint near the common rim and meeting in \(k\) transverse interior circles. The initial separation of the common-rim collars and all smoothing below can be confined to actual small supports off the two fixed angular references. Choose \(\gamma\) away from the common-rim collar and the interior double circles, transverse to both disks. This is a path in the genuine exterior and can avoid that finite one-dimensional intersection set by general position. Orient the two disks as \(D_0,-D_1\). Join them at their real common rim and round the join in a tiny cap collar; this gives one oriented immersed sphere, with only the specified \(k\) interior double circles, and does not change its intersection with \(\gamma\).

Resolve each double circle in a sufficiently small true product tube disjoint from \(\gamma\) and the other double-circle tubes. The intersection of the two oriented sheets in each normal disk consists of two crossing arcs. Smooth their four ends by pairing each incoming end to an outgoing end by the disjoint cross pairing; this is the usual oriented local resolution of the two sheets. The actual two oriented sheet normals give consistent product coordinates along the circle, so the smoothing returns to itself all the way around. After the finitely many resolutions the resulting object is a disjoint collection of embedded, closed, oriented surfaces in the known cap sphere. Its signed intersection with \(\gamma\) remains precisely that of \(D_0-D_1\), since no local modification meets the actual path.

There are at most \(k+1\) connected surfaces at the end. For clarity count connected components on the abstract surfaces, irrespective of unresolved intersections in their images. A resolution cuts at two disjoint preimage circles, then cross-joins their four sides by two annular patches. If both circles were on one abstract component, cutting it makes at most three components. If it makes three, each of those meets a cut side, and the two new joins cannot both be internal to components: two internal joins would place all four cut sides in at most two components. Thus the old component leaves at most two after rejoining. If the old two circles were on distinct components, each old component splits into at most two. With four cut components altogether each new join connects a different pair; with three or fewer at least one genuine join between old different components is made. Hence this case leaves at most two. In either case the count increases by at most one. Starting at the one abstract sphere yields the stated bound.

## 2. The actual intersection-circle obstruction

Each connected embedded closed oriented surface separates the independently known cap \(S^3\). Its signed intersection with the actual path is the difference of endpoint side indicators, hence has absolute value at most one. Summing those signed intersections in the genuine resolution gives
\[
                     |d(D_1)-d(D_0)|
                        =|\gamma\cdot(D_0-D_1)|\le k+1 .
\]
In particular if \(D_1\) is an actual disk admitting the specified marked merger then \(d(D_1)=0\); that is a necessary condition by the genuine relative criterion. Every true transverse placement of this type between the old and successful disks therefore has at least \(|d(D_0)|-1\) interior intersection circles (a negative lower bound is vacuous). The \(k=0\) case agrees with the independent one-step same-rim bound. This neither measures the elapsed complexity of an arbitrary disk motion nor asserts that this numerical bound is sharp or a successful disk always exists.
