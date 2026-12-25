# The actual injected nonunit opposite-lid comparison from the positive Poincaré sphere cannot have a lens opposite

Keep a supplied actual \(P(p,q)\) opposite-lid with its true genus-two cap, old four-holed \(S\) injected in the cap, actual restoring knot \(\rho\), and nonunit opposite charge \(N>1\). Suppose the actual original is independently identified with the oriented Poincaré sphere \(\mathcal P=\partial(-E_8)\) **when the actual marked alternate surgery coefficient is positive**. Then the actual opposite \(X_H\) is not a lens space. This theorem does not recognize a manifold from a finite or cyclic group, and does not identify the actual knot \(\rho\) with a knot in the standard sphere.

## 1. The actual endpoint and the normalized comparison polynomial

Assume for contradiction that the actual \(X_H\) is a lens space. The actual marked surgery is \(+\ell=pN\) on \(\rho\), and its true result is \(L(p,h)\#X_H\), two nontrivial lens spaces. The two supplied manifolds are L-spaces, so the [actual endpoint theorem](poincare-r03-two-l-space-sides-of-an-actual-injected-opposite-lid-force-the-minimal-odd-slope-and-a-homology-sphere-cover.md) gives odd \(p,N\ge3\), \(\gcd(p,N)=1\), \(\ell=2g(\rho)-1\), and the two true cap steps are units with unit sum. By the [signed reciprocal cap-step theorem, §§1–2](poincare-r03-the-actual-two-l-space-opposite-lid-endpoint-forces-a-reciprocal-cap-step-identity.md), the actual second block is \(G(y)=y^{-(N+1)/2}(y-1)\), with **positive** leading coefficient, and
\[
 s(1-s)=-\delta p\bmod N,\qquad F=1\ \Longrightarrow\ p=2\delta\bmod N .
\]
Here \(y=T^p\) and \(\delta\) is precisely the orientation of the actual lower marked R-lens used in the [signed charge theorem](poincare-r03-the-actual-general-opposite-lid-charge-has-a-signed-quadratic-linking-register.md), which gives \(N(q-1)^2=\delta q\bmod p\). There is one common \(\delta\), not a separate choice on the two sides.

Apply [Caudell, *On lens space surgeries from the Poincaré homology sphere*, arXiv:2308.15569v1, Theorem 1.7, physical p. 4 and proof p. 7](https://arxiv.org/pdf/2308.15569#page=4). Its \(\mathcal P\) is explicitly oriented as the boundary of the negative definite \(E_8\) plumbing on physical p. 1. Its hypothesis is this actual positive integer \(2g-1\) giving exactly two lens summands, not the strict \(>2g-1\) of its neighboring classification. It gives a comparator \(K_0\subset S^3\) with the same \(+\ell\) surgery target and
\[
 \Delta_\rho(T)-\Delta_{K_0}(T)
   = T^g+T^{-g}-T^{g-1}-T^{-(g-1)}
   = T^{-g}(T-1)(T^\ell-1),\quad g=g(\rho).
\]
In the true [two-column Alexander formula, §2](poincare-r03-the-actual-nonunit-opposite-lid-restoring-alexander-module-has-a-universal-torus-factor.md#2-the-true-determinant-retains-complementary-reciprocal-residue-blocks), the entire normalized second block is exactly that difference: with \(m=(p-1)/2\), its product with the centered universal torus factor is
\[
 T^{-m(N-1)}\frac{(T^{pN}-1)(T-1)}{(T^p-1)(T^N-1)}
 T^{Nm}(T^N-1)T^{-p(N+1)/2}(T^p-1)
 = T^{-g}(T-1)(T^\ell-1).
\]
Thus the comparator has the exact symmetrically normalized polynomial
\[
          \Delta_{K_0}(T)
         =\Delta_{T(p,N)}(T)\,Q_0(T^N)F(T^p).
\]
The first block of the true polynomial has degree strictly below \(g\), since the two leading residues are disjoint and only the second is leading. In particular, with \(d=\deg Q_0\ge0\) and \(f=\deg F\ge0\) denoting highest exponents of the symmetric normalized polynomials,
\[
                    N d+p f\le (p+N-2)/2 < pN ,
       \qquad f<N .
\]

## 2. The comparator can only be a cable of winding three

By [Greene, *L-space surgeries, genus bounds, and the cabling conjecture*, Theorem 1.5, physical p. 4](https://arxiv.org/pdf/1009.1130#page=4), the knot producing this actual sum of two lens spaces from \(S^3\) is either a torus knot or a cable of a nontrivial torus knot, with the indicated genuine integral reducing slope. The two orders of the resulting lens factors are the two torus or two cable parameters, equal up to interchange to \(p,N\) by prime decomposition. For a cable with positive winding \(a\) and other positive parameter \(b\), \(\{a,b\}=\{p,N\}\) and its companion is a torus knot \(T(r_0,s_0)\), with \(|r_0|,|s_0|\ge2\) and coprime. The genuine companion slope is \(b/a\); Greene's theorem gives \(|b-a r_0s_0|=1\), equivalently [Moser, Propositions 3.1–3.3, physical pp. 6–8](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-s.pdf#page=6) in the preferred positive surgery frame. Since \(a,b>0\) this forces \(r_0s_0>0\), so we write \(rs=|r_0s_0|\ge6\) and \(b=ars\pm1\). The comparison uses these parameters and the orientation-preserving surgery theorem, not a choice of an unmarked isomorphism between lens homology generators.

The real triod formula for \(Q_0\) gives \(Q_0=1\) precisely when \(q=2\) or \(2^{-1}\bmod p\). Indeed with \(r_j\equiv qj\bmod p\) in \([1,p]\), it is \(T^m\sum_{j=1}^{p}T^{j-r_j}/(1+\cdots+T^{p-1})\) in its own unscaled variable. The differences represent all residues once because \(q-1\) is a unit. Consequently \(Q_0=1\) exactly when \(|j-r_j|\le m\) for every \(j\). For \(q\ge m+2\) use \(j=1\) to disprove that condition. If \(3\le q\le m\), take \(j=\lfloor p/q\rfloor\ge2\), so \(r_j=qj\), and
\[
  2(q-1)j>q(j+1)-2\ge p-1
\]
by \((q-2)(j-1)>0\) and the integer definition of \(j\). The case \(q=2\) gives those differences within \([-m,m]\) directly; replacing \(q\) by its inverse swaps the two entries of each matched pair and negates the differences. Thus \(Q_0=1\) forces \(N=2\delta\bmod p\) by the signed R linking congruence, including \(p=3\).

If \(K_0\) is the torus knot then its polynomial is precisely the universal factor, and \(Q_0(T^N)F(T^p)=1\) forces \(Q_0=F=1\) (units with symmetric normalization and value one). This gives both \(N=2\delta\bmod p\) and \(p=2\delta\bmod N\). With \(L>S\ge3\) the two odd moduli, the second modulus comparison \(S=2\delta\bmod L\) requires \(\delta=-1\) and \(S=L-2\); the other then requires \(S\mid4\), impossible.

If \(K_0\) is a cable, the standard satellite Alexander formula (for instance [Gorsky–Hom, *Cable links and L-space surgeries*, Eq. (4.1), physical p. 13](https://ems.press/content/serial-article-files/36836#page=13)) gives
\[
                     Q_0(T^N) F(T^p)=\Delta_{T(r,s)}(T^a).
\]
For \(a=p\), the right side is supported in residue zero modulo \(p\); the distinct residues \(Nj\bmod p\) for all \(j\) in the support of \(Q_0\), which is contained in \([-m+1,m-1]\), force \(Q_0=1\) since \(F\ne0\). Hence \(b=N\equiv2\delta\bmod a\). For \(a=N\), compare residues modulo \(N\); multiplication by the nonzero \(Q_0(T^N)\) cannot eliminate a nonzero residue block of \(F(T^p)\). Since \(p\) is a unit modulo \(N\), \(F\) must be supported on multiples of \(N\), and \(f<N\) then gives \(F=1\). Hence \(b=p\equiv2\delta\bmod a\). In either case \(b=ars\pm1\) also implies \(b=\pm1\bmod a\). An odd \(a\ge3\) dividing \(2\delta\mp1\) must be \(3\). Thus \(b=3rs\pm1\ge17\), odd and coprime to \(3\).

## 3. The real directed cover excludes even the winding-three comparator

Use the two marked actual circulants of the [real packing estimate](poincare-r03-the-actual-nonunit-cover-has-an-exact-directed-cycle-packing-genus-bound-and-a-sharp-zero-step-veto.md): at modulus \(p\) their normalized moves are \(\{q,-1\}\), and at modulus \(N\) the moves are \(\{s,1-s\}\). All moves and their sums are units, and the endpoint implies \(NC_R+pC_H\ge pN\). The modulus-three pair must consist of two equal nonzero steps; its packing number is two. Therefore the actual modulus-\(b\) graph must pack at least \(b/3\) directed cycles. It has no loops or two-cycles, and its girth cannot be at least six, because \(\lfloor2b/6\rfloor<b/3\), as \(3\nmid b\).

For its two actual moves \(\alpha,\beta\), their signed quadratic satisfies
\[
           \frac{\alpha\beta}{(\alpha+\beta)^2}=-3\delta\bmod b .
\]
If the larger bank is H this is the exact cap congruence with \(p=3\); if it is R then it is \(-q/(q-1)^2=-\delta N\bmod p\) with \(N=3\). A directed simple cycle of length \(3,4,5\) cannot be pure since \(b\ge17\). The type counts at length four cannot be \((2,2)\) because the step sum is a unit at the odd modulus. The remaining unordered counts are \(\{(1,2),(1,3),(1,4),(2,3)\}\). In each case \(\gcd(i,j)=1\); the closing equation \(i\alpha+j\beta=0\) and the two units imply that \(i,j\) are both units modulo \(b\). A common unit rescaling then gives the two moves \(\{j,-i\}\), whose sum is also a unit. Substituting the four pairs gives, respectively,
\[
 b\mid (3\delta-2),\quad
 b\mid (12\delta-3),\quad
 b\mid (27\delta-4),\quad
 b\mid (3\delta-6).
\]
Only \(b=23,31\) survive \(b\ge17\), from length five with moves \(\{4,-1\}\) up to common rescaling. For \(b=23\), \(b=3rs\pm1\) would give \(rs=8\), impossible for two coprime integers at least two. Only \(31\) remains.

At \(b=31\) the genuine two-type graph now has steps \(+4,-1\). In a maximum packing the complement is balanced and hence can be exhausted by further cycles, so it suffices to bound a full edge decomposition. There are \(62\) edges with total integer charge \(4\cdot31-31=93\), where a cycle's charge is \(4A-B\) for \(A,B\) its two step counts. There are no cycles of length below five (their charge would be zero or a multiple of \(31\), neither possible for length below five). A positive-charge cycle has charge \(31k\) for \(k=1,2,3,4\), since \(A\le31\). Its length is \(5A-31k\), at least \(9,18,27,31\) respectively from \(A\ge\lceil31k/4\rceil\). In particular its length minus five is at least \(4k\). Other cycles have length minus five nonnegative. The positive indices sum to at least three by the total charge, so any full packing count \(C\) satisfies \(62-5C\ge12\), hence \(C\le10<31/3\). This contradicts the actual cover. Thus the positively oriented known Poincaré original cannot have the supplied actual lens opposite in this injected nonunit chart.