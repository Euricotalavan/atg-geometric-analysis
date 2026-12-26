# The actual powered paired-link caps intrinsically recover their singular-core parents and sometimes the old manifold

**R571 — actual unmarked powered caps, all weights, including order two.** In the sufficiently late paired moving-core family of one supplied strong genus-\(g\ge3\) integral homology-sphere level, let \(O_n\) be any genuine fully filled hyperbolic orbifold recipient with at least one powered port. Arbitrary primitive directions and arbitrary weights \(d_i\ge1\) are allowed, including the all-old-direction row and any mixture of smooth and powered ports. Its complete marked singular-core-drilled hyperbolic manifold \(Y(O_n)\) is intrinsic to the actual orbifold \(O_n\); it comes with an unordered collection of actual primitive filling slopes and orders. There are fixed positive constants \(a,b\), independent of directions and weights, for which
\[
                         an\le\operatorname{Vol}Y(O_n)\le bn .
\]
In particular actual powered orbifold type sets are disjoint between sufficiently late indices \(n<n'\) with \(an'>bn\), with no exception for the old-direction rows and no lower assumption on the volume of the orbifold itself.

If all smoothly filled directions are the original actual meridians, then the unmarked orbifold \(O_n\), after drilling its genuine singular set, determines the actual old \(Q\) by the unique minimum-simplicial-volume ordinary completion of the drilled parent. The true powered directions need not be old. If some smooth direction is not old, **no** ordinary completion of that same drilled parent gives the actual \(Q\) for sufficiently late \(n\). No recognition of \(Q\) as the standard sphere is asserted.

## 1. Real drilled parents and exact recovery of their weighted marks

Use the [actual full mixed powered hyperbolicity theorem](poincare-r03-every-actual-nontrivially-powered-arbitrary-full-cap-of-the-late-paired-moving-core-link-is-hyperbolic.md). The singular locus of the genuine orbifold \(O_n\) is exactly the actual link of the attached cores with \(d_i>1\), and each local stabilizer has precisely the assigned cyclic order. The link and its cyclic orders are intrinsic to the orbifold. Removing genuine tubular neighborhoods of this singular link leaves exactly the actual ordinary partial recipient
\[
 Y_n=X_n\bigl(\text{assigned true slopes on precisely the ports with }d_i=1\bigr),
\]
where all powered ports are retained. Indeed, on each drilled powered torus the remaining annular radial neighborhood gives the old torus times a collar. There is at least one retained cusp. By the [actual late ordinary partial and full volume theorem](poincare-r03-every-actual-late-nonold-paired-link-cap-is-hyperbolic-and-has-uniformly-linear-volume.md), this exact open complement has its genuine finite-volume hyperbolic structure and the asserted bounds (with constants uniform on the actual family). No comparison to \(\operatorname{Vol}O_n\) is needed. The primitive meridian of each removed true orbifold solid torus is the primitive *ordinary* disk direction of its underlying solid torus, and its cyclic label is the order of its local isotropy. Both are carried by any orbifold isomorphism, and recover the corresponding unordered cusp marks. Mostow–Prasad rigidity of the actual drilled manifolds makes their volumes intrinsic. This proves the lacunary sentence, and yields an infinite sequence of disjoint type sets, by choosing successive late powers with \(an'>bn\).

For precision, two genuine powered recipients are orbifold-homeomorphic exactly when the corresponding marked hyperbolic drilled manifolds are isometric with their unordered primitive directions and orders. One direction is the actual drilling just described and Mostow–Prasad. In the other direction truncate the actual drilled cusps; a cusp isometry is affine in horotorus coordinates and preserves the indicated unoriented primitive meridian and the order. In actual meridian–longitude coordinates \((\theta,t)\) modulo \(2\pi\), its boundary form is
\[
 (\theta,t)\longmapsto
     (\epsilon_\mu\theta+k t+a_0,\epsilon_\lambda t+b_0),
 \qquad k\in\mathbb Z,\quad \epsilon_\mu,\epsilon_\lambda=\pm1 .
\]
It extends as an orbifold map of the prescribed cyclic solid tori. In the honest chart \(D^2\times\mathbb R\), whose disk angle \(\varphi\) projects to \(\theta=d\varphi\bmod 2\pi\), use
\[
 (z,t)\longmapsto
 \bigl(e^{i(k t+a_0)/d}\,z_{\epsilon_\mu},
        \epsilon_\lambda t+b_0\bigr),
 \qquad z_+=z,\quad z_-=\bar z.
\]
This conjugates the cyclic rotation generator to its \(\epsilon_\mu\)-power, and the deck longitude \(t\mapsto t+2\pi\) to its \(\epsilon_\lambda\)-power times the \(k\)-th rotation. Thus it descends to a genuine marked orbifold diffeomorphism, not an unjustified global lift of a shear through the ordinary product cover. Glue the true compatible boundary maps. This equivalence asserts no unmarked isometry of the initially supplied \(X_n\) when some ports were filled smoothly.

## 2. The actual old cap as a minimum of the drilled parent

Every full ordinary completion of \(Y_n\) is exactly a full ordinary slope tuple for the genuine original \(X_n\) extending the already applied smooth directions. In particular, if all those smooth directions are true old meridians, one actual completion, and exactly one tuple up to sign on each cusp, uses the genuine remaining old meridians and gives \(Q\). Every different completion is by the actual family theorem a closed hyperbolic manifold of volume at least \(an\). Its simplicial volume is at least \(an/v_3\), by [Gromov's proportionality theorem as stated and proved in Thurston, Chapter 6](https://library.slmath.org/nonmsri/gt3m/PDF/6.pdf), where \(v_3\) is the volume of a regular ideal hyperbolic tetrahedron. The old compact manifold has finite simplicial volume \(\|Q\|\), independent of \(n\), so increase the common late threshold to guarantee \(an/v_3>\|Q\|\). It follows that the actual remaining old tuple is the unique minimizer, and filling it reconstructs the true \(Q\) up to homeomorphism. If some already applied smooth direction is nonold, every completion is instead nonold and has simplicial volume \(>\|Q\|\), including those using the old directions on every still-open cusp. Hence none gives \(Q\). This criterion keeps the actual marking and distinguishes the original source from the arbitrary powered recipient; it gives no general classification of that source. ∎
