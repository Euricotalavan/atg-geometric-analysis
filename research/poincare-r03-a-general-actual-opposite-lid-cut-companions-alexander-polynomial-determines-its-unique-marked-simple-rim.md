# A general actual opposite-lid cut companion's Alexander polynomial determines its unique marked simple rim

Fix the actual parent \(P(p,q)\), actual four-holed \(S\), actual pairing of the four rim lips, and actual square triod of the [general finite Fox roster](poincare-r03-the-alexander-polynomial-of-a-general-actual-opposite-lid-cut-companion-gives-an-exact-roster-of-at-most-p-marked-simple-rims.md). Thus \(p\ge2\), \(0<q<p\), \(\gcd(q,p)=\gcd(q-1,p)=1\), so \(p\) is odd. For a genuine simple essential paired \(c\subset S\), keep the actual cut companion \(X_c=R[c]\) in the common meridional direction \(x\mapsto p,\ y\mapsto1-q\). Its Alexander polynomial up to Laurent unit determines the actual unoriented marked simple rim. In particular the general finite roster has at most one member. The proof below also treats the exceptional \(q=p-1\) within this same square triod; the [earlier exceptional theorem](poincare-r03-the-alexander-polynomial-of-an-actual-exceptional-cut-companion-determines-its-marked-simple-rim.md) obtained that case using a different exact triod.

## 1. The true upper edge heights and the only possible phase shifts

Use the real lower loops \(a=x,\ a'=y^{-1}x^{-1}y\) and actual upper paired loop \(b_*=B^{-1}\) from the cited square-triod proof. Recall the upper straight line begins at the common based point \(v=(1-\delta,\epsilon)\), with \(0<\eta=\delta+q\epsilon/p<1/p\). Number the positive \(y\)-edges of the actual \(B\)-word by \(j=1,\ldots,p\) in the order read from \(v\). At the \(j\)-th edge (crossing \(y=j\)) its coordinate \(x\) is \(1+qj/p-\eta\). The number of earlier \(x\)-edges is therefore \(\lceil qj/p\rceil\); this includes \(j=p\), when the fractional part of \(qj/p\) vanishes but the small displacement is negative. Let
\[
 t=T^p,\qquad r_j=(-qj\bmod p)\in\{0,\ldots,p-1\}.
\]
The contribution of this positive \(y\)-edge to \(\partial_y B\) has exponent
\[
 E_j=p\lceil qj/p\rceil+(1-q)(j-1)=q-1+j+r_j .
\]
Here the \(p\)-th edge represents the index \(0\) when indices are taken modulo \(p\). The corresponding monomial of \(U=\partial_y(b_*)_R=-t^{-1}\partial_y B\) is \(U_j=-T^{E_j-p}\). Its residue label is \((q-1)(1-j)\bmod p\), a bijective label of the \(p\) indices. The only lower column \(L=\partial_y(a')_R=-T^{q-1}(1-t^{-1})\) is in the very residue labelled \(j=0\). These heights are for the actual \(B\) based at the common old access, so shifting it separately by a different triod path would not be valid here.

For two actual paired curves with the same Alexander polynomial let \(F_1,F_2\) be their actual evaluated \(y\)-derivatives in \(R\), and write \(D_i,E'_i\in\mathbb Z[t^{\pm1}]\) for their upper \(b_*\) and lower \(a'\) Fox columns on the old \(S\). Thus \(F_i=L E'_i+UD_i\), \(D_i(1)=\pm1\), and \(E'_i(1)=0\), from their actual paired pants homology. The [formal column proof of the roster](poincare-r03-the-alexander-polynomial-of-a-general-actual-opposite-lid-cut-companion-gives-an-exact-roster-of-at-most-p-marked-simple-rims.md#2-at-most-p-shifts-give-at-most-p-possible-genuine-lifted-slopes) gives \(F_2=\pm T^m F_1\) for some integer \(m\). If \(m\equiv0\bmod p\), the same formal recovery makes their complete three columns agree up to \(\pm t^k\), so their actual signed lifted torus classes agree up to sign at \(t=-1\), and the simple rims are the same.

Suppose instead \(m\not\equiv0\bmod p\), and let \(d\in\{1,\ldots,p-1\}\) solve \(m\equiv(1-q)d\bmod p\). Multiplication by \(T^m\) carries the residue with index \(j-d\) to index \(j\). On each residue indexed by \(j\notin\{0,d\}\) neither side has any lower column, so
\[
       -T^{E_j-p}D_2=\pm T^m(-T^{E_{j-d}-p})D_1 .
\]
Since \(D_1,D_2\) are nonzero and do not depend on the chosen residue, \(E_j-E_{j-d}\) must be constant on these \(p-2\) indices. Interpret \(j\) as one of \(1,\ldots,p-1\), \(j\ne d\); interpret \(j-d\) on the right as its positive residue modulo \(p\). Direct subtraction gives
\[
 E_j-E_{j-d}
   =d+r_d-p\bigl(\mathbf1_{\{j<d\}}
                         +\mathbf1_{\{r_{j-d}\ge p-r_d\}}\bigr).
\]
The first indicator sums to \(d-1\) over these indices. Since \(j-d\) runs over all nonzero residues except \(-d\), and \(r_{-d}=p-r_d\) is one of the \(r_d\) counted values for the second indicator, its sum is \(r_d-1\). Thus the integer in parentheses can be constant only in the following cases. If it is zero, \(d=r_d=1\), hence \(q\equiv-1\bmod p\). If it is two, \(d=r_d=p-1\), again giving \(q\equiv-1\). If it is one, \(d+r_d=p\), which gives \((q-1)d\equiv0\bmod p\), impossible by the actual coprimality. This proves uniqueness for every nonexceptional \(q\), with no numerical enumeration or trial cutoff.

## 2. The two exceptional phases violate the actual paired exponent

It remains to treat \(q=p-1\) and \(d=1\) or \(p-1\). Swap the two actual curves if needed to reduce to \(d=1\), and normalize the common \(\pm t^k\) factor on the second formal column, so \(F_2=T^2 F_1\). This normalization preserves the true assertions \(D_i(1)=\pm1,\ E'_i(1)=0\). Here \(r_j=j\) for \(1\le j<p\), so exactly
\[
        U_j=-T^{2j-2}\ (1\le j<p),\qquad
        U_0=-T^{p-2},\qquad L=U_0(1-t^{-1}).
\]
Comparing any index \(j\notin\{0,1\}\) gives \(D_2=D_1=:D\), because \(U_j=T^2U_{j-1}\). Such an index exists even at \(p=3\). At index \(j=1\), however, the left side is \(U_1D=-D\), while the right is
\[
                T^2U_0\bigl[D+(1-t^{-1})E'_1\bigr]
                   =-t\bigl[D+(1-t^{-1})E'_1\bigr].
\]
It follows that \((t-1)(D+E'_1)=0\). Since the ring is a domain, evaluating at \(t=1\) would give \(D(1)+E'_1(1)=0\). The actual paired pants give \(D(1)=\pm1,\ E'_1(1)=0\), a contradiction. Thus no nonzero residue shift survives for any actual chart.

In the sole remaining zero shift the common full-column rule and the genuine capped double-cover cycle lattice, as in the finite-roster theorem, give the identical unoriented simple slope in this old \(S\). This is an identification of the actual marked rim, not a recognition of an unmarked manifold or an assertion about exterior surgery outside this chart.
