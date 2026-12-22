# Full compact-cover intersection from native ribbon halfedge chains

Let a marked closed oriented genus-\(g\) surface map jointly onto \(P=F_A\times F_B\), and let \(R=\mathbb Z[P]\), with \(p^*=p^{-1}\). Use a literal oriented one-vertex symplectic ribbon spine in the actual surface and its common \(P\)-cover, with positively oriented edges \(e_s\) carrying actual deck periods \(p_s\in P\). The complementary face is the standard surface relator disk. A compact cellular 1-chain \(c=\sum c_s e_s\), \(c_s\in R\) finite, is closed iff \(\sum_s c_s(p_s-1)=0\), and every true compact class has such a finite representative. Put its \(4g\) outgoing halfedge coefficients in the actual counterclockwise order at the preferred vertex:
\[
             X_{s,+}=c_s,\qquad X_{s,-}=-c_s p_s .
\]
For another closed chain \(d\), use \(Y\) defined the same way. Then the **entire** signed deck intersection polynomial is exactly
\[
       \boxed{\displaystyle
       \mathcal F(C,D)=\tfrac12\sum_{\nu<\eta}
                         (X_\nu Y_\eta^*-X_\eta Y_\nu^*).}       \tag{1}
\]
The half is taken coefficientwise after the indicated sum and is integral. This computes the same form as the actual [primal/dual cap pairing](R305-quadratic-common-cover-contact-moment-is-code-matrix-commutator.md), without group-ring truncation or reconstructing a geodesic ribbon. The order is the *outgoing* cyclic order; the incoming coefficient uses right multiplication because an edge based at \(q\) ends at \(qp_s\).

## 1. Actual local strands and cancellation of same-slot halves

Fix any translate of the second compact chain. In each physical oriented ribbon strip, lay all first-color parallel strands on one transverse side and all second-color strands on the other. Use \(|n|\) oriented tracks with the sign of the integral coefficient. The two color families are disjoint in the strips; they can be joined within each vertex disk because the outgoing signed sums vanish. Use generic directed chords pairing their actual incoming and outgoing slots. There is no need for either family to be embedded (individual chord intersections within one color do not affect the other color's algebraic pairing). Only finitely many touched strips and disks occur for each pair.

At the actual vertices the signed intersection of two chord systems is
\(\tfrac12\sum_{\nu<\eta}(x_\nu y_\eta-x_\eta y_\nu)\) on their full merged list of **individual** boundary slots, using zero coefficients for ports of the other color. For one chord of each color this follows by checking which of their two endpoint pairs alternate. With x-out at east, y-out at north, x-in at west and y-in at south, the two oriented tangents have positive intersection and the formula gives \(+1\); reversing either chord reverses both. Nonalternating endpoints give zero. Bilinearity gives the formula for both systems irrespective of their internal pairings. It uses the counterclockwise disk orientation and outward signs.

Group all individual ports into their named halfedge slots. Distinct-slot terms are precisely the displayed bilinear sums with aggregated outgoing coefficients \(X,Y\). For a single slot shared by both colors there is an extra term \(\pm\tfrac12 x_\nu y_\nu\), since the two colors are separated on that whole strip. Across the **two ends of the same actual strip**, their two port orders reverse in the two counterclockwise vertex charts (oriented ribbon attachment); both outward flow signs also reverse. Thus the extra products cancel exactly, including when the two ends are at the same vertex. This is a cancellation for each fixed deck translate of \(D\), not an assumed cancellation merely in augmentation. The remaining expression is integral since it is that actual geometric signed pairing. The starting place in the cyclic slot order is immaterial: moving one slot past the others has zero change by the two vanishing outgoing sums.

Finally a coefficient at vertex \(u\) of a first-color named slot pairs with a coefficient at vertex \(v\) of the second precisely for the translating deck element \(uv^{-1}\). Summing all actual matching vertices therefore gives the coefficient of that element in \(X_\nu Y_\eta^*\), with the orientation just checked. This proves (1) with exact noncommutative order. Since we represented the actual cellular chains by homotopic tracks in the oriented cover, adding a lifted face boundary does not alter the result. This also explains why the same-slot term cannot be individually neglected before the two physical endpoints are combined.

## 2. One-color equations directly in \(2g\) finite ring coefficients

Choose a native A presentation \(\alpha(x_i)=a_i,\alpha(y_i)=1\) with the named free A basis and actual complete A meridians, and choose A-first vertex words for the cellular comparison to the product of roses. The A-edge block of the comparison sends the \(x_i\)-coordinate to the single \(a_i\)-edge and sends \(y_i\) to zero in that block, including when the B-images of \(x_i\) are nontrivial. For a closed chain \(c\), the product image is a cycle and has the unique finite cap \(A(c)\) in the product of the two Cayley trees. Its A-edge coefficient is
\[
                   c_{x_i}=\sum_j A(c)_{ij}(1-b_j).
\]
The coefficients on the right are unique: in each copy of the B Cayley tree the positive edges from the vertices by \(b_j\) have oriented boundary \(b_j-1\), and the tree boundary gives a free left basis of the B augmentation ideal. Equivalently \(1-b_j\) give a free left \(R\)-basis of the extended \(I_B\) by tensoring with the A-factor. Recover these coefficients by finite B-tree flows for each A-coordinate of the finite chain. Write \(T_j(c_{x_i})\) for the resulting coefficient. This is an explicit linear coefficient extractor on the genuine cycle domain; it is not a commutative derivative of an unknown noncommutative word.

For an omitted cell \((i,j)\), take a supplied actual lift \(f\) at the first stage and let \(m_s\) be the signed left module coordinate of its image on each named edge relative to the chosen A-first vertex word. The exact kernel functional from the actual cap and vertex offsets is
\[
                   L(c)=T_j(c_{x_i})+\sum_s c_s m_s .
\]
Indeed an oriented missing square cap contributes its literal unit at that positive edge origin; a retained square contributes zero, and changing a vertex word contributes the indicated left-chain cochain. The actual surface relator ensures this vanishes on its domain boundaries, not just modulo augmentation.

Let \(s=j(o_f)\) be the given same-color obstruction in the skew part of \(R\), with \(j([u])=u-u^*\) in the [exact nonlinear formula](R309-exact-finite-class-two-adjustment-by-compact-cover-cycles.md). The full one-color class-two problem is **exactly**
\[
 \sum_s c_s(p_s-1)=0,\qquad
         s+L(c)^*-L(c)+
          \tfrac12\sum_{\nu<\eta}(X_\nu X_\eta^*-X_\eta X_\nu^*)=0 ,
                                                                  \tag{2}
\]
for \(2g\) finite ring coefficients \(c_s\). A candidate satisfying these can be converted to true finite compact cycles by running its directed integral flows in the actual lifted graph; (1) already accounts for all their deck contacts. Conversely every actual adjustment is represented by some such finite chains. Equality and integrality of a supplied solution are effective by exact finite group-ring arithmetic. This is a native-coordinate computation, not a bound on where the unknown coefficients may be supported or a formal infinite existence statement.

## 3. Actual strong-branch handle transfers

In the usual handle-by-handle native ribbon order, let \(P_i=\Phi(x_i)\), \(Q_i=\Phi(y_i)\), and
\[
                  t_i=c_{x_i}(1-P_i)+c_{y_i}(1-Q_i)
\]
be the sum of the four outgoing coefficients at that handle. The cross-handle part of (1) is exactly \(\tfrac12\sum_{i<j}(t_i u_j^*-t_j u_i^*)\) for two cycles with transfer lists \(t,u\); the remaining terms are the literal four-slot expressions within each handle. The closure condition is \(\sum_i t_i=0\).

In an actual strongly irreducible splitting every \([P_i,Q_i]\) is nontrivial: otherwise the actual separator around that native punctured torus bounds a disk in both handlebodies, giving a weak pair. Since \(Q_i\) has pure B image, this says the two B images do not commute. Hence they freely generate their rank-two subgroup (a two-generated noncyclic free subgroup plus Hopficity), so \(G_i=\langle P_i,Q_i\rangle\) is freely generated by that pair. For the actual halfedge data, the internal two-edge graph with positive steps \(P_i,Q_i\) is therefore a forest of Cayley trees on the actual cosets \(pG_i\). Its boundary determines the two handle coefficients **uniquely** from \(t_i\); the range is exactly the finite sums with zero total coefficient in each such coset. To recover an actual pair of coefficients, join the finitely many nonzero labels in each coset by their finite tree hull and read the integral edge flow: its value on a cut edge is the prescribed sum on one side. The sign is the displayed \(1-P_i\) or \(1-Q_i\) boundary orientation. Coset grouping and paths here are effective using the injective B projection of \(G_i\) (Stallings membership in the free B factor, then checking the actual other coordinate). In particular no nonzero chain is supported in just one such handle with zero transfer. This contrasts with the common-separator standard example and does not postulate a common separator in strong.

Formula (2) can thus also be posed in actual finite handle-transfers with their separate coset-zero conditions. Neither this parametrization nor the closure sum \(\sum t_i=0\) implies that an isotropic compact cycle with a genuine unit exists. In particular no extra stabilizing hyperbolic module coordinates may be treated as true compact cycles of the original surface.
