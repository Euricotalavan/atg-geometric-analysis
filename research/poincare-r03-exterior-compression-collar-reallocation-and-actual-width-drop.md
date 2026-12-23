# Exterior compression reallocation lowers the actual complementary handle peak

In the [actual bordered-carrier recut](poincare-r03-actual-bordered-kernel-carrier-width-and-primitive-lid-gate.md), §§1 and 3, write \(Y\) for the genuine interior, \(F=\partial Y\), and \(Z=\overline{M-Y}\) for the graph of true cut handlebodies joined along the real \(Q\) faces. Assume the actual \(Q\) faces inject in \(Z\), as they do under the original strongly irreducible carrier assumptions. Suppose \(\mathscr E\) is a genuine finite disjoint system of proper compressing disks for \(F\) in \(Z\). Delete circular intersections of the system with \(Q\), retaining its true boundary. There is a physical reallocation of boundary-attached balls across \(F\), preserving the actual inside topology and its handle-order bound, after which the genuine complementary crosscut peak is lower by exactly
\[
 \sum_r \operatorname{rank}\pi_1(Q_r)
 -
 \sum_S \operatorname{rank}\pi_1(S).
\]
Here \(S\) runs over the real connected cut surfaces of \(Q\) along the full remaining disjoint proper arc system \(\mathscr E\cap Q\). The assertion allows separating cuts and real disk pieces, and does not assert that the drop is positive or sufficiently large in every carrier.

## 1. The boundary-attached ball at one real outermost subdisk

Take an actual outermost subdisk \(D\) of some disk of \(\mathscr E\), bounded by an actual proper \(\gamma\) in a \(Q\) face and an actual interval \(a\) in \(F\), with its interior in one cut vertex, say \(A'\). Initially \(a\) is the real compressed lid interval: no abstract closed return or basepoint conjugate is substituted. In the actual \(A'\), take a small product thickening of the genuine proper disk \(D\); its lateral annulus along \(\partial D\) meets the boundary in a rectangle about \(a\) and a rectangle about \(\gamma\), with the two short end intervals in the actual cuff collar. Take a small boundary collar of this same \(\gamma\)-rectangle into the other actual cut vertex \(B'\), with its two end rectangles on \(F\). Their union \(W\) is a real ball (two balls glued across the genuine \(\gamma\)-rectangle), with \(W\cap F\) one disk, made of the \(a\)-rectangle and its two short end extensions. Everything can be chosen inside arbitrarily small collars of the named disk and arcs, disjoint from the other disks of \(\mathscr E\). This construction is symmetric with A/B interchanged.

Annex \(W\) to the actual \(Y\). The outward boundary disk of \(W\) replaces \(W\cap F\) by a true boundary isotopy; this is a boundary protrusion by one ball, not a new summand. The identification of old and new \(Y\) is a collar identification equal to the old one away from the physical move. Equivalently the \(\gamma\)-band in the genuine \(Q\)-product puts in one actual \(1\)-handle on \(Y\), attached along the two real end disks. The rest of the thick \(D\) is the real \(2\)-handle on its new boundary. Its attaching circle goes through this precise \(1\)-handle once along the single genuine \(\gamma\)-span, and its other arc is \(a\) on the original compressed lid. The ball construction is the embedded cancellation of that \(1/2\) pair. In particular it retains the old inside handle order; one is not required to recompute it from the enlarged central surface \(P\) with its additional band.

Outside the ball, \(A'\) is literally cut along \(D\) (including both true new spots), \(B'\) is only shaved by a collar of the actual boundary rectangle, and the new gluing surface is \(Q\) cut along \(\gamma\). The other cut vertices and other genuine faces are unchanged. Cutting a handlebody along a proper disk gives handlebodies even if the disk is separating or boundary-parallel; all components are retained. Shaving a boundary collar of a rectangle changes no handlebody. Thus this is again an actual complementary graph and crosscut chart, with the same number of complementary components since the outside too changes by a true collar isotopy.

## 2. Move the actual compression, not just its boundary class

First remove all initial closed intersection curves of the finite disk system with \(Q\). Each bounds on its actual \(Q\) face by that face's injection in \(Z\). Choose one innermost on an actual \(Q\)-disk across the whole system; no proper intersection arc can lie in its interior (all arc endpoints are on the true cuff). Replace the appropriate subdisk of the corresponding compression by a tiny push-off of this real disk, keeping the fixed boundary, meeting no other system disk, and discarding the old subdisk. This finitely clears the circles.

At a move, the chosen \(D\) is the real outermost piece on a current actual compression \(E\). With \(W\) chosen as above, \(W\cap E\) is precisely this boundary tongue and its very small collar across \(\gamma\), avoiding all other \(Q\)-intersection arcs and their actual ends. The piece of \(E\) left outside \(W\) is one proper disk \(E'\); its new boundary interval lies in the outward disk of \(W\). The old and outward disks of \(W\) have respectively the two boundary arcs of the actual tongue, with matching end points. The small ball with this thickened disk has the ordinary product chart cut into its two halves by the tongue, so the collar replacement carries the old boundary interval to the new one relative endpoints. Therefore \(\partial E'\) is the actual transported original compression boundary, still essential on the new frontier. All other system disks are unchanged. Exactly the one real arc \(\gamma\) has disappeared from their intersection with the new real \(Q\); the others have their same proper marked arcs in the cut faces, up to the tiny collar push-offs. Iterate until the entire original arc system has been cut. At each stage this argument uses a real outermost disc on a current proper compression, not a formal subword of an edge group. It applies even when, after earlier cuts, the next actual \(\gamma\) is boundary-parallel in its new \(Q\) component.

## 3. Exact rank accounting and the sufficient width gate

For the complementary genuine chart with \(v\) handlebody vertices, \(c\) actual gluing-face components, component count \(\ell\), and vertex genus sum \(G_{\rm cut}\), the outside crosscut peak is
\[
 G_Z=G_{\rm cut}+c-v+\ell .
\]
This is the real tunnel-then-spot construction in the cited bordered-carrier note, not a minimum-width estimate of a presentation. One move changes \(G_{\rm cut}\) by \(-1+\Delta v\): a nonseparating actual disk cut decreases total genus by one, and a separating one (including a boundary-parallel disk cutting off a genuine ball) increases the number of retained vertices by one without changing total genus. It leaves \(\ell\) fixed by the true collar isotope. The actual \(Q\) cut changes \(c\) by zero for a nonseparating \(\gamma\) and by one for a separating \(\gamma\). Thus \(\Delta G_Z=-1+\Delta c\). Since a proper arc cut increases total \(\chi(Q)\) by one, this is exactly the change in the sum of the ranks \(1-\chi\) of connected \(Q\)-components. Summing proves the exact displayed drop, independent of the order of peeling.

In an integral homology sphere the actual connected \(Y\)/outside decomposition has one real \(F\)-component per connected outside component by \(H_0\). If \(G_F\) is the sum of the genera of \(F\), then the real outside Euler characteristic also gives \(G_Z=G_F+\sum_r\operatorname{rank}\pi_1(Q_r)\) (use \(\chi(Z)=\chi(F)/2\) and the genuine vertex/face sum for \(\chi(Z)\)). After the reallocation the same equality holds with the actual cut \(Q\) surfaces \(S\), and the same \(F\) via collars. Thus in the positive least-genus \(g\) irreducible simply connected residual, if the old inside handle-order peak is at most \(g-1\) and
\[
 G_F+\sum_S\operatorname{rank}\pi_1(S)\le g-1,
\]
the retained inside order and this new exact outside order give genuine thinner width, contradiction as in the bordered-carrier lemma. For example the old inside peak can be the actual primitive-lid bound \(\min(r_A,r_B)\) for the reduced chosen systems. In the high-distance case \(d_{\rm AC}\ge4\), [the general distance-three theorem](poincare-r03-minimal-carrier-opposite-filling-and-four-hit-arc-distance.md), §5, supplies an actual exterior compression to begin with, but this theorem does **not** force its proper \(Q\)-arcs to be nonseparating or the sufficient width inequality to hold.


## 4. Actual homology ranks give a sufficient quantitative drop

Use a fixed field, and write \(R=\sum_r\operatorname{rank}\pi_1(Q_r)\) and \(R'=\sum_S\operatorname{rank}\pi_1(S)\) for the original and actual fully peeled faces. In the original homology-sphere carrier setting let \(i_A,i_B\) be the genuine maps from \(H_1(Q)\) to the direct sums of homology of the **original** actual cut vertices on the two sides. The combined map is injective: \(H_1(Q)\to H_1(\Sigma)\) is injective for connected \(P\), even when \(Q\) has several components. Indeed in the actual surface Mayer–Vietoris sequence the only combinations of cuff classes mapping zero in \(P\) are multiples of its whole oriented boundary, and that sum maps zero in \(Q\) component by component. The ambient homology-sphere Mayer–Vietoris map \(H_1(\Sigma)\to H_1(A)\oplus H_1(B)\) is injective and factors on \(Q\) through the two true cut-vertex maps. This proves the assertion.

The actual graph Mayer–Vietoris sequence for \(Z\) quotients its vertex homology by the real differences \((i_A u,-i_B u)\). Thus for the true common-face inclusion into \(Z\),
\[
 q=\dim\operatorname{im}(H_1(Q)\to H_1(Z))
   =\operatorname{rank} i_A+\operatorname{rank} i_B-R.
\]
In detail, a true \(u\in H_1(Q)\) maps to zero exactly when \((i_Au,0)=(i_Av,-i_Bv)\) for some actual \(v\in H_1(Q)\). This says \(u\in\ker i_A+\ker i_B\); their intersection is zero by the combined injection. The graph cycle summand does not change this kernel.

Let \(e\) count the actual nonseparating cuts when \(Z\) is cut along the disjoint genuine system \(\mathscr E\), counting a cut as nonseparating in its then-current component. The image of the homology of the actual cut \(Z\) in \(H_1(Z)\) has dimension \(G_F-e\). To see this, in the homology sphere each actual exterior component has one connected separating frontier by \(H_0\), and its \(H_2\) vanishes by the fundamental-class \(H_3(M)\to H_2(F_i)\) isomorphism for the actual two sides of that frontier. The exterior has \(b_1(Z)=G_F\) by boundary Euler characteristic. Reconstructing the actual \(Z\) from its disk-cut components attaches only the true \(1\)-handles at the paired spots. Those vertex homology groups inject, and the only additional homology is the cycle space of their restoring graph, whose rank is exactly \(e\).

All the final real \(Q\)-pieces jointly inject in \(H_1(Q)\): restoring each cut proper arc attaches a genuine band, so no old first homology is killed. In the original \(Z\) their images can be represented disjoint from the whole original disk system \(\mathscr E\). Indeed the peeled parts of these disks are inside the annexed balls, and the remaining parts have no contact with the final \(Q\)-pieces; push true boundary collars slightly inward if needed. Therefore
\[
 R'\ \le\ (R-q)+(G_F-e),\qquad
 G_Z^{\rm new}\ \le\ \min\{G_F+R,\;2G_F+R-q-e\}.
\]
This uses the actual transported cut subgroup, not a homological replacement for compressing disks. In particular, when each of the two genuine maps \(i_A,i_B\) is also individually injective on first homology, \(q=R\). In that case the sufficient outside peak condition is \(2G_F-e\le g-1\) if the actual inside peak is at most \(g-1\).

There is also a direct count interpretation of the drop. For an original connected \(Q_r\) cut by \(t\) actual proper intersection arcs into \(c_r'\) connected surfaces, the span of the relative arc classes in \(H_1(Q_r,\partial Q_r;\mathbb F_2)\) has dimension \(t-c_r'+1\). The real dual cut graph has \(c_r'\) vertices and \(t\) edges. A closed loop in \(Q_r\) records a graph cycle by its intersection vector with the arcs, and every graph cycle has such a representative: choose its real contacts in the specified arc banks and connect them through each genuine connected cut surface. Poincaré–Lefschetz pairing with \(H_1(Q_r;\mathbb F_2)\) identifies this rank with the relative arc-class span. Its sum over the real \(Q_r\)'s is exactly the width drop of §3. In particular the drop is at least the rank of the restrictions to \(H^1(Q;\mathbb F_2)\) of the genuine exterior disk dual classes; each such restriction is the sum of the actual intersection-arc duals. Neither this pairing nor the sufficient inequality forces enough exterior compressions or nonseparating arcs in every minimal carrier.


Equivalently, if \(V=\operatorname{im}(H_1(Q)\to H_1(Z))\) and \(W_E\) is the actual homology image of the compression-cut exterior, the sharper bound is \(R'\le R-q+\dim(V\cap W_E)\). Indeed the peeled face classes land in this intersection, and their kernel is at most the old kernel of dimension \(R-q\). The true exterior disk duals span the annihilator of \(W_E\) (their coordinates are the actual restoring-edge cochains in the graph of paired spots), so the rank of their restrictions to \(H_1(Q)\) is \(q-\dim(V\cap W_E)\). Using this actual intersection can save width where the coarser \(G_F-e\) bound does not.


## 5. Terminal annexation of the actual residual disks saves the nonseparating count as well

After the complete peel of §2, each residual genuine compression \(E'\) avoids **all** actual \(Q'\) interfaces and their cuffs. It is a genuine proper disk in a single actual cut-handlebody vertex. Take a small actual thickening of every such disk and annex it to the already collared inside, along its real annular boundary in the current frontier. These are only genuine \(2\)-handles; they do not use any new \(1\)-handle inside. Their actual attaching annuli are disjoint and their neighbourhoods can avoid all \(Q'\) faces. Append them **after** the old inside handle order transported through the collars. At each step the frontier undergoes its true surface compression, so the sum of genera cannot increase: a nonseparating boundary surgery lowers it by one, a separating one preserves it, and a surgery along a now inessential circle can add a sphere but not genus. Keep every actual boundary component, including any spheres. The already known inside genus peak is therefore still valid.

The outer complement is exactly the peeled actual cut vertices, further cut along these genuine \(E'\)'s, joined along the same actual \(Q'\). Write \(m=|\mathscr E|\), and let \(e\) be its nonseparating-cut count **in the whole exterior**, as in §4. The real spine of the spot cuts gives \(\ell_{\rm new}-\ell_{\rm old}=m-e\), since each actual proper disk cut in the exterior increases the total component count by one precisely when it separates. This \(e\) is the old one: the boundary tongue replacements carry the genuine exterior disk system under successive actual collar isotopies. It need not be the nonseparating count computed only inside individual vertices (the true Q graph could reconnect two split vertices). For the outside handleby-handle genus formula, cutting the actual vertices along those \(m\) disks changes \(G_{\rm cut}\) by \(-m+\Delta v\); the actual number of Q pieces is unchanged. Hence the new genuine outside peak is smaller by
\[
 \Delta G_Z=-m+\Delta v-\Delta v+\Delta\ell=-e
\]
in addition to the earlier peel drop. This calculation retains any new vertices, including actual balls.

Equivalently the new connected inside meets each new exterior component in exactly one actual frontier component, by the same \(H_0\) Mayer–Vietoris argument (the inside is still connected after these actual \(2\)-handles). Surface compression along \(m\) disjoint boundaries increases the total frontier Euler characteristic by \(2m\). As the number of frontier components increased by \(m-e\), its genus sum is precisely \(G_F-e\). The true outside crosscut peak after the **combined** peel and annex order is therefore
\[
                 G_Z^{\rm terminal}=G_F-e+R',
 \qquad
                 G_Z^{\rm terminal}\le
                    2(G_F-e)+R-q
\]
by the actual homology estimate of §4. With its sharper notation the second upper bound can be replaced by \(G_F-e+R-q+\dim(V\cap W_E)\). In a positive least-genus irreducible simply connected residual, an old inside peak at most \(g-1\) and any one of these genuine outside bounds at most \(g-1\) gives the same strict thin-width contradiction. The statement uses actual nonseparating compression disks and actual Q contact ranks; no fixed supply or sufficient number of either has been forced by the carrier hypotheses alone.


## 6. A separating compression can lower thin complexity without lowering total genus

Write \(G_0=G_F+R\) for the original outside total-genus estimate, \(d_Q=R-R'\) for the actual peel drop, and \(p\) for the number of positive-genus **actual tunnel-complement handlebodies** in the terminal outside chart of §5. Its Scharlemann–Thompson boundary complexity is
\[
                   2(G_0-e-d_Q)-p .
\]
Sphere components contribute zero, as in the actual thin-width convention. This quantity bounds all thick complexities of this exterior order, not merely one chosen cross-section. Build its genuine outside handlebodies by \(0/1\)-handles, then restore its actual crosscut tunnels by \(2\)-handles, as in the bordered-carrier atlas. A \(0\)-handle contributes a sphere; a \(1\)-handle merges two components or adds genus to one, so the boundary complexity is nondecreasing in this first part. Surface compression in the later \(2\)-handle part never increases it: a nonseparating compression lowers genus, an essential separating compression splits one positive-genus surface into two of the same total genus, and an inessential compression only creates an extra sphere. The reverse outside order therefore has the same upper bound. Appending the terminal actual \(2\)-handles after the transported inside order likewise never increases its complexity. In particular, if the old inside total-genus peak is at most \(g-1\) and
\[
                        2(e+d_Q)+p\ \ge\ 2(G_0-g)+2 ,
\]
this genuine linear decomposition has strict width below \(2g-1\), a contradiction at positive least genus in the irreducible simply connected setting.

This gives a one-unit improvement **for arbitrary actual Q topology**. Suppose the old inside total-genus peak is at most \(g-1\), the old outside bound is \(G_0\le g\), and there exists even one genuine exterior compression. Use just this one disk \(E\) in §§1–5. If it is nonseparating in its actual exterior component, or if any proper Q cuts supply \(d_Q>0\), its terminal total-genus estimate is already at most \(g-1\), so strict descent follows. Otherwise the one disk is separating and the total genus may remain as large as \(g\). Its boundary is an **essential separating** circle in the original connected frontier \(F_i\): it is essential by the definition of compression, and a proper separating disk splits the two banks of its boundary on \(F_i\) into different sides. Consequently its surface compression splits \(F_i\) into two actual positive-genus surfaces, not a sphere and a surface. The true terminal \(H_0\) star puts them on two different genuine exterior components, each with that single boundary component. The actual tunnel-complement handlebody in each component must have positive genus, since restoring the real tunnels uses only \(2\)-handles and ends with this positive-genus frontier. Thus \(p\ge2\) and the outside complexity is at most \(2g-2\), again giving strict descent. Other exterior components, sphere boundaries, and potentially separating Q arcs require no further restrictions.

In particular the dual-verified general Goda theorem forces this descent for a minimum actual carrier with \(d_{\rm AC}\ge4\), provided its actual primitive-lid inside bound \(\min(\operatorname{rank}\operatorname{im}\pi_1(P\to A),\operatorname{rank}\operatorname{im}\pi_1(P\to B))\le g-1\) and \(G_F+R\le g\) hold. No estimate on the number or topology of Q arcs is needed for this one-unit gate. Greater deficits still require actual information about \(e\), the Q-rank drop, or the number of positive-genus exterior components.


## 7. An exact additional complexity saving from the minimum normal system

Use the genuine exterior system of [the minimum-incidence normal-system theorem](poincare-r03-exterior-minimum-normal-disk-system-and-oriented-width-witness.md), §1, which normally generates the actual kernel on each original \(F_i\). Here the choice and minimum-incidence argument from that source is essential, rather than an arbitrary disjoint system. Every retained disk has positive original cuff incidence: a zero-contact one, after clearing its circular \(Q\) intersections, would lie in one original cut handlebody with boundary in one actual compressed lid face, which injects there. Its boundary would not compress the actual \(F_i\).

The minimum has a stronger nonredundancy consequence. Compress the original actual \(F_i\) along any earlier subset of these disks. If the boundary of another disk became null on a resulting closed surface, it would be in the normal subgroup of \(\pi_1 F_i\) generated by that earlier subset. To see the exact relation, use the actual \(F_i\)-collar with those true \(2\)-handles, carrying the other boundary circle through its untouched collar to the compressed level; a real disk there witnesses nullity in the collar-plus-handles. Deleting that other disk would preserve the original full normal kernel on **every** \(F_i\), lower total original cuff incidence by its positive count, and preserve the genuine system's disjointness. This contradicts the minimum. Because the peel transports the actual old frontier and disk markings, the same argument applies sequentially to the transported terminal disks \(E'\), not just to abstract compression slopes.

It follows already that every separating terminal compression splits one actual positive-genus boundary into two positive-genus boundaries and a nonseparating one can lose at most one positive-genus boundary. Thus with \(m=|\mathscr E|\) the number of final positive-genus frontier components is at least \(\ell+m-2e\). Their exterior tunnel-complement handlebodies are positive too, giving
\[
 c_{\rm outside}\le 2(G_0-d_Q)-\ell-m.
\]
So \(m\) genuine minimum-system disks each save at least one in actual outside thin complexity, apart from the genuine per-arc peel savings. This uses that all original reduced \(F_i\)'s have positive genus.

There is a sharper exact kernel count. For each actual \(F_i\) of genus \(g_i\), write \(J_i=\operatorname{im}(\pi_1F_i\to\pi_1Z_i)\), \(m_i\) for its selected disk count, and \(e_i\) for the genuine nonseparating-cut count in its exterior. The real collar with those \(2\)-handles has group **exactly** \(J_i\) by their normal generation. Reversing from its closed compressed faces gives a free product of the actual positive-genus closed surface groups and a free graph factor of rank \(e_i\): the physical restoring graph has \(m_i\) edges, one vertex per compressed component, and its cycle rank is the actual \(e_i\) by the matched outside \(H_0\) graph. The sum of the compressed genera is \(g_i-e_i\). Thus
\[
 \operatorname{rank} J_i=2g_i-e_i,\qquad
 \sigma_i=\#\{\text{actual positive-genus compressed faces of }F_i\}.
\]
The first rank equality also follows from the generating-set upper bound and honest homology-rank lower bound for this free product. The number \(\sigma_i\) is intrinsic to \(J_i\) by Grushko uniqueness (the positive closed surface groups are freely indecomposable and nonfree), so the formula can be used when the actual image group is known.

In this minimum system a compressed sphere can only occur as the **sole** vertex for its original \(F_i\). Indeed if its restoring-graph vertex met a different vertex, restore just that one actual edge, leaving all other disks compressed. The sphere with its one real scar removed is a disk and, with the corresponding half of the restored band tube, bounds the omitted disk's actual boundary curve on the partially compressed frontier. The older normal-closure argument would make that disk redundant, impossible. Connectedness of the genuine restoring graph gives the assertion. Hence
\[
                   m_i=e_i+\max(\sigma_i-1,0)
\]
exactly, with the case \(\sigma_i=0\) corresponding to a free \(J_i\) and one sphere vertex. This includes an untouched positive-genus \(F_i\) (\(m_i=e_i=0,\ \sigma_i=1\)).

For these minimum systems the exterior tunnel-complement handlebody count \(p\) of §6 is exactly the positive terminal frontier count \(\sum_i\sigma_i\). For a positive terminal frontier the corresponding handlebody is positive as before. A sphere terminal component of the actual exterior is a ball: the original outside is irreducible by its actual cut-handlebody and incompressible-Q gluings, and genuine proper disk cuts preserve irreducibility. A collar push of its single sphere boundary bounds the genuine interior ball. All Q pieces in this ball are disks (their groups inject into the original exterior via the actual proper cuts), so there is no tunnel to drill in that component. Its true tunnel-complement handlebody is a ball. If \(f=\#\{i:J_i\text{ is free}\}\), this yields the exact outside complexity
\[
       p=\ell+m-e-f,\qquad
       c_{\rm outside}=2(G_0-d_Q)-\ell-m-e+f .
\]
Each such free case has \(e_i=g_i\ge1\) in the reduced chart, so \(e\ge f\) and this refines the preceding sufficient bound. As before, it is a geometric width gate once the real disk system or actual image ranks are known, not a universal lower bound on them.

## 8. The homological Q-defect in original carrier ranks

Return to the original reduced carrier notation. Let \(r_X=\operatorname{rank}\operatorname{im}(\pi_1P\to\pi_1 X)\) and let \(h_X\) be the dimension of the **ambient** image of \(H_1(P)\to H_1(X)\), for \(X=A,B\). These are distinct ranks; put \(\kappa_X=r_X-h_X\). Let \(c=\#\pi_0 Q\), and let \(b\) be the actual number of cuffs and \(h\) the genus of \(P\). On the original \(H_1(\Sigma)\) over the same field as §4, set
\[
 U=\operatorname{im}H_1(Q),\qquad W=\operatorname{im}H_1(P).
\]
The original surface Mayer–Vietoris sequence gives \(\dim W=2h+b-c\): the \(c\) true boundary-sum relations from the respective connected \(Q\) components map to \(c-1\) independent relations in the actual connected \(P\) cuff span (only the overall boundary sum is already zero). We showed \(H_1(Q)\) injects in this same sequence, so \(\dim U=2g-2h-b+c\) by the actual Euler characteristic. The classes can be separated into the two subsurface interiors, hence are orthogonal in the symplectic pairing, and these dimensions give \(U=W^\perp\).

Let \(L_X=\ker(H_1\Sigma\to H_1X)\) be the actual meridian Lagrangians; they are complementary by the ambient homology-sphere gluing. The actual cut-vertex homology embeds in the original side's homology by restoring \(1\)-handles, so the \(i_X\) ranks in §4 are exactly the ambient projections of \(U\). The nondegenerate pairing gives
\[
 \dim(U\cap L_X)=g-\dim W+\dim(W\cap L_X):
\]
the pairing \(L_X\to W^\vee\) has rank \(\dim W-\dim(W\cap L_X)\) since \(L_X^\perp=L_X\). Applying this to the actual \(q\) formula of §4 gives
\[
 q=h_A+h_B-(2h+b-c)
   =G_F+c-\ell-\kappa_A-\kappa_B .
\]
In particular the nonnegative actual defect \(G_F-q\) equals \(\kappa_A+\kappa_B-c+\ell\). Another literal description is
\[
 G_F-q=b_1(\mathcal G)+
         \sum_{\text{actual }v}
         \dim\bigl(H_1(V_v)/\operatorname{im}H_1(Q\text{ incident at }v)\bigr).
\]
Indeed quotienting the actual graph Mayer–Vietoris sequence by the image of \(H_1(Q)\) kills both incident images at every vertex and retains its genuine graph cycle factor. This explains exactly what the \(G_F-e\) homology estimate of §4 can miss: graph cycles and vertex homology not supplied by the incident real faces. It does not force a bound on these defects merely from knowing the abstract carrier rank. For example a sufficient terminal genus inequality is
\[
             G_0+(\kappa_A+\kappa_B-c+\ell)-2e\le g-1
\]
together with the actual old inside peak at most \(g-1\); this is just the verified terminal rank estimate in original marked carrier quantities.
