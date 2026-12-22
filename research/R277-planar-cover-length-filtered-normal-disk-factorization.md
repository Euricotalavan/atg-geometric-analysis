# Planar-cover shortening preserves every normal quotient of the marked kernel

Let \(B\) be a genus-\(g\ge2\) handlebody, let \(\Sigma=\partial B\) have one fixed marked hyperbolic metric \(X\), and let \(\beta:\Gamma=\pi_1\Sigma\to\pi_1B\) be the actual inclusion epimorphism. For \(1\ne w\in\ker\beta\) write \(\ell_X(w)\) for its free conjugacy length.

**Theorem.** Every \(w\in\ker\beta\) with \(\ell_X(w)\le U\) is a product of \(\Gamma\)-conjugates of actual \(B\)-meridian boundary elements of length at most \(U\), and their inverses. Moreover, unless the true geodesic is a simple meridian, \(w\) is a product of conjugates of strictly shorter \(\beta\)-null classes: at most two factors in the primitive case, and a power of a shorter such class for an imprimitive one. This gives a terminating length-decreasing normal factorization (no bound on the final number of factors is claimed).

In particular, for any \(N\lhd\Gamma\), if there is a \(\beta\)-null class outside \(N\), a shortest such class is already a simple actual \(B\)-meridian. Given any other actual marking \(\alpha:\Gamma\to F_g\) and any \(Q\lhd F_g\), the shortest \(\beta\)-null class with \(\alpha(w)\notin Q\), if one exists, is a simple actual \(B\)-meridian. Thus one preserves nontriviality in an **arbitrary nonabelian quotient**, not only the bare length conclusion of a relative tower. Requiring a prescribed single primitive \(\alpha\)-image is different and is not concluded.

## 1. The true planar cover, and the two kinds of shortening

The surface cover for \(\ker\beta\) is the boundary of the actual universal cover of \(B\). It is planar: thickening the free Cayley tree gives a sphere-with-holes block at each vertex; one may nest disjoint closed disks of uniformly shrinking diameters in the corresponding ends to identify its boundary with a sphere minus a Cantor set. In particular every embedded compact circle separates this cover (it separates the end sphere, and the two local sides survive). The deck group is the torsion-free free group \(\pi_1B\).

If \(w\) is a proper power in \(\Gamma\), its shorter root is still \(\beta\)-null, because the target is torsion-free. Thus assume \(w\) primitive. Its entire actual geodesic period lifts to a closed geodesic \(c\) upstairs. If it has a self-hit upstairs, cut at that hit into the two nonconstant geodesic subloops. They are genuine \(\beta\)-null loops shorter than the period (and geodesic tightening never increases length), and their product is the based original circuit. A nonconstant geodesic subarc closed at a repeated point cannot be contractible, by lifting to \(\mathbf H^2\); trivial factors could in any case be omitted. Henceforth \(c\) is a simple circle upstairs. A deck translate cannot preserve this compact circle unless it is the identity: proper discontinuity makes its circle stabilizer finite and the deck group is torsion-free. Distinct translates cannot share a tangent at an intersection by hyperbolic geodesic uniqueness, so their intersections are transverse and finite.

If the true projected geodesic is not embedded, some nonidentity translate \(c'\) meets \(c\). Both are embedded compact circles of length \(L=\ell_X(w)\). Because the cover is planar, their transverse meeting count is even, so choose distinct common points \(p,q\). As paths from \(p\) to \(q\), write the two arcs of \(c\) as \(a,b\) and those of \(c'\) as \(r,s\), orienting them all from \(p\) to \(q\) and sorting so \(\ell(a)\le \ell(b)\), \(\ell(r)\le\ell(s)\). Both sums are \(L\). The mixed closed path \(a r^{-1}\) has length at most \(L\). If \(\ell(a)\le\ell(r)\), the path \(a s^{-1}\) also has length at most \(L\); otherwise \(b r^{-1}\) has length at most \(L\). Each such path has an actual transverse corner at \(p\) or \(q\), so it can be shortened strictly by replacing a small corner neighborhood with its short geodesic chord in the genuine cover. It is still closed upstairs, hence its projected free class is \(\beta\)-null and has length strictly less than \(L\).

The short mixed paths recover one of the original full circles by an exact based product:
\[
 (a r^{-1})^{-1}(a s^{-1})=r s^{-1}
   \quad\text{or}\quad
 (a r^{-1})(b r^{-1})^{-1}=a b^{-1}.
\]
Concatenations and deletions here are literal along the chosen paths based at \(p\), with the indicated inverse orientations. Each original circle projects to \(w\) up to conjugacy and reversal, since \(c'\) is its actual deck translate. Thus \(w\), up to the same harmless conjugacy and inversion, is a product of two shorter \(\beta\)-null classes. Conjugation back to any fixed basepoint is allowed in the asserted normal factorization. If there is no intersecting translate, the projection is an embedded simple curve; it bounds an actual \(B\)-disk by Dehn's lemma.

## 2. Length-bounded normal closure and scope

There are finitely many conjugacy classes below any fixed length in the closed marked metric, by proper discontinuity applied to conjugated axes meeting a compact fundamental set. Strict decreases in §1 therefore terminate (branch by branch) in actual simple meridians, or in trivial words that need not be retained. More explicitly the equality of \(\Gamma\)-normal subgroups is
\[
 \left\langle\!\left\langle
   w\in\ker\beta:\ell_X(w)\le U
 \right\rangle\!\right\rangle_\Gamma
 =
 \left\langle\!\left\langle
   [b]: b\text{ an actual essential }B\text{-meridian},\
   \ell_X(b)\le U
 \right\rangle\!\right\rangle_\Gamma .
\]
The shortest-outside-\(N\) version also follows immediately from one shortening step, since if both shorter factors lay in \(N\), normality would put \(w\) in \(N\). Taking \(N=\alpha^{-1}(Q)\) gives the other-coordinate quotient statement. As \(\alpha\) is onto for an actual \(A\)-handlebody map, this also identifies the \(F_g\)-normal closure of \(\alpha\)-images of all bounded-length \(\beta\)-null loops with that of the bounded-length actual \(B\)-meridians.

In a simply connected actual splitting, \(\alpha(\ker\beta)=F_g\), so this filtration eventually reaches the full \(A\)-factor (choose one finite-length pure lift of each generator). It does **not** show that a length-minimizing normal generator has primitive image: a whole normal generating roster need not contain one primitive element. It also gives no way to keep a specified nontrivial product value unchanged when shortening a particular class; the product relation between the shorter factors is what survives. No splitting-distance hypothesis, high-distance coset graph, Waldhausen theorem, or recognition assumption is used.