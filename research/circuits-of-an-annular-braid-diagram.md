# Circuits of an annular braid diagram

Use the product $W$ and $n=b-2$ moving strands of [the annular shear criterion](annular-shears-and-same-source-page-deletion.md). This sufficient test also works without a pseudo-Anosov assumption. Time $t$ and angle $x$ have period one. Fix a nonzero integer $k$ and retain the two actual meridian markings at the ends. The target map on the product is
$$
                                t+kx \pmod1 .
$$

**Bound.** If the zero-winding pure braid has a diagram with $L$ parallel layers as below and
$$
                                |k| L < b ,
$$
one can make all strands strictly positive for this map by isotopy. In particular one gets a planar fibration of the drilled exterior with one rim per torus. Any actual meridian at an end on which this map has degree zero can be restored, preserving the link on the remaining labels. There is a finite test that can also succeed above the bound.

## 1. The diagram

Use slots $0,\ldots,n-1$ equally spaced at angles $r/n$. A layer is a matching of adjacent slots around the circle. A signed letter of magnitude $r+1$ swaps slots $r$ and $r+1\bmod n$ along that specific interval. The sign specifies the half twist, so the two choices differ in radial order at the crossing. Even for $n=2$ the two intervals must be distinguished. A layer takes $1/L$ time, with linear lifts of angular motion, crossings at its midpoint and stationary angles on unused slots. A trivial diagram can always be given one empty layer.

Use a diagram for the actual braid in the product, with the given angular coordinate on cohomology. Every label is required to return to **the same lifted position**. The signs are needed to record the braid but will not enter the feasibility test.

For clarity, ordinary generic angular projections of such braids can be put in this format. Take a regular time and record angular order, then record adjacent exchanges at the successive crossings. Disjoint simultaneous crossings also work. Normalize times by an increasing circle homeomorphism. Index the initial lifts cyclically in an interval of length one and continue the lifted slots through the exchanges. The linear model has the same order of all translates at every event and between events. Indeed each crossing interchanges exactly the prescribed neighbors in this infinite order. The terminal deck shifts thus agree with the original ones up to a common integer. Their sum is zero since the model preserves the sum of lifted positions and the original windings vanish. So this integer is zero. Interpolating the two systems of lifts preserves all pairwise orders and the prescribed crossing equalities. Keep the radial order at each crossing. This gives the required braid isotopy.

## 2. A finite criterion with two types of output

Use the regular levels between layers and each layer's middle level as rows on the projection torus $(t,x)$. Mark the distinct strand positions as vertices, identifying the two points of each projected crossing. Draw the following directed edges.

* Follow every strand forward a half layer.
* Within each row run from each vertex to the next in increasing angle for $k>0$, decreasing for $k<0$. Include the wraparound edge, a full circle for a singleton row.

Keep all lift increments. For a directed circuit write $T$ and $X$ for its integral time and signed angular windings. The following are equivalent.

1. With these event rows and the same order of every translate at the rows, the angles can be moved so $t+kx$ increases strictly along each strand, linearly between rows.
2. Every directed circuit satisfies $T+kX>0$.

For each vertex $v$ let $p_v/k$ be the displacement of its lifted angle. For an edge from $v$ to $w$ put $c_e=\Delta t+k\Delta x$ using its specified lifts. The constraints are
$$
                              c_e+p_w-p_v>0.
$$
The horizontal inequalities give precisely the strict order between adjacent translates, the others strict shear speed. Summing around a circuit proves necessity. Conversely let $V$ be the number of vertices. Give each edge cost $c_e-1/V$. A simple circuit has integral original weight at least one and length at most $V$, so there are no negative cycles for the new costs. The negatives of shortest distances from a common auxiliary source with zero-cost edges to all vertices give suitable $p_v$. If feasibility fails, a simple nonpositive circuit suffices to witness it.

Linearly interpolate between rows. The difference of two distinct lifted strands on any open half layer stays between consecutive integers, since it does so in the original model, both endpoint orders are preserved and at least one endpoint is regular. This also proves that straight interpolation from the original angles is a braid isotopy, retaining the radial data. One may smooth the corners within the open condition of positive shear speed and disjointness. Thus the positive certificate gives genuine moving sections for $t+kx$, of degree one by zero winding. The ambient fibers are annuli. Drilling along the sections gives precisely the claimed planar pages and preserves the markings by isotopy extension.

A negative certificate rules out this order-preserving construction on the specified diagram. It need not rule out refibration. Even changing when disjoint crossings occur can affect the test.

## 3. Counting the cost of changing strands

Reflect angle if necessary so $k>0$. Consider a simple circuit with $T+kX\le0$. A purely horizontal circuit is positive, so $T\ge1$ and $X<0$. A transverse time slice between rows has just $n$ strand segments. The circuit uses each at most once, giving $T\le n$. The graph is embedded on the projection torus, so the essential simple circuit has primitive homology. Consequently
$$
              1\le T\le n,\qquad \gcd(T,|X|)=1,\qquad
                         n|X|+2\le L T .                                \tag{1}
$$
Here is the last inequality. Over $T$ turns there are $LT$ passages through layers. The two strand half steps in one passage together contribute at least $-1/n$ in angle. Horizontal edges contribute positively, each by at least $1/n$. Indeed at a middle row a merged pair is centered on its two slots, and any adjacent occupied slot outside that pair is farther than $1/n$ from the center.

Compare the labels of successive half steps, cyclically. A change through one or more horizontal edges gains at least $1/n$ over the lower bound. A change at a crossing without horizontal travel also gains $1/n$, since the two half steps then cancel. These gains are disjoint. At a regular row a label change requires horizontal travel. Without any label changes the strand contributions sum to zero by purity and zero winding, which is incompatible with $X<0$. A cyclic list changing labels must do so at least twice. This proves (1).

If $k|X|=T$ then $|X|=1$ and $T=k$, giving $kL\ge n+2$. If $k|X|\ge T+1$, (1) gives
$$
                         (kL-n)T\ge n+2k>T .
$$
Integrality again gives $kL\ge n+2$. This proves the bound for both signs.

## 4. Equality for this test

For even $n$ let $A$ match the even slots to their successors, $B$ the odd slots to theirs. Start with $A$ and alternate for $n/2+1$ layers. Follow this list by its reverse, giving $L=n+2$. Each strand returns with zero winding. The signs can be arbitrary.

For $k=1$ there is a circuit of windings $(1,-1)$. In cyclic order there are two adjacent repeats of a matching, one at the center and one across the seam. Move a full slot in the decreasing direction at every layer except the second of each repeated pair. On those two layers switch at the crossing, returning to the entering slot. Indeed after decreasing across the first of two equal matchings, the next decreasing swap is in the opposite matching. Staying put at the repeat makes exactly that swap available. The $n$ decreases return to the starting slot, proving the assertion. In particular opposite signs chosen to undo the first half give diagrams that fail despite representing a trivial braid.

## 5. Reproduction

[check_annular_shear.py](check_annular_shear.py) uses integer edge costs. The time of each half step can be replaced by zero except for a unit step across the seam. This subtracts a coboundary, so circuit sums are unchanged. If $d_v$ is the shortest distance after this change and scaling costs by $2nV$, the new angle at a vertex of time $t_v\in[0,1)$ is
$$
                          x_v-\frac{d_v/(2nV)+t_v}{k}.
$$
The program checks the resulting lifts independently by direct rational comparisons of all pairwise orders and all shear speeds. On obstruction it lists the circuit, reporting vertex positions and angle increments in units of $1/(2n)$ and time by the seam convention. See [examples and tests](examples-of-actual-annular-page-deletion.md).
