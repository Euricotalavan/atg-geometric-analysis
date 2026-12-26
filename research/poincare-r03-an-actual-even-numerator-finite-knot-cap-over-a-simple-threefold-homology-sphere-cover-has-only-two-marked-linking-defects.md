# An actual even-numerator finite knot cap over a simple threefold homology-sphere cover has only two marked linking defects

Supply the actual genuine simple irregular threefold knot cover Q→S³ with oriented integral homology sphere source Q, actual ramification and pseudobranch B,J and actual regular S3 closure N. Put k=lk_Q(B,J)/2∈Z and T=H_1(N;Z), as in the [actual even-cap Smith theorem](poincare-r03-every-actual-even-numerator-cap-of-a-simple-threefold-knot-cover-has-exact-regular-and-irregular-marked-smith-registers.md); no disk assumption on B or J. Suppose the actual base ordinary primitive p/q filling has finite fundamental group G, with p even. Write a=p/2,c=qk,d=a−3c. Then necessarily

\[
 a\ne0,\qquad d\in\{\pm1,\pm2\},\qquad
 \gcd(a,k)=1,\qquad T\text{ is cyclic},\qquad
 \gcd(a,|T|)=1.
\]

In particular the exact signed marked slope defect satisfies

\[
                        |p-6qk|\in\{2,4\}.
\]

If |d|=2, then a and c are both odd (hence k is odd and p≡2 mod4); the genuine regular degree-six ordinary cap cover has 2-Sylow fundamental group Q8, and G has 2-Sylow group Q16 (the generalized quaternion group of order 16). If |d|=1 and 4 divides p, G has cyclic 2-Sylow subgroup. For k=0 the only remaining even-numerator rows have |p|=2. These are **necessary** conditions only on an actual finite-group cap, not a realization claim.

## 1. The genuine finite manifold-cover Sylow restriction

The actual even-cap theorem gives an ordinary regular degree-six filling cover, with true group H normal in G and G/H=S3. Its actual H1 is the group in that theorem. In particular H is finite. More generally, if the fundamental group F of any actual closed connected oriented 3-manifold is finite, its actual finite universal cover is simply connected and compact; abelianization, universal coefficients and Poincaré duality give exactly integral sphere homology. The actual covering deck group preserves its lifted orientation. A finite triangulation of the original manifold lifts to free ZF cellular chain groups C_0,...,C_3 with exact sequence

\[
        0\to\mathbb Z\to C_3\to C_2\to C_1\to C_0\to\mathbb Z\to0,
\]

where both end modules are trivial by the oriented fundamental cycle and augmentation. Splicing and dimension shifting gives period dividing four in Tate cohomology, without recognizing the simply connected cover topologically. The same argument applies to the actual cover of any finite-index subgroup, or restrict these free modules to each subgroup. [Thomas–Wall, *The topological spherical space form problem I*, Proposition 1.2, printed p.102 / physical p.3](https://www.numdam.org/item/CM_1971__23_1_101_0.pdf#page=3) now applies purely algebraically: every Sylow subgroup is cyclic or generalized quaternion. The latter can occur only at prime two.

For the actual finite group F, the projection of any Sylow \(P_\ell\) onto the \(\ell\)-primary part of F_ab is onto. Indeed the quotient map onto this finite \(\ell\)-group sends a Sylow subgroup onto a Sylow subgroup of the quotient (the index is prime to \(\ell\), or use the normal kernel and the order formula). It factors through \((P_\ell)_{\rm ab}\). Thus each odd-primary part of F_ab must be cyclic, and its 2-primary part must be cyclic or a quotient of C2⊕C2, since a noncyclic generalized quaternion group has abelianization C2⊕C2. In particular its 2-primary part has generator rank at most two, and if noncyclic must have exponent two. These obstructions apply to both actual finite groups H and G, without any use of spherical geometrization.

## 2. Apply the actual integral cap register

The actual H_1(H) must be finite. The marked Smith theorem has positive free rank whenever a=0 or d=0, hence ad≠0. Put l=gcd(a,c)>0. Then

\[
 H_{\rm ab}\cong T\oplus C_l\oplus C_{|d|}\oplus C_{|ad|/l}.
\]

Here l divides both a and d. If any odd prime \(\ell\) divides d, it divides both |d| and |ad|/l (since l divides a), giving a noncyclic \(\ell\)-primary part. This contradicts the actual finite-group restriction. Hence |d| is a power of two (possibly 1), and l is a power of two as well. If l is even, a,d,l are all even and the three nontrivial Smith factors each have even order, so the actual 2-primary generator rank is at least three, also impossible. Therefore l=1; since gcd(a,q)=1 for this actual primitive even slope, l=gcd(a,k)=1.

If d is even, a,c have the same parity, so by l=1 both are odd. Let u=v_2(d)≥1. The actual 2-primary part of H_ab is precisely C_{2^u}⊕C_{2^u}, because T is odd and a is odd. It is noncyclic and therefore has exponent two by §1. Thus u=1 and |d|=2. When d is odd the already proved odd-prime exclusion gives |d|=1. This proves the two marked absolute slope defects. Since all odd-primary parts of H_ab are cyclic and T is odd, its actual direct summand T must itself be cyclic. The last Smith factor includes C_|a| at every odd prime dividing a, since l=1. If any such odd prime divided |T|, those actual two summands would violate cyclicity. Hence gcd(a,|T|)=1. If k=0, l=gcd(a,0)=|a|=1, so |p|=2 as asserted.

## 3. The exact quaternion restriction at defect two

Assume |d|=2. We have proved a,c odd and actual H_ab(2)=C2². The actual deck S3 module on H1(H;F2) is F2³/⟨(1,1,1)⟩ with its genuine permutation action: the matrix dI+cjj^T reduces to jj^T modulo two and T has odd order. Consequently an actual deck 3-cycle acts as a nonidentity order-three automorphism (for example the class of e_1 moves to e_2, distinct in this quotient), and this is the actual conjugation action of G/H on the abelian quotient of H, up to the inverse convention for deck actions.

Let P be an actual 2-Sylow subgroup of H. By §1 it cannot be cyclic because its abelianization maps onto H_ab(2)=C2². Therefore it is noncyclic generalized quaternion, and its natural map P_ab→H_ab(2) is an isomorphism (both have order four). The elementary Frattini argument gives G=H N_G(P): for each g∈G, gPg^−1 is a Sylow of H by normality of H, so some h∈H conjugates it back to P by Sylow conjugacy; then hg∈N_G(P). In particular N_G(P) surjects onto the actual quotient S3. Choose an element there mapping to a 3-cycle. Its conjugation automorphism of the actual P induces on P_ab the same nontrivial order-three action on H_ab(2), by naturality of the inclusion and its just-proved abelian quotient isomorphism.

For a generalized quaternion group of order 2^n, n≥4, its presentation is
\[
 \langle x,y\mid x^{2^{n-1}}=1,\quad y^2=x^{2^{n-2}},\quad
 yxy^{-1}=x^{-1}\rangle .
\]
The cyclic subgroup ⟨x⟩ of order at least eight is unique of that order, since every element outside it has order four. Every automorphism thus maps x to x^r with r odd and y to x^s y; conversely all such assignments preserve the listed relations and generate the group, hence are automorphisms. There are exactly \(2^{n-2}2^{n-1}\) such assignments. Its automorphism group is a 2-group and cannot induce an automorphism of order three on an Abelian quotient. The actual automorphism above rules out n≥4, so P=Q8. Since [G:H]=6, a 2-Sylow subgroup of the actual G has order 16 and contains a conjugate of P. It is not cyclic, and by §1 it is Q16. Finally if |d|=1 and 4|p, the actual knot-surgery homology of the base is C_|p|, whose 2-primary part contains an element of order at least four; a generalized quaternion Sylow could not surject onto it. Hence its 2-Sylow subgroup is cyclic. This completes the marked finite necessary register. □
