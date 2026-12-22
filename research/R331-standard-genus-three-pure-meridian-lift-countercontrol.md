# A genuine standard genus-three IA marking defeats literal pure-meridian lifts

This is a marked countercontrol to one normalization, not a counterexample to discrete lifting. Take the **actual standard** genus-three Heegaard splitting with its native oriented symplectic generators \(x_i,y_i\). Keep \(\alpha(x_i)=a_i,\alpha(y_i)=1\), \(\beta(x_i)=1\), and change the B basis by the actual free IA automorphism
\[
 W_1=b_1[b_2,b_3],\qquad W_2=b_2,\qquad W_3=b_3,\qquad \beta(y_i)=W_i .
\]
This is indeed a free basis (undo the added commutator on \(b_1\)), and is a based re-marking of the genuine standard splitting; it changes no embedded splitting. For the singleton block mask retain the block \((a_1,b_1)\) and the full block on \((a_2,a_3;b_2,b_3)\):
\[
 E=\mathbb Z^2(a_1,b_1)*\bigl(F(a_2,a_3)\times F(b_2,b_3)\bigr)
     \longrightarrow P .
\]
An unrestricted honest marked lift exists by the [actual standard native Goeritz theorem](R311-standard-all-genus-native-goeritz-ia-and-actual-marked-lifts.md). But there is NO honest lift for which the three \(y_i\) have the exact **pure B vertex-group values** \(W_i\) in \(E\). This obstruction is already visible in a free class-two quotient.

## 1. The actual quotient and the unique Schreier cycle

Kill \(a_2,a_3\) in \(E\). The resulting genuine quotient is
\[
 E^\sharp=\mathbb Z^2(a,b_1)*F(b,c),\qquad a=a_1,\quad b=b_2,\quad c=b_3 .
\]
Write \(L=F(b_1,b,c)\) for its pure B subgroup, \(B_0=\langle b_1\rangle\), and \(N=\ker(E^\sharp\to L)\). It is the free group on \(a_{zB_0}=zaz^{-1}\), with \(L\) conjugating the basis by left translation. For example the semidirect product of the free group on \(L/B_0\) by \(L\) has the presentation consisting of the one relation that \(b_1\) fixes the root generator; conjugating and eliminating root-translates gives inverse maps to/from this presentation of \(E^\sharp\). Let \(e_z\) be the corresponding abelian basis vector, writing \(1\) for the root coset.

Suppose a lift with pure \(Y_i=W_i\) exists. Its projected \(X_i\) now lie in \(N\), and their total exponent sums over all these conjugate A-generators are respectively \(1,0,0\) because these are the true surviving A images under the original marked map. In \(N_{\rm ab}=\mathbb Z[L/B_0]\) the relation \(\prod_i[X_i,W_i]=1\) requires
\[
                         \sum_i(1-W_i)[X_i]=0 .
\]
This is the cycle equation in the genuine Schreier graph of the left \(W\)-basis action, with each edge from \(zB_0\) to \(W_i zB_0\). Under inversion it is the usual right coset graph with inverse orientation conventions. It is connected and its fundamental group is the stabilizer \(B_0\cong\mathbb Z\), so its integral cycle lattice has rank one. A cycle with total \(W_1\)-coordinate one is therefore unique if it exists.

Write \(h=[b,c]\), \(p=h^{-1}=c b c^{-1} b^{-1}\), \(q=b^{-1}\), \(u=c^{-1}b^{-1}\), and \(v=b c^{-1}b^{-1}\). The choices
\[
                    X_1^0=a_p,\quad X_2^0=a_u a_q^{-1},
                        \quad X_3^0=a_v a_u^{-1}
\]
have the required exponent sums and give a cycle: \(W_1pB_0=B_0,\ b u=v,\ bq=1,\ cv=p,\ cu=q\). Thus the abelianized values of any putative lift must equal these exact three choices. This uses actual coset cycles, not a guess that the abelian target admits only small solutions.

## 2. A nonzero center residue

The word from these choices is literally
\[
\begin{aligned}
 R_0
 &= (a_p a_1^{-1})(a_u a_q^{-1}a_1 a_v^{-1})
                              (a_v a_u^{-1}a_q a_p^{-1})\\
 &=a_p\bigl([a_1^{-1},a_u a_q^{-1}]\,[a_u,a_q^{-1}]\bigr)a_p^{-1}.
\end{aligned}
\]
In \(\gamma_2N/\gamma_3N=\Lambda^2N_{\rm ab}\), with the usual commutator orientation, this is
\[
                  -e_1\wedge e_u+e_1\wedge e_q-e_u\wedge e_q .
\]
After taking \(L\)-coinvariants the corresponding normalized ordered pair displacements are \(u,\ q,\ u^{-1}q=bcb^{-1}\), considered modulo the double cosets of \(B_0\), with the usual inverse-order sign. These three terms are independent: in \(L=B_0*F(b,c)\) the three displayed nontrivial words in \(F(b,c)\) are distinct even up to inversion, and their double cosets meet \(F(b,c)\) only at those words. No normalized pair has an order-flipping stabilizer: that would require \(t b_1^n t\in B_0\) for one of these nontrivial \(t\in F(b,c)\), impossible by free-product normal form if \(n\ne0\) and by torsion freeness if \(n=0\). Thus the residue is nonzero in the literal exterior-pair coinvariants.

For any other choices of \(X_i\) with the same forced abelian values, their changes modulo \(\gamma_3N\) are central layer elements \(\ell_i\in\Lambda^2N_{\rm ab}\). The resulting relation changes by \(\sum_i(1-W_i)\ell_i\), since \(X_i\) have trivial L projection and each \([X_i,W_i]\) lies in \(N\). This vanishes in the \(L\)-coinvariants. Consequently no relation can be solved even in \((N/\gamma_3N)\rtimes L\) with these pure \(Y_i\) and the original A exponents. The honest target \(E\) maps to this quotient, so the stated pure restriction is impossible.

The pure restriction does permit an actual first-stage lift here. With \(X_i=a_i\) and \(Y_i=W_i\) initially in \(E\), the relation defect in \(J_{\rm ab}\) has coordinates in \(\mathbb Z[L]\) (the A part of each commutator is the single positive A letter, and every other base prefix is B); their augmentations are zero in the omitted colors because \(W_i\) have exactly the native exponent vectors. Adjusting the \(X_i\) on the left in \(E_1\) changes this vector by \(\sum_i(1-W_i)m_i\), with no extra prefixes because each projected pair already commutes in \(P\). Since the \(W_i\) are a free basis of \(L\), the \(1-W_i\) span the augmentation ideal as a right \(\mathbb Z[L]\)-module; take finite \(m_i\)'s to remove it. The nonzero center residue above therefore distinguishes actual pure first-stage solvability from actual pure discrete continuation, rather than merely detecting a missing abelian option.

## 3. Why full subgroup generation is not a general strong-branch trick

In a native A system for a general actual splitting, put \(U_i=\beta(x_i), V_i=\beta(y_i)\), \(P_i=\prod_{\ell<i}[U_\ell,V_\ell]\) and \(W_i=P_iU_iV_iU_i^{-1}P_i^{-1}\). If the g actual \(W_i\) generate all \(F_B\), they form a free basis by Hopficity of the rank-g free group. Each actual simple A-meridian \(y_i\) then has primitive opposite conjugacy class, because its \(V_i\) is a conjugate of \(W_i\). The classical geometric primitive-curve criterion ([Cho–Koda–Lee, Lemma 3.1, attributing Gordon](https://top.jbnu.ac.kr/CrossEditor/binary/files/000007/primitive_revision.pdf#page=4)) gives a genuine B-disk meeting it once. This is a destabilizing pair (and a weak reduction in genus at least two), so under strong irreducibility **no native basis** can force this stronger subgroup-generation condition. Joint onto ensures normal generation, not that these words generate as an ordinary subgroup. The explicit standard countercontrol above further shows that even when ordinary generation holds, requiring the three actual \(Y_i\) to stay pure may incorrectly exclude every honest lift.
