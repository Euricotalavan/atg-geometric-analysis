# The actual swapped knot has at most one finite filling slope with no original L-space assumption

Keep a supplied genuine switched \(P(3,2)\) chart of an arbitrary oriented integral homology sphere, and the actual exterior \(E=E_\gamma\) of its actual swapped genus-one knot. Among **all actual primitive slopes**, at most one gives a finite fundamental group, with no condition on the original group, L-space status, or outside modulus. In fact \(E\) has at most one filling that is a **standard integral** Heegaard Floer L-space (one copy of \(\mathbb Z\) in \(\widehat{HF}\) for each Spin\({}^c\) structure). This does not assert existence or a numerator for the possible sole finite slope. The argument does not impose any stronger version of the L-space interval theorem for rational-only L-spaces.

## 1. Floer simplicity would give an actual unit-numerator L-space slope

In the true preferred basis \((\mu,\lambda)\) on \(\partial E\), the actual homology has \(H_1(E;\mathbb Z)=\mathbb Z\), with \(\iota(\mu)=1,\ \iota(\lambda)=0\) for the inclusion homomorphism \(\iota\), choosing the generator accordingly. Thus \(E\) is a connected oriented homology solid torus, with true homological longitude \(\lambda\). Its [actual signed Alexander polynomial](poincare-r03-the-actual-original-swapped-rim-has-a-coprime-sleeve-and-a-signed-alexander-register.md) is
\[
             \Delta_\gamma(T)=1+C(T+T^{-1}-2),\qquad C\in\mathbb Z .
\]
This is the normalized polynomial of the actual \(E\) in the direction of its genuine \(\mu\), not of the different opposite knot. It is symmetric, so reading the other generator direction would not change the coefficient test.

Suppose two distinct actual slopes are standard integral L-space fillings. By [Rasmussen–Rasmussen, integral definition on physical p. 1 and Proposition 1.3 on p. 2](https://arxiv.org/pdf/1508.05900#page=1), \(E\) is Floer simple. Use their [equation (1), Proposition 1.4, Definition 1.5, and Theorem 1.6, physical p. 2](https://arxiv.org/pdf/1508.05900#page=2). For \(H_1(E)=\mathbb Z\), their normalized Turaev torsion is the Taylor expansion of \(\Delta_\gamma(T)/(1-T)\), after a monomial to put the first nonzero coefficient at exponent zero and the common sign to make the eventual coefficient \(+1\). There is no torsion subgroup to sum over or modulo. If \(C=0\) this is \(1/(1-T)\). Otherwise the unique stated normalization multiplies the symmetric polynomial by \(T\), and the torsion is
\[
       \frac{C+(1-2C)T+CT^2}{1-T}
          =C+(1-C)T+\sum_{j=2}^{\infty} T^j .
\]
Both cases have the required eventual coefficient; in the second \(C\ne0\) really places the first term at exponent zero. By Proposition 1.4 all the coefficients of a Floer-simple torsion are \(0\) or \(1\), so in the second case \(C=1\).

For \(C=0\) the support is all the nonnegative integers. No positive difference \(x-y\) has \(y\) in the support and \(x\) missing. Thus \(\mathcal D^\tau_{>0}\) is empty and Theorem 1.6 makes **every** slope except the real \(\lambda\) a standard L-space slope. In particular there is a unit one and there are others. For \(C=1\) the support is \(\{0,2,3,4,\ldots\}\). The only difference of a missing exponent \(x\) and a supported \(y\) with \(x-y>0\) is \(1-0=1\). The inclusion on first homology is onto, so \(\mathcal D^\tau_{>0}=\{1\}\) without further intersection loss. Theorem 1.6 makes the L-space slopes a genuine closed interval whose endpoints are images of classes in \(\iota^{-1}(1)\). In these **same actual** coordinates this preimage is exactly \(\{\mu+n\lambda:n\in\mathbb Z\}\); each class is primitive, and each endpoint therefore has unit numerator. Since we began with at least two slopes, a unit L-space endpoint and a different L-space slope are supplied here as well.

## 2. The real unit core contradicts a second L-space slope

The true unit endpoint is an actual integral homology sphere and hence, as a standard integral L-space, a rational-coefficient integral homology L-space. The [actual dual-core uniqueness](poincare-r03-an-actual-unit-l-space-slope-of-the-swapped-knot-is-its-only-possible-finite-slope.md) applies: its true core has the same irreducible nonfibred genus-one exterior and genuine preferred \(\lambda\), and the actual dual cone makes every distinct nonzero-numerator slope fail even the rational L-space condition. A primitive longitude filling has positive first Betti number and is not an L-space either. This contradicts the second standard integral L-space slope. Therefore there is at most one standard integral L-space slope.

Finally the [actual all-slope double branched covering and finite link recognition, §§1–2](poincare-r03-every-nonmeridional-filling-of-the-actual-swapped-knot-in-an-integral-homology-l-space-has-infinite-group.md) give the actual spherical metric for each finite filling on this same \(E\). Ozsváth–Szabó Proposition 2.3 is the standard integral elliptic L-space theorem, so each such finite filling is among the just-bounded slopes. This proves the finite-group cardinality statement without elliptization for arbitrary three-manifolds, and without inferring finite group from L-space homology.
