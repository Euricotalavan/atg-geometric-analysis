# An actual distance-three path forbids zero or one near dual-core hits

Let \(A\cup_S B\) be a genuine Heegaard splitting of genus at least two. Suppose its disk sets are at distance exactly three and \(a,c_1,c_2,b\) is an actual length-three path, with \(a\) an \(A\)-meridian, \(b\) a \(B\)-meridian, and \(c_1,c_2\) distinct essential disjoint curves on \(S\). Form the actual near cap \(A[c_1]\) by attaching \(D^2\times[-1,1]\) to the actual annular neighborhood of \(c_1\) using the attaching annulus \(\partial D^2\times[-1,1]\). Write \(J_A=\{0\}\times[-1,1]\) for the properly embedded original dual arc. If a properly embedded disk \(D\subset A[c_1]\) has the actual old \(c_2\) as its boundary in the unchanged part of the surface, then, after transverse positioning fixing its boundary,
\[
                                  |D\cap J_A|\ge 2.
\]
This does not assert that the cap has such a disk. It concerns a disk physically carried by this near cap, not every disk in the entire closed longitudinal target.

## 1. The literal drill and the old disk-set bound

The genuine \(c_2\) is disk-busting in \(A\): an \(A\)-meridian disjoint from \(c_2\), or isotopic to it, would give a path of length at most two to \(b\). In particular it neither bounds a disk in \(A\) nor is disjoint from the boundary of any actual essential disk there.

Take a sufficiently small product neighborhood \(D_\epsilon^2\times[-1,1]\) of the actual cocore. In the drilled near cap the part of the attached handle that remains is
\[
 (D^2-\operatorname{int}D_\epsilon^2)\times[-1,1].
\]
With corners rounded this is a product collar on the attaching annulus. Its inner cylinder carries an actual meridian of the removed arc; under the collar identification with the old bank it is the actual rim \(c_1\), up to isotopy within the named attaching annulus. The identification is the identity off a collar of this annulus, hence preserves old \(c_2\). At a transverse point of \(D\cap J_A\) the disk can be made radial-section straight in the product near the point; for sufficiently small radius the intersection with that tube is one disk per transverse point, with its true boundary winding once around the arc. Its complement in \(D\) is therefore a properly embedded disk if there are no points, or a properly embedded annulus if there is one point. In the latter case its actual boundary circles on the old bank are \(c_2\) and a parallel of \(c_1\). There is no change of a marked boundary slope in this drilling argument.

## 2. The genuine annulus obstruction

The zero-point disk has essential boundary \(c_2\) and contradicts the first paragraph. The one-point annulus is incompressible: a compressing disk with interior off the annulus, joined to the subannulus ending at \(c_2\) and rounded, would give an actual essential disk of the old bank with boundary \(c_2\). It is not boundary parallel because its two old rims are distinct vertices of the curve graph, hence not isotopic in \(S\). Use the standard actual handlebody result [Jeon–Kim–Ohshika with Lecuire, Lemma 5.2, physical p. 14](https://arxiv.org/pdf/1003.2055#page=14): an incompressible non-boundary-parallel annulus in a handlebody has a genuine meridian disjoint from it. The conclusion is an actual compressing disk disjoint from the entire properly embedded annulus, so in particular its boundary misses **both** named old rims. This gives a path of length at most two through \(c_2\) to the genuine \(b\), contradiction. No homology condition, holonomy test, or assumption on the other capped bank entered. Exchanging the banks and reversing the given length-three path proves the same statement for a true far-cap disk bounding \(c_1\) after attaching along \(c_2\).
