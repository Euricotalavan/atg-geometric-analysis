# An actual torsion disk side in Kobayashi case one pins the opposite meridian lens order

Supply the genuine marked decomposition \(L=P\cup_T B\) of an actual toroidal higher-genus charge-two pants comparator, in [Kobayashi's case (i), printed p.437 / physical p.2](https://ir.library.osaka-u.ac.jp/repo/ouka/all/6170/ojm21_02_14.pdf#page=2). Thus \(P\) is the actual orientable disk-base piece with two old cone orders \(a,b\ge2\), \(B\) is the genuinely supplied one-bridge knot exterior in a known lens model, and the actual regular fibre \(h\) of \(P\) is identified with the actual knot meridian \(\mu_B\). Assume \(H_1(L;\mathbb Z)=C_2\) and that the actual \(H_1(P)\) has nonzero torsion. The actual connected ordinary double cover has \(H_1(L_2)=C_M,\ M=2g+1\ge5\), by the [actual charge-two filling-cover theorem](poincare-r03-the-actual-charge-two-pants-branch-has-an-exact-integral-cyclic-filling-cover-homology-law.md), with its actual preferred fibre genus \(g\).

Then the genuinely specified meridian comparison on the other side has
\[
                           \boxed{\quad |H_1(B(\mu_B))|=M .\quad}
\]
In particular that supplied actual lens is nontrivial and of odd order at least five. No Seifert assumption on the actual \(B\) is needed; this applies equally to that actual case (i) when \(B\) is hyperbolic. No conclusion on the group's finiteness in an original outside this comparator is implied.

## 1. Actual free boundary matrix and the primitive cap

Rational Mayer--Vietoris makes \(H_1(T;\mathbb Q)\to H_1(P;\mathbb Q)\oplus H_1(B;\mathbb Q)\) an isomorphism, since actual \(L\) is a rational homology sphere and the two-piece graph is a tree. In particular \(B\) has rank-one first homology, since the true \(P\) does. Integrally, the image of \(H_1(T;\mathbb Z)\) meets the torsion subgroup of the sum trivially: an element mapping to torsion maps to zero rationally, and the actual rational inclusion just identified is injective. The ordinary integral presentation of \(H_1(L)\) by this boundary map therefore has order
\[
 2=|\operatorname{Tor}H_1(P)|\,|\operatorname{Tor}H_1(B)|\,|\det D|,
\]
where \(D\) is its full two-by-two free matrix. This is an exact lattice index statement: project to the free quotient and count the full surviving torsion separately. The supplied torsion on \(P\) is thus exactly order two, \(H_1(B)=\mathbb Z\), and \(|\det D|=1\).

In the actual base-pants homology presentation of \(P\), the two true cone rows are \(a x+\beta h=0,\ b y+\gamma h=0\) with genuine units \(\beta\bmod a,\gamma\bmod b\). The three two-by-two minors have gcd \(\gcd(a,b)\), as in the [marked cone-row determinant](poincare-r03-the-actual-two-bridge-link-case-has-a-marked-two-cone-pair-determinant.md). Thus both orders are even with gcd two. The free primitive character on \(P\), up to simultaneous sign, takes \(h,x,y\) to \(ab/2,-b\beta/2,-a\gamma/2\); these solve the two true rows, and are primitive since their common divisor is one by the same gcd of minors. In particular \(h\) has even free degree \(H=ab/2\).

Choose one genuine section \(s\) on the actual \(P\) port. In the true basis \((h,s)\) write the free degree row of \(P\) as \((H,S)\), and the actual \(B\)-degree row as \((m,n)\), holding fixed its marked \(h=\mu_B\). Since \(|H n-S m|=1\) and \(H\) is even, \(m,S\) are odd. The unimodular rows in particular give a surjective actual boundary map to \(H_1(B)\), whose true primitive kernel \(\lambda_B\) is the slope \(n h-m s\) up to overall sign. Hence
\[
         \Delta(h,\lambda_B)=|m|,\qquad |H_1(B(\mu_B))|=|m|.
\]
The second formula follows from the actual meridian filling relation killing \(m\) times the free generator of \(B\). There is no unknown torsion or longitude index in this formula.

## 2. The genuine ordinary cover comparison

Let \(\chi\) be the actual nonzero mod-two character on \(L\). The true even-cone rows at \(P\) force \(\chi(h)=0\), because each cone numerator at an even order is odd. Since the physical \(\mu_B=h\) has odd degree \(m\), \(\chi|_B=0\), and \(\chi\) vanishes on the entire true interface. It is therefore nontrivial on \(P\). In the actual section-and-base presentation the sum of the two cone circuits is congruent modulo the fibre to the signed boundary section, which has zero character on the true interface. Thus both old cone circuits have character one. Consequently the true \(P\) cover is connected and its underlying base double branches at both old cone centres with regular fibre degree one.

Replace the actual opposite \(B\) by a genuine solid torus with meridian \(\lambda_B\), and denote the actual filled \(P\) by \(Q=P(\lambda_B)\). These two sides have identical genuine integral boundary columns up to the chosen free generator, since the \(B\) boundary map has free rank one, is surjective and has the true primitive kernel \(\lambda_B\). This is a comparison only of first homology, not a claim that \(B\) is a solid torus. In particular \(H_1(Q)=C_2\). The actual character on \(P\) extends over the true cap trivially and gives its nonzero \(C_2\) character. In the actual doubles both gluings attach two genuine copies of the opposite side to the two lifted port tori of the connected \(P\) cover, since the character vanishes on that side and on \(T\). The genuine cover graph is a tree. Thus their integral Mayer--Vietoris first homologies agree using the same full two columns on each true lift.

The true filled \(Q\) has sphere base with old even orders \(a,b\) and new odd cap order \(k=|m|\), where \(k=1\) denotes an ordinary core. The cover kills the regular fibre and the actual cap circuit in the \(C_2\) character, and is one on the two old circuits; hence the genuine covered base branches only at the two old even centres, remains a sphere, halves their orders and duplicates the odd cap. With degree one on the fibre the rational Euler number doubles from the degree-two base pullback, just as in the [actual disk-base cover calculation](poincare-r03-the-actual-kobayashi-disk-case-has-an-exact-double-cover-determinant-register.md). Its true absolute homology determinant is therefore
\[
    |H_1(Q_2)|=(a/2)(b/2)k^2\,|2e(Q)|
             =\frac{k}{2}\,|H_1(Q)|=k.
\]
Since \(H_1(L_2)\) has actual order \(M\) and was identified integrally with \(H_1(Q_2)\), we obtain \(M=k=|H_1(B(\mu_B))|\), as claimed.
