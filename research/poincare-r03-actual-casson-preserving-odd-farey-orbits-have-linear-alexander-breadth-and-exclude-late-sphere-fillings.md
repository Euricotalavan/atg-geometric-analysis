# Actual Casson-preserving odd Farey orbits have linear Alexander breadth and exclude late sphere fillings

Use a supplied genuine odd opposite-lid parent \(P(p,q)=R\cup W\) with \(p>1\), the actual signed feet \((1,0),(q,p)\), and the original equivariant charge-one locus of the [true Farey arc atlas](poincare-r03-the-actual-compressible-odd-opposite-lid-caps-have-an-exact-farey-arc-atlas.md). Use the [actual standard-sphere central seed](poincare-r03-every-admissible-unit-charge-odd-opposite-lid-parent-has-an-actual-standard-sphere-open-book-cap.md) and the actual \(C,d_0\) twists \(A=T_C,B=T_{d_0}\) of the [Casson word law](poincare-r03-the-actual-compressible-opposite-lid-farey-atlas-has-an-exact-casson-word-law.md). Put \(Q=[B,[B,A]]\) with \([g,h]=ghg^{-1}h^{-1}\). For any **one fixed** genuine starting cap in this locus, with its actual compressing rim \(d\subset S\), let \(d_n=Q^n d\) and \(Z_n\) be the actual restoring-core exterior of its transported cap, namely the genuine \(R[d_n]\). Its ordinary one-variable Alexander module is cyclic. Its order \(\Delta_n\) is nonzero for all sufficiently large \(n\), and for some integer \(\beta\) depending on the starting rim,
\[
                  \operatorname{breadth}(\Delta_n)=8pn+\beta
                   \qquad\text{for all sufficiently large positive }n.
\]
In particular the original actual daughters are not simply connected for all sufficiently large \(n\), even if their constant Casson value is zero. The result is along each individual orbit; it supplies no uniform cutoff over all starting caps and does not identify or classify any remaining finite groups.

## 1. Lift the two real intersecting rims with their correct peripheral weights

Identify \(R\) with the genuine punctured-torus product. Use its original free page basis \(x,y\) in which the signed feet are \(a=x,\ b=qx+py\) in homology. In \(S\) the two boundary copies of either foot have opposite boundary directions. A same-shoulder disk rim in the actual atlas separates one copy of each foot with the two opposite signs, so its class in \(H_1(R)\) is \(\pm(a-b)\): it bounds precisely that actual pant with those marked rims. This holds for every transported \(d_n\). Thus every \(R[d_n]\) has first homology \(\mathbb Z\) with the same primitive character
\[
                  \phi(x)=p,\qquad \phi(y)=1-q.
\]
Primitivity is the actual \(\gcd(p,q-1)=1\). In the true \(S\) the signed cap-boundary weights restrict to \(\pm p\), because \(\phi(a)=\phi(b)=p\), with two plus and two minus according to the true annular orientations. The restriction has image \(p\mathbb Z\). Use its connected cyclic cover with generator \(T\) corresponding to this positive \(p\) step; under the actual inclusion into a selected component over \(S\) in the cyclic cover of \(R\), \(T=t^p\), where \(t\) is the positive generator for \(\phi\). The genuine \(C\) is the puncture boundary in \(R\), and both \(C,d_0\) have weight zero. Their literal twists can be supported in their true collars and lifted by twisting every lifted collar, fixing a chosen old access point outside both collars. The disks and positions are not re-marked during these lifts.

Use actual minimal representatives of \(C,d_0\) in \(S\); they meet twice by the physical central-cap criterion. Fix lifts \(c,d_*\) of these oriented curves through the **same chosen lift of their first crossing**. Use the equivariant intersection form
\[
    \langle u,v\rangle=\sum_{j\in\mathbb Z}(u\cdot T^jv)\,T^j
\]
on compact cycles of the true cover, linear in the first variable and with involution \(\overline{T}=T^{-1}\) in the second. A push-off of each rim is disjoint from all its translates, so each diagonal entry is zero. The two local intersection signs are opposite: \(S\) is planar, so their oriented algebraic intersection downstairs is zero. To find the second crossing offset, join the two crossings by one of the \(C\)-arcs and return by one of the \(d_0\)-arcs bounding one actual complementary face. When the four holes of \(S\) are capped only as surface marks, the two transverse circles bound four bigons. Minimal intersection means each such bigon contains at least one of the four marks, hence each contains exactly one. The chosen face in the real \(S\) is therefore an annular face with precisely its one true peripheral rim. The relative loop for this face has normalized weight \(\pm1\); using the other arc of either closed curve makes no difference because their total weights vanish. Consequently the first crossing has offset zero and the second offset \(\varepsilon=\pm1\), with no additional shift from the chosen access. If the first intersection has sign \(\epsilon_0\), the actual matrix entry is
\[
        U=\langle c,d_*\rangle=\epsilon_0(1-T^\varepsilon),
        \qquad \langle d_*,c\rangle=-\overline U.
\]
This fixes the relative signs and offsets; changing either orientation or both lifts only has the indicated Laurent-unit effect and leaves \(U\overline U\) unchanged.

Over \(\mathbb Q(T)\) the first homology of this cyclic cover has dimension two by the free rank-three surface spine and its nonzero degree-one row. The two lifted classes above form a basis: they each have zero self-intersection and nonzero mutual intersection. Lifting a true positive annular twist inserts one copy of the actual lifted core for each signed crossing with its translate; this is the usual cut-and-reglue proof of transvection, now on the real covering annuli. In the ordered basis \(c,d_*\) the actual twists therefore act by
\[
         A= \begin{pmatrix}1&\alpha\\0&1\end{pmatrix},
         \qquad B=\begin{pmatrix}1&0\\\beta_1&1\end{pmatrix},
         \qquad \alpha\beta_1=-U\overline U=T+T^{-1}-2 .
\]
Indeed \(\alpha,\beta_1\) are respectively \(\langle d_*,c\rangle,\langle c,d_*\rangle\) times the one common sign for right twists. They cannot acquire separate sign or deck factors: insertion is into every annular lift, and the initial lift fixes the chosen access. All caps in the orbit continue to use their literal \(S\)-rims.

## 2. The true image in the punctured-torus cover has two persistent eigencomponents

Write \(G=T+T^{-1}-2=\alpha\beta_1\). Direct multiplication gives
\[
 [B,A]=\begin{pmatrix}1-G&\alpha G\\-\beta_1G&1+G+G^2\end{pmatrix},
 \qquad \det Q=1,\qquad \operatorname{tr}Q=2+G^4.
\]
For the trace, if \(J\) has determinant one and upper-right entry \(u\), then \(\operatorname{tr}[B,J]=2+\beta_1^2u^2\), by direct multiplication; here \(u=\alpha G\). Set
\[
             g=t^p+t^{-p}-2,\qquad S(t)=2+g^4 .
\]
The characteristic equation after the genuine inclusion \(T=t^p\) is
\(X^2-S(t)X+1=0\). It is irreducible over \(\mathbb Q(t)\). Its discriminant is \(g^4(g^4+4)\). Before substituting \(T=t^p\), the equation \(G^4+4=0\) gives four distinct nonzero values \(\zeta\) of \(G\), none equal to \(-4\). Each value gives two distinct nonzero roots of \(T^2-(2+\zeta)T+1\); roots for different values are disjoint. Thus \(G^4+4\) has eight simple nonzero zeros and remains with simple nonzero zeros after \(T=t^p\). It is not a square even over \(\mathbb C(t)\). This proves irreducibility and rules out a rational exceptional eigenline.

In the actual cyclic cover of \(R\), the rank-two rose gives boundary row \((t^p-1,t^{1-q}-1)\). Its two entries generate \((t-1)\) by the Euclidean algorithm on their exponents. Its kernel is free of rank one over \(\mathbb Z[t^{\pm1}]\), with basis
\[
             \left(\frac{1-t^{1-q}}{t-1},\frac{t^p-1}{t-1}\right).
\]
There are no two-cells in this spine. The genuine puncture commutator \(C\) maps, up to one orienting Laurent unit for its old based access, to \((1-t^{1-q},t^p-1)\); this is nonzero. Hence the actual inclusion defines a nonzero row \(f\) into the one-dimensional fraction-field homology of this real cover. The row is obtained after extending scalars by \(T\mapsto t^p\) from the actual chosen lift of the connected \(S\)-cover; it is not a hypothesized inclusion on abstract rim labels.

Let \(v\) be the class of a based lift of the genuine starting rim \(d\). It is nonzero in that two-dimensional homology: \(d\) is taken from \(d_0\) by an actual word in the two twists, and changing its access only rescales by a Laurent unit. With the fixed twist lifts above, the image of the actual \(d_n=Q^nd\) in the cyclic cover of \(R\) is therefore represented by the scalar
\[
                            u_n=f(Q^n v).
\]
Each \(u_n\) is a Laurent polynomial in the fixed integral generator there (a different access multiplies it by a Laurent unit). The Cayley–Hamilton recurrence is \(u_{n+2}=S(t)u_{n+1}-u_n\). Its two initial values cannot both vanish: \(v,Qv\) span over \(\mathbb Q(t)\) by the proved irreducibility, and the actual row is nonzero. In the splitting field its solution is a sum of the two eigenvalue powers with **both** coefficients nonzero, since one coefficient zero would give a rational eigenvalue by taking the ratio of its two initial values.

At infinity embed that splitting field into the Laurent expansion field using \(S(t)\sqrt{1-4/S(t)^2}\), taking the root with leading term \(S(t)\) (the square root here has series starting at \(1\)). Then one eigenvalue has degree \(4p\) and the other degree \(-4p\). The nonzero scalar solution coefficients have fixed finite degrees there. Thus eventually \(\deg_{\max} u_n=4pn+c_\infty\) with no leading cancellation. At zero make the analogous Laurent expansion; since \(S(t)\) has a pole of order \(4p\) there, the eigenvalue orders are \(-4p\) and \(4p\). Both solution coefficients remain nonzero in this embedding, so eventually \(\operatorname{ord}_{0} u_n=-4pn+c_0\). The actual breadth is their difference, \(8pn+c_\infty-c_0\), and in particular the polynomial is nonzero for large \(n\).

## 3. The attaching disk gives the Alexander order and the actual lens obstruction

For the actual \(Z_n=R[d_n]\) the lifted true 2-handle attaches along the lifts of \(d_n\), hence kills the single Laurent submodule generated by \(u_n\) in the old rank-one homology. Equivalently the relative handle chain module between the covers of \(R[d_n]\) and \(R\) has exactly this one generator in dimension two, with that genuine lifted boundary; there are no new relative 1-cells. Thus the connected cyclic cover has \(H_1=\mathbb Z[t^{\pm1}]/(u_n)\), giving the asserted order and breadth, independently of a choice of associated Laurent unit.

The [genuine odd action quotient](poincare-r03-every-actual-odd-opposite-lid-product-parent-has-a-single-arc-solid-torus-quotient.md) is a true branch knot in an already identified standard sphere; Zentner's noncyclic image theorem for the cover of a nontrivial knot shows that a simply connected original here is the known unknot double cover \(S^3\). If a daughter were simply connected, \(Z_n\) would therefore be the actual knot exterior in that standard sphere, with its original true meridian \(\mu\). Its prescribed alternate \(\sigma\) meets this meridian once and gives the marked lens \(L(p,q)\), by the true two-arm construction. It is thus an integral lens surgery of slope of absolute value \(p\) in the actual knot's preferred coordinates; if needed mirror to take the sign positive. [Kronheimer–Mrowka–Ozsváth–Szabó, Corollary 8.5, physical PDF p. 66](https://people.math.harvard.edu/~kronheim/lens.pdf#page=66) bounds its genuine Seifert genus by \(2g-1\le p\). The Alexander breadth of a knot exterior in \(S^3\) is at most \(2g\), as seen from any genus-\(g\) Seifert matrix. Hence that breadth would be at most \(p+1\), contradicting the proved eventual growth. The word law fixes the genuine cap lattice and Casson value throughout the same orbit; no converse from those two data is used.