# The actual generic dicyclic opposite has one exact primitive projective trace test

Keep the supplied actual generic foot \(q\) of an opposite-lid comparison, so \(p\ge7\) is odd and \(q,q-1\) are units. Suppose its actual opposite group is the dicyclic group \(Q_{12}\), hence its actual opposite charge is \(4\). Use the two genuine marked normalized presentations of the [generic finite-opposite register, §2](poincare-r03-generic-actual-opposite-lid-residues-leave-only-a-cyclic-or-order-twelve-dicyclic-opposite-group-in-the-finite-original-branch.md), with
\[
 \Omega_\rho=(C_p*Q_{12})/\langle\!\langle a^q x^e a^{-1}y\rangle\!\rangle,
 \qquad e=1\text{ or }2 .
\]
Here and below rename the actual normalized lens exponent \(q'\) as \(q\); inversion preserves the signed linking congruence (multiply by \(q^{-2}\)). The actual signed charge gives
\[
 4(q-1)^2\equiv\delta q\bmod p,\qquad \delta=\pm1 .
\]
Set the fixed marked exponent \(h=(1+q)/(1-q)\bmod p\) using the unit \(1-q\) (no unit assumption on \(h\)), so \(h^2\equiv1+16\delta\bmod p\). Inverting the actual alternating mark \(q\) replaces \(h\) by \(-h\), leaving \(L_h\) unchanged on primitive roots. Define \(L_j(T)=T^j+T^{-j}\) and take the representative \(0\le h<p\). Then set
\[
 f_h(T)=(L_1(T)^2-3)L_h(T)-L_1(T),\qquad
 D_{p,h}=\operatorname{Res}\bigl(\Phi_p(T),\,T^{h+2}f_h(T)\bigr)\in\mathbb Z .
\]
There is a genuine projective two-by-two representation of the actual quotient over some field, retaining order exactly \(p\) for \(a\) and a nonabelian opposite image, if and only if \(D_{p,h}=0\) or some prime not dividing \(p\) divides \(D_{p,h}\). Such a representation forces the actual original group infinite. The two genuine dicyclic marked types have the same test. For actual prime-power \(p=\ell^v\) in this generic branch, necessarily \(\ell\ge7\), \(D_{p,h}\ne0\), and the test simplifies exactly to \(|D_{p,h}|>\ell^2\). This is an effective algebraic criterion for the specified primitive sector, not an assertion of an outside representation at every \(p\), a census, or a claim about other projective or higher-degree witnesses.

## 1. The actual nonabelian opposite image must be \(D_3\)

Pass to the algebraic closure of any given field; projective conjugacy and element orders are preserved, and in two dimensions determinants can be normalized to one after scalar rescaling. In the actual \(Q_{12}\) write \(z=x^3=y^2\), its central involution. If its image were a nonidentity involution in characteristic two, its centralizer in \(\mathrm{PGL}_2\) is the abelian unipotent translation group. Indeed it has a unique fixed projective point, so all centralizer elements are affine maps of the line with that fixed point at infinity, and commuting with a nonzero translation forces affine multiplier one. Thus an image centralizing it would be abelian.

In odd characteristic the centralizer of a nonidentity projective involution is the normalizer of its diagonal torus: a commuting projective element must preserve or exchange its two eigenlines, because it preserves the two fixed projective points. All elements of the exchange coset are projective involutions. If the image of \(z\) is nontrivial and the image of \(x\) has order two, the latter is itself the central image of \(z\), so the opposite image is abelian. Otherwise the relation \(x^3=z\) makes the image of \(x\) of order six. It then lies in the diagonal torus. Its conjugation to its inverse by the image of \(y\) requires the latter to exchange these lines and therefore have square one projectively, contradicting \(y^2=z\). This proves that every nonabelian projective image of the actual opposite kills the center, in every characteristic.

The quotient by this center is the actual abstract dihedral group \(D_3=\langle \bar x,\bar y\mid \bar x^3=\bar y^2=(\bar x\bar y)^2=1\rangle\) of order six. All its proper quotients are cyclic, so its nonabelian image must be faithful. In particular both actual normalized types have projective generators \(B=\bar x^e\) of exact order three and \(D=\bar y\) of exact order two, whose product has exact order two.

Choose determinant-one lifts, denoted by the same letters. A lift of a projective order-three element has trace \(X=\pm1\), including characteristic three when its representative is a noncentral unipotent times a sign. A lift of a projective involution has trace zero, including characteristic two. Thus the two necessary traces of \(D,BD\) are \(Y=Z=0\). In odd characteristic the sign of \(D\) can be chosen so the actual normalized relator is honest equality \(A^q B A^{-1}D=I\); this does not change its projective image or either zero trace. Conversely given \(B,D\) of those exact respective projective orders with \(BD\) of order two, their images satisfy precisely the required \(D_3\) relations; set the actual original opposite generator \(x\) to \(B\) for \(e=1\), or \(B^2\) for \(e=2\), and \(y\) to \(D\), which gives a true factor homomorphism. This converse is important in characteristic three: it does not infer simultaneous conjugacy of arbitrary reducible trace triples.

## 2. The semisimple and unipotent actual marked tests

If the desired \(A\) has exact projective order \(p\) and is semisimple, the characteristic does not divide \(p\). Choose its unique sign lift of order \(p\), diagonalize it with entries \(\xi,\xi^{-1}\) where \(\xi\) has exact order \(p\), and put \(P=L_{1-q}(\xi)\), \(Q=L_{1+q}(\xi)\). With \(B=\left(\begin{smallmatrix}u&r\\s&v\end{smallmatrix}\right)\) and \(uv-rs=1\), the actual relator gives exactly
\[
 D=A B^{-1}A^{-q},\quad
 X=u+v,\quad Y=\xi^{q-1}u+\xi^{1-q}v,\quad
 Z=uv(P-Q)+Q .
\]
Here \(P^2-4\ne0\), since \(q-1\) is a unit modulo \(p\) and \(\xi\) has odd order \(p>1\). These formulas hold unchanged also in characteristic two. From \(Y=0\), \(X^2=1\) the first two scalar equations give \(uv=-1/(P^2-4)\). Consequently the necessary \(Z=0\) is precisely
\[
                        (P^2-3)Q=P.
\]
Conversely choose \(X=1,Y=0\) and solve the two displayed linear equations for \(u,v\). Take \(r=1,s=uv-1\), and define \(D\) by the actual relation. This has trace \(Y=0\) and \(\operatorname{tr}(BD)=0\). Both \(B,D\) are nonscalar because \(B\) has upper off-diagonal entry one and \(D\) has upper off-diagonal entry \(-\xi^{1+q}\ne0\). Their traces therefore give the exact projective orders three and two even in characteristics two and three, by their degree-two characteristic equations. The scalar possibility for \(BD\) is impossible because the two projective orders differ. Hence \(BD\) has exact order two. The converse factor construction in §1 produces a genuine representation of the actual quotient with the exact primitive \(A\) order.

Since \(\eta=\xi^{1-q}\) is itself primitive of order \(p\), setting \(h=(1+q)/(1-q)\) makes \(P=L_1(\eta)\), \(Q=L_h(\eta)\). Conversely each such \(\eta\) determines the actual \(\xi\) using the inverse unit \(1-q\) modulo \(p\). The semisimple test is therefore exactly \(f_h(\eta)=0\).

If the characteristic divides \(p\), an exact projective element of order \(p\) must be nontrivial unipotent and \(p\) itself must be prime equal to the characteristic. This follows from the two-by-two Jordan form: the nontrivial projective semisimple finite orders are prime to the characteristic and a nontrivial projective unipotent has order exactly that characteristic. Here \(p\ge7\), so one may conjugate and choose a sign with \(A=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\), while \(B\) has trace \(X=\pm1\). Directly using the same actual \(D=A B^{-1}A^{-q}\) gives
\[
             Y=X+(q-1)s,\qquad Z=2+q s^2 .
\]
In fact \(D=\left(\begin{smallmatrix}v-s&u-r-q(v-s)\\-s&u+qs\end{smallmatrix}\right)\); the determinant-one relation on \(B\) gives the displayed product trace. Hence the necessary two zero traces give \(s=-X/(q-1)\) and \(2(q-1)^2+q=0\bmod p\). Together with the actual signed charge this would give \(4(q-1)^2=-2q=\delta q\bmod p\), i.e. \(\delta=-2\bmod p\), impossible for \(p\ge7\) and \(\delta=\pm1\). Thus this marked primitive unipotent sector is empty. No arbitrary image with a smaller order for \(a\) has been excluded.

## 3. The exact integer criterion and the prime-power simplification

The Laurent expression \(T^{h+2}f_h(T)\) is an ordinary integral polynomial. In characteristic zero the vanishing of the resultant \(D_{p,h}\) is exactly the existence of a common root of that polynomial and the monic cyclotomic polynomial \(\Phi_p\), hence precisely the primitive semisimple witness of §2. In a prime characteristic \(\ell\nmid p\), reduction of the same integer resultant vanishes exactly when the reduced two polynomials have a common root over the algebraic closure. The roots of \(\Phi_p\) in that closure are exactly the primitive \(p\)-th roots: the factorization \(T^p-1=\prod_{d\mid p}\Phi_d(T)\) has no repeats in characteristic prime to \(p\). Thus this characteristic supplies the desired actual representation if and only if \(\ell\mid D_{p,h}\). Its matrices can be taken over a finite extension of the prime field. For arbitrary larger characteristic-zero fields the same polynomial criterion is unchanged after algebraic closure. Section 2 handled all remaining characteristics, proving the claimed exact criterion for some field.

The prime-power simplification follows from the actual signed condition itself. The marked normalization gives
\[
 h^2-1=\frac{4q}{(q-1)^2}\equiv16\delta\bmod p.
\]
If \(p=\ell^v\ge7\) with \(\ell=3\) or \(5\), then \(v\ge2\). The positive sign requires \(h^2=17\bmod\ell\), a nonresidue for both primes; the negative sign requires \(h^2=-15\bmod\ell^2\), which has valuation one and is not a square. Hence every actual prime-power row has \(\ell\ge7\). In the number field \(\mathbb Q(\eta)\) of a primitive \(p=\ell^v\)-th root, \(\eta-1\) is a uniformizer at the unique prime above \(\ell\), of norm \(\ell\). For completeness, the monic polynomial \(\Phi_{\ell^v}(1+Z)\) is Eisenstein at \(\ell\): its constant is \(\ell\) and, using the binomial Frobenius reduction of the prime-power cyclotomic quotient, its reduction is \(Z^{\varphi(\ell^v)}\). This gives total ramification and the stated uniformizer. The expansion of \(L_j(1+Z)\) begins \(2+j^2 Z^2\); the linear coefficient vanishes. Therefore
\[
 f_h(1+Z)=(h^2+7)Z^2+O(Z^3).
\]
The exact quadratic coefficient is nonzero modulo \(\ell\), since \(h^2+7\equiv24\) or \(-8\bmod\ell\) by the actual signed charge. Hence \(f_h(\eta)\ne0\) and has valuation precisely two at that unique prime. Multiplying by the unit \(\eta^{h+2}\) does not change the valuation. The integer resultant is its field norm, so \(D_{p,h}\ne0\) and its \(\ell\)-adic valuation is exactly two. It has a prime factor other than \(\ell\) precisely when \(|D_{p,h}|>\ell^2\), giving the advertised prime-power simplification.

Finally, every witness retains a projective element of exact odd order \(p\ge7\) in the genuine quotient of the actual original group. By the [group-only finite IHS theorem](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md), any finite actual original is abstractly \(1\) or \(2I\), and its quotients have nontrivial odd element orders only three and five. This contradicts the witness. The criterion does not exclude a smaller-order or cyclic opposite action, an unrelated higher-degree quotient, or any residual where its exact test fails.