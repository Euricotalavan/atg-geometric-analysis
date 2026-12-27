# The actual separating twist hyperbolic exteriors have an exact cusp volume asymptotic and eventually distinct unmarked types

**R614 — genuine volume distinction of the actual twist family.** Retain the actual marked twist family \(E_n=Q_n\setminus\operatorname{int}\nu a_n\) and genuine two-axis exterior \(E^\ast\) of [the actual two-cusp hyperbolicity theorem](poincare-r03-drilling-both-actual-common-label-annular-and-separating-axes-gives-a-hyperbolic-two-cusp-exterior.md). Put \(V^\ast=\operatorname{Vol}(\operatorname{int}E^\ast)\), and \(V_n=\operatorname{Vol}(\operatorname{int}E_n)\), well-defined for all \(n\) by [the actual hyperbolic twist persistence theorem](poincare-r03-the-actual-separating-twist-family-preserves-hyperbolicity-and-the-marked-four-punctured-sphere-for-every-integer.md). On the true \(\eta\)-cusp choose any Euclidean horotorus, and let the genuine preferred meridian and longitude vectors be \(u,v\) in its Euclidean lattice with area \(A>0\). Set
\[
                     \alpha=|v|^2/A>0,\quad
                     \beta=\langle u,v\rangle/A,\quad
                     \chi=|u|^2/A .
\]
Then in the actual given surgery order,
\[
       \boxed{\displaystyle V^\ast-V_n
             =\frac{\pi^2}{\alpha n^2+2\beta n+\chi}
                                  +O(|n|^{-4})\quad(|n|\to\infty).}
\]
In particular \(V_n\to V^\ast\) from below, and each of the two sequences \(V_n\) for \(n\to+\infty\) and \(V_{-n}\) for \(n\to+\infty\) is eventually strictly increasing. Consequently either sufficiently long signed tail is an infinite sequence of pairwise nonhomeomorphic **unmarked** hyperbolic knot exteriors, also allowing orientation reversal, all giving the same oriented marked annular recipient \(P\) at their transported integral annular slope. We do not assert that the two opposite-sign tails are mutually disjoint, or that their distinct exteriors are all over the original simply connected ambient.

**Proof.** The actual two-tube filling comparison gives \(E_n\) exactly by filling the \(\eta\)-cusp of this same genuine \(E^\ast\) at the actual primitive slope \(\mu_\eta+n\lambda_\eta\), while leaving its true \(a\)-cusp unfilled. This follows from the original two disjoint tubes in \(Q\); the chamber identification and genuine annular framing in the twist theorem transport the other cusp's original markings unchanged. The geometric cusp vector is the genuine \(u+nv\). Its Euclidean length goes to infinity, since \(v\ne0\) and the reverse triangle inequality gives \(|u+nv|\ge |n||v|-|u|\). Its normalized length squared is precisely \(\alpha n^2+2\beta n+\chi\), the positive-definite quadratic form on the real cusp homology normalized by the chosen Euclidean area (independent of scaling the horotorus).

Apply the original Neumann–Zagier, *Volumes of hyperbolic three-manifolds*, [Theorem 1A, printed p.307 / PDF p.1](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1). Their surgery notation explicitly permits leaving a designated cusp unsurgered, so this theorem applies to the actual sequence with \(\eta\) coefficient \((1,n)\) and \(a\) coefficient \(\infty\). With the indicated real cusp quadratic form the first volume loss term is the displayed \(\pi^2/(\alpha n^2+2\beta n+\chi)\); the error in that theorem is \(O((1+n^4)^{-1})\) here, giving the stated formula. The same primary page gives Thurston's strict decrease and volume convergence for long slopes. Alternatively the leading term is positive of order \(n^{-2}\), with error of smaller order, so the displayed formula itself proves both properties along these two signed tails.

For positive integers \(m\) tending to infinity and either fixed sign \(\sigma\in\{+1,-1\}\), put \(q_\sigma(m)=\alpha m^2+2\sigma\beta m+\chi\). The exact asymptotic gives
\[
\begin{aligned}
 V_{\sigma(m+1)}-V_{\sigma m}
  &=\pi^2\left(\frac1{q_\sigma(m)}-\frac1{q_\sigma(m+1)}\right)
        +O(m^{-4})\\
  &=\frac{2\pi^2}{\alpha m^3}+O(m^{-4}).
\end{aligned}
\]
Here the second identity uses the exact quadratic difference \(q_\sigma(m+1)-q_\sigma(m)=2\alpha m+\alpha+2\sigma\beta\), and both quadratic denominators have leading coefficient \(\alpha>0\). Hence the difference is positive for all sufficiently large \(m\) in each given signed tail, without taking a derivative of an uncontrolled error term. By Mostow–Prasad rigidity the complete finite-volume hyperbolic volume is a homeomorphism invariant, independent of orientation choice. The strict tail inequalities yield the stated actual unmarked distinction. The common oriented recipient and transported annular framing are exactly the genuine markings of the reciprocal twist theorem, so this volume argument requires no new identification of the filled ambient manifolds. \(\square\)
