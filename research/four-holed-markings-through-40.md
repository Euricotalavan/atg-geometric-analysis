# Marked three-braids for independent checks through cost 40

[Machine-readable table](four_holed_markings_through_40.csv) for the four-site hypotheses of [the cost-16 argument](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/sixteen-clasps-at-a-four-vertex-center.md). The 20 rows marked **screen** record the intermediate output at 12 linking matrices after the trace and moment tests, before the full Alexander check. They include possible duplicate representatives. They are supplied for independent marked group and geometry tests. No row is asserted to come from a simply connected source.

## Reading the markings

Use the [trace conventions, §§1 and 4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md).

* The outside is label 0. The six signed linkings give $M$ by $M_{ij}=-z_{ij}$ off the diagonal and zero row sums. The upper triangle of $F=(M_{\widehat0})^{-1}$ is included in **label order**. The id is $1000$ times cost plus the one-based index in lexicographic order of the sign and permutation representatives at that cost after the [four elementary exclusions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md).
* The space-separated runs start with $U=\sigma_1$ and alternate with $V=\sigma_2^{-1}$. Multiply by the indicated power of the **positive full twist**, which adds one to every pair linking per turn. The three digits in **tips** give the original labels at positions 1, 2, 3 in that order. If $i,j$ are those labels, the signed pair linking after twisting must be $\eta F_{ij}$. The field **eta** uses $[x_i]=\eta s_i$ for the positive free generator at the tip labelled $i$. Simultaneously negating $M,F,\eta$ changes no such product.
* For group tests use the positive Artin action $(x,y)\mapsto(xyx^{-1},x)$ and function composition. Compute conjugators $\beta(x_i)=w_i x_i w_i^{-1}$ for the pure braid **including the twist**. Filling the axis kills the time generator. In the resulting closed-braid group kill the three remaining meridians
$$
 w_i\, x_i^{\eta F_{ii}-\operatorname{exp}_{x_i}(w_i)} .
$$
Indeed the conjugator follows the puncture parallel, and the power adjusts its self coefficient in the exterior with axis. These words are unchanged by the choice of conjugator since the centralizer of a free generator is cyclic. One can keep the relations $\beta(x_i)=x_i$ or drop them, as they follow from these fillings. This prescription uses the full diagonal with the diagonal measured in the same basis as the off-diagonal entries.
* At the indicated **x** all incident linkings are nonzero. For the symmetric Alexander polynomial of that root, normalized at one, **degree** is its largest exponent, **norm** is its coefficient $\ell^1$ norm and **moment** is $\Delta''(1)/2$. The **cap** is the elementary bound $2U_x+1$ on the norm, using the two-filling inequality and the pants estimate in §2 of the trace argument.

## Where to focus a second calculation

In 15 of the 20 screen rows the norm already exceeds the displayed cap. Independent group tests are especially useful on the other five.

| Id | Trace | Run lists | Root | Degree | Norm | Cap |
|---:|---:|:---|---:|---:|---:|---:|
| 29012 | 30 | 14 2 | 1 | 14 | 17 | 39 |
| 37382 | 426 | 29 1 1 1 3 1 and 29 1 3 1 1 1 | 2 | 12 | 29 | 43 |
| 39428 | 5810 | 125 1 1 5 3 1 and 125 1 3 5 1 1 | 1 | 109 | 169 | 203 |

Two extra **control** rows give both shear orders at cost 17, with the same trace 46. They occur before the extra genus and moment exclusion. Root 1 has pants entries $(-7,-2,1)$, surgery order 5 and moment 1. The target is a lens space, so the nonlocal-knot moment bound of [Fifteen clasps, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) excludes it. Their purpose is to check conventions at a small example.
