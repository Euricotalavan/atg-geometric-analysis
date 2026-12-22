# Analytic continuation obstruction for fixed-projection unequal offset patches

Let \(P\) be the complete curvature \(-1\) hyperbolic plane in \(\mathbb H^3\), and \(X_t(x)\) its signed Fermi lift at height \(t\). Call \(U\subset P\) a **real-analytic uniqueness set** if every globally real-analytic real function on \(P\) vanishing on \(U\) vanishes identically. This includes every nonempty open patch. It also includes any union of concentric circles at infinitely many distinct positive radii accumulating at a finite radius, even radius zero: along each complete radial geodesic the real-analytic function has those radii as zeros and hence vanishes on the whole line.

**Proposition.** If \(U,V\subset P\) are real-analytic uniqueness sets and \(|a|\ne|b|\), then the ambient metric on \(X_a(U)\cup X_b(V)\) has no isometric embedding in \(P\times_2\mathcal H\) whose first coordinate is the prescribed \(x\) for each mark \(X_t(x)\). The patches need not meet, and the circle radii in the two sets need not agree. This qualifies the [finite entire-circle perturbation theorem](R190-independent-offsets-on-complete-concentric-circles.md): arbitrarily many complete concentric circles admit genuine small asymmetry, but two differing constant absolute offsets cannot each be imposed on a base uniqueness set. No obstruction to changing the first coordinates or to general spectral realizations is asserted.

## 1. Analytic Hilbert feature lemma

Let \(M\) be a connected real-analytic finite-dimensional manifold, \(h:M\to\mathcal H\) a real Hilbert map, and assume that \(G(x,y)=\langle h(x),h(y)\rangle\) is jointly real analytic. Then \(h\) is locally represented by norm-convergent real-analytic power series. In local coordinates centered at \(p\), take iterated divided finite differences \(v_{\alpha,\epsilon}= \Delta^\alpha_\epsilon h(p)/\epsilon^{|\alpha|}\). Inner products of two such difference quotients are the corresponding mixed finite differences of \(G\), and therefore tend to \(\partial_x^\alpha\partial_y^\beta G(p,p)\) as the two step sizes tend independently to zero. In particular the norm-square of \(v_{\alpha,\epsilon}-v_{\alpha,\epsilon'}\) tends to zero by polarization. Its limit \(v_\alpha\in\mathcal H\) satisfies
\[
 \langle v_\alpha,v_\beta\rangle=\partial_x^\alpha\partial_y^\beta G(p,p),\qquad
 \langle v_\alpha,h(y)\rangle=\partial_x^\alpha G(p,y).
\]
The second equality follows by finite differences for any fixed \(y\). A joint convergent scalar Taylor series implies, for some \(C,\rho>0\),
\(\|v_\alpha\|^2\le C(\alpha!)^2\rho^{-2|\alpha|}\), by the joint Taylor coefficient at \((\alpha,\alpha)\). Thus \(H(x)=\sum_\alpha v_\alpha x^\alpha/\alpha!\) converges in norm on a smaller coordinate polydisk. Both \(\|H(x)\|^2\) and \(\langle H(x),h(x)\rangle\) equal \(G(x,x)\) there by the joint Taylor series and the displayed formulas. Hence \(H(x)=h(x)\) locally.

It follows that the closed affine span of \(h(U)\) equals that of \(h(M)\) whenever \(U\) is a real-analytic uniqueness set. Indeed for \(p_0\in U\), any real Hilbert vector orthogonal to all \(h(x)-h(p_0)\), \(x\in U\), tests a globally real-analytic scalar function vanishing on \(U\), so it is orthogonal to all these differences for every \(x\in M\).

## 2. Application to the exact Fermi residuals

The Lorentz formula gives
\[
 K_{ab}(x,y)=d_{\mathbb H^3}(X_a(x),X_b(y))^2-d_P(x,y)^2
       =F(\cosh a\cosh b\cosh d_P(x,y)-\sinh a\sinh b)
             -F(\cosh d_P(x,y)),
\]
where \(F(z)=(\operatorname{arcosh}z)^2\). The function \(F\) is real analytic on \(z\ge1\), including its analytic extension at \(z=1\): invert \(s\mapsto\cosh\sqrt{s}=1+s/2+O(s^2)\) there, and away from 1 use the usual branch. The Lorentz pairing makes \(\cosh d_P(x,y)\) jointly analytic, so each \(K_{ab}\) is real analytic on all \(P\times P\).

The [single full-leaf theorem](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md) gives a Hilbert map \(h_t\) on all \(P\) whose squared distances are \(K_{tt}\). Centering \(h_t\) at any chosen anchor produces the jointly analytic Gram
\[
 \tfrac12\big(K_{tt}(x,p)+K_{tt}(y,p)-K_{tt}(x,y)\big).
\]
Thus the analytic feature lemma applies to each \(h_t\), also in the zero-offset constant case.

Suppose the proposed patch embedding exists with Hilbert components \(H_a,H_b\) on \(U,V\). The equality of pure squared distances with \(h_a,h_b\) identifies each affine span isometrically with its corresponding component span in this **same** Hilbert space: translate by an anchor in the patch, use equality of centered Gram on finite linear combinations, and extend by Hilbert completion. The patch spans in the source are already dense in their respective entire affine spans by §1. Therefore the two affine isometries send the full \(h_a,h_b\) into the same original target Hilbert space, giving globally real-analytic maps \(\widetilde H_a,\widetilde H_b\) extending the exact patch components. Their same-leaf residuals remain exact.

The mixed error
\[
 G_{ab}(x,y)=\|\widetilde H_a(x)-\widetilde H_b(y)\|^2-K_{ab}(x,y)
\]
is globally real analytic and vanishes on \(U\times V\). Fixing \(y\in V\), uniqueness of \(U\) gives \(G_{ab}(x,y)=0\) for all \(x\in P\); now fixing any such \(x\) and applying uniqueness of \(V\) gives zero everywhere. Thus the two full unequal leaves would embed in the same fixed-projection product, which the [whole-leaf polarization obstruction](R189-unequal-offset-leaves-fixed-base-hilbert-obstruction.md) excludes. Briefly, the difference of the two Hilbert features at one foot has norm \(|a-b|\), and two such differences at base separation \(r\) have inner product tending to \(-(\log\cosh a-\log\cosh b)^2<0\) as \(r\to\infty\); arbitrarily many far-separated feet then make the norm-square of their sum negative.

There is also a finite strict certificate in any such pair of patches, nonconstructively as to its size: absence of the Hilbert correction means the continuous zero-diagonal residual fails conditional negative definiteness on some finitely supported real zero-sum coefficient vector. The strict positive quadratic on that menu is stable under small distance errors with the base projection fixed. No quantitative floor uniform over all patches is claimed.

## 3. Open patches with changed but globally analytic projections

There is also an extension to different prescribed base maps \(f_a,f_b:P\to Y\), where \(Y\) is any one complete constant-negative-curvature real hyperbolic plane and both maps are globally real analytic. For *open* nonempty patches \(U,V\), no isometric embedding of the unequal lifts in \(Y\times_2\mathcal H\) can have these prescribed projected maps on the patches. The same statement allows the choices of \(Y,f_a,f_b\) to vary among such globally analytic maps. This does not assume that an arbitrary projection of a hypothetical patch embedding is analytic or extends to all of \(P\).

The required positive-Gram continuation fact is useful independently:

**Continuation lemma.** On a real-analytic manifold \(M\) with finitely many connected components, let \(G:M\times M\to\mathbb R\) be a jointly real-analytic symmetric kernel. If \(G\) is positive definite on some open set meeting every component, it is positive definite globally.

Start with the Hilbert Gram map \(h\) on the given open set, into the completion of its real feature span. At a point \(p\) of the current open domain, the divided-difference proof in §1 constructs all vectors \(v_\alpha\) inside that same Hilbert space and gives the norm bound from the joint analytic germ of \(G\) at \((p,p)\). Their Taylor series thus continues \(h\) to a coordinate neighborhood whose radius depends on this scalar analytic germ, not on the distance from \(p\) to the edge of the current domain. Its self-Gram is \(G\) on this neighborhood by the double Taylor series. For each fixed point \(y\) in the old domain, the continued \(\langle h(x),h(y)\rangle\) equals \(G(x,y)\) on a small neighborhood of \(p\); the real-analytic identity theorem extends equality throughout the new coordinate ball. Hence all old–new Gram rows are correct too, including between different components. At an overlap, the old and new values coincide by the norm-square of their difference: both norms and their mutual scalar product equal \(G(x,x)\).

These extensions reach every point. For example use a maximal extension in the same initial Hilbert space (a chain of compatible extensions has its union). If a boundary point \(q\) of its open domain is inside any component, choose one analytic coordinate box near \(q\) on whose corresponding product \(G\) has a convergent joint power series, and a smaller box giving uniform positive Taylor radius for germs centered at \((p,p)\) for \(p\) near \(q\). The uniform radius follows either by the complexified Cauchy estimates on a smaller polydisk or by reexpanding the absolutely convergent scalar series. Some already reached point \(p\) is arbitrarily close to \(q\), so its continuation ball includes a neighborhood of \(q\), contradiction. The maximal domain is open and relatively closed in each component and meets all of them. The global Gram gives global positive definiteness.

For the application let \(M=P_a\sqcup P_b\) and subtract \(d_Y(f_i(x),f_j(y))^2\) from the exact ambient squared distance between the two indicated lifts. The result is a symmetric zero-diagonal jointly real-analytic residual on every component pair: the same Lorentz and \(\operatorname{arcosh}^2\) argument works in \(Y\), with its constant curvature scaling. Center this residual at a point of the open patch. Its Gram kernel is positive definite on \(U\sqcup V\) if the alleged patch lift exists. The continuation lemma makes the Gram positive definite on \(M\), completing this projected lift to both full leaves. The audited [whole unequal-leaf obstruction for any hyperbolic-plane Hilbert product](R189-unequal-offset-leaves-fixed-base-hilbert-obstruction.md) contradicts that completion. No assertion about arbitrary nonanalytic or nonglobally extendible local projections is implicit.
