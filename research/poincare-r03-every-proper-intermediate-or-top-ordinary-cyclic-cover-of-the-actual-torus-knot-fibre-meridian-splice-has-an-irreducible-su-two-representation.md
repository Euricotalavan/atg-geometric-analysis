# Every proper intermediate or top ordinary cyclic cover of the actual torus-knot fibre–meridian splice has an irreducible \(SU(2)\) representation

**R603 — no such cover is \(SU(2)\)-abelian, unlike the supplied bottom.** Supply the genuine known-torus-knot fibre–meridian splice \(P\) and its degree-\(h\) universal abelian cover \(P_h=\widetilde P\), as in [the actual marked deck-bending theorem](poincare-r03-the-actual-universal-abelian-meridian-longitude-splice-has-finitely-many-irreducible-character-circles-and-no-deck-fixed-irreducible-character.md), current 19:47:24.451746 UTC. For each \(d\mid h\) let \(P_d\to P\) be the true connected ordinary degree-\(d\) cyclic cover determined by its actual \(H_1(P)=C_h\), with \(P_1=P\). Then for **every \(d>1\)**, \(\pi_1(P_d)\) has a genuine irreducible \(SU(2)\) representation. The bottom \(P\) has none. In fact the full intermediate restriction/extension rule on irreducible characters is given in §1. The result is for this actual supplied splice, not for arbitrary \(SU(2)\)-abelian surgery recipients, and no selected irreducible character is claimed to have full orbit order \(d\).

## 1. Exact restriction and extension through the actual deck subgroup

Write \(G=\pi_1(P)\), \(K=\pi_1(P_h)\), \(g=\mu_U\in G\) for the genuine generator representative from the deck-bending theorem, \(q=h/d\), and \(H=\pi_1(P_d)=\langle K,g^d\rangle\subset G\). From the actual cyclic cover theorem \(H_1(P_h;\mathbb Z)=0\). Thus any irreducible representation of \(H\) restricts irreducibly to \(K\): if its restriction is abelian it must be trivial, then the original representation factors through the cyclic \(H/K\) and cannot be irreducible.

Conversely give an actual irreducible \(\rho\) on \(K\), and let \(e_L\in\{0,1\}\) be the sign of the genuine lifted left regular fibre, so that \(\rho(f'_L)=(-I)^{e_L}\). This character extends if and only if its exact deck orbit order \(o\) divides \(d\) and either \(q\) is odd or \(e_L=0\). To prove this, the actual \(H\) has relative presentation with \(K\) as a subgroup, one new generator \(\gamma=g^d\), and relations
\[
 \gamma k\gamma^{-1}=g^dkg^{-d}\quad(k\in K),\qquad
 \gamma^q=g^h .
\]
These are all relations: they put each word in a form \(k\gamma^i\), \(0\le i<q\), and its actual coset in \(H/K\) detects \(i\), after which the actual subgroup injection detects \(k\). By the actual bending proof, conjugation by \(g^d\) is the identity on the lifted left bank subgroup \(K_L\). Any extending value of \(\gamma\) must therefore centralize its true irreducible image, and is a central sign. The conjugation relation is then exactly the actual invariance condition \(\rho\circ\operatorname{Ad}(g^d)=\rho\), which is also equivalent to the character-level condition \(o\mid d\) by the proved stabilizer formula. In particular unexamined character invariance is not substituted for this literal group relation.

Finally the real old gluing is \(g=f_L^\epsilon\), where \(f_L\) is the genuine old left regular fibre. Its actual lift \(f_L^h\) is exactly the primitive lifted left regular fibre up to the sign in the genuine oriented exterior comparison. Hence in \(K\) the real element \(g^h\) has \(\rho\)-value \((-I)^{e_L}\). The remaining relation is precisely \(\rho(\gamma)^q=(-I)^{e_L}\). An odd \(q\) gives a unique central value, and an even \(q\) gives two central values if \(e_L=0\) and none otherwise. The resulting representations are actual extensions by the relative presentation; they remain irreducible. For even \(q\) the two signs give distinct conjugacy classes because the actual \(\gamma\)-image is central. For \(d=1\) no irreducible extends, since no irreducible character of \(K\) is fixed by the full genuine deck group. This also gives the bottom assertion directly.

## 2. A uniform, genuinely realized meridian phase interval

For every genuine nontrivial known torus knot, an irreducible bank \(SU(2)\) character with \(f=-I\) realizes **every principal meridian angle** in \([\pi/5,4\pi/5]\). If both coprime torus parameters are odd, the same holds separately for \(f=+I\). Mirroring or reversing an actual meridian does not change the principal-angle assertion.

Here are the exact angle choices. Use the marked torus-knot presentation from §1 of the bending theorem, write an absolute parameter as \(n\) and its generator-power exponent in the actual meridian word as \(i\), so \(\gcd(i,n)=1\). For prescribed fibre \(f=(-I)^e\), the power can be arranged to have any principal angle \(j\pi/n\) with \(0<j<n\) and \(j\equiv ie\pmod2\). If \(i\) is odd, solve \(i m\equiv j\bmod 2n\), forcing \(m\equiv e\); if \(i\) is even, \(n\) is odd, and solving \((i/2)m\equiv j/2\bmod n\) admits the specified parity representative. Give the original generator exponent \(m\pi/n\) along any chosen quaternion axis. The actual product of two powers of principal angles \(\pi a,\pi b\) with noncollinear axes realizes exactly the open interval
\[
                 (|a-b|,\ \min(a+b,2-a-b))
\]
in units of \(\pi\), by the quaternion product scalar part. Noncentral chosen powers and noncollinear axes ensure true irreducibility.

* For two odd orders \(p<r\), select the nearest allowed phase to \(1/2\) for order \(p\), of absolute deviation \(a=1/(2p)\). For order \(r\) choose the nearest allowed phase (deviation \(b=1/(2r)\)) and the one across the midpoint nearest on that opposite side (deviation \(b'=3/(2r)\)). They are allowed noncentral grid points for either fixed sign \(e\) since \(r\ge5\). If the \(a\)-deviation is on the same side as the \(b\)-deviation, the two open intervals are
\[
 (|a-b|,\ 1-a-b),\qquad (a+b',\ 1-|a-b'|).
\]
They overlap since \(2a+b+b'\le 1/3+2/5<1\), with outer end gaps at most \(|a-b|\) and \(|a-b'|\). Both are strictly less than \(1/5\): \(a,b\le1/6\), and \(b'-a<1/r\le1/5\) as \(p<r\). If the nearest two phases are on opposite sides, the interval pair is the reflection of the displayed pair about \(1/2\), so the same strict bound holds.
* If the even order \(E\) is \(2\bmod4\), then for \(e=1\) choose \(1/2\) on that order; its actual meridian exponent is odd, so this is allowed. The other order is odd and gives a nearest deviation at most \(1/6\). The true product interval extends past \(1/5,4/5\).
* If \(4\mid E\), the allowed even-order options for \(e=1\) are \(1/2\pm1/E\). For \(E\ge8\) choose the nearest odd-order deviation \(b\le1/6\); the two windows overlap since \(1/E+b<1/2\), and their combined outer gaps are \(|1/E-b|<1/5\). For \(E=4\) and odd order \(r\le9\), this same argument gives \(|1/4-1/(2r)|<1/5\). If instead \(E=4,r\ge11\), take an allowed odd-order phase \(b\) just above \(1/4\), with \(0<b-1/4<2/r<1/5\). Such a grid point is interior and \(1/4\) is not on its odd-denominator grid. The even-order phases \(1/4,3/4\) then give the intervals \((b-1/4,b+1/4)\) and \((3/4-b,5/4-b)\); these overlap and their combined end gaps are exactly \(b-1/4<1/5\).

Every claimed point of the closed middle interval is therefore achieved strictly inside an actual irreducible window, for each claimed fibre sign.

## 3. An actual compatible and extendible character at every \(d>1\)

Keep the true signed products \(L',U'\), seam sign \(s\) and \(\tau=\operatorname{sgn}(LU-1)\) of the bending theorem. The actual \(U'\) is a unit modulo \(h\) and hence modulo \(d\). In \(\mathbb Z/d\), let \(M_d\) be the set of positive representative integers in \([d/5,4d/5]\). Its cardinality is \(d+1-2\lceil d/5\rceil\). For \(d\ge7\) this is at least \((3d-3)/5>d/2\), and for \(d=3,4,5\) the cardinalities are respectively \(2,3,4\). In these rows \(M_d\cap (U')^{-1} M_d\ne\varnothing\) by the pigeonhole principle. For \(d=2,6\), take \(j=d/2\) which belongs to \(M_d\) and is fixed by a unit. Hence in all rows choose a nonzero residue \(j\) such that both \(j\) and \(U'j\) modulo \(d\) are in \(M_d\).

Choose central fibre signs \(e_L,e_U\in\{0,1\}\) and actual circle angles by
\[
 \alpha_U=j\pi/d,\qquad
 \alpha_L=s(e_U\pi-U'\alpha_U)\pmod{2\pi}.
\]
These solve the right boundary equation exactly, and the left boundary equation is equivalent to
\[
                  qj\equiv L'e_U-s e_L\pmod2 .
\]
Indeed \(L'\alpha_L+s\alpha_U=sL'e_U\pi-s\tau qj\pi\). Both true principal angles lie in \([\pi/5,4\pi/5]\), regardless of the shifts by integral multiples of \(\pi\) and sign, because the actual two residues in \(\mathbb Z/d\) are in the symmetric set \(M_d\). Simultaneous conjugation may make \(\alpha_L\) positive in \((0,\pi)\), if needed, without changing the equations modulo \(2\pi\).

If \(h\) is odd then \(d,q\) are odd, so take \(e_L=e_U=1\) and if needed add \(d\) to \(j\) to satisfy the parity. This preserves both residue conditions. If \(h\) is even then \(LU\) is odd, so both actual torus knots have two odd orders and admit both fibre signs by §2. For \(q\) even choose \(e_L=e_U=0\), for which the parity is automatic and the later even extension sign is admissible. For \(q\) odd choose \(e_U=0\) and \(e_L\) to satisfy the indicated parity. These cases cover all actual degrees.

The genuine meridian-angle lemma of §2 now supplies actual irreducible bank representations at those angles and signs, conjugating to the same actual circle with the indicated signed angle on each side. Both boundary equations hold, so they glue to a genuine irreducible \(\rho\) of \(K\). Its deck orbit order divides \(d\) because \(\rho(m_U)^d=(-I)^j\) is central. The parity choices guarantee the required even-\(q\) left-fibre sign in §1, and otherwise \(q\) is odd. Thus this actual character extends to \(H=\pi_1(P_d)\) and is irreducible there. This proves the result at every positive nontrivial degree without inferring a primitive orbit or a general surgery occurrence. \(\square\)
