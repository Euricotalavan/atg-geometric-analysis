# A genuine Alexander-unit cuff retains exact bounded finite registers on every cyclic branched reciprocal cover

Fix a supplied actual genus-\(g\ge2\) integral-homology-sphere splitting \(M=A\cup_S B\), prescribed positive page genera \(r+s=g\), a unit-filling distance target \(L\), and a finite-group order bound \(N\ge1\). Put \(G=\pi_1(M)\). One can choose a single actual disk-seeded Alexander-unit cuff in the [genuine high-distance hyperbolic reciprocal family](poincare-r03-a-genuine-alexander-unit-cuff-has-arbitrarily-high-distance-hyperbolic-reciprocals-with-a-prescribed-finite-target-blind-range.md) such that for every \(q\in\mathbb Z\), every \(d\ge1\), and every finite target \(\Gamma\) of order at most \(N\), the actual \(d\)-fold cyclic cover \(Y_{d,q}\) of its true \(1/q\) filling branched over the **genuine filling core** satisfies
\[
            \operatorname{Hom}(\pi_1(Y_{d,q}),\Gamma)
                 \ \longleftrightarrow\
            \operatorname{Hom}\!\left(\mathop{*}_{i=1}^{d}G,\Gamma\right)
\]
in an exact simultaneous-conjugation-equivariant bijection. On the known standard \(S^3\) original this excludes every nontrivial finite quotient of order at most \(N\) on each such cover. It is an exact representation register, not a group or manifold identification.

These genuine covers are integral homology spheres for **all** \((d,q)\). All but finitely many pairs give geometrically hyperbolic covers; an explicit sufficient normalized-length test is below. Among those passing that test, volumes distinguish all distinct cover degrees, and within each fixed degree they distinguish each sufficiently late signed denominator tail separately. At \(q=0\) the claim is about the actual branched cover of the unchanged meridional original, not a hyperbolicity or group-recognition assertion about that original.

## 1. The same actual old exterior has the marked finite register for the wreath targets

Choose the actual separating disk seed \(c_0\) and the same-surface genuine center \(\delta\) of the old-level high-distance family. Put
\[
             e=\operatorname{lcm}(1,\ldots,N)
\]
and choose one sufficiently late \(k\in e\mathbb Z\). Its actual \(c_k=T_\delta^k(c_0)\) gives an Alexander-unit knot with genuine hyperbolic exterior \(E\). Let \(P=\pi_1(E)\) and \((\mu,\lambda)\) be the genuine old peripheral basis.

Fix any \(d\ge1\), let \(W=\Gamma^d\rtimes C_d\) with the cyclic coordinate permutation, and take the genuine meridian reduction \(\chi:P\to C_d\). In every \(W\)-representation **projecting to \(\chi\)**, the two actual bank images lie in the base \(\Gamma^d\): the genuine meridian winds once around the two-edge gluing graph and every bank lies at a vertex, and equivalently the graph character is the actual cyclic reduction of the meridian generator of \(H_1(E)\). The base \(\Gamma^d\) has exponent dividing \(e\), independent of \(d\). We do **not** assert an exponent bound independent of \(d\) on the whole wreath product.

Apply the actual old-level version of the [finite disk-seed exterior comparison, §1](poincare-r03-the-actual-alexander-unit-twist-family-retains-the-entire-finite-binary-surgery-register-of-its-disk-bounding-seed.md#1-freeze-the-two-genuinely-based-page-restrictions-including-at-the-meridional-seed) to exactly these restricted assignments. In the genuine two-page exterior presentation use the two unchanged vertex groups \(\pi_1(A),\pi_1(B)\) and their actual marked bordered page restrictions on the two real half-tube shoulders. Take the common cuff point off the \(\delta\)-annulus, fixed by the actual twist, and use that very point for the radial half-tube span giving the true stable meridian \(\mu\). The annular level longitude is the actual cuff word. As a based surface map the separating twist \(T_\delta^k\) fixes one \(\delta\)-shore and conjugates the other by \(\delta^{\pm k}\). Each actual bank restriction takes values in the exponent-\(e\) base, so those powers disappear in **both** true page equations. The assigned stable meridian is arbitrary subject to projecting to \(1\), and its actual full value is unchanged by this comparison. At the seed the two-page van Kampen calculation is a group pushout; it does not require either page map to inject. The true disk seed is a local unknot in a ball, giving \(G*\langle\mu\rangle\), with its seed disk longitude trivial. In particular every \(W\)-assignment projecting to \(\chi\) at the chosen time kills the genuine \(\lambda\). The comparison is a bijection to seed assignments with that same cyclic reduction and the same full value on \(\mu\). This proves the marked restricted finite register with no restriction on \(d\).
## 2. The true local branched filling and its exact induced representation

Write \(\alpha=\mu\lambda^q\) for the true unit filling slope, and \(\chi:P\to C_d\) for the actual meridian reduction, with \(\chi(\mu)=1\) and \(\chi(\lambda)=0\). The unbranched cover of the actual exterior belonging to \(P_d=\ker\chi\) has one lifted cusp, with basis \(\widetilde\mu,\widetilde\lambda\) mapping to \(\mu^d,\lambda\). Since \((\alpha,\lambda)\) is the actual filling meridian–longitude basis, the product branched solid-torus map \((z,t)\mapsto(z^d,t)\) extends this cover precisely by the true lifted meridian
\[
                   \alpha^d=\mu^d\lambda^{dq}
                          =\widetilde\mu\,\widetilde\lambda^{\,dq}.
\]
This constructs the actual cover of the filled manifold branched over its filling core. In particular \(\pi_1(Y_{d,q})=P_d/\langle\!\langle\alpha^d\rangle\!\rangle\), with this curve on its genuine lifted cusp. The actual commutator subgroup of \(P\) is perfect by the integral unit Alexander module. It is contained in \(P_d\) and hence in \([P_d,P_d]\), while \(P_d\) modulo it is \(d\mathbb Z\) under the original true meridian abelianization. Thus \(H_1(P_d;\mathbb Z)=d\mathbb Z\), generated by \(\mu^d\), and \(\lambda\) maps to zero there. The true filling relation kills that generator, giving \(H_1(Y_{d,q};\mathbb Z)=0\); orientation and Poincaré duality give the claimed integral sphere homology, with no geometry assumption.

For explicit induction use \(C_d\) indices \(0,\ldots,d-1\), and multiplication in \(W\) given by
\[
      (f,s)(g,t)=((f_i g_{i+s})_i,s+t).
\]
All coordinate subscripts are taken modulo \(d\). Inflate any \(\rho:\pi_1(Y_{d,q})\to\Gamma\) to \(P_d\), and define
\[
   \Psi_\rho(w)=((\rho(\mu^i w\,\mu^{-[i+\chi(w)]}))_i,\chi(w)),
\]
where brackets select the representative in \(\{0,\ldots,d-1\}\). The argument in each coordinate is an actual kernel element. Cancellation of the middle transversal powers proves that the coordinate for \(w w'\) is the product of coordinate \(i\) for \(w\) and coordinate \(i+\chi(w)\) for \(w'\), so this is a homomorphism. The coordinate \(0\) recovers \(\rho\) on \(P_d\). Since \(\mu\) and \(\alpha\) commute in the real cusp and \(\rho(\alpha^d)=1\), the induced \(\Psi_\rho\) kills \(\alpha^d\) as a wreath element. The genuine representation register for \(W\) forces \(\Psi_\rho(\lambda)=1\); hence \(\Psi_\rho(\mu)^d=1\) and in particular \(\rho(\mu^d)=1\). In the induction formula for \(\mu\), every coordinate is then trivial, including the single wraparound coordinate. Thus \(\Psi_\rho(\mu)=\sigma\), the pure cyclic shift with base coordinates all one.

Conversely take any \(\Psi:P\to W\) with \(\Psi(\mu)=\sigma\). Its projected map to \(C_d\) is exactly \(\chi\) because the actual \(H_1(P)\) is infinite cyclic on \(\mu\); also \(\Psi(\lambda)=1\) by the finite register. The coordinate \(0\) of \(\Psi|_{P_d}\) is a homomorphism and it kills \(\alpha^d\), so gives the actual branched filling representation. These constructions are inverse: if \(\Psi(w)=(f,s)\), applying \(\Psi\) to \(\mu^i w\mu^{-[i+s]}\) gives \(\sigma^i(f,s)\sigma^{-[i+s]}\), whose coordinate \(0\) is \(f_i\). For conjugation by a fixed element of \(\Gamma\) on \(\rho\), induction conjugates \(\Psi_\rho\) by the corresponding constant-coordinate tuple in \(W\), which commutes with \(\sigma\).

Finally apply the genuine marked seed register to those wreath homomorphisms with \(\mu=\sigma\). In the comparison \(G*\langle\mu\rangle\), the map on \(G\) must land in \(\Gamma^d\) because \(G\) is perfect and \(C_d\) abelian; there is no further restriction. Thus the comparison set is literally \(\operatorname{Hom}(G,\Gamma^d)=\operatorname{Hom}(*_{i=1}^{d}G,\Gamma)\). Conjugation by the constant-coordinate tuple is the usual simultaneous conjugation on the \(d\) chosen homomorphisms. This establishes the asserted marked finite register for arbitrary supplied \(G\). It does not give an isomorphism of the actual branched filling group with that free product.

## 3. A true normalized-length screen uniform over all cover degrees

The actual unbranched exterior cover for each \(d\) is a complete finite-volume one-cusp hyperbolic manifold of volume \(d\operatorname{Vol}(E)\), by lifting the genuinely marked metric. On any fixed embedded horotorus \(T\) in \(E\), let \(v_\mu,v_\lambda\) be the actual peripheral vectors and \(A_T\) its area. The unique true lifted horotorus has area \(dA_T\), and its actual filling slope \(\widetilde\mu+dq\widetilde\lambda\) has vector \(d(v_\mu+qv_\lambda)\). The normalized length on that genuine cover is exactly
\[
                  \mathcal L_{d,q}
                     =\sqrt d\,\frac{\|v_\mu+q v_\lambda\|}{\sqrt{A_T}}.
\]
By [Hodgson–Kerckhoff Theorem 1.3, arXiv physical p. 5](https://arxiv.org/pdf/math/0204345#page=5), \(\mathcal L_{d,q}\ge7.515\) suffices for the actual closed branched filling to be hyperbolic. The base normalized length is positive for every \(q\in\mathbb Z\), has positive minimum over that discrete set, and tends to infinity as \(|q|\to\infty\). Hence the screen holds outside a finite box of \((d,q)\), including all sufficiently high degrees even at \(q=0\).

In the range of that same test the [Hodgson–Kerckhoff Corollary 6.7, arXiv physical p. 42](https://arxiv.org/pdf/math/0204345#page=42) and the volume decrease in its proof put the actual volume into \([d\operatorname{Vol}(E)-0.329,\ d\operatorname{Vol}(E)]\). These intervals are disjoint for all distinct \(d\), since a one-cusped orientable finite-volume hyperbolic manifold has volume at least \(2.0298\), as recalled there. For any fixed \(d\) the genuine slope denominators \(dq\) form a subsequence of the ordinary reciprocal tails on its single true lifted cusp. The [Neumann–Zagier one-cusp volume argument](poincare-r03-a-genuine-alexander-unit-cuff-has-arbitrarily-high-distance-hyperbolic-reciprocals-with-a-prescribed-finite-target-blind-range.md#2-the-actual-large-reciprocal-tail-is-geometric-and-volume-separates-it) therefore distinguishes every sufficiently positive \(q\) and, separately, every sufficiently negative \(q\) within the same degree. All volume comparisons distinguish unmarked homeomorphism types by Mostow–Prasad, and the finite-register conclusion does not rely on these geometric tests.
