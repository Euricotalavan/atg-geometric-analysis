# Packing actual meridian contacts in a product of circles gives an explicit systole gap

For an actual closed genus-\(g\ge2\) Heegaard splitting of disk-set distance at least three, let \(L_A,L_B\) be the shortest lengths over the nontrivial classes in the two actual surface kernels, and \(\sigma\) the ordinary systole of any compatible locally CAT(0) metric on the same surface. Then
\[
          \frac{\max(L_A,L_B)}{\sigma}
                 \ \ge\ \min\!\left(2,\sqrt{\frac{2g-1}{2}}\right).
\]
In particular one of the two minimum kernel lengths is at least \(2\sigma\) for \(g\ge5\). This is pointwise, needs no bound on the common-kernel systole, and neither supplies an optimal metric nor recognizes an original splitting. In the branch \(L_A,L_B<2\sigma\) the stronger product inequality \(L_A L_B\ge(2g-1)\sigma^2/2\) holds.

## 1. The actual least curves are simple meridians in the short branch

The two kernel minima exist by bounded-speed compactness and actual free-class stability. A shortest representative \(\gamma\) is locally geodesic. If one of these curves repeats a point at two distinct parameters, both positive return subarcs are essential: if one were contractible, its lift to the CAT(0) universal cover would be a nonconstant geodesic segment joining a point to itself. Thus a repeat costs at least \(2\sigma\). In the branch \(L_A,L_B<2\sigma\), the shortest curves \(\alpha,\beta\) are actual embedded essential circles. Dehn's lemma on their original respective sides makes them actual meridians. They have distinct images and intersect, or the original distance would be at most one.

The intersection has finitely many components, each a point or a closed arc. To check this even at genuine shared stretches, subdivide each actual circle into short geodesic intervals of length less than \(\sigma/3\). On any pair of such intervals the intersection is empty or a connected interval (possibly a point). Indeed two common points give two proposed routes whose union has total length less than \(\sigma\); the loop is null, so the corresponding lifted geodesics with the same endpoints coincide. This gives finitely many closed intersection pieces on the actual parameter circles. A connected component is a proper compact connected subset of \(\alpha\), so is a point or arc since the images are distinct.

Let \(j\) count these components. Their union \(\Gamma=\alpha\cup\beta\) is a genuine finite embedded graph; by the [actual tame-ribbon argument](poincare-r03-bounded-kernel-ratio-forces-a-uniform-two-meridian-systole-gap.md), §1, take its true regular neighborhood. Euler inclusion-exclusion on the two circles and their \(j\) point-or-interval components gives \(\chi(\Gamma)=-j\). The ribbon fills after capping exactly its actual exterior disks: any remaining essential rim would be disjoint from both actual meridians, contrary to distance at least three. An inessential rim cannot bound a disk on the connected-ribbon side, since that would contain the essential meridian circles, and the inessential rims on the outside are precisely the disk caps just taken. Thus the complement of the original ribbon consists of actual disks, at least one because the ribbon has nonempty boundary. If their number is \(f\), then \(2-2g=-j+f\), so \(j\ge2g-1\).

## 2. True return lengths pack an \(L^1\) parameter torus

Choose one real point from each of the \(j\) distinct intersection components. Give each its two arclength parameters on the original \(\alpha,\beta\) circles. For two points \(p,q\) chosen from different components, choose the shorter return arcs between them in each actual circle. Their union, using one arc forward and the other backward, is essential. Otherwise lift both arcs between the same points in the CAT(0) universal surface; they must coincide, giving a common arc between the stated different intersection components. Hence the sum of their lengths is at least \(\sigma\). Equivalently the \(j\) recorded parameter points have pairwise distance at least \(\sigma\) in
\[
  (\mathbb R/L_A\mathbb Z)\times(\mathbb R/L_B\mathbb Z),\qquad
  d_1((s,t),(s',t'))=d_{L_A}(s,s')+d_{L_B}(t,t'),
\]
where each \(d_{L}\) is the true shorter circular arclength distance. No area of the original surface is identified with this product torus.

The open \(d_1\)-balls of radius \(\sigma/2\) about those points are pairwise disjoint. Since both periods are at least \(\sigma\), each open ball is exactly an injectively projected Euclidean coordinate diamond \(|x|+|y|<\sigma/2\), even if one period is exactly \(\sigma\). Its product Lebesgue area is \(\sigma^2/2\). The flat parameter torus has area \(L_A L_B\), so
\[
                     L_A L_B\ \ge\ j\sigma^2/2\
                                  \ge\ (2g-1)\sigma^2/2 .
\]
Thus in the short branch the maximum is at least \(\sqrt{(2g-1)/2}\,\sigma\). Outside that branch the maximum is already at least \(2\sigma\). This gives the stated bound, including at the branch endpoints. For example, in genus at least three if one actual kernel has \(L_X=\sigma\), the other has length at least \(2\sigma\), since otherwise the product inequality in the short branch would demand at least \((2g-1)\sigma/2>2\sigma\) on that other side.