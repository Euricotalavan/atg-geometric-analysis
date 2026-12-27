# The genuine odd-time folded dihedral tower has an exact integral doubled quotient homology register

**R622 — actual bank gluing and integral homology for all genuine odd time covers.** Retain the genuine folded lower bundle \(W_{\rm low}\), its actual reversal, actual simply connected underlier \(Q_0\), and the two true folded handlebody banks \(N_0,N_1\) of [the actual time-three comparison](poincare-r03-the-actual-time-three-closed-longitude-cover-gives-two-simply-connected-folded-heegaard-quotients-with-one-marked-gluing-step.md). Let \(W_N\) be the real cyclic base pullback of \(W_{\rm low}\) of any odd degree \(N=2m+1\ge1\), and choose the genuine lifted reversal in the real folded model. Write \(Q_m\) for its ordinary quotient underlier, so \(Q_1\) is the original actual source \(Q\) and \(Q_0\) the actual lower quotient. Then the actual \(Q_m\) uses the same two ordinary folded banks with actual gluing \(\beta^m\), where \(\beta\) is the real lower return in the fixed reference coordinates. Moreover
\[
             H_1(W_N;\mathbb Z)
               \cong \mathbb Z\ \oplus\ H_1(Q_m;\mathbb Z)\
                                \oplus\ H_1(Q_m;\mathbb Z).
\]
This is an isomorphism of integral abelian groups, not a canonical decomposition into the two quotient summands. It applies whether or not \(Q_m\) is simply connected or has finite first homology. In particular \(b_1(W_N)=1+2b_1(Q_m)\), and in the finite quotient-homology case the actual upper torsion order is the square of \(|H_1(Q_m)|\). No occurrence or sphere recognition of the further \(Q_m\) is inferred.

Use the exact same smooth lower model \([x,t+1]=[\beta x,t]\) with actual negative endpoint involutions \(j_0,j_1\) and \(\beta=j_0j_1\) pointwise. In the true odd base pullback \([x,t+N]=[\beta^N x,t]\) the actual reversal \([x,t]\mapsto[j_0 x,-t]\) has endpoints at times \(0,N/2\). The first fold is the original \(j_0\) and the second is
\[
               \beta^{-N}j_0=\beta^{-m}j_1\beta^{m}.
\]
Thus the coordinate change by the genuine \(\beta^m\) identifies that entire second folded collar with the same actual \(N_1\), carrying its boundary by \(\beta^m\); the intervening genuine product matches the \(N_0\) coordinate. This proves \(Q_m=N_0\cup_{\beta^m}N_1\), directed from the first bank boundary to the second. These fibre coordinates are compatible with the opposite oriented boundary conventions of the two banks. For \(N=3\) the actual conjugacy with the original lifted involution was checked in the time-three comparison, so this notation does not assume a new source marking.

Put \(H=H_1(F;\mathbb Z)\), \(\omega\) its actual oriented intersection form, \(L_i=\ker(H\to H_1(N_i;\mathbb Z))\), true primitive integral Lagrangians. Because \(Q_0=N_0\cup_{\rm id}N_1\) is an integral homology sphere, the actual Mayer–Vietoris sequence says the inclusion \(H\to H_1(N_0)\oplus H_1(N_1)\) is an isomorphism up to the usual sign on one component. In particular \(L_0,L_1\) are complementary integral Lagrangians. Choose dual symplectic integral bases, with \(L_0\) first and \(L_1\) second. Each actual \(j_i\) induces the identity on the quotient \(H/L_i\), since its genuine boundary projection to its endpoint quotient surface is invariant, and that surface carries the homology of the actual fold bank. Its orientation-reversing surface action is anti-symplectic, so it induces \(-I\) on \(L_i\) by the perfect pairing with \(H/L_i\). The anti-symplectic identities in the indicated bases therefore give the real integral matrices
\[
 J_0=\begin{pmatrix}-I&X\\0&I\end{pmatrix},\qquad
 J_1=\begin{pmatrix}I&0\\Y&-I\end{pmatrix},
\]
with \(X,Y\) symmetric. In particular for the actual homological \(B=\beta_*=J_0J_1\) and \(D=XY-2I\),
\[
                   B+B^{-1}=\operatorname{diag}(D,D^{T}).
\]
The genuine inclusion \(H\to H_1(N_i)\) kills exactly \(L_i\). Consequently Heegaard Mayer–Vietoris for the actual marked \(Q_m\) gives
\[
                  H_1(Q_m;\mathbb Z)\cong H/(B^mL_0+L_1).
\]
This is the cokernel of the upper-left block \(U_m\) of \(B^m\), since the target coordinate is \(H/L_1\). Define integral polynomials \(f_0(z)=1,\ f_1(z)=z+1,\ f_{m+1}(z)=z f_m(z)-f_{m-1}(z)\). Direct multiplication gives \(U_0=I,\ U_1=D+I,\ U_{m+1}=D U_m-U_{m-1}\), so \(U_m=f_m(D)\).

Separately the true \(W_{\rm low}\) has \(H_1(W_{\rm low};\mathbb Z)=\mathbb Z\) in the actual longitude-cap marking. Thus \(B-I\) is unimodular by its integral Wang sequence. In Laurent polynomials in a variable \(u\),
\[
 f_m(u+u^{-1})=\sum_{j=-m}^{m}u^j .
\]
This is verified by the stated recurrence and its first two values. Hence the actual time-\(N\) Wang matrix factors integrally as
\[
 B^N-I=(B-I)B^m f_m(B+B^{-1}).
\]
The first two factors are unimodular over \(\mathbb Z\) (the second is a genuine homological automorphism). The last is block diagonal with blocks \(f_m(D)\) and \(f_m(D^T)=f_m(D)^T\). A matrix and its transpose have isomorphic integral cokernels by Smith normal form, including their free parts. The Wang sequence of the real time-\(N\) bundle further splits off one integral free base generator. Combining these exact facts with the computed quotient-bank cokernel proves the claimed doubled homology register for every actual odd time. \(\square\)
