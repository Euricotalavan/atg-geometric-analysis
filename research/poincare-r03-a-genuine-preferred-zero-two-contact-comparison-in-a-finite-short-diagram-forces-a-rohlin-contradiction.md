# A genuine preferred-zero two-contact comparison in a finite short diagram forces a Rohlin contradiction

Let \(Y\) be an actual integral homology sphere supplied with a genuine strongly irreducible genus-three splitting and an actual complete meridian diagram of at most \(29\) physical contacts. Choose any actual opposite pair meeting twice in that very diagram. If its true round-handle alternate slope is the restoring knot's preferred zero, then \(\pi_1(Y)\) is infinite. Consequently every supplied actual two-contact pair in a finite diagram at this bound must have nonzero alternate. This conclusion concerns the marked bounded diagram only, not all preferred-zero surgery in arbitrary manifolds.

## 1. The genuine zero trace gives an integral homology cobordism

Suppose the original group is finite. The [actual bounded preferred-zero cap theorem](poincare-r03-the-actual-preferred-zero-cap-of-a-finite-short-two-contact-diagram-is-the-standard-sphere-times-circle.md) makes the true preferred-zero filling of its actual restoring knot \(K\) the genuine sum
\[
                      Y_0(K)=X\#(S^1\times S^2),
\]
where \(X\) is its true finite-group integral homology sphere cap with the supplied actual genus-two splitting. It also supplies the true nonseparating sphere from the \(S^1\times S^2\) factor, such that cutting and capping on that sphere recovers the very \(X\). The [bounded unit-cap theorem](poincare-r03-every-nonzero-actual-two-contact-comparison-of-a-finite-short-diagram-has-rank-three-original-and-unit-cap-exteriors-are-hyperbolic.md) makes the actual restoring exterior hyperbolic. The [finite low-genus cap theorem](poincare-r03-no-actual-connected-mixed-two-contact-chart-over-rank-one-can-have-two-finite-group-caps.md) makes \(X\) an instanton L-space by its actual branched description and spherical geometry. This is not recognition of a general abstract finite group.

Let \(W_2\) be the actual oriented surgery trace from \(Y\) to \(Y_0(K)\), with one 2-handle on the true preferred zero framing. Then \(H_2(W_2,Y;\mathbb Z)=\mathbb Z\) and all other relative groups vanish. Since \(Y\) is an integral homology sphere, \(H_2(W_2;\mathbb Z)=\mathbb Z,\ H_1(W_2;\mathbb Z)=0\). Relative duality in this trace gives \(H_3(W_2,Y_0(K);\mathbb Z)=0\) and \(H_2(W_2,Y_0(K);\mathbb Z)=\mathbb Z\), using respectively \(H^1(W_2,Y)=0,\ H^2(W_2,Y)=\mathbb Z\). In the exact sequence from the outgoing boundary,
\[
  0\longrightarrow H_2(Y_0(K))
    \longrightarrow H_2(W_2)
    \longrightarrow H_2(W_2,Y_0(K))
    \longrightarrow H_1(Y_0(K))
    \longrightarrow 0 ,
\]
the last two terms before zero are infinite cyclic, so their surjection is an isomorphism. Therefore \(H_2(Y_0(K))\to H_2(W_2)\) is an isomorphism. The actual nonseparating sphere meets a true transverse oriented circuit once, so represents a primitive generator of \(H_2(Y_0(K))=\mathbb Z\).

Attach a 3-handle along that actual sphere in the outgoing level, using its two-sided normal collar. Surgery on the genuine nonseparating sphere replaces its collar by two balls, exactly the operation whose resulting actual closed manifold above is \(X\). The resulting trace \(W\) has boundary \(-Y\sqcup X\). The relative cellular differential from its 3-handle to its 2-handle is multiplication by \(1\) or \(-1\), since it records the attaching sphere's primitive class in \(H_2(W_2,Y)\). Thus \(H_*(W,Y;\mathbb Z)=0\), and Poincaré–Lefschetz duality gives \(H_*(W,X;\mathbb Z)=0\) too. This is a genuine smooth oriented integral homology cobordism. It is spin (its \(H^2(-;\mathbb F_2)\) vanishes) and has signature zero, so the two actual ends have the same Rohlin invariant: gluing this spin cobordism to a spin bounding manifold preserves the signature modulo \(16\). In particular this argument does not assume either end bounds an integral homology ball.

## 2. The ordinary and reduced ranks give opposite Rohlin parities

Use the [actual preferred-zero reciprocal theorem](poincare-r03-a-genuine-nonseparating-sphere-in-preferred-zero-surgery-over-ordinary-rank-at-most-two-forces-framed-rank-three-on-every-reciprocal.md) on this genuine zero surgery and \(K\). The finite-group bound gives its ordinary rank input \(\dim I(Y)\le2\); the genuine hyperbolic exterior is irreducible and boundary-incompressible. Taking the original meridian in that theorem gives \(\dim_{\mathbb C}I(Y)=2,\ \dim_{\mathbb C}I^\#(Y)=3\).

Write \(\widehat I\) for Frøyshov's reduced ordinary instanton homology and use [Scaduto, Theorem 1.3, physical p.2, and §9.3, physical p.55](https://arxiv.org/pdf/1401.2093#page=55). Its reduced groups are grade-wise subquotients of ordinary groups, are periodic by a degree-four isomorphism, and \(u^2-64\) acts nilpotently. Its genuine framed formula over characteristic zero has rank
\[
             \dim I^\#(Z)=1+2\dim\ker\left(
                    u^2-64:\bigoplus_{j=0}^3\widehat I_j(Z)
                         \longrightarrow\bigoplus_{j=0}^3\widehat I_j(Z)
                 \right)
\]
for an integral homology sphere \(Z\). For \(Y\), rank three forces the half-periodic sum to have dimension at least one; its dimension is at most one by the ordinary bound and degree-four periodicity. Thus \(\widehat I(Y)\) has dimension exactly two and occupies two grades differing by four. Since it is a grade-wise subquotient and \(I(Y)\) has the same dimension, the ordinary grade dimensions are precisely those same two. Their parities agree. Hence ordinary and reduced Euler characteristics agree, and the absolute value of either is two.

By [Frøyshov's definition of \(h\), §8 Definition 3, physical pp.26–27, and its actual homology-cobordism invariance, Theorem 3, physical p.2](https://arxiv.org/pdf/math/9903083#page=26), equality of these Euler characteristics gives \(h(Y)=0\), and a smooth integral homology cobordism preserves \(h\). Frøyshov states here the cohomology convention \(\chi(HF^*)=-2\lambda\); the absolute value and equality of ordinary and reduced Euler characteristics used here are unchanged if one uses the dual homology convention. Consequently \(|\lambda(Y)|=1\) and \(h(X)=0\).

On the actual \(X\) we have \(\dim I^\#(X)=1\). The displayed framed formula then makes the nilpotent map \(u^2-64\) have zero kernel on its half-periodic reduced sum. A nilpotent map on a nonzero finite-dimensional vector space cannot have zero kernel. Thus this half is zero, and periodicity gives \(\widehat I(X)=0\). The equality \(h(X)=0\) now forces the ordinary Euler characteristic to be zero, hence \(\lambda(X)=0\). All these computations over the rational or complex field agree by characteristic-zero scalar extension of the ordinary group and its grade-wise reduced diagrams.

Casson's parity theorem identifies \(\lambda(Z)\bmod2\) with the Rohlin invariant of any oriented integral homology sphere \(Z\); see [Ruberman–Saveliev, *The Casson and Rohlin invariants of homology 3-tori*, §7, physical PDF p.27](https://people.brandeis.edu/~ruberman/drpapers/casson30.pdf#page=27) for their derivation of this classical integral homology sphere result. It yields Rohlin one for \(Y\) and zero for \(X\), contrary to the genuine spin homology cobordism. This contradicts the finite original hypothesis and finishes the bounded preferred-zero obstruction.
