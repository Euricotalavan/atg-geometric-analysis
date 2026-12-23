# The actual winding-seven twist grid has an exact Alexander polynomial difference

Use the supplied actual simply connected winding-seven chart, its [marked two-binding open book](poincare-r03-the-actual-winding-seven-original-has-a-marked-genus-one-two-binding-open-book.md), [link exterior](poincare-r03-the-actual-winding-seven-pure-rims-give-a-marked-hyperbolic-two-cusp-link-parent.md), and [signed hyperelliptic exchange](poincare-r03-the-actual-winding-seven-open-book-has-a-signed-hyperelliptic-framing-gate.md). Orient the original so that both actual page-slope surgeries have coefficient \(+2\), and use its corresponding defect \(k\). Write \(\Delta_A,\Delta_B\) for the original binding polynomials, symmetric and normalized at one. For \(m\in\mathbb Z\), take the actual partial fill \(N_m=W(\mu_A+m\alpha_A,-)\), and let \(\Delta_m\) be the normalized polynomial of its genuine filling core in either of the two integral-homology-sphere completions of the [actual twist grid](poincare-r03-the-actual-winding-seven-two-binding-twist-grid-has-two-exact-casson-quadratics.md). The two completions give the same polynomial; in particular \(\Delta_0=\Delta_B\). Then
\[
 \boxed{\begin{aligned}
   \Delta_A(x)-\Delta_B(x)
       &=-\frac{(x^k-x^{-k})(x-1)}{x+1},\\
   \Delta_m(x)-\Delta_B(x)
       &=\frac{x^{1+k+2m}+x^{-k-2m}-x^{1+k}-x^{-k}}{x+1}.
 \end{aligned}}
\]
These are Laurent polynomial identities. They detect the original exchange defect but do not force it to vanish.

## 1. Normalize the genuine two-variable chain by its old time meridian

Use \(U=\mu_A-\mu_B\) additively on \(H_1(W)\), and \(T=\mu_B\); the same capital letters denote the corresponding multiplicative deck variables. The genuine page-time character sends \(T\) to one and \(U\) to zero additively. Use the actual fixed point of the relative return on the \(B\)-binding boundary to base the page. Its time circle is the actual transverse \(\mu_B\), not a changed zero longitude. The image of \(\pi_1\) of the actual page on \(H_1(W)\) is precisely the kernel of this time character, by the mapping-torus semidirect product and its abelianization. Hence the page's character to \(\mathbb Z[U]\) is primitive. The page is a two-holed torus and its group is free of rank three; by Nielsen basis operations we may use an algebraic free basis with character values \(U,1,1\), without replacing the physical page or its marked boundaries.

Over \(R=\mathbb Z[U,U^{-1}]\) the cellular complex of the page in this character is homotopy equivalent to the three-edge based rose complex with boundary \((U-1,0,0)\). Thus \(H_1\) is exactly a free \(R\)-module of rank two, not a quotient with a discarded torsion summand, and \(H_0=R/(U-1)\). The true based return (or its inverse under the mapping-torus chain convention) preserves this character, gives an \(R\)-linear automorphism \(G\) on that free module, and on specialization \(U=1\) its restriction is the ordinary action on the kernel of the primitive integral character in \(H_1\) of the page. Indeed in the chosen rose both kernel generators are the last two edges before and after specialization, and based chain maps commute with specialization. The ordinary action has the fixed boundary class and the actual quarter-turn on capped homology; its quotient by the primitive character kernel is the identity. Thus \(\det(I-TG(1))=1+T^2\).

Over the fraction field of \(R\), \(H_0\) is zero. The actual mapping-torus cellular chains are the mapping cone of the based return times the old \(T\) minus the identity. Cancelling its fibre boundary/lift pairs gives the torsion representative
\[
       P(T,U)=\det(I-TG(U))=1+a(U)T+b(U)T^2
\]
with \(a(1)=0\), \(b(1)=1\), and \(b(U)\) a unit because \(G\) is an \(R\)-automorphism. This is in the same torsion convention as the [actual grid chain calculation, §2](poincare-r03-the-actual-winding-seven-two-binding-twist-grid-has-two-exact-casson-quadratics.md). The mapping-cone formula also computes each specialization used below directly, since \(U=x\) or \(x^{-1}\) remains nontrivial in the rational function field, and the resulting determinant is nonzero by its value two at \(x=1\).

In the \(+2\) orientation the actual framing matrix gives \(\alpha_A=2U,\ \alpha_B=-2U\). Therefore the genuine cusp exchange sends \(U\mapsto U^{-1}\) and \(T\mapsto TU^s\), where \(s=1-2k\). Torsion invariance under the actual homeomorphism equates \(P(T,U)\) and \(P(TU^s,U^{-1})\) up to a Laurent unit. Both polynomials have lowest \(T\)-exponent zero, highest two, and constant \(T\)-coefficient exactly one, so this unit is exactly one. The units of \(R\) are \(\pm U^v\); comparison of the top powers and \(b(1)=1\) now gives
\[
               b(U)=U^s,\qquad a(U)=U^s a(U^{-1}).
\]
This is an exact marked normalization, not a choice of a formal symmetric Laurent unit after specialization.

## 2. Fill the actual meridians and specialize the full grid

The genuine single-binding exterior \(E_A=W(-,\mu_B)\) uses character \(\mu_A\mapsto x,\ \mu_B\mapsto1\) multiplicatively, so its initial torsion polynomial factor is \(P(1,x)\). The true restored solid torus at \(B\) has core value \(x^{-2}\) since the original linking is \(-2\). Its boundary is acyclic over \(\mathbb Q(x)\) with torsion one up to units; the true solid torus has torsion \(1/(x^{-2}-1)\). Multiplicativity of this actual gluing and the one-knot torsion formula \(\Delta_A(x)/(x-1)\) therefore show
\[
                  P(1,x)\doteq(x+1)\Delta_A(x).
\]
The same argument for \(E_B=W(\mu_A,-)\) gives \(P(x,x^{-1})\doteq(x+1)\Delta_B(x)\). The two signs of unit factors are plus from the value two at \(x=1\). The first Laurent polynomial has reciprocal center \(s/2\) and the second has center \(1-s/2\), by the exact \(a,b\) just found. A nonzero Laurent polynomial has at most one reciprocal center (fixed by its smallest and largest exponents). Hence symmetry of the actual \(\Delta\)'s fixes the factors exactly:
\[
 P(1,x)=x^{-k}(x+1)\Delta_A(x),\qquad
 P(x,x^{-1})=x^{k}(x+1)\Delta_B(x).
\]
Subtract \(x^{-2k}P(x,x^{-1})\) from \(P(1,x)\). The two \(a\)-terms cancel and the result is \((1-x)(1-x^{-2k})\). This is the first identity in the lead.

For \(N_m\) the primitive character on the true old meridian basis is \((2m,1+2m)\) additively, as follows directly by killing \((1+2m,-2m)\), the actual \(A\)-filling slope in that basis. Thus \(T=x^{1+2m}\) while \(U=x^{-1}\), independent of \(m\). Its \(A\)-filling solid torus has the true complementary core represented by \(\alpha_A\), of character value \(x^{-2}\); it has exactly the same acyclic torsion factor as above, up to units. The genuine normalized \(\Delta_m\) is independent of the sign of the primitive character, so both actual homology-sphere completions give the same polynomial. Put \(d=1+2m\). The reciprocal center of \(P(x^d,x^{-1})\) is \(d-s/2\), and value two at one fixes the sign. Therefore
\[
 P(x^d,x^{-1})=x^{k+2m}(x+1)\Delta_m(x).
\]
Divide by \(x^{k+2m}\); the middle term \(x^{d-k-2m}a(x^{-1})=x^{1-k}a(x^{-1})\) does not depend on \(m\), while the other two terms are \(x^{-k-2m}\) and \(x^{1+k+2m}\). Subtraction of the \(m=0\) formula gives exactly the second asserted identity. Each numerator in the lead vanishes at \(x=-1\), so division by \(x+1\) is integral Laurent division. Taking the derivative of the numerator for its value at \(-1\), and expanding at \(x=1\), gives
\[
 \begin{aligned}
 \Delta_A(-1)-\Delta_B(-1)&=-4(-1)^k k,
 &\Delta_m(-1)-\Delta_B(-1)&=4(-1)^k m,\\
 \Delta_A''(1)/2-\Delta_B''(1)/2&=-k,
 &\Delta_m''(1)/2-\Delta_B''(1)/2&=2m(m+k)+m.
 \end{aligned}
\]
In particular these identify the whole polynomial difference, not only the previously computed Casson variation.

In the supplied residual \(k\ne0\), since \(k=0\) would extend the actual exchange, recognize the original \(S^3\), and contradict the true distance at least three. Combining the original difference with the [signed determinant relation](poincare-r03-the-actual-winding-seven-binding-determinants-measure-the-hyperelliptic-framing-defect.md) gives \(\epsilon=-(-1)^k\). The [oriented Casson/shear relation](poincare-r03-the-actual-winding-seven-binding-casson-coefficients-determine-the-signed-framing-defect.md) then gives \(\chi_4(\beta_4)=(-1)^k\). Thus the common order-four coefficient is \(1\) exactly for even actual defect, and \(3\) exactly for odd defect. These deductions are for the genuine fixed marked chart; they do not rule out the remaining nonzero defect.
