# Three required H³ horospherical optical contacts do not approach a common flat

This is a concrete obstruction to one proposed use of actual-flat relocation for the R182/R186 H³ warped-bank route. It does not exclude the nonflat scalar capacity identity or the finite approximate-relay approach.

Use the actual smooth product bank \(P=\mathbb H^2\times_2\mathbb R\), where \((x,z)\), \(z>0\), are upper half-plane coordinates in the base and y is the separate Euclidean coordinate. For a shrinking bank half-width \(h>0\) consider the actual convex optical lip \(K_h=\{y\ge h/z\}\), the epigraph of \(G(x,z)=1/z\). Set
\[
 a_j=(j,1,0),\qquad j=-1,0,1.
\]
The three coincident mixed-wire optical targets with these old folded sites have prescribed pure gate routes of lengths \(2d_P(a_j,K_h)\). Each minimizes uniquely at its genuine projection
\[
 q_j=(j,Z_h,h/Z_h), \qquad \tau_h=\log Z_h>0,\qquad
             \tau_h e^{2\tau_h}=h^2.                         \tag{1}
\]
Indeed a closest point at fixed z has the smallest allowable y and the base x-coordinate j, by the actual upper-half-plane metric formula. The remaining squared cost is \(\tau^2+h^2 e^{-2\tau}\), strictly convex and coercive in real \(\tau\); its unique stationarity equation is (1). In particular \(\tau_h\le h^2\), and the true normal distance \(r_h=d_P(a_j,K_h)\) is at most h using the pure vertical test point at \(z=1\).

Let
\[
 D_0=4\,\operatorname{arsinh}(15/32)-2\,\operatorname{arsinh}(15/16)>0.
\]
For \(0<h\le1/4\), \(Z_h\le e^{1/16}\le16/15\). The projected base points \(p_j=(j,Z_h)\) lie on one horocycle and their smallest triangle slack is exactly
\[
 d_{\mathbb H^2}(p_{-1},p_0)+d_{\mathbb H^2}(p_0,p_1)
               -d_{\mathbb H^2}(p_{-1},p_1)
 = 4\operatorname{arsinh}\frac{1}{2Z_h}
               -2\operatorname{arsinh}\frac1{Z_h}
 \ \ge D_0 .
\]
Here equal-height distance is \(2\operatorname{arsinh}(|x-x'|/(2Z_h))\). The gap function \(4\operatorname{arsinh}u-2\operatorname{arsinh}(2u)\) is strictly increasing for \(u>0\), by differentiating, and vanishes at zero. In particular the three base points stay quantitatively away from any one common geodesic. For three collinear points one triangle slack is zero (including repetitions). Moving each by at most \(\eta\) changes each slack by at most \(6\eta\). Thus any three points all on one complete base geodesic have max corresponding displacement from \((p_j)\) at least \(D_0/6\).

Every actual geodesically convex Euclidean flat patch of the smooth \(P\) projects into a single base geodesic or point. For clarity, even a relatively bounded convex Euclidean patch suffices for this fact. At an interior point in its intrinsic affine span, the isometric local embedding sends Euclidean rays to ambient geodesics and preserves their angles by exact distance comparison. Its tangent is a linear isometric embedding (polarization), and the patch is locally its exponential image and is totally geodesic. If the base projection of that tangent space had rank at least two, a pair spanning two independent base directions would give negative ambient sectional curvature, by the product curvature formula and constant negative base curvature. A flat totally geodesic patch has zero sectional curvature. Hence base tangent projection has rank at most one. Every radial pure geodesic from that interior point in the patch therefore has base projection on one fixed complete base line, by uniqueness; this covers the entire convex patch. For a geodesic patch of intrinsic dimension at most one the projection claim follows directly from the product distance formula. Base projection is 1-Lipschitz for the product, so the physical displacement in \(P\) to put all three \(q_j\) into one such common flat has max at least \(D_0/6\), uniformly as \(h\downarrow0\).

The conclusion survives approximate optical gate choice. If an actual contact \(u_j\in K_h\) has optical round-trip length at most \(2r_h+e\), the CAT(0) projection inequality gives
\[
 d_P(u_j,q_j)^2
   \le d_P(a_j,u_j)^2-r_h^2
   \le r_h e+e^2/4
   \le h e+e^2/4.
\]
Thus relocating all these approximate contacts into one actual old Euclidean patch requires max displacement at least \(D_0/6-\sqrt{he+e^2/4}\). In particular it does not become \(o(1)\) when \(h\to0\) and the allowed route error \(e\to0\).

The geometric target here is only three local coincident optical tests in the same literal bank, with physically shared gates. Their pairwise metric table can of course be put in an abstract comparison plane, which does not move the full actual old controller into a true flat inside \(P\). A proof using one common Euclidean control chart and a vanishing actual-motion transport error cannot obtain these three simultaneous tests by such flattening. This is not a lower bound on the actual tensor-price difference under an arbitrary change of character; transport is an upper bound and unrelated positive mechanisms may exist. In particular it does not reject the scalar nonflat capacities, correlated controls across multiple charts, the R186 finite-ray sufficient criterion, or a spectral H³ realization.

## Addendum: four gates defeat a flat anywhere in a metric-preserving enlargement

The preceding three-gate statement used the geometry of flats *inside* the old bank. A slightly different four-gate menu needs no assertion about where a proposed common flat lies. Let \(p_0=o=(0,1)\) and choose \(p_1,p_2,p_3\) one hyperbolic unit from \(o\) in three tangent directions separated by \(120^\circ\). Their mutual distance \(L_*>0\) obeys the exact hyperbolic cosine law
\[
 \cosh L_*=\tfrac14+\tfrac34\cosh 2>\cosh\sqrt3.
\]
The strict inequality is strict Jensen for \(t\mapsto\cosh\sqrt t\) at \(t=0,4\), visibly strictly convex by its power series. Thus \(L_*>\sqrt3\); also \(L_*<2\) by the strict triangle inequality. Define \(\Gamma=3L_*^2-9>0\). A quadruple in any Hilbert space always has the nonnegative functional
\[
 \Lambda=3\sum_{j=1}^3 d_{0j}^2-\sum_{1\le i<j\le3}d_{ij}^2
          =\Big\|\sum_{j=1}^3(v_j-v_0)\Big\|^2\ge0.
\]
The four \(p_j\) have \(\Lambda=-\Gamma\). All their distances are at most 2, so moving the six distance values by at most \(\delta\le1\) moves \(\Lambda\) by at most \(12(4+\delta)\delta\le60\delta\). Consequently every Hilbert distance table differs in some distance by at least \(\Gamma/60\); if its distance error exceeds 1 this conclusion is automatic, since \(\Gamma<3\).

Now fold the four actual tests at \(a_j=(p_j,0)\) and take their true \(K_h\)-projections \(q_j\). The original \(z_j\ge \exp(-1)\), because \(\log z\) is 1-Lipschitz on \(\mathbb H^2\), so the vertical competitor gives \(d_P(a_j,q_j)\le \mathrm e h\). If \(u_j\) is an actual gate with optical round-trip excess at most \(\varepsilon\), the preceding projection inequality gives
\[
 d_P(a_j,u_j)\le \mathrm e h+\sqrt{\mathrm e h\,\varepsilon+\varepsilon^2/4}.
\]
In a genuine metric-preserving extension of the old bank, suppose points \(\tilde u_j\) in some one actual Hilbert-flat chart, wherever it is located, were within distance \(\eta\) of all the corresponding \(u_j\). By two triangle inequalities for each pair, their Hilbert distances are within \(2(\mathrm e h+\sqrt{\mathrm e h\,\varepsilon+\varepsilon^2/4}+\eta)\) of the displayed hyperbolic table. The negative functional obstruction forces
\[
  \eta\ \ge\ \Gamma/120-\mathrm e h-\sqrt{\mathrm e h\,\varepsilon+\varepsilon^2/4}.
\]
This positive-in-the-limit barrier applies **even after genuine enlargement preserving the old metric**. It still excludes only a vanishing actual-motion flattening of this full finite packet; it is no assertion against changing controller architecture or realizing these wires in a nonflat common price.
