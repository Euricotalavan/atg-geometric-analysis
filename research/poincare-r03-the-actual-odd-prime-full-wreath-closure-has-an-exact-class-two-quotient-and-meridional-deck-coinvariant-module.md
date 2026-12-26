# The actual odd-prime full wreath closure has an exact class-two quotient and meridional deck coinvariant module

**R577 — exact defining-prime module with the genuine all-three inertia marking.** Supply an actual normalized simple irregular threefold knot covering of the known sphere by an oriented integral homology sphere \(Q\), with actual disk-bounding ramification \(B\), pseudobranch \(J\), genuine original regular \(S_3\)-closure \(N\) and genuine normalized wreath closures \(Y_m\), as in [the actual wreath construction](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md). Let \(F_1,F_2,F_3\subset N\) be the three actual inertia circles, positively oriented by their degree-one maps to the original oriented branch knot. The [genuine integral inertia register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md) gives their integral nullhomology and common integer pair linking
\[
 k=\operatorname{lk}_N(F_i,F_j)=\operatorname{lk}_Q(B,J)/2\quad(i\ne j).
\]
Choose an **odd prime** \(p\nmid |H_1(N;\mathbb Z)|\). Here \(N\) is the genuine double branch of \(J\subset Q\), not the distinct double branch \(N/A_3\) of the known-sphere base knot. Its first homology is finite of odd order by that integral register. Write
\[
 \Gamma=\pi_1^{\mathrm{orb}}(N;F_1,F_2,F_3;p),\qquad
 \Pi=\pi_1(Y_p),\qquad V=V_p\cong\mathbb F_p^3 .
\]
The genuine branch quotient \(\Gamma\to V\) has ordinary manifold kernel \(\Pi\). Identify \(V\) with the *actual positive meridian basis* \(e_1,e_2,e_3\), not the initial wreath translation coordinate basis, and set
\[
 j=e_1+e_2+e_3,\qquad
 W=\langle(k\bmod p)e_i\wedge j:i=1,2,3\rangle\subset\Lambda^2 V,\qquad
 C=\Lambda^2 V/W.
\]

Then the universal exponent-\(p\), nilpotency-class-at-most-two quotient of the actual \(\Gamma\), over its genuine horizontal quotient \(V\), is
\[
 P=V\times C,\qquad
 (v,z)(v',z')=(v+v',\,z+z'+\tfrac12\pi(v\wedge v')),
 \tag{1}
\]
where \(\pi:\Lambda^2V\to C\) denotes projection and \(1/2\) is taken in \(\mathbb F_p\). Its derived subgroup is precisely \(C\), with the marked commutators of the actual positive meridians identified with the projected basis wedges. In particular the order of this finite quotient is \(p^6\) if \(p\mid k\) and \(p^4\) if \(p\nmid k\).

More strongly, for the **actual** deck action on the ordinary mod-\(p\) first homology of \(Y_p\), the canonical commutator quotient gives the exact coinvariants
\[
 H_1(Y_p;\mathbb F_p)_V\ \cong\
 \begin{cases}
    \Lambda^2 V,&p\mid k,\\
    \Lambda^2(V/\langle j\rangle),&p\nmid k .
 \end{cases}
 \tag{2}
\]
As a module for the actual quotient deck group \(G_p/V=S_3\), these are, respectively, the exterior square of the three-point permutation module and the one-dimensional sign module. These statements also hold at \(p=3\) if the stated old determinant hypothesis permits it; we make no semisimplicity assumption. Thus the actual \(\mathbb F_p[V]\)-module \(H_1(Y_p;\mathbb F_p)\) needs exactly three generators in the first row and exactly one in the second. In either row it is nonzero. This is an exact canonical quotient and module-generator count; it does not assert the full dimension of the module or prescribe occurrence of either row.

## 1. Genuine meridians and cohomology of the actual exterior

In the actual wreath chart the only \(V_p\)-isotropy over the three genuine inertia circles is the local meridian-square rotation of order \(p\). The genuine positive meridians have, in the original translation coordinates, the columns \((1,1,0),(1,0,1),(0,1,1)\), up to simultaneous reordering by the actual labels. Their integer determinant has absolute value two. Thus for odd \(p\) they form a basis of the actual translation group and give exactly the distinguished basis \(e_i\) above. The actual quotient \(Y_p\to N\) is the full degree-\(p^3\) regular branch with order \(p\) on these three real circles, by the local disk-power charts of the wreath theorem. Its genuine extension is
\[
 1\longrightarrow\Pi\longrightarrow\Gamma\longrightarrow V\longrightarrow1 .
 \tag{3}
\]
The positive meridian elements \(a_i\in\Gamma\) have exact order \(p\), since their \(p\)-th powers are true orbifold relators and their marked images have order \(p\). The ordinary compact exterior \(E=N-\operatorname{int}\nu(F_1\cup F_2\cup F_3)\) has \(\Gamma=\pi_1(E)/\langle\!\langle a_1^p,a_2^p,a_3^p\rangle\!\rangle\).

The old determinant guard makes \(N\) a mod-\(p\) homology sphere by orientable Poincare duality. The actual pair sequence and excision to the three oriented solid-torus pairs identify \(H_1(E;\mathbb F_p)\) with the three independent meridian generators. In degree three the fundamental class of \(N\) maps to the sum of the three relative fundamental classes of the actual tubes. Its cokernel identifies with \(H_2(E;\mathbb F_p)\), since \(H_2(N;\mathbb F_p)=0\). Consequently this second group is generated by the genuine three boundary tori, the sole relation being that their sum with coherent boundary orientations is zero. Passing to the orbifold group only adds the three meridian-\(p\)-power relations and does not affect its mod-\(p\) first homology. Thus \(H_1(\Gamma;\mathbb F_p)\to V\) is an isomorphism.

Use \(x_i\) for the genuine meridian coordinate classes of \(H^1(E;\mathbb F_p)\). On the \(i\)-th actual peripheral torus, its positive meridian has coordinate \(e_i\) and its zero-self-linking positive longitude \(l_i\) has coordinate \(k\sum_{r\ne i}e_r\), reducing \(k\) modulo \(p\). These longitudinal coefficients follow by intersection with genuine spanning chains of the nullhomologous cores; an integral framing shift adds a multiple of \(e_i\) and leaves the wedge below unchanged. Hence the class with coefficients in \(C\)
\[
 \omega=\sum_{r<s}\pi(e_r\wedge e_s)\,x_r\smile x_s \quad\in H^2(E;C)
 \tag{4}
\]
evaluates on the \(i\)-th oriented boundary torus as, up to its basis orientation sign,
\[
 \pi\left(e_i\wedge k\sum_{r\ne i}e_r\right)=\pi(k e_i\wedge j)=0.
\]
Indeed the evaluation of a cup of two degree-one classes on a torus is the determinant of their meridian-longitude evaluations. This supplies the sign convention without an arbitrary choice of torus orientation. It vanishes on all generators of \(H_2(E;\mathbb F_p)\). By universal coefficients over the field, \(\omega=0\).

For the actual \(G=\pi_1(E)\), the classifying map \(E\to K(G,1)\) induces an injection \(H^2(G;C)\to H^2(E;C)\): extend the actual connected CW exterior by attaching cells of dimensions at least three to kill the successive higher homotopy groups (the usual construction, [Hatcher, *Algebraic Topology*, §1.B, printed pp.89–90](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf#page=70)). The relative cochain groups through dimension two vanish. The map is an isomorphism in degree one and respects the cup products. Thus (4), viewed as the corresponding cup expression in the genuine group \(G\), also vanishes. This uses no asphericity assumption.

## 2. Exact maximal class-two quotient

For odd \(p\), (1) is an actual finite group: associativity is the bilinear cocycle identity; it has exponent dividing \(p\) because an alternating wedge vanishes on repeated multiples of one vector. Its central commutator law is
\[
 [(v,z),(v',z')]=(0,\pi(v\wedge v')) ,
\]
where we use \(aba^{-1}b^{-1}\). The group is a central extension of the horizontal \(V\) by \(C\). Pull its displayed section cocycle back along the actual coordinate map \(x=(x_1,x_2,x_3):G\to V\). In inhomogeneous group cochains it is
\[
 (g,h)\longmapsto \tfrac12\sum_{r<s}\pi(e_r\wedge e_s)
        [x_r(g)x_s(h)-x_s(g)x_r(h)] .
\]
By graded commutativity of the degree-one cup classes over \(\mathbb F_p\), its cohomology class is exactly (4). It is therefore a coboundary by §1 and there exists a group 1-cochain \(z:G\to C\) with
\[
 z(gh)=z(g)+z(h)+\tfrac12\pi(x(g)\wedge x(h)).
\]
Consequently \(g\mapsto(x(g),z(g))\) is a genuine homomorphism to \(P\) over its marked horizontal map. Its meridian images have horizontal coordinates \(e_i\), and their commutators generate \(C\). Hence the homomorphism is onto. As \(P\) has exponent dividing \(p\), the map factors through the actual \(\Gamma\). This proves existence of the true marked quotient, including the case \(p\mid k\), without imposing formal peripheral assignments on an unverified group presentation.

Conversely consider the maximal class-at-most-two, exponent-\(p\) quotient \(P_{\max}\) of \(\Gamma\), obtained by imposing all triple commutators and \(p\)-th powers. Its abelianization is exactly \(V\) with the above genuine meridian basis. In any such quotient every element is a product of powers of the three actual meridian images and an element of its central derived subgroup. The ordinary class-two commutator identities therefore give a surjection
\[
 \Lambda^2 V\longrightarrow[P_{\max},P_{\max}],\qquad
 e_i\wedge e_r\longmapsto[a_i,a_r].
\]
In the actual peripheral subgroup \(a_i\) commutes with \(l_i\). Since the latter has marked horizontal class \(k\sum_{r\ne i}e_r\) (up to its own coordinate), these three true relations kill every \(k e_i\wedge j\). This factors the commutator map through \(C\), so the order of \(P_{\max}\) is at most \(p^{3+\dim C}\). The surjection in the preceding paragraph exhibits a quotient (1) attaining that order, proving the claimed equality over the actual horizontal and commutator marks.

If \(k=0\) in \(\mathbb F_p\), then \(W=0\). Otherwise \(W\) is the image of \(V\to\Lambda^2 V,\ v\mapsto v\wedge j\). Its kernel is exactly the line \(\langle j\rangle\), since \(j\ne0\) over every prime field, including \(\mathbb F_3\). It has rank two. The standard wedge projection \(\Lambda^2V\to\Lambda^2(V/\langle j\rangle)\) has precisely \(W\) as kernel in this row, proving the order and the vector-space rows stated above.

## 3. Exact manifold homology coinvariant and deck module

For clarity the coinvariant assertion follows already from an elementary finite \(p\)-group argument, not an unproved assertion that all higher homology of a branch group is ordinary manifold homology. Let
\[
 R=[\Gamma,\Pi]\,\Pi^p,\qquad
 \bar\Gamma=\Gamma/R ,
\]
where \(\Pi^p\) denotes the subgroup generated by all actual \(p\)-th powers in \(\Pi\). This is a normal subgroup of \(\Gamma\) inside \(\Pi\). From (3) the central kernel of \(\bar\Gamma\to V\) is
\[
 \Pi/R=(\Pi/[\Pi,\Pi]\Pi^p)_V=H_1(Y_p;\mathbb F_p)_V.
\]
This equality uses genuine conjugation by the extension (3), which is the true ordinary deck action up to the immaterial inverse convention. The kernel is an elementary abelian finite \(p\)-group since \(Y_p\) is an actual closed compact manifold and its first homology is finitely generated. It is central by definition of \(R\). Thus \(\bar\Gamma\) is a finite \(p\)-group of class at most two.

The three true meridian elements generate this finite group: their mod-\(p\) images span its mod-\(p\) abelianization by the surjection from \(H_1(\Gamma;\mathbb F_p)\). Otherwise their generated subgroup would be contained in a maximal subgroup of the finite \(p\)-group, which is normal of index \(p\); the resulting nonzero character to \(C_p\) would vanish on that spanning set, a contradiction. Each of the meridian generators has \(p\)-th power one. Every commutator is central in the elementary abelian kernel, so it has \(p\)-th power one as well. The class-two identity for the \(p\)-th power of a product of two elements is the product of their \(p\)-th powers times a central commutator raised to \(\pm\binom p2\). For odd \(p\), this last power is one. Inducting over products of the above generators, \(\bar\Gamma\) has exponent dividing \(p\). Its abelianization is now elementary abelian and exactly \(V\), because \(H_1(\Gamma;\mathbb F_p)=V\) and \(\bar\Gamma\to V\) is the marked epimorphism. Its central kernel \(\Pi/R\) is therefore precisely its derived subgroup.

Every class-at-most-two, exponent-\(p\) quotient of \(\Gamma\) kills \(R\): its abelianization is a quotient of \(V\), so \(\Pi\) maps into its central derived subgroup, and the images there have exponent dividing \(p\). Conversely \(\bar\Gamma\) itself belongs to this class of quotients by the preceding paragraph. Thus \(\bar\Gamma=P_{\max}\) canonically as quotients of \(\Gamma\), and the marked commutator map of §2 establishes (2) exactly.

The actual \(G_p\)-action on this kernel quotient is the action induced by conjugation in the genuine \((S^3,K;2p)\) orbifold covering sequence. Different choices of representatives give the same action on the quotient module because conjugation by \(\Pi\) is trivial in its abelianization. The subgroup \(V\) acts trivially on its coinvariants, and the remaining ordinary deck group \(S_3\) permutes the three actual positively oriented inertia meridians in their abelianization; local conjugators and framing shifts do not alter those positive meridian classes. For a genuine positive meridian normally oriented by the actual degree-one core map to the downstairs knot, a deck transformation preserves both that core orientation and ambient orientation, so the meridian is not replaced by its inverse. The class-two commutator map above is natural under this action, because replacing either lift of a horizontal vector by a central element leaves the commutator unchanged. Its induced action is exactly permutation on \(V\), exterior square on \(\Lambda^2V\), and the quotient by the invariant \(W\). If \(k\ne0\) mod \(p\), its determinant on the two-dimensional quotient \(V/\langle j\rangle\) equals the determinant of the three-point permutation matrix, since it fixes the line \(\langle j\rangle\) pointwise. This is precisely sign, even when \(p=3\) (the determinant of a short exact invariant flag does not require a splitting). This proves the actual marked \(S_3\)-module assertion.

Finally put \(M=H_1(Y_p;\mathbb F_p)\) and let \(I\) be the augmentation ideal of the finite group algebra \(\mathbb F_p[V]\). The genuine coinvariant module is \(M/IM\). Since \(V\cong C_p^3\), the commuting generators of \(I\) are the three \(t_i-1\) with \((t_i-1)^p=0\); thus \(I^{3(p-1)+1}=0\). Any set of lifts of a basis of \(M/IM\) generates \(M\): if \(L\) is their module span, \(M/L=I(M/L)\), and iteration with the nilpotent ideal gives \(M/L=0\). Fewer elements cannot generate, because their coinvariant images could not span. This supplies the claimed exact minimal number of module generators. No assertion about the complete pro-\(p\) kernel or manifold recognition follows. \(\square\)
