# One completely fixed normal foot and a distant angular cluster

**Theorem.** Fix one point \(o\) of a totally geodesic plane in curvature \(-1\) hyperbolic three-space, and prescribe a bounded signed normal interval at \(o\). Prescribe any finite number \(m\) of additional bounded normal intervals and any nonempty open angular cone at \(o\). One can choose all additional feet on distinct rays in that cone at one sufficiently large common base radius \(R\) so that the **whole union of the fixed central segment and all additional compact segments** has one compatible fixed-field price for its actual entire ambient metric. Nothing changes as the finite menus become dense. In particular the first foot need not satisfy a positive radial threshold: it is literally the already specified bearing origin. This is a new joint price, not retention of an independently specified old full price on the central segment.

The proof uses the audited [hinge inverse, positive selector, conditional shifts and true finite tree-product limit](R190-fixed-many-compact-normal-segments-by-hinge-tree-products.md). Here the trees have **unshared** stems; an asymmetric choice of their fixed mean lengths, balanced against the actual narrow-angle geometry, replaces the previous all-distant-fibre assumption.

## 1. Fixed angular pattern and target group gaps

If \(m=0\) there is one true line segment. Otherwise enlarge all intervals to the same \(I=[-T,T]\), with \(T>0\). Use the same hinge probability \(\mu\), feature \(F\), speed \(S\) and coefficients \(b,v=1-S^2\) in every group, so \(\mathbb E_\mu F(\tau,t)=A(t)-b\), where \(A(t)=\log\cosh t\). Index the central foot by 0 and the others by \(1,\ldots,m\).

Choose distinct \(v_1,\ldots,v_m\) in \([1,2]\) as bearing-pattern parameters (these \(v_j\) are unrelated to the residual coefficient \(v\)). For small \(0<\delta\le1/4\), place the outside rays at angular positions \(\delta v_j\) relative to a direction inside the prescribed open cone. At radius \(R\) their target base distances satisfy
\[
 d_{0j}=R,\qquad
 d_{ij}=2R+2\log\delta+e_{ij}(\delta)+O(e^{-2R}),\qquad i,j>0,\ i\ne j,
\]
where \(e_{ij}(\delta)=2\log(\sin(\delta|v_i-v_j|/2)/\delta)\). The remainder constant is allowed to depend on this fixed \(\delta\); it follows from the exact base cosine law. There is \(E<\infty\) independent of \(\delta\) such that \(|e_{ij}(\delta)|\le E\), by \(2x/\pi\le\sin x\le x\) for the indicated \(x\). Use \(E=0\) if there are no outer pairs.

Fix \(H>mE/2+1\) and \(K_0\ge2H\). Let \(L>0\) be chosen large below, and set
\[
 k=K_0+L-b,\qquad \delta=\exp(H-k).
\]
By enlarging \(L\) this gives distinct directions inside the specified cone. In the actual tree model use nominal root-to-line lengths \(R_0=0\), \(R_j=R\) for \(j>0\), with prescribed shift means
\[
 \bar z_0=L,\qquad \bar z_j=b-k\quad(j>0).
\]
Each shape comprises the genuine separate stems of full lengths \(R_i+z_i(\tau)\); attach the true group line at the end of its stem. Positivity of the physical lengths is proved below, including at \(i=0\).

Put \(\Delta_{ij}=d_{ij}-(R_i+R_j)+2b-\bar z_i-\bar z_j\). The geometric and mean choices give
\[
 \Delta_{0j}=K_0,\qquad
 \Delta_{ij}=2H+e_{ij}(\delta)+O(e^{-2R})\quad(i,j>0,\ i\ne j).
 \tag{1}
\]
The gaps in (1) are bounded by fixed data **independently of the preliminary choice of \(L\)** once \(R\) is sufficiently large for that fixed \(L\). Increasing \(L\) both lengthens the physical central stem and narrows the angular cluster; the two effects exactly cancel in the leading outside gaps.

## 2. One exact probability and positive actual tree stems

The true Fermi distance has the uniform-in-offset expansion
\[
 D_{ij}(t,s)=d_{ij}+A(t)+A(s)+O_{C^{2,2}}(e^{-d_{ij}}).
\]
All base pair distances tend to infinity with \(R\) after \(\delta\) is fixed. Use the original signed hinge inverse on the double-centered error relative to \((d_{ij}+A(t)+A(s))^2\). It gives one positive joint selector probability \(p\), for sufficiently large \(R\), with unchanged single marginals and pair corrections of sup norm \(O((d_{ij}+1)e^{-d_{ij}})\). In the actual separate-stem tree at tuple \(\tau\), the mark at \(t\) is at signed coordinate \(S(t-\tau_i)\) on its group line. Its within-group distance is \(S|t-s|\), and its cross-group distance is exactly
\[
 R_i+R_j+z_i+z_j+F(\tau_i,t)+F(\tau_j,s).
\]
Use the original directed centered extensions for \(z_i-\bar z_i\). The exact conditional equation after subtracting means is
\[
 \mathbb E_p[z_i+z_j-\bar z_i-\bar z_j\mid\tau_i=t]
 =\frac{\partial_t^2 D_{ij}(t,0)^2-2}{2A''(t)}
   -(R_i+R_j)-\mathbb E_p[F(\tau_j,0)\mid\tau_i=t]-\bar z_i-\bar z_j .
\]
Its right-hand side is \(A(t)-1-b+\Delta_{ij}+o(1)\) uniformly, from the exact Fermi expansion and the small pair density corrections. Thus its sup norm is bounded by a constant depending only on the hinge data and the fixed gap bounds in (1), **not on \(L\)**. For example choose one extra unit of slack in the limiting gap and error bounds, then take \(R\) sufficiently large after \(L\).

At independence the operator of the directed conditional shifts is the identity, and the exact above small density perturbation makes its difference from the identity smaller than \(1/2\) in norm, as in the cited theorem. The simultaneous Neumann solution gives every shift fluctuation \(z_i-\bar z_i\) a uniform bound \(Z\) depending on the right-hand-side bound, number of groups and the fixed centered-extension norm, but not on \(L\). We may therefore choose \(L>Z+1\) initially, also large enough to fix the angular cone requirement, and then \(R\) large enough that every outer stem is positive. The central stems have true length \(z_0\ge L-Z>0\) for **all** selector tuples. This ordering of choices avoids using the far hypothesis on the central foot or a negative model stem.

Exactly as in the compact hinge-tree proof the joint density corrects the double-centered mixed residual, and the exact conditional equations then give
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v(t^2+s^2),\qquad
 C_{ii}(t,s)=v(t-s)^2 ,
\]
where \(C\) is true target squared distance minus the expected square of the actual tree distance. These identities hold on the whole fixed compact rectangles.

## 3. Strong group Schur estimate despite a zero central base radius

The mean cross-tree distance equals \(d_{ij}+A(t)+A(s)-\Delta_{ij}\). The squared fluctuation is uniformly bounded in \(R\), since the shifts around their means and all hinges are bounded. Thus \(C_{ij}(t,s)=2d_{ij}\Delta_{ij}+O(1)\). More explicitly (1) gives uniformly on the fixed offset rectangles
\[
 \begin{aligned}
 C_{0j}(t,s)&=2R K_0+O(1),\\
 C_{ij}(t,s)&=4R(2H+e_{ij}(\delta))+O(1)\quad(i,j>0,\ i\ne j).
 \end{aligned}
\]
So all linear coefficients \(\ell_{ij}\) are uniformly bounded in \(R\). For total-zero signed weights let \(g_i\) be group masses, and set \(s=\sum_{j>0}g_j=-g_0\). The actual order-\(R\) group quadratic divided by R is
\[
 (8H-4K_0)s^2-8H\sum_{j>0}g_j^2
          +4\sum_{\substack{i,j>0\\i\ne j}} e_{ij}(\delta) g_i g_j
 \ \le\ (-8H+4mE)\sum_{j>0}g_j^2 <0
\]
away from zero. Thus the one central zero nominal radius causes no lost mass direction: \(g_0^2\le m\sum_{j>0}g_j^2\). The bounded mass/first-moment contribution is absorbed by this strict order-R block and the unchanged negative internal block \(-2v\sum_i(p_i^{(1)})^2\). All second moments cancel exactly by total mass zero. This gives a single CND residual on all finite signed menus at the same fixed feet.

The real Hilbert Gram and positive joint finite quadrature of these actual separate-stem trees now give the one compatible fixed-field price on the entire compact union, by the reviewed finite tree-product construction and fixed-field finite-menu limit. There is no implication for two arbitrary preassigned central feet, full unbounded normal lines, dense neighborhoods or all of H³.
