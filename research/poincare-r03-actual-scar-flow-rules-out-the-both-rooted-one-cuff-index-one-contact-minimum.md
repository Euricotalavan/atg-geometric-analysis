# Actual scar flow rules out the both-rooted one-cuff index-one contact minimum

Supply a genuine strongly irreducible genus-\(g\) Heegaard level of an oriented integral homology sphere, genuine nonseparating opposite meridians \(a,b\) with \(n>0\) contacts globally minimum among the genuine opposite nonseparating meridian pairs of that level, and a genuine complementary seam component \(S_0\) with one cuff and index one in the cut-back \(a\)-bank. Use the actual complementary surface \(T\), its two true scar disks, the scar-punctured \(\widetilde T\), and the actual graph \(G\) dual to cutting on the real successive \(b\)-intervals, as in the [one-cuff lasso theorem](poincare-r03-a-one-cuff-index-one-seam-component-at-contact-minimum-has-a-marked-lasso-and-homology-depth-screen.md). Let \(r\) be the actual vertex at the seam cuff.

Then \(r\) cannot meet both actual scars in a genuine open interval between \(b\)-ends. This removes the whole both-rooted one-cuff index-one contact minimum, not just an unsigned graph configuration. The case where the true cuff vertex misses at least one scar remains outside this conclusion.

The key general identity is a mod-two conservation law on the actual cut graph, with values in the integral level surface's reduced homology \(H_1(T;\mathbb F_2)\). When the graph shapes from the two rooted scar walks apply, this makes the actual original \(b\)-class vanish in \(H_1(A;\mathbb F_2)\), contradicting its genuine primitivity.

## 1. Actual closed interval classes and their vertex conservation

Label the two true filled scar disks \(D_+,D_-\). Take interior basepoints \(p_+,p_-\) and a fixed actual path \(\rho\) between them in the connected \(T\). No simplicity or disjointness condition on this one homology access path is needed. For every endpoint of a true cut-open \(b\)-interval, choose a path inside its own actual scar disk to the corresponding \(p_\pm\). Use these same paths for all its cut-side copies. For an interval \(e\), add its two endpoint paths and, if its endpoints are on different scars, add the same path \(\rho\). This is a \(\mathbb F_2\)-cycle in \(T\). Denote its true homology class by \(c_e\in H_1(T;\mathbb F_2)\). A same-scar return uses no cross-scar path.

Let \(J\) be the actual edge set of spanning intervals (endpoints on different scars), and put \(j=|J|\). Its edge sum is a mod-two graph cycle: follow the actual parallel circle to either scar, meeting every genuine endpoint on that scar once. It is a closed graph walk and reads each same-scar return twice, each spanning edge once and no opposite-scar return, as in the [exact scar calculation](poincare-r03-a-one-cuff-index-one-seam-component-at-contact-minimum-has-a-marked-lasso-and-homology-depth-screen.md#2-exact-graph-homology-and-the-scar-class). In particular every graph vertex has an even number of actual spanning incidences, counting both sides for a loop.

For any genuine cut region \(R_v\), view its whole mod-two boundary as a chain in \(T\) by gluing back its collars. This boundary is zero in \(H_1(T;\mathbb F_2)\), since it bounds the actual surface chain. The boundary portions along the cut intervals are exactly its true incidences to edges of \(G\), even when both sides of an edge occur at the same vertex. Replace each such portion by the cycle defining \(c_e\). The added copies of \(\rho\) cancel because the spanning incidence number at \(v\) is even. The remaining difference consists only of the old scar subintervals and the endpoint paths in the filled scar disks, with possibly the whole genuine seam cuff at \(r\). The cuff itself is nullhomologous in \(T\) because it is its sole boundary. After removing that cuff term the difference is a cycle in the disjoint filled disks, so is zero in homology. This proves the actual conservation relation
\[
               \sum_{\text{true incidences at }v} c_e=0
                  \quad\text{in }H_1(T;\mathbb F_2).
\]
In particular the class of a bridge is zero: sum the displayed equations over all vertices of one component on cutting that bridge. On a simple cycle with only bridge branches attached, the class \(c_e\) is constant along the cycle. For two simple cycles meeting at just one vertex it is constant on each cycle separately, by the equations at their other vertices (a loop has only its one edge). These are conclusions from actual sides of the cut, not a choice of abstract cuff classes independent of the level.

## 2. The absolute class of the original opposite meridian

Restore the actual selected \(a\)-disk product to obtain the original \(A\). Its product with the two attached end scar disks is a genuine ball. Pick a true path \(\tau\) in it from \(p_+\) to \(p_-\). The actual \(b\)-rim consists of the \(n\) old intervals together with the \(n\) genuine tracks across the restored \(a\)-collar. Each collar track joins opposite scars. Any such track, joined to \(p_\pm\) by its two prescribed scar endpoint paths, differs from the common \(\tau\) by a cycle in that actual restored ball. It therefore has the same relative homology there. In summing over the \(n\) tracks, the endpoints are exactly all the ends of the actual old intervals, not a chosen repartnering of them.

Let \(\iota:T\hookrightarrow A\) denote the inclusion after restoration. The track calculation gives
\[
        [b]=\iota_*\!\left(\sum_e c_e\right)
                      +(n\bmod2)[\rho+\tau]\quad\text{in }H_1(A;\mathbb F_2).
\]
Indeed the interval closures include \(j\) copies of \(\rho\), while the joining tracks give \(n\) copies of \(\tau\). The numbers have the same parity, since \(n-j\) is twice the number of returning intervals at one scar. Thus the last term is a genuine absolute cycle, and vanishes in particular when \(n\) is even. This formula gives conservation from the same marked physical handle restoration; it does not assert that an arbitrary symbolic matching of endpoints has this property.

The true opposite \(b\) is nonseparating, so its class is primitive in the actual meridian Lagrangian of the \(B\)-bank. In an integral homology sphere, the true two meridian Lagrangians are complementary integral summands of \(H_1(\Sigma;\mathbb Z)\), with the quotient by the \(A\)-lagrangian identified with \(H_1(A;\mathbb Z)\). It follows that the image of \(b\) in \(H_1(A;\mathbb F_2)\) is nonzero.

## 3. Apply both rooted scar-walk restrictions

Suppose the actual cuff vertex meets both scars as stated. If \(J\) is empty, the [both-rooted scar-walk theorem, §3](poincare-r03-both-rooted-scar-walks-in-an-actual-one-cuff-index-one-chart-force-a-short-cycle-structure.md#3-the-exact-empty-spanning-branch) gives the actual single simple cycle of \(n\) edges. Here \(n\) is even since all intervals are same-scar returns. By §1 all of its \(c_e\) are one class, so their total sum vanishes.

If \(J\) is nonempty, the [actual antipodal shape theorem](poincare-r03-the-actual-both-rooted-nonempty-spanning-one-cuff-minimum-has-a-cycle-and-two-antipodal-paths.md) gives a genuine simple cycle \(J\) of even length \(j\), with \(n\) even. There are these possibilities:
* If there are no returning edges, \(J\) is the whole graph and its cycle contributes an even multiple of one class.
* If the two paths of returning edges have distinct distal ends, both are actual bridge paths. Their coefficients are zero, and again the even \(J\)-cycle has total class zero.
* If the two return paths share their distal end, their union is a second actual cycle of length \(2t=n-j\), meeting \(J\) only at the antipodal vertex. Each cycle has even length and constant class on its edges, so both sums vanish.

All these cases give \(\sum_e c_e=0\) and even \(n\), so §2 gives \([b]=0\) in the actual \(A\)-bank modulo two. This contradicts its primitive nonseparating opposite class and excludes the supplied both-rooted incidence. No finiteness or simple-connectivity assumption beyond the stated integral homology-sphere marking is needed.