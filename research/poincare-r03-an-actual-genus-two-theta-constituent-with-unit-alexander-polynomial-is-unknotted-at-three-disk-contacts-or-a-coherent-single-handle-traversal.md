# An actual genus-two theta constituent with unit Alexander polynomial is unknotted at three disk contacts or a coherent single-handle traversal

**R610 — a portable unit-Alexander disk test.** Let \(U\) be an actual genus-two handlebody with its actual known-sphere complementary theta handlebody and genuine single-cuff constituent knot exteriors, as in [the actual theta-cap theorem](poincare-r03-every-actual-one-rim-four-sector-bank-has-a-known-sphere-theta-handlebody-cap-with-the-same-three-rail-meridians.md). Let \(r\) be one of the three true cuffs and \(K\) the actual known-sphere knot with exterior \(U[r]\), with the supplied meridian. If \(\Delta_K=1\) up to a Laurent unit, then \(K\) is the unknot in either of these situations:

* A genuine essential meridian disk \(D\) of \(U\) meets the actual \(r\) in at most three transverse points.
* A genuine nonseparating meridian disk \(D\) meets \(r\) in a nonempty set of transverse points whose oriented crossings through the restored disk tube all have the same sign, with no contact bound.

No disk is required to be in minimal position, no count is assumed for the other two cuffs, and the result recognizes this one knot, not its entire theta embedding or the original simply connected source. In particular, in a genuine nontrivial unit-Alexander constituent slot, every actual disk meeting this cuff at most three times is impossible, and every actual nonseparating disk which meets it does so with both signs.

## 1. Actual cut bases and the cases at most two

The true class of \(r\) is primitive nonzero in \(H_1(U;\mathbb Z)\), because any pair of the actual cuffs forms an integral basis in the supplied theta marking. If the cuff is disjoint from \(D\), it lies on one actual solid-torus cut piece: one of the two genuine tori if \(D\) separates, or the single genuine torus with the two actual scars if it does not. Its class is primitive longitudinal in that torus, because that torus contributes its \(H_1\) as a direct summand in the actual restored \(U\). Choose a true meridian circle meeting that longitude once and avoiding the finite actual scar disks: first use an ordinary longitude-meridian torus comparison, then reroute its meridian portions in the cut-open annulus along the disk collars, or equivalently use the genuine scar-avoiding comparison of [the primitive cuff theorem, §1](poincare-r03-the-actual-one-rim-three-handlebody-residual-has-a-primitive-cuff-and-a-genus-three-heegaard-splitting.md). The true meridian disk with this boundary is proper after restoring the old tube. Thus zero hits, like one hit, gives a real geometric dual disk and cancels the genuine cuff two-handle against one handle. The cap is an actual solid torus and gives an unknot.

With precisely two hits and separating \(D\), the actual cut gives two solid tori and the real cuff has one actual proper subarc in each. Close each using its one real disk scar. Their winding exponents \(a,b\) give the true relator \(x^a y^b\), in the two cyclic vertex generators joined by the genuine disk tube. If either absolute exponent is at most one, primitivity of the abelian exponent vector makes the group infinite cyclic. Otherwise both are at least two and are coprime, so this is the noncyclic torus-knot group whose center quotient records the two orders \(|a|,|b|\). The actual known-sphere knot is that torus knot up to mirror by [Burde–Zieschang's center theorem and the genuine separating cut](poincare-r03-a-genuine-separating-six-contact-theta-meridian-with-three-double-hits-has-two-marked-farey-triples-and-torus-constituents.md#2-actual-single-cuff-knots); the same algebra in that citation uses only the two actual subarcs for the chosen cuff. A nontrivial torus knot has positive Alexander breadth, as is also immediate from its standard cyclic-cover relation \(x^a=y^{|b|}\). It cannot have unit polynomial. An actual known-sphere knot with infinite cyclic group is the unknot by Loop, irreducibility and its genuine torus-boundary compression. Thus this separating case passes.

For nonseparating \(D\), cut the real tube to obtain the actual solid torus and two actual scar disks. Choose \(x\) as a generator in that actual torus and \(t\) as an oriented traversal of the restored handle with a real returning access path. The authentic cuff word then has one \(t^{\pm1}\) for each actual traversal and a power of \(x\) between them, read using the real closed paths through the scar accesses. If there are two traversals of opposite signs, the real cyclic word is \(x^a t x^b t^{-1}\). The abelianized exponent of \(x\) is \(a+b=\pm1\), by the actual primitive cuff. Under the genuine infinite cyclic abelianization \(x\mapsto1,t\mapsto T\), the first Laurent boundary row is \((0,T-1)\), and the Fox \(x\)-entry is \(a+bT\). It is therefore the actual Alexander order up to units. If that is a unit then \(a=0\) or \(b=0\), and the other exponent is a unit, making the actual group cyclic. The same-sign two-hit case is a special case of §3.

## 2. Three mixed-sign actual traversals

An odd number of intersections with the rim rules out a separating \(D\). With three traversals whose signs are not all equal, changing direction and cyclic start gives the real relator
\[
                              R=t x^a t x^b t^{-1}x^d .
\]
Put \(e=a+b+d\). No bound is placed on these actual scar-access exponents. The true infinite cyclic abelianization sends \(x\mapsto T,\ t\mapsto T^{-e}\). The first Laurent boundary row \((T-1,T^{-e}-1)\) has kernel freely generated by \((-(T^{-e}-1)/(T-1),1)\). Thus the abelianized Fox \(t\)-entry is the actual Alexander order, up to units. It is
\[
                        1+T^{-b-d}-T^{-d}.
\]
If \(b=0\) or \(d=0\), the actual relator freely or cyclically reduces to a word with just one \(t\), so gives infinite cyclic group. If \(b,d\ne0\), the negative monomial cannot cancel either positive monomial; if the two positive monomials coincide their coefficient is two, still with a separate negative monomial. Hence the polynomial is not a unit. This conclusion uses no small-winding assumption or conclusion about the other cuff slots.

## 3. Any number of coherent same-sign traversals

Direct the cuff to make its \(k\ge1\) actual traversals positive. Its true word is
\[
                 R=t x^{a_0}t x^{a_1}\cdots t x^{a_{k-1}},
                 \quad e=\sum_{i=0}^{k-1}a_i,\quad \gcd(k,e)=1 .
\]
The last equality is exactly primitivity of its genuine class in the true free basis. If \(k=1\) the actual relator eliminates \(t\). For \(k\ge2\), its genuine infinite cyclic abelianization sends \(x\mapsto T^k,t\mapsto T^{-e}\). Work over \(\mathbb Q[T^{\pm1}]\); the greatest common divisor of \(T^k-1,T^{-e}-1\) is \(T-1\) up to units. It follows that the second component of a generator of the actual degree-one boundary kernel is \((T^k-1)/(T-1)\), up to a unit. Thus
\[
 \left.\frac{\partial R}{\partial t}\right|_{\rm ab}
 =\sum_{i=0}^{k-1}T^{b_i},
 \qquad b_i=k\sum_{0\le h<i}a_h-ei,
\]
is the product of the true knot Alexander order with \(1+T+\cdots+T^{k-1}\), up to a nonzero monomial. Here the chain calculation can use the actual group presentation from the genuine single attached two-handle; its cyclic presentation cover computes the homology of the true cyclic kernel. The residues \(b_i\bmod k\) are all distinct. If \(\Delta_K=1\), the actual exponents must comprise precisely \(k\) consecutive integers. Cyclically start the actual word at a traversal whose exponent is least. The new exponents subtract this least value and cyclically reindex, because the total abelianized exponent of the whole relator is zero. Consequently \(b_0=0\) and each \(b_i\) is the unique representative of \(-ei\bmod k\) in \([0,k-1]\). Extending to \(b_k=0\) gives
\[
                 a_i=\left\lceil\frac{(i+1)e}{k}\right\rceil
                          -\left\lceil\frac{ie}{k}\right\rceil .
\]
This is a primitive **free-group word**. For an explicit check, take an independent punctured unit torus with one puncture at the lattice vertex, and generators dual to the vertical and horizontal cuts named \(t,x\). Draw the oriented straight line of slope \(e/k\), shifted a little so that its height at vertical line \(i\) is \(ie/k-\epsilon\), \(0<\epsilon<1/k\). It misses the puncture, and its projection closes to a simple curve since \((k,e)\) is primitive. The signed horizontal-edge crossings between the \(i\)-th and next vertical-edge crossings give exactly the differences of the floors of these heights, which are the displayed ceiling differences. Its authentic reading in this auxiliary free basis is therefore the same cyclic word \(R\). A primitive-slope simple curve on a once-punctured torus is a free generator: an integral determinant-one change taking its slope to a coordinate direction, followed by an isotopy of the offset avoiding the puncture, gives a free basis with that circle as a member (equivalently choose a crossing-once slope in the independent punctured torus and use the standard spine). This auxiliary reading proves only a lexical free-basis statement in \(F(x,t)\), not an isotopy of the real cuff in \(\partial U\).

Hence the true \(F(x,t)/\langle\!\langle R\rangle\!\rangle\) is infinite cyclic, recognizing the actual \(K\) as an unknot by the same genuine known-sphere compression. This completes both stated cases. \(\square\)
