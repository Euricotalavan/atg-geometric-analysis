# Congruent classes have connected minimizers on a pure planar bundle

Let $X$ be a compact oriented bundle over a circle with connected planar page $P$, primitive time $\phi$, and one page rim $\rho_j$ on each of $b\ge3$ boundary tori $T_j$. Orient the rims by the page. Write $x$ for the Thurston norm. Take a primitive integral class $u$ such that
$$
            u\equiv k\phi\pmod D,\qquad D>1,\qquad (k,D)=1.      \tag{1}
$$
No fibering assumption on $u$ is made. Write $g_j$ for the positive divisibility of $u|_{T_j}$, $B=\sum g_j$, and $W$ for the closed filling on all the primitive kernel slopes of these restrictions.

**Theorem.** All these restrictions are nonzero, with $(g_j,D)=1$. A coherent minimizing surface for $u$ after deleting null components is connected. It has $B$ boundary curves and genus $g$ with
$$
       x(u)=B-2+2g,\qquad H_1(W;\mathbb Z)=\mathbb Z\oplus T,
       \qquad (|T|,D)=1 .                                       \tag{2}
$$
The finite group $T$ takes at most $2g$ generators. In fact cutting $W$ on the surface obtained by capping the $B$ boundaries gives a connected manifold whose first integral homology is free of rank $2g$, generated from its two boundary surfaces.

If $g=0$, then $W=Y\#(S^2\times S^1)$ for an integral homology sphere $Y$, and
$$
                               D\,g_H(Y)\le b-2,                  \tag{3}
$$
where $g_H$ denotes Heegaard genus. In particular $D>(b-2)/2$ forces $Y$ to be the ordinary sphere.

A further [Alexander congruence](normalized-alexander-congruence-after-capping.md) bounds $g$ from the residues and $|T|$. In particular, when all $g_j=1$, a planar minimizer needs $k=\pm1\bmod D$.

## 1. Finding the modulus

The rim classes generate $\ker(\phi:H_1(X;\mathbb Z)\to\mathbb Z)$ with just their sum relation. In fact the pure return acts trivially on the integral homology of the page and the bundle sequence identifies that homology with the kernel. Thus $H_1(X;\mathbb Z)=\mathbb Z^b$. On every torus the time is primitive.

When $u\ne\pm\phi$, the allowed moduli are precisely the divisors greater than one of
$$
                          \gcd_j|u(\rho_j)|.
$$
Indeed use a time-one element to determine $k$ and use primitivity of $u$ to see that its residue is a unit. For $u=\pm\phi$ any $D>1$ works. The restriction of $u$ to every torus takes a unit value modulo $D$, proving the first assertion.

In particular, for any saturated rank-two lattice spanned by $\phi,\eta$, every primitive direction $p\phi+q\eta$ with $|q|>1$ satisfies (1) with $D=|q|$. Here saturation means that these two generators are a basis of the intersection of their real plane with the integral lattice.

## 2. A rank calculation on the actual tori

Consider the integral linear map
$$
 v\longmapsto \left(\det(u|_{T_j},v|_{T_j})\right)_j
$$
on $H^1(X;\mathbb Z)$ in oriented torus coordinates. Modulo any prime dividing $D$ this is, up to signs and multiplication by the unit $k$, the evaluation on the page rims. Its rank is $b-1$. It kills $u$ integrally, so its rational kernel is exactly $\mathbb Q u$.

A norm minimizer may be taken with only coherently oriented essential parallel boundary curves on each torus. The bundle is irreducible with incompressible boundary, as also seen in its page product cover. Eliminate inessential boundary circles by capping on collars and pair adjacent opposite orientations by annuli there. These moves preserve the class and do not raise the norm. Discard components of zero class. Every remaining component has restriction parallel to $u$ on every torus, so has dual class in $\mathbb Q u$. Primitivity makes its multiplier integral. A nonzero multiplier has to be positive by boundary coherence at a torus it meets. A component missing every torus would have zero multiplier. The sum of the multipliers is one. This proves connectedness and the norm assertion since $B\ge3$.

The same rank computation after dividing row $j$ by $g_j$ gives evaluation on the primitive filling slopes up to signs. Filling kills exactly those rows in homology. They have rank $b-1$ rationally and at every prime dividing $D$. Thus $W$ has the homology in (2). The class $u$ extends to the primitive character on $W$, dual to the connected capped surface $F$ of genus $g$.

## 3. Cut the filled manifold

For any collection of fillings at slopes killed modulo $D$ by $\phi$, the time cover $X_D$ extends unbranched over the fillings. The induced map on first integral homology of the filled cover is injective and its image is the kernel of the residue on the filled base. To see this first use the unfilled bundle with return $f^D$. Its page homology again injects with image the kernel of primitive time there and maps isomorphically to the base page homology. An upstairs time-one element has downstairs time $D$. This gives the assertion before filling. Each filling meridian lifts once because it has zero residue. Its torus lifts to just one torus by primitivity of the original time there. Quotient both groups by the corresponding slope classes to obtain the filled assertion. In particular deck transformations act trivially on first integral homology.

Apply this to $W_D\to W$, equivalently the cyclic cover defined by $u\bmod D$. Let $V$ be $W$ cut along $F$. It is connected since $F$ has nonzero dual. The cover is obtained by joining $D$ copies of $V$ cyclically. By Mayer–Vietoris the direct sum of the piece homologies modulo the gluing relations is an invariant subgroup of $H_1(W_D;\mathbb Z)$. It surjects equivariantly onto
$$
 \bigoplus_{a\in\mathbb Z/D}
      H_1(V;\mathbb Z)/\operatorname{im} H_1(\partial V;\mathbb Z),
$$
since all gluing relations vanish in that quotient. We need no equivariant splitting of the remaining graph cycle.

The deck action on the subgroup is trivial, while it cyclically permutes the $D>1$ factors. Hence each factor is zero. Over any field the image from the boundary has dimension $2g$ by the half-lives half-dies lemma, or by the exact sequence of the pair and duality. Integral surjectivity gives this dimension for $H_1(V)$ over every field. The integral group is thus free of rank $2g$.

Mayer–Vietoris for gluing just one copy of $V$ identifies $T$ with the cokernel of the difference of the two maps from $H_1(F)$ to $H_1(V)$. This proves the generator bound. In genus zero, cap both sphere boundaries of $V$ by balls to get the integral homology sphere $Y$. Rejoining gives $W$ as asserted. The $D$-sheeted cover then has $D$ copies of $Y$ and one sphere product. Its Heegaard genus is at most $b-1$ by the [two-product construction, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/95d268921a10915ad19669ba11f052e9bee534c4/research/finite-affine-genus-and-local-unlinks.md) on the same planar page of $X_D$. Additivity gives (3). Genus at most one for an integral homology sphere suffices for the last conclusion by the elementary classification of genus-one splittings.

## 4. The directions left out in any two-dimensional plane

Fix an integral plane as in §1 and use one of its integral bases. The primitive directions where the rational kernel in §2 has dimension greater than one have determinant one in absolute value with $\phi$. Moreover the sum of the excess dimensions over all such directions, up to sign, is at most $b-2$.

Indeed in coordinates $u=p\phi+q\eta$, the matrix in §2 has entries linear in $p,q$. On the plane, as columns of its domain, the combination $p$ times the first column plus $q$ times the second is zero. Thus the first column is $q$ times a constant vector and the second is $-p$ times that vector. Use this constant vector once together with the remaining $b-2$ columns in an integral basis extending $\phi,\eta$. The new matrix has the same rank for $(p,q)\ne(0,0)$. Some maximal minor is a homogeneous polynomial of degree $b-2$ nonzero at $(1,0)$. A rank drop by $r$ forces at least order $r$ of vanishing at the indicated direction, by multilinearity after constant row and column operations. Summing over the projective line proves the bound. The determinant-one assertion follows from §§1–2.

Consequently at most $b-2$ primitive rays up to sign in the plane can admit a disconnected coherent minimizer with all null components removed. Even at a ray of rank drop this calculation alone does not assert disconnectedness.
