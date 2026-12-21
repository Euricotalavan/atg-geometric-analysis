# Rigidity of the final mirrors at the frozen 4.03 seed

Consider the explicit [4.03 cap-and-tail witness](R109-short-cap-point-tail.md). Freeze its five old bank points \(s_i\), route prefixes, exact required remaining lengths \(D_i\), cap root \(T\) and cap length \(\alpha=.02767074370290968\). In a planar replacement of the final reflector, let the physical tip \(U\) satisfy \(|U-T|=\alpha\). Suppose each mixed wire reflects at its own line: \(V_i\) is the virtual tip, and \(q_i\) is a strictly interior crossing of \([s_i,V_i]\), with \(|s_i-V_i|=D_i\). Require the common controller, including \(T\) and all \(q_i\), to lie in the inward half-plane of every reflecting line. Then all \(V_i\) equal the old common virtual tip \(V\). For a fixed \(U\), provided the lines are genuine reflections with \(U\) strictly exterior, this forces the same perpendicular bisector.

For any \(i,j\), the half-plane at line \(j\) gives \(|q_i-V_j|\le|q_i-U|=|q_i-V_i|\). Set \(q_i=(1-k_i)s_i+k_i V_i\), where \(0<k_i<1\). Expanding squares gives
\[
 |s_i-V_j|^2+\frac{k_i}{1-k_i}|V_i-V_j|^2\le D_i^2. \tag{1}
\]
In particular \(V_j\) must belong to every closed disk with center \(s_i\) and radius \(D_i\). Also \(|V_i-T|\le\alpha\) because \(T\) lies on the inward side. The same bound holds for the original \(V\).

Test \(V_2\) on its required circle about \(s_2\) using \(n_i=(V-s_i)/D_i\). The half-angle parameter \(\tau\) around \(V\) writes the displacement from \(V\) as
\[
 V_2-V=\frac{2D_2}{1+\tau^2}\left(-\tau^2 n_2+\tau Jn_2\right),
\]
where \(J\) is a quarter-turn. The antipodal point, omitted by the half-angle parameter, is already outside the allowed displacement \(2\alpha\). For disk \(j\), substituting this expression gives the necessary inequality
\[
 (D_2-D_j(n_2\cdot n_j))\tau^2+
   D_j(Jn_2\cdot n_j)\tau\le0 .
\]
The [directed checker](../experiments/check-r109-frozen-mirror-rigidity.mjs) verifies that disk 1 forces \(\tau\le0\), and that disk 5 forces either \(\tau=0\) or \(\tau<-0.0164836129\) when \(\tau<0\). The latter case gives \(|V_2-V|>.1080444\), inconsistent with \(2\alpha<.0553415\). So \(V_2=V\). In (1) set \(j=2\). Since the original common \(V\) itself lies on each circle, the first term already equals \(D_i^2\), so \(V_i=V\) for every \(i\).

This rules out gaining freedom by splitting only the final planar mirrors at this frozen parameter tuple and under these supporting-half-plane conditions. It is not an obstruction to changing the old banks or cap length, or to realizing the next radius by another construction.
