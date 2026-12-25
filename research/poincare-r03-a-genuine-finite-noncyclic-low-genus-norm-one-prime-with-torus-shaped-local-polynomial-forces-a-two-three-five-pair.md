# A genuine finite noncyclic low-genus norm-one prime with torus-shaped local polynomial forces a two-three-five pair

Supply the actual rank-minimal preferred integer surgery \(Y_{\epsilon pq}(K)\) in a genuine framed-rank-one integral homology sphere, with two actual nonunit prime orders \(p>q>1\) and any genuine order-one factors, as in [the actual larger-prime cover theorem](poincare-r03-an-actual-larger-surgery-prime-has-an-exact-abelian-cover-alexander-resultant-and-group-rank-bound.md). For the genuine larger prime \(M_p\), assume its actual finite group is noncyclic, its actual abelian cover is an integral homology sphere, and it has a **supplied genuine Heegaard splitting of genus at most two**. Suppose additionally its actual normalized local aggregate polynomial is of torus form
\[
            P(x)=T_{a,b,\rm sym}(x)
                       =x^{-(a-1)(b-1)/2}
                             \frac{(1-x)(1-x^{ab})}
                                  {(1-x^a)(1-x^b)},
                        \qquad a,b>1,\quad (a,b)=1 .
\]
This is a polynomial hypothesis, not an assumption of an actual companion torus knot. Then **without any bound on the ratio \(p/q\)** the polynomial's actual parameter pair must satisfy
\[
             \{a,b,r\}=\{2,3,5\},
             \qquad h=\pm abq \pmod p,
              \qquad abq\equiv\pm r\bmod p ,
\tag{1}
\]
where \(h\) is the actual regular-fibre class relative to the genuine projected old meridian generator of this true spherical larger prime. Thus the only torus-shaped nonconstant local factors in this actual finite noncyclic setting are precisely the centered torus polynomials of the pairs \(2,3\), \(2,5\), \(3,5\). No occurrence of a prescribed knot, or any topological satellite factorization, follows merely from (1).

## 1. A unit actual resultant forces coprimeness of the torus exponents

The actual finite group with integral abelian-cover hypothesis gives \(2I\times C_p\), \((p,30)=1\), by the genuine larger-cover theorem. The genuine low-genus splitting and the actual spherical Hopf construction in [the actual finite low-genus flat-prime theorem, §1](poincare-r03-a-genuine-finite-low-genus-flat-larger-prime-in-rank-minimal-surgery-must-be-a-lens.md#1-the-actual-noncyclic-group-would-have-a-genuine-three-cone-spherical-fibration) provide its actual sphere-base fibration with cones of orders \(2,3,5\), and its true regular-fibre unit \(h\bmod p\). Neither that part of the proof nor its actual Seifert torsion formula requires flatness once the genuine finite group and its integral abelian cover are available. We also have
\[
                       \left|\prod_{\zeta^p=1} P(\zeta)\right|=1
\]
by the actual cover-resultant theorem.

We claim \((p,ab)=1\). Indeed the ordinary torus polynomial \(x^{(a-1)(b-1)/2}P(x)\) has cyclotomic factors exactly
\[
                         \prod_{\substack{i\mid a,\ i>1\\
                                           j\mid b,\ j>1}}\Phi_{ij}(x),
\]
by expanding its genuine displayed binomial quotient into cyclotomic factors and using \((a,b)=1\). Centering does not affect the absolute resultant with \(x^p-1\). Each individual monic integer cyclotomic factor has integer resultant with this monic integer modulus, and their product is the actual absolute norm one. Consequently each of these integer resultants is nonzero of magnitude one.

If a prime \(\ell\) divides both \(a\) and \(p\), take any prime \(s\) dividing \(b\); \(\ell\ne s\). The factor \(\Phi_{\ell s}\) occurs. If \(s\mid p\), the modulus and this factor have a common root and its resultant is zero, impossible. Otherwise at every nontrivial \(\ell\)-th root \(\xi\) the actual binomial expression
\[
               \Phi_{\ell s}(x)
                   =\frac{(1-x)(1-x^{\ell s})}
                              {(1-x^\ell)(1-x^s)}
\]
has value of absolute magnitude \(s|1-\xi|/|1-\xi^s|\), by its limiting ratio at that root, while at \(1\) its value is one. Thus the absolute resultant with \(x^\ell-1\) is \(s^{\ell-1}>1\), since the \(s\)-power map permutes these nontrivial roots. This integer resultant divides the resultant with \(x^p-1\): the former modulus is a monic integer factor of the latter, and resultant multiplicativity with its other monic integer factor gives an integer product. This contradicts unit magnitude of the latter resultant. Interchanging \(a,b\) similarly excludes every common prime with \(b\). This proves coprimeness, not just the absence of a common full-order primitive root.

## 2. Genuine torsion and the exact finite small-order safeguards

At the actual nontrivial \(p\)-character \(u_p\mapsto\zeta\) of the original surgery the true Seifert formula from [the finite low-genus prime theorem, §2](poincare-r03-a-genuine-finite-low-genus-flat-larger-prime-in-rank-minimal-surgery-must-be-a-lens.md#2-the-actual-three-cone-torsion-contradicts-the-genuine-flat-pure-port) and the actual surgery formula from the abelian-cover theorem give
\[
  \frac{|1-\zeta^h|}
       {|1-\zeta^{h/2}|\,|1-\zeta^{h/3}|\,|1-\zeta^{h/5}|}
              =\frac{|P(\zeta^q)|}{|1-\zeta|\,|1-\zeta^q|}
              =\frac{|1-\zeta^{abq}|}
                          {|1-\zeta|\,|1-\zeta^{aq}|\,|1-\zeta^{bq}|}.
\]
The last equality uses the supplied actual normalized torus-factor polynomial and the coprimeness just proved. All exponents here are units, so we can apply the full-root Franz lemma after cross multiplication and squaring, exactly as in the [actual short noncyclic register proof](poincare-r03-an-actual-finite-noncyclic-low-genus-norm-one-larger-prime-has-only-two-short-nonflat-alexander-registers.md). It gives the actual signed multisets
\[
                   \{[h],[1],[aq],[bq]\}
                         =\{[abq],[h/2],[h/3],[h/5]\}.
\tag{2}
\]
Here \([z]\) denotes the unit residue up to sign modulo \(p\). As in that proof, \([h]\) cannot match a divided class from its own genuine fibre since it would force \(p\mid i-1\) or \(i+1\) for \(i=2,3,5\), impossible for \(p\ge7\). Hence \(h=\pm abq\). Cancel this class in (2) and divide the remaining signed residues by \(q\):
\[
                     \{[q^{-1}],[a],[b]\}
                              =\{[ab/2],[ab/3],[ab/5]\}.
\tag{3}
\]
Matching the entries \([a]\) and \([b]\) to two of the distinct **indices** \(i,j\) of the right-hand list (possible even if signed residue classes happen to coincide) now forces \(b\equiv\pm i\), \(a\equiv\pm j\bmod p\), with \(i,j\in\{2,3,5\}\). This uses their proven invertibility.

It remains to show the actual integers \(a,b\) are those small orders, rather than possibly much larger representatives. The true degree bound of the [genuine normalized local-factor theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md) gives
\[
      (a-1)(b-1)=2\deg P
                \le 2\left\lfloor\frac{\lceil p/q\rceil}{2}\right\rfloor
                \le\lceil p/q\rceil
                \le(p+1)/2
\tag{4}
\]
since \(p\) is odd and \(q\ge2\). In particular \(a,b\le(p+3)/2\). For \(p\ge17\) this is less than \(p-5\), so their signed residue matches to \(2,3,5\) can only be the actual positive integers \(2,3,5\). The only remaining possible \(p\ge7\) coprime to 30 are \(7,11,13\). Without loss sort \(2\le a<b\) (coprimeness excludes equality). For \(p=7\), (4) gives product at most four, so the only possible pairs are \((2,3),(2,5)\). For \(p=11\), the product is at most six, yielding \((2,3),(2,5),(2,7),(3,4)\); the last two are excluded because seven and four are not signed matches of \(2,3,5\) modulo eleven. For \(p=13\) the product is at most seven with the same candidate list; again seven and four are not in the signed set \(\{2,3,5,8,10,11\}\) modulo thirteen. These are all small cases, including any coincident signed cone classes.

Therefore \(a,b\) are distinct actual members of \(\{2,3,5\}\). With \(r\) its remaining actual member, cancel \([ab/a]=[b]\) and \([ab/b]=[a]\) in (3), using these genuine indices (independent of any congruence ambiguity). What remains is \([q^{-1}]=[ab/r]\), equivalent to \(abq\equiv\pm r\bmod p\). This proves all of (1). The necessary conditions concern the actually supplied normalized polynomial and real prime; they impose neither a geometric torus-knot companion nor general recognition of a rank-one original from its invariants.