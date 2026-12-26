# Every actual ordinary elevation in a finite branched homology-sphere cover has an exact preferred-longitude shear parity

**R583 — portable derivative-character extension.** Supply an actual finite connected orientation-preserving covering of oriented integral homology three-spheres
\[
                           f:M\longrightarrow P
\]
branched over an actual link in \(P\), with the genuine locally standard cyclic normal-disk models at its elevated components. Denote all components above the actual branch link by \(R_i\), including any ordinary components, and their genuine positive local normal degrees by \(e_i\ge1\). Orient each compatibly along its base component. Give any actual oriented knot \(L\) in the ordinary complement of the branch link and a connected elevated knot \(D\subset f^{-1}(L)\) mapping onto it of positive ordinary degree \(d\). In the true preferred meridian-longitude lattices for \(D,L\), the actual boundary covering satisfies
\[
             f_*\mu_D=\mu_L,\qquad f_*\lambda_D=d\lambda_L+c\mu_L ,
\]
where the integer shear \(c\) obeys the exact congruence
\[
         \boxed{\quad c\equiv 1+d+\sum_i(e_i-1)\operatorname{lk}_M(D,R_i)
                         \pmod2 . \quad}
\]
The formula uses the genuine integral linkings in the original supplied source. It does not presume any arbitrary occurrence of such an elevation, or identify either homology sphere with the known sphere. For a genuine simple irregular threefold cover this gives \(c\equiv1+d+\operatorname{lk}_M(D,B)\pmod2\) for **every** ordinary elevation, including any degree-two passive one. The degree-one case is the previous active phrasing of the actual degree-nine wreath theorem.

**Proof.** Work with the compatible smooth realization of the supplied ordinary covering and its actual normal-disk branched completion. Explicitly, choose smooth disjoint normal tubes of the actual base branch link, pull back the smooth structure on the ordinary complement, and complete the genuine elevated components by the corresponding cyclic disk charts. This is possible even with nontrivial longitudinal monodromy in the supplied link cover: for one given connected elevated tube the peripheral ordinary cover of the punctured tube is the marked lattice
\[
                  \langle e_i\mu,\, d_i\lambda+u_i\mu\rangle
\]
in the base tube torus, where \(d_i\ge1\) is its actual longitudinal core degree and \(u_i\in\mathbb Z\). Realize the same genuine ordinary tube cover by the product coordinates on the solid torus with \(t\in\mathbb R/(2\pi\mathbb Z)\):
\[
                  (w,t)\longmapsto
                       (w^{e_i}\exp(iu_it),\,d_it).
\]
This has the stipulated actual covering lattice on every punctured concentric tube and fills its primitive lifted meridian by the genuine local degree \(e_i\) disk. An ordinary isomorphism of the marked covers on the collars completes to a homeomorphism of the actual locally standard branched tubes; this completion is the original normal-disk branching, since it is the unique filling of the given tube covering by its actual lifted meridional disks. Giving this product its smooth structure and matching it through ordinary covering collars produces a smooth model of the same topological map, preserving all original oriented linkings and slope markings. At an ordinary elevated knot no completion is needed; its small lifted tube is the actual ordinary degree-\(d\) cover of the base tube, with a diffeomorphic map on each normal disk. If necessary isotope the base \(L\) very slightly to a smooth one in its ordinary complement and lift the isotopy, which retains the oriented degrees and all true linkings. There is no arbitrary recognition of either source or target in this smoothing.

Choose positive global tangent frames in both IHS manifolds (the obstruction-theory argument of the preceding active preferred-longitude theorem uses \(H^2(-;\mathbb Z/2)=0\), \(\pi_2(SO(3))=0\)). In these actual frames the ordinary derivative defines
\[
               A:M-\bigcup_i R_i\longrightarrow GL^+(3,\mathbb R),
\]
and hence a character \(\eta\) valued in its fundamental group \(\mathbb Z/2\). Test on a real meridian of \(R_i\) on a fixed small transverse disk at fixed longitudinal coordinate. In the local product frames the transverse derivative of \(w^{e_i}\) rotates \(e_i-1\) times as \(w\) goes once around the actual meridional circle. Positive scaling has trivial loop class; the longitudinally varying phase and shear of the actual tube model do not change this class: \(\partial f/\partial t\) has positive constant longitudinal component \(d_i\), and its normal component can be linearly reduced to zero through positive nonsingular block triangular matrices. At \(e_i=1\) the derivative is nonsingular also across the normal meridian disk, giving zero. The change from local frames to the two global frames contributes zero on those meridians since the frame comparisons extend over the genuine normal disks in source and target. The genuine exterior has \(H_1=\mathbb Z^{\#\{R_i\}}\) with these actual meridians as basis; hence
\[
                          \eta=\sum_i(e_i-1)\phi_{R_i}\pmod2,
\]
where each \(\phi_{R_i}\) is the actual corresponding linking character. In particular its evaluation on the given \(D\) is the summed linking term of the boxed formula.

As proved in the preceding active preferred-longitude theorem, the full positive frame along a preferred-framed oriented knot in an IHS has loop class \(1\) relative to any global ambient frame: take a genuine connected orientable Seifert surface; its tangent frame and normal line extend over the surface, and the boundary tangent relative winding is its odd Euler characteristic. Transport the actual preferred full frame of \(D\) by \(df\) along this whole oriented knot, treating it as a parametrized degree-\(d\) loop of actual positive frames along \(L\). The transported tangent remains a positive tangent of \(L\), since \(d>0\), and positive Gram--Schmidt correction of the other vectors gives the transported oriented normal frame along this parametrized loop without changing its homotopy class. Multiplication by the actual derivative loop changes the class \(1\) by \(\eta(D)\). The pullback along \(f|_D\) of the preferred full frame of \(L\) instead has loop class \(d\), since it traverses the genuine preferred frame \(d\) times. Their difference is the mod-two reduction of their integer relative normal rotation \(c\). To identify that integer with the actual slope shear, take the true preferred push-off of \(D\) in its small elevated tube. Its image under the ordinary tube covering projects onto \(L\) of degree \(d\); measuring its normal direction against the preferred frame pulled back from \(L\) winds exactly this relative integer (shrink the push-off tube so its transported direction is represented by \(df\) and use the actual normal homotopy there). Thus its image boundary homology is \(d\lambda_L+c\mu_L\). The genuine meridian maps positively once because the cover on the transverse disk is ordinary. Therefore
\[
                   c\equiv (1+\eta(D))-d
                            \equiv1+d+\eta(D)\pmod2,
\]
as required. \(\square\)

**Exact dependency:** the active degree-nine preferred-longitude parity theorem (including its direct frame-loop proof). The only new steps are the true general branched-meridian degree and arbitrary positive ordinary elevated circle degree, retaining the actual longitudinal shear. No other monodromy condition or arbitrary source recognition is needed.