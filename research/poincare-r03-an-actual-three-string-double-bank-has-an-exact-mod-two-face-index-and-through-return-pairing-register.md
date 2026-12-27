# An actual three-string double bank has an exact mod-two face-index and through-return pairing register

**R615 — portable marked parity, independent of mixed annulus occurrence.** Supply an actual genuine connected ordinary double \(N\to B\) of a known ball with exactly three actual disjoint proper branch strings and no closed branch components. Partition the actual lower boundary into two disks \(D_W,D_J\) on a common circle missing the branch, each containing precisely three actual endpoint marks. Write \(W,J\) for their true inverse once-punctured tori. Suppose \(N\) is an actual genus-two handlebody, as in the rational normal bank. Then over \(\mathbb F_2\), each actual face inclusion \(H_1(W)\to H_1(N)\) and \(H_1(J)\to H_1(N)\) has one of precisely two ranks, and the rank gives the exact literal endpoint pairing:

* rank two on both sides if and only if all three actual strings join one old \(W\) mark to one old \(J\) mark;
* rank one on both sides if and only if there is one actual return string with both endpoints in \(D_W\), one actual return string with both endpoints in \(D_J\), and a third actual through string joining opposite disks. The one-dimensional kernel on each face is exactly the mod-two doubled-chord class between the two actual endpoints of that face's return string.

In particular, whenever the supplied genuine integral face inclusion in \(H_1(N;\mathbb Z)=\mathbb Z^2\) has finite positive index, the index is odd precisely in the all-through row and even precisely in the return row. The same parity assertion holds on the other actual face whenever its index is finite, and in the all-through row both actual integral indices automatically are finite positive odd integers. These are statements about the actual branch endpoints in the given marking, not about homotopy or isotopy to a product tangle.

## Proof

Work over \(k=\mathbb F_2\). Triangulate the actual lower ball with the entire true branch-string subspace \(T\) and both real boundary disk faces among its subcomplexes; lift this to the actual branched double, subdividing its local half-rotation charts equivariantly if needed. The elementary genuine branched cellular transfer sequence is
\[
 0\longrightarrow C_\bullet(B,T;k)
   \xrightarrow{\operatorname{tr}} C_\bullet(N;k)
   \xrightarrow{q_*} C_\bullet(B;k)\longrightarrow 0.
\]
On a regular lower open cell the transfer sends it to the sum of its two true lifts, and branch cells have transfer zero, while the actual push sends each lift to the corresponding lower cell. The sequence is exact cellwise. Its boundary maps commute: the two regular lift contributions along a fixed branch face agree and cancel in characteristic two, as required for a relative lower chain. The same construction on the actual lower disks, with their actual sets \(P_W,P_J\) of three branch-mark vertices, gives the corresponding exact chain sequences for \(W,J\), with the **actual inclusion** maps of those sequences commuting.

Since the lower ball and the two lower disks are contractible, their absolute \(H_2,H_1\) vanish, and the transfer gives the actual isomorphisms
\[
 H_1(N;k)\cong H_1(B,T;k)
                 \cong \ker[H_0(T;k)\to H_0(B;k)],\qquad
 H_1(W;k)\cong H_1(D_W,P_W;k)
                 \cong \ker[H_0(P_W;k)\to H_0(D_W;k)].
\]
There is the identical actual \(J\)-isomorphism. The latter isomorphisms in each case are the genuine relative boundary maps. Their last groups are the even-sum subspaces of the three actual branch-component and of the three actual endpoint bases, respectively; all have dimension two. These identifications are natural for each marked disk inclusion. In particular the actual induced map from the face even-sum subspace to the lower global component even-sum subspace is exactly the linear map sending each actual endpoint basis vector to the basis vector of its own actual proper branch string. This follows by the natural maps on the two relative pairs and the just described cellular transfer, not a chosen algebraic isomorphism forgetting the endpoint identities.

For example the double of any genuine simple chord in \(D_W\) joining two distinct real marks, with its interior away from the other branchpoint, is one actual simple closed upper curve. Its chain is exactly the relative transfer of that chord, and the relative boundary vector is the sum of its two marked endpoint basis vectors. Thus these nonzero endpoint vectors give exactly the real doubled-chord homology classes in the above identification, even though different representatives of a chord may have different integral winding.

There are only the two stated patterns for the actual three proper branch components. If the three \(W\) endpoints lie on distinct branch strings then each of those strings has exactly one endpoint on \(W\), hence its other endpoint must be on \(J\). The map on the three endpoint bases is then a bijection of actual bases, so its restriction to their even-sum subspaces is an isomorphism, on each face. Otherwise two actual \(W\) endpoints belong to the same two-ended string, giving a return string there; the remaining \(W\) endpoint lies on a different through string (it has no other \(W\) endpoint available). The remaining two \(J\) endpoints then form its actual distinct third string returning on \(J\). On the \(W\) even-sum subspace the kernel is exactly the vector summing the two \(W\)-return endpoints, and the image has dimension one. The identical statement on \(J\) gives its actual return pair kernel. This exhausts the combinatorial possibilities since each supplied branch component is one proper interval with precisely two endpoints.

Finally the integral first-homology groups of the two genuine once-punctured tori and the actual handlebody are free of rank two. Their actual mod-two inclusion maps just computed are the reductions of those integral maps by ordinary coefficient naturality (no \(H_0\) torsion term). Thus a nonzero actual integral determinant is odd exactly when the mod-two rank is two. In the all-through row the mod-two determinant is nonzero so the integral determinant is certainly nonzero and odd. In the return row the actual determinant is divisible by two (possibly zero without the finite-index premise), and for the supplied finite-positive-index case its absolute value is the actual even index. This proves the exact marked parity assertions without claiming any geometric simplification of either pairing. \(\square\)
