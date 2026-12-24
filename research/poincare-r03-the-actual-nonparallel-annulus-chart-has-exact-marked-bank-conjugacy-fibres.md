# The actual nonparallel-annulus chart has exact marked bank-conjugacy fibres

Keep the actual genus-two bank, nonparallel annulus, boundary-compressed meridian \(E\), true four-holed interface \(S\), and marked pillowcase/bank basis of [the root-free interior atlas](poincare-r03-every-actual-nonmeridional-interior-rim-of-a-nonparallel-annulus-chart-is-root-free-at-distance-two.md). Let two essential nonperipheral simple curves in \(S\), neither the actual \(\partial E\)-class, have represented primitive directions \((p,n),(p',n')\), with \(n,n'>0\). Their actual bank conjugacy classes **up to inversion** agree if and only if
\[
                      n=n',\qquad p'\equiv\pm p\pmod{2n}.
\]
Thus there are exactly \(\varphi(n)\) different unoriented bank words at \(2n\) actual divider contacts for \(n>1\), and exactly two at \(n=1\). The infinitely many different marked slopes in each arithmetic progression need not be isotopic on the old four-holed level. This result reads their words in the **same actual bank**, not in a newly chosen basis per curve, and it does not compare opposite-bank words.

## 1. The cyclic transitions recover the residue

Use the actual oriented word from the atlas, with one fixed sign \(s_0\) and \(s_1\) on the two labelled pants:
\[
       W=\prod_{\ell=0}^{n-1}
                   k^{m s_0\varepsilon_{2\ell}}\,
                   t\,k^{m s_1\varepsilon_{2\ell+1}}\,t^{-1},
 \qquad
 \varepsilon_j=
 \begin{cases}
       +1,& (u+jp)\bmod2n<n,\\
       -1,& (u+jp)\bmod2n\ge n.
 \end{cases}
\]
The real actual winding \(m\ne0\) is unchanged for both curves. Cyclically reduced free-product conjugacy preserves the number of \(t\)-syllables, so the old \(n\) is read before any comparison of signs. Compare the \(k\)-syllables by identifying the parity \(j\) from the **following** \(t\)-sign \((-1)^j\); a rotation identifying two oriented normal forms then preserves parity. For inversion, the \(k\)-syllable at old index \(i\) becomes the negative of that syllable and is followed by the inverse of the old \(t\)-syllable preceding it. That sign is \(-(-1)^{i-1}=(-1)^i\). Thus inversion reverses the order, reverses all \(k\)-signs, and still preserves the parity label. Dividing by the original same \(m s_j\) cancels the fixed physical pant signs. In particular the number \(C\) of cyclic adjacent changes in the resulting \(2n\)-sequence \(\varepsilon\) is an invariant of the unoriented conjugacy class in the original bank.

Put \(r=p\bmod 2n\) in \([0,2n)\). For \(p\) odd, its cyclic orbit visits all residues, and \(C\) is the size of the symmetric difference of the half-interval \(\{0,\ldots,n-1\}\) with its translation by \(r\). This size is \(2\min(r,2n-r)\), by counting the lost and gained strips on the two ends. For \(p\) even, \(n\) is odd and the orbit visits its parity coset twice. Use the natural cyclic order of that coset, of length \(n\), where the shift is \(r/2\). The positive half becomes a consecutive interval of size \((n+1)/2\) or \((n-1)/2\). Its symmetric difference with the shifted interval has size \(2\min(r/2,n-r/2)\): the shorter shift is at most \((n-1)/2\), so it is no longer than either the interval or its complement. Counting the twice-visited orbit gives the same
\[
                          C=2\min(r,2n-r).
\]
At \(n=1\) the even case has \(r=0\) and constant signs, hence gives zero as stated; the odd case gives two. As usual a negative numerator enters only by its least residue. Thus the actual unoriented word recovers \(r\) up to sign.

## 2. Exact converse, and what is not identified

If \(p'\equiv p\pmod{2n}\), choose the same legal phase \(u\) for both actual straight representatives. The displayed true word then agrees at every syllable. If \(p'\equiv -p\pmod{2n}\), choose instead
\[
                            u'\equiv u+(2n-2)p+n\pmod{2n}.
\]
Every integral phase modulo \(2n\) is legal, by choosing \(2n x'_0\) in its open unit interval. The sign sequence is then
\[
                           \varepsilon'_j=-\varepsilon_{2n-2-j},
\]
with subscripts modulo \(2n\), since adding \(n\) exchanges the two half-residue intervals. This is precisely a cyclic reading of the inverse bank word starting at the old even-indexed \(k\)-syllable \(2n-2\), as shown by the following-\(t\) calculation. The actual fixed pant signs agree with those of the inverse under this reading. The arbitrary phase choice only chooses a representative of the same actual marked curve class; all such legal parallel lifts give its prescribed slope by the four-punctured-sphere classification.

There are \(2\varphi(n)\) residues \(p\bmod 2n\) with \(\gcd(p,n)=1\). If \(n>1\), neither of the two sign-fixed residues \(0,n\) is allowed, so quotienting by sign gives \(\varphi(n)\). If \(n=1\), the two residues are both allowed and sign-fixed. The repeated classes \(p+2kn\) are already explained geometrically by the actual divider meridian: a twist along it lifts to twists around its two horizontal covers, producing a change by \(2n\) up to the convention, and its true disk twist extends over \(H\) and acts trivially on the filled bank group. The further sign ambiguity above is an equality of unoriented conjugacy classes; nothing asserts that the opposite bank, or the whole original splitting, extends a geometric reflection. Nor does word equality substitute for an isotopy on the supplied old level.