# Two mutual projected crossings close by the actual mod-two gate

Use the full twisted actual exterior and coherent two-hit \(B_C\) meridian of [the projected-return cut theorem](R347-projected-return-cut-criterion-and-one-crossing-closure.md), with \(F=N_{\nu,1}\), \(\nu\ge3\). Assume the two projected returns \(x,y\) are individually embedded, with four distinct endpoints, and meet in exactly **two** ordinary transverse crossings. Then there is an original weak pair or genuine stabilization. We continue to assume the coherent exterior disk; an arbitrary opposite disk need not have this projected geometry. Ambient \(H_1(M;\mathbf F_2)=0\) is used only in the last case.

## 1. The finite cut-boundary trace

Label the endpoints \(0=a,1=b,2=a',3=b'\), with the true \(T_B\) spans \(0\to2,1\to3\). Orient \(x:2\to1\) and \(y:3\to0\), and number the crossings \(v_0,v_1\) in order on \(x\). Let \(r=0\) if \(y\) visits \(v_0\) then \(v_1\), and \(r=1\) otherwise. Orient each crossing chart by the orientation sheet of the actual lift of \(x\), so the true \(y\) visit is on the other sheet. Write \(x_i,x_o,y_i,y_o\) for the incoming and outgoing half-rays, each directed geometrically outward at the crossing for its left/right bank. Let \(e_j=0\) if their positive cyclic order at \(v_j\) is \(x_i,y_i,x_o,y_o\), and \(e_j=1\) if it is \(x_i,y_o,x_o,y_i\). These exhaust the crossing orders.

The following trace gives a reproducible finite table. At each crossing connect the left bank of a ray to the right bank of the next ray. Along either middle edge connect left to right and right to left, since along each whole actual arc its sheet agrees at the two crossing charts (both plus for \(x\), both minus for \(y\)). Label \(d\) in the boundary orientation induced by cuff 0. At endpoints \(0,1,2,3\) the left bank of the corresponding ray leads respectively to the before, after, before, after interval. Indeed outward left in the positive local sheet leads to the after interval, and the comparison of the actual \(x\)-sheet or \(y\)-sheet at the crossing with cuff 0 or cuff 1 gives signs \(+,-,+,-\) for before versus after in this list. Join the bank ends along the successive old intervals \(I_0,I_1,I_2,I_3\) starting from endpoint 0. The resulting circuits are precisely all cut boundary circles.

Each row gives \(e_0e_1=00,01,10,11\) in order, first for \(r=0\) and then \(r=1\).
\[
\begin{array}{c|cc}
\text{old endpoint order}&r=0&r=1\\\hline
0123&SSSS&SSSS\\
0132&SSSS&DTHD\\
0213&SSSS&DSSS\\
0231&SSSS&DHTD\\
0312&SSSS&SSSD\\
0321&SSSS&SSSS
\end{array}
\]
Here \(S\) means some projected edge has both banks on one circle touching \(d\); \(D\) means exactly three circuits, all touching \(d\); \(T\) means three old-touching circuits and one internal circuit, with the following old singleton triangles; \(H\) means the two old-touching circuits \(\{I_0,I_2\},\{I_1,I_3\}\) and one internal circuit. The only \(T\) orders are \(0132\), with triangles at \(I_1,I_3\), and \(0231\), with triangles at \(I_0,I_2\). Each indicated triangle has two graph half-legs at a single crossing and one old interval; its two old ends are on different actual cuffs. The \(H\) circuit with old intervals \(I_1,I_3\) in order \(0132\), and with old intervals \(I_0,I_2\) in order \(0231\), traverses each of the four end legs and both middle edges of the graph exactly once.

For direct verification of the last entries, in order \(0132,r=1,e_0e_1=10\), the \(I_0,I_2\) circuit joins the pairs of end legs \(0,2\) at \(v_0\) and \(1,3\) at \(v_1\), without a middle edge. The other old circuit uses all four legs plus each middle edge, and the final circuit uses only the two middle edges. In the \(0231,r=1,e_0e_1=01\) case the roles of the two old circuits are exchanged. In the neighboring \(T\) entries those same leg pairs at \(v_0,v_1\) each bound their own single-old-interval circuit. This describes each exceptional slot without inferring any fact from a numeric drawing.

## 2. The immediate geometric cases

In an \(S\) slot, connect an old interval on that circle to the two banks by disjoint paths just inside the circle and join across the regular edge once. The original single-intersection transfer applies: mod-two pairing with that embedded proper projected return certifies nonperipherality. In a \(D\) slot, every cut component meets \(d\), but there are three boundary circles and \(\chi(F_*)=5-\nu\le2\). They cannot all bound distinct disk components, so a nondisk component meeting \(d\) gives a weak pair by the projected-return theorem's disjoint-return argument.

Similarly, first handle any nondisk component touching \(d\) in a \(T\) or \(H\) slot. Otherwise each of the old circuits bounds a genuine cut disk. In a \(T\) slot use one of its boundary triangles to remove one projected crossing. Lift that triangle to \(C\) so one of its two projected sides is on the genuine return and the other is a ghost (the other actual arc lies on the other sheet at the crossing). Its interior misses all projected returns. Slide the first projected side across the triangle, past the other projected endpoint at \(d\), and slightly past the ghost side. This is the actual boundary-collar isotopy of the chosen true return, supported in that lifted disk and a thin collar; the opposite projected endpoint is on the other actual cuff, so its passage makes no true endpoint collision. Extend across the adjacent \(T_B\) collar to retain the same true coherent meridian. It removes that one projected crossing and introduces no other one. The at-most-one-crossing theorem now applies.

## 3. The two actual mod-two obstructions

In either \(H\) slot, the old cut circle identified in §1 contains each of the six projected graph edges exactly once (as well as its two old cuff intervals). If its component were not a disk, the disjoint-return criterion would already give an original weak pair. Thus it bounds an actual cut disk. Pushing the collar of the cut face onto the original diagram gives a relative mod-two 2-chain in \((F,d)\) whose boundary is exactly the full projected return chain \(\Gamma\). This contradicts the [whole-exterior mod-two gate](R347-projected-return-cut-criterion-and-one-crossing-closure.md), §4, for a genuine coherent disk. In that gate, the ambient mod-two homology sphere makes the coherent nonseparating meridian class inject into the homology of the actual opposite side \(A_C\cup W\); all \(W\)-cycles are killed and the projected relative class is its image. No reselected cuff phases, abstract group presentation, or additional 2-handle are needed.