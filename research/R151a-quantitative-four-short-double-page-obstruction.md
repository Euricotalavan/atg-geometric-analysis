# Quantitative exclusion of four simultaneously short double pages

This is a metric result for literal Euclidean books. It extends the tangent-edge argument of [R138b](R138b-angle-compatible-book-triangle.md), but uses four pairs with **independent nonzero widths**, not one common rescaling or prescribed limiting centers.

Let a finite marked subset of curvature $-1$ hyperbolic plane be isometrically realized in a standard Euclidean book with at least four pages. Fix $h>0$ and $D\ge 2h$. Suppose the marked endpoints under discussion have book heights at least $h$ and all their pairwise distances are at most $D$. Then at most three distinct pages can each contain a distinct pair of those endpoints at a within-page distance at most $\epsilon_0(h,D)$, where one explicit choice is
$$
\begin{gathered}
e=\frac{4h^2}{D},\qquad m=\frac{\cosh e-1}{\sinh^2D},\qquad C=\coth h,\qquad
\kappa=\frac{1-2h/\sinh(2h)}{D},\\
\epsilon_0=\min\left(\frac h2,\frac{\kappa m h}{216C},
                         \frac{\kappa^2m^2 h^2}{2592C}\right)>0.
\end{gathered}
$$
The constants are conservative. There is no claim about $N(m)$ itself or about charts with endpoints reaching the spine or unbounded diameter.

## 1. Three different open pages force a definite hyperbolic angle aperture

Write a marked point in the book as $(x_i,h_i)$ in its own page. Between two different pages the distance is the norm of $(x_j-x_i,h_i+h_j)$. For $i,j,k$ in three different pages, add the displacement vectors for $i,j$ and $j,k$ in this representation, and use the planar triangle inequality. This gives
$$
(d_{ij}+d_{jk})^2-d_{ik}^2
\ge (h_i+2h_j+h_k)^2-(h_i+h_k)^2\ge12h^2 .
$$
Divide by $d_{ij}+d_{jk}+d_{ik}\le3D$ to get all three triangle excesses at least $e$. For the hyperbolic angle $\theta$ at $i$, the cosine law then gives
$$
1-\cos\theta
=\frac{\cosh d_{jk}-\cosh(d_{ij}-d_{ik})}{\sinh d_{ij}\sinh d_{ik}}\ge m,\qquad
1+\cos\theta
=\frac{\cosh(d_{ij}+d_{ik})-\cosh d_{jk}}{\sinh d_{ij}\sinh d_{ik}}\ge m .
$$
Here $\cosh(a+e)-\cosh a\ge \cosh e-1$ for all $a\ge0$. The product $(1-\cos\theta)(1+\cos\theta)$ is at least $m$, since at least one factor is at least $1$. Thus $|\sin\theta|\ge\sqrt m$.

## 2. Comparing one edge of two short pairs

Suppose page $i$ contains a short ordered pair, and likewise page $j\ne i$. For each, use its first endpoint as the basepoint and its unit-speed segment to its second endpoint as the chosen direction. Use the corresponding unit-speed hyperbolic segments. The two within-pair lengths $\ell_i,\ell_j>0$ match exactly in the two geometries. In the Euclidean computation unfold these two actual pages; there is no assumption on other pages in that plane. Let $L$ be the shared distance between the basepoints, so $L\in[2h,D]$.

Choose orientations on both surfaces. At each end take the signed transverse component of the unit split direction relative to the forward geodesic from $i$ to $j$, using the forward tangent also at $j$. Denote them by $(a_E,b_E)$ and $(a_H,b_H)$ in the two geometries. Suppose $\ell_i,\ell_j\le\epsilon\le h/2$. Throughout the rectangle of segment parameters $[0,\ell_i]\times[0,\ell_j]$, the separation of the running points is at least $L-\ell_i-\ell_j\ge h$. The same lower bound holds along each edge of that rectangle.

The exact first differences of distance along the two appropriate edges match. In either geometry a unit-speed segment's second derivative of distance to a fixed point in this rectangle has magnitude at most $C=\coth h$. Indeed the distance Hessian is zero radially and $S'(\ell)/S(\ell)$ transversely, with $S(\ell)=\ell$ in the plane and $S(\ell)=\sinh\ell$ in $\mathbb H^2$. Since the normalized first difference differs from the derivative at the basepoint by at most $C\ell_i/2$ in each geometry (and similarly at the other end), the corresponding signed longitudinal components in the two geometries differ by at most $C\epsilon$. The absolute transverse component of a unit vector is $\sqrt{1-c^2}$ for longitudinal component $c$, so
$$
\bigl||a_E|-|a_H|\bigr|,\ \bigl||b_E|-|b_H|\bigr|
\ \le\sqrt{2C\epsilon},\qquad
\bigl||a_Eb_E|-|a_Hb_H|\bigr|\le2\sqrt{2C\epsilon}.
\tag{1}
$$

For the same distance function in the two variables, the mixed derivative at any point of the rectangle is minus the product of the transverse components divided by $S(\ell)$, where $\ell$ is the current separation. To recall its derivation, vary the terminal point transversely while keeping the initial one fixed. The transverse Jacobi field solves $J''+kJ=0$ in parallel coordinates, $J(0)=0,J(\ell)=w_\perp$, hence the variation of initial ray direction is $w_\perp/S(\ell)$. The initial derivative of distance is minus the longitudinal velocity, yielding precisely the stated mixed derivative. The same radial Jacobi equation gives the distance Hessian used above. All formulas are smooth off the diagonal on these two spaces.

Each signed transverse factor changes at partial rate at most $C$ along either segment. In fact the split velocity remains parallel along its own segment, and quarter-turn is parallel; the covariant change of the ray direction at its own moving endpoint is bounded by $S'(\ell)/S(\ell)$ and at the other end by $1/S(\ell)$, both at most $C$ here. Also $1/S(\ell)\le1/h$ and its partial rate in either segment parameter is at most $C/h$, since the distance changes at speed at most 1. Thus the mixed derivative changes at partial rate at most $3C/h$. Its average over the rectangle differs from its value at the basepoints by at most $(3C/h)(\ell_i+\ell_j)/2\le3C\epsilon/h$.

The normalized mixed finite difference, divided by the product of the **actual** two widths, is that rectangle average by iterated integration. It is identical in the two geometries, because all four edge distances are matched. Consequently
$$
\left|\frac{a_Eb_E}{L}-\frac{a_Hb_H}{\sinh L}\right|\le6C\epsilon/h.
\tag{2}
$$
Combine (1), (2), $L\ge2h$, and $1/L-1/\sinh L\ge \kappa$ to get
$$
\kappa\,|a_Hb_H|\le6C\epsilon/h+\sqrt{2C\epsilon}/h .
\tag{3}
$$
For the last lower bound on the coefficient, use
$1/L-1/\sinh L=(1-L/\sinh L)/L$ and the strict decrease of $L/\sinh L$. No ratio of the two widths was used.

## 3. The four-page contradiction

Assume that four such short pairs exist in four distinct pages and use their first labels as basepoints. At vertex $i$, its chosen hyperbolic split direction has transverse absolute value at most $\sqrt m/3$ towards at most one of the other three vertices. Indeed, if two outgoing unit rays both had that bound, their mutual sine would be at most $2\sqrt m/3$ by expanding the determinant in the split direction and its normal. This contradicts the aperture of Section 1 for the triple of three different pages. Thus at most four of the six inter-page edges have either endpoint's transverse absolute value at most $\sqrt m/3$. On another edge the product is strictly greater than $m/9$.

Take $\epsilon=\epsilon_0$ in (3). Its right side is at most $\kappa m/36+\kappa m/36=\kappa m/18$, contradicting that edge's product. This proves the uniform exclusion.

In particular a sequence of exact all-double $2m$ configurations with $m\ge4$ cannot shrink every double width to zero while keeping all heights uniformly positive and the diameter uniformly bounded. This remains true when the widths shrink at unrelated rates. The result gives a necessary escape condition for that search architecture, not an obstruction to four fixed separated double pairs.
