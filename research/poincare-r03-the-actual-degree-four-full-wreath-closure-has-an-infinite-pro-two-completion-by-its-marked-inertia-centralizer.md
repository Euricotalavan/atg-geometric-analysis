# The actual degree-four full wreath closure has an infinite pro-two completion by its marked inertia centralizer

**R577 — the remaining degree-four tower, using true inertia fixed circles rather than a presentation inequality.** Supply an actual normalized connected simple irregular threefold knot covering of the independently known sphere by an oriented integral homology sphere \(Q\), with actual disk-bounding ramification \(B\), genuine pseudobranch \(J\), actual original regular \(S_3\)-closure \(N\), and the actual full wreath closures \(Y_m\) of [the genuine wreath theorem](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md). The actual ordinary \(\pi_1(Y_4)\) has infinite pro-two completion, and indeed so does the actual \(\pi_1(Y_m)\) for every degree \(m\) divisible by four. Consequently, with [the genuine all-odd-divisor tower theorem](poincare-r03-every-actual-full-wreath-closure-with-an-odd-prime-dividing-its-degree-has-an-infinite-defining-prime-cover-tower.md), every actual \(Y_m\) with \(m\ge3\) has an infinite prime-power tower of genuine ordinary connected regular covers at some divisor prime of \(m\). No assumption of hyperbolicity, nonzero linking or simply connected source is made. There is no assertion for \(m=2\), and no claim that an arbitrary supplied closed manifold has such a tower.

## 1. The actual finite completion would bound the inertia centralizer in two independent ways

At genuine degree four the actual translation quotient is
\[
 V_4=\{(u_1,u_2,u_3)\in C_4^3:\ u_1+u_2+u_3=0\bmod2\},
 \qquad |V_4|=32.
\]
The three positively oriented actual inertia cores \(F_1,F_2,F_3\subset N\) have true local branching index four in \(Y_4\to N\); the actual positive meridians \(a_i\) project to, in a common reordered original coordinate basis,
\[
             v_1=(1,1,0),\quad v_2=(1,0,1),\quad v_3=(0,1,1).
\]
The actual orbifold group
\[
 \Gamma=\pi_1^{\rm orb}(N;F_1,F_2,F_3;4)
\]
has genuine ordinary manifold kernel \(\Pi=\pi_1(Y_4)\) of index \(32\). The actual \(a_i\) have exact order four by the real meridian-power laws and their images.

Suppose its pro-two completion \(G=\widehat\Gamma_2\) is finite. As in §1 of the genuine all-odd-divisor theorem, its actual quotient onto \(V_4\) has kernel \(K=\widehat\Pi_2\) by the normal finite two-power-index cofinality of the induced pro-two topology. In detail, a finite two-power-index normal subgroup of \(\Pi\) has a finite intersection of conjugates in \(\Gamma\), normal there and still of two-power index in \(\Pi\), and hence in \(\Gamma\). The kernel \(L\) of \(\Gamma\to G\) lies in \(\Pi\) and its pro-two completion is trivial by the identical cofinality for \(L\triangleleft\Pi\). The actual connected regular ordinary cover \(X\to Y_4\) with group \(L\) has \(H_1(X;\mathbb F_2)=0\) and is a mod-two homology three-sphere by orientability and duality. Its true composite orbifold cover of \((N;F_i;4)\) is regular with finite two-group \(G\), since \(L\triangleleft\Gamma\). The kernel \(K\) acts freely. Its full actual point stabilizers in \(G\) are cyclic of order four along the real lifted inertia circles and trivial elsewhere: the orbifold inertia maps inject into the actual finite \(V_4\), hence into \(G\), and the true normal disk local charts for this manifold cover give exactly those stabilizers. No sphere recognition is used.

Fix the actual positive meridian \(a_i\), and put \(x=a_i^2\), an involution in \(G\). It fixes pointwise its genuine lift of the \(i\)-th core, by its local rotation chart. All its fixed points in \(X\) are on entire actual core-lift circles, since every point stabilizer is one of the local cyclic core groups or trivial. The resulting nonempty fixed set is a finite disjoint union of circles. In a mod-two homology three-sphere an involution has at most one such component. One can use Smith's total Betti inequality; here is the direct fixed-tube proof for this genuine case. Let \(P=\langle x\rangle\), and use a sufficiently small actual \(P\)-invariant union of tubes of its fixed circles with equivariant radial retraction onto their pointwise fixed cores \(F\). On the complement and its boundary the \(P\)-action is free, so its Borel construction is equivalent to its ordinary compact three-dimensional quotient. Relative equivariant excision and the cohomology sequence thus identify \(H^s(X_P;\mathbb F_2)\) with \(H^s(F\times BP;\mathbb F_2)\) for \(s>3\). If there are \(c\) fixed circles the latter dimension is \(2c\), since the elementary cyclic resolution over \(\mathbb F_2\) gives one generator in each degree of \(H^*(BP;\mathbb F_2)\). The Borel spectral sequence of \(X\to X_P\to BP\) has only the two rows zero and three, each of dimension one in each base degree because the mod-two homology-sphere cohomology is trivial under \(P\). Consequently in any total degree its dimension is at most two. Therefore \(2c\le2\). This is the same actual fixed-tube Smith argument as in [the paired-link Smith bound, §2](poincare-r03-the-actual-paired-link-abelian-branched-covers-have-a-smith-rank-bound-and-at-most-two-active-ports-when-finite.md), but applied to this actual transient finite covering. It proves that \(\operatorname{Fix}(x)\) is the single genuine lifted core circle fixed by \(a_i\).

Any element centralizing \(x\) preserves that actual fixed circle setwise. Its setwise stabilizer in a genuine regular branched cover is the image of the true peripheral group of \(F_i\): on the ordinary exterior the connected lifted peripheral tori correspond to cosets of that peripheral image, and filling a genuine one of those tori gives exactly its one lifted core circle. These correspondences are equivariant for the actual deck group. Therefore
\[
  \text{image}_{V_4}\bigl(C_G(x)\bigr)
      \ \subseteq\ \text{image}_{V_4}\bigl(\pi_1(\partial\nu F_i)\bigr).
 \tag{1}
\]

We now compute the latter image with its true markings. The [actual integral inertia linking register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md) gives that each \(F_i\) is integrally nullhomologous in the genuine rational homology sphere \(N\), all pairwise linking integers are the same \(k=\operatorname{lk}_Q(B,J)/2\), and the actual preferred zero-self-linking longitude of \(F_i\) exists. In the integral exterior pair exact sequence the actual integer meridian lattice injects (the old \(H_2(N;\mathbb Z)=0\)), with quotient \(H_1(N;\mathbb Z)\). The preferred longitude maps to the class of \(F_i\) in \(N\), hence zero. Its unique meridian coefficients are its genuine integral linking numbers with the three cores, namely zero in its own coordinate and \(k\) in each other coordinate; this also follows by actual oriented spanning-chain intersections. As \(V_4\) is abelian, the actual image of that longitude is thus \(k(v_j+v_l)\) for the two other indices, up to a multiple of \(v_i\) if a different integral framing is used. But \(v_j+v_l=v_i+2e\), where \(e\) is the missing standard coordinate of \(v_i\). It follows that this genuine peripheral subgroup in \(V_4\) has order at most eight:
\[
                \langle v_i,k(v_j+v_l)\rangle
                       =\langle v_i,2k e\rangle ,
\]
with generators of orders four and at most two. This computation does not discard an old torsion contribution: the integral nullhomology of the actual \(F_i\) is precisely why there is none.

Since \(G\to V_4\) is onto, (1) gives
\[
             [G:C_G(x)]\ \ge\ [V_4:\text{image}(C_G(x))]
                             \ \ge\ 32/8=4.
 \tag{2}
\]
In the finite group \(G\), its actual involution \(x\) must consequently have at least four conjugates.

## 2. The free-kernel classification forces at most two conjugates of that involution

The finite two-group \(K\) acts freely on the actual mod-two homology sphere \(X\). It cannot contain \(C_2^2\): the Borel dimension formula for an elementary abelian group acting on a mod-prime homology sphere, including dimension \(-1\) for empty fixed sets ([Davis, Theorem 7, printed p.74 / physical p.80](https://people.math.osu.edu/davis.12/old_papers/MultiaxialActions.pdf#page=80)), would give \(4=0\) when this group and all its order-two subgroups have empty fixed sets. Hence a nontrivial \(K\) has a unique subgroup of order two (any other involution commutes with a central involution and would give \(C_2^2\)). By the classical theorem of Burnside ([*Theory of Groups of Finite Order*, 1911, Theorem VI, printed p.132 / physical p.163](https://people.math.rochester.edu/faculty/doug/otherpapers/burnside1911.pdf#page=163)), it is cyclic or generalized quaternion. The trivial case is allowed.

In every case there is a cyclic subgroup \(C\le K\) normal in \(G\) with
\[
                        C_K(C)=C .
 \tag{3}
\]
For cyclic \(K\) (also \(K=1\)), take \(C=K\). For generalized quaternion \(K\) of order \(2^a\), \(a\ge4\), the usual rotation subgroup of order \(2^{a-1}\) is characteristic: all elements outside it have order four, while the unique subgroup of order \(2^{a-1}\) generated by an element of that order is the rotation subgroup. Since \(K\triangleleft G\), it is normal in \(G\). For \(K=Q_8\), the actual two-group \(G\) acts by conjugation on its three order-four cyclic subgroups, so at least one of the three is fixed (the orbit sizes are powers of two and their sum is odd). Choose such a subgroup for \(C\); it is normal in \(G\). In both quaternion cases, an element outside the chosen index-two rotation subgroup inverts its generator, by the quaternion presentation. This inversion is nontrivial since that generator has order at least four. Hence its centralizer in \(K\) is exactly \(C\), proving (3), including the small quaternion case.

Every conjugate of \(x\) in the actual \(G\) is \(x c\) for some \(c\in K\), since \(G/K=V_4\) is abelian. The conjugation action of \(G\) on the genuine normal cyclic \(C\) has values in the abelian group \(\operatorname{Aut}(C)\). Consequently \(g x g^{-1}\) and \(x\) induce exactly the same automorphism of \(C\). Writing this conjugate as \(x c\) thus shows that \(c\) acts trivially by conjugation on \(C\). By (3) it follows that \(c\in C\).

If \(C=1\) there is only one such conjugate. Otherwise write \(C=C_{2^d}\), \(d\ge1\). The conjugation of \(x=a_i^2\) on \(C\) has exponent \(b\) equal to the square of the unit exponent of the actual \(a_i\). For \(d\ge2\), every odd unit square is \(1\bmod4\), so \(b+1\equiv2\bmod4\). For \(d=1\) there is only the identity automorphism. Since \(x^2=1\), the condition for \(x c\) to be an involution is
\[
                         (x c)^2=c^{b+1}=1 .
\]
There are at most two such \(c\in C\): for \(d\ge2\) the cyclic kernel has size \(\gcd(b+1,2^d)=2\), and for \(d=1\) the whole group has size two. Every actual conjugate must satisfy this equation. Thus \(x\) has at most two conjugates, contradicting (2). This contradiction uses the **order-four square root** of the actual meridian involution; it is not a claim about arbitrary order-two point stabilizers.

Therefore the actual \(\widehat\Gamma_2\) is infinite. The actual ordinary \(\Pi=\pi_1(Y_4)\) is its open-index-\(32\) subgroup after pro-two completion by the genuine cofinality above, and so \(\widehat\Pi_2\) is infinite.

## 3. The actual arbitrary-degree consequence

For any actual \(m\) divisible by four, its \(\Gamma_m=\pi_1^{\rm orb}(N;F_1,F_2,F_3;m)\) is the same genuine three-inertia exterior group with its actual meridian-\(m\)-power laws. There is therefore a true marked quotient \(\Gamma_m\to\Gamma\) obtained by imposing the meridian-fourth-power laws. The pro-two completion of \(\Gamma_m\) is infinite, by the result at genuine degree four. The actual \(\Pi_m=\pi_1(Y_m)\) has finite index in \(\Gamma_m\); its image closure in the latter infinite pro-two group has finite index by the finite union of actual cosets, hence is infinite. Thus it has finite two-group quotients of unbounded order, without asserting equality of induced topology at a possible non-two-power index. Intersecting its finitely many normal subgroups of bounded two-power index (finite generation of the compact manifold group) gives nested characteristic normal subgroups of unbounded two-power index. They produce genuine regular ordinary covers as claimed. Every integer \(m\ge3\) either has an odd prime divisor or is divisible by four. Combining with the separate all-odd-divisor theorem completes the asserted infinite prime-cover tower register at every such genuine degree. This neither proves a particular strict Golod–Shafarevich inequality in degree four nor recognizes the old source. \(\square\)
