# Every actual portable two-core mixed diagonal confines all possible fibre directions to a shrinking antidiagonal cone

**R581 — portable genuine directional confinement.** Supply any actual normalized simple irregular threefold presentation of an oriented integral homology sphere \(Q\), with its genuine oriented disk-bounding ramification \(B\), actual pseudobranch \(J_0\), and coherent orientations induced by the genuine downstairs knot. Use the actual portable fixed-bridge construction of [the two-core mixed-diagonal theorem](poincare-r03-every-actual-normalized-threefold-homology-sphere-source-has-a-fixed-bridge-family-preserving-all-fixed-two-core-finite-cover-and-mixed-alexander-modules.md) to obtain the genuine two-core exteriors \(X_i\) with actual \(H^1(X_i;\mathbb Z)=\mathbb Z^2\) marked by the old oriented meridians, actual hyperbolic interiors at late stages, and actual base genera \(g_i\to\infty\). There is a constant \(C\ge0\) determined solely by the actual old two-variable Alexander polynomial, for which every primitive fibred character \(\chi=(a,b)\) at every sufficiently late stage satisfies
\[
\frac{|a+b|}{|a|+|b|}\le \frac{C}{2g_i-1}.
\]
In particular any fixed primitive character off the antidiagonal \(a+b=0\) eventually cannot fibre, simultaneously for every given finite list of such characters. If the actual old Alexander polynomial vanishes, has only one monomial, or has support in an affine line parallel to \((1,1)\), then sufficiently late \(X_i\) have **no** primitive fibred direction at all. Without that support restriction the theorem is confinement, not general nonfibering; it does not exclude potential fibre directions approaching the antidiagonal.

## 1. The actual fixed multivariable Alexander norm

Let \(\widetilde X_i\) denote the true connected ordinary maximal free abelian cover with deck group \(\mathbb Z^2\), via the genuine meridional character. For the trivial finite target, the global mixed theorem gives integral deck-module isomorphisms of \(H_1(\widetilde X_i,P_i;\mathbb Z)\) with its true seed module, where \(P_i\) is the full lifted discrete marked rim object set; these respect their boundary maps to the actual \(H_0(P_i;\mathbb Z)\) with all deck labels.

For the Alexander polynomial in the convention of McMullen, choose a single actual marked rim object downstairs and denote its full deck fibre by \(P_i^0\subset P_i\). It is transported by the same marking. The exact triple sequence of the genuine \((\widetilde X_i,P_i,P_i^0)\) gives
\[
H_1(\widetilde X_i,P_i^0;\mathbb Z)
=\ker\big[H_1(\widetilde X_i,P_i;\mathbb Z)
   \longrightarrow H_0(P_i;\mathbb Z)/H_0(P_i^0;\mathbb Z)\big],
\]
as an identification of modules via inclusion. Indeed the intermediate discrete relative pair \((P_i,P_i^0)\) has zero first homology, and its zeroth relative group is precisely the displayed quotient; the map is the actual boundary map followed by quotient. The isomorphisms of the full relative modules and their boundary maps therefore identify the relative single-basepoint-fibre modules integrally over \(\mathbb Z[\mathbb Z^2]\). By McMullen, [*The Alexander polynomial of a 3-manifold and the Thurston norm on cohomology*](https://people.math.harvard.edu/~ctm/papers/home/text/papers/alex/alex.pdf#page=5), §2, physical p.5, Eq. (2.1), this is the Alexander module in his definition. Its first elementary ideal and the greatest common divisor of that ideal give the actual \(\Delta_{X_i}\), so the latter equals the old \(\Delta_{X_0}\) up to Laurent units. This uses the genuine relative module and does not identify a different absolute order by assumption.

Let \(D\subset\mathbb Z^2\) be the finite monomial support of that fixed polynomial. Define
\[
C=\max_{d,d'\in D}\ \max(|d_1-d'_1|,\ |d_2-d'_2|)
\]
when \(D\ne\varnothing\), and \(C=0\) for the zero polynomial. Translation of \(D\) by a Laurent unit does not change \(C\). The Alexander norm in the source, physical p.2, is the width of the support in a character direction, with the convention of zero for the zero polynomial; hence
\[
\|\chi\|_A\le C(|a|+|b|).
\]
For an actual fibred primitive class on a late \(X_i\), the fibre is connected with boundary because the actual manifold is a surface bundle with nonempty boundary and primitive character. It has negative Euler characteristic: disk and annulus bundle cases have elementary fundamental groups (respectively cyclic or virtually \(\mathbb Z^2\)), contrary to the genuine complete finite-volume hyperbolic interior. Since the actual \(b_1(X_i)=2\), McMullen's Theorem 1.1, physical p.3, applies exactly with equality for such a fibre, and gives \(x_{X_i}(\chi)=\|\chi\|_A>0\). Here the norm is genuine Thurston norm and the positive value is the negative Euler characteristic of the true fibre.

## 2. Genuine transfer and consequences

The transfer calculation in §2 of [the all-direction nonfibering theorem](poincare-r03-the-actual-trefoil-based-two-core-diagonal-is-nonfibred-in-every-direction-while-preserving-all-fixed-finite-twisted-alexander-tests.md) uses only the actual threefold covering geometry and is independent of its special seed computation. Recall it for the current arbitrary supplied seed. The true regular sixfold *ordinary exterior* cover has three actual degree-two projections onto copies of the irregular \(X_i\), indexed by the three choices of the transposition stabilizer. Summing the three true pulled-back meridional characters on the regular exterior gives the actual sixfold pullback of \((a+b)\alpha\), where \(\alpha\) is the primitive meridian character of the genuine base knot exterior. The sum is invariant under the deck permutations; by rational transfer it descends to a rational character downstairs, necessarily a multiple of \(\alpha\). Evaluating on the genuine lift of a square of a base meridian gives \(2a+2b\) (the two ramified degree-two cycles and the unramified cycle counted twice), while the pulled-back \(\alpha\) is two there. This fixes the multiple exactly. The equality thus holds integrally. Gabai's actual finite-cover norm multiplication theorem, Cor. 6.13 of *Foliations and the topology of 3-manifolds*, and triangle inequality give
\[
6|a+b|\,x_{E(K_i)}(\alpha)\le
     2x_{X_i}(\chi)+2x_{X_i}(\chi)+2x_{X_i}(\chi).
\]
The base is a real knot in the known sphere, of actual genus \(g_i\ge1\), so \(x_{E(K_i)}(\alpha)=2g_i-1\) for the actual late hyperbolic exteriors. Consequently \(x_{X_i}(\chi)\ge |a+b|(2g_i-1)\), uniformly over characters.

Combining this lower bound with the fixed Alexander-width upper bound for a genuine fibre proves the claimed confinement. A fixed off-antidiagonal character has positive \(|a+b|/(|a|+|b|)\), so once \(g_i\) exceeds its explicit threshold it is excluded; the largest threshold handles any given finite list. This is not a uniform exclusion of all off-antidiagonal integer pairs without the support hypothesis, since their ratios can tend to zero.

If the old polynomial is zero or has singleton support, the Alexander norm is identically zero, impossible for a late genuine hyperbolic bundle fibre. If its support instead lies in an affine line parallel to \((1,1)\), its width is \(c|a+b|\) for the fixed nonnegative integral span \(c\) of its first coordinates. For \(a+b=0\) this is zero, excluding such a fibre. For \(a+b\ne0\), whenever \(2g_i-1>c\) the genuine transfer lower bound strictly exceeds that width, excluding the remaining fibres simultaneously. These conclusions use the fixed actual marked polynomial and actual family only. In particular no classification of arbitrary homology sphere link exteriors or assertion about all virtual fibre directions is implied. \(\square\)