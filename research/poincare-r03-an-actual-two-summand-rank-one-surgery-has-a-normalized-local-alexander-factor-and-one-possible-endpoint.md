# An actual two-summand rank-one surgery has a normalized local Alexander factor and one possible endpoint

Supply a genuine preferred integral surgery \(Y_{\pm pq}(K)=N_p\#N_q\) on an actual knot in an oriented integral homology sphere of framed instanton rank one, with coprime orders \(p>q>1\). Both actual rational homology sphere summands have their respective **supplied** framed rank \(p,q\). Let \(D\) be the genuine normalized symmetric Alexander polynomial of \(K\), \(T_{\rm sym}\) the symmetric augmentation-one normalization of
\[
                      \frac{(1-t^{pq})(1-t)}{(1-t^p)(1-t^q)},
\]
and \(B=D/T_{\rm sym}\) the actual centered integral quotient. Then there is a unique genuine local Laurent polynomial \(P(x)\) determined by the actual two pure registers, with \(P(1)=1\), \(P(x)=P(x^{-1})\), nonzero coefficients alternating in \(+1,-1,\ldots,+1\), and
\[
                     \deg P\ \le\ \left\lfloor
                                  \frac{\lceil p/q\rceil}{2}\right\rfloor .
\]
It is one exactly when the actual larger port is flat. The pure values are \(B(\zeta)=P(\zeta^q)\) at every \(\zeta^p=1\) and \(B(\xi)=1\) at every \(\xi^q=1\). The full actual quotient is
\[
 B(t)=
  \begin{cases}
     P(t^q), & pq\text{ even},\\[2mm]
     P(t^q)+\eta\,t^{-(p+q)/2}(t^p-1)(t^q-1),\quad\eta\in\{0,1\},
            & pq\text{ odd}.
  \end{cases}
\]
Thus the possible local factors at any bounded order ratio come from a finite set of normalized alternating polynomials. No lens recognition, geometric satellite factorization, realization of a candidate, or claim about a general filling is part of this statement.

## 1. The actual local bracket and its central reflection

The [actual arbitrary two-summand binary proof](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md#1-the-pure-flat-port-does-not-use-a-lens-model) gives the genuine CRT array \(R_i+S_j-\lfloor i/p+j/q\rfloor\) and the genuine pure \(p\)-bracket \(1+(1-x)\sum_{i=0}^{p-1} R_i x^i\bmod x^p-1\) in coordinate \(x=\zeta^q\). Its coefficients are the actual pure register up to cyclic shift and this genuine unit change of index. The [actual nonflat port size argument, §1](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md#1-the-only-possible-short-grid-reversal) shows that the actual smaller \(q\)-port must be flat.

An integral cyclic coefficient vector whose complex values at every root have modulus one has precisely one coefficient of absolute value one: this is finite Fourier Parseval. Augmentation one makes that coefficient \(+1\). Symmetry of a signed Laurent polynomial forces this single index to be fixed by reflection, and it cannot be the nonzero half-turn index in even order. Indeed the coefficients at that index, from the actual symmetric Laurent polynomial, pair their distinct nonzero exponents \(h,-h\) and have even sum. Thus the actual flat \(q\)-register is exactly one. If the \(p\)-port is also flat the same proof gives \(P=1\).

Otherwise \(R\) is not nondecreasing, and \(S\) is a nondecreasing step. The [exact genuine first-difference padding and wrap](poincare-r03-a-genuine-nonflat-port-below-three-times-the-other-order-always-has-the-centered-trefoil-register.md#1-the-genuine-bracket-is-a-padded-first-difference-including-the-wrap) hold at any order ratio: the argument identifying the padded zero and one, and the \(J=1\) correction at the cyclic index zero, does not use a bound of three. The exact ambiguous interval has width \(p/q\), hence at most
\[
                               \ell=\lceil p/q\rceil
\]
integer positions; the same holds for the constant-zero step. The supported coefficients are a list of alternating plus and minus signs, starting and ending plus, from actual first differences of that padded binary interval. Their span in cyclic \(x\)-indices is at most \(\ell\); there is no collision since \(\ell\le(p+1)/2<p\). There are an odd number of nonzero coefficients, at least three in the nonflat case.

In the three-coefficient case the unique minus is fixed by reflection. Both plus indices must be exchanged: there are at most two fixed indices in total and one is already the distinct minus. In the genuine \(x\)-coordinate the two interval arm lengths on either side of the minus then agree modulo \(p\) and hence as integers, being positive with sum at most \(\ell<p\). Their common length is at most \(\lfloor\ell/2\rfloor\).

If at least five coefficients are nonzero, the largest gap **within** their actual span is at most \(\ell-3\), as at least three other consecutive supported gaps each contribute at least one. The outside gap has length at least \(p-\ell\ge\ell-1\), strictly greater. Work in the genuine \(x\)-index, where the symmetry induced by the actual centered \(t\)-reflection is still a reflection after the shift and unit scaling. It preserves that unique outside gap and reverses the remaining linear span. The number of supported indices is odd, so the middle of the span is an actual integer index with nonzero coefficient. All pairs of symmetric exponents have distance at most \(\lfloor \ell/2\rfloor\) from it.

In both cases that middle coefficient is odd. Its actual \(t\)-residue must be zero, by the same half-turn parity if \(p\) is even. After reindexing by \(x=\zeta^q\), with this center fixed, the coefficients are exactly a genuine normalized symmetric alternating \(P(x)\) of the asserted degree. Its support has width less than \(p\), so the pure values determine it uniquely in this window. Conversely within this window Parseval would force a flat \(P\) to have just one nonzero coefficient, hence \(P=1\). This proves the exact local assertion without reading arbitrary cyclic shifts as genuine symmetry.

## 2. Exact integral CRT recovery in the true imposed degree window

Set \(c=\lfloor(p+q)/2\rfloor\). The actual rank-one polynomial span and the degree of \(T_{\rm sym}\) give the genuine Laurent degree bound \(c\) on \(B\), as in the [actual centered CRT argument, §2](poincare-r03-an-actual-nonflat-rank-one-port-is-larger-and-nearby-orders-fix-its-centered-alexander-quotient.md#2-the-actual-centering-removes-both-phases-at-once). The just-proved local bound also gives
\[
                     2q\deg P\le q\lceil p/q\rceil\le p+q-1 ,
\]
the last inequality using \((p,q)=1\) and \(q>1\). Consequently \(P(t^q)\) lies within the allowed symmetric window and has augmentation one. Its pure \(p\)-residue is exactly the actual residue of \(B\), and its pure \(q\)-residue is one, again exactly the actual residue. The polynomial \(G=t^c(B-P(t^q))\) is integral and reciprocal with respect to degree \(2c\), and is divisible by
\[
                                J=\frac{(t^p-1)(t^q-1)}{t-1},
\]
the monic least common multiple of the two true cyclic moduli. It is skew reciprocal of degree \(p+q-1\). If \(pq\) is even, \(2c=p+q-1\), and reciprocity excludes a nonzero constant multiple of \(J\). If both orders are odd, \(2c=p+q\), and comparing the reciprocal of \((u t+v)J\) with itself gives \(v=-u\). The only possible difference is the centered integral multiple of \((t^p-1)(t^q-1)\) stated above. If it is nonzero, its signed coefficient is the leading coefficient of the full normalized actual Alexander polynomial after multiplying by the monic \(T_{\rm sym}\), because \(2q\deg P\le p+q-1<2c\). The actual alternating polynomial has leading coefficient \(+1\), so this difference has \(\eta=1\). This proves the full actual formula in both parities.