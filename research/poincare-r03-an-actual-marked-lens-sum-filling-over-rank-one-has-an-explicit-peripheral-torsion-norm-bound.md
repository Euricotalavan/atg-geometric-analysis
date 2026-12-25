# An actual marked lens-sum filling over rank one has an explicit peripheral torsion norm bound

**R555 — portable necessary condition for a supplied true marked surgery.** Let \(K\) be an actual knot in an oriented integral homology sphere \(Y\) with \(\dim I^\#(Y)=1\). Suppose its true integer filling is supplied as
\[
       Y_{\pm pq}(K)=L_p\#L_q,\qquad p\ge2,\quad q\ge1,\quad (p,q)=1,
\]
where these are genuine lens spaces of their indicated homology orders (use \(S^3\) for \(q=1\)). On the actual \(p\)-summand choose an actual comparison with the known-sphere \(p/r\) surgery on the unknot, \(r\) a signed unit modulo \(p\), and let \(k\in(\mathbb Z/p)^\times\) be the projected class of the genuine surgery core in the corresponding reference unknot meridian generator, up to orientation sign. Let \(\bar k,\bar r\) denote their inverses modulo \(p\).

For every nontrivial \(p\)-th root of unity \(\zeta\), the following marked torsion inequality necessarily holds:
\[
 \boxed{\ 
 \left|\frac{(\zeta-1)(\zeta^q-1)}
               {(\zeta^{\bar k}-1)(\zeta^{\bar k\bar r}-1)}\right|
 \ \le\ C(p,q),\qquad
 C(p,q)=
 \begin{cases}
       p,& p\text{ odd},\\
       p-1,&p\text{ even},\ q>1,\\
       p+1,&p\text{ even},\ q=1 .
 \end{cases}}                                                   \tag{1}
\]
Moreover, if \(p\) is odd or \(q>1\), there is the stronger combined necessary test
\[
 1+\sum_{\substack{\zeta^p=1\\\zeta\ne1}}
     \left|\frac{(\zeta-1)(\zeta^q-1)}
               {(\zeta^{\bar k}-1)(\zeta^{\bar k\bar r}-1)}\right|^2
 \le p\,C(p,q).                                               \tag{2}
\]
These conclusions assume the entire marked surgery described, not merely an abstract finite cyclic homology group or an unmarked lens decomposition. The sector \(q=1\) is ordinary marked lens surgery. If marks on the other summand are also supplied, the same conclusion applies with the roles exchanged. Violation of any of these necessary bounds on a supplied actual chart proves the original has framed rank \(>1\), hence admits a nontrivial \(SU(2)\) representation. This is not a lens-surgery recognition theorem or a claim of sufficiency.

## 1. The genuine Alexander divisor and marked torsion values

The actual filled rank is \(pq\) by the lens-space instanton L-space calculation and actual framed connected-sum rank multiplicativity, as in the [genuine order-twelve lens-sum proof](poincare-r03-an-actual-marked-order-twelve-lens-sum-surgery-obstructs-framed-instanton-rank-one.md#1-the-actual-mixed-characters-give-an-integral-polynomial-divisor). In particular [Baldwin--Sivek, *Instanton L-spaces and splicing*, Lemma 4.1 and preceding identification, physical p.12](https://arxiv.org/pdf/2103.08087#page=12) apply Lemma 4.1 to the two genuine once-punctured balanced lens factors with their real equatorial sutures. The result is the twice-punctured connected sum. Corollary 4.2 with one additional puncture doubles the framed rank of the second lens and that of the whole sum, respectively, so these factors two cancel and the actual framed connected-sum rank is the product. The [actual arbitrary-rank-one integral coherent-chain theorem](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md) therefore supplies the actual normalized symmetric Alexander polynomial \(D\) with alternating nonzero coefficients in \(\{-1,1\}\), both ends \(+1\), and Laurent degree \(d\le\lfloor(pq+1)/2\rfloor\). No genus detection or assumption about irreducibility of the exterior is needed here.

Let \(D_+(t)=t^d D(t)\) be its ordinary polynomial with constant term \(+1\), so \(\deg D_+\le pq+1\). If \(q>1\), let
\[
                 T(t)=\frac{(1-t^{pq})(1-t)}
                                {(1-t^p)(1-t^q)} .
\]
For any \(pq\)-th root \(\xi\) of unity which satisfies \(\xi^p\ne1,\xi^q\ne1\), give the actual filled space the character taking the old meridian to \(\xi\). The old meridian represents its actual surgery dual up to sign in this integral filling, so it generates the genuine cyclic \(H_1\) of order \(pq\). By the coprime decomposition it is nontrivial on both actual lens summands. The sphere-sum Mayer--Vietoris sequence in the corresponding complex local system has zero \(H_0\) for both punctured summands and \(H_0=\mathbb C\) on their common true sphere. Thus its actual \(H_1\) is nonzero. The true attaching torus and filling solid torus have acyclic local systems (the boundary meridian value is nontrivial, and it is also a generator of the filling solid torus under the integral framing). So the genuine exterior \(H_1\) with that local system is nonzero as well. The specialization of its infinite cyclic Alexander module, with no \(\operatorname{Tor}\) term from \(H_0\) at \(\xi\ne1\), gives \(D(\xi)=0\). This is exactly the mixed-character argument of the cited order-twelve proof, whose physical conditions here are arbitrary coprime lens orders. The monic \(T\) has precisely these roots, simple and no others; consequently \(B_+=D_+/T\) is integral by monic division. \(T(1)=1\), and both polynomials are reciprocal of even degree (at least one of the coprime \(p,q\) is odd). Write \(B\) for the centered symmetric Laurent representative of \(B_+\), normalized by \(B(1)=1\). For \(q=1\) simply put \(T=1\), \(B=D\).

Now give the actual filled space the character \(\mu\mapsto\zeta\) for \(\zeta^p=1,\zeta\ne1\). The \(q\)-factor character is trivial, since \(p,q\) are coprime. The actual lens-sum local Reidemeister torsion equals the \(p\)-factor torsion in absolute value times \(q\). To recall the chain normalization, use the real one-cell-per-dimension lens-space CW structures, remove the top balls and attach one top cell by the sphere rejoin of the two punctured structures. Collapse the connecting basing interval; the genuine twisted cellular chain on the resulting wedge of two-skeleta with its single top cell is the acyclic first-lens complex plus the extra differential \(q:\mathbb C\to\mathbb C\) in dimensions two to one from the trivial-character \(q\)-factor. This last top-cell boundary component is zero, since the ordinary closed oriented lens has \(\partial_3=0\) in its one-top-cell model. In the torsion convention used by the surgery formula the extra differential contributes \(q\) (the image lies in degree one); all basing changes have modulus one. See the complete genuine calculation in [the order-twelve lens-sum proof, §2](poincare-r03-an-actual-marked-order-twelve-lens-sum-surgery-obstructs-framed-instanton-rank-one.md#2-the-actual-pure-characters-retain-the-order-twelve-residue).

The **same actual character** on the reference unknot meridian is \(\zeta^{\pm\bar k}\), because the old meridian's actual projected class is \(\pm k\) times that generator. Use the [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2, printed p.79](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) in the actual integer surgery and in this actual \(p/r\) unknot surgery. The first has denominator of absolute value \(|\zeta-1|^2\); the second has absolute denominator \(|\zeta^{\bar k}-1||\zeta^{\bar k\bar r}-1|\) and numerator 1. Therefore
\[
            |D(\zeta)|
              =q\,\frac{|\zeta-1|^2}
                          {|\zeta^{\bar k}-1||\zeta^{\bar k\bar r}-1|}.
\]
Because \((p,q)=1\), the factor \(T\) on the pure \(p\)-character has modulus
\[
                 |T(\zeta)|=q\frac{|1-\zeta|}{|1-\zeta^q|}.
\]
Indeed \((1-t^{pq})/(1-t^p)=1+t^p+\cdots+t^{(q-1)p}\) evaluates to \(q\); the other denominator and numerator are nonzero there. The same identity holds at \(q=1\). The centering monomial has modulus one. Consequently
\[
             |B(\zeta)|=
                    \left|\frac{(\zeta-1)(\zeta^q-1)}
                      {(\zeta^{\bar k}-1)(\zeta^{\bar k\bar r}-1)}\right|.
                                                               \tag{3}
\]
No sign choice for individual cyclotomic factors is used.

## 2. The exact centered cyclic coefficient bounds, including odd order

If \(q>1\), \(\deg T=pq-p-q+1\) and \(\deg D_+\le pq+1\) give
\(\deg B_+\le p+q<pq\), using \(p,q\ge2\) coprime. This strict inequality also covers the initially delicate **odd** \(pq\) case with possible Alexander span \(pq+1\). Let \(D_+/(1-t)=\sum_{n\ge0} a_n t^n\) and set \(a_n=0\) for \(n<0\). Alternation from the true constant \(+1\) gives \(a_n\in\{0,1\}\). For \(0\le n<pq\), the exact quotient formula gives
\[
                [t^n]B_+
                  =a_n-a_{n-p}-a_{n-q}+a_{n-p-q}.
\]
Summing over the \(q\) positions \(n=i+\ell p\) for \(0\le i<p,\ 0\le\ell<q\), all coefficients of \(B_+\) in that residue are included by the strict degree bound, and the sum telescopes to
\[
                   a_{i+(q-1)p}-a_{i+(q-1)p-q}\in\{-1,0,1\}.
\]
Centering merely permutes the residue positions, so the \(p\) cyclic coefficients \(b_i\) of the actual symmetric \(B\) all lie in \(\{-1,0,1\}\). They sum to \(B(1)=1\). Their number of nonzero entries is thus odd. If \(p\) is even it is at most \(p-1\); if \(p\) is odd it is at most \(p\). This also agrees in the even case with the actual half-turn residue being even by symmetry, and hence zero in the present magnitude bound.

For the case \(q=1\), the actual Laurent support bound is
\([-d,d]\) with \(d\le\lfloor(p+1)/2\rfloor\). If \(p=2m+1\) is odd, the only possible residue collisions are between exponents \(m+1,-m\), or \(-m-1,m\), and only in the endpoint case \(d=m+1\). In that endpoint case the coefficients at \(\pm(m+1)\) are both \(+1\). If the coefficients at \(\pm m\) are nonzero, both are \(-1\) by symmetry and true alternation at adjacent nonzero positions. Each collided coefficient is therefore either \(0\) or \(1\), while each uncollided one has magnitude at most one. Thus for odd \(p\) and \(q=1\) the very same \(p\) cyclic residue bound applies. If \(p\) is even and \(q=1\), there are at most \(p+1\) actual Laurent positions, each of magnitude at most one, regardless of the single possible half-turn collision at \(\pm p/2\). In this last case we use the original Laurent triangle inequality instead of claiming each cyclic coefficient is at most one.

For the cases \(q>1\) or \(p\) odd, the finite Fourier triangle inequality gives \(|B(\zeta)|\le\sum_i|b_i|\le C(p,q)\); the even \(p,q=1\) Laurent triangle gives \(|B(\zeta)|\le p+1\). Combining with (3) proves (1). Further, Parseval on the actual \(p\)-th roots gives \(\sum_{\zeta^p=1}|B(\zeta)|^2=p\sum_i b_i^2\le p C(p,q)\) in the genuine magnitude-one cyclic-residue cases. Its term at the trivial character is \(|B(1)|^2=1\). This proves (2).

## 3. Concrete simplified physical numerical screen

For the widely used actual \(p\)-summand comparison with a known-sphere \(\pm p\) unknot surgery (\(r=\pm1\)), and with the real order \(q\equiv\pm1\bmod p\) (allowed also at \(q=1\)), choose the actual character parameter \(\zeta=e^{2\pi i k/p}\). The numerator factors in (3) then have equal modulus, and each denominator factor has modulus \(|e^{2\pi i/p}-1|\). The necessary inequality becomes
\[
                  \frac{\sin^2(\pi k/p)}{\sin^2(\pi/p)}
                                  \le C(p,q).
\]
For \(p=12,k=\pm5\), its left side is \((2+\sqrt3)^2=7+4\sqrt3>13\); even the weaker \(q=1\) bound \(13\) fails. This provides a simplified alternative in the exact physical dodecic situation, not a replacement for the stronger exact signed residue theorem.

More generally take the representative \(1\le k<p\). If \(p\ge22\) and \(p/4\le k\le3p/4\), this necessary inequality is impossible in this same \(r=\pm1,\ q\equiv\pm1\bmod p\) sector: the sine numerator is at least \(1/2\), the denominator at most \(\pi^2/p^2\), and \(\pi^2<10\), giving a ratio \(>p^2/20>p+1\ge C(p,q)\). These are conditional exclusions of supplied true peripheral marks only. When the bound is violated in an actual integral homology-sphere surgery, the rank-one assumption fails and [Baldwin--Sivek, *Instanton L-spaces and splicing*, introduction and proof of Corollary 1.2, physical pp.1,12](https://arxiv.org/pdf/2103.08087#page=12) supply a nontrivial \(SU(2)\) representation of the actual original. That implication uses its actual integral homology-sphere hypothesis and is not a finite-group recognition.
