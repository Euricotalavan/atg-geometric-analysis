# Isolation of a saturated local set with unit complement

Let $Q$ be a closed oriented irreducible simply connected $3$-manifold of Heegaard genus $G\ge3$. Suppose a link with $b$ labels in $Q$ has a bundle exterior with connected planar page and one rim per boundary torus. Orient the cores so their meridians $\mu_j$ have positive time degrees $m_j$. Write $\rho_j$ for the page slopes. Put $d=G+1$ and $s=b-d>0$. A set of labels is **local** if the corresponding sublink lies in a ball.

**Theorem.** Let $S$ be a local set of size $s$ and $B$ its complement. If $m_j=1$ for all $j\in B$, then
$$
                   (S-\{i\})\cup\{r\}\text{ is nonlocal}
                              \qquad(i\in S,\ r\in B).
$$
There is no restriction on the original weights within $S$, and the original cores need not individually bound disks.

The first step uses the solid torus left at an original port. The main obstruction comes from a *third* inverse core. Its positions after two different choices of page caps would force a simply connected unit surgery or a nonzero spherical class in a zero surgery.

## 1. Two choices differing by one cap

Suppose $S=Ti$ and $S'=Tr$ are both local, writing $Ti=T\cup\{i\}$. Cap the page rims in $S$, keeping the old meridian fillings on $B$. Call the result $Y$, with retained cores $K'_j$ and inverse cores $J_a$ for $a\in S$. Write $E$ for the exterior of the retained link in $Y$. Use $Y',E'$ for the analogous objects for $S'$.

We record the inputs and their scope.

* By [the one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md) and [the genus bound for the two products](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md), both closed manifolds are homeomorphic to $Q$. Each individual inverse section has exterior $Q\#(S^1\times D^2)$ in its corresponding manifold.
* Each retained knot is nonlocal and has irreducible boundary-incompressible exterior. Indeed it is a spine circle with a dual disk in a minimal genus splitting, as in [the nonlocality argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md). Nonlocality in an irreducible manifold gives irreducibility of its exterior.
* In $E$, every $J_a$ is individually isotopic to a meridian of a retained core, by [the unit-contact lemma, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md). The lemma uses the minimizing sphere in the inverse section exterior and strong irreducibility of the minimal splitting in $Y$. It needs no disk for an original knot. All other sections are forgotten for this isotopy. Orient inverse cores by time, so the target meridian has positive sign.

Let $K=K'_r$ and form
$$
          N=Y-\operatorname{int}\nu(K\cup J_i),\qquad
          P=\pi_1(Y-\operatorname{int}\nu K).
$$
In particular $P$ contains $\mathbb Z^2$. Use a slope in parentheses to fill the corresponding torus. We have
$$
             \pi_1 N(\rho_i)=P,\qquad
             \pi_1 N(\mu_i)=\mathbb Z.                                  \tag{1}
$$
Indeed $\rho_i$ is the meridian of $J_i$. Filling at $\mu_i$ instead leaves precisely the exterior at $r$ after capping $T$ and restoring all other old meridians. In a ball for $Tr$ the one-port theorem leaves a solid torus at $r$ in the classical comparison. Thus $N(\mu_i)$ is $Q\#(S^1\times D^2)$. This argument does not require a common ball for $Ti$ and $Tr$.

If the target of $J_i$ were different from $r$, then $J_i$ would be trivial in $P$. Hence $\mu_i$ would die in $P$, being a power of $J_i$ there. The second group in (1) would map onto the first. This is impossible, so $J_i$ is a meridian of $K$.

## 2. The old slope at the exchanged section

Use the positive meridian $u=\mu_r$ of $K$ and the meridian $v$ of $J_i$ with linking number one. Use the preferred longitude $\lambda$ of $J_i$ in $Y$, oriented by time on the core. On this torus write
$$
                             \mu_i=a v+m_i\lambda .
$$
In fact
$$
                             a=0,\qquad m_i=1.                          \tag{2}
$$

To verify this, move $J_i$ to a meridian in the interior of a collar of the exterior torus of $K$. The part of the collar drilled at this circle is a product of the meridian circle with a pair of pants. Its product parallel on the drilled circle has linking zero with that circle, since a parallel meridian bounds a disjoint meridian disk in $Y$. Thus its fiber represents $\lambda$. Van Kampen gives
$$
             \pi_1 N=P*_{\langle u\rangle}
                         \langle u,v\mid [u,v]=1\rangle ,
$$
since the third generator of the product group, the other boundary direction on the gluing torus, already belongs to $P$. Here $\lambda$ is $u$ up to base path. The slope filling at $\mu_i$ replaces the last abelian group by the cyclic quotient by $(m_i,a)$. If $a\ne0$, the image of $u$ there has infinite order. Amalgam normal form would then inject $P$ in $\pi_1 N(\mu_i)$, contradicting (1). This proves (2) by primitivity.

Consequently the complement of $S'$ consists entirely of units too. Its individual inverse sections also have meridian assignments. Moreover the old meridian at $i$ is a preferred longitude of $J_i$ in $Y$. At least one $a_0\in T$ must satisfy
$$
                         n=\operatorname{lk}_Y(J_{a_0},J_i)\ne0.        \tag{3}
$$
Otherwise that longitude would vanish in the first homology of the exterior of the entire inverse link, since its self coefficient is zero. But this exterior is exactly the original exterior of the sublink $S$ in $Q$, and $\mu_i$ belongs to its meridian basis. In particular an empty $T$ is already impossible. We now use $J=J_{a_0}$, an actual curve common to both choices of fillings.

## 3. The two meridian assignments of $J$

Keep **all** retained tori open for this calculation. In
$$
                            W=E-\operatorname{int}\nu J_i
$$
the integral meridian basis consists of the $u_j=\mu_j$ for $j\in B$ and $v$. Filling $i$ at $\rho_i$ kills $v$ and gives $E$. Filling $r$ at $\rho_r$ gives $E'$. In this common homology $[\mu_i]=u_r$ by (2) and the meridian isotopy in $E$. Thus we can name the retained basis of $E'$ by the same indices $B$, using $r$ for the new label $i$.

Let $z'_{rj}$ be the linking numbers of $K$ with the other retained cores in $Y$. Choose the sign of the rim at $r$ for longitudinal coefficient $-1$ on $K$. In $W$ this gives
$$
      [\rho_r]=w-v,\qquad
      w=c u_r-\sum_{j\in B-\{r\}}z'_{rj}u_j,\qquad
      c=\sum_{j\in B-\{r\}}z'_{rj}.                                    \tag{4}
$$
Indeed $m_r=1$, the preferred longitude of $K$ gains coefficient one on $v$ from $J_i$, and all retained weights are one. The vector $w$ is nonzero. It is the class of a rim of the page with $d$ boundary circles. Page homology injects in that of $E$ by the bundle sequence, since the return map fixes the rim classes and they generate page homology.

If $J$ is assigned to $\alpha$ in $E$, then $[J]=u_\alpha+n v$ in $W$. On passing to $E'$ this gives
$$
                            u_\beta-u_\alpha=n w                        \tag{5}
$$
for its new assignment $\beta$, using the same indexing as above. Both meridian signs are positive because the sections and the meridians have time degree one. By (3) and (4) the two targets are different.

## 4. The last filling

Consider the common closed manifold
$$
                    Z=N(\rho_i,\rho_r)=Y_{\rho_r}(K).
$$
In the first description fill the two tori in either order. The two one-torus exteriors are $N(\rho_i)$, the exterior of $K$ in $Y$, and $N(\rho_r)$, the exterior of the retained knot at $i$ in $Y'$. In each, $J$ dies on fundamental groups if assigned to a different retained knot, and is conjugate to the actual meridian if assigned to that knot. This follows simply by restoring all the other retained meridians. The knot meridian normally generates the group on each side, since its manifold is simply connected.

If one target in (5) is $r$, the other is different, and $|c|=1$ by the $u_r$ coefficient. The loop $J$ would normally generate $\pi_1 Z$ from one side and die from the other. This is impossible. The filling on $K$ is a $+1$ or $-1$ surgery by (4), and [the reciprocal surgery theorem](poincare-r03-every-nonzero-reciprocal-surgery-on-a-non-disk-knot-in-an-su2-cyclic-integral-homology-sphere-has-an-irreducible-su2-representation.md) gives a nontrivial representation since $K$ is nonlocal and $Y$ is simply connected.

Otherwise $c=0$ by (5), and $J$ is nullhomotopic in both one-torus exteriors. Take a map of a disk bounding $J$ in each and join them along the common curve in $N$. This gives a map of a sphere into $Z$. Its algebraic intersection with the core of the $\rho_i$ filling is $\pm n$. Indeed the disk in $N(\rho_r)$ misses the interior of this filling torus. The disk in $N(\rho_i)$ meets its core algebraically as computed in $Y$ by the linking number (3). This calculation is unaffected by the additional filling at $r$.

Thus the sphere map has nonzero integral homology class. In a closed orientable $3$-manifold this implies a nonseparating embedded sphere. Otherwise the prime factors would all be irreducible, with zero second homotopy group by the sphere theorem. Collapsing to the factors would kill the given class in every summand of second homology. But $Z$ is the zero surgery on $K$ and [the no-nonseparating-sphere theorem](atg_r803_no_actual_zero_surgery_on_a_knot_with_irreducible_boundary_incompressible_exterior_in_a_simply_connected_source_can_contain_a_nonseparating_sphere.md) applies to its irreducible boundary-incompressible exterior in the simply connected $Y$. This final contradiction proves isolation.

See [the extension bounds](nonlocal-extension-bounds-without-a-weight-restriction.md) for consequences on the original labels.
