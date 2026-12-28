# Every actual isolated contact limit triple has a finite exact complex nodal intersection multiplicity and a uniform local holomorphic perturbation bound

**R676 — actual analytic local bound complementary to the earlier real signed degree, with a precise perturbation restriction.** Supply an actual isolated mixed triple point \(z\) of the complete embedded minimal contact limits of @07:27:38.666840Z–@07:34:43.146534Z in an ordinary nonsingular local hyperbolic chart. Use any actual common graph direction and fixed graph base coordinates for its three genuine local sheets, as in @07:53:52.637209Z. Put \(z\) at base coordinate \(0\), and write the actual graph height differences
\[
                   u=f_2-f_1,\qquad v=f_3-f_1 .
\]
Their real zero common to this point is isolated. Let \(m=\operatorname{ord}_0u\), \(n=\operatorname{ord}_0v\) be their actual real Taylor orders, both positive integers. By the actual analytic nodal theorem of @07:50:01.318634Z and @07:53:52.637209Z, each first nonzero homogeneous term is linear if its corresponding pair is transverse; if of order at least two it is a nonzero homogeneous harmonic polynomial after a genuine invertible real linear change normalizing the corresponding positive principal elliptic matrix. In particular **each leading polynomial has its full number of distinct real projective tangent lines**, a property that remains true under any invertible real linear change. Two different pairs need not use the same such normalization for the conclusion below.

Use now their genuine holomorphic extensions on a fixed small complex parameter neighborhood, given by @08:19:04.825542Z, and denote the extensions by the same letters. Choose an invertible real linear base coordinate change so none of the \(m\) real tangent lines of \(u\) is vertical in \((x,y)\). Then on a sufficiently small fixed complex polydisk the actual \(u\)-germ has a factorization
\[
                       u(x,y)=U(x,y)\prod_{\ell=1}^{m}
                                    (y-x\,\tau_\ell(x)),
\tag{1}
\]
where \(U\) is a nonvanishing holomorphic unit, the \(\tau_\ell\) are genuine holomorphic functions with distinct real initial values, and are real on the real \(x\)-axis. Each restriction
\[
                              \phi_\ell(x)=v(x,x\tau_\ell(x))
\]
has a positive finite complex Taylor order \(s_\ell\) at zero. Thus the number
\[
                   \boxed{\quad \mu_z=\sum_{\ell=1}^m s_\ell<\infty \quad}
\tag{2}
\]
is an exact local complex zero multiplicity: equivalently it is the real four-dimensional Brouwer degree of the holomorphic pair map \((u,v)\) on that sufficiently small fixed complex polydisk at zero. It is at least \(mn\), with equality if no leading tangent line of \(u\) is a leading tangent line of \(v\). In the latter disjoint-leading-rays case \(\mu_z=mn\) exactly. When their leading lines do coincide, every such shared \(u\)-line contributes \(s_\ell\ge n+1\), and the actual finite higher restrictions determine the extra count in (2).

For all sufficiently close holomorphic perturbations \((u',v')\) uniformly on that fixed closed complex polydisk, having real values on its real slice, the actual number \(N_{\mathrm{reg}}\) of real-slice transverse common zeros in its interior is bounded by
\[
                               \boxed{\quad N_{\mathrm{reg}}\le\mu_z.\quad}
\tag{3}
\]
A real-slice transverse zero means the real \(2\times2\) Jacobian of \((u',v')\) in the real base coordinates is nonsingular there. We need no assertion that all other complex zeros of the perturbation are isolated. In particular this bound applies to the actual late higher minimal graph differences, or to sufficiently small real constant height offsets on their fixed complex extensions, by the uniform holomorphic convergence of @08:19:04.825542Z. If all their actual real-slice common zeros in the corresponding protected local chart are transverse, their number is also at least \(|d_z|\) and congruent to \(d_z\) modulo two, for the genuine local **real** degree \(d_z\) of @07:53:52.637209Z. 
   
For clarity, (3) is a statement about the indicated local perturbation class (holomorphic extension with common fixed radius and uniform approximation). It is not a bound for arbitrary real \(C^\infty\) perturbations tending smoothly to the limit graphs. The genuine marked higher geometric generic perturbation must be constructed separately with this local analytic form if it is to use (3). No all-isolated limit guard or global count is inferred here.

## 1. Every complex \(u\)-branch is an actual real smooth tangent branch complexified

The actual pair difference \(u=f_2-f_1\) is nonidentically zero by the genuine no-common-minimal-germ conclusion. If \(m=1\), its nonzero real linear term has one real projective zero line. If \(m\ge2\), its leading homogeneous polynomial in the corresponding genuine elliptic-normalized coordinates is \(\operatorname{Re}(c(x+\mathrm i y)^m)\) for some \(c\ne0\); its real zero set is exactly \(m\) distinct unoriented lines through the origin, with the elementary polar description of @07:50:01.318634Z. Thus its leading homogeneous polynomial in any subsequent real invertible linear coordinates factors over \(\mathbb C\) into exactly \(m\) distinct real linear factors up to an overall nonzero constant: in two variables the degree is \(m\), and there are already \(m\) distinct real projective roots. Choose a small rotation if needed to avoid a vertical tangent line. Its leading polynomial then has the form
\[
                         u_m(x,y)=C\prod_{\ell=1}^m(y-a_\ell x),
           \qquad C\in\mathbb R\setminus\{0\},\quad
                          a_\ell\in\mathbb R\text{ distinct}.
\tag{4}
\]
All base changes used here are genuine invertible real coordinate changes on the original graph parameters and extend to invertible complex linear transformations on the corresponding holomorphic neighborhoods. Shrink those neighborhoods so all functions in the following argument are defined on them.

Let the actual convergent Taylor expansion of the genuine holomorphic extension be \(u(x,y)=\sum_{k\ge m}u_k(x,y)\) in homogeneous polynomials. Substitute \(y=x t\) and define its divided transform
\[
                    W(x,t)=x^{-m}u(x,xt)
                           =\sum_{k\ge m}x^{k-m}u_k(1,t).
\tag{5}
\]
Near \(x=0\) and any fixed finite \(t=a_\ell\), the right hand side is a genuine convergent holomorphic series. For example take a fixed bounded \(t\)-neighborhood around \(a_\ell\); \((x,xt)\) remains in a strictly smaller original convergence polydisk for small complex \(x\), and the homogeneous coefficient estimates of the genuine convergent Taylor series give normal convergence after the fixed division \(x^m\). Equivalently \(u(x,xt)\) is holomorphic there with vanishing \(x\)-orders below \(m\), so its \(x^m\) factor is removable, with the holomorphic quotient displayed. At \(x=0\), \(W(0,t)=C\prod(t-a_\ell)\). Hence
\[
                              W(0,a_\ell)=0,\qquad
                              W_t(0,a_\ell)\ne0 .
\tag{6}
\]
The ordinary holomorphic implicit function theorem supplies a unique small holomorphic \(\tau_\ell(x)\) with \(\tau_\ell(0)=a_\ell\), \(W(x,\tau_\ell(x))=0\). The coefficients of \(W\) are real under complex conjugation because the original height difference is real analytic with real values on its real slice (its Taylor coefficients are real). Uniqueness in (6) therefore gives \(\tau_\ell(\bar x)=\overline{\tau_\ell(x)}\); each corresponding curve \(y=x\tau_\ell(x)\) is a genuine smooth real analytic nodal branch on real parameters. For small \(x\ne0\) the \(m\) holomorphic branches have pairwise different \(y\) values, since their \(\tau_\ell(0)\) are distinct.

To verify that **there are no hidden other complex branches**, divide \(u\) successively by the actual linear-in-\(y\) holomorphic factors \(y-x\tau_\ell(x)\). Whenever \(h(x,a(x))=0\) for a holomorphic \(h\) and a holomorphic function \(a(x)\), the identity
\[
 h(x,y)=(y-a(x))\int_0^1
                       h_y(x,a(x)+t(y-a(x)))\,dt
\tag{7}
\]
holds on a smaller genuine convex-in-\(y\) product neighborhood in the complex plane, and the integral defines a holomorphic quotient (locally uniformly converge by power series, or use the ordinary holomorphic integral parameter theorem). In our case \(a(x)=x\tau_\ell(x)\). After dividing by the first factor, the quotient still vanishes on each remaining branch for all \(x\ne0\) small, because the divided factor is nonzero there; by holomorphic continuity it vanishes along that remaining full germ including \(x=0\). Repeat this argument for every branch. This gives the exact factorization (1) on one fixed smaller polydisk. Its quotient \(U(0,0)=C\ne0\), by comparing the coefficient of \(y^m\) in the first nonzero homogeneous term (4), so the quotient is a genuine nonvanishing unit on a smaller closed neighborhood. Hence every complex zero of \(u\) there lies on one of these \(m\) actual complexified real branches, and the branches are mutually disjoint except at zero. This explicit division proof avoids using an unverified algebraic complex curve intersection formula.

## 2. Real isolatedness gives actual isolated complex zero and the exact multiplicity sum

Each \(\phi_\ell(x)=v(x,x\tau_\ell(x))\) is holomorphic with real Taylor coefficients and \(\phi_\ell(0)=0\). It cannot be identically zero: if so, every sufficiently small nonzero real \(x\) on that actual real nodal branch would be a real common zero of \(u,v\), contradicting the supplied **isolated actual triple**. Thus its first nonzero Taylor order \(s_\ell\) is a finite positive integer. The factorization (1) now shows that \((u,v)\) has a genuinely isolated **complex** zero at \((0,0)\), not just an isolated real one. Indeed on each of the finitely many indicated complex branches the only sufficiently small zero of the nonzero one-variable germ \(\phi_\ell\) is \(x=0\).

Since the actual order of \(v\) is \(n\), substitution \(y=x\tau_\ell(x)\) gives
\[
                \phi_\ell(x)=x^n\left[v_n(1,a_\ell)+O(x)\right].
\tag{8}
\]
It follows \(s_\ell\ge n\), and equality holds exactly when \(v_n(1,a_\ell)\ne0\). If that leading line is shared, the bracket has zero constant term and the nonidentical holomorphic restriction has order at least \(n+1\). This gives all the inequality and disjoint-line conclusions stated with (2).

For the exact complex multiplicity as a topological degree, choose small positive radii \(\rho,R\) so the entire closed complex polydisk
\[
                         B=\{|x|\le\rho,\ |y|\le R\}
\]
is in the genuine factorization neighborhood, \(U\ne0\) throughout it, and all the actual branch values \(x\tau_\ell(x)\), \(|x|\le\rho\), satisfy \(|x\tau_\ell(x)|<R\). Choose \(\rho\) small enough that every \(\phi_\ell\) has no zero on \(0<|x|\le\rho\), using their isolated one-variable zeros. Then the actual pair map \(\Phi=(u,v)\) has no zero on the whole topological boundary \(\partial B\): on the \(y\)-boundary no branch occurs, and on the \(x\)-boundary the corresponding \(\phi_\ell\ne0\). In the interior it has exactly its single indicated zero.

For a sufficiently small complex nonzero \(\eta\), use the genuine holomorphic map \((u,v-\eta)\). Its zeros in \(B\) are the branch points satisfying \(\phi_\ell(x)=\eta\). We can count these exactly without a general complex multiplicity theorem. Write \(\phi_\ell(x)=x^{s_\ell}a_\ell'(x)\) with \(a_\ell'(0)\ne0\). On a small fixed disk a holomorphic \(s_\ell\)-th root of \(a_\ell'(x)\) exists by choosing a complex root of its nonzero central value and the convergent binomial series for the nearby nonzero ratio. Thus \(\zeta_\ell(x)=x(a_\ell'(x))^{1/s_\ell}\) is a genuine local holomorphic coordinate at zero with nonzero derivative, and \(\phi_\ell=\zeta_\ell^{s_\ell}\). For all sufficiently small \(\eta\ne0\), its \(s_\ell\) distinct \(s_\ell\)-th roots have exactly one preimage each under this local holomorphic coordinate; these are the only solutions near zero, and none occurs elsewhere in the chosen closed \(x\)-disk because \(\phi_\ell\) is bounded away from zero on the compact annular remainder outside that smaller coordinate disk. Each root is simple. They all have \(x\ne0\); thus different branches give distinct actual complex points. Each lies strictly inside \(B\) by the genuine branch bound and the smallness of the roots.

At any of these noncentral branch points, \(\partial_yu\ne0\), by the factorization and the pairwise distinct branch values. Along its branch \(y=x\tau_\ell(x)\) the tangential derivative of \(v\) is \(\phi_\ell'(x)\ne0\). Hence
\[
 \det_{\mathbb C}D\Phi
             =-\partial_yu\,\frac{d}{dx}v(x,x\tau_\ell(x))
             \ne0
\tag{9}
\]
there (use \(u_x+u_y(y')=0\) on the branch). The indicated \((u,v-\eta)\) has exactly \(\sum_\ell s_\ell\) genuine nondegenerate complex zeros. Its ordinary real Jacobian as a map \(\mathbb R^4\to\mathbb R^4\) has positive determinant at each, equal to \(|\det_{\mathbb C}|^2\). Orient domain and target by their complex coordinates. Ordinary Brouwer degree on the interior of this bounded polydisk is defined since no boundary zero occurs; corners of the polydisk do not affect the definition. For \(\eta\) sufficiently small the entire straight comparison \((u,v-t\eta)\), \(0\le t\le1\), avoids zeros on its boundary by compactness, so the degree of \(\Phi\) is the sum of these positive unit signs, precisely (2). This gives a computable exact local multiplicity via the genuine real nodal branches, without needing any general assertion about arbitrary complexification of an isolated real analytic zero.

## 3. Uniform perturbation bound, including possible other complex degeneracies

Fix this one closed complex polydisk \(B\). The continuous \(\Phi\) has positive distance from zero on \(\partial B\). Thus for any pair \(\Phi'=(u',v')\) holomorphic on a neighborhood of \(B\) and uniformly sufficiently close to \(\Phi\) there, the straight homotopy of complex pair maps (viewed as real maps into \(\mathbb R^4\)) avoids boundary zero. In particular its actual complex-oriented real degree is also \(\mu_z\).

Suppose \(\Phi'\) takes real values on the real slice and has a real common zero there with nonsingular real \(2\times2\) Jacobian. Its complex Jacobian entries at that real point agree with the indicated real derivatives, because both coordinate derivatives of the holomorphic functions agree with their actual real directional derivatives there, and those are real. Consequently its complex determinant is nonzero. The point is a nondegenerate zero of the real four-dimensional map, with positive local degree one. To bound the number of these particular zeros it is not necessary to assume every other zero in \(B\) is nondegenerate, or to use the theorem excluding compact positive-dimensional complex analytic subsets.

Indeed take any finite list of such distinct real transverse zeros. Around each choose a disjoint sufficiently small actual complex coordinate neighborhood in the interior of \(B\) on which \(\Phi'\) is a holomorphic local diffeomorphism, by its nonsingular complex derivative. For all sufficiently small complex target values \(q\in\mathbb C^2\), one simple zero of \(\Phi'-q\) persists in each of these chosen neighborhoods, by the ordinary inverse function theorem. Choose such a \(q\) that is a regular value of \(\Phi'\) on the whole interior of \(B\); this is possible by the ordinary real Sard theorem in dimension four for the smooth holomorphic map, whose critical values have measure zero. Also take \(q\) so small that there is no boundary zero throughout the straight subtraction of \(q\), by the same positive boundary distance. All zeros of \(\Phi'-q\) in the interior are now isolated regular zeros and form a compact subset away from the boundary, hence there are finitely many. Their ordinary real local degree signs are all \(+1\) because the map is holomorphic with invertible complex derivative. Therefore their count equals its degree \(\mu_z\). It is at least the size of the arbitrary finite chosen list. This proves (3) for the total possible number of real transverse zeros even if an unrelated singular zero set occurs elsewhere for the unshifted complex pair map \(\Phi'\).

By the actual uniform holomorphic convergence @08:19:04.825542Z, choose the polydisk \(B\) above wholly inside the common complex extension neighborhood for the genuine actual matching late graph differences. For all sufficiently late orders they meet the indicated uniform boundary-closeness bound, and real constant offsets tending to zero in the height functions retain it. A holomorphic map only given on the open fixed extension neighborhood is restricted to \(B\) with a genuine larger margin, so all degree and regular value statements concern ordinary smooth maps near the chosen closed domain. Its real base cut is a small rectangle; the real \(\Phi\) has its one isolated zero there and is nonzero on its real boundary, so its actual local real degree \(d_z\) is exactly the degree of @07:53:52.637209Z in this orientation. For any actual late real transverse perturbation throughout this real chart its local real degree remains \(d_z\), hence its actual transverse point count is at least \(|d_z|\) and congruent to \(d_z\) modulo two, while the independently computed complex degree supplies the upper bound (3). Reversing arbitrary chart orientations changes the real signed degree only by a sign; the positive complex orientation used in (2) is fixed by the chosen complex coordinates.

This is a genuine local complex multiplicity and controlled perturbation bound for an actual isolated contact-limit triple. Its key geometric hypothesis is the all-real distinct projective tangent lines of the actual pair difference, which is supplied by the actual elliptic minimal graph leading term, not true for arbitrary real analytic functions with isolated real common zero. The result does not yet impose the local analytic constant shifts by a genuine compatible upper-sphere perturbation or control generic triples in any other chart. QED.
