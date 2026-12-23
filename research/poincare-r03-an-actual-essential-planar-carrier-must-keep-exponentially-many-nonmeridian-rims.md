# An actual essential planar carrier must keep exponentially many nonmeridian rims

Let \(A\cup_\Sigma B\) be an actual Heegaard splitting of genus at least two, of distance \(d\ge3\), with original disk sets on the same labelled level. Let \(P\subset B\) be an actual connected orientable incompressible non-boundary-parallel planar nondisk surface. Mark any nonempty subset of its actual rim circles that are genuine \(A\)-meridians. Then at least \(2^{d-1}\) of its physical rim circles are unmarked. In particular, if one rim bounds an original \(A\)-disk, at least \(2^{d-1}\) of its rims do not bound any original \(A\)-disk (mark every actual such meridian). No simply connected ambient or branched cover is required.

## 1. A uniform mixed bound bootstraps in the same marked splitting

Write \(H=2^d\). For a surface in the stated class let \(r\ge1\) and \(u\) denote its marked and unmarked rim counts, with parallel repeats counted separately. A marked rim has distance at least \(d\) to the original \(B\)-disk set. An unmarked rim, whether or not it also happens to be an \(A\)-meridian, is disjoint from a marked rim on the actual level, so has distance at least \(d-1\). The [genuine planar rim-weight inequality](poincare-r03-the-actual-rims-of-an-essential-planar-handlebody-surface-obey-a-disk-distance-weight-bound.md) therefore gives \(r+2u\ge H\) for every such surface in this exact same splitting.

Suppose that, uniformly for this class, we already know
\[
                       r+K u\ge HK/2
\]
for some integer \(K\ge2\). Put \(J=K(H/2-1)\), so \(J\ge2\). Starting with any such surface, perform actual boundary compressions as in [Scharlemann's Proposition 2.5, physical p. 4](https://web.math.ucsb.edu/~mgscharl/papers/bicomp.pdf#page=4), retaining one incompressible nonparallel component as guaranteed by [his Lemma 2.3, physical p. 3](https://web.math.ucsb.edu/~mgscharl/papers/bicomp.pdf#page=3). Continue while at least one marked rim survives. A compact disk disjoint from the whole surface is impossible while it has a marked rim of distance at least \(d\), and an essential annulus cannot have a marked rim. Thus the essential outermost boundary compression in the proposition is available. As in the planar weight proof, cutting along its essential arc yields no disk output, decreases the rim count along the retained branch, and yields exactly one new rim on that retained component. The actual band makes each newly formed rim disjoint on the level from all immediately prior physical rims. Therefore every unmarked rim retained so far, including the last new rim at the first step with no marked rim, still has \(d_B\ge d-1\): it is either inherited or was formed while there was a marked rim before its own creation. Untouched marked rims keep their marking and class.

Measure the temporary count \(C=r+2u\) along this process, and at any step write \(\ell\) for the net loss of marked rims and \(D_C\) for the decrease in \(C\). We will choose whether to mark the one new retained rim so that
\[
                        \ell\le \frac{J+1}{J-1}D_C,\qquad D_C>0.
\]
If the band joins two distinct rims both marked, the genuine band joining the two actual disjoint \(A\)-disks gives a new \(A\)-meridian; mark it. If it joins a pair not both marked, leave its new rim unmarked. In either case \(D_C\ge\ell\) and \(D_C>0\).

A returning band splits the planar surface into two actual proper nondisk surfaces. Let \(\varepsilon=1\) if its incident old rim was marked and \(0\) otherwise. Count \(j\) marked and \(l\) unmarked untouched old rims on the discarded component. There is at least one such old rim, since the arc is essential. Let \(\nu\) be one if we mark the kept new rim and zero if not. Directly from these actual physical rim sets,
\[
                       \ell=j+\varepsilon-\nu,\qquad
                       D_C=j+2l-\varepsilon+\nu.
\]
If \(l\ge1\), leave the new rim unmarked. Then \(D_C\ge\ell\) and \(D_C>0\). If \(l=0\) and the discarded component is boundary-parallel, its actual level planar subsurface shows its one new rim is null in \(A\): in the true based boundary product of this planar subsurface all the untouched old rims are marked meridians, and hence are null in \(A\). When \(\varepsilon=1\), the [actual returning band pants relation](poincare-r03-original-a-meridian-rims-force-a-strict-actual-planar-handlebody-weight-bound.md) between the incident old and both new rims then makes the kept new rim null in \(A\) too. That rim is essential on the level, so Dehn's Lemma makes it an original \(A\)-meridian and we mark it. When \(\varepsilon=0\), leave it unmarked. Thus in this case take \(\nu=\varepsilon\), making \(D_C=\ell=j\ge1\).

The remaining case is \(l=0\) and the discarded nondisk component is itself essential. It has \(j\ge1\) genuine untouched marked rims and one genuine new rim, which we may treat as unmarked regardless of its actual class. It belongs to the very same marked class, because the corresponding physical band compression did not alter the level or any old rim. Applying the assumed uniform bound to it gives \(j+K\ge HK/2\), so \(j\ge J\). Leave the kept new rim unmarked. If \(\varepsilon=0\), \(D_C=\ell=j\). If \(\varepsilon=1\), then \(D_C=j-1\) and \(\ell=j+1\), of ratio at most \((J+1)/(J-1)\). This proves the displayed loss estimate in all actual cases.

## 2. First loss of all marks and the limit inequality

Eventually one reaches the first retained component with no marked rims: the actual rim count strictly decreases, and an essential annulus cannot have even one marked rim. On this final component each rim still has \(d_B\ge d-1\) by its original or inherited actual disjointness from a marked rim at the step of its creation. The planar weight inequality therefore gives \(C_{\rm final}=2u_{\rm final}\ge H\). Adding the loss estimates from the real cuts gives
\[
 r\le \frac{J+1}{J-1}(r+2u-C_{\rm final})
   \le \frac{J+1}{J-1}(r+2u-H).
\]
Equivalently \(r+(J+1)u\ge H(J+1)/2\) for every surface in the same original class. The base \(K=2\) was the ordinary weight inequality. The bootstrap replaces \(K\) by \(K(H/2-1)+1\), which tends monotonically to infinity under iteration since \(H\ge8\). On any fixed finite physical rim system, dividing the inequalities by these unbounded \(K\)'s gives \(u\ge H/2=2^{d-1}\). The iterations are universal inequalities on the same splitting, not an infinite sequence of changes to one physical carrier.