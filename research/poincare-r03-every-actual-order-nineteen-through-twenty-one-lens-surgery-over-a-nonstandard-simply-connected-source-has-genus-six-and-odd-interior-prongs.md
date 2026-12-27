# Every actual order nineteen through twenty-one lens surgery over a nonstandard simply connected source has genus six and odd interior prongs

**R615 — portable complete necessary roster in orders nineteen, twenty and twenty-one, not recognition or realization.** Let \(Q\) be an actual nonstandard closed simply connected oriented three-manifold. Suppose a genuine rational preferred Dehn surgery on an actual knot \(K\subset Q\) yields an actual lens space of order \(p=19,20,\) or \(21\). Then its carried coefficient is an integer of absolute value \(p\), the genuine hyperbolic exterior has connected fibre of genus **six**, and the following is its only actual polynomial and unoriented lens-space register:
\[
\begin{array}{c|c|c}
 p & \Delta_K(T),\quad U_j=T^j+T^{-j} & \text{unoriented lens type}\\ \hline
19 & -1+U_6-U_5+U_2 & L(19,16)\\
20 &  1+U_6-U_5+U_3-U_2 & L(20,9)\\
21 & -1+U_6-U_5+U_2 & L(21,16)
\end{array}
\]
The actual freely isotopic pseudo-Anosov monodromy must have odd interior prongs, in exactly the necessary orbit roster in §3. These polynomials match those of familiar torus knots but do not identify the actual hyperbolic exteriors or give examples of a nonstandard source.

## 1. Complete actual-genus bounds and the same signed cyclic test

The [actual structural lens range](poincare-r03-every-actual-lens-surgery-over-a-nonstandard-simply-connected-source-must-have-a-hyperbolic-fibred-exterior-and-integral-middle-range.md) and [the strict torsion-free lens lower bound](poincare-r03-an-actual-positive-genus-knot-in-an-integrally-rank-one-homology-sphere-has-two-torsion-in-its-unit-surgeries-and-a-strict-torsion-free-integral-l-space-threshold.md) give the genuine integral marking, hyperbolic fibred exterior, and \(2g\le p\le4g-2\). Thus \(6\le g\le9\) for \(p=19\) and \(6\le g\le10\) for \(p=20,21\). Since \(p>2g-1\), the actual lens dual inverse cap and genuine coherent HFK argument of [the portable low-order lens proof, §§1–2](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md) apply unchanged: those steps use \(p>2g-1\), not the value 18. In particular the true normalized polynomial has all nonzero coefficients \(\pm1\) alternating, with top terms \(T^g-T^{g-1}\). Thus choose an arbitrary subset of \(1,\dots,g-2\), adjoin \(g,g-1\), place alternating coefficients from \(+1\) down the positive exponents, duplicate by symmetry, and use the forced constant coefficient \((-1)^d\) for \(d\) positive exponents. This lists every actual possibility, without assuming any is realized.

Use the original meridian as \(T\) in the genuine cyclic quotient of order \(p\). The two actual core classes of any chosen real genus-one splitting of the lens are both generators. Modulo independent signs and exchange their exponents are an unordered pair of representatives \(i,j\). Use \(1,\ldots,9\) for \(19\), \(1,3,7,9\) for \(20\), and \(1,2,4,5,8,10\) for \(21\). The same genuine uniform multicharacter identity in the cited proof forces
\[
     \Delta_K(T)(T^i-1)(T^j-1)=\sigma T^u(T-1)^2
     \quad \text{in }\mathbb Z[T,T^{-1}]/(T^p-1).
\]
It includes all nontrivial characters at composite orders and the same single \((u,\sigma)\) across them. Checking both signs and all cyclic shifts therefore suffices.

## 2. Exact replay, hit phases and lens types

At \(p=19,g=6,7,8,9\), the support-pair counts are \(720,1440,2880,5760\), respectively. At \(p=20,g=6,7,8,9,10\) they are \(160,320,640,1280,2560\). At \(p=21,g=6,7,8,9,10\) they are \(336,672,1344,2688,5376\). Across all \(26176\) support-pair tests, checking every signed shift within each, the only hits are
\[
 \begin{array}{c|c|c|c}
 p&g&\text{positive exponent support}&(i,j,u,\sigma)\\ \hline
 19&6&(6,5,2)&(4,5,13,+1)\\
 20&6&(6,5,3,2)&(3,7,14,+1)\\
 21&6&(6,5,2)&(4,5,14,-1)
 \end{array}
\]

Here is a standalone deterministic replay using addition at all coincident cyclic residues (including the equal \(\pm 10\) residues for \(p=20,g=10\)).

~~~python
from math import gcd

for p in (19, 20, 21):
    U = [i for i in range(1, (p+1)//2) if gcd(i,p) == 1]
    targets = {}
    for u in range(p):
        for sign in (-1, 1):
            row = [0]*p
            for x,c in enumerate((sign,-2*sign,sign)):
                row[(u+x)%p] += c
            targets[tuple(row)] = (u,sign)
    for g in range(6,p//2+1):
        tests, hit = 0, []
        for mask in range(2**(g-2)):
            E = [g,g-1] + [e for e in range(g-2,0,-1)
                            if (mask >> (e-1)) & 1]
            b = [0]*p
            b[0] = (-1)**len(E)
            for k,e in enumerate(E):
                b[e%p] += (-1)**k
                b[-e%p] += (-1)**k
            for ii,i in enumerate(U):
                for j in U[ii:]:
                    tests += 1
                    D = tuple(b[a]-b[(a-i)%p]-b[(a-j)%p]
                              +b[(a-i-j)%p] for a in range(p))
                    if D in targets:
                        hit.append((tuple(E),i,j,*targets[D]))
        print(p,g,tests,hit)
~~~

The surviving actual polynomial and genus assertions follow because the enumeration is of genuine symmetric Laurent candidates, not choices of representatives after a possible degree alias. For the lens labels, choose the real first solid torus of the actual genus-one splitting with oriented longitude generator \(T^i\). If the other meridian has coordinates \((c,p)\) there, completing it to a genuine oriented torus basis shows that its core coefficient in this first core basis is \(\pm c^{-1}\bmod p\) (signs allow the reversed basis). Thus \(j i^{-1}\) gives the actual lens parameter up to the usual sign and inversion ambiguity, not an inference from the order alone. The three ratios are \(6\bmod19,\ 9\bmod20,\ 17\bmod21\), respectively equivalent up to sign and inverse to \(16,\ 9,\ 16\). This proves the stated unoriented types without assigning an unverified oriented gluing.

## 3. Genuine pseudo-Anosov interior singularity register

For \(x>1\) put \(S_j=x^j+x^{-j}\). The first and third actual polynomials at \(T=-x\) are \(S_6+S_5+S_2-1>0\), while the second is \(1+S_6+S_5-S_3-S_2>0\), since \(S_j\) strictly increases with the positive index \(j\). In particular none has a negative root of magnitude bigger than one. The [actual strict lens prong theorem](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md) forces the genuine monodromy to have actual boundary count \(\nu\in\{p-1,p,p+1\}\), no fixed interior singularities, and total interior defect \(22-\nu\) at \(g=6\). An all-even prong spectrum would give the negative root just excluded. Sum the actual orbit defects \(m(r-2)\), where \(m\ge2\) is an orbit length and \(r\ge3\) the common prong order. The complete remaining necessary possibilities are:
\[
\begin{array}{c|c|l}
 p&\nu&\text{interior singularity orbits}\\ \hline
19&18&\text{one length-four orbit, or two length-two orbits, all three-pronged}\\
19&19&\text{one length-three orbit of three-prongs}\\
19&20&\text{one length-two orbit of three-prongs}\\
20&19&\text{one length-three orbit of three-prongs}\\
20&20&\text{one length-two orbit of three-prongs}\\
21&20&\text{one length-two orbit of three-prongs}
\end{array}
\]
Indeed at defect four the other partition is one length-two orbit of four-prongs, excluded by the all-even test when \(\nu=18\); defect one is impossible; defect zero at \(\nu=22\) is entirely even and excluded. All listed rows contain true odd interior prongs, and no assertion of occurrence follows. \(\square\)
