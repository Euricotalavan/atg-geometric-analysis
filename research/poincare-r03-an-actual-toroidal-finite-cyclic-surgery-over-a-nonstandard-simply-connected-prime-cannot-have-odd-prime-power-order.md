# An actual toroidal finite cyclic surgery over a nonstandard simply connected prime cannot have odd prime-power order

**R600 — analytic primitive-character obstruction, including the three-primary winding-two row.** Supply an actual nonlocal toroidal knot exterior over an actual hypothetically nonstandard closed oriented simply connected prime \(Q\), with a genuine nonmeridional surgery whose full group is finite cyclic. Then its actual order \(p\) is not an odd prime power. The same holds when the supplied finite group is \(SU(2)\)-abelian, by the actual finite-group reduction to cyclic. This is about the actual toroidal genus descent to a *supplied genuine known lens summand*. It does not identify an arbitrary finite cyclic recipient with any lens, exclude arbitrary composite orders, or extend to an already-hyperbolic original exterior.

## 1. Actual linking mark and the primitive-character coefficient relation

Mirror the actual diagram to make its genuine integral coefficient \(p>0\). The [real torus-knot pocket theorem](poincare-r03-every-actual-pocket-removed-by-finite-cyclic-toroidal-genus-descent-is-a-positive-torus-knot-exterior-with-winding-at-least-two.md) for its actual last toroidal descent step supplies a genuine positive \(T(u,v)\) pocket, \(u,v\ge2\) coprime, and real winding \(r\ge2\). Put \(d=uv\), \(m=rd\). Then
\[
                  p=rm\pm1,\qquad
                  \text{actual final recipient}=L(p,r^2)\#H,
\]
with \(H\) an actual closed simply connected factor and with the convention of genuine positive \(p/r^2\) surgery on the independently known unknot. In particular \(p\ge23\) and \(\gcd(p,r)=1\). The actual last page genus \(g_*\) satisfies
\[
  \left\lceil (p+1)/4\right\rceil\le g_*,
  \qquad 2g_*\le p-4 .
\]
The first inequality is the genuine weighted-prong bound; the second is the strict original integral rank bound \(2g_{\rm old}\le p\) and genuine genus drop at least two. Its actual regularized Alexander polynomial \(P(t)=t^{g_*}\Delta(t)\) is a normalized monic reciprocal staircase: its nonzero coefficients alternate \(+1,-1,\dots,+1\), and \(P(0)=P(1)=1\).

The actual lens marking restricts the unit in the primitive torsion comparison. In the genuine final recipient, the actual surgery meridian has self-linking \(1/p\), in the same convention in which the actual unknot meridian giving \(L(p,r^2)\) has self-linking \(r^2/p\). This is the [ordinary rational surgery linking form, Lidman–Moore–Vazquez, §2.2, physical p.5](https://people.vcu.edu/~moorea14/docs/bandsurgery.pdf#page=5). The mark can also be seen directly in the true surgery tube: to bound \(p\) copies of its exterior meridian combine the genuine cap meridian disk at slope \(p\mu+b\lambda\) with \(b\) oppositely oriented Seifert surfaces for \(\lambda\); a parallel actual meridian intersects each surface once with the same sign. This gives \(b/p\) with the one uniform convention for both surgeries. The actual connected sum with the SC factor does not change the actual lens linking form, by using cycles and rational bounding chains in the punctured lens and its ordinary ball collar. Thus if the real oriented summand collapse sends the actual final surgery meridian to \(a\) times the unknot meridian, then \(a^2 r^2=1\pmod p\).

For a primitive \(p\)-th root \(\zeta\), apply the [actual simple-homotopy sphere-factor comparison and homology-sphere surgery torsion](poincare-r03-an-actual-genus-three-finite-cyclic-hyperbolic-surgery-residual-cannot-have-the-simple-homotopy-type-of-a-known-lens.md) at this single character. If the actual meridian character is \(\zeta\), the lens unknot meridian character is \(\zeta^{a^{-1}}\), with the inverse taken modulo \(p\). Write \(z=a^{-1}\), so the two actual lens torsion exponents can be taken as \(z\) and \(r^{-2}z\), up to signs absorbed into the allowed trivial unit. If \(p=\ell^s\) for an odd prime \(\ell\), the actual congruence \(z^2=r^2\pmod p\) forces \(z=\pm r\pmod p\): the factors \(z-r,z+r\) cannot both be divisible by \(\ell\) because \(2r\) is a unit. The lens torsion formula consequently gives
\[
             P(\zeta)\ \doteq\
             \frac{(\zeta-1)^2}{(\zeta^r-1)(\zeta^m-1)},
             \qquad m\equiv\pm r^{-1}\pmod p ,
\]
where \(\doteq\) permits a single \(\pm\zeta^j\) **at this primitive character only**. Here a negative exponent in either denominator changes only a trivial unit. No coherence across distinct nonprimitive characters is required.

We use the following exact interpretation of every such identity. Work in the integral cyclic coefficient ring \(\mathbb Z[t]/(t^p-1)\), representing elements by their \(p\) coefficients. If aligned cyclic vectors \(A,B\) have \(A(\zeta)=B(\zeta)\), their polynomial representatives differ by a multiple of the monic
\[
          \Phi_p(t)=1+t^h+\cdots+t^{(\ell-1)h},\qquad h=p/\ell .
\]
Both representatives have degree at most \(p-1\); division in \(\mathbb Z[t]\) shows that the quotient has degree at most \(h-1\). Thus their difference is constant on each residue class modulo \(h\) of the \(p\) coefficient slots. Alignment by changing Laurent shift only cyclically rotates the slots, so does not alter the actual coefficient bound or their cyclic sequence of signs.

## 2. Winding at least three: a single residue-class contradiction

For \(S_j(t)=1+t+\cdots+t^{j-1}\), the above torsion says \(P(\zeta)\doteq1/(S_r(\zeta)S_m(\zeta))\). The two real polynomial identities
\[
 S_r(t)S_m(t^r)=S_{rm}(t),\qquad
 S_m(t)S_r(t^m)=S_{rm}(t)
\]
identify that primitive value, up to trivial unit, with the value of \(B(t)=S_m(t^r)S_r(t^m)\): indeed \(S_{rm}(\zeta)=1\) if \(rm=p+1\) and \(-\zeta^{-1}\) if \(rm=p-1\). The actual \(P\) has degree \(<p\), so all coefficients of its cyclic representative and every shift lie in \(\{-1,0,1\}\). Align it with \(B\) allowing the one sign from torsion.

In coefficient coordinates obtained by multiplying indices by \(r^{-1}\pmod p\), the nonzero slots of \(B\) lie in the **single ordinary interval** from \(0\) to \((2r-1)d-1\), and its coefficients are the counts of \(i+dj\), \(0\le i<rd,\ 0\le j<r\). There is no wrap in these coordinates: for \(r\ge3\) the length \((2r-1)d\) is less than \(2p/3\), since \((2r^2-6r+3)d>2\). In particular one slot (take \(i+dj=(r-1)d\)) has coefficient exactly \(r\). Each residue class modulo \(h\) in these permuted coordinates has \(\ell\) equally spaced slots; an ordinary interval of length \(<p-h\le p\) cannot contain all its slots, since first to last differ by \(p-h\). As \(p-h\ge 2p/3\), the class containing the peak \(r\) also contains a zero coefficient of \(B\). Multiplication by \(r^{-1}\) preserves the residue-class partition because \(r\) is a unit modulo \(h\). The exact aligned coefficient relation from §1 then forces the two corresponding coefficients of the actual \(P\) to differ in absolute value by \(r\ge3\). This violates the actual staircase coefficient bound.

## 3. Winding two: ordinary interval support, including \(\ell=3\)

Here \(p=4d\pm1\). Let \(j_0=2d+1\) when \(p=4d+1\), and \(j_0=2d-1\) when \(p=4d-1\). It is odd and \(2j_0\equiv\pm1\pmod p\). In the actual primitive torsion identity we can therefore replace \(m\) by \(j_0\) up to exponent sign. Factoring \(\zeta^2-1=(\zeta-1)(\zeta+1)\) and \(\zeta^{2j_0}-1=(\zeta^{j_0}-1)(\zeta^{j_0}+1)\) gives the model
\[
        P(\zeta)\doteq B(\zeta),\qquad
        B(t)=\frac{1+t^{j_0}}{1+t}=1-t+\cdots+t^{j_0-1}.
\]
This model has its contiguous odd-length alternating support and \(B(1)=1\); neither an actual model knot nor any knot-type identification is used. Rotate \(P\) to align at \(\zeta\); write the aligned vector as \(A\) so \(A(\zeta)=\epsilon B(\zeta)\) with \(\epsilon=\pm1\). The actual coefficient sum of \(A\) is 1. The difference from \(\epsilon B\) is residue-wise constant as in §1, so its sum is divisible by \(\ell\). Thus \(\epsilon=+1\) because \(\ell\) is odd. Write the constants \(c_i\), \(0\le i<h\), with \(\sum_i c_i=0\).

If \(\ell\ge5\), each residue class has at least two consecutive \(h\)-spaced representatives in the actual contiguous support \([0,j_0-1]\) because \(j_0\ge (p-1)/2\ge2h\). Their coefficients are opposite (\(h\) odd). An integral constant added to both \(+1\) and \(-1\) while keeping them in \(\{-1,0,1\}\) must be zero. Hence every \(c_i=0\).

If \(\ell=3\), put \(b=j_0-h\), with \(0<b<h\). Residue classes \(0\le i<b\) have both nonzero opposite coefficients at \(i,i+h\) and again \(c_i=0\). In the remaining interval \(I=[b,h-1]\), the only original nonzero coefficient in that class is \((-1)^i\) at slot \(i\). Either \(c_i=0\) or \(c_i=-(-1)^i\). Let \(R\subset I\) be the actual indices of the latter changes: they erase slot \(i\) and insert the same sign \(c_i\) at each of \(i+h,i+2h\). The coefficient list from \(R\) in its increasing order appears as two uninterrupted identical sign lists among the nonzero entries of \(A\): once after the old last support in the middle block, once in the final block. The cyclic sequence of actual nonzero staircase coefficients in \(A\) has exactly one consecutive equal-sign pair (the \(+1,+1\) across the old cyclic wrap), because \(A\) is a cyclic rotation of normalized \(P\). Hence the sign list on \(R\) must alternate: any failure would produce two distinct equal-sign pairs. Since \(\sum_i c_i=0\), a nonempty \(R\) has even length, and its first and last signs would be opposite.

But the two actual cyclic vectors \(A\) and \(B\) have the **same reflection axis modulo \(p\)**. A cyclic rotation of the actual reciprocal \(P\) carries its axis to some \(k\) with \(\overline{A(\zeta)}=\zeta^{-k}A(\zeta)\), whereas \(B\) has axis \(j_0-1\). Their common primitive value is nonzero (the displayed ratio has neither denominator nor numerator zero at a primitive odd root). Equality at \(\zeta\) gives \(k=j_0-1\pmod p\). Thus their periodic difference has the same reflection, which on \(I\) is precisely \(i\mapsto j_0-1-i\); it exchanges the interval's endpoints and preserves parity since \(j_0\) is odd. This carries \(R\) to itself and forces its first and last signs equal. The contradiction with the nonempty even alternating list proves \(R=\varnothing\). All constants are therefore zero also in the three-primary case.

In either winding-two case \(P\) is a cyclic rotation of \(B\). The true support length \(j_0<p\) is contiguous. A wrapped rotation would occupy slot \(p-1\), forbidden by the actual degree bound \(2g_*\le p-4\). A nonwrapped rotation must start at zero because \(P(0)=1\). Hence \(P=B\) as an ordinary polynomial and \(g_*=(j_0-1)/2\). This equals \(d\) if \(p=4d+1\), or \(d-1\) if \(p=4d-1\). In both cases it is strictly below the actual lower bound \(\lceil(p+1)/4\rceil\). This completes the winding-two contradiction and the full analytic exclusion of odd prime-power order in the stated actual toroidal row. \(\square\)
