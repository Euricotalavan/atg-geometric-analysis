# Actual joint-minimum unlink disks have positive even branch contact inside every common intersection circle

## 1. Statement and precise minimum

Let \(K=K_1\cup K_2\subset S^3\) be an actual disjoint union of two marked two-component unlinks, separately, not necessarily an unlink as a four-component link. Write the two supplied actual spanning-disk systems as
\[
 E=E_1\sqcup E_2,\quad\partial E_s=K_{1,s};\qquad
 D=D_1\sqcup D_2,\quad\partial D_t=K_{2,t}.
\]
Each family is pairwise disjoint. Put the systems in smooth transverse position with each other, and with the opposite branch link, including their boundary collars. Minimize lexicographically, over such actual disk systems for these fixed four embedded circles, first
\[
 I(E,D)=\sum_s |E_s\cap K_2|+\sum_t |D_t\cap K_1|,
\]
then the number of closed components of \(E\cap D\). The second number is finite in this transverse position. Such an attained minimum exists since both numbers are nonnegative integers and the two disk systems exist. We do not replace the actual fixed four-component link, or assign arbitrary homotopy classes to the disks.

For every actual circle \(c\subset E_s\cap D_t\), let \(e\subset E_s\), \(d\subset D_t\) denote its two bounded subdisks. Then
\[
 |\,\operatorname{int} e\cap K_{2,u}\,|\equiv
 |\,\operatorname{int} d\cap K_{1,r}\,|\equiv0\pmod2
 \qquad(r,u=1,2),
\]
Moreover, each displayed count has signed intersection sum zero, when the disks and branch circles are oriented, and
\[
 |\,\operatorname{int}e\cap K_2\,|\ge2,\qquad
 |\,\operatorname{int}d\cap K_1\,|\ge2.
\]
In particular, on a disk with exactly three true opposite-branch contacts, every common intersection circle encloses exactly two contacts, both on the same opposite branch component and with opposite intersection signs. On a disk with exactly four or five contacts, a bounded subdisk of such a circle has either two or four contacts.

This is a statement about actual marked disk minima. It assumes no joint occurrence of any particular small contact tuple, and does not assert the circles themselves can all be eliminated.

## 2. Actual innermost replacement and parity

Because the two systems are transverse with their true boundary collars, \(E\cap D\) is a compact 1-manifold whose interval endpoints lie precisely on \(E\cap K_2\) or \(D\cap K_1\). Its circular components lie in the interiors of the respective disks. Different components do not intersect either on a given \(E_s\) or on a given \(D_t\), by pairwise disjointness of the other family.

Fix \(c\) and \(e\). An arc of \(E_s\cap D_u\) with an endpoint in \(\operatorname{int}e\) must stay inside \(\operatorname{int}e\), since it cannot cross \(c\). Its other endpoint therefore also lies on the genuine \(K_{2,u}\), not on \(\partial E_s\). Thus the number of \(K_{2,u}\) contacts in \(e\) is even, separately for each \(u\). The same argument on \(d\) proves the separate \(K_{1,r}\) parities. For the signed assertion orient each bounded subdisk by its boundary curve \(c\) (and reverse signs if the ambient disk uses the other orientation). The signed intersection sum of \(e\) with \(K_{2,u}\) is the linking number \(\operatorname{lk}(c,K_{2,u})\). But its actual other spanning subdisk \(d\) is disjoint from every \(K_{2,u}\), including \(K_{2,t}\), since it lies in the interior of \(D_t\). Hence this linking number is zero. Reversing the roles of the disks proves the analogous signed sum for \(d\).

Suppose now \(\operatorname{int} e\cap K_2=\varnothing\). Choose a circle \(c_0\) innermost among all intersections with the \(D\)-family inside \(e\), allowing \(c_0=c\). Let \(e_0\subset e\) be its bounded subdisk. No intersection arc can lie inside \(e_0\): it would have its endpoints on \(K_2\), forbidden by the supposed zero contacts. Thus \(\operatorname{int}e_0\) misses the entire \(D\)-family; it already misses the other \(E\)-disk, by disjointness of the \(E\)-family. The closed subdisk \(e_0\) is also disjoint from both branch links. The curve \(c_0\) lies inside one actual \(D_v\); write \(d_0\subset D_v\) for its bounded subdisk.

Replace \(d_0\) by a parallel copy of \(e_0\), using a thin rim collar to join to the unchanged \(D_v\setminus\operatorname{int}d_0\). More explicitly, in the transverse product collar of \(c_0\) choose the side normal to \(E_s\) occupied by the retained side of \(D_v\). This choice is continuous around the entire rim (both disks are two-sided and intersect transversely); push the interior of \(e_0\) to that side and smooth the annular joining strip within this collar. Away from the rim, compactness and the actual disjointness established above allow the push small enough that the substitute disk remains disjoint from all retained \(D\)-disks and both branch links. Near the rim use the local two-plane model to keep the rounded strip on that same side of \(E_s\). It adds no intersection with \(E_s\) or any other \(E\)-disk. This surgery produces one embedded disk with the original boundary \(K_{2,v}\), disjoint from the other \(D\)-disk, and changes neither member of the \(E\)-family. It creates no genuine branch contacts. 

If \(d_0\) contained any \(K_1\) contact, the first integer \(I(E,D)\) would strictly decrease. If it did not, the first integer stays constant and at least \(c_0\) disappears, with no new common intersection circles. In either case the lexicographic minimum is contradicted. Hence every actual \(e\) contains at least one contact; by the separate parities this means at least two. Interchanging \(E\) and \(D\) proves the same for \(d\). The low-contact consequences in §1 follow immediately.

No general elimination of positive-contact circles is inferred. In particular, an apparent bigon bounded by two such disks is not a branch-free replacement just because their boundary curve is null-homotopic on both spanning disks. The actual contact requirement is essential.