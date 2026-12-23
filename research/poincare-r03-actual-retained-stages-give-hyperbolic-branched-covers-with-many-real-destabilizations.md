# Actual retained stages give closed hyperbolic branched covers with many real destabilizations

Let \(M=A\cup_\Sigma B\) be an actual closed orientable genus-\(g\ge2\) Heegaard splitting, and let \(N\) be an actual compact toral retained stage obtained by omitting a nonempty family of the named separated core solid-torus neighbourhoods. Assume \(\operatorname{int}N\) has a complete finite-volume hyperbolic metric and its actual boundary tori inject. Assume the genuine retained splitting is obtained from the given original splitting by these physical omissions as in [the separated core atlas](poincare-r03-a-fixed-separated-core-family-has-high-distance-at-every-proper-restoration-stage.md), §1. No homology-sphere or least-genus hypothesis is needed for this implication.

There is a constant \(C_N>0\) for this actual retained splitting such that, for every prescribed lower bound on branching orders, there is an actual connected finite branched cover \(\widehat M\to M\) along precisely the named old core link with all those orders exceeded. Its interior restriction is an actual regular cover of \(N\). The closed \(\widehat M\) is hyperbolic and its positive splitting lift has at least \(\lceil D/C_N\rceil\) mutually disjoint destabilizing pairs, where \(D\) is the actual degree. Hence
\[
                  g(\widehat M)\ \le\
                  1+D(g-1)-\left\lceil D/C_N\right\rceil .
\]
This is a conclusion about a closed branched cover of the original marked manifold, not an equivariant cancellation or an original genus reduction.

## 1. Choose one genuine virtual pair and preserve a positive proportion

By [the universal actual toral splitting theorem](poincare-r03-every-actual-hyperbolic-toral-relative-splitting-virtually-stabilizes.md), §§1–2, the same true universal lift of the retained positive surface has a genuine compact opposite disk pair intersecting once. Choose a compact closed ball \(Q\) in the actual universal interior \(\mathbb H^3\) containing this pair and an actual supporting neighbourhood of its local stabilization in its interior. The universal deck group \(G=\pi_1N\) acts properly. Thus
\[
     E_Q=\{\gamma\in G\setminus\{1\}:\gamma Q\cap Q\ne\varnothing\}
\]
is finite and symmetric. Set \(C_N=|E_Q|+1\). Choosing the entire supporting ball, not just the intersection points on the positive surface, makes disjointness of the operations automatic below.

Write \(\mu_i,\lambda_i\) for an actual meridian/longitude basis on each omitted boundary torus. Fix horospherical cross-sections in the **base** complete metric of \(N\), and let \(l_i>0\) be the normalized length of \(\mu_i\) on its section (divide Euclidean length by the square root of area). Choose an integer \(B_0\) at least the prescribed lower branch bound and with
\[
                         B_0>7.5832\sqrt{\sum_i l_i^{-2}} .
\]
All the \(\mu_i^j\), \(1\le j\le B_0\), are nontrivial, by the actual peripheral injection. The residual finiteness proved in the universal theorem yields a finite regular quotient of \(G\) whose kernel misses those finitely many elements and all of \(E_Q\). Let \(D\) be its order, and let \(n_i>B_0\) be the order of the actual meridian image \(\mu_i\). The \(n_i\) are attached to the named tori and not necessarily equal.

Every translate of \(Q\) embeds in the actual degree-\(D\) stage cover. Two translates can meet only if the difference of their deck labels belongs to the image of \(E_Q\); indeed lifting a common point gives an intersection of two real universal translates with difference in \(E_Q\), up to a member of the normal covering kernel. The finite undirected conflict graph of deck labels therefore has degree at most \(|E_Q|\). The greedy independent-set bound gives at least \(\lceil D/C_N\rceil\) disjoint actual ball translates and hence that many independently supported stabilizations on this finite lifted retained level.

## 2. Genuine prescribed branching and smooth hyperbolic completion

On each true lifted boundary torus over \(T_i\), the actual subgroup lattice of \(\langle\mu_i,\lambda_i\rangle\) has meridional intersection \(\mathbb Z n_i\mu_i\). If its projection to the longitude coordinate is \(m_i\mathbb Z\) with \(m_i>0\), choose a preimage \(t_i\mu_i+m_i\lambda_i\). These and \(n_i\mu_i\) form its integral basis. The true boundary cover in this basis extends by
\[
                 (z,w)\ \longmapsto\ (z^{n_i}w^{t_i},\,w^{m_i})
                 \qquad (z,w)\in D^2\times S^1 .
\]
This is precisely the peripheral construction in [the actual branched cover theorem](poincare-r03-two-face-separating-pair-gives-bounded-genus-actual-branched-cover-after-simultaneous-destabilizations.md), §2, but here only its physical lattice part is used, not the two-face assumption. Gluing it to every actual torus lift gives a degree-\(D\) branched cover of the same original \(M\), with transverse branch order \(n_i\) and no extra branch locus. The labelled positive surface has genus \(1+D(g-1)\). Its actual lifted compressionbodies fill to handlebodies by filling their negative torus products and keeping their genuine one-handles. The selected stabilizing supports remain intact in these filled sides. This proves the displayed genus bound.

To verify hyperbolicity without a closed recognition theorem, apply [Hodgson–Kerckhoff, *The shape of hyperbolic Dehn surgery space*, Theorem 1.2, printed p. 5](https://arxiv.org/pdf/0709.3566#page=5) on the **base** \(N\) with generalized coefficient \(c_i=n_i[\mu_i]\in H_1(T_i;\mathbb R)\) for each actual cusp. Its normalized lengths are \(n_i l_i\), and
\[
                   \sum_i (n_i l_i)^{-2}<7.5832^{-2}.
\]
The genuine coefficient convention is complex length \(2\pi i\) for \(c_i\), so the actual primitive meridian \(\mu_i\) has pure angle \(2\pi/n_i\). Their cylindrical completion description, printed pp. 2–3, therefore gives a hyperbolic cone metric on the topological filling along the actual \(\mu_i\), with the old core as cone axis. That underlying filling is exactly \(M\). The vector \(n_i\mu_i\) is a generalized coefficient on the base; it is not falsely used as a primitive base slope.

Near its actual \(i\)-th cylindrical core, use the angular and axial coordinates \((\theta,z)\) on the unwrapped tube off the axis. The peripheral vectors of the base are \(\mu_i=(2\pi/n_i,0)\) and \(\lambda_i=(\tau_i,b_i)\), where the actual longitudinal displacement \(b_i\) is nonzero and the angular twist \(\tau_i\) need not vanish. In the lifted lattice these become the true generators
\[
                (2\pi,0),\qquad
                (2\pi t_i/n_i+m_i\tau_i,\,m_i b_i).
\]
The first makes an ordinary smooth meridional polar turn, and the second is an actual isometric screw translation of the smooth hyperbolic tube with nonzero axial component. Thus the pullback completes smoothly at each lifted axis with curvature \(-1\), in exactly the true solid-torus filling specified by the same lattice. It is a compact complete hyperbolic metric on \(\widehat M\), not a smooth metric on the unbranched original \(M\). The actual disk cancellations still occur only in the branched cover.
