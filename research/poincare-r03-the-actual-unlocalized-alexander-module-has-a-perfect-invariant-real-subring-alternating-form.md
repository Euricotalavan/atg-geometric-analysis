# The actual unlocalized Alexander module has a perfect invariant real-subring alternating form

**R569 — genuine Laurent scalar restriction without inverting the determinant.** Let \(K\) be an actual knot in an integral homology sphere with a supplied genuine smooth orientation-reversing involution acting freely on the actual knot. Use its actual Alexander module \(A\), true meridional deck generator \(t\), and actual involutive lift \(U\) inverting \(t\), as in the [integral alternating Blanchfield theorem](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md). Put \(\Lambda=\mathbb Z[t,t^{-1}]\), \(S=\mathbb Z[s]\) with the marked embedding \(s=t+t^{-1}\). Then the actual module \(A\), with its restricted \(S\)-module structure, has a perfect alternating \(S\)-bilinear pairing
\[
           c_S:A\times A\longrightarrow \mathbb Q(s)/S
\]
which is invariant under the actual \(U\). Neither the determinant nor two is inverted in this assertion. It is also valid for the genuine rational and every prime-field Alexander module, with its real polynomial subring and fraction quotient in the respective coefficient field.

In particular, over any odd coefficient prime \(\ell\), including a prime dividing the actual determinant, the genuine two sign eigenspaces of \(U\) on \(A_\ell=H_1(\widetilde E;\mathbb F_\ell)\) each support perfect alternating forms over \(\mathbb F_\ell[s]\). Every primary elementary divisor of each sign module occurs with even multiplicity. On a real-variable primary summand different from \(s+2\), the two sign modules are also isomorphic by the actual deck operator \(t-t^{-1}\), so their combined elementary-divisor multiplicities are divisible by four. The \(s-2\) primary summand is absent by the actual \(\Delta(1)=1\). No equality of the two halves on \(s+2\) is asserted at a determinant prime. At characteristic two the perfect invariant real form still exists; we do not claim a sign-eigenspace decomposition there. This complements the [actual determinant-localized descent form](poincare-r03-the-actual-determinant-localized-real-alexander-half-has-a-perfect-alternating-blanchfield-form.md), whose fixed-half scalar-extension statement has a different explicit unit hypothesis.

## 1. Genuine real scalar restriction and its exact Hom comparison

The **unlocalized** ring \(\Lambda\) is free over \(S\) with basis \(1,t\). Spanning follows from \(t^2-st+1=0\) and \(t^{-1}=s-t\). Independence follows by applying the actual Laurent involution to a putative relation \(a(s)+t b(s)=0\), subtracting, and using the Laurent domain and \(t-t^{-1}\ne0\); the embedding of \(\mathbb Z[s]\) is injective by highest Laurent degree. Exactly the same argument works over a field of any characteristic, including two. Write \(F=\mathbb Q(t)\), \(K_0=\mathbb Q(s)\). Then \(F=K_0\oplus tK_0\) as a \(K_0\)-vector space, again using the quadratic relation and Laurent-involution independence. Consequently
\[
              F/\Lambda=(K_0/S)\oplus t(K_0/S)
\]
as \(S\)-modules. Let \(\pi:F/\Lambda\to K_0/S\) be extraction of the second coefficient; this is well-defined on the genuine quotient, not merely on chosen rational representatives. It is \(S\)-linear and \(\pi(\bar z)=-\pi(z)\) since \(\bar t=s-t\). The quotient comparison also holds over each of the analogous field coefficient rings.

For any module \(M\) over \(\Lambda\), coefficient extraction gives the precise \(S\)-linear identification
\[
 \operatorname{Hom}_{\Lambda}(M,F/\Lambda)
     \longrightarrow \operatorname{Hom}_S(M,K_0/S),
       \qquad J\longmapsto\pi\circ J .
\]
Indeed, for any \(S\)-linear \(\psi:M\to K_0/S\), use the first summand inclusion into \(F/\Lambda\) to define
\[
                  J_\psi(y)=\psi(t y)+(t-s)\psi(y).
\]
This is \(S\)-linear. The identities \(t^2=st-1\) and \(t(t-s)=-1\) give
\[
           J_\psi(t y)=t\psi(t y)-\psi(y)
                         =t J_\psi(y).
\]
Since \(t\) is invertible this proves Laurent-linearity, and \(\pi J_\psi=\psi\). Conversely if \(J(y)=a+t b\), then \(\pi J(y)=b\), \(\pi J(ty)=a+s b\). Thus these two coefficient evaluations reconstruct exactly the displayed formula for \(J_\psi\). This proves the Hom comparison on quotient modules, with no division by two or by the determinant. Equivalently the scalar-extraction pairing on the rank-two algebra has matrix
\[
       \begin{pmatrix}\pi(1)&\pi(t)\\
                       \pi(t)&\pi(t^2)\end{pmatrix}
         =\begin{pmatrix}0&1\\1&s\end{pmatrix}
\]
before passing to the fraction quotient, with determinant \(-1\), explaining why the comparison does not need an unramified or separable-lattice hypothesis.

## 2. The actual invariant alternating form and primary consequences

For the actual \(A\) use the genuine integral perfect hermitian Blanchfield pairing \(\mathcal B\) and the actual perfect alternating Laurent-bilinear transform
\[
           C_A(x,y)=\mathcal B(x,Uy)
                     \in F/\Lambda .
\]
These assertions are the [actual integral alternating proof, §1](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md#1-actual-integral-alternating-form-including-its-diagonal). In particular the diagonal is already zero in the actual integral value quotient. Its orientation/deck sign is
\[
       C_A(Ux,Uy)=\mathcal B(Ux,y)
                   =-\overline{\mathcal B(x,Uy)}
                   =-\overline{C_A(x,y)} ,
\]
since the actual involution reverses orientation and inverts the marked deck action. Set
\[
                         c_S(x,y)=\pi C_A(x,y).
\]
It is alternating and \(S\)-bilinear. It is perfect by composing actual Laurent-perfectness with the exact Hom comparison of §1, including its explicit inverse. Moreover
\[
               c_S(Ux,Uy)=\pi(-\overline{C_A(x,y)})
                            =\pi C_A(x,y)=c_S(x,y).
\]
Here \(U\) is \(S\)-linear because \(s\) is invariant under inversion. Thus the actual \(U\) preserves, rather than anti-preserves, the resulting alternating real-subring form.

The same algebra works over each field, taking the actual field Blanchfield form and genuine diagonal from the [exact coefficient-change proof](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md#2-exact-reduction-of-the-actual-pairing-not-arbitrary-denominator-substitution). In characteristic two the original \(C_A\) is genuinely alternating by that proof, so coefficient extraction preserves its zero diagonal. The Hom comparison is still valid there, since its formula used only the quadratic identity for \(t\) and the independent nonzero Laurent expression \(t-t^{-1}\).

Let \(k=\mathbb F_\ell\) for odd \(\ell\). The true \(S_k=k[s]\)-module \(A_\ell\) is finitely generated torsion: the genuine symmetric Laurent Alexander order is in \(S_k\), is nonzero after reduction because it has value \(1\) at \(t=1\), and annihilates the actual Alexander module. The two genuine linear idempotents \((1\pm U)/2\) give a direct sign decomposition. Because \(c_{S_k}\) is \(U\)-invariant, the two sign modules are orthogonal: an opposite-sign pairing equals its own negative and the coefficient field has odd characteristic. Its perfection therefore restricts to both sign summands, either by extending a functional by zero on the other summand, or by the injective Hom comparison. Perfect alternating torsion forms over the PID \(k[s]\) have paired elementary divisors by the maximal-order alternating splitting argument of the genuine prime-field theorem. This yields the asserted separate sign multiplicities, with no assumption about the value of \(\Delta(-1)\) at this prime.

On a primary component of \(A_\ell\) for any irreducible polynomial \(p(s)\ne s\pm2\), the actual \(w=t-t^{-1}\) is an automorphism, since \(w^2=s^2-4\) and \(s^2-4\) is a unit on this primary module. The action of \(U\) anti-commutes with \(w\), so the two actual sign modules there are isomorphic by \(w\). Because each has paired elementary divisors, every combined primary elementary-divisor multiplicity on this component is divisible by four. The actual symmetric Laurent order evaluates to \(1\) at \(s=2\), so \(s-2\) is absent. If \(\ell\mid\Delta(-1)\), the remaining \(s+2\) component can have noninvertible \(w\); we use only the separate doubled sign multiplicities on that component. The corresponding odd-characteristic sign decomposition and orthogonal argument also applies after inverting two in the integral coefficient ring, but no primary decomposition over its non-PID real subring is asserted.

All statements concern the actual marked module of the supplied symmetry, without claiming an integral Laurent direct double or an equal pair of invariant/anti-invariant modules at a ramified determinant prime. \(\square\)
