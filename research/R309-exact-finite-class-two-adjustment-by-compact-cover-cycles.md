# Exact all-displacement class-two adjustment by actual compact cycles

Assume actual joint onto \(\Phi:\Gamma=\pi_1\Sigma_g\to P=F_A\times F_B\) and an omitted-square mask with zero omitted signed entries. Fix one actual first-stage lift \(f:\Gamma\to E_1=E/[J,J]\) and write \(\lambda_f:K_{\rm ab}\to M=\mathbb Z[P]^{\cal O}\) for its restriction to the actual common kernel \(K\). Use the [all-mask literal rectangle basis and class-two obstruction](R282-omitted-square-higher-lifts-and-common-cover-quadratic-adjustment.md) and the [regular/coinduced compact pairing](R304-all-finite-class-two-displacement-layers-can-be-adjusted.md). Let \(R=\mathbb Z[P]\), with involution \(p^*=p^{-1}\), and set
\[
 {\cal F}(C,D)=\sum_{\rho\in P}(C\cdot\rho D)\rho
\]
on compact cycles in the actual common cover. Its sums are finite by proper discontinuity. Use \(C\cdot\gamma\) for evaluation of the compact dual cochain on \(\gamma\); then \({\cal F}(D,C)=-{\cal F}(C,D)^*\). For all colors \(c\) choose actual compact cycles \(C_c\) and use their associated actual crossed cocycle \(d=(d_c)\) to adjust \(f\). This is the entire range of first-stage choices modulo kernel conjugation, by compact Poincaré duality.

Write \(o_{cd}(f)\) for the class-two obstruction block, in \(R\) for \(c<d\) and its signed inverse quotient \(S\) for \(c=d\), with \(\pi_S:R\to S\). For \(c<d\) identify \([e_{u,c}\wedge e_{v,d}]\) with \(u^{-1}v\), and similarly for the same-color signed block. Then
\[
 \begin{split}
 o_{cd}(f+d)-o_{cd}(f)
    &=\lambda_f(C_d)_c^*-\lambda_f(C_c)_d+{\cal F}(C_c,C_d),\quad c<d,\\
 o_{cc}(f+d)-o_{cc}(f)
    &=\pi_S(\lambda_f(C_c)_c^*)+
                           \tfrac12\pi_S{\cal F}(C_c,C_c),\\
 \lambda_{f+d}(k)_c-\lambda_f(k)_c
    &={\cal F}(C_c,k)^*=-{\cal F}(k,C_c),\qquad k\in K_{\rm ab}.
 \end{split}                                                     \tag{*}
\]
The half in the second line is **integral** and unambiguous: choose one representative from each nontrivial inverse pair and note \({\cal F}(C,C)^*=-{\cal F}(C,C)\), with identity coefficient zero. Projection to the signed quotient doubles each chosen coefficient. There is no nontrivial fixed inverse pair since \(P\) is torsion-free.

For the proof pick set-section lifts \(F(g)\) of \(f(g)\) to \(E_2=E/\gamma_3J\). Their conjugation actions on \(J/\gamma_3J\) compose, because the section's defect is in the center of that free class-two kernel. In rational logarithms in the literal free basis, the change of the defect is \(\tau_g(d(h))+\frac12 d(g)\wedge g d(h)\) up to a central coboundary, where \(\tau_g\) is the additive shear in the conjugation action. The final answer is integral, since the obstruction group \(L_P\) is free abelian and the calculation below includes the actual integral evaluation of both terms. For the shear term use the \(\Gamma\)-cocycle \(g\mapsto(m\mapsto[\tau_g(g^{-1}m)])\) in \(\operatorname{Hom}_{\mathbb Z}(M,L_P)\). It is crossed by the composition identity for shears, now projected to the coinvariants. Pair each coinduced color with its compact dual cocycle as in the cited compact pairing proof. On \(k\in K\) its ordinary cover evaluation at \(e_{1,c}\) equals \(\lambda_f(k)\wedge e_{1,c}\), since conjugation is then by an actual kernel element and its deck action is trivial. Thus it evaluates to \(\sum_c[\lambda_f(C_c)\wedge e_{1,c}]\). In a distinct-color pair this gives \(\lambda_f(C_d)_c^*-\lambda_f(C_c)_d\), and in the same-color pair the displayed signed projection.

For the wedge cup use the actual compact deck-intersection calculation: the two terms in a distinct-color pair with the SAME adjustment duplicated are \({\cal F}(C_c,C_d)+{\cal F}(C_c,C_d)\), because reversing color order reverses displacement and intersection sign. Multiplication by the BCH half gives precisely one copy. For a same-color pair the ordered wedge cup is \(\pi_S{\cal F}(C_c,C_c)\), giving the integral half described above. Finally the actual lifted marked evaluation gives the coefficient of \(e_{\rho^{-1},c}\) in \(d(k)_c\) as \(C_c\cdot\rho k\); this is the third identity, with no spectral parameter or free choice of translates.

Thus exact class-two existence for the marked map is the existence of **finite compact integral cycles** solving the displayed equations, not merely of a coherent formal series. In particular changing only color \(d\) is linear on every mixed block incident to \(d\), and fixes every mixed block not incident to \(d\); its same-color block may still have a genuine quadratic change. The kernel map \(\lambda\) itself changes by the third line, so sequential solves would require actual discrete image control at each step. The augmentation-adic density of that image and the solvability of every finite displacement quotient do not by themselves give those exact values.

## 2. Pure factor displacement components can be eliminated exactly and retained

Let \(R=R_A\otimes R_B\) and \(J_{\rm mix}=I_A\otimes I_B\), the product ideal of the two factor augmentation ideals. For any compact cover cycles,
\[
                      {\cal F}(C,D)\in J_{\rm mix}.           \tag{**}
\]
Indeed project the common cover to the actual regular \(\alpha\)-kernel cover, a planar surface (the boundary of the universal A-handlebody). Put \(C_A,D_A\) for the projected compact cycles. For each \(a\in F_A\), the coefficient of \(a\) in \(\operatorname{pr}_A{\cal F}\) is
\[
      \sum_{b\in F_B} (C\cdot (a,b)D)=C_A\cdot aD_A .
\]
For curves use transverse parametrized visits in the planar cover, then lift each corresponding intersection to the chosen lift of its C branch. Exactly one \(b\) transports the chosen D branch to it, since the residual deck group over this cover is \(F_B\) and acts freely and transitively on each fibre. All terms retain their signed orientations; the sum is finite on compact cycles. For general cycle classes choose generic compact representatives (or finite sums of such) and use bilinearity and homology invariance. In a planar orientable surface the algebraic intersection of any two compact cycles vanishes: take a compact orientable genus-zero subsurface containing representatives, whose intersection form vanishes. The symmetric argument for \(\operatorname{pr}_B\) uses the actual planar B-cover. This proves (**), since the common kernel of ring projections is \(J_{\rm mix}\). In particular \(\lambda_f\bmod J_{\rm mix}\) is INDEPENDENT of the first-stage choice by (*).

For mixed colors, quotient \(R\) by \(J_{\rm mix}\), i.e. keep the two full factor projections with their matching augmentation. For a same-color signed block \(S=R/\langle 1,p+p^{-1}\rangle_{\mathbb Z}\), quotient by \(\pi_S J_{\rm mix}\); the result is \(S_A\oplus S_B\), with each \(S_\bullet\) the signed inverse-displacement quotient of \(R_\bullet\). To verify the latter including any possible torsion, split the additive group
\[
     R=\mathbb Z\cdot1\ \oplus I_A\ \oplus I_B\ \oplus J_{\rm mix}.
\]
Inversion preserves all summands. Write \(p=ab\), so \(p+p^{-1}\) splits into its constant, the pure deviations \(a+a^{-1}-2,\ b+b^{-1}-2\), and the mixed deviation \((a-1)(b-1)+(a^{-1}-1)(b^{-1}-1)\). The pure relations are already present from pure \(p\)'s. The remaining mixed relations span \((1+*)J_{\rm mix}\), since \((a-1)(b-1)\) span \(J_{\rm mix}\) and inversion of that generator equals \((a^{-1}-1)(b^{-1}-1)\) (distinct factors commute). This gives a direct additive splitting of the signed block into the two pure signed groups and the mixed signed image. The pure signed groups are free abelian on inverse pairs with a choice of sign. In particular the half self term in (*) vanishes in both pure projections: its double vanishes there by (**), and there is no torsion in the pure signed direct sum.

Consequently essentially linear choices solve all these exact pure parts. The [whole-factor image theorem](R311-exact-factor-quotient-of-first-stage-kernel-and-proper-standard-lift.md) says \(\lambda_f\) maps actual compact cycles onto \((R/J_{\rm mix})^{\cal O}\). For each color \(d\), prescribe \(\lambda_f(C_d)_c^*\) modulo \(J_{\rm mix}\) to be the negative of the current mixed block for \(c<d\), and prescribe all reversed positions to be zero. Independently prescribe the diagonal entry to cancel the current two pure signed blocks after inversion; any pair in \(S_A,S_B\) has representatives with equal augmentation (subtract an integer multiple of the identity in each factor, which is zero in its signed quotient). Choose the actual \(C_d\) simultaneously by the indicated surjectivity, and adjust the genuine first-stage lift once. Formula (*) and (**) show all exact pure components vanish. The resulting full obstruction lies in the direct sum of \(J_{\rm mix}\) in mixed-color blocks and its signed image in same-color blocks.

This exact cancellation can ALSO be retained through every finite displacement order, using the [integral additive-section induction](R304-all-finite-class-two-displacement-layers-can-be-adjusted.md). The direct splitting of \(R\) above preserves \(I^k\) for every \(k\): expand \((I_A R+I_B R)^k\) and split constants in each factor. In the signed quotient the same pure/mixed subgroups split as just proved, hence the mixed part of the image of \(I^k\) is exactly the image of \(J_{\rm mix}\cap I^k\). In a mixed-color block this is true directly in \(R\). If a stage obstruction is mixed and in \(F^k W\), its next layer is thus spanned by \(e_{1,d}\wedge(t e_{1,c})\) with \(t\in J_{\rm mix}\cap I^k\). Use precisely these \(t\) in the integral additive-section adjustment, which kills that layer. Such a right-multiplied cocycle \(x\cdot t\) has compact dual cycle \(t^* C\) by the actual translate convention (multiply once by \(p\), which translates the dual by \(p^{-1}\), and extend linearly). Its \(\lambda\)-image is \(t^*\lambda(C)\), in \(J_{\rm mix}\) in every color. Formula (*) therefore keeps all pure parts zero EXACTLY, while the next finite mixed layer is eliminated. This does not bound the number of mixed steps or the support, or construct a discrete global lift.

## 3. A true unit row need not suffice if it is not isotropic

For one omitted color put \(s=j(o_f)\in R^-\), where \(j([r])=r-r^*\). Suppose a *prescribed* actual compact cycle \(C\) has \(\lambda_f(C)=1\), and \(x=\mathcal F(C,C)\). The exact test for correction only in the cyclic module \(R C\) is
\[
                  s+t^*-t+t x t^*=0,\qquad t\in R .
\]
For a unitary scalar character \(\chi:P\to S^1\), extended linearly so involution becomes complex conjugation, write \(\chi(x)=i a,\ \chi(s)=i b\) with \(a,b\) real. For \(a\ne0\) the equation forces
\[
        a^2\bigl((\Re\chi(t))^2+(\Im\chi(t)-1/a)^2\bigr)
                                      =1-ab=1+\chi(x s).        \tag{6}
\]
Thus a negative right side forbids **every** finite coefficient in this prescribed row, despite the genuine unit. The scalar evaluation is only a negative test for this row, not an actual lift obstruction.

This happens with actual standard genus-four data. Use the native marking and the single omission \((a_1,b_2)\), with the honest, native \(f_0\). In the first two-handle region take the two physically disjoint opposite meridians \(x_1,y_2\), with their common based stems along a connecting tree. Push a narrow finger of \(y_2\) down its connecting stem to cross \(x_1\) and immediately return, creating two opposite transverse crossings with no others. Its anchored word is still the same meridian stem word (move the meeting point to the end of that stem and transport the common basepoint); its exact images are \(a_1,b_2\) in \(f_0\). Orient the two circles so from one anchor to the other their two short pieces are in one small actual crossing disk, hence the secondary prefix loop there reads \(1\). Orienting a native generator negatively is allowed when choosing the fixed initial labels. The resulting compact commutator \(C\) therefore has \(\lambda_{f_0}(C)=1\) and the [actual rail formula](R328-native-opposite-commutator-exact-compact-self-pairing.md) gives
\[
                 x=\pm\bigl((1-b_2)(a_1^{-1}-1)
                                -(a_1-1)(1-b_2^{-1})\bigr).
\]
Use independently the native \(x_3,y_4\) and the same finger construction in the disjoint other two-handle region, yielding compact \(D\) and \(y=\mathcal F(D,D)\) with the corresponding formula using \(a_3,b_4\). Its native commuting square is retained, so \(\lambda_{f_0}(D)=0\). The two compact classes have actual downstairs representatives in disjoint regions, hence \(\mathcal F(C,D)=0\) exactly, regardless of a basepoint stem (returning stems cancel in the compact chain, since both commutators have deck label \(1\)).

Change \(f_0\) by the true compact cocycle of \(D\). Formula (*) gives \(\lambda_f(C)=1\) and \(s=y\). Assign \(\chi(a_1),\chi(b_2)\) the opposite values \(i,-i\) in the order making \(\chi(x)=4i\); independently assign \(\chi(a_3),\chi(b_4)\) likewise making \(\chi(y)=4i\). Indeed the first product at \((i,-i)\) is \((1+i)(-i-1)=-2i\), its conjugate is \(2i\), and switching the assignments reverses the sign. Equation (6) now has right side \(-15\). Hence **the entire prescribed cyclic module with one actual unit row fails**, while the distinct actual compact direction \(-D\) immediately solves the full equation by returning to \(f_0\). This demonstrates the difference between a unit and an isotropic unit, not failure of honest existence or failure of a search over all compact cycles.


## 4. A second actual direction removes the rank-one obstruction in the same example

Keep exactly the supplied \(f,C,D\) of §3. Let \(S_1\) be the actual common separator around the first punctured-torus handle (its native boundary commutator is retained), and lift it through the actual connecting stem used for the anchored opposite circles. Put \(a=a_1,b=b_2\) and \(v=(1-a)(1-b)\). Orient \(S_1\) so
\[
            \mathcal F(C,S_1)=v,\qquad
            \mathcal F(S_1,S_1)=0,\qquad \lambda_f(S_1)=0.
\]
For the first entry, choose the finger anchor inside that handle, beyond the separator, with the finger track from the second handle crossing the separator once in each direction. The \(x_1\)-period remains **inside** the separator. The forward \(y_2\)-period leaves the first handle through the chosen lifted gate and returns at its \(b\)-translate, with opposite signs and no other contacts. Its contributions to the compact commutator are weighted by \(a-1\), since the chain is \((1-b)U+(a-1)V\). This yields \(\pm(a-1)(1-b)=\pm v\), with the stated orientation fixing the sign. The other entries follow from actual simplicity of the separator and its retained native diagonal relation; the modification of \(f_0\) by \(D\) in §3 leaves \(\lambda(S_1)\) unchanged because the two actual compact projections lie in disjoint two-handle regions.

In the sign convention of §3 write \(x=\epsilon v(a^{-1}-b^{-1})\), \(\epsilon\in\{+1,-1\}\). Since \(a,b\) commute, \(v^*=(ab)^{-1}v\), so that
\[
           \mathcal F(C,b S_1)+\mathcal F(bS_1,C)
               =v b^{-1}-b v^*=v(b^{-1}-a^{-1}).
\]
Consequently the **actual** compact cycle \(C'=C+\epsilon b S_1\) has \(\mathcal F(C',C')=0\) and \(\lambda_f(C')=1\) over the full group ring, with no scalar evaluation. For any desired signed change choose \(t\in R\) with \(\pi_S(t^*)\) equal to that change. The actual finite cycle \(tC'\) realizes it exactly by (*), including the negation of the nonzero obstruction of the supplied \(f\) in §3. Thus the first cyclic module fails for that very \(f\), but **two explicit genuine orbit directions** give all full signed adjustments, not just a chosen finite quotient. This particular separator is an actual common meridian of a standard splitting. The calculation does not supply such a separator, an isotropic unit, or fixed-genus finite closure for a genuinely strongly irreducible splitting.
