# The high-contact N2 outside face is malnormal except at its two actual cusp accesses

Keep all hypotheses and actual markings of the [high-contact uncapped cusp result](poincare-r03-native-N2-high-contact-uncapped-cusp-intersection-is-exactly-the-sigma-rim.md), §§1–3. Write \(B=\pi_1(N)\) and \(H=\pi_1(F)\subseteq B\), where \(F=\Sigma^\circ\) is the real uncapped outside face. Use the actual selected annular core \(a\in B\) based by the true \(N\)-cusp span and the remainder of its selected interval. For \(g\in B\setminus H\), the complete nontrivial-intersection test is
\[
 H\cap gHg^{-1}\ne\{1\}
       \quad\Longleftrightarrow\quad
 g\in HaH\ \text{or}\ g\in Ha^{-1}H.
\]
These two double cosets are distinct. In them the intersections are the corresponding \(H\)-conjugates of the marked cyclic groups of the two true \(F\)-rims respectively. This is not ordinary malnormality and does not assert an embedded characteristic region or a stronger Dehn-filling bound.

## 1. Vertex malnormality and relative comparison paths

As in the cited result, fix an actual \(H_i\) and double along its actual pants \(P\) to \(D_i\) with actual boundary \(S_i\), the double of its \(Q_i\). The group of \(S_i\) is malnormal in \(D_i\), and its marked Bass–Serre tree over the three cuff circles embeds in the true tree of \(D_i\) cut on \(P\), by the exact [local double-pants tests](poincare-r03-native-N2-local-double-pants-forces-marked-capped-coset-tests.md). In particular \(\pi_1(S_i)\cap\pi_1(H_i)=\pi_1(Q_i)\) in the actual common vertex basing: the intersection fixes the target vertex, hence fixes its unique source preimage under the tree embedding. Thus \(K_i=\pi_1(Q_i)\) is malnormal in the old \(G_i=\pi_1(H_i)\). Indeed an element of \(G_i\setminus K_i\) is outside \(\pi_1(S_i)\), and its two conjugate intersections with that subgroup are trivial.

We will also use the groupoid form of the same tree embedding. If a path in the genuine \(P\) from one cuff point to another is homotopic rel endpoints in \(D_i\) into \(S_i\), the endpoints are on the same cuff and the path is homotopic rel endpoints in \(P\) into that cuff. Lift the homotopy from a chosen starting point on a common lifted cuff of a \(P\)-edge and an \(S_i\)-face. The lifted \(P\) path stays on the same actual \(P\)-lift; its other endpoint lies on a cuff line in the same \(S_i\)-lift by the lifted \(S_i\) path. Each actual cuff line in that \(S_i\)-lift is a source edge mapping to the target \(P\)-edge. Tree injectivity makes these the **same** source edge, hence the same actual lifted cuff line. The \(P\)-lift is simply connected, so connecting the two endpoints along this line gives the asserted relative homotopy in \(P\) after projection. In particular a nonzero power of the inherited \(a\) or \(b\) rim (based at its selected interval on \(c\) through its old bank) is not such a relative \(S_i\) path, since its actual class in \(P\) is outside the cyclic \(c\) group.

Now use the true \(H\)-subtree \(\mathcal T_F\) of the old annular Bass–Serre tree \(\mathcal T_N\). A nontrivial element \(h\in H\) that is elliptic on \(\mathcal T_N\) fixes a vertex of \(\mathcal T_F\): project an ambient fixed vertex onto this invariant subtree. In fact its whole fixed subtree lies in \(\mathcal T_F\). At a fixed \(F\)-vertex the group of \(h\) lies in \(K_i\). If an incident target annular edge is fixed, use the **untouched** access for its label, whose circular annulus subgroup \(A_{ij}\) lies in \(K_i\). The target edge is a coset \(u A_{ij}\) of this subgroup. Nontriviality of \(K_i\cap u A_{ij} u^{-1}\) implies \(u\in K_i\) by local malnormality. Therefore this edge is the image of a real incident circular edge of \(\mathcal T_F\). Propagate along the fixed subtree. Consequently if such an \(h\) were also in \(g H g^{-1}\), projection to \(g\mathcal T_F\) would give a common fixed vertex. In that vertex normalize by elements of \(H\) on the left and right, taking the two actual source vertices to the same named old vertex of their common type. The transporter is then in \(G_i\), and nontrivial intersection of the two \(K_i\) stabilizers puts it in \(K_i\) by malnormality. This says \(g\in H\). Thus any nontrivial element of the intersection for \(g\notin H\) is hyperbolic on \(\mathcal T_N\), and its translation axis lies in both \(\mathcal T_F\) and \(g\mathcal T_F\).

## 2. Every shared translation axis uses the actual selected alternating edges

At any shared vertex normalize the transporter, by the same left and right \(H\) multiplications, to \(g_i\in G_i\setminus K_i\). Suppose two distinct incident target edges are shared. For a shared edge of annular label \(j\), use exactly the actual access paths of the cusp result, §3. Choose a base \(q\in c\), the selected endpoint on \(c\), the untouched endpoint on the corresponding inherited cuff, and in \(P\) the selected \(c\)-stem followed by the actual span of \(L_j\) when going to the untouched endpoint. Write its shared-coset equation as
\[
                 \alpha_{1,j}=g_i\,\alpha_{2,j}\,\beta_j
\]
in the actual \(H_i\) groupoid. Here \(\alpha_{1,j},\alpha_{2,j}\) are genuine \(Q_i\) paths from \(q\) to the chosen access points \(r_{1,j},r_{2,j}\); \(\beta_j:r_{2,j}\to r_{1,j}\) in \(P\) uses the corresponding two \(P\) stems and a power of the genuine old annulus core between them. This is exactly the equality \(k\gamma_s p_s^{-1}A_j=g_i k'\gamma_t p_t^{-1}A_j\) in that notation. For the second edge use a new index \(l\), whether its label is the same or not.

The \(P\) path \(\beta_j\) cannot be homotopic rel endpoints into \(S_i\). If both accesses were untouched, it is a path on their common inherited cuff up to relative homotopy in the actual \(P\), so the displayed relation would give \(g_i\in K_i\). If the accesses are mixed, their endpoint cuffs are different, which is impossible by §1's relative test. If both are selected, the path is the indicated old annulus power based at the true selected interval on \(c\); the zero power would again give \(g_i\in K_i\), and a nonzero power is not relative into \(S_i\) by §1.

Eliminate \(g_i\) from the two shared equations. The \(Q_i\) paths \(p=\alpha_{1,j}^{-1}\alpha_{1,l}\) and \(q'=\alpha_{2,j}^{-1}\alpha_{2,l}\) satisfy
\[
                  p=\beta_j^{-1}q'\beta_l .
\]
In the actual \(P\)-double, the two copies of each \(\beta\) agree. Hence the based loops \(p_+p_-^{-1}\) and \(q'_+(q'_-)^{-1}\) on \(S_i\) are conjugate by the actual \(\beta_j\), with direction as in the equation. To use malnormality, take any \(S_i\)-path \(\zeta\) with the endpoints of \(\beta_j\). The loop \(\beta_j\zeta^{-1}\) is outside the corresponding \(S_i\) subgroup by the preceding relative test. Rebase one of the doubled loops by \(\zeta\); malnormality thus forces both doubled loops to be trivial. In the literal double of \(Q_i\), a doubled \(Q_i\) path loop can be trivial only if its two endpoints lie on the **same actual cuff** and the path is peripheral into that cuff. This is the same two-edge normal form as in the local double-pants theorem. Thus both \(p,q'\) are actual cuff-peripheral relative paths.

If either incident edge, on either source side, were circular rather than selected, the other edge of that source side would have to be circular on the same inherited cuff, with the same coset modulo its true cuff stabilizer by this peripheral condition. They would then be the same source edge and hence the same target edge, contradiction. Thus on any shared two-edge path both edges are selected in both source trees.

Such distinct selected shared edges also cannot have the same annular label \(j\). In the above paths take the selected \(Q_i\) and \(P\) stems identical on \(c\). The peripheral transition just proved makes the two selected cosets on either side differ only by a **power of \(c\)**. After absorbing one representative from each side into the normalization of \(g_i\), the first equality then puts the resulting transporter in \(A_j=\langle a_j\rangle\), and the second has the form
\[
                    c^{-r}a_j^p c^s\in\langle a_j\rangle .
\]
Here \(p\ne0\) because the transporter is still outside \(K_i\). These are words in the genuine \(P\), which injects. The actual \(a_j,c\) form a basis of its free group. The free normal form forces \(r=s=0\), so the two source cosets were the same. This contradicts the distinctness of the two target edges. Thus every common translation axis alternates the two actual selected labels.

## 3. Only the two true cusp accesses remain

If the intersection is nontrivial for \(g\notin H\), take its actual hyperbolic element and one selected \(a\)-edge on its common axis. The two \(H\)-actions on their respective source trees are each transitive on lifts of this one actual selected edge. Normalize \(g\) by elements of \(H\) on the left and right so that this shared edge is the prescribed selected \(a\)-edge and the normalized element fixes it. The actual edge stabilizer in \(B\) is \(\langle a\rangle\); thus the normalized element is \(a^d\) with \(d\ne0\). There is an adjacent shared selected \(b\)-edge at an endpoint vertex. Use the same actual based \(P\) chart \(c=ab\) as in the cusp result, §3. The cuff-peripheral transitions from the shared \(a\)-edge to this \(b\)-edge show that their two selected cosets have representatives \(c^r\) and \(a^d c^s\). Therefore
\[
               c^{-r}a^d c^s\in\langle b\rangle .
\]
Abelianizing in the true \(a,b\) basis gives \(s=r-d\) and that power is \(b^{-d}\). In the true \(c,b\) basis we get
\[
                    (cb^{-1})^d=a^d=c^r b^{-d}c^{d-r}.
\]
The right side has one \(b\)-syllable; the reduced left side has exactly \(|d|\) \(b\)-syllables for either nonzero sign. Hence \(d=\pm1\). This completes the necessity.

The sufficiency and exact cyclic intersections for \(a,a^{-1}\) are the real cusp result and its inverse conjugation: one is \(\langle\sigma_0\rangle\), the other \(a^{-1}\langle\sigma_0\rangle a=\langle\sigma_1\rangle\), based on the other actual \(F\)-rim along the selected interval as in that result. Their \(H\)-conjugacy classes are different: the two distinct boundary components of the actual genus-two surface with two rims are not freely homotopic, even up to inversion. They are root-free in its free group, so their cyclic groups are not conjugate either. If the two displayed double cosets agreed, these two actual subgroup intersections would be \(H\)-conjugate, contradiction. Left and right \(H\)-multiplications change the intersection only by the corresponding conjugation in \(H\). The stated classification follows, with no other relative intersection claimed in any less restrictive chart.
