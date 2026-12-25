# An actual finite noncyclic low-genus norm-one larger prime has only two short nonflat Alexander registers

Supply a genuine rank-minimal preferred integer surgery \(Y_{\epsilon pq}(K)\) in a framed-rank-one integral homology sphere. Assume its actual prime decomposition has exactly two nonunit orders \(p>q>1\), where \(p<5q\), with any genuine order-one factors allowed. Write \(M_p\) for the actual larger prime. Suppose it has a supplied genuine Heegaard splitting of genus at most two, its actual fundamental group is finite **noncyclic**, and its actual abelian cover is an integral homology sphere (equivalently the actual normalized local polynomial has absolute resultant one, as in the genuine cover theorem). Then \((p,30)=1\); its actual nonflat local polynomial \(P\) and genuine marked regular fibre class \(h\,u_p\) in the actual spherical prime, with \(u_p\) the genuine projected old meridian of the original surgery, satisfy exactly the following necessary alternatives:
\[
\begin{array}{c|c|c}
P(x)& \text{true regular fibre class }h\bmod p&
                                   \text{necessary congruence/orders}\\ \hline
x+x^{-1}-1 &\pm6q &6q\equiv\pm5\bmod p\\
x^2-x+1-x^{-1}+x^{-2}&\pm10q&
                     10q=3p+3\delta,\quad
                       q=3n,\ p=10n-\delta,\quad\delta=\pm1 .
\end{array}
\]
The actual three-term degree-two register \(x^2+x^{-2}-1\) is impossible. These are necessary arithmetic and true peripheral conclusions, not a realization or complete knot-type classification. The true smaller prime need not have a supplied low-genus splitting for this arithmetic result.

## 1. The actual genuine torsion identity for this noncyclic prime

The actual [larger-prime norm theorem](poincare-r03-an-actual-larger-surgery-prime-has-an-exact-abelian-cover-alexander-resultant-and-group-rank-bound.md) and the actual finite group classification give \(\pi_1(M_p)=2I\times C_p\) and \((p,30)=1\). The genuine supplied genus-at-most-two splitting and finite group give the actual free spherical linear action. Section 1 of [the actual finite low-genus flat prime veto](poincare-r03-a-genuine-finite-low-genus-flat-larger-prime-in-rank-minimal-surgery-must-be-a-lens.md#1-the-actual-noncyclic-group-would-have-a-genuine-three-cone-spherical-fibration) constructs its true Hopf Seifert model with sphere base and exceptional orders \(2,3,5\) from that actual action. That construction uses the integral abelian-cover hypothesis and ensuing abstract group, not pure flatness beyond obtaining that cover; here the cover hypothesis is supplied directly. In that model the real regular fibre is a unit \(h\) in \(H_1(M_p)=C_p\) relative to the genuine projected old meridian; each genuine exceptional core represents \(h/a\) for its order \(a\). The actual torsion product computation at the start of its §2 therefore gives, without using flatness,
\[
              |\tau(M_p,\chi_\zeta)|
              =\frac{|1-\zeta^h|}
                {|1-\zeta^{h/2}|\,|1-\zeta^{h/3}|\,|1-\zeta^{h/5}|}
\tag{1}
\]
at every nontrivial \(p\)-th root \(\zeta\) on the actual reference meridian. Independently the genuine cover-resultant theorem gives the actual surgery torsion
\[
              |\tau(M_p,\chi_\zeta)|
                 =\frac{|P(\zeta^q)|}
                         {|1-\zeta|\,|1-\zeta^q|}.
\tag{2}
\]
The actual integral cover premise makes all these nontrivial complexes acyclic; either formula also proves this directly under its own hypotheses. Thus (1) and (2) are genuine same-character equalities, not comparisons of arbitrary eigenvalue phases.

The actual normalized-local-factor degree bound for \(p<5q\) is \(\deg P\le\lfloor\lceil p/q\rceil/2\rfloor\le2\), its coefficients symmetric, alternating nonzero signs, and augmentation one. It follows that its only four possibilities are
\[
 1,\qquad x+x^{-1}-1,\qquad x^2+x^{-2}-1,\qquad
                           x^2-x+1-x^{-1}+x^{-2}.
\]
Indeed a normalized symmetric alternating support with maximum exponent two has its center nonzero by augmentation and odd number of nonzero terms; if maximum exponent is two either both exponents \(\pm1\) appear or neither does. In the degree-two cases the same sharp bound forces \(p>3q\). The \(P=1\) case is excluded by the actual flat prime veto. Since \((p,30)=1\), all of the denominator and numerator exponents used below are units, and in particular \(p\ge7\).

## 2. Exact pure-character recovery, with the degree-two three-term row excluded

For the degree-one polynomial \(P(x)=x^{-1}\Phi_6(x)\), use the genuine absolute binomial evaluation
\[
            |P(\zeta^q)|=\frac{|1-\zeta^{6q}|\,|1-\zeta^q|}
                                      {|1-\zeta^{2q}|\,|1-\zeta^{3q}|}.
\]
Equate (1)--(2), clear the true denominators, square, and apply the all-roots Franz lemma as in the actual flat noncyclic veto. In signed unit residue classes modulo \(p\) this gives
\[
             \{[h],[1],[2q],[3q]\}=
                         \{[6q],[h/2],[h/3],[h/5]\}.
\]
Here \([r]\) denotes a residue up to sign. The matching of \([h]\) with any of its own divided classes on the right is impossible because \(p\) would divide \(a\pm1\) for \(a=2,3,5\), while \(p\ge7\). Thus \(h=\pm6q\), and canceling \([2q],[3q]\) forces \([1]=[6q/5]\). This is the first row. All multiplicity cancellations are valid even if signed residues happen to coincide.

For \(P(x)=x^{-2}\Phi_{10}(x)\) the same calculation has the binomial exponents \(10q,q,2q,5q\). The equality is
\[
             \{[h],[1],[2q],[5q]\}=
                         \{[10q],[h/2],[h/3],[h/5]\}.
\]
Again \(h=\pm10q\); cancel \([2q],[5q]\) to get \([1]=[10q/3]\), so \(10q=c p+3\delta\) with integer \(c\) and \(\delta=\pm1\). The actual degree bound gives \(3q<p<5q\). In this range \(p<10q-3\) and \(4p>10q+3\) (use \(q\ge2\) and \(p>3q\)), so \(c=2\) or \(3\). Since \(p\) is odd and \(10q-3\delta\) odd, \(c=3\). It follows \(q=3n\), \(p=10n-\delta\) with \(n\ge1\), as asserted.

It remains the degree-two three-term register \(P(x)=x^2+x^{-2}-1\). It is the same degree-one binomial identity with \(x\) replaced by \(x^2\), so (1)--(2) now give the exact signed multiset
\[
       \{[h],[1],[q],[6q],[4q]\}
              =\{[12q],[2q],[h/2],[h/3],[h/5]\}.
\tag{3}
\]
As before \([h]\) cannot match one of its own divided classes, so \(h=\pm12q\) or \(h=\pm2q\). If the first holds, cancel the corresponding \([12q]\) and the two classes \([6q],[4q]\) against \([h/2],[h/3]\). This gives
\[
                            \{[1],[q]\}=\{[2q],[12q/5]\}.
\]
But \(q\) cannot equal \(\pm2q\bmod p\), since \(p\ge7\) and \(q\) is a unit. Thus \([1]=[2q]\), hence \(q=(p\pm1)/2\) in its actual integer range \(0<q<p\), contradicting \(p>3q\). In fact this alternative also forces \(p\mid 12\pm5\), but no additional restriction is needed.

If \(h=\pm2q\), cancel \([2q]\) and \([q]=[h/2]\) in (3), leaving
\[
                    \{[1],[6q],[4q]\}
                               =\{[12q],[2q/3],[2q/5]\}.
\]
To match the class \([6q]\), the first possibility would require \(p\mid 12\pm6\), excluded by \((p,30)=1\); the second would require \(p\mid18\pm2\), excluded by the same condition; and the third would require \(p\mid30\pm2\), so \(p=7\) since \((p,30)=1\). Modulo seven, \([6q]=[q]\), \([4q]=[3q]\), while \(\{[12q],[2q/3],[2q/5]\}=\{[2q],[3q],[q]\}\). Cancel these two classes to get \([1]=[2q]\), again contradicting \(p>3q\). This includes the possibility that the original two choices for \([h]\) in (3) coincide: both alternatives have been excluded without treating their residues as distinct.

In each use of Franz above the integer exponents are units, the signed count difference is symmetric and sums to zero, and the squared cross-multiplied absolute products agree for **all** nonidentity \(p\)-th roots, including proper-order roots. Thus the genuine full-root lemma applies regardless of whether \(p\) is prime. The algebra produces the displayed two marked alternatives but no sufficiency or occurrence of the given actual topology.