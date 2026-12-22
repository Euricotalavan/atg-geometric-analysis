# Even a genuinely onto pair can have arbitrarily long common-kernel systole in a fixed marking

**Theorem.** Fix a closed genus-\(g\ge2\) surface \(S\) with one marked hyperbolic metric \(X\), and any actual marked pair of genus-\(g\) Heegaard handlebodies with boundary \(S\). Let \(\alpha,\beta\) be the two actual surface epimorphisms and \(K=\ker\alpha\cap\ker\beta\ne1\). There is a single multitwist \(T\) on \(S\) for which the marked splittings with two maps
\[
                 \alpha_n=\alpha\circ T_*^n,\qquad
                 \beta_n=\beta\circ T_*^n
\]
have common kernels \(K_n=T_*^{-n}(K)\) and constants \(a>0,b,C\) (depending on the fixed data) satisfying
\[
     a |n|-b\ \le\ \inf_{1\ne w\in K_n}\ell_X(w)\ \le\ C(|n|+1).
\]
In fact the lower estimate holds for the whole \(A\)-kernel in this marking. Both maps are changed by the same actual surface re-marking; so topology, splitting distance, and whether the joint product map is onto are all preserved. In particular, start from the explicit standard dual splitting of \(S^3\): the full maps are onto, and in genus \(g\ge2\) every new marking still has essential simple reducing curves. No universal trial-length bound in **one fixed marked metric independent of the assignments** can follow from joint onto alone. If the metric is allowed to pull back with the marking, all these length spectra are the same, so this is not an obstruction to optimizing over marked metrics or to finding small-crossing classes.

## 1. An actual fold along all planar double seams

Identify the actual \(A\) with \(F\times[0,1]\), where \(F\) is a compact planar surface with \(g+1\) boundary circles; it is a genus-\(g\) handlebody. Its boundary \(S\) consists of two copies \(F^+,F^-\) joined by the genuine boundary annuli. After the canonical identification of \(\pi_1(A)\) with \(\pi_1(F)\), the actual map \(\alpha\) is induced by the product projection, i.e. the fold identifying both copies. Choose basepoints in the copies projecting to one point of \(F\). For each seam \(i\), choose paths from the basepoints to the same peripheral point by using the same base path on both copies, then join through one vertical arc of the annulus. This gives a groupoid edge \(e_i:F^+\to F^-\) whose folded path is trivial; its inverse has the reverse direction. The based peripheral element is the same word \(p_i\) on the two copies, via product projection. Choose the usual planar peripheral system and free generators \(x_1,\ldots,x_g\), so after orienting the peripheral loops its words are
\[
          p_i=x_i\quad (i\le g),\qquad
          p_{g+1}=(x_1\cdots x_g)^{-1}.
\]
These are cyclically reduced, none is a proper power, and different peripheral types are not conjugate to powers of one another. Indeed their nonzero primitive abelianization vectors lie on distinct lines for \(g\ge2\).

Let \(T\) be one twist supported in each actual annulus, with its sign chosen so that the positive \(e_i\) direction gains one positive peripheral traversal. Supports are disjoint, and the two copies are fixed. A vertical crossing becomes a spiral of precisely \(n\) turns under \(T^n\). Consequently \(\alpha\circ T_*^n\) is the identity under the fold on both actual vertex groups, and sends the traversals of edge \(i\) to \(p_i^n\) or \(p_i^{-n}\), according to direction. This description works for based paths and products of visits, not merely for abelianized edge occurrences.

Write any based surface word as a path in this two-vertex groupoid, taking adjoining vertex words in their free normal forms. If an edge is followed by its reverse and the intervening vertex word lies in \(\langle p_i\rangle\), the subpath slides its peripheral power to the other vertex and erases the two traversals. Each such step leaves total vertex-letter length unchanged before joining the neighboring words and weakly decreases it after free reduction: the two vertex peripheral words are the same cyclically reduced word. Iterate until no such backtrack remains. Because the actual vertices project injectively, a nontrivial word reduced to a pure vertex word trivially survives the fold. Otherwise it has \(s\ge1\) edge traversals and its twisted fold is
\[
 u_0p_{i_1}^{\epsilon_1 n}u_1
         \cdots p_{i_s}^{\epsilon_s n}u_s,\qquad \epsilon_j\in\{\pm1\}. \tag{1}
\]
Equip \(\Gamma\) with any fixed finite generating set and word length \(|w|_\Gamma\); choose one finite groupoid path for each generator and inverse. Thus \(\sum_{j=0}^s |u_j|\le C_0|w|_\Gamma\) with a fixed \(C_0\ge1\), even after the preceding cancellations. There is no need to cyclically reduce the based graph path: it is the ordinary based word (1) whose nontriviality is tested.

## 2. Local free reductions do not eat the long blocks

In the Cayley tree of \(F_g\), let \(L_i\) be the actual translation axis of \(p_i\), which passes through the identity by cyclic reduction. Each directed axis has a bi-infinite periodic edge-label sequence of period \(|p_i|\), also after reversal or left translation (with the reversed word convention). If two axes or translated axes share a segment of length at least the least common multiple of the two periods, orient the segment consistently. The two label sequences then agree for an entire common period, hence agree along the whole infinite extensions. Uniqueness of a path prescribed by its labels at an actual vertex forces the two lines to coincide. Thus distinct such lines have common segment length at most \(B_0:=g^2\), independently of the translate.

For the junction \(p_i^{\pm n}u\,p_j^{\pm n}\) in (1), the two power paths are on \(L_i\) and \(p_i^{\pm n}uL_j\) in the coordinates at its start; these lines are distinct. If \(i\ne j\), equality would equate the axis stabilizers and make two peripheral words conjugately commensurable, contradicting their abelianizations. If \(i=j\), the two successive directed traversals of the same geometric edge are reversed (the graph has two distinct vertices). Equality would require \(u\) to stabilize \(L_i\). In a free Cayley action a stabilizer has no reversal (a reversal fixes a vertex or inverts an edge) and acts by translations of integer lengths; as \(p_i\) is not a proper power, its whole stabilizer is \(\langle p_i\rangle\). The previous graph-path cancellations specifically excluded that case.

In reducing one such junction, at most \(|u|\) letters of either power block can cancel against the connector. If power letters then cancel against each other, they do so along one shared contiguous edge segment of the actual distinct axes, hence lose at most another \(B_0\) from each side. At the two outer ends, at most \(|u_0|\) and \(|u_s|\) letters can cancel. If
\[
                           |n|>2C_0|w|_\Gamma+2B_0,                \tag{2}
\]
each power block is longer than the total maximum losses from its two sides. Perform the local reductions at the junctions: the two affected end intervals of each block are disjoint; at each junction the original local reduction has reached a reduced boundary, and it remains reduced when the other end of either surviving block is trimmed. The resulting reduced word contains a nonempty interior of each block. Thus (2) implies \(\alpha_n(w)\ne1\) whenever \(w\ne1\). This is a uniform elementary big-powers argument, including tiny graph words, all edge-repeat cases, and either sign of \(n\).

## 3. Translate to the fixed metric, and retain the joint registration

For every nontrivial conjugacy class in the fixed \(X\), choose a conjugate whose geodesic axis meets a compact fundamental set. For a fixed lift basepoint \(o\), the representative satisfies \(d(o,wo)\le\ell_X(w)+2R\) for one fixed radius \(R\). Cocompactness gives \(|w|_\Gamma\le C_X(\ell_X(w)+1)\) after increasing \(C_X\): subdivide the segment \([o,wo]\) into pieces of length \(\le1\), choose orbit points a bounded distance from endpoints, and note that the resulting incremental labels belong to one finite set by proper discontinuity. Kernel membership is invariant under conjugation. Applying (2) to the chosen representative gives the linear lower bound. For the upper bound choose a fixed \(1\ne k\in K\); its inverse twist \(T_*^{-n}k\in K_n\) has a representative with length \(O_X(|n|+1)\), since a fixed finite graph path merely gains \(|n|\) peripheral turns at each traversal. Nontriviality of \(K\) for actual opposite handlebody kernels also follows from their normality and noncyclic surface group centralizers: choose nontrivial elements in both kernels, conjugate one if necessary so they do not commute, and use their commutator.

Using the same actual simultaneous re-marking retains the standard dual product epimorphism if that was the input. Thus this is a fixed-\(X\) length obstruction even under **true** full product onto, unlike [large distance in homology spheres](R247-marking-independent-common-kernel-length-floor-from-distance.md). It gives no high distance on \(S^3\), no loss of an already-existing simple meridian pair, and no obstruction to the metric-optimization problem where the actual marking may determine the metric.
