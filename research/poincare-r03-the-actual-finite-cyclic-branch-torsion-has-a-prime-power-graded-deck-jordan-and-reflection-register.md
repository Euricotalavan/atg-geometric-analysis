# The actual finite cyclic branch torsion has a prime-power graded deck Jordan and reflection register

**R571 — genuine finite torsion with its two actions, including resonance.** Supply an actual knot with the strong-positive involution of the [all-genus ordinary linking theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-hyperbolic-ordinary-torsion-linking.md). In every genuine full cyclic degree \(m\), write \(T=\operatorname{Tor}H_1(W_m;\mathbb Z)\), \(b\) for its actual symmetric linking form, \(t\) for the true deck generator, and \(V=t^jU\) for any of the actual lifted negative involutions. For each prime \(\ell\) and each \(k\ge1\), the canonical actual elementary-exponent grade is
\[
 M_k=T_\ell[\ell^k]\big/(T_\ell[\ell^{k-1}]+\ell T_\ell[\ell^{k+1}]),
 \qquad T_\ell=\text{the }\ell\text{-primary part of }T .
\]
It is a vector space over \(\mathbb F_\ell\), with the actual induced \(t,V\); its dimension counts the cyclic torsion factors of order **exactly** \(\ell^k\). The \(t-1\) operator is invertible on it.

Put \(w=t-t^{-1}\) and \(s=t+t^{-1}\), and decompose the actual \(M_k\) into its \(t+1\)-primary part \(M_{k,-}\) and the complementary primary part \(M_{k,0}\). When \(\ell=2\) the first part is zero, since \(t+1=t-1\); at an odd prime it is also zero when \(\ell\nmid\Delta(-1)\) or \(m\) is odd. On the good part \(M_{k,0}\), each actual elementary divisor over \(\mathbb F_\ell[s]\) occurs with multiplicity divisible by **four**. This records the real deck variable inside each precise integral torsion exponent, not only the total prime rank.

On the remaining part (necessarily \(\ell\) odd), define
\[
 J_{k,n}=\ker(w^n)\big/(\ker(w^{n-1})+w\ker(w^{n+1})),
 \qquad j_{k,n}^{\pm}=\dim_{\mathbb F_\ell}J_{k,n}^{\,V=\pm1}.
\]
These are kernels in the actual \(M_{k,-}\). Then
\[
 \begin{array}{ll}
 n\ \text{odd}: & j_{k,n}^+=j_{k,n}^-,\\
 n\ \text{even}:& j_{k,n}^+,j_{k,n}^-\text{ are each even}.
 \end{array}
 \qquad
 J_{k,n}=0 \ \text{ if } n>\ell^{v_\ell(m)}.
\]
Thus the finite ramified grade has the opposite sign-parity rule to the Laurent-pole coefficient register of the [actual infinite-cover minus-one theorem](poincare-r03-the-actual-minus-one-alexander-primary-has-a-canonical-graded-jordan-sign-pairing-register.md): the present pairing is scalar-valued on a finite ordinary linking grade, not the leading residue of a local Blanchfield pole. A length-\(n\) Jordan generator of sign \(\epsilon\) contributes actual \(s+2\)-chain lengths \(\lceil n/2\rceil,\lfloor n/2\rfloor\) to the signs \(\epsilon,-\epsilon\), respectively (omit zero). No arbitrary realization of the grade data is claimed; the actual free part of \(H_1(W_m)\), possibly positive at resonance, is not included in these torsion grades.

## 1. Genuine weighted alternating finite linking and the canonical exponent grades

For every actual \(x\in T\) and integer \(j\) there is the stronger diagonal identity
\[
                        b(x,t^jUx)=0 .
\]
Here is the exact extension of the [resonant torsion chain transfer](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). Its actual cycle lifts \(a,y\in A\), \(Na=(t^m-1)y\), actual compact chains \(L,D_a,D_y\), and integral Blanchfield orthogonality give \(B(a,Ua)=B(y,Ua)=0\) integrally. Multiplication of the comparison cycle by \(t^j\) preserves both vanishings by sesquilinearity. That comparison cycle \(t^jUa\) is also killed by the actual \(\Delta\). Thus the identical integral closed-chain cancellation, now intersecting the actual chain \(\Delta L-ND_a+(t^m-1)D_y\) with \(t^jUa\), gives \(I(L,t^jUa)=Nq-(t^m-1)q'\) for integral Laurent polynomials \(q,q'\). Actual projection to \(W_m\) and the zero residue coefficient divided by \(N\) prove the indicated weighted diagonal, with no root-regularity or prime-two division. This is ordinary linking. In particular for every true \(V=t^jU\), the form \(c(x,y)=b(x,Vy)\) is perfect alternating, and
\[
 c(tx,y)=c(x,ty),\qquad c(Vx,Vy)=-c(x,y),\qquad c(P(t)x,x)=0
\]
for every integral Laurent polynomial \(P\). The first identity uses the actual deck isometry and \(Vt=t^{-1}V\); the weighted diagonal gives the last identity by summing the individual powers. These properties require the supplied knot lift and the actual projected chain, not merely an abstract additive double.

The genuine pairing on \(M_k\) is obtained by taking \(\ell^{k-1}b\) on \(T_\ell[\ell^k]\) and identifying the order-\(\ell\) subgroup \(\frac1\ell\mathbb Z/\mathbb Z\) with \(\mathbb F_\ell\) via its numerator. Call it \(b_k\). The radical of this restriction is exactly
\[
       T_\ell[\ell^{k-1}]+\ell T_\ell[\ell^{k+1}].
\]
Indeed in the actual perfect primary linking pairing,
\((T_\ell[\ell^k])^\perp=\ell^k T_\ell\), by finite duality (the image-annihilator identity for multiplication by \(\ell^k\)). Vanishing of the restricted form against every \(\ell^k\)-torsion class is therefore equivalent to \(\ell^{k-1}x=\ell^k y\) for \(y\in T_\ell\). Then \(x-\ell y\in T_\ell[\ell^{k-1}]\) and \(\ell^{k+1}y=0\), proving the stated radical; the other inclusion follows directly from the same equation. Thus \(b_k\) is perfect symmetric. Its quotient is killed by \(\ell\); testing on one cyclic primary factor shows it contributes one dimension exactly when its order is \(\ell^k\). The deck and involution preserve this canonical subgroup filtration. They induce the same genuine isometry and anti-isometry identities on \(b_k\), and the induced
\[
 C_k(x,y)=b_k(x,Vy)
\]
is perfect alternating with \(t\) self-adjoint, \(V\) anti-isometric, and \(C_k(P(t)x,x)=0\) for all Laurent polynomials over \(\mathbb F_\ell\). The reduction of the actual \(t-1\) inverse remains an inverse on this grade.

The \(t\)-primary decomposition of \(M_k\) is orthogonal for \(C_k\) because \(t\) is self-adjoint: the relatively prime annihilating powers on two different primary parts and Bézout make their pairing zero. The indicated bad \(t+1\) primary and its good complement are each \(V\)-stable by inversion, so the same orthogonal decomposition holds for \(b_k(x,y)=C_k(x,Vy)\). Each restricted pairing is perfect.

## 2. Exact fourfold real primary divisors in the good exponent grade

On the actual \(M_{k,0}\), both \(t-1\) and \(t+1\) are invertible, so \(w\) is invertible. With \(E=\ker(V-1)\) in this part, the same two-coefficient calculation as in the actual all-genus ordinary theorem gives
\[
                         M_{k,0}=E\oplus tE .
\]
It is a direct sum over \(\mathbb F_\ell[s]\), since \(V\) commutes with \(s\). The actual \(b_k\) vanishes on \(E\times E\): at odd primes use the negative sign and division by two; at the prime two \(s=w\) is invertible and \(b_k(x,sy)=0\) for \(V\)-fixed \(x,y\), by the deck inversion relation. Also it vanishes on \(tE\) by the deck isometry. Define
\[
                     K(x,y)=b_k(x,ty),\qquad x,y\in E .
\]
The genuine complementary isotropic groups and perfectness of \(b_k\) imply that \(K\) is perfect on \(E\). Its skew symmetry follows from \(b_k(x,ty)=-b_k(x,t^{-1}y)\) on the fixed groups and deck isometry. Its diagonal, including at two, is zero because the actual weighted identity gives \(b_k(x,tx)=0\) for \(Vx=x\). More generally \(K(a(s)x,x)=b_k(t^{-1}a(s)x,x)=C_k(t^{-1}a(s)x,x)=0\) for every polynomial \(a\); and \(s\) is self-adjoint for \(K\) by the true \(t,t^{-1}\) deck identities.

For precision this balanced perfect form gives actual paired elementary divisors over \(\mathbb F_\ell[s]\) as follows. Split its orthogonal primary factors for \(s\) by Bézout. On one nonzero primary piece of exponent \(p(s)^h\), set \(R=\mathbb F_\ell[s]/(p^h)\), a finite local principal ideal ring. Multiplication paired with the functional \(\tau:R\to\mathbb F_\ell\) taking the coefficient of the highest possible degree \(\deg(p^h)-1\) is perfect: multiply a nonzero polynomial representative by the needed power of \(s\) to reach that degree without reduction. Thus there is a unique \(R\)-valued form \(K_R\) specified by
\[
             \tau(a K_R(x,y))=K(ax,y)\qquad(a\in R).
\]
Balance gives \(R\)-bilinearity; the weighted zero diagonal gives alternation. Perfectness follows from that of \(K\): the same functional identifies \(\operatorname{Hom}_R(E,R)\) with the ordinary vector-space dual on this piece, as can be verified by defining the \(R\)-linear functional \(h\) associated to a linear \(\psi\) through \(\tau(a h(x))=\psi(ax)\). One may therefore choose a maximal order \(p^h\) cyclic generator \(x\) and a partner \(y\) with \(K_R(x,y)\) a unit (otherwise \(p^{h-1}x\) annihilates the entire piece). They span two independent free cyclic \(R\)-summands, detected by pairing with each other; their perfect alternating block splits orthogonally by subtracting the actual pairing multiples. Repeat on its orthogonal complement, using its own maximal exponent if smaller. All elementary divisors of the real \(E\) occur twice. The direct sum \(E\oplus tE\) doubles them again, proving the claimed fourfold real elementary divisors at this precise finite exponent grade.

## 3. Canonical finite ramified Jordan signs

In \(M=M_{k,-}\), the prime is odd (otherwise \(t+1=t-1\) is invertible), and \(w=t^{-1}(t-1)(t+1)\) is a nilpotent operator of the same Jordan-block lengths as \(t+1\). It is self-adjoint for the actual alternating \(C_k\) and anti-commutes with \(V\). On the canonical quotient \(J_{k,n}\) define the scalar form
\[
                  C_{k,n}([x],[y])=C_k(w^{n-1}x,y),
                 \qquad x,y\in\ker w^n.
\]
It is well defined: terms in \(\ker w^{n-1}\) vanish immediately, and terms \(wz\) with \(z\in\ker w^{n+1}\) vanish against the other kernel by self-adjointness. The same applies in both variables. It is alternating by self-adjointness, skew symmetry and the odd characteristic. It is perfect: if \(C_k(w^{n-1}x,\ker w^n)=0\), then \(w^{n-1}x\in(\ker w^n)^\perp=\operatorname{im}w^n\). Write \(w^{n-1}x=w^n z\); then \(x-wz\in\ker w^{n-1}\) and \(w^{n+1}z=0\), which is precisely the denominator.

The actual involution sign on this scalar pairing is
\[
                 C_{k,n}(V[x],V[y])=(-1)^n C_{k,n}([x],[y]),
\]
by anti-commutation with \(w^{n-1}\) and the anti-isometry of \(C_k\). Consequently odd \(n\) gives perfectly cross-paired positive and negative sign subspaces and equal dimensions, whereas even \(n\) gives orthogonal sign subspaces each with a perfect alternating form and even dimension. This verifies the displayed finite-grade sign rule.

The ungraded Jordan normal form for \(w\) shows that \(J_{k,n}\) counts precisely the length-\(n\) generators. The \(V\)-signs can indeed be assigned to homogeneous actual generators: the images of \(\ker w^n\) in \(M/wM\) filter that latter space, with successive quotient precisely \(J_{k,n}\) since \(\ker w^n\cap wM=w\ker w^{n+1}\). Lift homogeneous sign bases of these quotients to \(\ker w^n\) using the actual idempotents \((1\pm V)/2\). The collected lifts form a basis modulo \(w\), hence generate \(M\) under \(w\) by nilpotence. Their chain lengths from the ungraded Jordan count sum to \(\dim M\), so the chains give an actual basis. Their signs alternate along \(w\)-powers. On this actual module \(s-2\) is a unit because its residue at \(t=-1\) is \(-4\). Thus \(s+2=w^2/(s-2)\) moves by two chain steps with invertible leading coefficient (the inverse is a polynomial in \(w\), by the local uniformizer expansion); the even and odd subsequences generate the two real chains of the asserted lengths and signs.

Finally \(t^m=1\) on \(M_k\) by the actual cyclic cover. If \(m\) is odd, \(t^m-1\) is nonzero at \(t=-1\), so this primary is absent. If \(m\) is even, write \(m=\ell^v m'\) with \(\ell\nmid m'\). Then \(t^m-1=(t^{m'}-1)^{\ell^v}\) in \(\mathbb F_\ell[t]\), and \(t^{m'}-1\) has a simple root at \(-1\). Thus \(w^{\ell^v}=0\) on this actual primary, proving the chain-length bound. The actual determinant also annihilates the grade and excludes the bad primary if \(\ell\nmid\Delta(-1)\). All the arguments concern the actual finite torsion filtration, valid at resonance and with genuine deck and negative lift actions. \(\square\)
