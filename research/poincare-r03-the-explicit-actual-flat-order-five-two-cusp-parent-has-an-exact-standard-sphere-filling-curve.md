# The explicit actual flat order-five two-cusp parent has an exact standard-sphere filling curve

Specialize the genuine two-cusp construction to the [explicit flat two-scar co-core \(\delta_0\)](poincare-r03-one-explicit-actual-two-scar-order-five-family-has-no-finite-original-group.md). Retain the actual lower basis \((\ell,\eta)\) of its two scar chords, with \(\eta=e_0+C_1\), and the actual outer basis \((\mu,\sigma)\). Write \(\alpha_d=\mu+2\kappa d\,\sigma\) for the old paired-strip normalization, with \(\kappa=\pm1\) its fixed physical sign. Then \(\eta\) is **the unique actual inner slope** giving a solid-torus partial filling. The genuine outer meridian of that solid torus is \(5\kappa\mu+7\sigma\), up to sign. Consequently the simply connected full fillings of this one explicitly fixed \(V\) are exactly
\[
       \lambda=\eta\ \text{up to sign},\qquad
       \alpha=u\mu+v\sigma,\quad |5\kappa v-7u|=1 .
\]
All of these are actual standard \(S^3\) fillings. This neither changes the reference co-core nor asserts existence or uniqueness for other two-cusp parents.

## 1. Transport the actual two scar words by the paired strip twist

Use the actual based flat presentation and chord access paths of the cited co-core calculation:
\[
 \pi_1(P_5)=\langle x,y,t\mid txt^{-1}=yxy^3xy\rangle,\qquad
 w_0=yt,\qquad r_d(w_0)=y^{-2}txy .
\]
Here \(r_d\) in the old based calculation denotes the literal odd action based at the lower fixed point and then transported to \(z\); to avoid conflating the basepoint letter with the integer parameter \(d\), write that same based automorphism as \(\mathcal R\) in what follows. It satisfies \(\mathcal R(g)=y^{-1}r_z(g)y\), with \(r_z(x)=x^{-1},r_z(y)=y^{-1},r_z(t)=tx\). All words use the same recorded left-to-right path convention.

Let \(J\) be the same-sign pair of genuine strip twists with orientation convention that a crossing of sign \(+1\) inserts the positive cuff. In the physical \(Y=-1\) strip the actual orientation is \(-ds\wedge dX\), and \(w_0\) traverses it with decreasing \(X\), so its crossing of the positive \(s\)-rim has sign \(+1\). The conjugate crossing is on the \(Y=+1\) strip, with orientation \(+ds\wedge dX\) and the same direction of \(X\) travel, hence sign \(-1\). A positively inserted \(e_0\) turn is the positive lower foot \(x\) in its marked suffix. Since the old strips are disjoint from the central \(C\)-paths and the chosen basing point, the actual co-core at exponent \(d\) has word \(w_d\overline w_d\), where
\[
             w_d=ytx^d,\qquad
             \overline w_d=\mathcal R(w_d)=y^{-2}t x^{1-d}y .
\]
This is an actual displacement by \(J^d\) of the same original \(w,\mathcal R(w)\) smoothing. Its fixed-\(V\) normalization carries the partially filled exterior to \(\alpha_d\) on the outer cusp, by the [physical paired-strip transport](poincare-r03-one-actual-two-cusp-parent-realizes-hyperbolic-original-order-five-homology-spheres-with-a-fixed-cyclic-auxiliary.md#2-transport-the-actual-slopes-and-keep-the-opposite-lens-type-fixed). The pair of actual lower chord slopes is transported by the same \(J^d\).

On adding just this co-core relation write \(E_d=w_d x w_d^{-1}\). The conjugation interpretation of the strip basing of \(e_0\) in the flat calculation gives exactly this word, independently of the extra longitudinal insertion in its suffix. The \(e_1\) contribution from the full actual \(\delta_d\) access simplifies after \(w_d\overline w_d=1\) to \(y^{-1}xy\), because the positive \(e_1\) orientation is the inverse of \(\mathcal R(e_0)\). The central half \(C_1\) still reads \(x^{-1}\) using the two short lower paths; the full second-scar access still adds \(w_d\) at its beginning. Thus the actual marked lower words are
\[
               L_d=E_d y^{-1}xy,\qquad N_d=E_d x^{-1}w_d^{-1}
\]
for the transported \(\ell,\eta\) respectively. This is the same scar-chord comparison as at \(d=0\) with only the genuine full access changed. In particular they commute in the quotient with the first co-core relation, as genuine torus slopes. For any integer \(a\), the actual slope \(a\ell+\eta\) adds the word \(L_d^aN_d\) to that presentation. Independently the parent relation gives \(E_d=y^2xy^3x\), since \(x^d\) commutes with \(x\).

## 2. The real \(\eta\) partial is a solid torus

For \(a=0\), the relation \(N_d=1\) forces \(w_d=1\). In fact \(w_dxw_d^{-1}x^{-1}w_d^{-1}=1\) gives \(w_dxw_d^{-1}=w_dx\). The equation \(E_d=y^2xy^3x\) then becomes \(x=y^2xy^3x\), giving \(x=y^{-5}\). Meanwhile \(w_d=1\) gives \(t=y^{-1}x^{-d}\), and \(\overline w_d=1\) gives \(x^{1-2d}=y^2\). The resulting single relation is \(y^{10d-7}=1\), and conversely these substitutions satisfy all three actual original relations. Hence for every integer \(d\),
\[
                    \pi_1(V(\alpha_d,\eta))\cong C_{|10d-7|}.
\]
Put \(M=V(\infty,\eta)\). Its first homology has rank one: it is obtained by killing one class of the two-meridian basis of \(H_1(V)\), and some outer filling has finite first homology. Its torsion is zero, since the torsion of a rank-one abelian group injects after quotienting by a single element of nonzero free coordinate; the displayed orders at \(d=0,1\) are \(7,3\), relatively prime. From the [actual outer alternate \(V(\sigma,\infty)=L(5,2)\#U\)](poincare-r03-the-two-actual-order-five-surgery-cores-have-linking-number-ten.md#2-exact-alternate-fillings-at-the-same-marked-cusps) and \(\Delta(\eta,\ell)=1\), we have \(M(\sigma)=L(5,2)\) as an actual known prime. Any nonstandard closed prime factor of \(M\) would survive this filling, and by prime uniqueness would have to be \(L(5,2)\) up to orientation. Such a summand would give nonzero \(5\)-torsion in \(H_1(M)\). Thus there is no nonstandard closed prime factor, and the unique boundary-bearing prime is irreducible, as in the [compact prime argument](poincare-r03-nonstandard-simply-connected-daughters-of-the-actual-order-five-two-cusp-parent-have-only-finitely-many-slope-pairs.md#1-the-known-alternate-filling-eliminates-every-unknown-prime-factor-of-a-viable-partial-parent); that argument uses only the known alternate and the specified homology here.

The true outer slopes \(\alpha_d\) are infinitely many distinct cyclic filling slopes of this irreducible one-torus parent. [Culler–Gordon–Luecke–Shalen, Cyclic Surgery Theorem, printed p. 237](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=2) implies \(M\) is Seifert fibred (a boundary-compressible irreducible case is already a solid torus). We check the small Seifert classification rather than infer that all such Seifert manifolds are solid tori. A nonorientable base with one boundary component contributes a torsion block with generators the regular fibre \(h\) and the cone loops \(q_i\), and relations \(2h=0,\ m_iq_i+\beta_i h=0\) for cone orders \(m_i\ge2\). The single base-boundary generator eliminates against the section relation, leaving this finite block of order \(2\prod_i m_i\) plus the free crosscap generators. Hence that case contradicts \(H_1(M)=\mathbb Z\). An orientable positive-genus base with one boundary gives first Betti number at least three, again impossible. These are the standard abelianizations of the section-and-exceptional-solid-torus presentation; see [Hatcher, §2.1, the actual Seifert model](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=34). The base is therefore a disk.

If there are at least two cone fibres over the disk, filling along the regular fibre \(f\) gives a noncyclic group by killing \(h\) in the same presentation (the remaining quotient is the free product of the nontrivial cone cyclics). Filling at distance at least two from \(f\) gives a Seifert space over the sphere with at least three cone points, hence a noncyclic orbifold quotient: retain any three cone generators to get the noncyclic triangle group. Therefore every cyclic slope \(\alpha_d\) would have distance one from \(f\). Since \(\alpha_d=\mu+2\kappa d\sigma\) for all integers \(d\), boundedness of this intersection forces \(f=\sigma\) as an unsigned slope. But \(M(\sigma)=L(5,2)\) is cyclic, contradicting the fibre filling conclusion. Hence the disk base has at most one cone and \(M\) is an actual solid torus.

In its first homology the outer slope \(\mu+2\kappa d\,\sigma\) has, up to the common orientation choice of the generator, coefficient \(10d-7\). Indeed the absolute values agree for all \(d\) and both are absolute values of affine integer functions; the signed linear functions differ by one common sign. Orient the generator so \(\mu\mapsto -7\) and \(\sigma\mapsto 5\kappa\). The primitive true meridian of \(M\) is therefore \(5\kappa\mu+7\sigma\).

## 3. No other actual inner solid torus, and the closed classification

For any inner \(\lambda\) giving a solid torus, the genuine alternate \(V(\sigma,\lambda)=L(5,2)\#U(\lambda)\) must be a genus-one filling of that solid torus, so \(\Delta(\lambda,\ell)=1\). Orient it with \(\lambda=a\ell+\eta\). For some sufficiently large \(|d|\), the partial outer filling \(V(\alpha_d,\infty)\) is hyperbolic by Thurston filling on that one outer cusp of the fixed hyperbolic \(V\). Its two alternate inner fillings along \(\lambda\) and \(\eta\) would both be cyclic since each is an outer filling of its corresponding solid torus. Cyclic Surgery thus forces \(|a|=\Delta(\lambda,\eta)\le1\) if they differ. Here are exact actual nonabelian witnesses for both remaining values, using \(\mathrm{PSL}_2(\mathbb F_5)\) throughout. Four-entry arrays are determinant-one matrices read by rows. The actual relations are the same as in §1: the parent conjugacy, \(w_d\overline w_d=1\), and \(L_d^aN_d=1\), all projectively.
\[
\begin{array}{c|c|c|c|c|c|c}
a&d&x&y&t&L_d&N_d\\ \hline
-1&0&(4,0,4,4)&(0,4,1,3)&(1,1,0,1)&(2,2,1,4)&(3,3,4,1)\\
1&3&(0,1,4,2)&(0,1,4,3)&(1,3,2,2)&(0,1,4,2)&(2,4,1,0)
\end{array}
\]
In the first row \(N_d=-L_d\); in the second \(N_d=L_d^{-1}\). Substitution verifies the parent relation and co-core word and gives the displayed \(L_d,N_d\), with equality understood up to the scalar \(-I\). The two named matrices \(x,y\) do not commute even projectively in either row. Thus the indicated closed manifolds have nonabelian representations. Neither inner slope can have yielded a solid torus, since then every outer filling would have cyclic fundamental group. This leaves only \(\eta\).

Finally the [actual arbitrary simply connected filling reduction](poincare-r03-every-simply-connected-fill-of-the-actual-order-five-two-cusp-parent-comes-from-a-solid-torus-inner-stage.md) makes every simply connected double filling pass through an actual solid-torus inner partial. What was just proved forces \(\eta\). Its true outer meridian \(5\kappa\mu+7\sigma\) gives exactly the written determinant-one slope condition; those actual genus-one gluings are standard \(S^3\). The construction and all fillings here belong to this explicit fixed chart, not an arbitrary original Heegaard splitting.
