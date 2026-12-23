# The actual trace-three accessory is not longitudinally rigid

Work only in the genuine figure-eight six-hit accessory branch. Retain the actual exterior \(E\), its reciprocal meridian \(\lambda\), zero longitude \(\ell\), original slope \(\mu=\lambda+k\ell\), and \(q=|k|\ge2\). The verified actual figure-eight page and binding marking in the high-framing simply-connected test gives \(Y=X(m+\epsilon\,4q v)\), \(\epsilon=\pm1\), for the standard figure-eight exterior \(X\), its true preferred meridian \(m\), and its based page boundary \(v\). The claim below does not impose or recognize the original \(\mu\) filling.

## 1. A nonconstant real irreducible bend in the actual zero filling

Use the [marked all-root volume-free character model](poincare-r03-native-figure-eight-effective-finite-page-slopes-by-complex-unit-growth.md), §§1, 4. Write \(T_j(s+s^{-1})=s^j+s^{-j}\). Its monic polynomial
\[
 P_q(w)=\frac{T_{8q}(w^2+w-4)-w-1}{w-1}
\]
has \(P_q(2)=-1\), so it has a real root \(w_*>2\). Put \(u_0+u_0^{-1}=w_*\) with \(u_0>1\), and \(P+P^{-1}=1+u_0\) with \(P>1\). In the exact matrix model of that note the fibre matrices are real, and the displayed intertwiner has
\[
 \det V=\frac{(P+1)^2(P^2-P+1)}{P(P^4+P^3+P^2+P+1)}>0.
\]
Thus \(M=V/\sqrt{\det V}\) is a real \(\mathrm{SL}_2\) matrix for the true section \(m\). The page boundary \(L\) has trace \(c=w_*^2+w_*-4>2\), and \(M,L\) commute. If \(L\) has eigenvalues \(r,r^{-1}\) with \(r>1\), and the first aligned eigenvalue of \(M\) is \(z\), the exact trace-square calculation gives
\[
 z^2+z^{-2}=w_*+1=r^{8q}+r^{-8q}.
\]
Therefore one of \(ML^{4q},ML^{-4q}\) is scalar. To get the other actual sign **over the reals**, use the exact [boundary-fixed reference return reversor](poincare-r03-native-figure-eight-single-page-framing-casson-sign-calibration.md), §3: \(K\phi_0K^{-1}=\phi_0^{-1}\), \(K(v_0)=v_0\). In that based reference page it extends by \(m\mapsto m^{-1}\) and \(v_0\mapsto v_0\), interchanging the two filling relations with no extra longitudinal offset. This step does not use \(u_0^{-1}\) in the real diagonal-matrix parametrization. In either sign we have a real projective representation \(\rho_X\) of the actual figure-eight part which kills the actual \(a=m+\epsilon4qv\), and whose based \(v\) has a real lift with the stated positive trace \(c\). Simultaneous conjugacy or reversing the oriented rim changes neither its positive trace nor the simple-real eigenvalue property. The page restriction is irreducible even over \(\mathbb C\), since a simultaneously triangular pair has commutator trace 2.

Use the genuine [closed Klein-cap amalgam](poincare-r03-native-klein-cap-dual-core-two-syllable-and-essential-punctured-torus.md), with common boundary subgroup \(\langle a,v\rangle\):
\[
 \pi_1 E(\ell)
  =\pi_1X*_{\langle a,v\rangle}\langle u,v\mid uvu^{-1}=v^{-1}\rangle,
 \qquad a=u^2.
\]
Diagonalize the chosen real lift of \(\rho_X(v)\) as \(L=\mathrm{diag}(r,r^{-1})\) in an oriented real eigenbasis. For every \(\beta>0\), set
\[
 U_\beta=\begin{pmatrix}0&-\beta\\ \beta^{-1}&0\end{pmatrix}.
\]
It has determinant one, its square is \(-I\), and it inverts \(L\). Sending \(u\) to its projective class agrees on the literal amalgam edge group and hence gives actual real representations \(\rho_\beta\) of \(E(\ell)\). Every character is irreducible because its \(X\)-page restriction is. Choose an element \(g\) of the page whose real lift has a nonzero off-diagonal entry, which exists by irreducibility. Then
\[
  \operatorname{tr}^2\rho_\beta(ug)=
  \bigl(-\beta\,g_{21}+\beta^{-1}g_{12}\bigr)^2
\]
is nonconstant. An affine character variety has finitely many zero-dimensional components. Thus a positive-dimensional component of the complex projective character variety of the **actual** \(E(\ell)\) contains irreducible characters. In particular \(E\) is not longitudinally rigid in [Gao, Theorem 5.1](https://arxiv.org/pdf/1810.11202#page=23) (the simple positive-real Alexander root theorem). The actual Alexander polynomial is \(3-t^2-t^{-2}\), up to an overall unit, by the [marked simultaneous family torsion](poincare-r03-native-symmetric-family-keeps-actual-alternate-and-has-exact-casson-polynomial.md), §§1–2. Its positive roots are simple, but that hypothesis does not repair the rigidity failure.

## 2. An exact necessary local departure test for this bend

Use the same common \(p_0\) stem and genuine lower-page generators \(x,t\) in the [based original-group compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md), §1, and the [actual annular orientation-cover marking](poincare-r03-native-klein-side-filling-hnn-and-exact-adjacent-twist.md), §1. Before capping, the genuine peripheral words and the second half-core are
\[
  v=[t,x^{-1}],\qquad u_2=v u^{-1},\qquad
  \lambda=x u^{-1},\qquad \ell=u^2u_2^2.
\]
Here \([v,x]\) is not assumed trivial; only the actual peripheral \([\lambda,\ell]=1\) is used. Fix the bend at some \(\beta\) and write the chosen \(\mathrm{SL}_2(\mathbb R)\) lift of its page image of \(x\) as \(\bigl[\begin{smallmatrix}A&B\\ C&D\end{smallmatrix}\bigr]\) in the above boundary eigenbasis.

Suppose actual real projective representations of \(E\) with nonidentity projective \(\ell\) converge in generator evaluations to this bend (regarded as a representation of \(E\)). Locally choose real \(\mathrm{SL}_2\) lifts of the generator evaluations converging to the chosen matrices, and evaluate the displayed words on them. The commutation of the two peripheral lifts has the positive sign near the limit since \(\ell\to I\). Set \(\tau_i=\operatorname{tr}u_i\), which tend to zero. By Cayley–Hamilton,
\[
 \ell-I=-\tau_1u-\tau_2u_2+\tau_1\tau_2u u_2 .
\]
Divide by \(e=\max_i|\tau_i|>0\) and pass to a subsequence with both \(\tau_i/e\) convergent. At the limit \(u=U_\beta\) and \(u_2=L U_\beta^{-1}\) are linearly independent (their off-diagonal ratios differ since \(r>1\)), so this limit is a nonzero off-diagonal matrix \(B_*\). It commutes with the limiting \(\lambda=xU_\beta^{-1}\). The centralizer of any nonzero off-diagonal \(2\times2\) matrix is the span of that matrix and \(I\), also in the nilpotent case. Thus the two diagonal entries of \(xU_\beta^{-1}\) agree:
\[
 -B/\beta=\beta C,\qquad B=-\beta^2C.
\]
The exact page word \(v x^{-1}=t x^{-1}t^{-1}\) gives \(rD+r^{-1}A=A+D\), hence \(A=rD\). Determinant one now gives
\[
 BC=\frac{(\operatorname{tr}x)^2}{c+2}-1.
\]
Consequently if \((\operatorname{tr}x)^2>c+2\), no such transverse real departure accumulates at **any** finite positive bend parameter in this model. At equality only a diagonal \(x\) can pass the test; the diagonal case is not decided here. Under strict inequality \(<c+2\), there is only one possible parameter, \(\beta^2=-B/C\). There \(|\operatorname{tr}\lambda|=2\sqrt{-BC}<2\) if \(\operatorname{tr}x\ne0\), so the limiting boundary meridian is elliptic. If \(\operatorname{tr}x=0\), then \(A=D=0\) and at that parameter \(\lambda=\pm I\) instead. This test is a necessary condition on genuine nearby representations; it does not assert that a transverse branch exists or that it reaches the true \(\mu\) slope.

The bend itself kills even the lifted \(\ell\). Indeed \(E\) is an aspherical integral homology solid torus in this branch, so \(H^2(\pi_1E;\mathbb Z)=0\) and its projective representations lift to the universal covering group of \(\mathrm{PSL}_2(\mathbb R)\). The page commutator \(v\) in a lift of the bend has translation number zero: in the real fibre matrices above vary \(u_0\) continuously down to 1, so \(P\to1\), the first fibre generator tends to \(I\), and the commutator tends to \(I\). For \(u_0>1\) its commutator is hyperbolic with positive trace \(w^2+w-4>2\) throughout, hence the translation number of the lifted continuous commutator is an integer and is constant; at the endpoint it is zero. Changing the page generator lifts does not change their commutator, and changing the boundary basis up to based conjugacy or orientation preserves zero. In the genuine bend, conjugation by the lift of \(u\) therefore sends the lift of \(v\) to its inverse: both project to the same hyperbolic element and both have translation zero, characterizing a unique lift. It follows that \((v u^{-1})^2=u^{-2}\) also in the covering group. Hence the true \(\ell=u^2u_2^2\) is the identity there. No nonzero boundary translation in the longitude direction, orderability at \(1/k\), or original closed recognition is obtained by bending alone.
