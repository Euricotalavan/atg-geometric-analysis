# The actual generic dicyclic opposite has no nontrivial characteristic-zero projective representation

Keep the genuine generic opposite-lid chart with actual opposite group \(Q_{12}\), as in the [two genuine normalized dicyclic words](poincare-r03-generic-actual-opposite-lid-residues-leave-only-a-cyclic-or-order-twelve-dicyclic-opposite-group-in-the-finite-original-branch.md#2-the-true-dicyclic-residual-has-only-two-abstract-marked-words). Thus \(p\ge7\) odd, \(q,q-1\) are units modulo \(p\), the actual opposite charge is \(4\), and
\[
 4(q-1)^2=\delta q\bmod p,\qquad \delta\in\{1,-1\}.
\]
The genuine common two-slope quotient is
\[
 \Omega_\rho=(C_p*Q_{12})/\langle\!\langle a^q x^e a^{-1}y\rangle\!\rangle,
 \qquad e=1\text{ or }2 ,
\]
in the actual normalized alternating order, possibly obtained from the original by exchanging the two marked entries and replacing \(q\) by \(q^{-1}\). This preserves the signed congruence. Every homomorphism from this actual quotient to \(\mathrm{PGL}_2(K)\) over **any characteristic-zero field** \(K\) is trivial. In particular if the original group is finite, the true restoring core normally generates that original group. Moreover the integer resultant of the [primitive-sector trace theorem](poincare-r03-the-actual-generic-dicyclic-opposite-has-one-exact-primitive-projective-trace-test.md) is always nonzero: any primitive witness in the field criterion there must use a positive characteristic. No assertion of abstract triviality of this quotient without the finite-original condition, or of exclusion of all positive-characteristic representations, is made.

## 1. All projective opposite types and all lower orders of the actual first generator

Pass to the algebraic closure of \(K\), which preserves projective orders. The opposite \(Q_{12}\) has its genuine abelianization \(C_4\), with the sum of its two actual marked entries a generator. If the projective image of this opposite is abelian, the representation factors through the genuine further quotient obtained by replacing \(Q_{12}\) by this cyclic \(C_4\), with the actual two marked entries in it. The [actual cyclic universal projective triangle theorem, §§1–2](poincare-r03-the-actual-cyclic-opposite-two-slope-quotient-has-an-exact-universal-projective-triangle-quotient.md) applies to precisely this algebraic presentation: the relevant second triangle modulus is \(\gcd(4,2s-1)=1\) for every marked residue \(s\). Thus the resulting projective representation is trivial. This argument includes trivial and scalar opposite images.

Otherwise the [actual dicyclic projective image calculation, §1](poincare-r03-the-actual-generic-dicyclic-opposite-has-one-exact-primitive-projective-trace-test.md#1-the-actual-nonabelian-opposite-image-must-be-d_3) gives the faithful \(D_3\) image of the quotient by its central involution. Indeed that calculation works in all characteristics, and in characteristic zero a nonidentity projective central involution would force the opposite into a torus normalizer, incompatible with its actual dicyclic square relation in a nonabelian image. Its actual entries \(B=x^e,D=y\) then have projective orders respectively three and two, and \(BD\) order two.

The actual \(A=a\) cannot be projectively identity, since the relator would give \(BD=1\) with two different generator orders. Let \(d>1\) be its actual projective order, which here need only divide \(p\). It is odd. In characteristic zero \(A\) is semisimple of finite order; choose its odd-order determinant-one lift of order exactly \(d\) and eigenvalues \(\xi,\xi^{-1}\) with \(\xi\) a primitive \(d\)-th root. In the genuine dicyclic trace calculation choose the sign lift of \(D\) so the same actual relator is honest and hence \(D=A B^{-1}A^{-q}\). The traces of \(B,D,BD\) are \(X=\pm1,0,0\). Writing \(B=\left(\begin{smallmatrix}u&r\\s&v\end{smallmatrix}\right)\), put \(P=\xi^{1-q}+\xi^{q-1}\), \(Q=\xi^{1+q}+\xi^{-1-q}\); the three actual trace equations are
\[
 u+v=X,\qquad \xi^{q-1}u+\xi^{1-q}v=0,\qquad
 uv(P-Q)+Q=0 .
\]
Since \(d\mid p\) and \(1-q\) is a unit modulo \(p\), \(P^2-4\ne0\). As in that exact calculation the first two equations give \(uv=-1/(P^2-4)\), and the third is \((P^2-3)Q=P\). Thus this calculation has no need of the primitive-\(p\) assumption: set \(\eta=\xi^{1-q}\), a primitive \(d\)-th root, and the actual marked exponent \(h=(1+q)/(1-q)\bmod p\) reduced modulo \(d\). Then \(P=\eta+\eta^{-1},Q=\eta^h+\eta^{-h}\). The necessary equation is
\[
  \underbrace{\eta^{h+2}+\eta^{h-2}+\eta^{-h+2}+\eta^{-h-2}
              -\eta^h-\eta^{-h}-\eta-\eta^{-1}}_{f_h(\eta)}=0.
\]
These are precisely the eight signed Laurent terms for the same genuine relative mark. All of this equation is in the number field of \(\eta\), even if the ambient characteristic-zero field is larger. The actual signed charge gives \(h^2\equiv1+16\delta\) modulo \(p\), and hence modulo \(d\).

## 2. A sparse cyclotomic argument excludes every possible \(d>1\)

Suppose a prime \(\ell\ge11\) divides \(d\). Among the eight exponents
\[
               h+2,\ h-2,\ -h+2,\ -h-2,\ h,\ -h,\ 1,\ -1
\]
the exponent \(1\) is in a singleton residue class modulo \(\ell\). In fact an equality of \(1\) with any of the first six would require \(h\equiv\pm1\) or \(\pm3\) modulo \(\ell\). But \(h^2=17\) or \(-15\bmod\ell\); comparison with \(1\) or \(9\) would force \(\ell\) to divide one of \(16,-16,8,-24\), impossible. Nor are \(1,-1\) equal modulo an odd such prime.

Write \(d=\ell^v m\) with \(v\ge1\) and \(\gcd(\ell,m)=1\). In the number field of the primitive \(d\)-th root choose \(\alpha=\eta^m,\ \beta=\eta^{\ell^v}\), the primitive roots of orders \(\ell^v,m\). Choose integers \(u_0,v_0\) with \(u_0m+v_0\ell^v=1\), so \(\eta=\alpha^{u_0}\beta^{v_0}\), with \(u_0\) a unit modulo \(\ell^v\). Group the eight signed terms of \(f_h(\eta)\) into a polynomial \(C(X)\) in \(X=\alpha\), whose coefficients lie in \(\mathbb Q(\beta)\), reducing exponents modulo \(\ell^v\) to the integers \(0,\ldots,\ell^v-1\). It has at most eight nonzero coefficients. The coefficient at \(u_0\bmod \ell^v\) is exactly the nonzero \(-\beta^{v_0}\), since no other exponent shares residue \(1\bmod\ell\). Thus \(C\) is not the zero polynomial.

But the minimal polynomial of \(\alpha\) over \(\mathbb Q(\beta)\) is precisely
\[
             \Phi_{\ell^v}(X)=1+X^{\ell^{v-1}}+\cdots+X^{(\ell-1)\ell^{v-1}} .
\]
Indeed the compositum is \(\mathbb Q(\eta)\) by the same Bézout equality, of degree \(\varphi(d)=\varphi(\ell^v)\varphi(m)\); taking the relative degree over \(\mathbb Q(\beta)\) proves this minimal polynomial claim. If \(C(\alpha)=0\), then \(C=\Phi_{\ell^v} B_0\) over this coefficient field and \(\deg B_0<\ell^{v-1}\), by the degree bound on \(C\). Every nonzero coefficient of \(B_0\) is repeated at the corresponding position in each of the \(\ell\) disjoint exponent blocks of length \(\ell^{v-1}\) of the product. There can be no cancellation between these blocks. A nonzero such \(C\) therefore has at least \(\ell\) nonzero coefficients, contrary to the eight-term bound. This excludes every prime at least eleven dividing \(d\), regardless of its power or of any other factors of \(p\). No numerical cyclotomic search is used.

All prime divisors of the odd \(d\) must consequently be among \(3,5,7\). For \(\delta=1\) the number \(17\) is a quadratic nonresidue modulo each of \(3,5,7\) (residues \(2,2,3\), respectively), so \(d>1\) is impossible. For \(\delta=-1\), \(-15\) is a quadratic nonresidue modulo \(7\) (residue \(6\)), and it has valuation one at each of \(3\) and \(5\). Thus a square cannot be congruent to \(-15\) modulo \(9\) or \(25\). Hence \(d\) divides \(15\), and the congruence \(h^2\equiv-15\bmod d\) gives \(h\equiv0\bmod d\), since each possible prime divides \(h\) and the modulus is square-free. In this case \(Q=\eta^h+\eta^{-h}=2\); the necessary trace equation reduces to
\[
                          (P-2)(2P+3)=0.
\]
The number \(P=\eta+\eta^{-1}\) is an algebraic integer as a sum of roots of unity, so it cannot equal \(-3/2\). If \(P=2\), then \((\eta-1)^2=0\) in characteristic zero, forcing \(\eta=1\) contrary to \(d>1\). This finishes the nonabelian-opposite case, and with §1 proves the characteristic-zero veto.

By the actual two-slope presentation, \(\Omega_\rho=\pi_1(Y)/\langle\!\langle[\rho]\rangle\!\rangle\), since its true original and alternate slopes have distance one and the normal closure of the actual core is precisely the second slope relation. Under the finite-original hypothesis the [group-only finite IHS list](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md) makes this quotient abstractly one of \(1,A_5,2I\). The two nontrivial alternatives have nontrivial characteristic-zero projective representations (the icosahedral action or its pullback). Thus \(\Omega_\rho=1\) in this conditional branch, exactly the indicated normal-generation statement. Finally taking \(d=p\) above excludes every complex common root of the two polynomials in the exact primitive resultant, so that integer resultant is nonzero. The earlier criterion for suitable positive characteristics, including its prime-power valuation simplification, is not altered.