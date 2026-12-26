# An actual source-retaining same-colour pseudobranch crossing cannot retain a determinant-changing prescribed crossing

## 1. Actual simultaneous surgeries and orientation marks

Supply a genuine simple irregular threefold cover \(Q\longrightarrow S^3\) of a knot, where \(Q\) is an oriented integral homology 3-sphere; its actual ramified and pseudobranch knots are \(B,J\). Write \(N=\Sigma_2(Q,J)\) for the actual closed regular closure. Supply any physical same-colour two-string crossing chart as in [the actual universal crossing-chart theorem](poincare-r03-every-actual-pseudobranch-crossing-disk-has-a-same-colour-rational-chart-with-an-explicit-ramification-surgery-obstruction.md), with actual ordinary connector \(I\), true complementary core \(C\) and a nonzero signed number \(k\) of full twists. Define \(J_k\) to be the desired **active-only** ordinary crossing of \(J\) in the unchanged source \(Q\), \(N_k=\Sigma_2(Q,J_k)\). In contrast, \(Q',B',J'\) and \(N'=\Sigma_2(Q',J')\) are the actual new source, ramified and pseudobranch knots, and regular closure when the genuine entire downstairs chart, with the same full twist, is changed. Full twists leave the endpoint pairing intact; the actual local character is the same transposition, so this is still a simple threefold presentation of one knot. We will compare these two genuine operations, not assume that their pseudobranch markings agree.

The old regular cover over this local chart has actual monodromy one transposition, hence three genuine inverse solid tori, with disjoint cores \(A_1,A_2,A_3\). They are cycled by an actual order-three deck element \(\rho\). The stabilizer involution \(\tau\) for the genuine double \(N\to Q\) fixes the first torus setwise and exchanges the other two. On \(A_1\) it reverses the orientation: \(A_1\) can be the doubled actual connector \(I\), with \(\tau\) exchanging its two arcs and fixing its two branch endpoints. Orient \(A_1\) arbitrarily and transport its orientation using \(\rho\) to \(A_2,A_3\). From \(\tau\rho\tau=\rho^{-1}\), \(\tau\) takes oriented \(A_2\) to negatively oriented \(A_3\), and vice versa. The latter two real tori map homeomorphically onto the actual complementary torus \(\nu C\) in \(Q\), with opposite core orientations; orient \(C\) as the projection of \(A_2\).

Take the true oriented meridian \(\mu_i\) of each core, positively linked with its orientation, and its transverse primitive \(c_i\) projecting to this positive oriented core. These are actual curves transported from the first torus by \(\rho\); the transverse curve is the lift of the actual twist rim of the downstairs pillowcase. As in the [physical active-slope theorem](poincare-r03-an-actual-single-active-pseudobranch-twist-to-a-disk-over-a-simply-connected-source-forces-a-normal-power-generator-in-the-regular-closure.md) @10:01:09.409489 UTC, choose the common twist sign so the changed meridians are \(\mu_i+2kc_i\). The cap of only the first component and the old meridians of the other two gives exactly \(N_k\). The cap of all three changed meridians gives exactly \(N'\): each inverse torus is the actual double of the changed rational tangle. Downstairs in \(Q\), the simultaneous operation changes the degree-one tangle in a ball and does a genuine surgery on \(C\); on its peripheral torus the new meridian is the projection of \(\mu_2+2kc_2\).

## 2. Exact rational surgery matrix and actual complementary framing

Let \(D=|H_1(N;\mathbb Z)|\) and \(D_A=|H_1(N_k;\mathbb Z)|\). Both are finite positive odd integers because they are actual double branches of knots in the same integral homology sphere \(Q\) (the usual Seifert presentation at \(-1\) is unimodular modulo two). All rational linking numbers below are in the actual oriented rational homology sphere \(N\). Define
\[
 r=\operatorname{lk}_{N}(c_i,A_i),\qquad
 \ell=\operatorname{lk}_{N}(A_i,A_j)\quad(i\ne j).
\]
They are independent of the indicated choices by the actual orientation-preserving deck 3-cycle and symmetry of rational linking. Here \(c_i\) is the actual transverse push-off, not a presumed integral preferred longitude. In the genuine three-core exterior \(E=N-\bigcup_i\operatorname{int}\nu A_i\) use actual meridians as a rational homology basis. The offdiagonal coefficients of \([c_i]\) are \(\ell\) (push-off through the true torus); the diagonal is \(r\); these are the evaluations against the actual removed core curves by rational linking. The filling matrix with all three changed slopes is therefore
\[
 M=\begin{pmatrix}\alpha&\beta&\beta\\\beta&\alpha&\beta\\\beta&\beta&\alpha\end{pmatrix},
 \qquad\alpha=1+2kr,\quad\beta=2k\ell.
\]

For clarity the torsion-order computation is integral, not a rational presentation assumed to know torsion. The pair sequence for this genuine link exterior gives
\[
 0\longrightarrow\bigoplus_i\mathbb Z\mu_i
 \longrightarrow H_1(E;\mathbb Z)\longrightarrow H_1(N;\mathbb Z)\longrightarrow0 .
\]
Indeed the relative term in degree two is the direct sum of genuine meridional disks and \(H_2(N;\mathbb Z)=0\). For any filling coefficient matrix \(P\) with nonzero determinant relative to this rational basis, the index of the subgroup generated by the actual filling slopes is \(D|\det P|\). To see it, divide \(H_1(E)\) by its finite torsion subgroup of order \(T\); the meridian lattice has index \(D/T\) in the resulting free lattice. The nonzero determinant makes the subgroup generated by the filling slopes free, injecting in this lattice; its index in the free lattice is \((D/T)|\det P|\), and restoring the torsion gives \(D|\det P|\). Van Kampen followed by abelianization identifies this quotient as the first homology of the actual filled manifold.

Capping only the active torus with the changed slope and the other two with their old meridians yields determinant \(\alpha\). Hence
\[
 D|\alpha|=D_A,\qquad \alpha=\varepsilon D_A/D,\quad
 \varepsilon\in\{+1,-1\}.
\]
Write \(a=\operatorname{lk}_{Q}(\overline c_2,C)\in\mathbb Z\), with \(\overline c_2\) the true projection of \(c_2\). Its slope on the downstairs complementary torus is the actual preferred longitude plus \(a\) meridians, since this projection is degree one and carries the positive core orientation. Crucially,
\[
 a=r-\ell.
\]
To verify the minus sign using the actual branching, take an oriented genuine Seifert surface for \(C\) in \(Q\), transverse to \(J\) in its interior. Its complete inverse image under the actual double \(N\to Q\) is an oriented embedded surface, allowing the local branched disk model at its interior intersection points, with oriented boundary \(A_2-A_3\). The oriented curve \(c_2\) projects homeomorphically to \(\overline c_2\), avoiding the branch. Its intersection with this oriented lifted surface equals the downstairs intersection with the original surface. The lifted intersection computes \(\operatorname{lk}_{N}(c_2,A_2-A_3)=r-\ell\) by rational linking; the downstairs intersection computes \(a\). Thus the actual complementary surgery on \(Q\) has longitude coefficient \(2k\) and numerator
\[
 p=1+2ka=\alpha-\beta .
\]
No abstract identification of peripheral slopes is used. In particular if the actual changed source \(Q'\) is an integral homology sphere (as when the complementary correction actually retains \(Q\)), then \(p=\pm1\), by the true marked ordinary surgery on the knot \(C\) in \(Q\).

Under that IHS hypothesis the actual \(N'=\Sigma_2(Q',J')\) again has finite odd first homology, so the determinant is nonzero. The simultaneous filling has the two-dimensional eigenvalue \(\alpha-\beta=p\) and the constant-vector eigenvalue \(\alpha+2\beta=3\alpha-2p\). Therefore
\[
 \boxed{|H_1(N';\mathbb Z)|=D|\det M|=|3\varepsilon D_A-2Dp|.}
\]

## 3. A necessary obstruction to retaining the desired crossed pseudobranch

In particular, for an actual IHS-retaining chart, equality of the old desired active-only determinant \(D_A\) and the full-chart pseudobranch determinant requires
\[
 |3\varepsilon D_A-2Dp|=D_A .
\]
The possibilities in integer arithmetic are \(D=D_A\) or \(D=2D_A\), with \(p=\varepsilon\); the second is impossible because both \(D,D_A\) are odd. Conversely \(D=D_A\) and \(p=\varepsilon\) implies this equality of determinants. This converse does not imply any isotopy.

Thus if the actual prescribed ordinary pseudobranch crossing in fixed \(Q\) changes the determinant \(D\), **no single full simultaneous same-colour chart over an IHS recipient can retain its prescribed pseudobranch as a marked knot**, regardless of how its complementary knot has been localized or its framing adjusted. Even an unmarked homeomorphism identifying the closed recipient sources and their respective pseudobranch knots would identify the actual branched doubles, hence require determinant equality. In the determinant-preserving case the actual complementary numerator sign must still match \(\varepsilon\). This statement concerns one actual final chart, including any connector alteration that preserves the desired old crossing class; it does not claim that all ordinary crossings change the determinant.

If the prescribed crossed \(J_k\) bounds an embedded disk in \(Q\), then \(D_A=1\) by the genuine connected-sum double \(Q\#Q\); the full-chart determinant is \(|3\varepsilon-2Dp|\). For \(D>1\), or for \(D=1\) but \(p\ne\varepsilon\), the actual new pseudobranch cannot be disk-bounding in its IHS recipient. In a hypothetical fully marked sequence of these single source-retaining chart operations every individual ordinary determinant must stay constant; if the start has \(D>1\), such a sequence cannot end at a disk-bounding pseudobranch. This gives a specific obstruction even over the known sphere and is independent of any recognition of the old source. It does not rule out other multi-chart correction moves, and for \(D=1,p=\varepsilon\) it supplies no further marked comparison or global recognition.