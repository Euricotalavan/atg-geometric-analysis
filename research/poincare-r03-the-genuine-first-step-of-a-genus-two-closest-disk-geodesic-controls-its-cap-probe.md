# The genuine first step of a genus-two closest disk geodesic controls its cap probe

Let \(A\cup_\Sigma B\) be an actual genus-two Heegaard splitting of distance \(d\ge3\), with true closest opposite meridians \(a,b\), and suppose \(a\) is nonseparating. Cut the genuine \(a\)-disk, keeping its true twice-spotted level \(K_a\), and cap to the genuine boundary torus \(\bar K_a\) of the cut solid torus. Write \(\delta_a\) for its actual meridional slope. The cut pieces of **\(b\) alone** supply at least one genuine essential cap-probe slope \(\lambda(a,b)\) as in [the cap-probe theorem](poincare-r03-the-actual-genus-two-cap-probe-gives-the-sharp-joint-missed-domain-scale.md), with ambiguity at most two in the actual Farey graph.

For **every** closest curve-graph geodesic from \(a\) to \(b\), its first vertex \(c\) after \(a\) has essential capped slope \(\bar c\) and
\[
                        d_{\mathcal C(\bar K_a)}\bigl(\bar c,\lambda(a,b)\bigr)\le C .
\]
Thus for any actual opposite meridional pants \(Q\ni b\), its joint missed-domain infimum \(J_a(Q)\) of that theorem has square-root order, up to absolute constants, in \(d_{\mathcal C(\bar K_a)}(\delta_a,\bar c)\). This is independent of the other cuffs of \(Q\) and of the chosen original closest geodesic, up to the constants. No bound on the first-step cap slope in a simply connected original splitting is asserted. The statement reverses the banks when the opposite retained rim is nonseparating.

## 1. The actual fixed endpoint has a cap probe, and all residual projections compare

Use actual minimal \(a,b\). The genuine cut pieces of \(b\) on \(K_a\) are the same when one later extends \(b\) to any true \(Q\) by simultaneous minimal representatives. To see why they already supply an essential cap probe, use the embedded graph from [the cap-probe existence proof, §1](poincare-r03-the-actual-genus-two-cap-probe-gives-the-sharp-joint-missed-domain-scale.md), but now keep only the real \(b\)-pieces. If their contained cuffs, returns and bridge-difference cycles all cap trivially, every actual graph component has trivial image in the torus group. The same disk-enclosure proof gives an essential torus curve missing the graph and both true spots, hence an essential original curve disjoint from both \(a\) and \(b\), contrary to their curve-graph distance at least three. This substitutes actual filling of the endpoint pair for pants maximality. The same chord count proves diameter at most two for the resulting probe slopes. Each of them is one of the cap probes of any genuine \(Q\ni b\), measured in the identical original cap.

On any closest path \(v_0=a,v_1=c,\ldots,v_d=b\), every \(v_j\) has \(d(v_j,\mathcal D_A)=j\). The curve \(c\) is essential in the real \(K_a\) and not parallel to an \(a\)-spot, since adjacent vertices are distinct disjoint essential classes. If it capped trivially, it would be a true bridge: the separating \(K_a\)-curve cuts off the pants with both actual spots and these can be capped to make an original \(A\)-disk. That contradicts the index-one distance from the true \(A\)-disk set. Thus it has an essential capped slope.

For every genuine bridge \(e\) of \(a\), let \(R_e\) be its genuine once-holed torus residual. The sole vertex of \(\mathcal C(K_a)\) missing it is \(e\). On the original closed level every vertex missing \(R_e\) is disjoint from or equal to the genuine \(A\)-meridian \(e\), hence at distance at most one from \(\mathcal D_A\). The initial \(c\) projects to \(R_e\), since a cap-defined essential curve in \(K_a\) cannot be the true bridge or lie in the two-spot pants. All later vertices also hit it by their exact disk distances at least two. Likewise the whole geodesic segment from \(c\) to \(b\) hits \(K_a\), whose sole missing original vertex is \(a\). [Masur–Minsky II, Bounded Geodesic Image, Theorem 3.1, PDF p. 19](https://arxiv.org/pdf/math/9807150#page=19) on the actual closed level now gives
\[
             d_{R_e}(c,b)\le M_\Sigma\ \text{for every actual }e,\qquad
             d_{K_a}(c,b)\le M_\Sigma .                        \tag{1}
\]

## 2. The actual cap-jump argument compares the first vertex, not a meridian

Choose a real level curve \(x\subset K_a\) representing the probe as in [the cap representative construction, §2](poincare-r03-the-actual-genus-two-cap-probe-gives-the-sharp-joint-missed-domain-scale.md), using only the actual \(b\)-pieces. For an essential same-spot return take its genuine \(K_a\)-projection frontier. For two true bridges use the outer frontier of their real two-band, two-spot neighbourhood with essential cap, which is disjoint from the actual single-bridge projection frontier of the first piece. (A contained essential cuff, if present in the general construction, is itself the chosen projection vertex; here the distance assumption prevents a contained \(b\).) This \(x\) is within one in \(\mathcal C(K_a)\) of an actual projection vertex of \(b\). It has nonempty \(R_e\)-projection for every genuine \(e\). In the same-spot case its physical return cannot miss that \(R_e\), since capping in the complementary two-spot pants would be trivial. In the two-bridge case at least one of the original bridges hits that \(R_e\), since otherwise both live in the two-spot pants and the difference caps trivially. Simultaneous minimal positions with the \(e\)-rim keep \(x\) disjoint from the respective chosen old piece (it is an actual neighbourhood frontier). In \(R_e\) their relevant arcs or curves are disjoint, hence their actual surgery projections are at bounded distance by the finite disjoint-arc comparison. Thus
\[
                              d_{R_e}(x,b)\le C_0
                   \qquad\text{for every real }e .             \tag{2}
\]
The comparison is to \(b\)'s own projections, since the contributing cut piece came from \(b\), not from any auxiliary pants cuff.

For clarity, follow an actual shortest path in \(\mathcal C(K_a)\) from \(c\) to \(x\), of length at most \(M_\Sigma+1\) by (1). Both endpoints cap essentially. Defined consecutive vertices cap to the same slope; an omitted bridge vertex \(e\) produces one Farey jump between its two genuine neighbouring vertices in \(R_e\). No two omitted vertices are adjacent. The two adjacent actual path segments, before and after that \(e\), hit \(R_e\) throughout because the only missing \(K_a\)-vertex is \(e\) and the shortest path cannot repeat it. By Bounded Geodesic Image on \(K_a\), the cap jump is at most
\[
                  2M_{K_a}+d_{R_e}(c,x)
                           \ \le\ 2M_{K_a}+M_\Sigma+C_0
\]
by (1)–(2). Here capping \(R_e\) gives exactly the original cap \(\bar K_a\), not a new torus marking. There are at most \(\lfloor(M_\Sigma+1)/2\rfloor\) such jumps. Their sum bounds the Farey distance from \(\bar c\) to \(\bar x=\lambda(a,b)\) by an absolute constant. This is precisely the same capped-path mechanism as the actual necessary inequality, but the initial \(c\) is the first vertex of an original geodesic, **not** asserted to be a meridian.

For a genuine \(Q\ni b\), the cap probe \(\lambda(a,b)\) is among its actual probe choices, as above. The sharp joint theorem then bounds its infimum above and below in terms of distance from \(\delta_a\) to that probe. The genuine triangle comparison just proved replaces that distance by \(d_{\mathcal C(\bar K_a)}(\delta_a,\bar c)\) with an absolute additive error. This gives the stated order and the uniform comparison of all first-step slope choices. It does not turn a large or small Farey first-step coordinate into an assumption about the original closed group.
