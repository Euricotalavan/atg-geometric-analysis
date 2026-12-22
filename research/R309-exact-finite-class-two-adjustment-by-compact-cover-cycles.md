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
