# The actual opposite-direction mixed quotient has no projective two-dimensional representations

Use the actual selected-order-five four-cuff planar chart with a genuine infinite noncyclic opposite, the actual mixed \( (2,3) \) disk, and the opposite oriented meridian directions \(\epsilon\delta=-1\), as in the [true mixed sector theorem](poincare-r03-infinite-order-five-mixed-three-hit-ribbon-and-marked-sector-linking.md), §§2 and 4. Let
\[
 \Gamma=(C_5*\pi_1(N_B))/\langle\!\langle m\rangle\!\rangle
\]
be the formal quotient of these genuinely marked factors by the actual old meridian. If \(\gcd(p,15)=1\), every homomorphism \(\Gamma\to\mathrm{PGL}_2(k)\) is trivial, over **every** field \(k\), whether or not the actual regular fibre is killed at the outset. The already established divisor tests give \(\gcd(p,15)=1\) in the surviving mixed chart. This is a limitation on the representation method only. The argument does not use original simple connectivity to establish the claimed vanishing, does not assert that this formal group itself is trivial, and does not exclude cone nineteen.

## 1. When the regular fibre is killed

Extend the field to an algebraic closure, so projective matrices have determinant-one lifts. In the true marked base, use \(B=\gamma^\epsilon\) and \(R=A B A^{2\sigma}\) for the images of the old sector loops after the meridian relation. By the exact [opposite-direction presentation](poincare-r03-mixed-opposite-sector-directions-cone-four-seven-eleven-permutation-obstructions.md), §1, the relations are
\[
 A^5=R^3=B^p=1,\quad B=A^{-1}RA^{-2\sigma},\quad
 (R B^{-1})^2=1 .
\]
Set \(a=A^{-(1+2\sigma)}\). The cone element \(B\) is conjugate to \(Ra\). For \(\sigma=1\) the short relator is \(R a R^{-1}a^3\); for \(\sigma=-1\) it is \(R a^3R^{-1}a\). Simultaneously inverting \(R,a\) takes the first short relator to a cyclic conjugate of the inverse of the second, and takes \(Ra\) to a conjugate of its inverse. Thus it suffices to consider the first. If either \(a\) or \(R\) is projectively trivial, the relations and \(\gcd(p,15)=1\) force both trivial (if \(R=1\), the cone and short relator are powers of \(a\), with the short relator equal to \(a^4\)). If the short relator itself is trivial, use \(R B^{-1}=1\) in the pre-change marking: it forces \(R=B=1\) by orders 3 and \(p\), and then \(A=1\). This case is unchanged by the symmetry.

Otherwise take determinant-one lifts with \(v=\operatorname{tr}a\), \(v^2+v=1\) and \(\operatorname{tr}R=1\). These choices follow from the primitive projective orders five and three, by choosing signs of the lifts. In characteristics five and three a nontrivial projective element of the respective defining order is unipotent up to sign, giving \(v=2\) and \(\operatorname{tr}R=-2=1\), respectively, which obey the same identities. The trace of a determinant-one lift of a nontrivial projective involution is zero, also in characteristic two. Cayley–Hamilton gives \(a^3=-v(a+I)\). If \(b=\operatorname{tr}(Ra)\) and \(z=\operatorname{tr}[R,a]\), the trace of the true short relator is therefore
\[
 -v\big(v^2-z+v\big)=v(z-1).
\]
Expanding \(R^{-1}=I-R\), \(a^{-1}=vI-a\), and using the trace identities for \(a^2,R^2,(Ra)^2\), gives \(z=b^2-vb-v\). Hence \(z=1\) forces
\[
                  (b+1)(b-v-1)=0 .
\]
At \(b=-1\), Cayley–Hamilton gives \((Ra)^3=I\). At \(b=v+1=t\), \(t^2=t+1\); for \(X=Ra\), one gets \(X^2=tX-I,\ X^3=tX-tI,\ X^4=X-tI,\ X^5=-I\). Thus the projective cone element has order dividing three or five in every characteristic. Its additional \(p\)-th power relation and \(\gcd(p,15)=1\) make it trivial, as then are both generators.

## 2. When the regular fibre survives

Let \(f\) be the genuine regular fibre and \(\gamma,\eta\) the actual simultaneous two-sector generators. The real \(E\)-disk relation and real final sector attachment give
\[
                 (\eta\gamma^{-1})^2=\eta^3,\qquad
                 \eta^3=f^{\pm1}.
\]
Thus their image lies in the centralizer of the nontrivial projective image of \(f\). Over the algebraic closure a nontrivial semisimple projective element has distinct eigendirections. Its centralizer is the diagonal torus except when the eigendirections can be interchanged while commuting, which is exactly the projective involution case; there the centralizer is the torus normalizer. The centralizer of a nontrivial projective unipotent is the additive unipotent group, by direct upper-triangular matrix comparison. In the torus-normalizer case, if the image of \(\pi_1(N_B)\) maps nontrivially to the order-two group interchanging the eigendirections, the displayed relation forces \(\eta\) to be in the diagonal subgroup and \(\gamma\) outside it. Then \(\eta\gamma^{-1}\) interchanges the eigendirections and its square is projectively trivial. This makes \(f\) trivial by the two displayed genuine relations, a contradiction. Therefore the actual opposite image is abelian in all cases.

In that abelian image \(\eta=\gamma^{-2}\). Replacing the image of \(\gamma\) by \(G=\gamma^\epsilon\), the old meridian becomes
\[
                  A G A^{2\sigma}=G^{-2}.
\]
The formal abelianized-factor quotient \(C_5*C_s\) with this single relator is perfect: in its abelianization the row has coefficients \(1+2\sigma\) and \(3\) on the two cyclic factors, and each is a unit in its factor. For the latter, the actual \([m]_B=\pm3[\gamma]\) generates \(C_s\), since the genuine integral \(5s\) surgery group in degree one is cyclic with generator the old meridian and the cap sum is actual. This also ensures that \([\gamma]\) generates \(C_s\), and \(\gcd(5,s)=1\) makes the relator row a generator of the full abelianization of the free product.

If \(A\) or \(G\) is projectively trivial the image is abelian and hence trivial by this perfectness. Otherwise use determinant-one lifts, choose \(A\) with \(v=\operatorname{tr}A\), \(v^2+v=1\) as above, and write \(A^{-2\sigma}=c A+d I\) by Cayley–Hamilton, where \(c=\pm v\). The marked equation becomes \(AG=\pm G^{-2}(cA+dI)\). If the nontrivial projective \(G\) is semisimple put \(G=\operatorname{diag}(u,u^{-1})\), with \(u\ne u^{-1}\). Comparing the two off-diagonal entries forces \(u=\pm c\) from a nonzero upper entry and \(u^{-1}=\pm c\) from a nonzero lower entry, with the very same sign. Thus at least one off-diagonal entry vanishes; both generators preserve a common line. If \(G\) is unipotent, put its lift in upper triangular form with diagonal \(1,1\). A nonzero lower-left entry of \(A\) would force \(\pm c=1\), impossible since \(v=\pm1\) is incompatible with \(v^2+v=1\) over every field. Again both generators preserve a common line. The resulting image is solvable. A solvable image of the perfect marked abelianized-factor quotient is trivial, proving the assertion.
