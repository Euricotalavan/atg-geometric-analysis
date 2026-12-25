# The actual general unit opposite-lid restoring Alexander polynomial has two disjoint reciprocal residue blocks

Keep a supplied actual opposite-lid parent \(P(p,q)=R\cup W\), \(R=F_{1,1}\times I\), with true coherent ordered feet \((1,0),(q,p)\), \(0<q<p\), an actual genus-two handlebody cap giving an integral homology sphere original, its genuine unit opposite charge, and injectivity of its true old four-holed interface \(S\) into the cap. Necessarily \(p\ge3\) is odd. Write \(K=R_\rho\) for the actual old restoring knot, \(t\) for its preferred meridional variable, \(w=t^p\), and \(m=(p-1)/2\).

There is an explicitly fixed symmetric integral Laurent polynomial \(Q_0(t)\) depending on the actual ordered feet and the chosen meridional direction, and two reciprocal integral Laurent polynomials \(F(w),J(w)\) obtained from the actual cap-side Fox derivatives by a common Laurent shift and the indicated division below, for which
\[
 \Delta_K(t)=Q_0(t)F(t^p)
       +(t^{m+1}-t^m-t^{-m}+t^{-m-1})J(t^p),\qquad
 Q_0(1)=F(1)=1 .
\]
Its two blocks have disjoint residue supports modulo \(p\). If \(d=\deg_{\max}Q_0\), then \(0\le d\le m-1\). Moreover **\(d>0\) in every such actual unit chart of order \(p\ge5\)**. Thus the actual symmetric Alexander degree is congruent to \(d\) or \(m+1\pmod p\); in particular it is not a multiple of \(p\) when \(p\ge5\). No geometric characterization of \(K\) or its cap is inferred from the polynomial.

## 1. The actual two cap columns occupy complementary residue blocks

Use the [real square triod, §1](poincare-r03-the-alexander-polynomial-of-a-general-actual-opposite-lid-cut-companion-gives-an-exact-roster-of-at-most-p-marked-simple-rims.md#1-the-actual-lower-access-supplies-a-one-residue-column). In its true physical four-holed sphere take the three based generators \(a,u=(a')^{-1},v=(b_*)^{-1}\), so all have meridional degree \(p\) after the common orientation choice. On the actual \(R\)-side their based words are \(x,\ y^{-1}xy,\ B\), where \(B\) is the coherently directed upper foot word from that same true square access. The original \(R\)-side character takes \(x\) and \(y\) to degrees \(p\) and \(1-q\), respectively, by the two true foot classes, as in the [physical directed cover marking, §1](poincare-r03-the-actual-general-unit-opposite-lid-has-a-directed-circulant-genus-bound-and-no-two-l-space-sides.md#1-the-true-meridional-cover-and-the-two-actual-directed-moves). Both \(q,q-1\) are units modulo \(p\), implying \(p\) is odd. On \(H\) the degree image is \(p\mathbb Z\), since its actual two old rim classes are an integral homology basis by the unit charge; the \(S\) image is the same.

With the compatible based lifted roses, the actual \(S\)-cycle basis has columns \(u-a,v-a\), meaning respectively \((-1,1,0),(-1,0,1)\) in the lifted one-chain coordinates. On \(R\) the true meridional boundary row is \((t^p-1,t^{1-q}-1)\). Its primitive kernel generator has entries \(((t^{1-q}-1)/(t-1),-(t^p-1)/(t-1))\): after cancelling \(t-1\), the two entries are relatively prime in the integral Laurent polynomial domain since \(\gcd(p,q-1)=1\). Put \(A_0(t)=(t^p-1)/(t-1)\). The actual \(R\)-coefficients of the two cycles in this basis are \(-t^{q-1}(t-1)\) and \(-(\partial_yB)/A_0\), using the evaluated \(y\)-Fox derivatives \(t^{q-1}(t^p-1)\) and \(\partial_yB\). On \(H\), choose the true cap free basis \((h_1,h_0)\) by an integral Nielsen change, with degrees \(p,0\); its lifted kernel is free on the \(h_0\)-edge. Let \(f_0(w)\) and \(-g_0(w)\) be the two actual cap coefficients (with one convenient sign convention for the second). The two right lips \(a,b_*\) are the same physical annular rim pair joined through \(H\), with opposite oriented boundary signs, so the actual \(a,v\) homology classes in \(H\) are equal. The true other lower lip \(u\) represents the other cap rim class. Since \(a,u\) form an integral basis of \(H_1(H)\) and have the same first, meridional coordinate one in units of \(p\), choose the sign of \(h_0\) so that \(f_0(1)=1\) and \(g_0(1)=0\).

The actual exterior is the union \(R\cup_S H\). In infinite cyclic Mayer–Vietoris, the \(H_0\) map from the full lifted \(S\) to the full lifted \(H\) is an isomorphism on their actual component labels, since both vertex and edge images equal \(p\mathbb Z\) and use the same based attaching map. Therefore the two genuine \(H_1\)-columns just computed give the full square order matrix. Its determinant, with the chosen signs and integral augmentation one, is
\[
 D(t)=\frac{\partial_y B}{A_0(t)} f_0(w)
               +t^{q-1}(t-1)g_0(w).
\]
This is the polynomial of the original restoring exterior, not the polynomial of a separately chosen filled comparator.

For \(j=1,\ldots,p\), let \(r_j\in\{1,\ldots,p\}\) represent \(qj\bmod p\) (use \(r_p=p\)). In the actual common square access before the \(j\)-th \(y\)-edge of \(B\), the number of \(x\)-edges is \(\lceil qj/p\rceil\), as seen from the true height \(1+qj/p-\epsilon_0\), \(0<\epsilon_0<1/p\), in the [physical upper edge register, §1](poincare-r03-the-marked-alexander-register-removes-both-order-thirty-five-one-arm-poincare-rows.md#1-use-the-actual-cut-companion-and-the-actual-upper-edge-heights). Hence the exact exponent in \(\partial_yB\) is \(p+q-1+j-r_j\). Define
\[
 P_0(t)=\sum_{j=1}^p t^{\,j-r_j},\quad
 A_c(t)=t^{-m}A_0(t)=\sum_{k=-m}^m t^k,\quad
 Q_0(t)=P_0(t)/A_c(t).
\]
This quotient is integral Laurent by the preceding true kernel division, \(\partial_y B=t^{p+q-1}P_0(t)\). The pairing \(j\leftrightarrow p-j\) for \(1\le j<p\) and the fixed final exponent zero make \(P_0\), hence \(Q_0\), symmetric. The support of \(P_0\) is within \([-(p-2),p-2]\): all nonfinal \(j,r_j\) are in \([1,p-1]\). Comparing extreme exponents after multiplication by \(A_c\), with no endpoint cancellation in a product of Laurent polynomials, gives \(0\le\deg_{\max}Q_0\le m-1\). Evaluation at \(t=1\) gives \(Q_0(1)=p/p=1\).

Multiplying the genuine \(D\) by \(t^{-q+m+1}\) gives
\[
 D_0(t)=Q_0(t)\,w f_0(w)+S_0(t)g_0(w),\qquad S_0(t)=t^{m+1}-t^m .
\]
The residues of \(Q_0\) lie in \([-m+1,m-1]\), disjoint from those of \(S_0\), which are \(\pm m\bmod p\). Modulo \(w-1\), \(D_0\) is exactly \(Q_0\). Write reciprocity as \(D_0(t)=t^{2e}D_0(t^{-1})\), since its symmetric normalization with value one differs by a Laurent monomial. Reduction modulo \(w-1\) forces the coefficient vector of \(Q_0\) in \(\mathbb Z[C_p]\) to be invariant under translation by \(2e\bmod p\). Every orbit under a nontrivial translation has the same length greater than one; its invariance would make the sum of its integral coefficients, \(Q_0(1)=1\), divisible by that length. Thus \(p\mid 2e\), and \(p\) is odd, so \(p\mid e\). The normalizing monomial \(t^{-e}\) is therefore a common \(w\)-shift. After that shift the disjoint residue blocks give \(F(w)=F(w^{-1})\), and \(G(w)=-w^{-1}G(w^{-1})\) for the shifted second coefficient, since \(S_0(t^{-1})=-w^{-1}S_0(t)\). Now \(G(1)=0\) and \(J(w)=G(w)/(1-w^{-1})\) is an integral reciprocal Laurent polynomial. Multiplying \(S_0\) by \(1-w^{-1}\) gives the four-term displayed block. Both normalizations keep the true meridional coordinate. This proves the formula and the stated degree alternatives modulo \(p\), because the two blocks have disjoint residues and their nonzero leading exponents are \(d+p\deg_{\max}F\) and, when present, \(m+1+p\deg_{\max}J\).

## 2. In the actual signed unit chart, the first block is not constant for \(p\ge5\)

Use the [actual signed quadratic linking register](poincare-r03-the-actual-general-opposite-lid-charge-has-a-signed-quadratic-linking-register.md), with its true lower solid-torus core and signed rational lens comparator for the actual \(+p\) orientation. It gives \(q+q^{-1}=2+\delta\bmod p\) with \(\delta=\pm1\). To see that this prohibits \(Q_0=1\), let \(\zeta\ne1\) be **any** \(p\)-th root, and put \(a=\zeta^{\,1-q}\), \(b=\zeta^{\,q^{-1}-1}\). Both differ from \(1\), because their exponents are units modulo \(p\). The numerator \(P_0\) and denominator \(A_c\) vanish there: the values of \(j-r_j\) run through all residues, and \(A_c\) is a complete residue sum. The denominator is a simple zero. Its logarithmic derivative \(t\,d/dt\) at \(\zeta\) is \(p\zeta^{-m}/(\zeta-1)\). The numerator logarithmic derivative is
\[
 \sum_{j=1}^p (j-r_j)\zeta^{\,j-r_j}
      =\sum_{j=1}^p j a^j-\sum_{r=1}^p r b^r
      =\frac{pa}{a-1}-\frac{pb}{b-1}.
\]
The second sum uses the **actual same** permutation \(r=r_j\); for any nontrivial \(p\)-th root \(u\), \(\sum_{j=1}^p j u^j=pu/(u-1)\) by differentiating the finite geometric sum. Consequently
\[
                  Q_0(\zeta)=\zeta^m(\zeta-1)\frac{b-a}{(a-1)(b-1)} .
\]
The signed linking relation gives \(b/a=\zeta^\delta\), so \(b-a\ne0\) and the evaluation is valid even for nonprimitive roots. If \(Q_0=1\), the equality rearranges on every nontrivial root to \((a-1)(b-1)\) equalling a **single fixed** signed monomial times \((\zeta-1)^2\), using \(\zeta^\delta-1=\zeta-1\) for \(\delta=1\), or \(-\zeta^{-1}(\zeta-1)\) for \(\delta=-1\). The equality at \(1\) is automatic, so this is an identity of integral coefficient vectors modulo \(t^p-1\).

Write \(r=1-q\bmod p\). The left vector is \(1-t^r-t^{r+\delta}+t^{2r+\delta}\). Its two negative positions are distinct, neither can meet a positive one because \(r,r+\delta\) are units, and the only possible coefficient of magnitude two is the collision \(2r+\delta=0\bmod p\). Such a magnitude-two coefficient is present on the right, because \(0,1,2\bmod p\) are distinct. Thus on the left it is \(+2\) at position zero; the other two positions of the right vector must then be its two cyclic neighbors \(-1,1\), both with coefficient \(-1\). This forces \(\{r,r+\delta\}=\{-1,1\}\), hence \(\delta=\pm2\bmod p\). For odd \(p\ge5\) this contradicts \(\delta=\pm1\). Finally a symmetric Laurent \(Q_0\) of degree zero with value one is precisely the excluded constant. Hence \(d>0\) in the claimed actual unit charts.