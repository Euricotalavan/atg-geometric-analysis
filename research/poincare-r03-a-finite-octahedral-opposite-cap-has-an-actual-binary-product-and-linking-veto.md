# A finite octahedral opposite cap has an actual binary product and linking veto

Keep the actual order-five four-sector chart with lens auxiliary of order five and a finite noncyclic opposite auxiliary \(X_H\). Supply its **octahedral spherical rotation type**, not merely a guessed group order. Write \(n=|H_1(X_H)|\), and suppose the original \(Y=Z(\mu)\) is an integral homology sphere. Then \(n=2m\) where \(\gcd(m,30)=1\), and the true opposite group is \(2O\times C_m\), with \(2O\) the binary octahedral group. Its actual oriented Seifert cap carries the following extra necessary condition: for a signed Seifert charge \(\zeta\) with \(|\zeta|=m\), the true projected original generator \(\mu_H=h\,y\) satisfies
\[
   5h^2(6-\zeta)\equiv-\epsilon\,\operatorname{sgn}(\zeta)\pmod{2|\zeta|}.
\]
Here \(y\) is a particular physical surgery meridian defined below, \(h\) a unit, and \(\epsilon\) the actual sign of the integer alternate surgery on \(Y\). In particular a single choice of sign of \(30\) must be square modulo \(m\). These are necessary tests for the supplied finite octahedral branch, not recognition of the original manifold.

## 1. The physical finite cap, and why its spin product is uncoupled

The [finite cap recognition](poincare-r03-a-finite-odd-charge-opposite-cap-in-the-order-five-residue-is-a-binary-icosahedral-product.md#1-a-genuine-spherical-cap-gives-actual-rotation-quotients) uses the genuine auxiliary genus-two splitting and irreducibility of the actual two surviving auxiliaries. It produces a free oriented spherical deck action for \(X_H\), before considering odd charge. Apply [Scott, Theorems 4.10–4.11 and the Hopf description, PDF pp. 55–56](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=55). At octahedral projection only case (b) applies: the other rotation projection is cyclic of order \(m_0\) prime to \(24\), the spin lift is the full product \(2O\times C_{2m_0}\), and the actual deck group is its quotient by the simultaneous central sign. Indeed Scott's two coupled alternatives are tetrahedral and odd dihedral, not octahedral. As \(m_0\) is odd, split \(C_{2m_0}\) as its central order-two subgroup times \(C_{m_0}\); division by the simultaneous sign yields \(2O\times C_{m_0}\).

The commutator subgroup of \(2O\) projects onto \(A_4=[S_4,S_4]\), and contains the spin central sign: lift some nontrivial projective involution in this commutator image, whose lift squares to the sign. Thus the commutator subgroup is the full preimage of \(A_4\), and \(2O_{\mathrm{ab}}\cong C_2\). It follows that \(n=2m_0\), so \(m=m_0\). The [actual marked charge requirement](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md) makes \(n\) prime to five and congruent to \(2\) or \(3\) modulo five. This gives \(\gcd(m,30)=1\).

In the same genuine Hopf quotient the physical base orbifold is \(S^2(2,3,4)\): the cyclic side acts along fibers, and the orientation-preserving octahedral sphere action gives the stated three cone orders. Use the oriented surgery convention of [Beliakova–Lê, §5.1, PDF pp. 16–17](https://letu.math.gatech.edu/Papers/rational_surgery.pdf#page=17), on the actual normalized Seifert data of this cap. Its central coefficient is \(-b\) and leaves are \(2,3/\beta,4/\gamma\), with \(\beta\in\{1,2\}\), \(\gamma\in\{1,3\}\), and \(b\) a signed integer; this fixes the orientation convention used here. Orient the leaf components for positive linking one with the central component. Set
\[
      \zeta=12b+6+4\beta+3\gamma .
\]
It is odd and prime to three. The central Schur complement of the rational star is \(-\zeta/12\); clearing the last two row denominators gives the true homology relation matrix of determinant of absolute value \(2|\zeta|\). Thus \(|\zeta|=m\).

## 2. The exact signed pairing of the genuine projected charge

Let \(y\) be the positively oriented meridian of the coefficient-two leaf. Its inverse rational surgery matrix entry is \(1/2-3/\zeta\). By [Przytycki–Yasuhara, Corollary 1.2, PDF p. 6](https://arxiv.org/pdf/math/0111203#page=6), two parallel meridians with zero pre-surgery mutual linking give the negative of this entry:
\[
                   \ell_{X_H}(y,y)=\frac{6-\zeta}{2\zeta}\pmod1 .
\]
The numerator is prime to \(2\zeta\) because \(\zeta\) is prime to six and odd. Thus this actual class has order \(2|\zeta|\) and genuinely generates. The actual counterleg \(\mu_H\) of the original surgery meridian is likewise a generator and has self-pairing \(-\epsilon 5^{-1}/n\) by the oriented [order-five linking register](poincare-r03-the-actual-order-five-lens-bank-forces-a-nonsquare-opposite-abelian-charge.md). Comparing these two pairings on \(\mu_H=h\,y\) gives the asserted congruence, with its sign fixed by the actual orientation data. Modulo \(|\zeta|\) its left side is \(30h^2\); hence one globally fixed sign of \(30\) must be square modulo that modulus.

For example \(n=82\) passes the old nonsquare charge condition modulo five and the binary octahedral product order condition. The new test nonetheless rules it out: modulo \(41\), \(30\) is nonsquare and \(-1\) is square, so neither sign is square. This conclusion holds irrespective of whether the supplied genuine \(S_4\) sector markings survive the separate [order-five alternating quotient test](poincare-r03-an-actual-octahedral-opposite-quotient-has-an-exact-odd-sector-screen.md).
