# Actual nonzero-numerator caps of a hyperbolic knot have a uniform cyclic-cover volume defect and core-length asymptotic

**R569 — actual ordinary cyclic covers and all primitive nonzero-numerator caps, without a coprimality condition on the covering degree and surgery denominator.** Let \(X\) be the exterior of an actual knot in an oriented integral homology 3-sphere, with complete finite-volume hyperbolic interior, and let \(X_m\) be its actual cyclic cover of degree \(m\ge1\). Write \((\mu,\lambda)\) for the meridian and preferred longitude, and \((\mu_m,\lambda_m)\) for the actual lifted basis mapping to \((m\mu,\lambda)\). On one horotorus of \(X\) let \(u,v\) be the translation vectors of \(\mu,\lambda\), with Euclidean lattice area \(A=|\det(u,v)|>0\). For any primitive slope \(s=p\mu_m+q\lambda_m\), put
\[
       D_{m;p,q}=\frac{m A}{|mpu+qv|^2}.
\]
For a universal \(D_0>0\), whenever \(D_{m;p,q}<D_0\) the actual marked \(X_m(s)\) is closed hyperbolic, its attached core is isotopic to an embedded geodesic \(c_s\), and
\[
 \begin{aligned}
 m\operatorname{Vol}(X)-\operatorname{Vol}(X_m(s))
       &=\pi^2D_{m;p,q}+O(D_{m;p,q}^{\,2}),\\
 \operatorname{length}(c_s)&=2\pi D_{m;p,q}+O(D_{m;p,q}^{\,2}).
 \end{aligned}
\]
Both error constants are universal. In particular, for sufficiently large \(m\) depending only on the actual marked cusp of \(X\), these formulas hold simultaneously for **every** \(p\ne0\) and every \(q\) with \(\gcd(p,q)=1\), with
\[
       0<D_{m;p,q}\le \frac{|v|^2}{m p^2 A}.
\]
Thus the *absolute* lost volume of any nonzero-numerator cap is \(O_X(1/(mp^2))\), uniformly in its denominator, and the core length has the same rate. This is not a statement about the preferred zero or about uniformity over different marked knot exteriors in the last bound.

## 1. The actual lifted cusp and a universal defect estimate

The based degree map sends \(\mu\) to \(1\) and \(\lambda\) to 0, so its mod-\(m\) kernel on the actual peripheral torus is precisely \(\langle m\mu,\lambda\rangle\). The meridian maps onto the deck group, hence there is just one actual cusp in \(X_m\). Its lifted horotorus has exactly the sublattice \(\langle mu,v\rangle\), of area \(mA\); the complete metric is the true cover, hence has volume \(m\operatorname{Vol}(X)\). The normalized length \(L\) of \(s\) on that actual cusp therefore has \(L^{-2}=D_{m;p,q}\). Projection of \(mpu+qv\) to the line perpendicular to \(v\) gives length \(m|p|A/|v|\), proving the stated uniform bound for \(p\ne0\). The ratio \(D\) and its bound are independent of the initial horotorus height.

Use [Hodgson–Kerckhoff, *The shape of hyperbolic Dehn surgery space*, Theorems 5.11–5.12, physical pp. 54–56; equation (43), physical p. 48](https://msp.org/gt/2008/12-2/gt-v12-n2-p09-s.pdf#page=54) on the actual \(X_m\), not on a possibly nonprimitive projected slope downstairs. For \(L>7.5832\) the actual radial cone deformation to angle \(2\pi\) exists; since the slope upstairs is primitive it ends in the ordinary smooth marked filling and the core is hyperbolic. Here is the direct uniform estimate from the bounds in their proof, without applying a pointwise asymptotic with a different exterior at every degree. Put \(x=\alpha^2/L^2\), \(k_0=3.3957\), and use their two parameter functions \(f_\pm\) and visual-area function \(a\) in (43):
\[
   f_\pm(z)=k_0(1-z)\exp\!\left(-\int_1^z F_\pm(w)\,dw\right),\qquad
   a(z)=k_0\frac{z(1-z^2)}{1+z^2}.
\]
Both explicit \(F_\pm\) in physical p. 48 are smooth in a fixed neighborhood of \(1\); in particular the displayed denominators do not vanish there. Thus with \(r=1-z\) one has \(f_\pm(1-r)=k_0r+O(r^2)\), \(a(1-r)=k_0r+O(r^2)\), and the two parameter functions admit their true smooth inverse branches at \(x=0\). The upper and lower actual visual area bounds at every \(x\) in a universal small interval are the values of \(a\) at those inverse branches. Both are \(x+O(x^2)\) with universal constants, so the visual area \(\mathcal A(x)\) itself is \(x+O(x^2)\), uniformly throughout the cone path when \(4\pi^2/L^2\) is in that interval. Shrink \(D_0\) accordingly and require \(D_0<7.5832^{-2}\).

Their Schläfli formula in §5.5 identifies the actual loss with \(\int_0^{4\pi^2/L^2}\mathcal A(x)/(4x)\,dx\). Inserting the two-sided expansion gives \(\pi^2/L^2+O(L^{-4})\). At angle \(2\pi\) the one actual core contributes \(\mathcal A=2\pi\operatorname{length}(c_s)\), so the same estimate gives \(2\pi/L^2+O(L^{-4})\). These are the claimed formulas. No uniformity of a possibly varying exterior's separate Neumann–Zagier expansion is used.

## 2. Fixed marked cap rays

For each fixed primitive \(p,q\) with \(p\ne0\), the real \(q\)-term in the cusp vector is bounded as \(m\to\infty\), so
\[
 \begin{aligned}
 m\bigl[m\operatorname{Vol}(X)-\operatorname{Vol}(X_m(s))\bigr]&\longrightarrow
                  \frac{\pi^2 A}{p^2|u|^2},\\
 m\,\operatorname{length}(c_s)&\longrightarrow
                  \frac{2\pi A}{p^2|u|^2}.
 \end{aligned}
\]
In particular this holds for the actual full meridional branched caps \(p=1,\ q=0\). More generally the exact expression in \(D_{m;p,q}\) retains the signed contribution of the actual varying \(q\), and nowhere is \(\gcd(m,q)=1\) needed. ∎