# When local extensions give an actual disk-preserving page deletion

Use the [nonlocal extension theorem](nonlocal-extensions-at-the-planar-genus-bound.md) and its notation. In particular $Q$ is an integral homology sphere of Heegaard genus $G\ge3$, the page is planar with $b$ rims, $s=b-G-1$, and $m_i=\phi(\mu_i)>0$. Let $\rho_i$ denote the actual rim slope at label $i$. Assume each original restored core separately bounds an embedded disk in $Q$.

**Theorem.** Suppose $|T|=s-1=b-G-2\ge2$ and
$$
T\cup\{j\}\ \text{is local for every}\ j\notin T . \tag{1}
$$
Choose a ball containing $T$ and close the ball by a standard ball. Suppose that for some $i\in T$, filling the classical exterior of $T$ along the page rims of $T-\{i\}$ leaves a solid torus at $i$. **This solid torus hypothesis is automatic if $|T|=2$.**

Cap exactly the page rims of $T-\{i\}$ in the original bundle. At $i$ use **any** meridian at distance one from $\rho_i$, leaving the old meridians outside $T$. This gives the same oriented $Q$, with a planar ordinary open book of $G+3$ binding components, all individually disk-bounding. The new $i$ has zero page framing and forms a genuine Hopf pair with each other component separately. The number of page rims has decreased by $|T|-1$.

Consequently in a presentation minimizing $b$ among primitive rational planar presentations with individually disk-bounding cores, if $b=G+4$ then **every pair of labels lies in a nonlocal triple**. There are at least
$$
\left\lceil \frac{b}{3}\left\lceil\frac{b-1}{2}\right\rceil\right\rceil
$$
nonlocal triples. In fact through each fixed label the graph of such triples on the other $b-1$ labels has no isolated vertex, and each triple is counted at its three labels.

## 1. The marked spherical comparisons

By Lemma 2 of the [extension theorem](nonlocal-extensions-at-the-planar-genus-bound.md), the principal matrix $A_T$ is singular of nullity one and every outside weight is one. In any ball witnessing (1), close the ball to a known $S^3$. The [R831 saturation results](R831-cyclic-branch-genus-local-caps-and-the-ordinary-zero-axis-equality-residual.md) on $S=Tj$ give the following **classical** comparisons.

* Capping every page rim of $Tj$ gives a genuine $S^3$, since another unit label remains outside $Tj$.
* Each inverse page core in this sphere has solid torus exterior, hence is an actual unknot. Denote the inverse cores of $i,j$ by $W_i,W_j$.
* Keeping $j$ on its old meridian while page-capping $T$ gives $S^2\times S^1$. Indeed one fills a solid torus on the $j$ side and the result has infinite first homology by singularity of $A_T$.

Thus, in the sphere containing the two inverse cores, the old $\mu_j$ is the preferred longitude of $W_j$. This follows already by first homology of filling a classical unknot. The exterior of $W_i\cup W_j$ is literally the partly filled exterior of $Tj$ with the page caps of $T-\{i\}$, with $\rho_i,\rho_j$ as the meridians of the inverse cores.

## 2. Carrying the one remaining torus through all witnesses

Write $V_i$ for the classical one-torus-boundary manifold obtained by the indicated caps on $T-\{i\}$, with all labels outside $T$ forgotten. If $V_i$ is a solid torus for one witnessing ball of $T$, it is a solid torus for every witnessing ball of $T$, including the ones containing an additional $j$.

In fact performing the marked operations in $Q$ with the $i$ boundary left open gives the same compact manifold in all cases. Its connected sum description is $Q\mathbin{\#}V_i$, using the outside punctured $Q$. The uniqueness of prime decomposition for compact oriented manifolds gives cancellation of the same closed summands of $Q$ in these descriptions. Equivalently, by Heegaard genus additivity the same manifold has genus $G+1$, so every $V_i$ has genus one and torus boundary, which characterizes a solid torus. This uses no identification of simultaneous positions of all the balls.

In each such solid torus $\rho_i$ is the disk slope. Indeed that filling has infinite first homology by $A_T$. Thus a **single fixed** choice of new meridian $\nu_i$ at distance one from $\rho_i$ gives a classical sphere in every comparison. Replacing the ball in $Q$ gives back $Q$ with the new $i$ an unknot. The replacement is a ball by Schoenflies applied to the exterior closing sphere in the known $S^3$.

Now fix any outside $j$ and use its own ball for (1). In the sphere of §1, filling just $W_j$ at its preferred longitude leaves $V_i$, which is a solid torus by the preceding argument. The original pair $W_i,W_j$ consists of two unknots. By [the partial solid torus classification, §4](two-unknots-with-a-sphere-product-surgery.md) it is Hopf. Indeed the split case would introduce a sphere product summand, and a cable pair with $|q|\ge2$ has distance $|q|$ from its torus framing at the longitude filling. Neither gives a solid torus. One can also use that the longitude filling forces absolute linking one by the partial homology presentation, and the solid-torus surgery theorem at winding one forces a core.

Consequently the two-port exterior is a product $T^2\times I$. Its prescribed fillings $\nu_i,\mu_j$ give the known classical sphere, so the two cores are a Hopf pair, by the genus-one splitting with those meridians. They are Hopf in the corresponding replacement ball as well, by shrinking the external closing ball away from the link. This proves that each $j$ survives with an actual disk, using the same marked surgeries for every $j$. The disks are not required to be disjoint.

The remaining bundle is obtained by extending the monodromy over $|T|-1$ disks. Each untouched outside cap has weight one and $\nu_i$ has absolute weight one. Thus this is a planar ordinary book. Its $i$ rim is a disk slope in the classical exterior of the new $i$ alone, hence the preferred longitude. This proves the asserted zero framing.

## 3. How to certify the solid torus hypothesis

If $T$ has two labels, the original two components are unknots in the witnessing classical sphere. Individual disks in $Q$ can be restricted to the ball by innermost-circle disk exchanges with its boundary. Their two page surgeries give $S^2\times S^1$ by §1, and both are nonmeridional since the weights are nonzero. The [two-unknot theorem](two-unknots-with-a-sphere-product-surgery.md) supplies the required $i$. This proves the unconditional two-label assertion and the stated consequence at a minimum.

The same proof applies when page-capping a subset of $T$ in the classical ball comparison gives $S^3$ with exactly two uncapped labels of $T$, each still an unknot there. If all but one are page-capped with classical result $S^3$ after meridional restoration of that last label, Property R alone suffices. Both criteria use the actual marked fillings.

Here is a numerical check on those conditions. Use a primitive kernel column $z$ of $A_T$. Write $a_i=z_i/m_i$ for $i\in T$. These are integers, since the vanishing of the $i$ rim makes the character on the $i$ cusp an integral multiple of the primitive page character there. The $a_i$ have gcd one. Then for a common sign $\sigma$,
$$
\operatorname{adj}(A_T)=\sigma z a^T,\qquad
\det A_{T-\{i\}}=\sigma m_i a_i^2. \tag{2}
$$
Indeed $a^T$ spans the left kernel by the row-scaled symmetry. A rank-one adjugate with the two primitive kernel vectors has this form with an integral multiplier. The gcd of its entries is one because $A_T$ presents, up to transpose, the homology of the sphere product. This proves (2).

In every classical comparison for $Tj$, the absolute linking of the two inverse cores $W_i,W_j$ is $|a_i|$. The extended character $z$ supported on $T$ kills the rims on $T$ and takes value $\pm1$ on $\rho_j$ by Lemma 2 of the extension theorem. In the exterior of $W_j$ it is therefore a generator, and it evaluates as $\pm a_i$ on the time core $W_i$. This also shows why the arithmetic condition $|a_i|=1$ alone does not certify the product exterior in §2.

The argument does not force (1) for an arbitrary chart, or the solid torus hypothesis for every larger $T$.
