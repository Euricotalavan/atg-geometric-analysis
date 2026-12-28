# The actual ramified locus of every oriented simple threefold branched cover of a closed oriented three-manifold is mod-two nullhomologous by the local derivative frame defect

**R677 — actual ramified mod-two parity, and consequent unrestricted fixed-splitting normalization.** Let
\[
                            p:Q\longrightarrow Y
\]
be a genuine orientation-preserving simple degree-three branched covering of closed connected oriented three-manifolds, with actual tame embedded branch link \(K\subset Y\), the actual simple local branch model along each branch interval, and no branch-graph vertices. It is sufficient to supply a smooth oriented target \(Y\) (in our actual application \(Y=S^3\)); the original cover may be given in tame/PL charts. Denote by \(R\subset Q\) the entire actual ramified link, i.e. the degree-two normal branch locus upstairs, not the ordinary singleton elevation. Then
\[
                         \boxed{\quad [R]=0
                                      \text{ in }H_1(Q;\mathbb F_2).\quad}
\tag{1}
\]
No integral nullhomology or separate nullhomology of each component is asserted. The theorem uses a real local normal derivative-frame calculation and the global orientable-three-manifold parallelization theorem, not simple connectivity, the homology sphere condition, or a putative knot recognition.

In particular for **every** supplied actual positive-genus simple-threefold trivial-string bridge splitting over \(S^3\) as in @08:47:57.866059Z, the sole mod-two obstruction of that exact normalization criterion vanishes automatically. Therefore the actual source admits a same-source, same-exhibited-genus, same-exhibited-bridge-number compatible kernel regluing giving a genuine single disk-bounding ramified knot and genuine single lower branch knot, now without any homology sphere hypothesis on the original closed oriented source. The new disk's singleton contacts, integral ramified/singleton linking, actual diagram crossings, and source recognition remain open; none is deduced by the present parity proof.

## 1. A genuine smooth model for the given actual branch tubes

We first explain why the derivative calculation is on the actual given cover, even when one starts from a tame topological or PL simple link chart. Take the genuine smooth target manifold \(Y\). A tame link may be taken to be a smooth link after a genuine ambient homeomorphism/isotopy of its polygonal representative (smooth each finite ordinary corner in disjoint small neighborhoods, using the actual local arc coordinates). In the \(S^3\) application this is the ordinary standard smooth target. If the original link was described by an ambient tame identification with that representative, transport the smooth target coordinates back by the indicated actual identification. This changes no literal topological branched data or the mod-two class under discussion. Fix a smooth oriented tubular product \(S^1\times D^2\) for every now smooth branch component. Their normal real oriented rank-two bundles over circles are trivial; choosing a normal framing gives the actual product. Choose their genuine disjoint open interiors sufficiently small.

On \(U=Q\setminus R\), the actual \(p\) is a local homeomorphism **also at the literal singleton elevation of \(K\)**, by the actual simple normal model. Pull the target smooth structure back in its ordinary local inverse charts on \(U\); transition functions are those of genuine target coordinate charts because \(p\) is a local homeomorphism there. Thus \(U\) is a smooth oriented manifold and \(p|_U\) is a smooth orientation-preserving local diffeomorphism. There is no claim that all of \(U\) maps to \(Y\setminus K\); in particular the singleton ordinary branch-elevation neighborhoods are included with their actual regular inverse charts.

Extend this smooth structure over the actual ramified cores using their real product charts. Here is an exact way to make the local normal derivative model compatible also around each circle, without requiring that arbitrary old topological chart changes were smooth. Over the genuine punctured target product tube \(S^1\times(D^2\setminus\{0\})\), the original ordinary covering is the actual threefold covering classified by its monodromy. The meridian is a transposition \(\tau\). The longitude and meridian commute in this punctured tube, so the actual longitude permutation lies in the centralizer \(\{1,\tau\}\subset S_3\). Hence the actual ordinary restricted cover has its degree-one singleton component and its genuine connected double moving-sheet component. On the latter a direct smooth model is
\[
 \begin{split}
  &([0,1]\times D^2)/\big((1,u)\sim(0,\varepsilon u)\big),
       \qquad \varepsilon=+1\text{ or }-1,\\
  &p_{\rm loc}([t,u])=\big(t\bmod1,u^2\big).
 \end{split}
\tag{2}
\]
Here the choice of \(\varepsilon\) realizes precisely the given longitude permutation of the moving sheets. The radial disk scale can be chosen to match the target tube radius; taking unit radius in product coordinates is harmless. The unbranched singleton component has the true degree-one product chart. On the punctured products the model (2) has exactly the actual given meridian and longitude actions, so ordinary covering classification and path lifting identify it over the actual target with the real punctured moving component, after a genuine sheet labeling. Completing the double normal disks at \(u=0\) identifies the literal actual ramified circle, using the unique local simple branch completion; the identification is a homeomorphism of the actual branched tubes. To check extension locally, use a small product interval along the branch and the actual \(u\mapsto u^2\) disk branch chart: both completions add exactly the same unique ramified preimage over each actual core point, and continuity follows from the radial punctured-disk charts and their actual completion. Longitude gluing (2) is already smooth and orientation-preserving. Thus this supplies smooth coordinates on the actual source tube and agrees with the previously pulled-back ordinary smooth atlas on \(u\ne0\), since \(p_{\rm loc}\) there is a smooth local diffeomorphism. The genuine smooth structures on the various source pieces glue. The underlying topological source, actual core set \(R\), and given covering are retained. In particular the genuine small normal chart around any chosen actual point of \(R\), after taking only a short branch interval, is now literally
\[
                  (u_x+\mathrm i u_y,t)
                        \longmapsto ((u_x+\mathrm i u_y)^2,t)
\tag{3}
\]
in oriented real coordinates. One may orient the two normal coordinate disks and branch interval jointly to match the given source and target orientations. Both sides of (2) and (3) are the genuine actual local models, not exterior branch data changed by a smoothing perturbation.

The preceding construction needs only the usual actual simple tame link charts and ordinary covering classification on the true punctured product. If the cover was already given in compatible smooth branch charts, use those directly. In either case \(Q\) and \(Y\) are now closed oriented smooth three-manifolds and the derivative of the original actual \(p\) is an orientation-preserving tangent isomorphism at every point of \(U\).

## 2. Compare two genuine global tangent frames

Use Stiefel's actual three-manifold parallelizability theorem: every closed smooth orientable three-manifold is parallelizable. For exact primary proofs, see R. Benedetti and P. Lisca, *Framing 3-manifolds with bare hands*, [arXiv:1806.04991v2, Theorem 1 on PDF p.1](https://arxiv.org/pdf/1806.04991#page=1), and V. Bais and D. Zuddas, *On Stiefel's parallelizability of 3-manifolds*, [arXiv:2207.12881v2, theorem on PDF p.1](https://arxiv.org/pdf/2207.12881#page=1), the latter with its elementary Heegaard-splitting proof. Both directly state the theorem for closed orientable smooth three-manifolds. Apply it to the actual \(Q,Y\) with the genuine atlases of §1. Choose any global positively oriented smooth tangent frames \(F_Q,F_Y\). Such a frame is a linear trivialization \(\mathbb R^3\to T_xQ\) or \(T_yY\) at each indicated point. The target and source need not be diffeomorphic to a known sphere to admit these frames.

Define the following genuine continuous (indeed smooth) map on the actual ordinary-in-the-source complement \(U\):
\[
              C(x)= F_Y(p(x))^{-1}\circ
                                dp_x\circ F_Q(x)
                        \ \in GL^+(3,\mathbb R).
\tag{4}
\]
It is defined at every ordinary point of the actual cover, including the unramified singleton elevation, because the derivative is an orientation-preserving isomorphism there. Let
\[
 \eta\in H^1(GL^+(3,\mathbb R);\mathbb F_2)
\]
be its unique nonzero class. The group \(GL^+(3,\mathbb R)\) deforms to \(SO(3)\) by positive polar decomposition. The unit quaternion double cover of \(SO(3)\) exhibits its fundamental group as \(\mathbb Z/2\), so \(H^1(GL^+;\mathbb F_2)\cong\mathbb F_2\) by first homology/duality. Equivalently \(\eta\) is the class detecting the ordinary nontrivial double cover of the oriented frame-change group. Pull it back:
\[
                                a=C^*\eta\in H^1(U;\mathbb F_2).
\tag{5}
\]
This is an actual globally defined cohomology class on the entire complement of exactly the original ramified cores. We do not need to specify its evaluation on arbitrary longitudinal or old handle loops. In spin language it is the difference between the spin structure on \(TQ|_U\) induced by the global source frame and the one obtained by transporting the target framed spin structure through the actual \(dp\); the frame-register construction (4)–(5) avoids having to assume this interpretation.

## 3. The actual small normal ramified meridian has a once-rotating differential

Choose a genuine ramified component and an actual small oriented transverse normal disk \(D\) at one point of it, in the short true chart (3). Its genuine meridian \(\mu=\partial D\) lies entirely in \(U\); write \(u=\epsilon e^{\mathrm i\theta}\) along it in the real coordinates, \(0\le\theta\le2\pi\), keeping the branch parameter \(t\) fixed. Here \(\epsilon>0\) is taken small enough within that actual normal chart.

Compare first the local positive **Cartesian** coordinate frames on the source and target of (3). In these frames the genuine matrix of the original local differential is
\[
             Dp(\epsilon e^{\mathrm i\theta},t)
                 =
               \begin{pmatrix}
                    2\epsilon\cos\theta&-2\epsilon\sin\theta&0\\
                    2\epsilon\sin\theta& 2\epsilon\cos\theta&0\\
                         0&0&1
                 \end{pmatrix}.
\tag{6}
\]
The target normal **basepoint** runs around the target meridian twice, but the derivative **frame** rotates only once: the complex derivative of \(u^2\) is \(2u\), so its argument is \(\theta\), not \(2\theta\). Deforming the positive scalar \(2\epsilon\) to \(1\) gives the genuine loop of rotations by \(0\) through \(2\pi\) about the real branch axis in \(SO(3)\). It is its nontrivial fundamental group element: in unit quaternions the lift of this loop starting at \(1\) is \(\cos(\theta/2)+\mathbf k\sin(\theta/2)\), with endpoint \(-1\). Thus \(\eta\) evaluates \(1\) on the local matrix loop.

The global frame comparisons in (4) do not change that mod-two evaluation. Indeed the real source Cartesian coordinate frame and the global frame \(F_Q\) restrict to an actual transition map into \(GL^+(3)\) defined on the **whole** small source transverse disk including its core point; hence its restriction to \(\mu\) is a nullhomotopic loop. The same is true of the real target global-to-Cartesian transition on the whole small target transverse disk. Composing the latter with the true map \(p|_D\) gives a transition loop along \(\mu\) which still extends over this real source disk, including the center, even though \(dp\) itself is singular at that center. In particular the twice-winding target base path has no transition-loop contribution. The actual global matrix loop \(C|_\mu\) is the local matrix loop (6) multiplied on the left and right by these two genuinely nullhomotopic transition loops or their inverses, according to the change-of-basis convention. Contract them to constants in \(GL^+\); multiplication by the terminal constants does not change the nontrivial loop class, because \(GL^+\) is connected. Thus \(C|_\mu\) has exactly the nontrivial parity of (6), and
\[
                                  \langle a,[\mu]\rangle=1
                                   \quad\text{in }\mathbb F_2.
\tag{7}
\]
This is also the direct spin check: the source Cartesian frame extends over its actual disk and is spin-closed along its boundary, whereas its actual derivative target frame acquires the single \(2\pi\) rotation and so does not have a closed lift in the quaternion double frame cover. No arbitrary longitudinal framing or change of sheet label can affect this local mod-two comparison. It applies to one true meridian for every actual ramified component, regardless of its genuine longitude holonomy in (2).

At an actual singleton branch-elevation point the covering has local degree one, and the true differential is nonsingular across that point; indeed the class \(a\) was defined there already. In particular there is no missing additional normal parity contribution from the singleton locus, whose core was not removed from \(U\). This is why the result concerns precisely the true ramification divisor \(R\), rather than the whole lifted branch link.

## 4. Actual relative Thom map and the vanishing of the ramified class

Use the genuine cohomology exact sequence of the pair \((Q,U)\), with coefficients \(\mathbb F_2\):
\[
 H^1(Q;\mathbb F_2)\longrightarrow H^1(U;\mathbb F_2)
        \xrightarrow{\delta}H^2(Q,U;\mathbb F_2)
        \xrightarrow{j^*}H^2(Q;\mathbb F_2).
\tag{8}
\]
Excision in the genuine disjoint actual normal product tubes of every component of \(R\), and the normal rank-two Thom isomorphism, identify
\[
                       H^2(Q,U;\mathbb F_2)
                                  \cong H^0(R;\mathbb F_2).
\tag{9}
\]
For clarity an actual small normal transverse disk and its boundary, as used in §3, give a genuine relative two-cycle of \((Q,U)\) detecting the Thom coordinate of that component. By naturality of the connecting map, or directly from the relative cochain definition,
\[
             \left\langle\delta(a),[D,\partial D]\right\rangle
                         =\left\langle a,[\partial D]\right\rangle
                         =1 .
\tag{10}
\]
Therefore (7)–(10) say that \(\delta(a)\) is the Thom class of the **entire actual** disjoint ramified locus, with coefficient one on every component. Its image under \(j^*\) is the Poincaré dual of \([R]\in H_1(Q;\mathbb F_2)\); this is the usual actual normal Thom description of the dual class of a closed embedded link. Exactness of (8) gives \(j^*\delta(a)=0\), and Poincaré duality in the actual closed oriented \(Q\) gives \([R]=0\). This proves (1).

The same local computation in a true oriented normal chart \(u\mapsto u^e\) would give meridian evaluation \(e-1\bmod2\). Thus the differential-frame comparison is genuinely a ramification parity phenomenon, although our statement and actual normalization application use only the stipulated simple degree-three charts. No unverified higher-order branching global normalization is needed.

## 5. Apply the exact actual mod-two bridge criterion

For the original actual problem take \(Y=S^3\), and any supplied genuine positive-genus simple-threefold trivial-string bank bridge presentation as in @08:47:57.866059Z. Its original literal total ramified link has the automatically vanishing class (1), whether or not the closed oriented source is an integral homology sphere. The exact same-source same-genus mod-two if-and-only-if theorem @08:47:57.866059Z therefore yields a genuine compatible kernel regluing with literal new ramified knot bounding an actual embedded disk and a genuine single new lower branch knot. The actual construction retains the within-bank proper arcs and lower bridge count, preserves the filled source and its upper Heegaard splitting via the ordinary collar comparison, and uses the exact full projected even-total ramified braid theorem @08:35:14.960697Z. This is a transfer through the necessary and sufficient criterion for the **supplied** actual bridge presentation; it does not require an arbitrary new branched chart or assert any new bridge complexity bound.

Neither the vanishing mod-two class of the old ramified link nor the new existence of some spanning disk forces the contact number with the singleton elevation to be small. The final relative ramified-mark isotope may move the singleton marks. No claim is made about preserving any old particular spanning disk, the original ramified isotopy class, the integer linking number, other marked bank words, or recognition of an arbitrary closed source as a sphere. QED.
