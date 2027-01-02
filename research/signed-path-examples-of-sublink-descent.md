# Signed path examples of sublink descent

The [height test](actual-sublinks-by-height-elimination.md) can work even when the [original open cone](return-cones-after-restoring-meridians.md) has **no** fibration vanishing on the requested meridian. We give actual marked examples with this property. They are checks in integral homology spheres, with no nonstandard-source or minimality claim.

## 1. A zero-intersection meridian

Take odd $n\ge3$ with $n\not\equiv2\bmod 3$. Use a disk with $n$ punctures in order along a diameter, and the pure braid
$$
        \beta=A B,\qquad
        A=\prod_{1\le j<n,\ j\ \mathrm{odd}}\sigma_j^2,\qquad
        B=\prod_{1\le j<n,\ j\ \mathrm{even}}\sigma_j^{-2}.
$$
Within each product the supports are pairwise disjoint. In the ordinary $S^3$ take the closed braid and its axis $y$. Time means the disk book time, using the fixed boundary. Mark the axis by its ordinary meridian, and each braid component by $\mu_j=\rho_j+\lambda_j^0$, using its meridian and zero longitude in this $S^3$.

Fill all these slopes to obtain $Q$ with its marked cores. Their exterior $X$ still fibers by the original punctured disks, and all $n+1$ meridian degrees are one. The pairwise linkings of strands are precisely $s_j=(-1)^{j-1}$ on the consecutive edges and zero elsewhere, by the disjoint full twists in each pure factor. The surgery determinant of the strands satisfies
$$
      D_0=D_1=1,\qquad D_k=D_{k-1}-D_{k-2}
$$
by tridiagonal expansion. Thus $|D_n|=1$ and $Q$ is an integral homology sphere.

The disk return is pseudo-Anosov by Penner's theorem. For a direct check of filling, draw circles of radius $3/5$ halfway between successive punctures spaced one unit apart. The two multicurves consist of alternate circles. Neighboring circles intersect twice with a punctured lens. Each internal disk minus its two lenses is an unpunctured quadrilateral, and the two end disks each have a remaining punctured bigon. The outside region contains just the outer puncture when the boundary is shrunk to a marked point. Thus the complementary regions are disks or once-punctured disks.

Reversing the order of punctures by a half turn, tapered to the identity at the boundary, conjugates $\beta$ to $B^{-1}A^{-1}=\beta^{-1}$ **relative to the outer boundary**. It interchanges the two sets of supports because $n$ is odd. Hence the fractional Dehn twist coefficient at the boundary is zero. Indeed the boundary rotation is invariant by this conjugacy and negated by inversion. In slope terms the time-reversing conjugacy preserves the oriented rim and negates time on the boundary torus. It exchanges the stable and unstable prong directions, which are parallel. Their common slope has nonzero time component, so it is the pure time slope. The marking at $y$ is exactly this slope. In particular $d_y=0$, and no class in the original open cone can vanish on $\mu_y$.

## 2. Restore the axis first

Restore just $\mu_y$. The resulting exterior $M$ is the actual exterior of the remaining cores in $Q$. It is also the ordinary exterior of the closed braid in $S^3$ with the marked slopes remembered. The nonzero linking graph is connected, so no sphere in that exterior separates two nonempty sets of components. Thus $M$ is irreducible, verifying the separate hypothesis needed when deleting a short label.

Use disk meridians $x_1,\ldots,x_n$ for the strands. The presentation after restoring the axis is
$$
                  \langle x_1,\ldots,x_n\mid
                      [x_j,x_{j+1}]=1,\ 1\le j<n\rangle.               \tag{1}
$$
Indeed the closed braid relations equate the identity and $A_* B_*$ on the disk free group. Since $B_*$ is invertible, these are the same relations as equating $A_*$ and $B_*^{-1}$. Both act on each selected pair by conjugation by its product, in the convention $\sigma_j:(x_j,x_{j+1})\mapsto(x_jx_{j+1}x_j^{-1},x_j)$. The equation at $x_1$ therefore forces the first commutator. Once it holds the corresponding pair twist acts trivially on both its letters in the quotient. The equation at $x_2$ forces the next commutator, and so on. Conversely all equations follow from the displayed commutators.

Take the character with values $(1,\ldots,1,-1)$ on these generators. On a commutator row the width is two, and the two top occurrences are one of each label. Begin at $x_1$ and mark successively along the path. The rank bound is
$$
                               1+2(n-1)-n=n-1.
$$
This gives a connected pure planar page on $n$ tori. On the **actual meridians** the values are $2$ at the first, $3$ at the penultimate and $-2$ at the last, and one on the intervening labels. These follow by adding the signed linking row to the corresponding character value. Thus all retained degrees are nonzero. The decrease from $n+1$ to $n$ was achieved after imposing the original axis meridian, although no such direction was available in the old open cone.

## 3. What happens for other trees

More generally take a tree with one generator at each vertex and a commutator relation on each edge. Use a nonzero integral character with primitive signed coefficients $a_j$. When both adjacent values are nonzero the row has one top occurrence of each label. When one value is zero there is one top occurrence of that zero label and two of the nonzero label. When both vanish there is no move. The order succeeds precisely when all internal vertices have nonzero value. Indeed the nonzero vertices must be connected and dominate the zero vertices, which on a tree with at least three vertices is equivalent to this assertion. Conversely work outwards from a nonzero internal vertex. The bottom order works too.

Each relation has width $|a_i|+|a_j|$. By the two-sided calculation in [the finite strip note](finite-strips-for-the-fiber-rank.md), the full cyclic-cover first homology dimension is
$$
                         1+\sum_j(\deg(j)-1)|a_j|.
$$
In a verified irreducible integral homology sphere link exterior with this presentation and one torus per vertex, the page is pure planar precisely when all internal weights have absolute value one, among the successful characters. The leaf values need not be units.

## 4. Reproduction

Run [check_filled_section.py](check_filled_section.py) with Python 3.10 or later. The first relation below denotes $x_1x_2x_1^{-1}x_2^{-1}$. The input degrees are on **presentation generators**, which need not be actual meridians. The output primitive vector divides out any common divisor.

~~~sh
python3 research/check_filled_section.py <<'INPUT'
{"tori":3,"degrees":[1,1,-1],
 "relations":[[1,2,-1,-2],[2,3,-2,-3]]}
INPUT
~~~

This is the first path example, with rank two. Keep the same group and add a generator with a single relation conjugate to that generator. The output now gives upper bound five, single-strip rank five and actual rank two.

~~~sh
python3 research/check_filled_section.py <<'INPUT'
{"tori":3,"degrees":[1,1,-1,0],
 "relations":[[1,2,-1,-2],[2,3,-2,-3],[1,1,1,4,-1,-1,-1]]}
INPUT
~~~

A larger rank and a list with no successful elimination are different outcomes. The following two characters on (1) illustrate this.

~~~sh
python3 research/check_filled_section.py <<'INPUT'
{"tori":3,"degrees":[1,2,-1],
 "relations":[[1,2,-1,-2],[2,3,-2,-3]]}
INPUT
python3 research/check_filled_section.py <<'INPUT'
{"tori":3,"degrees":[1,0,-1],
 "relations":[[1,2,-1,-2],[2,3,-2,-3]]}
INPUT
python3 research/check_filled_section.py --test
~~~

The built-in tests use 1,232 nonzero character inputs on paths and stars of three to five vertices, including both signs, zero letters and nonprimitive vectors. Of these, 834 admit elimination and have their ranks checked against the tree formula. There are also 18 examples with extra presentations of the same group and tests of the linear shift calculation and invalid inputs.

For an optional search over **all** signed degrees use the z3-solver Python package (tested with 4.15.8.0) and give the generator count. This searches for the tight width bound in the given rows. It need not return the same character on different runs. The reported tight order is checked by integer arithmetic, then a greedy order and the cyclic rank are computed independently.

~~~sh
python3 research/check_filled_section.py --find <<'INPUT'
{"tori":3,"generators":3,
 "relations":[[1,2,-1,-2],[2,3,-2,-3]]}
INPUT
~~~

None of these inputs proves the geometric markings. The group presentation and the surgery identification in §§1–2 are separate parts of the example.
