# Sequential genuine midpoint handles give a thin-width genus obstruction

Use the genuine [one-cuff midpoint splitting](poincare-r03-arbitrary-one-cuff-midpoint-relative-splitting-and-genus-descent.md) or [multi-core midpoint star](poincare-r03-multiple-one-cuff-hidden-cores-actual-midpoint-star-descent.md) in the named least-genus, simply connected, irreducible winding-three residual. The original Heegaard genus is \(\nu+1\). There are \(k\) true one-cuff nonorientable hidden cores of total height \(h\), with \(h>k\), and connected nonorientable original outside of genus \(l=\nu-h\). The actual balanced marking provides the real old and remaining native annular fillings. We use the connected true frontier \(F\) of the midpoint pieces \(Y,Z\); for several cores, connectedness is the actual inside attachment clique. In particular \(l\ge2\), since the real outside horizontal surface cut at \(j\) and capped has genus \(l-2\). All homology below is over \(\mathbb F_2\).

Write \(k_2,\delta_2\) for the number and total first Betti number of the pure inside regions; \(b_0\) is the number of extra pure outside regions and \(\beta_0\) is the total first Betti number of all pure outside regions, including both natives. Let \(r=b_0+\delta_2-h+k\) be the excess genus of the ordinary midpoint amalgamation. The actual frontier satisfies
\[
                  g(F)\ \ge\ \nu+1 .
\tag{1}
\]
Consequently
\[
 b_0\ge h-k-1+\beta_0,\qquad r\ge\delta_2+1,\qquad k_2\ge l+k+\delta_2 .
\tag{2}
\]
This result uses a new **order of the actual handles** of the true re-cut, rather than requiring the ordinary midpoint amalgamation to be of low genus or inferring any geometric pivot from a homology rank. It does not assert the all-Möbius \(h=k\) case.

## 1. Partial stages and the true inside order

Because both actual pieces and their common frontier are connected, the fundamental class map in homology-sphere Mayer–Vietoris makes \(H_2(Y)=H_2(Z)=0\). At any partial stage of either of the forward constructions below, all remaining attachments on that side have index one or two. The relative group in degree three is zero, so inclusion injects the stage's \(H_2\) into the corresponding final \(H_2\), hence that stage has \(H_2=0\). Each compact connected orientable component of such a stage has connected boundary, by the boundary fundamental class sequence. Thus we may keep the actual boundaries without artificially capping any sphere or guessing whether a separating compression has produced another component.

Start \(Y\) with the actual \(k\) core handlebodies \(A_{H_i}\) of summed genus \(h\). For each genuine pure base component a real set of proper cuts expresses it as one disk and bands. Its disk product is one genuine \(1\)-handle; each band product is one ordinary \(2\)-handle in the actual \(\partial(I_x\times I_t)\times I_y\) four-face chart of the midpoint construction. Its \(x\)-end faces attach just to its own disk product, and its \(t\)-end faces to the original true horizontal faces. In particular none needs the disk product of a different region. The distinct regions' attaching charts are disjoint, so we may place the band's full system immediately after its own disk product. Twisted bands use the same chart with two fibre ends exchanged.

First use the real disk-product edges of a spanning tree of the actual inside attachment graph, with each edge's bands immediately afterwards. Each such product joins different current components; its \(1\)-handle does not raise the sum of their boundary genera. The ensuing \(2\)-handles never raise it. The actual remaining stages are now connected. Next use every nondisk pure component, one disk product with its bands at a time. Each temporarily raises genus by one, and its complete batch changes genus by \(1-b_1(R)\le0\). Use the genuine disk components last. They only raise genus, ending at the actual \(F\). The sum of the boundary genera of every thick stage in this literal handle order is at most
\[
                             \max\{h+1,g(F)\}.
\tag{3}
\]

## 2. The true forward exterior order, then its reverse

Build \(Z\) from its other end. Retain initially the genuine outside A bundle, both true native annular cores, and the two actual filled tori, **without** the extra pure products or any bands. The real primitive \(d\) rectangle absorbs the old \(W_3\) collar exactly as in the original construction. Its disjoint native attaching annulus still permits the actual spanning crosscut. Shaving its boundary half-neighbourhoods leaves one real attaching disk, so the tunnel complement of this initial portion is the boundary sum of the old-absorbed outside handlebody with the genuine spotted \(U_n\). This is an actual handlebody of genus \(l+k+1\), regardless of the extra components not yet attached. Choose the tunnel feet off the reserved actual band charts as in the cited midpoint construction.

Following those initial \(1\)-handles, add the real native tunnel \(2\)-handle and then the bands of both native components. Their annular core \(x\)-faces are already present and their original horizontal \(t\)-faces are present; the genuine annuli are disjoint from the tunnel add-back and from all the later extra disk charts. The first actual \(2\)-handle drops genus by one: a compressing circle producing an additional boundary component (including a sphere) would violate the partial \(H_2=0\) observation, and an ordinary single compression of a connected boundary with no increased component count drops genus by one. Thus before using any extra disk product the genus is at most \(l+k\). Process the nondisk extra regions, one actual disk-product \(1\)-handle followed by all its own actual band \(2\)-handles, before the disk extra regions, exactly as on the inside. The former batches have temporary increase at most one and nonpositive net change. The final disk products raise genus monotonically to \(g(F)\). The total thick bound on this forward side is
\[
                            \max\{l+k+1,g(F)\}.
\tag{4}
\]
Reverse this actual \(Z\) handle decomposition relative to \(F\): the dual \(1\)- and \(2\)-handles exchange indices, and its initial \(0\)-handle becomes the final \(3\)-handle. Concatenating with the forward actual \(Y\) decomposition at its true frontier produces a genuine linear \(0,1,2,\ldots,1,2,3\) decomposition of the **same** closed \(M\). Consecutive handles of the same index may be grouped. Its thick levels are among the stages just bounded.

## 3. The pre-geometrization width comparison

Use [Scharlemann and Thompson, *Thin position for 3-manifolds*, 1994](https://web.math.ucsb.edu/~mgscharl/papers/thinpostn.pdf), definitions on printed pp. 232–234 and the non-Haken corollary on p. 236. Their width of a decomposition is the decreasing multiset of complexities of its thick levels, where a connected positive-genus component contributes \(2g-1\), a sphere contributes zero, and disconnected contributions are summed. Their corollary says that a closed irreducible non-Haken manifold of Heegaard genus \(g\) has minimum width the singleton \(\{2g-1\}\). Here irreducibility is an actual hypothesis, and the Loop Theorem with \(\pi_1M=1\) rules out a positive-genus two-sided incompressible surface. Thus this is genuinely the non-Haken case, without using 3D Poincaré or recognizing the manifold as \(S^3\).

If \(g(F)\le\nu\), then \(h+1\le\nu\) (since \(l\ge2\)) and \(l+k+1\le\nu\) (since \(h>k\)). Equations (3)–(4) give every thick level complexity at most \(2\nu-1\), including disconnected inside levels. Its width is strictly smaller than \(\{2\nu+1\}\) in the actual lexicographic order, contrary to the assumed least genus \(\nu+1\). This proves (1).

The two original frontier Euler formulas are
\[
               g(F)=h+k_2-k+1-\delta_2
                    =l+k+2+b_0-\beta_0 .
\]
Each of the two distinct native outside regions has its genuine native cuff and another frontier, so \(\beta_0\ge2\). Substituting (1) proves (2). For example it already rules out one extra exterior region at arbitrary cutoff complexity in the maximal one-cuff genus-four base \((\nu,h,k)=(4,2,1)\). There is no general recognition claim outside the marked midpoint hypotheses.


## 4. Removing the remaining width equality by an adjacent true handle pair

In fact the same genuine residual satisfies
\[
 \boxed{\quad
 g(F)\ge\nu+2,\qquad
 b_0\ge h-k+\beta_0,\qquad
 r\ge\delta_2+2,\qquad
 k_2\ge l+k+1+\delta_2 .
 \quad}
\tag{5}
\]
For the proof choose the simultaneous tight high-cutoff and thin low-core marking of the actual cutoff construction. All genus, rank and local band statements here concern those actual moved footprints. The mixed-region disk and count assertions use this geometric-minimum marking; they are not bigon exclusions for an arbitrary nontight diagram.

**A true adjacent pair.** Suppose \(g(F)=\nu+1\), and an actual inside pure disk and an actual extra exterior pure disk have zero or one common corner. Put their disk products last on their respective forward sides. They are actual disks, so there are no own base bands whose order must follow them. The exterior disk joins to the connected exterior side and raises its boundary genus by one; all earlier exterior disk stages have genus at most \(g(F)-1=\nu\). Their earlier nondisk and native stages retain the bound \(l+k+1\le\nu\).

If the chosen inside disk edge is not a bridge of the actual inside attachment graph, use a spanning tree avoiding it. All earlier inside disk stages then end at connected genus \(\nu\), as in (3), and the earlier tree/nondisk bounds are unchanged. If it is a bridge, instead use spanning trees in the two genuine components of that graph with the bridge removed. Process the other regions in the same nondisk-first order on these components and add the postponed bridge only at the end. Both branches have positive genus at every stage after their original core handlebodies are present: choose one original core in each and extend its intrinsic orientation character across the already attached genuine pure bundles using the true horizontal trivializations. This is a nonzero character; by the partial \(H_2=0\) argument its component has positive connected boundary genus. Early thick stages have total genus at most \(h+1\) as before. The final inside disk-only stages before the bridge have two positive-genus components of summed genus at most \(g(F)\). Their Scharlemann–Thompson complexity is therefore at most \(2g(F)-2=2\nu\). No earlier thick stage reaches complexity \(2\nu+1\).

After reversing the exterior order, the two postponed handles are adjacent at the real \(F\): a last inside \(1\)-handle and a first exterior \(2\)-handle. Their belt circle and attaching circle are exactly the actual two pure-disk midpoint contours, with one transverse intersection for each literal common corner in the genuine local frontier link. With one corner this is an ordinary adjacent cancelling \(1/2\)-handle pair. In particular a genuine bridge cannot give the one-corner case, because its belt separates the connected \(F\). With zero corners the attaching circle can be pushed off the \(1\)-handle feet using its actual disjointness from the belt, and the two real handles commute in the opposite order. Concretely cutting the \(1\)-handle at its co-core exposes the two spots, and the disjoint attaching curve can be put on the prior boundary away from both. This is the real same-manifold interchange of disjoint handles. The intermediate \(2\)-handle compression cannot increase the Scharlemann–Thompson complexity, including when it separates or produces a sphere. After both handles the boundary is the original \(F\) compressed by the exterior disk (connected genus \(\nu\), since that disk product was a last nonseparating \(1\)-handle in forward exterior order). In either case the only former thick level of complexity \(2\nu+1\) is gone. Thus the actual pair would contradict thin width. This proof handles a zero pair with a separating inside belt, not just nonseparating co-cores.

**Such a true pair is forced at equality.** Let \(m\) be the number of projected ordinary cutoff doubles in the tight marking. Draw the actual pure contour graph on \(F\); at each double its two pure-contour arcs cross with alternating rays. The complement is the genuine mixed faces and the \(k\) actual annular bank pieces (with physical corner occurrences retained), as in the one-cuff mixed-defect calculation. The graph has Euler characteristic \(-m\), counting wholly smooth contour circles as zero, and the banks have Euler characteristic zero. Each double gives two mixed corners. A true mixed disk has at least four corners. Indeed its actual horizontally lifted boundary alternates between the real cutoff families at every corner. Zero corners would give a disk bounded by a whole essential cutoff; two corners would give an actual empty bigon between a pair of real curves in geometric minimum, impossible. The simultaneous geodesic high cutoffs and thin parallel low cutoffs realize these actual pairwise minima. Nondisk mixed components have nonpositive Euler characteristic. Hence
\[
                 \chi(F)=\chi_{\rm mix}-m\le-\tfrac12m,
                 \qquad m\le4(g(F)-1).
\tag{6}
\]
Each pure region has positive even corner degree, by the real unique pure bank and independent capped support classes in the multi theorem, or its one-cuff version. In particular both genuine native outside regions have at least two corners.

Put \(A=h-k>0\) and \(L=l+k\ge3\), so \(\nu=A+L\). At width equality \(g(F)=\nu+1\) the frontier Euler equations give
\[
                   b_0=A-1+\beta_0,\qquad k_2=L+\delta_2 .
\]
The number \(B\) of actual extra outside disks satisfies \(B\ge b_0-(\beta_0-2)=A+1\), because any extra nondisk contributes at least one to \(\beta_0\), and each native contributes at least one. The actual inside disk count \(D\) is at least \(k_2-\delta_2=L\). If every pair of such disks had at least two corners, counting all outside regions gives
\[
          m\ \ge\ 2BD+2(b_0-B+2)\ \ge\ 2(A+1)L+4 .
\]
Here the remaining outside regions, including both natives, were charged their actual minimum two. At equality (6) says \(m\le4\nu=4(A+L)\). The lower excess is \(2(A-1)(L-2)\), strictly positive if \(A>1\). If \(A=1\), equality throughout forces \(b_0=B=2\) and \(D=L\), every extra row has exactly two literal contacts at every inside disk column, and there is no other extra contact. Both extra rows therefore have mod-two rank zero, contradicting the actual positive corner rank of the one-cuff theorem §5 or the multi-core theorem §4. Thus in all cases there is a literal disk pair with zero or one corner. The already proved adjacent move eliminates the width equality and proves (5).

Finally every pure inside disk has at least four genuine corners in this same tight marking. For high-high faces this is the real uncapped geodesic bigon exclusion; faces with a low endpoint are actual thin rectangles as in the multi-core theorem (including thin same-low core doubles). Nondisk inside components have at least two, and their number is at most \(\delta_2\). Thus (5) also gives the genuine tight-corner bound
\[
                         m\ge4(l+k+1)+2\delta_2 .
\]
For a single maximal \(H=N_{2,1}\) at \(\nu=4\), \(\beta_0=2\), so \(b_0\ge3\), and this gives at least sixteen doubles, or at least eighteen when \(\delta_2=1\). No condition is inferred about an arbitrary unmarked Heegaard splitting.
