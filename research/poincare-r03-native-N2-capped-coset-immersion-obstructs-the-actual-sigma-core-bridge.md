# A capped coset immersion obstructs the actual sigma bridge and gives uncapped injection

Keep the genuine reduced \(N2\) half-cap and its actual both-injective pants decomposition \(X=H_0\cup_P H_1\), with real complementary pants \(Q_0,Q_1\) sewn along their three actual cuffs on \(\Sigma=\partial X\). This note gives a second **sufficient** injection criterion for the true uncapped face \(\Sigma^\circ\to N\). Its hypothesis is a local test on the actual **capped** \(P,Q_i\) embeddings, distinct from the [uncapped annular coset test](poincare-r03-native-N2-uncapped-outside-injection-by-the-two-annular-coset-tests.md). It is not asserted that the actual markings always pass either test.

## 1. The three cuff edges above the actual pants edge

For the actual graph of spaces of \(\Sigma\), the vertices are \(Q_0,Q_1\) and its three edge spaces are the real cuff circles. For the true graph of spaces of \(X\), the vertices are \(H_0,H_1\) and the single edge space is the actual \(P\). Use collars in the actual sewing: each of the three source edges maps across that single target edge on its own cuff, by a literal product collar. The \(P\) maps inject by hypothesis; each \(Q_i\) injects in its \(H_i\) by the relative Loop Theorem, since every essential circle in it represents a cuff which is also nontrivial in the injected \(P\).

At each vertex use a point \(q_i\) in \(Q_i\), choose a point \(p\) in \(P\), and base the actual image \(A_i\) of \(\pi_1(P,p)\) in \(G_i=\pi_1(H_i,q_i)\) by a path \(\eta_i:q_i\to p\). Write \(K_i=\pi_1(Q_i,q_i)\) in \(G_i\). For each actual cuff \(e_j\), choose a point \(r_j\) on it, and paths \(\alpha_{ij}:q_i\to r_j\) in \(Q_i\) and \(\beta_j:p\to r_j\) in \(P\). Let
\[
 t_{ij}=[\alpha_{ij}\beta_j^{-1}\eta_i^{-1}],\qquad
 C_{ij}=[\alpha_{ij}\pi_1(e_j,r_j)\alpha_{ij}^{-1}]\subset K_i .
\]
In particular \(C_{ij}\subseteq K_i\cap t_{ij}A_i t_{ij}^{-1}\). These are paths on the actual faces to the same real rim, not arbitrary conjugators. At each vertex require
\[
 \begin{split}
 K_i\cap t_{ij}A_i t_{ij}^{-1}&=C_{ij}\quad\text{for every }j,\\
 K_i t_{ij}A_i&\ne K_i t_{ij'}A_i\quad\text{for }j\ne j'.
 \end{split}
\tag{*}
\]
An incident edge at a lift of \(Q_i\) is specified by its label \(j\) and a left coset \(kC_{ij}\), \(k\in K_i\) (the left translate of the subgroup). Its target is the coset \(k t_{ij}A_i\) at the corresponding lift of \(H_i\), by carrying that old rim path along \(\beta_j\) in the actual \(P\)-collar. The two conditions say exactly that no two different incident source edges coincide in the target. This holds at both ends of every real edge. Equivalently the actual induced map of Bass–Serre trees is locally injective, hence injective: two different vertices or edges cannot identify since their path in the source is a reduced nonempty path and its image does not backtrack. With injection of the source vertex groups, this proves injection \(\pi_1(\Sigma)\to\pi_1(X)\). It also gives a stronger, based edge-stabilizer equality. At a basepoint on the real **third** cuff \(c\), use the common edge lift for the source cuff edge and target pants edge. Then
\[
                   \pi_1(\Sigma)\cap \pi_1(P)=\langle c\rangle
               \qquad\text{inside }\pi_1(X)\text{ based there}.
\tag{1}
\]
Indeed an element from the source subgroup fixing that image edge fixes the unique original source edge by tree injectivity. Its source stabilizer is the cyclic cuff edge group. Conversely that cuff visibly lies in both actual subgroups.

## 2. The two true cap holes now cannot hide an outside disk

Use a genuine divider chord **through the true centre** in the half tube \(D^2\times I\) used in the [actual pants sewing](poincare-r03-native-N2-actual-opposite-half-cap-is-two-handlebodies-sewn-on-pants.md), §2. This is permissible for the two actual contact points: straighten them radially preserving the centre and choose the chord through it. The actual \(\sigma\) half-core \(\alpha=\{0\}\times I\) is now the transverse co-core of the rectangular band in \(P\), not a guessed arc with the same algebraic class. It goes from one actual cap centre on \(c\) to the other. Closing it by the genuine subarc of \(c\) around either of the two old annular banks gives that bank's inherited cuff class in \(\pi_1(P)\), up to the choice of orientation and basing along this closure. This follows by literally cutting \(P\) on its co-core to the two old annuli. That based class is not in \(\langle c\rangle\): the inherited cuff and \(c\) are independent vectors in \(H_1(P;\mathbb Z)\), since the three boundary vectors of a pair of pants are \(u,v,-u-v\) for the two free generators of its homology. Now if the actual \(\alpha\) were homotopic rel endpoints into \(\Sigma\), its closure by that same \(c\)-arc would be in \(\pi_1(\Sigma)\), contradicting (1). This gives a marked relative obstruction, stronger than simply saying \(\alpha\) is not a bridge in some model.

Drill this same \(\alpha\) out of \(X\). The actual radial half-tube complement is the old \(N\) after removing an annular collar, and its true \(\Sigma^\circ\) is \(\Sigma\) with the interiors of the two actual cap disks removed. Suppose there were a genuine compressing disk in \(N\) for \(\Sigma^\circ\). Its rim is null in \(X\), hence bounds a disk \(D_\Sigma\) in the actual capped \(\Sigma\) by the just proved injection. If \(D_\Sigma\) contains no cap disk, this was not a compressing rim. If it contains just one, then in \(N\) the rim is homologous, up to sign, to the actual \(J\)-annulus core \(j_N\). This class is nonzero and primitive: \(X\) is obtained from \(N\) by its true one 2-handle on \(j_N\), so \(H_2(X,N;\mathbb Z)=\mathbb Z\) with connecting image \(j_N\); the known \(H_2(X;\mathbb Z)=0\) gives injection, and \(H_1(X;\mathbb Z)=\mathbb Z^2\) makes the quotient torsion-free. Thus a disk is impossible in the one-hole case.

If \(D_\Sigma\) contains both cap disks, the properly embedded compressing disk in \(X\) is parallel to \(D_\Sigma\) by irreducibility of \(X\) (glue the genuine disk and boundary disk, push off the boundary collar, and use the true ball; this is the boundary-parallel-disk consequence of irreducibility). The actual ball between them contains the whole proper \(\alpha\): both endpoints are inside \(D_\Sigma\), and the actual arc, originally drilled out, misses the compressing disk and has no further boundary contacts. In this ball \(\alpha\) would be homotopic rel endpoints to a path on \(D_\Sigma\), contradicting the relative obstruction. This argument uses the ball of the actual two-cap disk, and does not equate the knotting of a relative arc with its homotopy class. All possible numbers of cap disks are exhausted. The relative Loop Theorem now gives the asserted genuine \(\Sigma^\circ\to N\) injection.

Consequently \((*)\) also supplies the physical N-side hypothesis of the [simple-exterior winding bound](poincare-r03-native-N2-essential-crosscap-interface-bounds-original-winding-in-simple-exterior.md), without supplying simplicity. No conclusion is drawn from failure of a coset test or about the original filling apart from consequences of additional stated hypotheses.