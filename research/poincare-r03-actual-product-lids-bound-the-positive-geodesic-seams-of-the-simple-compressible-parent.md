# Actual product lids bound the positive geodesic seams of the simple compressible parent

Use [the actual \(k\)-product simple parent](poincare-r03-a-tree-of-actual-product-banks-has-one-simple-fixed-parent-for-its-compressible-planar-hole.md) of the original far-\(B\) compressible planar hole, with \(k\ge2\). Write \(P_j'\subset S'=\partial N\) for the actual annular seam of the \(j\)-th glued product of \(F_{h_j,1}\), \(h_j\ge1\). In the compact hyperbolic metric of \(N\) with totally geodesic \(S'\), the primitive actual core \(\gamma_j\) of \(P_j'\) has length
\[
     \ell_{S'}(\gamma_j)\ \le\
     \frac{2\pi(2h_j-1)}{\sinh U_k},\qquad
     U_k=\frac18\log\left(1+\frac{2}{k-1}\right).
\]
This bounds the true positive-length seam, and hence the two old \(B\)-cuff loops identified with it, without asserting that they were already cusps or that their original \(B\)-disk projections are short.

## 1. The actual middle lid is homotopically boundary-incompressible

Keep the genuine properly embedded middle lid \(L_j=F_{h_j,1}\times\{1/2\}\) in the \(j\)-th trimmed original product in \(N\). Its unique boundary circle is precisely the core of the actual \(P_j'\). Its group injects as the whole lid-edge group in the actual dual tree \(T\) for the cut of \(N\). The true boundary group \(H=\pi_1(S')\) has the injective marked annular-edge tree in \(T\) proved in §2 of the parent theorem. Base at the corresponding edge \(e_j\). Then
\[
             \operatorname{Stab}_{\pi_1N}(e_j)\cap H
                = \operatorname{Stab}_{H}(e_j)
                = \langle\gamma_j\rangle .
\]
The last equality is the genuine cyclic annular edge stabilizer, with the primitive rim of that same \(L_j\), not a root or a conjugate on another edge.

In the lifted \(L_j\) at \(e_j\), its boundary lines are indexed by left cosets of \(\langle\gamma_j\rangle\) in its whole marked lid stabilizer. The boundary plane lift at its marked base rim has stabilizer \(H\), and its translates are the corresponding genuine \(\partial N\)-lifts of these other rim lines. Two such translates coincide only when the quotient of their old deck labels lies in the displayed intersection; that means the rim lines already coincide. Every essential proper arc in \(L_j\) therefore has endpoints in two distinct genuine \(\partial N\)-lifts upon lifting its actual map: otherwise it would have both ends on one lifted boundary line of the simply connected \(L_j\)-cover and be inessential. Such an arc cannot be homotoped relative endpoints into \(\partial N\). This is homotopical boundary incompressibility in the sense of [Lackenby, §2 Claim 2, PDF p. 5](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=5); the injection also gives homotopical incompressibility. The argument does not require that a path in the whole \(N\) remain in the old near or far half.

## 2. The true positive frame lengths from a least-area collar

The parent is simple; hence its compact hyperbolic metric with the actual genus-\(k\) totally geodesic boundary exists by doubling along that boundary and the Haken hyperbolization used in [Lackenby §§1–2, PDF pp. 2–4](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=2). There are no torus boundaries or cusps in \(N\). The boundary admits its actual inward normal collar of width \(U_k\), half of the Basmajian lower bound \(\frac14\log(1-4/\chi(S'))\) used in the same primary proof, PDF p. 6. Taking half also avoids any equality at the end of that collar.

Apply the least-area realization and collar argument of [Lackenby §2 Claims 4–6, PDF pp. 6–7](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=6) to the actual essential middle lid just verified. In its relative homotopy class it has a least-area immersion with geodesic boundary and intrinsic curvature at most \(-1\), so its area is at most \(2\pi|\chi(L_j)|\) by Gauss–Bonnet. The intrinsic normal collar of width \(U_k\) on this immersed surface is genuine: any first intrinsic collision would give an essential proper arc with endpoints on its boundary, lying in the ambient normal collar and hence homotopic into the actual \(S'\), which §1 excludes. Its area is at least \(\sinh(U_k)\) times the length of its geodesic boundary, by the normal Jacobi comparison in Claim 6. That boundary is the one real primitive marked \(\gamma_j\)-class. The two area inequalities give the stated estimate.

Each old \(B\)-rim at either end of this product reads that exact primitive class in \(N\); the product transport is the actual annular one and can reverse orientation but does not change length. No bound on absolute \(B\)-disk projections follows from individual seam lengths alone.
