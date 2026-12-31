# The four-contact gap for saturated sections

Let $M$ be a closed orientable irreducible integral homology sphere of Heegaard genus $G\ge2$. Take a pure planar bundle on $G+1$ rims with actual solid-torus fillings of nonzero time degrees and a section $J$. Suppose the exterior of the section after these fillings is the connected sum of $M$ and a solid torus, with the section tube on the solid-torus side and restoration there giving a rational homology sphere $L$. In the filled manifold $M\# L$ keep all the retained cores $K_i$ with their markings. Other sections are disregarded.

**Theorem.** Among essential spheres in the section exterior minimize the total number of intersections with the retained cores. The minimum is **two or at least six**. In the former case $L=S^3$ and $J$ is an actual meridian of a weight-one retained label in the exterior of the retained cores. In particular, if there is no unit weight the minimum is at least six.

The [two-contact result](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md) supplies the meridian conclusion, and the [tangle theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) gives a positive even minimum. We exclude four. The proof uses the [disk counts, switches and forest implication](section-sphere-switches-and-primitive-disk-counts.md), whose section numbers below are prefixed by **S**.

## 1. One mixed disk on every regular page

Suppose a minimizing sphere has four contacts, so its inside tangle has two physical intervals, called $A$ and $B$. Write $m,n$ for their respective slot counts, the absolute meridian weights of their labels. Every inside disk other than the pointed one must use both intervals by **S1**. Call a disk using both *mixed*. The inside disks are read after clearing circles on the chosen page as in **S1**.

The labels must be distinct. Otherwise the only touched label has weight one by the [winding gcd, §§1 and 3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). The two slots would have to be on a single disk, since two singleton disks are forbidden. But **S2** gives two switches, each changing the disk count by one.

Index arcs by the ordered pair of physical intervals from whose slot they depart and at whose slot they arrive. The numbers of $AB$ and $BA$ arcs agree, by the permutation of all slots. Each is at most one. Indeed if both labels have nonzero winding in the section exterior, two $AB$ arcs give a simple two-edge circuit on the sphere between opposite-sign punctures of distinct nonzero-winding labels, impossible by the [lifted circuit test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/lifted-page-rims-and-circuits-on-a-section-sphere.md). The same holds for $BA$. If one winding vanishes, the only nonzero-winding label has weight one by the same gcd. There is at least one such label, and any untouched label has zero winding. The one slot again bounds each count by one.

At least one disk is mixed, since either there is just one disk in all or there is an unpointed disk. Each mixed disk requires both an $AB$ and a $BA$ arc. Hence there is exactly one of each cross arc and exactly one mixed disk at every regular time. There are either one or two disks. In the latter case the pointed disk is pure, using only one interval. The two switches in the turn alternate these states.

## 2. A nontrivial rotation forces the weights

Interchange the names if necessary so the pure disk uses only $A$ during the two-disk part of the turn. Between the two switches the cycle partition on the transported slots is unchanged, and $m\ge2$ because the mixed disk also uses $A$.

At the split the two re-paired arcs give one arc in each new cycle. In particular one new arc is $AA$. Each of its two ends came from a different old arc. Neither old arc could be $BB$. Neither of the two new arcs can be $BB$ either, since then the two old arcs were the unique cross arcs and the mixed disk would have disappeared. The same argument backwards applies at the merge. Thus **all $BB$ arcs persist** for the entire turn. If $n>1$ there are $n-1>0$ such arcs, contradicting **S3**. It follows that $n=1$.

The unit splitting gives $g(M\# L)\le G$, so $L=S^3$. The pointed pure disk contains just one slot. In fact its count times the integral coefficient of $A$ in [the signed disk equation (3)](https://github.com/Euricotalavan/atg-geometric-analysis/blob/a60774b1ed874c45551828335f5e07c51f157e48/research/free-tangles-at-a-saturated-inverse-section.md) is $|H_1(L;\mathbb Z)|=1$.

Start in the one-disk state. Both ends at the sole $B$ slot must participate in switches over the turn. If one never participated, its partner at $A$ would return shifted by a nontrivial rotation of the $m$ appearances at that puncture. This is impossible since the $B$ endpoint itself returns to the identical point with its unique partner. The two $B$ ends cannot participate together, since the only cross arcs would then be exchanged into $AA$ and $BB$. Thus each switch uses exactly one cross arc and one $AA$ arc.

At the split the new $AA$ arc is the entire arc of the pointed singleton. At the merge that same singleton must participate, so it supplies the $AA$ arc used there. All other initial $AA$ arcs persist. There are $m-1$ initial $AA$ arcs, and only one has changed. By **S3** this forces $m=2$.

## 3. The two graphs disagree

Take a one-disk page. With $(m,n)=(2,1)$ the sphere graph $\Lambda$ is a path. It has a single $AA$ edge between the two physical $A$ punctures, with one $B$ leaf at each end from the cross arcs. Yet the disk and interval graph $\Theta$ has two parallel edges from the unique disk to the interval $A$. This contradicts the forest implication **S4**.

Geometrically the short product taking the $A$ cap sees just a disk on the sphere and a solid torus on its ball side. A core in this solid torus would have a single-hit disk in a minimal splitting. This contradiction finishes the proof. It does not require strong irreducibility of that splitting, or any individual spanning disks for the retained cores.
