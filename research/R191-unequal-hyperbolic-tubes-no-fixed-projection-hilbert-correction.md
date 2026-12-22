# Even four long rows forbid an unequal-radius fixed-projection Hilbert correction

Let \(B\) be a totally geodesic hyperbolic base of positive dimension in real curvature-\(-1\) hyperbolic space, and let \(O_0,O_L\in B\) have distance \(L\). Fix two distinct nonnegative **unsigned** normal offsets \(0\le a_1<a_2\), and two fixed unit normal vectors \(\omega_1,\omega_2\) in the ambient Lorentz normal factor (the choices of sign are immaterial). At each foot put its two genuine normal marks
\[
 X_i(s)=(\cosh a_i\,O_s,\ \sinh a_i\,\omega_i),\qquad i=1,2,\quad s\in\{0,L\}.
\]
For every sufficiently large \(L\), the metric of the four \(X_i(s)\) has **no** representation in the metric product \(B\times_2\mathcal H\) for any real Hilbert space \(\mathcal H\) whose B projection is the actual old Fermi foot \(O_s\). In particular a union of two distinct fixed-unsigned-radius complete tubes cannot extend the same intrinsic projection-preserving Hilbert correction enjoyed by each [fixed-radius complete hyperbolic plane tube](R190-complete-hyperbolic-plane-tubes-have-hilbert-correction.md). Unlike an obstruction to a purely Hilbert metric of a curved elliptic tube, this tests the **residual after subtracting the prescribed product-base distances**, and the full four-site table need not fail any general Hilbert or spectral test. This is a metric statement about the prescribed projection only. It is not a no-go for arbitrary product embeddings, varying projections, or compatible spectral prices.

## Exact four-site witness

Put \(\lambda_i=\log\cosh a_i\), so \(0\le\lambda_1<\lambda_2\). The actual hyperbolic cosine is
\[
 \cosh D_{ij}(L)
   =\cosh a_i\cosh a_j\cosh L
       -\sinh a_i\sinh a_j\,\langle\omega_i,\omega_j\rangle .
\]
Thus for the fixed radii and normal directions
\[
 D_{ij}(L)=L+\lambda_i+\lambda_j+O(e^{-L}).
\]
This follows directly from \(\operatorname{arcosh}u=\log(2u)+O(u^{-2})\) and the displayed formula. At equal feet put \(G(0)_{ij}=D_{ij}(0)^2\) and at opposite feet put \(G(L)_{ij}=D_{ij}(L)^2-L^2\). A squared Hilbert correction would require the four-site residual with blocks \(G(0),G(L),G(L),G(0)\) to be conditionally negative definite: on real coefficients summing to zero its quadratic form is \(-2\|\sum_i c_i V_i\|^2\), where \(V_i\) are the four candidate Hilbert coordinates.

Take \(v=(1,-t)\), with \(\lambda_1/\lambda_2<t<1\), and apply the coefficients \(v,-v\) on the two feet respectively. These sum to zero. One has
\[
\begin{aligned}
 G(L)_{ij}&=2L(\lambda_i+\lambda_j)+O(1),\\
 v^{\mathsf T}G(L)v
     &=4L(1-t)(\lambda_1-t\lambda_2)+O(1)\longrightarrow-\infty .
\end{aligned}
\]
Hence the exact residual quadratic is
\(2v^{\mathsf T}[G(0)-G(L)]v>0\) for every sufficiently large L. This contradiction uses only four actual sites and does not rely on separation of \(\omega_1,\omega_2\) or on an angular limit. No obstruction is inferred when the two offsets have the same unsigned size.

## A fixed additive gap when both the wire and projection may vary slightly

Allow arbitrary four points in a product \(C\times_2\mathcal H\), with C any metric factor. For each pair compare both its actual full distance to the desired hyperbolic row and its actual C-distance to the desired Fermi-foot row (zero for equal feet, L for opposite feet). It is impossible for the maximum of these two kinds of additive deviations to be smaller than
\[
    \varepsilon_*=\frac{(\lambda_2-\lambda_1)^2}{8(\lambda_1+\lambda_2)}
\]
uniformly along \(L\to\infty\). More precisely, any fixed bound \(\varepsilon<\varepsilon_*\) fails for all sufficiently large L.

For a fixed \(\varepsilon\), the squared residual on each opposite-foot entry differs from \(G(L)\) by at most \(4L\varepsilon+O(1)\), since the full and projection distances separately differ by at most \(\varepsilon\) and are \(L+O(1)\). Each same-foot residual entry differs from \(G(0)\) by \(O(1)\). The target test quadratic is \(8L(1-t)(t\lambda_2-\lambda_1)+O(1)\), and the biggest possible decrease from all perturbed cross entries is at most \(8L\varepsilon(1+t)^2+O(1)\). Conditional negativity is therefore impossible when \(\varepsilon<(1-t)(t\lambda_2-\lambda_1)/(1+t)^2\). Set \(u=(1-t)/(1+t)\) to rewrite the ratio as \(u[(\lambda_2-\lambda_1)-u(\lambda_1+\lambda_2)]/2\); its maximum over the stated admissible t is the displayed \(\varepsilon_*\). This gap is large-window and doubly constrained, not an obstruction to bounded-window cofinality or other pricing mechanisms.

## Local four-site obstruction with same-direction normals

A different strict test uses arbitrarily small \(L>0\) in a moderate same-normal regime. Write \(c_i=\cosh a_i\), \(s_i=\sinh a_i\), and \(d=D_{12}(0)>0\). For every fixed normal pair, direct differentiation of the hyperbolic cosine formula at \(L=0\) gives
\[
 \frac{G(L)-G(0)}{L^2} \longrightarrow
 A=
 \begin{pmatrix}
 s_1^2 & c_1c_2\,d/\sinh d-1\\
 c_1c_2\,d/\sinh d-1 & s_2^2
 \end{pmatrix}.
\]
Indeed the cosine increment is \(c_i c_j L^2/2+O(L^4)\), while the derivative of \(\operatorname{arcosh}(z)^2\) at \(z=\cosh d\) is \(2d/\sinh d\), with value two when \(d=0\). Conditional negativity on the four-site vectors \((v,-v)\) requires \(G(L)-G(0)\) to be positive semidefinite. Thus if A is strictly non-PSD, failure already holds for all sufficiently small positive L.

In particular take exactly the same oriented unit normal at both levels, so \(d=a_2-a_1>0\). Then \(c_1c_2=\cosh d+s_1s_2\) and
\[
 A_{12}-s_1s_2
 = d\coth d-1-s_1s_2(1-d/\sinh d).
\]
If \(s_1s_2\le2\), this is strictly positive: \(d(\cosh d+2)-3\sinh d>0\), as the coefficients of \(d\) and \(d^3\) vanish and the coefficient of \(d^{2k+1}\) is \((2k-2)/(2k+1)!>0\) for \(k\ge2\). Therefore \(\det A<0\) for these same-direction offsets, including \(a_1=0\). More generally the same proof applies whenever \(A_{12}>s_1s_2\) for the actual normal pair. This is a bounded-window obstruction only to the prescribed fixed-projection Hilbert model. For each chosen sufficiently small fixed L, a fixed strict four-site quadratic witness persists under sufficiently small perturbations of the finite data and their prescribed projection distances, even if the perturbed block symmetries are lost. No uniform positive wire gap as L shrinks is claimed. These same-direction examples already lie in one true hyperbolic plane (whose metric has compatible prices), underscoring the fixed-projection scope.


**Review status.** Independent analytic review passed for the far-window test, explicit gap and short-window same-normal condition. Not Lean-formalized.
