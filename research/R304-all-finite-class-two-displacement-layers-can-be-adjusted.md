# All finite class-two displacement layers can be adjusted away

Let \({\cal S}\) be any omitted square mask with all selected signed cup counts zero for an actual full-onto marked map \(\Phi:\Pi\to P=F_A\times F_B\). Use the [all-mask square group and actual class-two obstruction](R282-omitted-square-higher-lifts-and-common-cover-quadratic-adjustment.md). Thus \(E_1=E/[J,J]\), \(E_2=E/\gamma_3J\), \(M=\mathbb Z[P]^{\cal S}\), \(L=\Lambda^2M\), and one fixed first-stage lift \(f:\Pi\to E_1\) exists. Write \(I\) for the augmentation ideal of \(\mathbb Z[P]\), \(K=\ker\Phi\), and \(\lambda=\lambda_f:K_{\rm ab}\to M\) for its actual kernel module map. Then one can adjust \(f\) by actual crossed cocycles so that its class-two obstruction lies in
\[
          \operatorname{im}\bigl(\Lambda^2(IM)\longrightarrow L_P\bigr).
                                                               \tag{1}
\]
In other words every mixed-color displacement block has zero sum and zero first moments in \(P_{\rm ab}\), and every same-color signed displacement block has zero first moments. This includes simultaneous cancellation across the whole \((2g-2)\)-square singleton mask. It does not kill the full displacement series or give an honest lift.

## 1. Evaluation of the affine variation on compact dual cycles

Let \(\chi:L\to\mathbb Z\) be any \(P\)-invariant linear functional annihilating \(\Lambda^2(IM)\). Such functionals include all the augmentations and moments described below. Choose arbitrary set-section lifts \(F(g)\in E_2\) of the fixed \(f(g)\). Their multiplicative defects lie in \(L\), central in \(J/\gamma_3J\); hence conjugation by \(F(g)\) defines an actual \(\Pi\)-action on that free class-two group. In the rational logarithmic coordinates with each literal rectangle generator having central coordinate zero it acts by
\[
          (m,\ell)\longmapsto (g m,\;g\ell+\tau_g(m)).
\]
Here \(g\) acts through \(\Phi(g)\), and \(\tau_g\) is additive in \(m\), since the wedge law and linear parts are equivariant. In the literal rectangle basis each basis generator goes to a conjugate of its translated basis generator, so these shear values on integral \(M\) are integral. In particular \(\tau_{gh}(m)=\tau_g(hm)+g\tau_h(m)\).

Define \(B_\chi(g)\in M^*=\operatorname{Hom}_{\mathbb Z}(M,\mathbb Z)\) by
\[
      B_\chi(g)(m)=\chi\bigl(\tau_g(g^{-1}m)\bigr).
\]
The identity for the shears and invariance of \(\chi\) give \(B_\chi(gh)=B_\chi(g)+g B_\chi(h)\), with the contragredient action \((gB)(m)=B(g^{-1}m)\); this is a true crossed cocycle. An adjustment cocycle \(d:\Pi\to M\) has zero augmentation in every color, because under regular-module compact duality its augmented class is dual to projection of a compact common-cover 1-cycle, and \(K\) is zero in \(H_1(\Sigma)\). With trivial coefficients a coboundary in degree one is zero, so these augmented cocycles vanish pointwise.

In the free class-two logarithmic coordinates the variation of the 2-cocycle defect, replacing lifts by ones with module change \(d(g)\), is
\[
           \tau_g(d(h))+\tfrac12 d(g)\wedge g d(h),
\]
up to a central coboundary. This follows by multiplying \((d(g),0)\,{}^{F(g)}(d(h),0)(d(gh),0)^{-1}\); the last inverse has module equal to the negative of the preceding sum, so its additional wedge term is zero. Rational zero-central representatives differ from the integral choices only by central cochains and the final evaluated integral class is unchanged. Since \(d(g),g d(h)\in IM\), applying \(\chi\) kills the wedge. What remains is exactly the evaluation cup product
\[
           \chi\tau_g(d(h))= B_\chi(g)(g d(h)).
\]

For each color \(c\), the regular-module class of \(d_c\) is a compactly supported class of the common cover, whose oriented dual is an actual compact cycle \(C_c\in H_1(\Sigma_K)=K_{\rm ab}\). The corresponding dual regular module \(M^*\) is the finite direct sum over colors of the coinduced modules of all integral functions on \(P\); it gives ordinary cochains on \(\Sigma_K\). In the matching equivariant cellular conventions the two modules pair by evaluation. Cup product evaluated on the base surface is therefore the sum over translates of the ordinary lifted cochain against the compactly supported lifted cochain: each cell has only finitely many terms from the compact cochain. Equivalently this is the ordinary cochain evaluated on the compact Poincaré dual cycle. Orient the dual as \(C\cdot(\text{test path})=d\) evaluated on that path, so the ordered cup evaluation \(B\smile d\) gives \(B(C)\). The ordinary cohomology class corresponding to \(B_\chi\) on this cover evaluates on \(k\in K\) in color \(c\) as \(B_\chi(k)(e_{1,c})\), by evaluation at the identity translate. For such \(k\), \(F(k)\) lies in \(J/\gamma_3J\) and its module coordinate is \(\lambda(k)\), hence \(\tau_k(m)=\lambda(k)\wedge m\); its deck action is trivial. We obtain the exact integral formula
\[
        \chi\bigl(o_f(d)-o_f(0)\bigr)
           =\sum_{c\in{\cal S}} \chi\bigl(\lambda(C_c)\wedge e_{1,c}\bigr).
                                                               \tag{2}
\]
This also explains the affine nature of these projections directly, without identifying an arbitrary higher displacement coordinate with a moment. Both sides are integral by construction; using rational logarithms only to expand the defect is harmless.

## 2. Constants, additive moments and genuine simultaneous choices

For \(r=\sum_p r_p p\in\mathbb Z[P]\), write \(\operatorname{mom}(r)=\sum_p r_p[p]\in P_{\rm ab}\). Then
\[
 \epsilon((p-1)r)=0,\qquad \operatorname{mom}((p-1)r)=[p]\,\epsilon(r).
                                                               \tag{3}
\]
Consider a distinct color pair \(c<d\). Its displacement class \([e_{u,c}\wedge e_{v,d}]\) represents \(u^{-1}v\) in the mixed \(\mathbb Z[P]\) block. The constant functional is its augmentation; an additive character \(\theta:P\to\mathbb Z\) supplies its first moment \(\theta(v)-\theta(u)\). For a same-color pair the signed inverse displacement relation is respected by this moment; there is no constant functional. All these functionals annihilate \(\Lambda^2(IM)\) because both color augmentations of an element of \(IM\) are zero. Formula (2) gives
\[
\begin{array}{ll}
\text{mixed constant }(c,d):&
       \epsilon\lambda(C_d)_c-\epsilon\lambda(C_c)_d,\\[2pt]
\text{mixed moment }(c,d):&
       -\operatorname{mom}\lambda(C_d)_c-\operatorname{mom}\lambda(C_c)_d,\\[2pt]
\text{same-color moment }c:&
       -\operatorname{mom}\lambda(C_c)_c .
\end{array}
\]
For the mixed signs, the \(C_d\) term puts \(e_{1,d}\) second, whereas the \(C_c\) term must reverse colors; inversion of displacement changes the moment sign once more, giving the two minuses.

The image of \(\lambda\) contains actual rows \(r_c\in M\) with augmentation the \(c\)-th unit, by the marked augmentation tensor formula (take suitable true pure cross commutators). Choose compact classes \(C_d\) with arbitrary desired augmentations of \(\lambda(C_d)_c\) for \(c<d\), and zero other augmentations, by finite combinations of these rows and their actual compact preimages. This kills all mixed constants. Rebase at that resulting actual first-stage lift; it still has rows with these augmentation units. By its \(P\)-linearity and (3), for each \(c\) we can now choose an actual compact class \(C_c\) whose image has zero augmentations in **all** colors and any prescribed moment vector in each color \(d\): take a preimage of \(\sum_d (p_{cd}-1)r_d\), with \([p_{cd}]\) the desired moment. Such a preimage exists by taking finite sums of compact cycles and their translates. Choose the diagonal coordinates for the same-color residuals and one triangular set of off-diagonal coordinates for the mixed residuals, so the displayed variation kills all those moments. It leaves all constants zero. These finitely many choices give actual simultaneous crossed cocycles, not separate adjustments of individual coefficients.

Finally this is precisely vanishing modulo the subgroup in (1). In each mixed block the image of \(\Lambda^2(IM)\) is \(I^2\), because the spanning pairs
\((e_{u,c}-e_{1,c})\wedge(e_{v,d}-e_{1,d})\)
become \((u^{-1}-1)(v-1)\); these additively span \(I^2\). Thus the quotient there is the augmented constant plus \(I/I^2=P_{\rm ab}\). In the same color block the same expansion projects \(I^2\) to the signed-inversion group, in which the identity is zero and \(p+p^{-1}=0\) (as additive displacement symbols). The relation \(p+p^{-1}-2\in I^2\) adds nothing further after killing constants, so this quotient is exactly \(I/I^2=P_{\rm ab}\). The identification \(I/I^2\cong P_{\rm ab}\) is immediate from \(uv-1\equiv(u-1)+(v-1)\bmod I^2\) and the inverse first-moment map. Thus no first-order quotient is being left implicit. The full discrete higher displacement obstruction remains open; the next section treats all finite truncations.


## 3. Each finite higher displacement layer is also adjustable, but the first-stage lift can change

For completeness set \(W=L_P\). Write \(F^kW\) for the image of \(I^k\) in each mixed displacement block \(\mathbb Z[P]\) and in each same-color signed quotient, with \(F^0W=W\). For every \(n\ge1\) there exists an **actual** first-stage lift \(f_n:\Pi\to E_1\), over the original exact \(\Phi\), whose class-two obstruction belongs to \(F^nW\). These can be chosen so that the step from \(f_k\) to \(f_{k+1}\), \(k\ge1\), changes the generator module values only by \(I^{k+1}M\). Thus the first-stage residues can be made coherent in the augmentation-adic completion, and each specified \(f_n\) lifts to the central displacement quotient of \(E_2\) with central kernel \(W/F^nW\). This does **not** give one discrete first-stage lift with its entire class-two obstruction zero, or assert compatibility of the chosen second-stage lifts.

Here is an integral argument, including the possibly torsion same-color finite truncations. Suppose the known first-stage lift \(f_k\) has obstruction in \(F^kW\), \(k\ge1\). Put \(A_k=W/F^{k+1}W\). Use the quotient of \(E_2\) by the kernel of \(L\to A_k\); its \(J\)-part is now an extension of \(M\) by \(A_k\), with \(A_k\) central even in the full quotient. Let \(U=I^kM\). The preimage of \(U\) in this \(J\)-part is abelian. Indeed for two group-ring coordinates \(m,n\), normalization of the wedge in a mixed block is the product \(\bar m\,n\) in \(R=\mathbb Z[P]\), with \(\bar p=p^{-1}\) the linear anti-involution; in a same-color block take its image in the signed quotient. If both are in \(I^k\) this lies in \(I^{2k}\subset I^{k+1}\), and all the commutator contributions vanish in \(A_k\). The additive group \(U\), being a subgroup of the free abelian group \(M\), is free abelian. Thus choose an additive section \(s:U\to J_2/\ker(L\to A_k)\) over \(U\).

For any chosen lifts \(F(g)\) of \(f_k(g)\) to this cutoff group, define the integral additive shear \(\sigma_g:U\to A_k\) by
\[
                   {}^{F(g)}s(u)=s(g u)\,\sigma_g(u).
\]
These conjugation actions compose because the generator defects are central, and \(A_k\) is fixed, so \(\sigma_{gh}(u)=\sigma_g(hu)+\sigma_h(u)\). If \(e:\Pi\to U\) is a crossed cocycle, changing generator lifts by \(s(e(g))\) now changes the central defect cocycle by exactly \(\sigma_g(e(h))\): the remaining factors add in the abelian section to \(e(g)+g e(h)-e(gh)=0\). No rational logarithm or division by two is used.

Take an actual compact scalar cocycle \(d_C:\Pi\to R\) dual to \(C\in K_{\rm ab}\), a color \(c\), and \(t\in I^k\). Define \(e(g)=d_C(g)\,t\,e_{1,c}\), meaning right multiplication of the scalar group-ring value by \(t\) in the chosen color. It is a genuine crossed cocycle because the \(P\)-action is on the **left**; its values belong to \(I^{k+1}M\) as \(d_C\) has zero augmentation. To evaluate the variation, precompose \(\sigma\) with the equivariant map \(j_t:R\to U,\ m\mapsto m t e_{1,c}\). The contragredient cochain \(g\mapsto(m\mapsto \sigma_g(g^{-1}j_t(m)))\) is a crossed cocycle in \(\operatorname{Hom}_{\mathbb Z}(R,A_k)\). The same regular/coinduced evaluation on the compact dual \(C\) now works over the actual integral coefficient group \(A_k\), regardless of torsion. On \(k_0\in K\) its value at \(1\) is
\[
           [\,F(k_0),s(t e_{1,c})\,]
                      = \lambda_{f_k}(k_0)\wedge(t e_{1,c})
                            \pmod{\ker(L\to A_k)}.
\]
Indeed the deck action is trivial at \(k_0\) and the two elements lie in the \(J\)-kernel with those prescribed module classes. Therefore the change in evaluated obstruction in \(A_k\) is exactly the image of \(\lambda_{f_k}(C)\wedge(t e_{1,c})\).

For each color \(d\) choose an actual compact \(C\) with \(\lambda_{f_k}(C)=r_d\) of augmentation the \(d\)-th unit. Its difference from \(e_{1,d}\) lies in \(IM\), so after wedging against \(t\in I^k\) that difference contributes only \(I^{k+1}\) in every normalized block, and disappears. The change is therefore exactly the image of \(e_{1,d}\wedge(t e_{1,c})\) in \(A_k\). As \(c,d,t\) vary these images span \(F^kW/F^{k+1}W\): with the colors in their fixed mixed order they are the literal \(t\) coordinates, and in a same-color block they are the defining signed images of \(t\). Finite sums still give genuine crossed cocycle adjustments with values in the same abelian section \(U\), so their variations add exactly. Choose them to cancel the existing \(k\)-th layer. Starting with zero constants, this gives the asserted induction, all over exact \(P\).

There is no uniform finite-support bound for the sequence of adjusted group-ring values. The induction solves arbitrarily deep **finite displacement quotients** and gives coherent first-stage residues only; neither a convergence assertion to a discrete first-stage map nor a compatibility assertion for full second-stage choices is used.
