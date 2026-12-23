# The actual primitive Klein cap determines the Casson–Alexander coefficient and excludes odd large winding at breadth two

Use the [actual simply connected genus-two primitive hyperbolic cuff chart](poincare-r03-a-genus-two-simply-connected-one-bank-cuff-must-be-primitive-with-hyperbolic-exterior.md). Put \(p=|s|\) and \(q=|r|\) for its genuine coprime Klein parameters, so \(p\) is positive odd and \(q\ge1\). Orient the original manifold so that the true integral surface-framed surgery coefficient of \(b\) is \(+4q\). The actual cap has one of the two orientations \(\epsilon P(p,q)\), \(\epsilon\in\{+1,-1\}\), of the standard prism manifold specified in §1. Its orientation sign and the actual Alexander coefficient \(A=\Delta_b''(1)/2\) satisfy
\[
  A=\epsilon\left(\frac p4-2q\,s(p,q)\right)
            +\frac{(4q-1)(2q-1)}{12},
\]
where \(s(p,q)\) is the ordinary Dedekind sum. At most one side of this formula is integral as \(\epsilon\) varies, so it determines the actual oriented sign and coefficient from the given \(p,q\).

If \(\Delta_b\) has Laurent breadth at most two and \(q\ge2\), then necessarily
\[
 \epsilon=-1,\qquad p\equiv3\pmod4,\qquad
 q\ \text{even},\qquad
 q^2-1\le p\le \frac{5q^2-6q+1}{3}.
\]
In particular determinant one in this breadth range forces \(q=1\) and \(\Delta_b=1\). This is a necessary calculation in the supplied actual knot chart; it neither forces Alexander breadth two nor recognizes the original manifold.

## 1. The actual prism marking, including the regular case, and exact normalizations

Use the actual alternate disk-with-two-cones fibration of the capped Klein bundle from the [marked torsion pairing calculation](poincare-r03-the-actual-primitive-klein-cap-forces-a-square-linking-residue-modulo-four-r.md), §1. Before filling, its genuine fibre \(u=x^2\) and actual three boundary sections \(a=x,b'=x^{-1}v^{-1},c=v\) have product one, with \(a^2=u,b'^2=u^{-1}\); the third solid torus fills exactly \(c^s u^r\). Orienting the third slope so that \(p=|s|\), its pair in these coordinates is \((p,r\,\operatorname{sgn}s)\). Changing the first section to \(au^{-1}\) makes its pair \((2,1)\), as on the second port, and makes the section product equal to \(u^{-1}\). These are actual section changes by the regular fibre and preserve the given solid-torus gluing. Thus, up to the global orientation (and mirroring if the signed third parameter is negative), the cap is \(P(p,q)\) with normalized data
\[
       (-1;(2,1),(2,1),(p,q)).
\]
Here \(P(p,q)\), \(p>1\), has the orientation convention of [Ballinger–Ni–Ochse–Vafaee, *The prism manifold realization problem III*, §1](https://dukespace.lib.duke.edu/bitstreams/7a30eb87-fc84-4070-b995-d70c40709d99/download#page=1). No \(S^3\)-surgery realization theorem from that paper is invoked.

For \(p=1\) use the compatible convention \(P(1,q)=-L(4q,2q-1)\), where \(L(n,m)\) here is the orientation of \(n/m\)-surgery on a standard unknot. This is the actual cap up to orientation: its genuine rational star in the preceding marked calculation has central \(0\) and leaves \(2,-2,-1/q\) after taking \(r=q,s=1\) up to mirror. Eliminating the third meridional unknot gives the two leaves and central coefficient \(q\); the resulting chain \([2,q,-2]\) has continued fraction \(4q/(2q+1)\). Thus that star gives \(L(4q,2q+1)\), which is the indicated mirror. These are actual solid-torus substitutions along the marked slopes.

Use the Walker normalization \(\lambda_W(S^3_1(T_{3,2}))=2\), twice ordinary Casson on an integral homology sphere. For \(p>1\), [Ballinger–Ni–Ochse–Vafaee, §2.1, equation (2), printed p. 5](https://dukespace.lib.duke.edu/bitstreams/7a30eb87-fc84-4070-b995-d70c40709d99/download#page=5) gives
\[
 \lambda_W(P(p,q))=\frac{p}{8q}-s(p,q).
\]
This formula continues for the displayed \(p=1\) orientation: the lens formula is \(\lambda_W(L(n,m))=-s(m,n)\) in this normalization, and reciprocity for \(2q-1,4q\) and \(2,2q-1\) gives \(s(2q-1,4q)=1/(8q)-s(1,q)\). This includes \(q=1\).

The original oriented \(M\) has \(\lambda_W(M)=0\), since its group has no irreducible \(\mathrm{SU}(2)\) representation. The general integral-homology-sphere one-knot surgery formula [Lescop, printed p. 981](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=3), doubled to the above normalization, gives for its **actual** \(+4q\) surgery
\[
 \lambda_W(Z)=-s(1,4q)+\frac{\Delta_b''(1)}{4q}.
\]
Equating this with \(\epsilon\lambda_W(P(p,q))\) and using the explicit sum \(s(1,4q)=(4q-1)(4q-2)/(48q)\) gives the stated formula for \(A\). The two candidate values sum to \((4q-1)(2q-1)/6\), which has odd numerator and even denominator, hence is not integral. Since the genuine \(A\) is integral, exactly one sign in the actual chart can occur. This argument never presumes the original homology sphere is standard.

## 2. Exact breadth-two implications

Assume the normalized symmetric polynomial has Laurent breadth at most two, so it is \(1+A(t+t^{-1}-2)\). The determinant of the actual branched double equals \(|\Delta_b(-1)|\) by the ordinary cyclic-cover Alexander calculation (specialize the infinite cyclic module at the nontrivial double character, then fill its true meridian); by the [actual marked branch determinant](poincare-r03-the-actual-genus-two-branch-determinant-is-the-cable-order-times-the-klein-index.md) and primitive winding it is \(p=|s|\). Thus \(1-4A=\sigma p\) with the unique sign \(\sigma\) making \(\sigma p\equiv1\bmod4\). If \(q=1\), the Casson formula reads \(A=(1+\epsilon p)/4\), hence \(\epsilon=-\sigma\), and in particular \(p=1\) gives \(A=0\).

For \(q\ge2\) compare the same two expressions for \(A\):
\[
  \frac{(\epsilon+\sigma)p}{4}
    = \frac14+2\epsilon q\,s(p,q)-\frac{(4q-1)(2q-1)}{12}.
\]
Dedekind's definition expresses the sum as the dot product of the vector \(i/q-1/2\) for \(1\le i<q\) and its permutation by the unit \(p\); by Cauchy–Schwarz,
\[
       |s(p,q)|\le s(1,q)=\frac{(q-1)(q-2)}{12q}.
\]
So the right-hand side is at most \((1-q^2)/2<0\), forcing \(\epsilon=\sigma=-1\) and \(p\equiv3\bmod4\). Applying both signs of the same bound, now to the exact equality
\[
     p/2=\frac{(4q-1)(2q-1)}{12}-\frac14+2q\,s(p,q),
\]
gives \(q^2-1\le p\le(5q^2-6q+1)/3\).

Finally if \(q\) is odd, the signed congruence calculation in [Ballinger–Ni–Ochse–Vafaee, Lemma 2.3 proof, printed pp. 5–6](https://dukespace.lib.duke.edu/bitstreams/7a30eb87-fc84-4070-b995-d70c40709d99/download#page=5) works with the same actual orientation sign. Explicitly, from the fractional-part definition of \(s(p,q)\), modulo integers
\[
 \lambda_W(P(p,q))
    \equiv \frac p{8q}-\frac{p(q-1)(2q-1)}{6q}
                            +\frac{p(q-1)}4 .
\]
Multiply by \(24q\). For odd \(q\) this is \(3p\equiv-p\bmod4\). On the true surgery side the same product is
\[
 -(2q-1)(4q-1)+6\Delta_b''(1)\equiv1\bmod4,
\]
since \(\Delta_b''(1)=2A\). Hence \(\epsilon p\equiv-1\bmod4\). But \(\epsilon=-1,p\equiv3\bmod4\) gives \(\epsilon p\equiv1\bmod4\), a contradiction. Therefore \(q\ge2\) is even. In particular \(p=1\) is incompatible with \(q\ge2\) in this actual breadth range, and the \(q=1\) calculation gives precisely \(\Delta_b=1\).
