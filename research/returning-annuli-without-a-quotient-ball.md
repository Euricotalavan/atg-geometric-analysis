# Returning annuli without a quotient ball

Here is a separate argument for the slope assertion on ordinary annuli, using the [punctured orbit plane](centralizers-in-the-punctured-orbit-plane.md). It is motivated by the independence issue in [Boyer, Gordon and Hu, Lemma 3.1(2), proof on page 14](https://arxiv.org/pdf/2306.10357#page=14). We do not use that lemma. In particular the argument makes no inference from simple connectivity and spherical boundary to the topological type of a quotient.

Use a pseudo-Anosov suspension exterior $X$ as in the linked note, allowing partial restorations of total track intersection at least two. A boundary torus has its track direction $\delta_i$. An essential annulus means a properly embedded incompressible annulus that is not boundary parallel.

**Conclusion.** Both ends of any essential annulus in $X$ have the respective track directions. In particular, if none of the actual meridians on the remaining tori is parallel to a track, no essential annulus has a meridional end. This applies to the exterior of the tori of total meridian intersection one when all other tori had intersection at least two.

For irreducibility, complete the remaining ends at large intersection to give the closed flow used in the linked proof. Lift a locally flat sphere from the open exterior to the universal cover of the closed filling, a line bundle over a plane. The lift bounds a compact ball in this known $\mathbb R^3$. Every line covering a deleted core misses the ball because it is proper, connected and disjoint from the boundary sphere. The projected ball embeds. Indeed the lifted sphere has trivial stabilizer and distinct translates of it are disjoint. If the balls were strictly nested a deck transformation or its inverse would iterate one ball strictly into itself, contrary to proper discontinuity. Thus the sphere bounds a ball in the open exterior. Peripheral injectivity was proved directly in §2 of the linked note.

## 1. From conjugacy to the complementary tori

Suppose an annulus $A$ has one end on $T$ with primitive essential slope $s$ different from its track direction. Orient the two end circles by a common direction on the annulus. A path across $A$ conjugates their classes. By (1) of the linked note the two ends must lie on $T$, and the path, closed up along $T$, must represent an element of $\pi_1 T$. In particular the oriented circle classes on $T$ agree. Any choices of the closing paths on $T$ differ by peripheral elements and preserve this conclusion.

Let $N$ be a small regular neighborhood of $T\cup A$. Then
$$
                         N\cong P\times S^1
$$
where $P$ is a pair of pants, $S^1$ runs along $s$, and $A$ is a vertical annulus over an arc separating the two other cuffs. To see this, start with a torus collar fibered by parallel copies of $s$. The annulus contributes a band in the base, attached along two intervals on the same inner boundary. The circle orientations agree on both attachments as just proved. Thus the circle bundle is oriented, the base is orientable by orientability of $X$, and the band splits that inner boundary into two. The circle bundle over the resulting pair of pants is trivial.

Denote the two frontier tori by $T_1,T_2$. In $N$ the path across $A$ closed along $T$ cannot be peripheral at $T$. Its projection to $P$ is the separating arc closed on the outer cuff. Up to sign and multiples of the outer cuff its homology class is one single inner cuff, which is not in the outer cyclic subgroup.

If both frontier tori inject on fundamental groups into the adjacent pieces of the closed complement of $N$, then $\pi_1 N$ injects into $\pi_1 X$ by the normal form theorem for graphs of groups. This holds also if one complementary piece meets both tori. But the nonperipheral loop in $N$ has just been proved peripheral in $X$, an impossibility. By the Loop Theorem some $T_j$ therefore compresses on the complementary side.

## 2. The compressible side cannot hide a nontrivial cable

A collar of $T_j$ on that side together with the compressing disk thickens to a punctured solid torus. Its spherical frontier bounds a ball by irreducibility. The side of the sphere containing the collar is joined through $N$ to the actual boundary $T$ and cannot be the interior of that ball. Thus the complementary side at $T_j$ is a solid torus $V$.

The fiber circle on $T_j$ represents $s$ up to sign, using the path in $N$ along the base. In $V$ it is a power $w^l$ of a core. This power is nonzero in $\pi_1 X$ by injectivity at $T$. The based core $w$ therefore centralizes $s$. By (1) of the linked note $w$ itself belongs to $\pi_1 T$. Since $s$ is primitive on that torus, $|l|=1$.

Consequently the meridian of $V$ meets its fiber slope once. The circle fibration extends as an ordinary product over the filling disk in the base. In the resulting annulus base the arc underlying $A$ cuts off a disk against the outer cuff. Over that disk is an annulus parallelism from $A$ to $T$. Thus $A$ cannot be essential.

The two uses of peripheral control are separate. The path across the returning annulus forces a compressible side, and the root test on that side forces an ordinary disk in the base. No branched ball, equivariant sphere identification or conclusion about an unknown closed simply connected manifold enters either step.
