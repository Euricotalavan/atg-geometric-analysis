# Free directions after partial page caps

Use the [local setup](extensions-of-local-sets-at-full-nullity.md). Suppose capping $T$ with $|T|=s-r$, $r\ge1$, gives
$$
      Y=Q\#(\#^r(S^2\times S^1)),\qquad
      h=g(Y)=G+r,\qquad |B|=h+1.
$$
Write $X$ for the retained link exterior, $\phi$ for its planar fibration, and $q:\pi_1(Y)\to F_r$ for projection away from $Q$. It induces an integral homology isomorphism. The old $Q$ need not be simply connected. We fix the actual meridians and the closed filling throughout.

For **every** primitive fibration $\psi$ of $X$ let
$$
                   d=\gcd_{i\in B}|\psi(\mu_i)|.
$$
With $x$ denoting the Thurston norm,
$$
                            d\ge1,\qquad x(\psi)\ge d(h-1).              \tag{1}
$$
At equality $\psi(\mu_i)\ne0$ for all $i$, and
$$
              q(K'_i)\ne 1\quad\Longrightarrow\quad
                            |\psi(\mu_i)|=d .                           \tag{2}
$$
Here and below a based word need only be specified up to conjugacy for a test against the identity.

In particular $d=1$ for the given planar page. This detects heavy cores **before** reaching $|T|=s$. If $m_i>1$, the projected word of $K'_i$ vanishes. Thus its full linking vector $Z[i,T]$ belongs to the integral row lattice of $A[T,T]$. Moreover at least $r+1$ retained labels have weight one, by the deletion test of [§2 of the local note](extensions-of-local-sets-at-full-nullity.md). In the special case of a split unlink of $r$ zero page coefficients and no other components in $T$, the projection is the full free projection on the unlink meridians.

## 1. Two products with permuted page rims

Let a connected orientable page $P$ have at least two **boundary tori** in the corresponding mapping torus. Its return map may permute the boundary circles. With arbitrary primitive solid torus fillings the closed genus is at most $1-\chi(P)$.

Partition the boundary tori into two nonempty groups. Take the two complementary page products in time. Each receives all the solid tori of its group. On a given product there are $u$ assigned solid tori but possibly $l>u$ assigned vertical annuli. There is a free rim, since we assigned whole torus orbits and the other group is nonempty. Join the $l$ assigned page circles to the free rim by disjoint strips. These can be taken successively, each strip cutting between distinct boundary components of the remaining connected page. Use distinct attachment intervals on the original free rim.

Cut off each annular collar together with its strip as in the [two-product construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/23eba275b04e20e407309f6d262ff2936582c02f/research/ball-pieces-of-a-heegaard-surface-and-integral-disk-rows.md). The product of each cut-off piece meets the remaining product along one disk, and is a collar on the assigned annulus. For one solid torus the several such collars are on **disjoint** annuli of its boundary, and can all be absorbed. This leaves a handlebody of genus $1-\chi(P)-l$ joined to $u$ solid tori by $l$ disjoint disks. The first joining disk for each solid torus gives a boundary connected sum. The remaining $l-u$ identifications add one handle each. The resulting genus is $1-\chi(P)$ on either side. The common boundary consists of the two page faces and the remaining annuli between them. Permutations in matching these faces do not change the two handlebody calculations.

We also use the [short rectangle estimate](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md) with at least three boundary tori and the same possible permutations. Here are the details of the extension. Choose $i,j$ on the long side and a third boundary torus $a$ free on that side. Start the rectangle with an arc joining one rim over $i$ to one over $j$. In the infinite cover used there, suppose the $i$ core has infinite order in the deck group. If there are $p$ page rims on that torus and the meridian has absolute time degree $m>1$, each rim has longitudinal degree $m/p$ in absolute value. Above the torus the total number of lines at a fixed level in one infinite cylinder is $p(m/p)=m$. Each meets a chosen lifted meridian once. One can use coordinates in which the circle fibration on the torus is linear, by trivializing the circle fibers around their return and distributing the $p$ levels evenly. Take the meridian straight.

The two ends in the long page product are on different lines, since otherwise the chosen meridian would return in one time turn. Lift a transverse access arc from the first end rim to a rim over $a$. The nonzero longitudinal degree supplies infinitely many starts in both directions along the first line. Only finitely many meet the two projected rectangle sides. Two clear lifts joined along a short parallel of the intervening finite segment therefore give the same proper disk meeting the local circle once. The product disk has its vertical ends on free annuli. This is all that is required for the [compact packing and free projection proof, §§2–3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md). In particular in a sharp splitting of $M\#(\#^l(S^2\times S^1))$ of genus $1-\chi(P)=g(M)+l$, a core projecting nontrivially to the free factor has absolute meridian degree at most one.

## 2. The time cover at the meridian divisor

If $d=0$, all the meridians have time zero. Each is then the primitive page rim slope on its torus. Cap all the page circles on any one torus, then on as many further tori as desired while leaving at least two. This operation does not change $Y$. In fact if all meridians have time zero, capping them all displays $Y$ as a closed surface bundle. Such a bundle is irreducible for positive genus of the closed page, by its universal cover $\mathbb R^3$ and the sphere theorem or the usual ball argument there. For page a sphere it is $S^2\times S^1$. Both contradict the given connected sum with $G\ge2$ and $r>0$. Thus $d\ge1$.

Reduce $\psi$ modulo $d$. This is onto $\mathbb Z/d$ by primitivity, extends across the solid tori and kills the $Q$ group since $H_1(Q)=0$. Hence it factors through $q$. Write $D=S^2\times S^1$. The actual connected cover of $Y$ is
$$
                Y_d=(\#^d Q)\#(\#^{1+d(r-1)}D),\qquad
                g(Y_d)=1+d(h-1).                                      \tag{3}
$$
This follows by lifting the punctured $Q$ and the graph of sphere products, as in the [free projection proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md). On $X$ this is exactly the time-$d$ cover of the fibration. It has the same connected page $P$ and $d$-fold return. Since the page meets at least three different boundary tori, $x(\psi)=-\chi(P)$. Section 1 gives (1).

At equality, vanishing of even one meridian degree would allow capping all page rims of one torus in this cover. There would still be at least two other boundary tori and the genus upper bound would strictly decrease. Now suppose $q(K'_i)$ is nontrivial. The image of each core lift under the free projection in (3) is nontrivial. It represents up to conjugacy a positive power of the original word in the index-$d$ subgroup, since the subgroup is precisely the one giving the sphere-product cover. Its meridian is the old meridian lifted once, and has absolute degree $|\psi(\mu_i)|/d$ in the time cover. Apply §1 to get (2). For $\phi$ we have $x(\phi)=h-1>0$, forcing $d=1$ and equality.

## 3. Norm and number of page rims in the free directions

Let $\xi$ come from an integral character of $Y$, also written for its restriction to $X$. For $N$ sufficiently large the classes $N\phi\pm\xi$ are fibered, allowing multiples of primitive classes. Both have meridian divisor $N$. Inequality (1) is homogeneous. On the fibered cone of $\phi$ the norm is linear. Hence its linear functional vanishes on **every** such $\xi$, and
$$
                         x(N\phi\pm\xi)=N(h-1).                        \tag{4}
$$
Indeed the two lower bounds from (1) add to the sum of the two norms. This uses the same openness and norm linearity as the [relative Euler argument](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md), now after the actual partial capping.

For $\xi$ primitive in $H^1(Y)$ these nearby classes are primitive. Any common divisor must divide $N$ by their meridian values and must then divide $\xi$ on $X$. The surjection $H_1(X)\to H_1(Y)$ rules this out. Write $a_i=\xi(K'_i)$. The number of rims on the $i$ torus for either class is exactly
$$
                              \gcd(N,a_i).                              \tag{5}
$$
Indeed for $a_i=0$ the restriction is $N$ times the old primitive torus character. Otherwise $m_i=1$ by (2), and the values on a meridian and a longitudinal direction are $N$ and $Nc\pm a_i$ for some integer $c$. The index of the time image on that torus is its number of fiber circles.

Combining (4) and (5) determines the actual page genus $g_N$ by
$$
                  2g_N=\sum_{a_i\ne0}(N-\gcd(N,a_i))-2(N-1).
$$
In particular when there are exactly two nonzero values they must both have absolute value one. This follows also from deleting one outside label at a time and applying the primitive character. Then both nearby families have planar pages, though their rim orbits on the other tori have length $N$. If three or more values are nonzero the genera tend to infinity.

## 4. Before capping

For an integral vector $\eta$ in the right kernel of $A[T,T]$, extend by zero on $B$ in the old meridian coordinates. It kills the page slopes on $T$ and the old meridians on $B$, so it defines a character of $Y$. On each $i\in T$ it is $(\eta_i/m_i)$ times the original primitive torus character. The ratio is an integer. Write $\mathcal L$ for the old fibered norm functional before capping. Then
$$
                           \mathcal L(\eta)=\sum_{i\in T}\eta_i/m_i .    \tag{6}
$$
For the proof, perturb the original time by taking $N$ times the original class plus $\eta$. Its slopes on $T$ are unchanged, and it has $N+\eta_i/m_i$ rims on each of those tori. Capping them gives the class $N\phi+\xi$ on $X$ for the induced $\xi$. The norm drops by exactly the number of disks, by the fiber Euler characteristics. This remains true for nonprimitive classes by division and homogeneity. Substitution of (4) proves (6). Here the connected partial cover has all the sphere products in (3), which allows (6) for any $r$ in this setting even with a single original supporting ball.
