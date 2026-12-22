# Exact finite deck-coefficient interpolation by true compact pairs

Fix an actual strongly irreducible Heegaard map \(\Phi:\Gamma\to P=F_A\times F_B\) jointly onto, with \(g\ge2\), and any actual first-stage lift \(f\) for an omitted-square mask with zero signed omitted cup entries. Use the true \(P\)-cover, \(L=K_{\mathrm{ab}}\), \(R=\mathbb Z[P]\), \(p^*=p^{-1}\), and its literal compact pairing \(\mathcal F\). Choose any finite list of coefficients of the actual class-two obstruction blocks and prescribe arbitrary integer values there, consistent with antisymmetry in each same-color block. Then **one genuine finite compact-cycle adjustment** reaches the prescribed coefficients exactly. It can at the same time leave both exact pure-factor components and any specified finite augmentation order unchanged. This is coefficient interpolation in the full group ring, not a claim that unmonitored coefficients vanish.

## 1. Exact equations and a literal unit contact coefficient

Use the [full nonlinear compact-cycle equations](R309-exact-finite-class-two-adjustment-by-compact-cover-cycles.md), with the supplied \(\lambda_f:L\to R^{\cal O}\). An adjustment by compact classes \(U_c\) in the omitted colors changes the mixed \(c<d\) block by
\[
             \lambda_f(U_d)_c^*-\lambda_f(U_c)_d+\mathcal F(U_c,U_d).
\]
For the same-color block use its injective skew representative \(j([p])=p-p^{-1}\), with the identity omitted. The change in this actual skew Laurent polynomial is
\[
              \lambda_f(U_c)_c^*-\lambda_f(U_c)_c+\mathcal F(U_c,U_c).
\]
In particular the literal inverse-pair coefficient is an integer, with no extra factor of two. The [shortest native cut-flow result](R396-exact-native-cut-flow-gauge-and-shortest-cycle-self-pairing.md), §3, supplies an actual compact cycle \(C\) whose self-pairing has one literal coefficient \(\epsilon=\pm1\) at a nonidentity deck label \(t\). This follows from the true transverse common-cover intersection and strong irreducibility, not from augmentation or a character value.

We first construct the adjustment using any two actual compact seeds \(D_1,D_2\) for which \(\mathcal F(D_1,D_2)_t=\epsilon\); one may take \(D_1=D_2=C\). In §3 we choose two filtered seeds to preserve the exact pure and finite augmentation data. Each same-seed self-pairing has identity coefficient zero.

## 2. One pair per prescribed coefficient, no monitored interference

Let \(E\subset P\) be the finite union of all monitored displacements in every selected block, enlarged to be inverse closed. The identity is allowed in a mixed block; it has no same-color coefficient. In a same-color block select one representative \(p\) of each monitored inverse pair. The input gives the desired change \(m\in\mathbb Z\) at every such \(p\) and every monitored \(p\) in a mixed block. Skip instructions with \(m=0\) if no other pulse is needed for that same instruction.

For one instruction at \(p\), put
\[
        A=r D_1,\qquad B=s D_2,\qquad  s=p^{-1}rt,                   \tag{1}
\]
where \(r\in P\) will be chosen. In a same-color instruction place both pulses in that color; otherwise put \(A\) in \(c\) and \(B\) in \(d\) for a mixed \(c<d\) instruction. The pulse coefficients will be \(1\) and \(n=\epsilon m\), respectively. Deck translates here are true compact cycles in the actual cover. With \(h=\mathcal F(D_1,D_2)\),
\[
                  \mathcal F(A,B)=r h t^{-1}r^{-1}p.                \tag{2}
\]
The \(t\)-term is exactly \(\epsilon p\). For \(q\ne t\) in the support of \(h\), a collision with \(e\in E\) would require
\[
                       r(qt^{-1})r^{-1}=e p^{-1}.
\]
Each such condition excludes either nothing or a coset of the centralizer of the indicated **nonidentity** element. Thus only the \(t\)-term survives in \(E\). Its adjoint contribution \(\mathcal F(B,A)=-\mathcal F(A,B)^*\) is at \(p^{-1}\) with opposite sign. It occurs in the same block for a same-color instruction, with \(p\ne p^{-1}\), and in the unrecorded opposite orientation for a genuine mixed \(c<d\) instruction. In particular mixed \(p=1\) is valid and is counted once.

Both self contributions can be required to avoid \(E\) entirely. The supports are conjugated supports of \(\mathcal F(D_1,D_1)\) and of \(t\,\mathcal F(D_2,D_2)t^{-1}\) (the second followed by fixed conjugation by \(p^{-1}\)). Those supports have only nonidentity elements, so these exclusions are of the same centralizer type. All linear \(\lambda_f\) terms of each pulse and their inverses avoid \(E\) after finitely many excluded values of \(r\), since each \(\lambda_f(D_i)\) has finite support. Finally, make an analogous finite exclusion for the mixed pairings of either new pulse with **every earlier fixed pulse**, irrespective of its color. For example the supports of \(\mathcal F(rD_1,uD_j)\) and \(\mathcal F(p^{-1}rtD_2,uD_j)\) are translates of fixed finite sets with one variable left multiplier; to hit a fixed \(e\) specifies one value of \(r\) per support label. The swapped pairings are taken care of because \(E\) is inverse closed. These choices are all made on the unscaled pulses, so any later value of \(n\) is allowed.

There is always an actual choice of \(r\). If \(w\in P\setminus\{1\}\), at least one coordinate, say its A-coordinate, is nonidentity. A constraint \(rwr^{-1}=z\) restricts the A-coordinate of \(r\) to an empty set or one coset of the cyclic centralizer of \(w_A\) in the nonabelian free A factor. Assign each such constraint to a nontrivial coordinate. In a nonabelian free group the union of finitely many fixed cosets of cyclic subgroups leaves infinitely many elements, since each coset meets a word ball of radius \(R_0\) in \(O(R_0+1)\) points (conjugate the subgroup generator to a cyclically reduced word), while the ambient balls grow exponentially. Choose each coordinate outside its assigned finite list, then avoid the additional finitely many full \(P\)-values. This proof also gives a terminating finite search in the marked free words for any required pair.

Take \(U_c\) to be the sum in its actual color of all placed pulses with their coefficients \(1,n\). Equations (1)–(2), the absence of interference with earlier pairs, and the vanishing of monitored linear and self terms give exactly the prescribed changes, in one finite adjustment \(f+d\). In a same-color block the reverse member of an inverse pair is simultaneously assigned the negative change. The formula works for arbitrary original \(f\) and arbitrary integer requested changes, including those needed to annihilate an arbitrary specified finite set of its old coefficients.

## 3. Keep exact pure projections and arbitrarily many augmentation layers

Write \(I_A,I_B\) for the two extended factor augmentation ideals of \(R\), and let \(I\) be the full augmentation ideal. For an integer \(N\ge1\), one can require every \(U_c\in I_A^N I_B^N L\) in the preceding construction, hence in \(J_{\rm mix}L\cap I^{2N}L\). To keep the literal coefficient \(\pm1\) in the pairing of the two seeds, let \(a,b\) be actual marked basis letters in the two different free factors. Choose a positive integer \(M\) larger than the sums of the respective coordinate word lengths of \(t\) and every label in the finite support of \(\mathcal F(C,C)\). Take
\[
 \mu=(1-a^M)^N(1-b^M)^N,\qquad
 \nu=(1-a^{M(N+1)})^N(1-b^{M(N+1)})^N,\qquad
 D_1=\mu C,\quad D_2=\nu C .
\]
These are literal finite compact combinations in \(I_A^N I_B^N L\). For a term labeled \(q\) in \(\mathcal F(C,C)\) to contribute to the coefficient at \(t\) in \(\mu\mathcal F(C,C)\nu^*\), its A-coordinate must satisfy
\[
                   a^{Mi}q_A a^{-M(N+1)j}=t_A
                   \qquad(0\le i,j\le N).
\]
The reverse triangle inequality for free word length gives \(M|i-(N+1)j|\le |q_A|+|t_A|\). Thus \(i=j=0\); the B-coordinate gives the same conclusion. The only contribution is consequently the original \(q=t\) coefficient, with both binomial constants one. Use these actual seeds for all pairs.

The filter \(I_A^N I_B^N\) is a two-sided involution-stable ideal. In the nonlinear formulas the linear terms of these adjustments lie in that ideal, and the quadratic terms lie in its square. Accordingly the difference of every mixed block belongs to \(I_A^N I_B^N\), and the difference of each same-color block belongs to its signed image (or to it as a skew representative). Since the ideal is contained in \(J_{\rm mix}\) and \(I^{2N}\), both pure-factor projections are **exactly** unchanged and any prescribed finite augmentation order can be left unchanged. The actual first-stage cocycle can also be chosen with values in that ideal times the color module: for a scalar compact dual, deck-translating the representing cycle by \(p\) multiplies its cochain on the right by \(p^{-1}\), as is seen by aligning the actual lifted path contacts. Thus the high-factor-ideal seed combinations give such regular cochains on the full source group, not only ideal membership of their evaluations on \(K\).

The construction proves exact interpolation on every finite literal displacement window, even after fixing exact pure-factor data and any finite augmentation data. Unmonitored conjugation satellites in (2), and other off-window terms, are in general nonzero. Iterating over enlarging windows does not imply an actual discrete class-two lift. No whole-support cancellation, all-color isotropic pool, or alternative Poincaré conclusion is asserted.

Independent analytic review checked literal unit contact, noncommutative conjugation order and inverse-pair signs, finite centralizer/cross-interference avoidance, asymmetric high-factor binomial seeds, and exact pure/finite-augmentation preservation. Unmonitored satellites are explicitly uncontrolled.
