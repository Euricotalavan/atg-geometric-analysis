# The actual flat order-five parent has bounded-volume hyperbolic homology spheres invisible to any fixed finite roster

Keep the one fixed **actual** hyperbolic two-cusp flat parent \(V\) in its [exact signed peripheral coordinates](poincare-r03-the-actual-flat-order-five-two-cusp-parent-has-an-exact-marked-two-peripheral-presentation.md). For an integer \(a\) fill the two genuine tori along
\[
      \alpha_a=2\mu+(8a+3)\sigma,\qquad \lambda_a=a\ell+\eta,
                   \qquad Y_a=V(\alpha_a,\lambda_a).
\]
These are integral homology spheres. The actual \(Y_0\) is the standard sphere. For all sufficiently large \(|a|\), the filled \(Y_a\) are closed hyperbolic, with their volumes strictly below and tending to the volume of \(V\).

For **every** finite group \(Q\), if its exponent divides \(a\) then \(\operatorname{Hom}(\pi_1(Y_a),Q)\) contains only the trivial map. In particular, for each integer \(B\ge2\) there are infinitely many distinct closed hyperbolic types in this one fixed parent with no connected proper cover of degree at most \(B\) and no nontrivial finite quotient of order at most \(B\). There is even a sequence of bounded volumes approaching \(\operatorname{Vol}(V)\) on which those bounds \(B\) tend to infinity. On the same genuine filling stripe, the exact number of epimorphisms onto \(A_5\) is \(120\) if \(a\equiv5,14\pmod {15}\), and \(0\) otherwise. No test with one fixed finite list of target groups can distinguish the trivial group from all the actual groups in this stripe.

## 1. The simultaneous physical slopes and the known sphere reference

Use the convention \(\kappa=+1\) of the marked presentation. Both torus slopes are primitive: \(8a+3\) is odd and the coefficient of \(\eta\) is one. Since the true determinant on the two cusp rows is \(5bv-7bu-20au\) at \(\alpha=u\mu+v\sigma,\lambda=a\ell+b\eta\), the determinant here is
\[
                      5(8a+3)-14-40a=1.
\]
The actual double fill therefore has integral sphere homology, using the given integral \(H_1(V)=\mathbb Z^2\) and orientable duality. At \(a=0\) the inner fill has slope \(\eta\) and is the genuine solid torus of the [standard sphere filling curve](poincare-r03-the-explicit-actual-flat-order-five-two-cusp-parent-has-an-exact-standard-sphere-filling-curve.md). Its true outer meridian has slope \(5\mu+7\sigma\); the actual outer slope \(2\mu+3\sigma\) meets it once. Thus this is the ordinary genus-one gluing giving an actual \(S^3\), not an appeal to recognition of a hypothetical simply connected manifold.

On any fixed pair of disjoint horotori in the actual \(V\), the length of each displayed slope tends to infinity as \(|a|\to\infty\), because its nonzero affine step is respectively \(8\sigma\) and \(\ell\). Simultaneous hyperbolic Dehn filling now gives the stated hyperbolic metrics, with strict volume loss and convergence to the parent volume ([Neumann–Zagier, *Volumes of hyperbolic three-manifolds*, Theorem 1A](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1)). In any subsequence with \(|a|\to\infty\) there are infinitely many different underlying closed types: by rigidity a finite set of closed hyperbolic types cannot have volumes strictly smaller than a fixed limit and approaching it.

## 2. Pull back every finite target to the same actual parent

Denote the two actual commuting pairs in the presentation by \((\mu,x)\) and \((L,N)\), so that \(\sigma=x,\ell=L,\eta=N\). The two new relations for \(Y_a\) are precisely \(\mu^2x^{8a+3}=1\) and \(L^aN=1\). Let \(q=\exp Q\), the least common multiple of the orders of elements of \(Q\). If \(q\mid a\), then for every homomorphism \(\rho:\pi_1(V)\to Q\),
\[
          \rho(\mu^2x^{8a+3})=\rho(\mu^2x^3),\qquad
          \rho(L^aN)=\rho(N).
\]
Hence its factoring through the actual \(Y_a\) is equivalent to factoring through the actual \(Y_0\). This is equality of the two pullback sets of homomorphisms, on the original parent markings. Since \(Y_0\) is the standard sphere, only the trivial map survives.

Take \(a\) through multiples of \(q_B=\operatorname{lcm}(1,\ldots,B)\). For any \(k\le B\), \(\exp S_k\) divides \(q_B\), by the disjoint-cycle decomposition in \(S_k\). If \(\pi_1(Y_a)\) had a proper subgroup of index \(k\le B\), its transitive action on the genuine \(k\)-element coset set would give a nontrivial homomorphism to \(S_k\). This is impossible, excluding connected covers even if they are not regular. Every group of order at most \(B\) also has exponent dividing \(q_B\) by Lagrange's theorem. Choose \(|a|\to\infty\) in that progression to get infinitely many types for fixed \(B\), or take \(a=q_B\) as \(B\to\infty\) to get one sequence with the thresholds unbounded. All sufficiently late groups in the latter sequence are infinite by their actual closed hyperbolic metrics; triviality of their maps to each fixed target is not triviality of the groups.

Finally specialize the [exact five-row actual \(A_5\) screen](poincare-r03-the-actual-flat-order-five-parent-has-an-exact-five-row-a5-screen-and-no-finite-hyperbolic-inner-daughter.md). Here \(b=1\) excludes the first two retained rows; the third gives \(u+v=5+8a\equiv0\bmod5\) and \(a+1\equiv0\bmod3\), namely \(a\equiv5\bmod {15}\). The fifth requires \(a\equiv3\bmod5\) from \(u+4v=0\bmod5\) and \(a\equiv1\bmod5\) from \(a+4b=0\bmod5\). The fourth gives \(v\equiv0\bmod5\) and \(a+1\equiv0\bmod3\), namely \(a\equiv14\bmod {15}\). These two cases are disjoint and each contributes exactly \(120\). This finer statement determines only that actual finite target, not the group of a nonzero filling by itself.

