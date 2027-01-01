# Ordered pair twists and exact shear endpoints

Here is an explicit family for the [first escape theorem](first-escape-and-true-meridian-deletion.md), including true meridians of weight greater than one. The general theorem does not assume the circular arrangement in this example.

## 1. One full twist per edge

Use even $n\ge4$ marked points in circular order on an annulus. Edge $i$ joins $i$ to $i+1$, with $n+1$ read as $1$ across the last gap. Use a full twist on each pair along its specified edge, positive on odd edges and negative on even ones, or use any nonzero powers of those twists of the prescribed signs. Execute the blocks in any order, once per edge. Let $t_i$ be the position of the block for edge $i$ in this chronological order. Put
$$
                  d=\#\{i:t_{i+1}<t_i\},\qquad t_{n+1}=t_1.
$$
Use time $\phi$ of the suspension and angle $\eta$ increasing from $1$ toward $2$ in the given cyclic order.

**Theorem.** This is a pure planar pseudo-Anosov bundle, $x(\eta)=2$, and
$$
      \phi-s\eta\ \text{lies in the open fibered cone}
                            \quad\Longleftrightarrow\quad
                           -(n-d)<s<d .                               \tag{1}
$$
All ordered pairs of positive integer endpoints summing to $n$ occur.

The pair circles fill. Place the points at unit spacing on a flat annulus of circumference $n$ and use disks of radius $3/5$ around successive midpoints. The lenses are once-punctured bigons, the middle parts of the disks are unpunctured quadrilaterals, and the two other regions run to the two ends with no additional punctures. Each parity gives a disjoint multicurve. Penner's construction therefore gives a pseudo-Anosov return in any of the indicated orders. Each block has zero angular winding on all the points.

Cyclically start the word just after edge $n$, so edge $n$ is now last. This change of section conjugates the return, preserving the time and angular classes. It preserves $d$, since moving the earliest edge to last gains one descent and loses one. Use the cut $a$ before point $1$ and $b$ after it, with $R=\{1\}$. The earlier blocks form $H$ in the slit at $a$, and the final block forms $G$ in the slit at $b$, preserving a small disk at the first puncture. Thus the [genus-one cut theorem](genus-one-cuts-and-two-disk-braids.md) applies with $r$ the meridian of point $1$ in cell zero.

## 2. Rightmost letter

In the strip number the punctures along the whole integer line, with $1,\ldots,n$ in the initial cell. At each block all the translates of its edge act on the free group by conjugating both adjacent meridians by the same nonzero power of their product. This follows from the usual Artin action, with paths based on the side of the strip.

Suppose the largest index appearing in a nonempty reduced word is $j$. If the block uses edge $(j,j+1)$, the largest index after reduction is exactly $j+1$. Indeed each nonzero syllable in $x_j$ becomes a conjugate by $(x_j x_{j+1})^l$, $l\ne0$, and contains $x_{j+1}$ after reduction. Otherwise the conjugating element would normalize the cyclic factor on $x_j$ up to a nonzero power, impossible in this free group. Between these syllables the other nonempty words remain nonempty on indices strictly smaller than $j$.

A block on $(j-1,j)$ could in principle remove a previous visit to $j$. In this calculation a newly reached $j$ comes from the block on $(j-1,j)$ itself. That block cannot run a second time before the next block on $(j,j+1)$, since every block appears once in a period. Initially, if the block on $(0,1)$ runs before $(1,2)$, the starting letter has nonzero exponent at $1$. All other blocks leave the current largest index unchanged.

Consequently the rightmost occurrence in the images of the starting letter advances precisely at the successive blocks on edges $1,2,\ldots,n$. It reaches point $n+1$ in period one plus the descents within that list, which is $d$ since the closing comparison is a descent. The remainder of this period cannot undo the visit, as edge $n$ is last. Reversing all blocks and inverting them exchanges ascents and descents. The first escape theorem gives (1). For example a list of times consisting of $d,d-1,\ldots,1$ followed by $d+1,d+2,\ldots,n$ realizes $d$ whenever $1\le d<n$.

## 3. Genuine deletion on a fixed closed source

Now take one full twist of the indicated sign per edge, $n\ge10$, $n\equiv2\bmod4$, $3\nmid n$. Use the product coordinates $(x,r,t)$ of the annulus times time, $\eta=x$, $\phi=t$ on cohomology. Mark the inner end by the angular circle $e_x$ and the outer end by the time circle $e_t$. After those two fillings the ambient manifold is the known sphere. Mark each moving strand by its meridian plus its preferred longitude in this sphere. Fill all markings to define the actual closed source $Q$ and use the filling cores.

As in [the four-layer computation, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1585d72234f39906ea4bf69e0c87271dbc321694/research/examples-of-actual-annular-page-deletion.md), $Q$ is an integral homology sphere. Indeed the signed linkings of the moving strands are the alternating cycle entries for **any** block order, by additivity of pure pair windings. Changing basis signs makes just one edge negative, since $n/2$ is odd. The eigenvalues are $2\cos((2j+1)\pi/n)$, $0\le j<n$, and adding the identity gives determinant $2(\cos(2\pi n/3)+1)=1$. No assumption about simple connectivity or individual disks is used.

Take as input the fibration $\phi+k\eta$ for any integer $1\le k<n-d$. It has one rim per torus and planar page by (1) and the annulus argument. Its actual degrees are $k$ at the inner end and one on every other torus. In fact each moving strand has time degree one and angular winding zero, and the puncture meridian dies in the ambient product. Subtracting $k\eta$ returns to $\phi$, which caps along the actual inner meridian and leaves all other knots unchanged. Choosing $d=1$ permits **every** $k$ through $n-2$. This gives actual rank and rim decrease with arbitrary prescribed positive initial weight by choosing $n$ large enough. It makes no claim of a minimum for $Q$.

## 4. Reproduction

The [word verifier](test_first_escape.py) accepts an actual two-disk presentation as in the genus-one cut theorem. Put $R$ in positions $1$ through `size` of the first disk with $n$ positions. List the half twists of $H$ in chronological order, then specify $G$ separately in the second disk, whose order is the last $n-|R|$ positions followed by the first $|R|$ of the next cell. Both lists use one-based signed adjacent indices. A positive letter sends the two meridians $x,y$ to $x y x^{-1},x$.

The following is edge order $1,2,3,4$. The open interval should be $(-3,1)$.

~~~sh
python3 research/test_first_escape.py <<'INPUT'
{"n":4,"size":1,"H":[1,1,-2,-2,3,3],"G":[-3,-3]}
INPUT
python3 research/test_first_escape.py --test
~~~

The code checks purity, the free homotopy class of the enclosing circle, and the exterior syllables in its chosen basis. It does not recognize pseudo-Anosov type or identify actual markings. Those hypotheses must be supplied for the geometric conclusion. It uses full free words with no truncation, which can grow rapidly. The tests use all six orders up to cyclic starting point on four edges and the alternating order on six, six word checks with two punctures inside the disk, four inverse checks across cells, and five rejected inputs.
