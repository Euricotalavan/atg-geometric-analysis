# A true regular level of the preferred-zero cover reads the entire second homology of the opposite cut

Keep the [actual character-zero torus cut and cyclic cover](poincare-r03-an-actual-character-zero-torus-cut-has-a-marked-cyclic-cover-extension-in-preferred-zero-surgery.md), with \(Z\) actual preferred-zero surgery on a knot in an integral homology sphere, genuine core \(\mu\) of character one, and actual cut \(Z=E\cup_T N\) with \(\chi|_{H_1(N)}=0\). Let \(\widetilde E\) be its connected restriction of the genuine cyclic cover and \(\Lambda=\mathbb Z[t,t^{-1}]\).

There is an actual compact oriented regular level \(\widetilde F\subset \operatorname{int}\widetilde E\), possibly disconnected, whose total class freely generates \(H_2(\widetilde E;\mathbb Z)\cong\Lambda\). For the unique genuine lifted torus \(\widetilde T\) in the region between this level and its next translate, the exact marked relation is
\[
                           [\widetilde T]=\pm(t-1)[\widetilde F].
\]
In particular the image from all genuine boundary lifts is precisely \((t-1)\Lambda[\widetilde F]\). This is a statement about the specified actual preferred-zero cover, not that its first Alexander module vanishes or that \(Z\) or \(E\) fibres.

## 1. Choose a true regular level and check its ambient generator

Because \(\chi\) vanishes on the whole \(N\), it lifts to \(H^1(Z,N;\mathbb Z)\). Realize this by a genuine circle map \(g:Z\to S^1\) constant on \(N\) and a small actual outer collar. Explicitly the quotient by \(N\) realizes integral \(H^1\) by a based circle map; one may first collapse a collar enlargement of \(N\), which has the same restriction condition, then smooth away from a smaller such collar while keeping its constant value. Lift to \(\widetilde g:\widetilde Z\to\mathbb R\) with \(\widetilde g(tx)=\widetilde g(x)+1\). This is proper: a compact fundamental set of lifts of finitely many actual cells has bounded \(\widetilde g\), and over any bounded target interval only finitely many integer translates of that compact set can meet its preimage. Each true lifted \(N\)-copy has one constant value \(\theta_0+n\), \(n\in\mathbb Z\), since the whole piece and its collar were constant.

Choose a regular value \(r\) off \(\theta_0+\mathbb Z\), also regular for the restriction to the genuine lifted core. Then \(\widetilde F=\widetilde g^{-1}(r)\) is an actual closed compact oriented surface in the interior of \(\widetilde E\). Its algebraic intersection with the full real lift of the old core is one: that lift is a single properly embedded line, because the actual core has character one, and along it \(\widetilde g(s+1)=\widetilde g(s)+1\) in its orientation. Hence the restriction is a proper real-valued map of signed degree one, whose signed preimages count the actual intersections. Compact surface cycles pair homologically with this proper oriented line: the intersection boundary identity uses only a compact chain, so no intersections at infinity are involved.

By the [actual preferred-zero cover computation](poincare-r03-an-actual-character-zero-torus-cut-has-a-marked-cyclic-cover-extension-in-preferred-zero-surgery.md#1-the-true-preferred-zero-cover-has-one-deck-fixed-second-class), \(H_2(\widetilde Z)=\mathbb Z\). The real capped original Seifert lift represents its generator: its longitude-cap part maps once to the genuine lifted longitude under the old Mayer–Vietoris connecting map. It meets the true lifted core once, in its chosen cap disk. Thus pairing with the oriented lifted core is exactly an isomorphism from \(H_2(\widetilde Z)\) to \(\mathbb Z\). In particular the new level has the true generator as its ambient class, even though its connectedness is not prescribed.

## 2. The genuine region gives the entire module

The true relative pair has \(H_3(\widetilde Z,\widetilde E)=\Lambda\) from the relative fundamental classes of the separately lifted compact \(N\)-copies, by genuine collared excision. Also \(H_3(\widetilde Z)=0\) since this connected manifold is noncompact. The actual boundary homomorphism sends one relative class to its own oriented lifted \(T\). As the next map \(H_2(\widetilde Z)\to H_2(\widetilde Z,\widetilde E)\) is zero by the previous deck-fixed computation, the pair gives
\[
                  0\longrightarrow \Lambda[\widetilde T]
                      \longrightarrow H_2(\widetilde E)
                      \longrightarrow H_2(\widetilde Z)
                      \longrightarrow 0 .
\]

In the genuine subset \(\widetilde g^{-1}([r,r+1])\cap\widetilde E\), compactness follows from properness. Its ambient level boundary is the actual pair \(\widetilde F, t\widetilde F\), with opposite induced signs. Its only other boundary is the unique whole lifted \(T\) at the constant value \(\theta_0+n\) strictly between \(r\) and \(r+1\); each other genuine lifted collar stays wholly outside the interval. This is an actual compact oriented relative collar region, with its indicated boundary after harmless rounding. Its boundary therefore gives exactly \([\widetilde T]=\pm(t-1)[\widetilde F]\) in \(H_2(\widetilde E)\).

The new level maps onto the ambient generator and the actual torus class generates the whole free relative kernel. This relation therefore shows that \([\widetilde F]\) generates \(H_2(\widetilde E)\) as a \(\Lambda\)-module. If \(P(t)[\widetilde F]=0\), projection to \(H_2(\widetilde Z)=\Lambda/(t-1)\) gives \(P(1)=0\); write \(P=(t-1)Q\). The genuine torus generator injects as a free \(\Lambda\) class, so \(\pm Q[\widetilde T]=0\) forces \(Q=0\). This proves free cyclicity, the entire marked boundary image statement, and the indicated exact relation without selecting a fibre or arbitrary map-level connectedness.