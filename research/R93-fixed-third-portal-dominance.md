# R93 — Why the fixed third controller cannot just add the other fourth mark

This note concerns the specific third controller \(K_3\) in [R92](R92-fifteen-mark-unequal-cross.md), used as an intrinsic detour architecture. It does not exclude a different choice of controller or a general spectral realization of four radii on both axes.

In the retained planar coordinates write \(X=X_3\) and \(T=X_4\) (folded), with \(|T-X|=1\). Put \(\tau=h(4,4)-h(3,4)\). At every vertex \(p\) of \(K_3\), the [directed replay](../experiments/check-r93-third-portal-dominance.mjs) verifies
\[
 |T-p|-|X-p|-\tau>0.00000408 .
\]
It also checks \(\tau'=\tau+0.00000408<1\). These four signs imply the inequality on the entire controller, without sampling. For \(v=T-X\) and \(z=p-X\), since \(\tau'>0\),
\[
 |v-z|-|z|\ge \tau'
 \quad\Longleftrightarrow\quad
 2\tau' |z|+2v\cdot z\le1-(\tau')^2.
\]
The right condition defines a convex set.

Suppose the new \(X_4\) page attaches to the earlier host by this \(K_3\) and routes to an old point \(q\) incur the intrinsic detour length
\[
 d(X_4,q)=\inf_{p\in K_3}\{|T-p|+d(p,q)\}.
\]
Then \(d(X_4,q)\ge \tau'+d(X_3,q)\): use the controller inequality and \(d(X_3,q)\le |X-p|+d(p,q)\) for each \(p\). Adding one more page whose controller lies entirely in the earlier host cannot reduce this gap as long as both new distances are computed by the same prescribed-detour rule: for each portal point add the same new leg, then take the two infima. In particular the gap to the new \(Y_4\) still exceeds its desired value \(h(4,4)-h(3,4)=\tau\).

This is a uniform obstruction to extending the published **fixed controller by those intrinsic routes**, even when the active earlier contact changes. It does not apply to arbitrary ambient shortcuts, other full spectral prices on the same initial marks, other registrations, or a retuned \(K_3\). The margin is small, making retuning the third controller a concrete next test.
