# Reflective station curves for several commuting Killing fields

**Theorem.** Fix a field admitted by the reflective-tree and relative shadow selectors, and a complete separable CAT(0) spectator \(C\). Let \(B\) be a complete finite-dimensional smooth Hadamard manifold with a smooth free proper isometric action \(\Phi:\mathbb R^m\curvearrowright B\). Assume each finite positively weighted squared-distance power of \(B\), with this same actual spectator \(C\) and a separate wide separable Hilbert reserve, has one compatible price over that field. Let \(\alpha:\mathbb R\to\mathbb R^m\) be a smooth proper embedding (in particular, a regular curve). Put
\[
 K_\xi(p)=\left.\frac d{dt}\right|_0\Phi_{t\xi}p,\qquad
 F(p,v)=|K_{\alpha'(v)}(p)|.
\]
Then the entire manifold \(Y=B\times\mathbb R_v\) with
\[
                     g_Y=g_B+F(p,v)^2\,dv^2
\tag{1}
\]
and each of its finite weighted powers, jointly with the same \(C\) and a separate wide reserve, has one compatible price over the fixed field. The theorem allows nonintegrable orbit connections and phase-dependent Killing direction, not merely a reparameterization of one fixed flow. The asserted price is selected, not an arbitrary extension of a prescribed old \(B\)-price. The statement concerns a single new station parameter, not a mesh of cyclic multidimensional station coordinates.

## 1. Stationary native coordinates; true Hadamard target

The proper-action slice theorem and freeness give a smooth principal \(\mathbb R^m\)-bundle over the smooth quotient \(X\). It has a smooth global section by affine partition-of-unity averaging of local sections (fibres are affine \(\mathbb R^m\)-torsors). Thus \(B=X\times\mathbb R^m_u\), with \(\Phi_\xi(x,u)=(x,u+\xi)\). Orthogonal splitting into the orbits and their horizontal complement writes the actual native metric as
\[
          g_B=h_x+(du+A_x)^T M(x)(du+A_x).
\tag{2}
\]
Here \(h\) is the quotient metric, \(A\) an \(\mathbb R^m\)-valued smooth one-form and \(M\) the smooth positive definite real Gram matrix of the infinitesimal action. Horizontal projection is \(1\)-Lipschitz; the written coefficients are independent of \(u\). In particular
\[
              F(p,v)=|\alpha'(v)|_{M(x)},\qquad |b|_M^2=b^TMb.
\]
On a base ball in \(B\), the projected set in \(X\) is compact, since \(B\) is proper; its \(M\) has a positive least-eigenvalue bound. Any bounded-length target path from a fixed point stays over such a base ball, and a path escaping in \(v\) has length at least a positive constant times the Euclidean arclength of \(\alpha\) between its starting and ending phases. Equivalently, use the antiderivative of \(|\alpha'|\), which is strictly increasing onto \(\mathbb R\). Thus closed target metric balls are in compact coordinate subsets of \(B\times\mathbb R\); the smooth positive metric has the manifold topology. The target is proper and complete.

For any fixed \(v\), the generator \(K_{\alpha'(v)}\) is nonzero everywhere by freeness and regularity. Its squared-root norm in \(p\) is geodesically convex: along a \(B\)-geodesic it is the norm of an actual Jacobi field and the Jacobi identity and Cauchy–Schwarz give its second derivative nonnegative for \(K_B\le0\). This holds separately for all \(v\). For clarity, the dependence of \(F\) on \(v\) does not cause additional sectional curvature terms for a **one-dimensional** fibre. With \(E=F^{-1}\partial_v\) and horizontal fields \(U,V\) independent of \(v\), the Levi-Civita identities are
\[
 \nabla_U V=\nabla^B_U V,\quad
 \nabla_U E=0,\quad
 \nabla_E U=(U\log F)E,\quad
 \nabla_E E=-\operatorname{grad}_B\log F .
\]
They follow directly from the metric and \([U,E]=-(U\log F)E\). Hence \(R(U,V)E=0\), the horizontal curvature tensor is the native \(B\)-tensor, and
\(\langle R(U,E)E,V\rangle=-\operatorname{Hess}_B F(U,V)/F\), using the convention \(K(U,E)=\langle R(U,E)E,U\rangle\) for orthonormal vectors. The curvature numerator on a general two-plane is the horizontal \(B\)-numerator plus this nonpositive mixed form on the horizontal vector \(bU-aV\) for spanning vectors \(U+aE,V+bE\). Thus \(Y\) is smooth Hadamard, since it is simply connected.

Every target geodesic has either constant or strictly monotone \(v\). Its phase equation is
\[
 \ddot v+2\,d_p\log F[\dot p]\,\dot v+\partial_v\log F\,(\dot v)^2=0.
\tag{3}
\]
A solution with \(\dot v=0\) at any station agrees by full geodesic ODE uniqueness with the constant-phase native \(B\)-geodesic through the same initial data. This avoids any running-maximum argument for a coefficient depending explicitly on phase.

## 2. One actual chain, exact upper comparison

For a finite menu, choose a mesh containing all requested \(v\)-values in their ordered interval, of maximum adjacent gap \(\delta\). Use native page \(P=(B\times_2 B)/\sqrt2\), with complete reflective seam
\[
 D_s=\{(p,\Phi_{2\alpha(s)}p):p\in B\}
       =\operatorname{Fix}[(p,q)\mapsto(\Phi_{-2\alpha(s)}q,\Phi_{2\alpha(s)}p)] .
\]
Glue a finite path of actual copies of \(P\) at these literal seams in order, by the identity in the displayed model coordinates. One can include an extra first and last page so every mesh station is an actual shared seam; these exterior pages create no shortcuts, by intrinsic gluing along complete convex seams. Reflections generate a subgroup of the abelian-by-finite product translation and swap group, hence satisfy the abstract right Følner hypothesis. Apply the [amenable reflective-tree theorem](R191-reflective-seam-trees-with-amenable-generated-groups.md) with its [genuine spectator/product induction](R191-reflective-tree-products-with-genuine-cat0-spectators.md). This supplies a **single** genuine jointly priced intrinsic chain with \(C\) and a wide spare over the same field. It also supplies joint finite weighted products of such chains: all corresponding \(P\)-powers are regroupings of available weighted \(B\)-powers with the same \(C\) and spare.

The label \((p,v)\) is placed on its literal seam as \(Q(p,v)=(\Phi_{-\alpha(v)}p,\Phi_{\alpha(v)}p)\). For any smooth target curve the native squared speeds of its two lifts, pulled back by the action, are \(|\dot p-\dot v K_{\alpha'(v)}|^2\) and \(|\dot p+\dot v K_{\alpha'(v)}|^2\). Their half-sum is exactly the squared target speed by polarization. Use the true target geodesic and its monotone phase (3). Sampling it at intervening stations and replacing each native lifted segment by its product geodesic gives
\[
                           d_{\rm chain}\le d_Y.
\tag{4}
\]
If both endpoint phases coincide, the pure seam is exactly isometric to \(B\), and the target distance is also exactly its base distance, by the universal length lower bound from base projection. This handles the single-station menu as well.

## 3. Bounded competitors and a local weighted foot on every step

For endpoint sets in a fixed compact box, the target distances have a common finite upper bound \(L\). It suffices to consider ordered native routes of length at most \(L+1\), since (4) holds. For an intrinsic tree of complete convex seams the distance between different stations is the infimum of the ordered gate sums; replacing each leg by its native geodesic gives the same infimum. Develop both factor paths of each leg in the literal \(B\)-charts. Because registrations are identities, the two factor paths are continuous through the prescribed gate labels in these charts. Their total lengths are at most \(\sqrt2(L+1)\). Both paths lie in a fixed compact part of \(B\), regardless of leg count and competing gates.

On a leg from station \(s\) to the next \(t\), compare factor 1 to factor 2 translated by \(-2\alpha(s)\). They start at the same point; at the end their displacement is an orbit shift \(2(\alpha(t)-\alpha(s))\) of norm \(O(\delta)\) in \(\mathbb R^m\). Its actual \(B\)-path length is \(O(\delta)\) by (2) on the compact quotient projection. CAT(0) synchronization of the actual factor geodesics gives native distance \(O(\delta)\) at every common fraction after this translation. All translated traces belong to a fixed compact set, since the shifts range over the compact mesh-window image. The local smooth \(u\)-coordinate derivatives are bounded on a slightly enlarged compact set containing all short \(B\)-geodesics between such nearby points. We obtain the **two** uniform bounds
\[
     \ell=d_h(x_1,x_2)\le C\delta,\qquad
     |u_2-u_1-2\alpha(s)|\le C\delta.
\tag{5}
\]
These apply to a leg in either direction, with its actual starting station as \(s\).

For small \(\delta\) use the canonical short \(h\)-geodesic connector from \(x_1\) to \(x_2\) in uniformly convex coordinate neighborhoods of the compact quotient traces. This uses only local smooth \(h\)-geometry and does not suppose the quotient is CAT(0). Write
\[
 x=\operatorname{mid}_h(x_1,x_2),\quad
 u=(u_1+u_2)/2,\quad
 I=\int_{x_1\to x_2}A,\quad
 w=(u_2-u_1+I)/2\in\mathbb R^m.
\tag{6}
\]
By (5), \(w=\alpha(s)+O(\delta)\), uniformly. Define \(v\) on this leg by the **local** weighted-foot equation
\[
              \langle w-\alpha(v),\,\alpha'(v)\rangle_{M(x)}=0 .
\tag{7}
\]
Here are explicit uniform branch facts; no global unique nearest curve point is required. Enlarge the compact requested phase interval by a fixed positive amount. On it \(|\alpha'|_{\rm Euclidean}\) has a positive minimum and \(\alpha',\alpha''\) are bounded. The \(M\)-least eigenvalue on the enlarged compact quotient traces has a positive minimum. Accordingly \(a_0=\inf|\alpha'(v)|_{M(x)}^2>0\). Choose a common \(\eta>0\) so small that whenever \(|v-s|\le\eta\), \(|w-\alpha(s)|\le\eta\), one has
\[
      |\langle w-\alpha(v),\alpha''(v)\rangle_{M(x)}|\le a_0/2;
\]
the bound follows from the bounded derivatives and uniform operator norm of \(M\). On that interval the left side of (7), as a signed function of \(v\), is strictly decreasing with derivative at most \(-a_0/2\). Its value at \(s\) is \(O(\delta)\), so for sufficiently small \(\delta\) it has a unique zero there, with \(|v-s|\le C'\delta\) by the mean value theorem. The implicit function theorem gives smooth dependence along each native piece, with constants uniform on the compact compared sets. The residual \(R=w-\alpha(v)\) has norm \(O(\delta)\). At both literal gates \(I=0\) and \(w=\alpha(s)\) or \(\alpha(t)\); since \(|t-s|\le\delta<\eta\), this branch gives the exact station values. Thus the projected route \((x,u,v)\) is continuous across all gates with the designated original target endpoints.

**Optional immersed extension.** The same proof needs only a smooth regular curve \(\alpha\) whose Euclidean arclength to both ends is infinite. This is the only use of properness (automatic for a proper curve because arc length dominates displacement). The weighted-foot construction is local and remains valid even when \(\alpha\) has global self-intersections. Adjacent distinct sufficiently close phases have distinct values: the projection of \(\alpha'\) onto its initial Euclidean tangent stays positively bounded over a uniform short enlarged-window interval by smoothness and the positive minimum of \(|\alpha'|\). Coincidences at nonadjacent stations live in different native pages, not in a cyclic quotient; the ordered gate-sum rule remains valid. Thus the conclusion also holds under this immersed extension; no global tubular retraction or isometric placement of a self-intersecting station curve in one native page is being assumed.

## 4. Uniform differential comparison with the connection

On each native leg let \(c_i=\dot u_i+A_{x_i}(\dot x_i)\), let \(T_i\) denote short \(h\)-parallel transport to \(T_xX\), and write \(M_i=M(x_i)\), \(M_0=M(x)\). Native squared speed is
\[
 N^2=\tfrac12(|\dot x_1|_h^2+|\dot x_2|_h^2+|c_1|_{M_1}^2+|c_2|_{M_2}^2).
\]
The smooth short midpoint and connector variation give
\[
 \begin{split}
 \dot x &=(T_1\dot x_1+T_2\dot x_2)/2+O(\ell)N,\\
 \dot u+A_x(\dot x)&=(c_1+c_2)/2+O(\ell)N,\\
 \dot w&=(c_2-c_1)/2+O(\ell)N .
 \end{split}
\tag{8}
\]
Indeed the midpoint's derivative at the diagonal is the average by symmetry; smoothness on compact near-diagonal charts gives its \(O(\ell)\) differential error in the transported tangent norms. Componentwise, the connector integral's derivative is \(A_{x_2}(\dot x_2)-A_{x_1}(\dot x_1)+\int dA(\partial_{\rm time}\gamma,\partial_s\gamma)\,ds\). Smooth short-connector dependence bounds the integral by \(O(\ell)(|\dot x_1|+|\dot x_2|)\). This proves the last identity with exactly the plus sign for \(I\) in (6); the middle follows from the first and smoothness of \(A\). The uniform positive \(M\)-eigenvalue bound absorbs all native fibre velocities into \(N\).

Put \(T=\alpha'(v)\) in the actual root (7), so differentiating yields
\[
 (|T|_{M_0}^2-\langle R,\alpha''(v)\rangle_{M_0})\,\dot v
       =\langle \dot w,T\rangle_{M_0}+R^T(dM_x[\dot x])T .
\]
The first coefficient is \(|T|_{M_0}^2+O(\delta)\), uniformly bounded below, and \(R=O(\delta)\). Consequently
\[
  F(x,v)|\dot v|
       \le (1+C\delta)|\dot w|_{M_0}+C\delta|\dot x|.
\tag{9}
\]
Combining (8)–(9), the target speed is at most \(C\delta N\) plus the norm of the ideal orthogonal triple
\[
 \left(\frac{T_1\dot x_1+T_2\dot x_2}{2},
        \frac{M_1^{1/2}c_1+M_2^{1/2}c_2}{2},
        \frac{M_2^{1/2}c_2-M_1^{1/2}c_1}{2}\right)
\]
in \(T_xX\oplus\mathbb R^m\oplus\mathbb R^m\). Here the positive matrix square root is smooth and Lipschitz on the compact positive definite set, so switching \(M_0^{1/2}\) to \(M_i^{1/2}\) is \(O(\ell)N\). The estimate follows from componentwise magnitude bounds and the Euclidean triangle inequality on the three norm coordinates. The ideal norm is at most \(N\) by the two-vector polarization identity for the fibre terms and the true horizontal half-sum inequality. Uniformly over all bounded competitors,
\[
                      (1+C\delta)^{-1}d_Y\le d_{\rm chain}\le d_Y.
\]
Integrate on consecutive pieces and take the true ordered infimum; no factor proportional to the number of stations appears. Every spectator row is already present in the exact finite-chain priced product. Use the same estimate for all finitely many pairs in each menu and for each core in a finite weighted power. The [fixed-field directed finite-menu completion](https://github.com/Euricotalavan/atg-geometric-analysis/blob/main/research/R143b-finite-approximation-to-spectral-completion.md) gives one compatible price for the actual \(Y\) and separately for every specified weighted power with \(C\) and the spare. This does not assert a single preassigned chart price extends across changing chain sources.

## 5. A phase-dependent example over an actual hyperbolic product

Take \(B=\mathbb H^2\times_2\mathbb H^2\) with Fermi coordinates \((x_i,u_i)\) in its factors and the independent transvections in \(u_1,u_2\). The action is smooth, free and proper. Its literal Gram matrix is \(M=\operatorname{diag}(\cosh^2x_1,\cosh^2x_2)\), and the actual weighted \(B\)-powers with an eligible same spectator and wide reserve follow from the hyperbolic-product theorem. The proper curve \(\alpha(v)=(v,v^2/2)\) gives the **entire actual** metric
\[
 g_{\mathbb H^2\times\mathbb H^2}
           +(\cosh^2x_1+v^2\cosh^2x_2)\,dv^2 .
\]
It is not a stationary one-flow warp in disguise **over its given base projection**. Indeed a fibre-coordinate change \(w=w(p,v)\) taking a stationary \(g_B+G(p)^2dw^2\) to this metric while covering the identity of \(B\) has \(\partial_v w\ne0\); absence of mixed terms forces \(d_pw=0\), so \(w=w(v)\). That would make the ratio of \(F(p,v)^2\) at any two fixed \(p\)'s independent of \(v\). At \((x_1,x_2)=(0,0)\) and \((r,0)\), \(r>0\), this ratio is visibly nonconstant. The same distinction holds when covering any fixed base isometry. This is not a classification under arbitrary isometries mixing base and phase.
