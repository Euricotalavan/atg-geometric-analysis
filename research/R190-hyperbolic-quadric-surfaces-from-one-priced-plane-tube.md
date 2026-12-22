# Hyperbolic quadric surfaces from a single priced plane tube

**Theorem.** Write \(\mathbb H^3=\{X\in\mathbb R^{1,3}:J(X,X)=-1,\ X_0>0\}\), \(J=\mathrm{diag}(-1,1,1,1)\) with curvature \(-1\). Let \(Q\) be any nonzero positive semidefinite real quadratic form on \(\mathbb R^4\). For every real \(b\), the entire subset
\[
                    S_{Q,b}=\{X\in\mathbb H^3:Q(X)=b\},
\]
with its original ambient \(\mathbb H^3\) distances, has one compatible price over each fixed admitted field for the reviewed \(\mathbb H^2\)-base plane-tube theorem. Empty and singleton sets cause no exception. This makes no claim about simultaneous pricing of different values \(b\), retention of an independently prescribed tensor price, intrinsic surface lengths, or all of \(\mathbb H^3\).

## 1. Exact Lorentz lift when \(Q\) is positive definite

Identify \(Q\) with its symmetric matrix. The matrix \(Q^{-1/2}JQ^{-1/2}\) is real symmetric with one negative and three positive eigenvalues. Choose \(\tau>0\) to be its smallest positive eigenvalue. By congruence, \(J-\tau Q\) has one negative eigenvalue, at most two positive ones, and at least one zero. Hence by diagonalizing there is a real linear map \(A:\mathbb R^4\to\mathbb R^{1,2}\) with
\[
 J_{1,2}(AX,AY)= (J-\tau Q)(X,Y)
\]
as polar forms; missing positive coordinates are simply zero. Choose also the Euclidean linear map \(N=\sqrt{\tau}\,Q^{1/2}:\mathbb R^4\to\mathbb R^4\). The joint linear map \(X\mapsto (AX,NX)\) is a Lorentz isometry into \(\mathbb R^{1,6}\) because
\[
        J_{1,2}(AX,AY)+NX\cdot NY=J(X,Y).
\]
It is injective. For \(X\in\mathbb H^3\), the first component has Lorentz square \(-1-\tau Q(X)<0\), and its time orientation is constant on the connected upper hyperboloid; change the sign of the time component of \(A\) if needed. Thus this is an exact isometric embedding into the upper hyperboloid \(\mathbb H^6\), preserving all ambient distances by the Lorentz formula.

Take the actual totally geodesic plane carried by the \(\mathbb R^{1,2}\) factor. On \(S_{Q,b}\) the Euclidean normal vector \(NX\) has constant length \(\sqrt{\tau b}\), and \(AX/\sqrt{1+\tau b}\) is a genuine base foot. Consequently the **entire** set maps inside the single complete tube at radius \(\operatorname{arsinh}\sqrt{\tau b}\) about that plane. Restrict the [fixed-field priced plane tube](R190-complete-hyperbolic-plane-tubes-have-hilbert-correction.md) along this exact lift. No comparison between separately chosen local geometries enters the construction.

## 2. Semidefinite forms, regular levels, and degenerate minima

If \(b<0\) there are no marks. If \(b=0\), the level set is the intersection of the actual upper hyperboloid with the linear subspace \(\ker Q\). Whenever nonempty, that subspace contains a timelike unit vector; its Lorentz form splits as the timelike line plus a positive definite orthogonal subspace. The intersection is therefore a complete totally geodesic hyperbolic subspace, of dimension at most two because \(Q\ne0\). A Euclidean zero-dimensional point, geodesic, and the actual \(\mathbb H^2\) plane are already priced.

For \(b>0\), along every unit-speed hyperbolic geodesic \(X(s)\) one has \(X''=X\) in Lorentz coordinates, and
\[
             \frac{d^2}{ds^2}Q(X(s))=2Q(X(s))+2Q(X'(s))\ge0.
\]
The second derivative is strictly positive near any point at positive level. If such a point is critical on \(\mathbb H^3\), every geodesic leaving it has initial derivative zero, strict increase immediately afterward and nondecreasing derivative thereafter. That point is the unique global minimizer, and its level is a singleton. Otherwise every point of \(S_{Q,b}\) is regular. Choose \(Q_\epsilon=Q+\epsilon I_{\mathrm{Euc}}\) with \(\epsilon>0\) tending to zero, using the same fixed Euclidean coordinates on \(\mathbb R^4\). At each regular level point \(X\), a local hyperbolic coordinate direction has nonzero derivative of \(Q\). The ordinary one-variable implicit-function theorem along that direction provides \(X_\epsilon\in\mathbb H^3\) with \(Q_\epsilon(X_\epsilon)=b\) and \(X_\epsilon\to X\).

For any finite menu of distinct level points, these finitely many approximations can be taken at the **same** sufficiently small \(\epsilon\), with distinct approximating points and all ambient distances converging. Each approximate menu is contained in one full \(Q_\epsilon\)-surface and hence has one joint price by §1. The admitted fixed-field finite-menu closure gives a single compatible price on the whole original level metric, by taking the finite-menu net and then its metric completion if needed. The physical scale is always the same curvature \(-1\); no relative price on the approximants is required. This fills the PSD cases even when the exact diagonal linear lift of §1 does not apply to the singular matrix directly.

## 3. Actual new examples inside H³

**Every centered triaxial ellipsoid in hyperboloid spatial coordinates.** In \(X=(X_0,X_1,X_2,X_3)\) use \(Q=\gamma_1X_1^2+\gamma_2X_2^2+\gamma_3X_3^2\), with arbitrary positive coefficients, \(b>0\). Its level set is a genuine smooth compact surface in \(\mathbb H^3\), with \(X_0=\sqrt{1+X_1^2+X_2^2+X_3^2}\). It need not have any circle symmetry. An exact lift is even simpler here: normalize \(\max\gamma_i=1\) by dividing both \(Q\) and \(b\), so \(J-Q\) already has at most two positive eigenvalues and the rank argument of §1 works without approximation.

Some of these ellipsoids are provably not Hilbert metrics. Let the first two spatial semiaxes be a fixed positive number and send the third semiaxis to zero. Points in the interior disk of the first two axes lift to the upper half of each ellipsoid with \(X_3\to0\) and ambient distances converging to those of the actual hyperbolic plane disk. This disk contains a center and three equally spaced radial tips at some radius \(r>0\) and angle \(120^\circ\). Their common mutual distance \(D\) has
\(\cosh D=1+\tfrac32\sinh^2 r>\cosh(\sqrt3\,r)\), strictly by the power-series coefficients from degree four on. After translating the center to zero, a proposed Hilbert embedding has
\(\|v_1+v_2+v_3\|^2=9r^2-3D^2<0\). This strict finite obstruction persists on all sufficiently flattened positive ellipsoids by continuity (equivalently use the zero-sum coefficients \(1,1,1,-3\) on the four lifts). Each such ellipsoid nonetheless has the one compatible price above.

**Noncompact elliptic tubes about a geodesic.** Take \(Q=\alpha^2 X_2^2+X_3^2\), \(0<\alpha<1\), \(b>0\), around the axis in the first two Lorentz coordinates. The ordinary true cylindrical Fermi coordinates give
\[
          \sinh^2 a(\theta)=\frac{b}{\alpha^2\cos^2\theta+\sin^2\theta}.
\]
The entire surface consists of genuinely distinct longitudinal radii as \(\theta\) varies, and is jointly priced. Again the exact rank-factor lift works directly here since \(J-Q\) has only two positive eigenvalues.

These noncircular elliptic tubes are not Hilbert metrics. Choose two longitudinal generators with unequal radii \(a_1,a_2>0\), at their fixed respective azimuths. Their common-foot pair distance is independent of axial station. The true distance between station-separated marks on generators \(i,j\) satisfies \(D_{ij}(r)=r+\ell_i+\ell_j+O(e^{-r})\) for axial separation \(r\), \(\ell_i=\log\cosh a_i\). If a Hilbert map existed, the difference vector \(V_z\) of the two lifts at station \(z\) would have constant norm and polarization would give
\[
 \langle V_z,V_w\rangle
 =D_{12}(|z-w|)^2-\tfrac12(D_{11}(|z-w|)^2+D_{22}(|z-w|)^2)
 \ \longrightarrow\ -(\ell_1-\ell_2)^2<0 .
\]
Arbitrarily many well-separated stations contradict nonnegativity of the squared norm of their vector sum. Thus the curved-base correction and compatible price cannot be replaced by a Hilbert embedding of this new noncompact geometry. This no-go does not refer to other spectral architectures.

**Review status.** Independent algebraic and geometric check passed on the Lorentz congruence, positive critical level, finite common perturbation, and fixed-field closure. The finite negative-type examples are strict ordinary metric obstructions to Hilbert embeddings, not spectral obstructions. Analytic theorem, not Lean-formalized.
