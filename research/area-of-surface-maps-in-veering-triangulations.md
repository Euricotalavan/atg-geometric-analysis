# Area of surface maps in veering triangulations

Let $Y$ be compact and oriented with torus boundary, with a veering ideal triangulation. On a cusp torus $T_i$ let the number of ladderpoles be $2k_i$, and let their primitive unoriented slope be $\delta_i$. Write $D_i=k_i\delta_i$. For an individual boundary circle $p$ of a mapped surface put
$$
                        d_p=\Delta([p],D_i)
$$
on its target torus, taking geometric slope intersection with multiplicities on **both** arguments. A multiply covered boundary counts its actual multiple.

**Area theorem.** Suppose $F$ is a compact orientable surface of negative Euler characteristic mapped into $Y$, with all boundary circles mapping to nonzero peripheral classes. Assume it is homotopically incompressible and homotopically boundary incompressible as in [Lackenby, Section 2](https://arxiv.org/pdf/math/9808120#page=7). Assume $Y$ is irreducible with incompressible boundary. Then
$$
                             \sum_p d_p\le -2\chi(F).                 \tag{1}
$$
We take $F$ connected, or sum the assertion over such components.

For a suspension with all singularities punctured, $D_i$ is the entire stable prong track. Compare [Ichihara, Theorem 1](https://arxiv.org/pdf/2507.20734#page=3) for an embedded essential surface, a single boundary torus and the primitive degeneracy slope of a very full essential lamination. Here we use the veering structure and count all ends together, including for maps. The [time estimate](edge-lifetimes-in-punctured-planar-suspensions.md) will use the same area in a different direction. See also [drilling, contact counts and full fillings](finite-order-cores-and-planar-weights.md).

## 1. Angles and admissible walks

Use the red and blue edge colors of [Futer–Guéritaud, Lemma 2.1, Observations 2.2–2.9 and Lemma 4.1](https://arxiv.org/pdf/1012.5134#page=4). In each tetrahedron two opposite edges are wide in the taut structure. Call them the diagonals. The other four alternate red and blue around the quadrilateral. At a truncated vertex the cusp triangle has one wide corner and two thin corners, labeled by their incident tetrahedron edges. The two thin corners have opposite colors. The side between equal colors is a ladderpole segment and the other two sides are rungs. A tetrahedron is a hinge when its diagonal colors differ.

Apply their deformation with $t=\pi/8$. In units of $\pi$ the new interior angles are

* $1/2$ on the diagonals,
* $1/4$ on the four thin edges of a hinge,
* $1/2$ on the thin edges matching the diagonal color and zero on the other two in a nonhinge.

Thus the zero in a nonhinge cusp triangle is opposite the ladderpole side. Exterior angles $\epsilon$ are one minus the indicated values. In particular $\epsilon\ge1/2$.

Use Lackenby's admissible position for the dual handle structure, [pp. 23–29, in particular Proposition 4.3](https://arxiv.org/pdf/math/9808120#page=23). Homotopical incompressibility excludes an essential simple loop in the kernel. The boundary condition excludes an essential embedded arc homotopic rel ends into the boundary. The homotopy into admissible position preserves the peripheral classes. Strict angles are available by Futer–Guéritaud, Theorem 1.3. The combinatorics of admissibility do not depend on them. One may interpolate toward the displayed nonnegative angles and take the limit on the same finite surface.

Read the boundary of each disk piece in a tetrahedron cyclically, moving from original face to original face. A step either crosses an ordinary edge or uses one arc on a truncation triangle. The latter is a *boundary step*. For $r$ ordinary crossings and $k$ boundary steps the piece area in units of $\pi$ is
$$
                       A=k-2+\sum_{j=1}^r\epsilon_j,\qquad
                       \sum A=-2\chi(F).                            \tag{2}
$$
Allow repetition and self-intersection. Every step changes original face. In an original face one cannot return to the same side, and a truncation corner can only connect to another corner or to the **opposite** ordinary edge. These are the local restrictions (iii)–(iv) of admissibility. They imply the disk has a walk of length at least two. With $k=0$, immediate backtracking is excluded so $r\ge3$. If $r=3$ the walk goes around one vertex, with exterior sum two. Larger $r$ also give $A\ge0$.

## 2. A transverse coordinate on the boundary

On a lifted cusp in the plane number the successive parallel ladderpoles by consecutive integers. Assign every vertex on a pole that integer. Each rung goes between consecutive integers. On an original face at a boundary step there are two possibilities for the incident face arc.

* In state $B$ it goes from the truncated vertex $v$ to a different truncated vertex $w$. Use the value at the cusp-triangle corner corresponding to the edge $vw$. That corner is one endpoint of the side we cross.
* In state $O$ it goes to the opposite ordinary edge. Use the mean of the two endpoint values on the side we cross.

These values agree across the face by the gluing of the surface arcs. For a step let $z$ be the absolute change between its two values. It belongs to $\{0,1/2,1\}$. A whole boundary circle has total absolute change at least $2d_p$, since its lift changes pole number by algebraic intersection with all $2k_i$ coherently oriented poles, up to sign.

Call each boundary step on a piece of **positive** area paid. The following two estimates hold separately on every piece, with sums over its boundary steps:
$$
          A\ge\frac12\sum z,\qquad
          A\ge\sum_{\rm paid}\max\{1/4,\,3z/8\}.                    \tag{3}
$$
All zero-area steps have $z=0$. The first estimate and (2) prove (1). The second will allow a charge for many steps even if the total change of pole number is zero.

## 3. Proof of the local inequalities

For $k\ge4$ use $A\ge k-2\ge k/2$. For $k=3$ with $r\ge1$, $k=2$ with $r\ge2$, or $k=1$ with $r\ge3$, we likewise have $A\ge k/2$. Since $z\le1$ this suffices. Here are all the smaller cases.

**Three boundary steps, no ordinary crossing.** The walk visits three different truncated vertices. The three connecting face arcs are bridges along the sides of the triangle of these vertices, in the sense of state $B$. Each step changes value by one if the two corresponding edges differ in color, and zero otherwise. In a cyclic list of three colors from a two-color alphabet there are at most two changes. The two sums in (3) are at most one and $2(3/8)+1/4=1$ respectively, as required.

**Two boundary steps.** With no crossing the walk goes between the two faces sharing the edge $vw$ of its two truncated vertices. Each step is $B$ to $B$ at the same cusp corner. It has $z=0$ and $A=0$.

With one crossing, let its edge be $e$. The two truncated vertices must be the two opposite vertices $v,w$ off $e$, by the face rule. At each, the step joins state $B$ at the corner for $vw$ to state $O$ on its opposite side. The change is one if that side is a pole segment, and $1/2$ if a rung. Here $A$ is exactly the exterior angle at $e$.

* If $e$ is a diagonal, both opposite sides are rungs and $A=1/2$.
* If $e$ is thin in a hinge, $vw$ has the color of $e$. Its color agrees with the wide corner at one end and disagrees at the other. The changes are $1/2,1$, and $A=3/4$.
* If $e$ is thin in a nonhinge, agreement at both ends gives changes $1/2,1/2$ and $A=1/2$. Disagreement at both gives changes $1,1$ and $A=1$.

These satisfy both estimates.

**One boundary step.** Both incident face arcs are in state $O$. Their opposite ordinary edges are distinct, so at least two crossings are needed. For exactly two, label the truncated vertex $v$, the two incident faces by their missing vertices $a,b$, and the fourth vertex by $w$. The edges crossed are $bw,aw$. By the angle sum at $w$ we have $A$ equal to the interior angle at $vw$.

A zero occurs exactly for the thin corner opposite the pole in a nonhinge. The two side values are then midpoints of rungs and agree. Otherwise $A\ge1/4$, enough for both bounds since two sides in state $O$ differ by at most $1/2$.

This exhausts the possibilities. In particular there are only two ways a boundary step can have zero cost, the bridge around one corner and the opposite-edge passage between rungs at the zero angle. The [local verifier](verify_veering_area.py) enumerates all admissible cyclic walks of lengths two through five with a starting face and direction, for all four diagonal color choices. Run it with Python 3 without dependencies. It checks 12,480 colored walks, including the short cases of the proof. The inequalities for unbounded lengths are analytic.

## 4. A simultaneous estimate with a step count

Write $P_p$ for the number of paid steps on an individual boundary circle. Summing the second inequality of (3) gives
$$
       \sum_p \max\left\{\frac{P_p}{4},\
                    \frac{P_p}{8}+\frac{d_p}{2},\
                    \frac{3d_p}{4}\right\}
                \le -2\chi(F).                                      \tag{4}
$$
Indeed a paid step contributes at least $1/4$, at least $1/8+z/4$ and at least $3z/8$ for the three possible values of $z$. Unpaid steps have zero change. Take the maximum separately for each circle. The full coefficient one on $d_p$ in (1) remains available as a separate estimate.

## 5. Varying the bounds by cusp

One can also choose numbers
$$
             0\le u_i\le 1/4,\qquad 1/4\le v_i\le1/2
$$
on each torus. In each triangular face of the triangulation, label its three vertices by their cusps, with repetitions allowed. There is a unique vertex whose two incident face edges have the same color. Write $i$ for its label, $j,l$ for the other two. Require
$$
                              u_i+v_j+v_l\le1.                      \tag{5}
$$
Then, writing $i(p)$ for the target cusp,
$$
             \sum_p\max\{u_{i(p)}P_p,\,2v_{i(p)}d_p\}\le -2\chi(F).
                                                                    \tag{6}
$$
Indeed charge every paid step on cusp $i$ the maximum of $u_i$ and $v_i z$. All the local bounds outside the three-bridge triangle still hold. A step with $z=0,1/2,1$ costs at most $1/4,1/4,1/2$ respectively. In the three-bridge triangle of Section 3 the changes are $0,1,1$ in the specified order. Each face has two thin edges of different colors and a diagonal. Hence (5) is exactly the remaining check. This proves (6).
