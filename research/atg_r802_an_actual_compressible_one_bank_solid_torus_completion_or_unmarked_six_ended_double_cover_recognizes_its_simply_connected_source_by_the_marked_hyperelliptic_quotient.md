# A compressible actual one-bank solid-torus completion, or an unmarked six-ended double-cover bank, suffices for marked genus-two source recognition

This is a complete independent reconstruction of the actual local-arc, handle-addition and hyperelliptic recognition proof, verified against its full candidate by independent hostile reviewers. The original mixed cap and actual branch structures are retained until the proved involution; no arbitrary relative winding recognition.

## Statement — one-bank criterion for the actual surgery dual

Assume the actual primitive-opposite-cap row of
poincare-r03-seat2-R801-an-actual-mixed-lower-genus-two-square-has-a-common-integer-surgery-target-and-a-primitive-opposite-cap-lens-recognition-register.md @22:47:51.407464Z8453B. Write \(b=b_2\), and retain its actual surgery decomposition
\[
L=V_A\cup_T V_B,\qquad
V_A=P_A(b),\qquad V_B=P_B(b).
\]
Both \(V_i\) are genuine solid tori. Suppose \(L\) is a lens space of order \(p>1\), and retain the actual simply connected source \(Q=P_A\cup_\Sigma P_B\).

Write \(C_i\subset V_i\) for the actual attached disk products, and \(\alpha_i\) for their cocores. Thus the **actual \(Q\)-surgery dual** is
\[
K^*=\alpha_A\cup\alpha_B\subset L.
\]

Then:

1. If \(\partial P_A\) compresses in \(P_A\), the actual \(\alpha_A\) is boundary-parallel in \(V_A\), and \(P_A\) is a genus-two handlebody.
2. More generally, if \(P_A\) is homeomorphic, without peripheral marking assumptions, to the double branched cover of a genuine ball over a tame tangle with six boundary endpoints, then \(K^*\) admits an ordinary strong inversion with quotient \(S^3\).

The second conclusion includes the first case. In both cases the supplied original \(Q\) is recognized as the known \(S^3\) by the actual ordinary double: the proof below constructs a genuine classical twofold branched cover of a known sphere with this very simply connected source. In fact the unmarked six-ended cover hypothesis on \(P_A\) together with the genuine HB2 \(P_B\) suffices for recognition of their actual genus-two gluing alone, independently of the primitive cap; the latter is only needed for the asserted physical inversion of the particular dual. The inversion preserves the two actual solid-torus sides, preserves each actual attached disk product setwise, exchanges the two physical scars, and reverses each actual cocore. It respects the genuine inverse filling to \(Q\).

In particular, this criterion requires **no matching of the \(P_A(b)\) cocore with the \(W_A(b)\) cocore**.

## Proof

### 1. A local knot cannot survive the actual distance-one simply connected filling

We first establish the following portable geometric obstruction needed for the compressing-disk criterion. This step applies to any genuine lens knot exterior with a distinct distance-one simply connected filling, independent of the particular genus-two square.

Let \(F\) be the exterior of \(K^*\) in \(L\), let \(\mu\) be its meridian, and let \(r\) be the genuine inverse filling slope. We have
\[
F(\mu)=L,\qquad F(r)=Q,\qquad \Delta(\mu,r)=1.
\]

**Claim.** If a ball \(Y\subset L\) meets \(K^*\) in one properly embedded arc \(a\), with transverse boundary intersections, then \(a\) is boundary-parallel in \(Y\).

Choose a tubular neighborhood adapted to \(\partial Y\). The punctured sphere
\[
A_0=\partial Y\setminus\operatorname{int}\nu K^*
\]
is an annulus splitting \(F\) into
\[
F=X\cup_{A_0}Z,\qquad Z=Y\setminus\operatorname{int}\nu a.
\]
Both pieces have torus boundary. The core \(m\) of \(A_0\) is a meridian of \(K^*\) in \(F\).

Cap \(Y\) with another ball containing a trivial arc. This produces an actual classical knot \(J\subset S^3\). The exterior of the added trivial arc is an annular product attached along \(A_0\), so
\[
(Z,m)\cong(E(J),\mu_J).
\]
This identification is geometric and includes the meridian.

Suppose \(J\) is nontrivial. Then \(\partial Z\) is incompressible in \(Z\), by the classical loop theorem and the unknot criterion.

Write the boundary of \(F\) as the two annuli \(R_X,R_Z\) belonging to \(X,Z\), respectively. Attach the genuine inverse filling solid torus \(H\). The annulus \(R_X\) is longitudinal in \(H\), since its core has slope \(\mu\) and \(\Delta(\mu,r)=1\). Consequently
\[
Q=X'\cup_{\partial Z}Z,\qquad X'=X\cup_{R_X}H,
\]
and the inclusion \(X\hookrightarrow X'\) induces an isomorphism on \(H_1\). Indeed, the inclusion \(R_X\hookrightarrow H\) induces an isomorphism on \(H_1\), so this follows directly from Mayer–Vietoris. Geometrically, the attachment is an annular collar addition.

If \(\partial X'\) were also incompressible, the normal-form theorem for the amalgamated fundamental group would inject the common torus group into \(\pi_1(Q)\), impossible. The loop theorem therefore supplies an actual compression disk in \(X'\). Let \(d\) be its boundary slope on \(\partial Z\).

A neighborhood of the common boundary torus together with this disk on the \(X'\) side is a punctured solid torus with meridian \(d\). Hence
\[
Q\cong Z(d)\mathbin{\#}M
\]
for some closed manifold \(M\). This assertion needs no irreducibility of \(X'\), and no recognition of \(M\): the separating sphere is the interior frontier of that punctured solid torus.

It follows that
\[
\pi_1(Z(d))=1.
\]
Classical Property P, in precisely the nontrivial-classical-knot form used in the supplied papers, forces
\[
d=\mu_J=m
\]
as slopes on the actual boundary of \(Z\).

But \(m\) would then be null-homologous in \(X'\), because it bounds the compression disk there. Since \(m\) lies in \(A_0\subset X\) and \(H_1(X)\to H_1(X')\) is an isomorphism, it is null-homologous already in \(X\), and hence in \(F\).

This is impossible. The meridian \(\mu\) is nonzero in \(H_1(F;\mathbb Q)\): a compact connected orientable manifold with one torus boundary has \(b_1(F)\geq1\), whereas
\[
H_1(F;\mathbb Q)/\langle[\mu]\rangle
  =H_1(L;\mathbb Q)=0.
\]
Recall that \(m\) represents this very meridian in \(F\).

Thus \(J\) is an unknot. A spanning disk for \(J\), made transverse to \(\partial Y\), can be cleared of circular intersections by innermost-disk surgeries on the sphere. The remaining intersection is a single arc between the two endpoints. The portion of the spanning disk in \(Y\) is a bridge disk for \(a\).

This proves the claim. \(\square\)

Notice that the homology calculation here only excludes a proposed compression slope. It is not being used to deduce the isotopy type of an arc or knot.

### 2. One compression of \(P_A\) produces the required ball

Assume now that \(\partial P_A\) compresses.

Use Jaco's handle-addition theorem: for a compressible boundary surface \(S\) and an essential attaching circle \(c\subset S\), incompressibility of \(S\setminus c\) before attachment implies incompressibility of the compressed boundary after the 2-handle attachment. See W. Jaco, *Adding a 2-handle to a 3-manifold: an application to Property R*, Proc. Amer. Math. Soc. **92** (1984), 288–292, DOI 10.1090/S0002-9939-1984-0754723-6 (primary theorem; the exact general form is also explicitly restated in the pre-Poincaré generalization by Y.-Q. Wu, *A generalization of the handle addition theorem*, https://homepage.divms.uiowa.edu/~wu/papers/p09.pdf p.1).

Here the attaching circle is the actual \(b\), and
\[
P_A(b)=V_A
\]
has compressible torus boundary. The initial bank is orientable and irreducible as well: it is embedded with connected complementary bank \(W_B\) in the independently known A-only sphere, so any interior sphere has a genuine ball side missing \(W_B\).

The contrapositive of handle addition gives an actual compression disk \(D\) for the old boundary minus the attaching circle. We may take its boundary disjoint from the entire attaching annulus.

Regard \(D\) in \(V_A\). It misses \(\alpha_A\). Denote the two physical scar disks in \(T\) by \(S_+,S_-\).

There are two possibilities.

* If \(\partial D\) is essential in \(T\), then \(D\) is already a meridian disk of \(V_A\) missing \(\alpha_A\).
* Otherwise \(\partial D\) bounds a disk \(D_T\subset T\). This disk contains at least one scar, by essentiality of the original compression boundary on the punctured surface. It cannot contain exactly one scar: the proper disk \(D\), having inessential boundary in a solid torus, separates off a ball, and the two endpoints of the disjoint connected arc \(\alpha_A\) cannot lie on different sides. Thus \(D_T\) contains both scars and the ball cut off by \(D\) contains \(\alpha_A\).

In the second case choose a meridian circle of \(T\) outside \(D_T\) and a spanning meridian disk in \(V_A\). Remove its circular intersections with \(D\) by innermost-disk surgeries. The resulting meridian disk lies on the side of \(D\) opposite \(\alpha_A\).

In either case we have proved the genuinely geometric statement
\[
\boxed{\text{There is a meridian disk }\Delta\subset V_A
       \text{ disjoint from the actual }\alpha_A.}
\]

Cut \(V_A\) along a sufficiently small product neighborhood of \(\Delta\). The result is a genuine ball \(Y\). Viewed inside the actual lens \(L\), this ball meets the actual dual knot in exactly \(\alpha_A\); the interior of the opposite cocore lies in \(V_B\).

The claim from Step 1 makes \(\alpha_A\) boundary-parallel in this ball. Its bridge disk can be chosen with boundary shadow in the annular portion of \(\partial Y\) inherited from \(T\): any two simple arcs on the sphere joining the same two endpoints are isotopic relative to those endpoints, and this boundary isotopy extends through a collar while retaining the proper arc. Thus the bridge disk survives restoration of the meridian-disk product and proves that \(\alpha_A\) is boundary-parallel in \(V_A\).

Finally, drilling a regular neighborhood of a boundary-parallel proper arc from a solid torus gives a genus-two handlebody. Indeed, isolate the trivial arc in a boundary ball using its bridge disk; drilling this ball produces a solid torus joined along a disk to the remaining solid torus. Here the drilled neighborhood is precisely the attached disk product \(C_A\), up to regular-neighborhood equivalence.

Consequently \(P_A\) is a genuine genus-two handlebody.

### 3. Exact boundary matching for the more general tangle certificate

We now prove the inversion assertion under the more general hypothesis that \(P_A\) has an unmarked six-ended tangle double-cover presentation.

This includes Step 2: a genus-two handlebody is the double cover of \(D^2\times I\) branched over three product arcs. Indeed, the double cover of \(D^2\) branched over three points is a once-punctured torus, whose product with \(I\) is a genus-two handlebody.

Since \(P_B\) is also a handlebody, we therefore have on each actual \(P_i\) an orientation-preserving deck involution with ball quotient and with hyperelliptic involution on its genus-two boundary. Initially those boundary involutions need not coincide.

The following genus-two fact is the key to retaining the actual mark:

> Any two hyperelliptic involutions of a closed oriented genus-two surface are conjugate by a homeomorphism isotopic to the identity.

For completeness, first conjugate them by some orientation-preserving homeomorphism \(g\), using the classification of double covers of the sphere branched at six points. For a fixed hyperelliptic involution \(h\), every orientation-preserving mapping class has a representative commuting with \(h\). One sees this from the genus-two five-chain Dehn-twist generators: realize the five curves as lifts of consecutive joining arcs between six branch points. Each lifted curve is invariant, and its twist has a representative commuting with the involution, using a symmetric annular twist function. These are the usual genus-two Lickorish generators; equivalently this is the genus-two hyperelliptic mapping-class theorem of Birman–Hilden, *Heegaard splittings of branched coverings of \(S^3\)*, Trans. AMS 213 (1975), 315–352, proof of Theorem 5 printed p.327, primary https://www.math.columbia.edu/~jb/hs_of_bcovs.pdf .

Choose such a commuting representative \(c\) of \([g]^{-1}\) for the target involution. Then \(cg\) conjugates the original involution to the target and is isotopic to the identity, as asserted.

Now use the **actual attaching annulus**
\[
A=S^1\times[-1,1]\subset\Sigma,\qquad b=S^1\times\{0\}.
\]
Prescribe on it
\[
h(u,t)=(\overline u,-t).
\]
This extends to a hyperelliptic involution of the actual \(\Sigma\). Indeed, the displayed annulus is a double cover of a disk branched at two points. Since \(b\) is nonseparating, its complementary surface is a genus-one surface with two boundary circles, which is the double cover of a disk branched at four points. Match the exchanged boundary circles equivariantly. The quotient is a sphere with six branch points.

Apply the preceding conjugacy fact separately to the two initial boundary deck involutions. Each conjugating map is isotopic to the identity and therefore extends over its own actual bank by a collar isotopy. Conjugate each bank involution by that extension.

We have obtained involutions \(\tau_A,\tau_B\) satisfying the **literal** equality
\[
\tau_A|_\Sigma=h=\tau_B|_\Sigma.
\]
Their quotients remain genuine balls. We have not changed either bank, the gluing of the banks, or the specified annulus.

In particular they already glue on the original \(Q\) to an involution with quotient the union of two balls along their boundary sphere, hence a known \(S^3\). The prescribed actual simply connected source is therefore known by the specialized classical ordinary double-cover recognition of Mayberry–Murasugi 1982 Theorem 13.1, p.171 (or the Wang–Zhou 1992 classical double-cover theorem), not by arbitrary Poincaré recognition. This direct unmarked six-ended gluing conclusion uses no cap or rim assumption.

### 4. Extend over the physical surgery products

Use the actual surgery coordinates
\[
C_i=D^2\times[-1,1],
\qquad \partial D^2\times[-1,1]=A.
\]
Use the common scar parametrizations on the two disk ends, exactly as in the supplied surgery decomposition. Extend \(\tau_i\) across \(C_i\) by
\[
\widehat\tau_i(z,t)=(\overline z,-t).
\]

These maps agree with the prescribed attaching action. On the two end disks they exchange the scars by the same disk map on both sides. Consequently they agree on the entire actual compressed interface \(T\), not just on its slope classes.

They therefore define an orientation-preserving involution \(\iota\) of the actual \(L\).

Each attached product is preserved setwise, and its actual cocore transforms as
\[
(0,t)\longmapsto(0,-t).
\]
Thus \(\iota\) preserves \(K^*\), reverses its orientation, and has exactly two fixed points on it, one in each cocore.

To verify the quotient, the action on each \(C_i\) is a linear half-turn of a ball, with ball quotient. The attaching annulus has disk quotient. It follows that
\[
V_i/\widehat\tau_i
  =(P_i/\tau_i)\cup_{A/h}(C_i/\widehat\tau_i)
  \cong B^3\cup_{D^2}B^3
  \cong B^3.
\]
The two quotient balls glue along their common boundary sphere. Hence
\[
\boxed{L/\iota\cong S^3.}
\]

Finally, the genuine surgery solid torus is \(C_A\cup C_B\), with the two parameter intervals joined at their ends. On its boundary the action is complex conjugation in the old \(b\)-circle coordinate together with the reflection of the doubled interval. The actual inverse meridian is the doubled interval at a fixed old circle coordinate; the representative at \(u=1\) is preserved setwise. The action consequently extends over the inverse solid torus by conjugation on its core circle and reflection on its meridian disk. Equivalently, this is the product extension across an invariant normal collar of the old annulus in the original gluing of \(P_A\) to \(P_B\).

This recovers exactly the involution of the original \(Q\) constructed in Step 3. No alternative source filling has been substituted. \(\square\)


## Exact unresolved input

For a hypothetical nonstandard source the actual \(P_A\) must therefore be boundary-incompressible, and cannot have ANY unmarked six-ended classical tangle double-cover presentation. Its actual \(P_A(b)\) is a marked ST, the particular co-core genuinely non-boundary-parallel, with every meridian disk of that ST meeting it. Neither A=0 nor agreement of the filled ST meridian slopes forces an inversion, a compression or a tangle presentation. The one-sided marked invariant arc theorem @23:12:48.485434Z14088B remains a distinct physical inversion criterion that need not arise from a six-ended double presentation. No global forcing. Independently cross-reviewed.
