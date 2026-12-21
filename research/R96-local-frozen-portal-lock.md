# R96 — Two shrinking endpoint controllers are not enough

Take the actual fixed earlier \(K_2\) chart in [R90](R90-thirteen-mark-cross.md). Let \(P_3\) be the controller contact realizing \(d(X_3,Y_3)=h(3,3)\). We test the following local extension strategy: add \(X_b,Y_b\) for \(b>3\), placing two new controllers respectively in small Euclidean neighborhoods of \(X_3,Y_3\), and prescribe cross lengths as the actual successive intrinsic detours through these controllers and the retained old \(K_2\). This strategy cannot work if the two neighborhoods have radius at most \(0.0018\), regardless of how small \(b-3\) is.

## A uniform neighborhood with the same old minimizer

For the old folded endpoints \(x=X_3,y=Y_3\), define
\[
 n_0=\frac{P_3-x}{|P_3-x|}+\frac{P_3-y}{|P_3-y|}.
\]
The [integer interval replay](../experiments/check-r96-local-portal-lock.mjs) checks
\[
 n_0\cdot\frac{p-P_3}{|p-P_3|}>.001444
 \quad\text{at every other vertex } p\in K_2 ,
\]
and \(|P_3-x|>2.898736,\ |P_3-y|>2.413042\). For endpoints \(u,v\) in the two radius-\(.0018\) closed disks, the change of the gradient at \(P_3\) of \(z\mapsto|u-z|+|v-z|\) has norm less than \(.001369\). For each unit-vector difference use
\(\big|a/|a|-b/|b|\big|\le |a-b|/\min(|a|,|b|)\); it follows by expanding the squared norms and comparing the shorter vector length. All old support dots remain strictly positive. By convexity, \(P_3\) minimizes the old detour for **every** independently chosen pair \(u,v\) in the two disks, not only the original endpoints.

## The exact additivity conflict

If both new controllers stay in these disks, their joint intrinsic route costs across the old controller split into
\[
 \inf_u\bigl(\text{left leg to }u+|u-P_3|\bigr)
 +\inf_v\bigl(|P_3-v|+\text{right leg from }v\bigr).
\]
This includes the cases where an original endpoint is retained and its controller is the singleton consisting of that endpoint. Hence the rectangular difference of the four prescribed prices between \(X_3,X_b\) and \(Y_3,Y_b\) must be zero.

For the hyperbolic target \(h(s,t)=\operatorname{arcosh}(\cosh s\cosh t)\), however,
\[
 \partial_s\partial_t h=-
 \frac{\sinh(s)\sinh(t)}{(\cosh^2 s\cosh^2 t-1)^{3/2}}<0
 \quad(s,t>0).
\]
The actual rectangular difference \(h(b,b)+h(3,3)-2h(b,3)\) is the double integral of this derivative over \([3,b]^2\), hence is strictly negative. The same argument applies to two independently chosen strictly larger radii, using their rectangular parameter domain.

Thus shrinking both new controllers does not get around the locked old contact. At least one controller must reach beyond the disks, use a changed old controller, or avoid the literal split detour architecture. This is not an obstruction to one-axis additions, retuned pricing, or arbitrary spectral extensions. The \(0.0018\) threshold is a geometric controller bound, not a bound on the radii.
