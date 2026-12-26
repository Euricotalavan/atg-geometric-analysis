# The actual cyclic rational homology sphere cover Tate group order is its marked Bockstein cup defect

**R581.** Supply a genuine connected ordinary cyclic covering \(f:N\to W\) of degree \(n\ge2\) between closed connected oriented rational homology 3-spheres, with its actual surjective covering character \(\chi:H_1(W;\mathbb Z)\to\mathbb Z/n\). View \(\chi\) as the corresponding integral-mod-\(n\) cohomology class of degree one. Write
\[
 c=(\beta_n\chi)\cap[W]\in H_1(W;\mathbb Z),\qquad
 q=\big\langle\chi\smile\overline{\beta_n\chi},[W]_n\big\rangle\in\mathbb Z/n ,
\]
where \(\beta_n:H^1(W;\mathbb Z/n)\to H^2(W;\mathbb Z)\) is the actual Bockstein for \(0\to\mathbb Z\xrightarrow{n}\mathbb Z\to\mathbb Z/n\to0\), bar is reduction modulo \(n\), and \([W]_n\) is the oriented mod-\(n\) fundamental class. Then the actual cyclic deck action on \(T=H_1(N;\mathbb Z)\) has Tate groups
\[
 \widehat H^{-1}(C_n;T)\cong \widehat H^0(C_n;T)
       \cong \mathbb Z/d,\qquad d=\gcd(n,\widetilde q),
\]
where \(\widetilde q\) is any integer representative of \(q\). In particular \(\gcd(n,0)=n\). This determines their order exactly from the marked downstairs linking pairing and character, not just a bound. It does not require trivial deck action.

## Proof

Let \(E=H_1(W;\mathbb Z)\) and \(A=\operatorname{im}(f_*:T\to E)=\ker\chi\). The [actual cyclic Tate theorem](poincare-r03-an-actual-cyclic-rational-homology-sphere-cover-has-cyclic-tate-homology-groups-of-order-dividing-its-degree.md), §1, identifies the first Tate group with \(A\cap A^\perp\) inside the actual downstairs nonsingular linking form \(b_W\); §2 identifies the other with its Pontryagin dual.

The class \(c\) is the actual linking dual to the character \(\chi/n:E\to\mathbb Q/\mathbb Z\). In detail, lift a mod-\(n\) cocycle representing \(\chi\) to an integral 1-cochain \(u\); then \(v=du/n\) is an integral 2-cocycle representing \(\beta_n\chi\). The rational cochain \(u/n\) modulo integral cochains represents the \(\mathbb Q/\mathbb Z\)-valued character \(\chi/n\); its Bockstein for \(0\to\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\to0\) is precisely \(v\). As \(W\) is a rational homology sphere, this latter Bockstein is an isomorphism. By the standard cohomological linking form (see [Conway–Friedl–Herrmann, *Linking forms revisited*, §2.2, definition and Lemma 2.4, authors' version, p.6](https://friedl.app.uni-regensburg.de/papers/linking-forms-081217.pdf#page=6)), we have
\[
 b_W(c,e)=\frac{\chi(e)}{n}\quad\text{in }\mathbb Q/\mathbb Z.
\]
Equivalently, for an integral 1-cycle \(z\) representing \(e\), choose a 2-chain \(D\) with \(\partial D=mz\) for a positive integer \(m\). The linking intersection formula against the Poincaré dual of \(v\), evaluated modulo integers, gives \(v(D)/m=u(z)/n\). This follows by representing the dual cocycle by transverse intersection with a cycle for \(c\), or by changing \(v\) by an integral coboundary, which changes \(v(D)/m\) by an integer. Opposite global signs of the linking convention do not change any following subgroup or order.

Since \(\chi\) is surjective, the actual character \(\chi/n\) has exact order \(n\); nonsingularity thus makes \(c\) an element of exact order \(n\). The identity also makes it annihilate \(A\). All of \(A^\perp\) has order \(n\) (the dual of \(E/A\)), so \(A^\perp=\langle c\rangle\).

The genuine cap/cup evaluation identity and naturality of reduction yield
\[
 \chi(c)=\langle\chi,\ c\bmod n\rangle
        =\big\langle\chi\smile\overline{\beta_n\chi},[W]_n\big\rangle=q;
\]
the possible interchange of the degree-two and degree-one factors causes no sign. Therefore
\[
 A\cap A^\perp=\ker(\chi|_{\langle c\rangle})=\{jc:qj=0\text{ in }\mathbb Z/n\}
\]
has exact order \(\gcd(n,\widetilde q)\). It is cyclic and its dual has the same order, proving the result. In particular, if this cup value is a unit modulo \(n\), all actual Tate groups vanish and the downstairs linking pairing splits orthogonally as \(A\oplus\langle c\rangle\), since their intersection is zero and their orders multiply to \(|E|\). If the cup value is zero, the first Tate group is the whole cyclic \(A^\perp\) of order \(n\). More generally \(A+\langle c\rangle\) has index \(d\) in \(E\), with cyclic quotient, by the same exact character. Replacing the marked character by a unit multiple multiplies \(q\) by its square, hence preserves the gcd. The computation makes no assertion that any prescribed marked pairing, value \(q\), or deck module is realizable as a covering. \(\square\)
