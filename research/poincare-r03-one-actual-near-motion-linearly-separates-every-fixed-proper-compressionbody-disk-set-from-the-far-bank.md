# One actual near motion linearly separates every fixed proper compressionbody disk set from the far bank

Fix a supplied actual genus-\(g\ge3\) Heegaard splitting \(M=A\cup_S B\) of an oriented integral homology sphere. One orientation-preserving homeomorphism of the actual \(A\) with pseudo-Anosov boundary class \(f\) works for **every fixed** genuine nontrivial proper marked compressionbody \(C\subsetneq A\) with the same exterior boundary \(\partial_+C=S\). Let \(C_n\) be the image of the actual \(C\) under the \(n\)-th power of that homeomorphism, and \(\tau(f)>0\) its curve-graph stable translation length. Then the genuine relative splitting \(V_n=B\cup_S C_n\) has distance
\[
 d_{\mathcal C(S)}(\mathcal D(C_n),\mathcal D(B))=|n|\tau(f)+O_C(1).
\]
The error bound can be taken simultaneous for any specified finite family, not for all possible \(C\) at once. For sufficiently large \(|n|\), the entire actual \(V_n\) after deletion of its torus boundary components admits a finite-volume complete hyperbolic metric, geodesic on all its remaining boundary. The deleted components correspond to torus cusps; if there were no torus components the metric is compact. This is about true marked relative splittings, not hyperbolicity or recognition of the original closed \(M\).

## 1. Both near and far disk-limit obstructions for the same genuine motion

Use the explicit actual \(f\) from the [all-genus disk-orbit theorem, §§1–2](poincare-r03-one-actual-motion-in-every-homology-sphere-splitting-of-genus-at-least-three-makes-both-old-disk-orbit-ends-distant.md). On \(H_1(S;\mathbb Q)\), for every nonzero power its only nonzero proper invariant rational subspaces are two Lagrangians of dimension \(g\). Neither fixed projective lamination lies in the actual \(B\)-disk limit, as already proved for that very \(f\).

For an actual \(C\) as in the statement, there is some genuine negative boundary: otherwise a codimension-zero compact submanifold of \(A\) with boundary exactly \(S=\partial A\) equals \(A\) (its intersection with the connected interior of \(A\) is nonempty, open and closed). The positive genus negative boundary convention caps spheres. Thus the actual outer homology-kernel rank is
\[
 r(C)=g-\sum_j g_j<g
\]
from the true negative product collars and their \(1\)-handle graph. The nontrivial \(C\) is irreducible and has compressible exterior boundary. By [Biringer–Johnson–Minsky Theorem 1.1](https://arxiv.org/pdf/1011.0021#page=1), either projective lamination being in its disk limit would give a nonzero power extending over a nontrivial marked subcompressionbody \(C'\subset C\). Its outer kernel sits inside that of \(C\), by the genuine inclusion commuting with the same outer map from \(S\); in particular its rank \(r'\) is at most \(r(C)\). For \(0<r'<g\) this is an impossible invariant subspace. If \(r'=0\), the actual outer homology map is an isomorphism. The negative-boundary joining graph is a tree and there are at least two true negative components, since the one-component case is the trivial product. A further extending power preserves one such component. By the same relative fundamental class cup-product argument as in the cited motion theorem, its negative-boundary cohomology factor becomes a nonzero proper symplectic subspace in \(H^1(S;\mathbb Q)\), then under Poincaré duality in \(H_1(S;\mathbb Q)\). A proper invariant Lagrangian cannot be symplectic, including in an even genus. This excludes the partial extension without replacing any actual \(C,C'\) by a homological model. Hence neither endpoint lies in the projective \(\mathcal D(C)\)-limit.

## 2. Uniform true set-to-set distance on each fixed marked compressionbody

Write \(X=\mathcal D(C)\), \(Y=\mathcal D(B)\) and \(o\) for a fixed curve-graph vertex. Use a four-point Gromov-product constant \(\delta\) for \(\mathcal C(S)\). If \(Z\) is either of the genuine disk sets and an \(f\)-orbit end is missing from its projective disk limit, then
\[
 \sup_{\substack{z\in Z\\n\ge0}}\ (z\mid f^{\pm n}o)_o<\infty
\]
for the corresponding sign. Otherwise there are sequences with products tending to infinity and necessarily \(|n|\to\infty\). The orbit vertices converge to that end by [BJM §§2.4–2.5 and Lemma 2.3](https://arxiv.org/pdf/1011.0021#page=5). The four-point inequality, applied to two terms of the sequences, then makes the chosen meridians a Gromov sequence representing the very same curve-graph endpoint: terms of the orbit are mutually large-product at infinity, and each selected meridian has arbitrarily large product with its paired orbit vertex. By the disk-limit identification in that same primary source, this endpoint has support of a projectively limiting meridian. Unique ergodicity of the pseudo-Anosov endpoint puts its own projective lamination into the prohibited limit. This argument uses no compactness or local finiteness of the curve graph.

For \(n\ge0\), choose constants \(b_X,b_Y\) bounding respectively \((x\mid f^{-n}o)_o\) and \((y\mid f^n o)_o\) uniformly for \(x\in X,y\in Y\). Set \(L_n=d(o,f^n o)\). The exact isometry identity is
\[
 (f^n x\mid f^n o)_o=L_n-(x\mid f^{-n}o)_o\ge L_n-b_X.
\]
For \(L_n-b_X>b_Y+\delta\), the four-point inequality applied to \(y,f^nx,f^no\) shows \((y\mid f^n x)_o\le b_Y+\delta\). Also \(d(o,f^nx)=d(f^{-n}o,x)\ge L_n-2b_X\). Consequently
\[
 L_n-2b_X-2b_Y-2\delta
 \ \le\ d(f^n X,Y)\ \le\ L_n+d(o,x_0)+d(o,y_0)
\]
using any one fixed \(x_0\in X,y_0\in Y\) for the upper bound. The finitely many smaller \(n\) enlarge the constant only. The same argument for \(f^{-1}\) works on the other end.

For clarity, \(L_n=n\tau(f)+O(1)\) requires no choice of a true invariant geodesic axis. The two quasi-geodesic orbit ends are distinct, so the products \((f^{-m}o\mid f^n o)_o\) for \(m,n\ge0\) are uniformly bounded by some \(b\): unbounded products of these two endpoint sequences would make them represent the same boundary point by the four-point argument. Hence \(L_m+L_n-2b\le L_{m+n}\le L_m+L_n\). Subadditivity gives \(\tau(f)=\lim L_m/m\), and iterating these inequalities at multiples of each fixed \(n\) yields \(n\tau(f)\le L_n\le n\tau(f)+2b\). The orbit is a quasi-geodesic, so \(\tau(f)>0\); the displacement for \(-n\) equals \(L_n\). Since \(f\) extends over the actual near handlebody, \(f^nX\) is exactly \(\mathcal D(C_n)\) on the old marking, not a list of only selected meridians.

## 3. The actual mixed boundary, including genuine torus ends

At distance at least three the [Proximity Theorem of Scharlemann, Theorem 3.1](https://msp.org/pjm/2006/228-2/pjm-v228-n2-p07-s.pdf#page=9) applied to the actual relative splitting rules out reducing spheres, boundary-compressing disks, essential tori and essential annuli. A boundary-compressible incompressible annulus is boundary-parallel here, by compressing to a disk, capping in the incompressible boundary, and using irreducibility. An embedded projective plane is impossible: its regular neighbourhood in the orientable manifold has sphere boundary, is not a ball, and an outside ball would contradict the nonempty actual outer boundary. The compact \(V_n\) is thus Haken with incompressible boundary.

Apply the compact topological form of Haken hyperbolization as stated in [Scharlemann–Wu, physical p. 2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4741C968BCFE79F22A20B07452B80111/S1446788700031931a.pdf/hyperbolic_manifolds_and_degenerating_handle_additions.pdf#page=2): for these embedded irreducibility, boundary-irreducibility, atoroidality and anannularity hypotheses, the double along the nontorus boundary has complete finite-volume hyperbolic interior. For the geometric half use the equivalent compact excellent-manifold formulation in [Kent–Souto, §1, physical pp. 2–3](https://people.math.wisc.edu/~aekent2/Excellent%20Graphs.pdf#page=2). It supplies a complete hyperbolic metric on the precise manifold obtained by deleting the torus boundary components, retains the other boundary as totally geodesic, and identifies each of the removed tori with a rank-two cusp and the complement of cusp neighbourhoods with the compact core. Thus the volume of this half is finite (compact core plus finitely many finite-volume standard cusps). These are the actual compact-manifold criteria and corresponding mixed-boundary metric form; we do not infer absence of singular torus or annulus maps merely from an assertion about embedded surfaces.
