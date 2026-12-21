# R140. An exact weighted angular center for the fourth-page test

Let $A_1,A_2,A_3$ be a noncollinear hyperbolic triangle. Suppose the corresponding three marks are already placed in a Euclidean book, each in a distinct open page at $(x_i,h_i)$, and all three center distances agree. Assume that at least two $x_i$ differ, as in the R138b/R139 center triangle. Choose a cyclic orientation and write $j=i^+$ for the next vertex, $L_{ij}=d(A_i,A_j)>0$. We seek a distinct prospective singleton $P$ whose book placement would be $(X,H)$ in a fourth page.

**Lemma.** For every such fixed center match there is an interior hyperbolic point $P$ and a finite number $H>0$ that solve all three *angular compatibility* equations below. The remaining fit of the three center distances consists of the explicit linear consistency and absolute square equations at the end of this note. Neither follows from the lemma.

For any $P$ in the closed hyperbolic triangle, let $\gamma_{ij}$ run from $A_i$ to $A_j$ at unit speed, with parameter $0$ at $A_i$ and $L_{ij}$ at $A_j$. Set
$$
g_{i,P}(t)=d_{\mathbb H}(P,\gamma_{ij}(t))^2-t^2,
\qquad
\Delta_i(P)=g_{i,P}(L_{ij})-g_{i,P}(0)-L_{ij}g'_{i,P}(0).
$$
For $P\ne A_i$, writing $d_k=d_{\mathbb H}(P,A_k)$ and $\phi_i=\angle_{\mathbb H}(A_j,A_i,P)$, first variation gives
$$
\Delta_i(P)=d_j^2-d_i^2-L_{ij}^2+2L_{ij}d_i\cos\phi_i.
$$
The squared-distance definition is smooth in $P$, including at $P=A_i$ and at every other vertex. For instance in the hyperboloid it uses the analytic function $(\operatorname{arcosh} z)^2$ of the Lorentz distance cosine $z$. At $z=1$, analyticity follows by inverting the analytic map $u\mapsto\cosh\sqrt u=1+u/2+\cdots$; its derivative at zero is nonzero. Thus no angle at a coincident point has to be assigned.

[Strict hyperbolic chord comparison](R134b-sharp-three-page-book-bound.md) says that $g_{i,P}$ is strictly convex if $P$ lies off the complete edge line, while it is affine if $P$ lies on that line. The remainder of its tangent line at zero therefore gives $\Delta_i(P)>0$ off the line and $0$ exactly on it. In the closed nondegenerate triangle its zero set is precisely side $[A_i,A_j]$. Since $h_j>0$, the functions
$$
F_i(P)=\frac{\Delta_i(P)}{4h_j}
$$
are continuous, nonnegative, have these three separate side zero sets, and have positive sum everywhere in the closed triangle.

In Klein coordinates identify this closed triangle with the ordinary simplex, using barycentric coordinate $z_i=0$ for side $[A_i,A_{i^+}]$. Then the map $f_i(z)=F_i(P(z))/\sum_k F_k(P(z))$ is continuous and preserves every labeled face. For any strictly positive probability vector $w$, the map
$$
z\longmapsto \frac{((z_i+w_i-f_i(z))_+)_{i=1}^3}
                         {\sum_k(z_k+w_k-f_k(z))_+}
$$
is continuous from the simplex to itself; the denominator is at least $1$. By Brouwer it has a fixed point. Such a point cannot have $z_i=0$, for then $f_i(z)=0$ and the $i$-th numerator is $w_i>0$. At an interior fixed point each numerator is positive, so the denominator equals $1$ and the fixed-point equations give $f(z)=w$. In particular take $w=(1/3,1/3,1/3)$: there is an interior $P$ with $F_1(P)=F_2(P)=F_3(P)=H>0$. This need not be a unique point.

## Meaning of the angle equations and the two remaining checks

If $(X,H)$ in the fourth page already has the prescribed center distances $d_i$, then in the local unfolding at $i$ both $A_j$ and the new singleton are reflected to the opposite side. Their separation in that Euclidean chart has squared length $d_j^2-4h_jH$, rather than their full book squared distance $d_j^2$. Thus the cosine of the book angle at $i$ between its outgoing ray and the ray to the candidate singleton is
$$
\frac{L_{ij}^2+d_i^2-d_j^2+4h_jH}{2L_{ij}d_i}.
$$
Its equality to the hyperbolic cosine $\cos\phi_i$ is exactly $H=F_i(P)$. This matches the **signed directional first variation** of the distance toward the singleton along the outgoing direction of the [R139 split](R139-regular-cyclic-splitting-three-page-book.md), since it is minus that cosine. It does not fix a signed transverse component, and does not certify that any book point actually has the $d_i$ used in the formula.

For a selected weighted angular center $P$, put $B_i=d_i^2-(h_i+H)^2$. Choose $i,j$ with $x_i\ne x_j$, and infer
$$
X=\frac{x_j^2-x_i^2-(B_j-B_i)}{2(x_j-x_i)}.
$$
The remaining two tests, for the third index $k$, are
$$
B_k-B_i=x_k^2-x_i^2-2X(x_k-x_i),
\qquad B_i=(X-x_i)^2.
$$
These are respectively the third linear consistency and one absolute square check. Exactly when both hold, $(X,H)$ has all three desired center distances, and the already fixed angular equations give the three outgoing first variations. No vanishing, uniqueness, or continuation rank for these two residuals is proved here, and no seventh hyperbolic mark is claimed. A further nonlinear split would also need a compatibility argument for finite companion wires.

