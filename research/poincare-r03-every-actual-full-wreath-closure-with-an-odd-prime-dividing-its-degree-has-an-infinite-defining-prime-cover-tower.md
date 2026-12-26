# Every actual full wreath closure with an odd prime dividing its degree has an infinite defining-prime cover tower

**R577 — actual local inertia and finite \(p\)-group action argument, independent of the old determinant and pair linking.** Supply an actual normalized connected simple irregular threefold knot covering of the independently known sphere by an oriented integral homology sphere \(Q\), with actual disk-bounding ramification \(B\), actual pseudobranch \(J\) and genuine original regular closure \(N\). Let \(F_1,F_2,F_3\) denote its three genuine inertia circles and \(Y_m\) the actual full wreath closure of [the genuine cyclic-degree construction](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md), for any \(m\ge2\).

Then for **every odd prime** \(p\) dividing \(m\), the actual ordinary manifold group \(\pi_1(Y_m)\) has infinite pro-\(p\) completion. In particular \(Y_m\) has nested genuine connected regular ordinary covers of unbounded \(p\)-power degree. There is no guard on \(p\) from the old determinant, no guard on the integer pair linking, and no hyperbolicity or simply connected source assumption. Combined with [the determinant-free Golod–Shafarevich theorem](poincare-r03-every-actual-full-wreath-closure-whose-degree-does-not-divide-sixty-has-an-infinite-prime-cover-tower.md) at \(p=2\), every degree \(m\ge3\) except possibly \(m=4\) has an infinite pro-prime cover tower at some divisor prime of its degree. In the actual odd case this proof establishes infinitude; it does not assert a strictly Golod–Shafarevich presentation at the small primes, a particular Betti growth rate, or recognition of \(Q\).

## 1. The actual finite completion would yield a mod-prime homology sphere with cyclic isotropy

First take the actual degree \(m=p\), for odd \(p\). The genuine \(Y_p\to N\) has actual orbifold group extension
\[
  1\longrightarrow\Pi=\pi_1(Y_p)\longrightarrow
  \Gamma=\pi_1^{\rm orb}(N;F_1,F_2,F_3;p)
             \longrightarrow V=V_p\cong\mathbb F_p^3\longrightarrow1.
 \tag{1}
\]
Its three genuine positive inertia meridians \(a_1,a_2,a_3\) have order exactly \(p\) and their images in \(V\) form a basis: in the genuine translation coordinates they are \((1,1,0),(1,0,1),(0,1,1)\) up to reordering, with determinant of absolute value two. These are precisely the actual positive local inertia-square vectors in the wreath theorem. This computation has no mod-prime homology assumption on \(N\).

Suppose for contradiction that the pro-\(p\) completion \(G=\widehat\Gamma_p\) is finite. It has a surjection onto the actual \(V\); the dense map from \(\Gamma\) onto this finite completion is onto. Let \(K\) be its kernel over \(V\), and let \(L\) be the kernel of \(\Gamma\to G\), necessarily contained in \(\Pi\). The full pro-\(p\) topology of \(\Pi\) is that induced from \(\Gamma\), since it is normal of index \(p^3\) in (1): intersect finitely many conjugates by a \(\Gamma/\Pi\) transversal of any normal \(p\)-power-index subgroup of \(\Pi\). This is normal of \(p\)-power-index in \(\Gamma\), proving the cofinality. The closure of \(\Pi\) is precisely the finite kernel \(K\), and its full pro-\(p\) completion identifies with this kernel (the same true coset and cofinality argument as in the prime-scope tower theorem). The subgroup \(L\triangleleft\Pi\) also has normal finite \(p\)-power index in \(\Pi\), so its full pro-\(p\) completion injects into the completion of \(\Pi\) by the identical cofinality argument. Its image there is trivial by the definition of \(L\). Thus
\[
                         H_1(L;\mathbb F_p)=0.
\]

There is an actual connected compact ordinary regular cover \(X\to Y_p\) with manifold group \(L\) and deck group \(K\); the latter acts freely. Because \(L\triangleleft\Gamma\), the composite to the actual underlying \(N\) is the genuine regular manifold orbifold cover of the above \(\Gamma\)-orbifold, with full deck group \(G\). This can also be seen directly on the ordinary drilled exterior followed by its true disk-power completions. The actual local cyclic inertia subgroups of order \(p\) inject into \(G\), since they already inject into \(V\); every point stabilizer of this action is thus cyclic of order \(p\) on the true preimage cores or trivial off them. There are no other isotropy subgroups. The manifold \(X\) is closed, connected and oriented by the genuine manifold covering construction. Its vanishing first mod-\(p\) homology and orientable Poincare duality give that it is a mod-\(p\) homology three-sphere. We do not identify it with the standard sphere or assume its original fundamental group trivial.

Use the fixed-set dimension formula of Borel for an elementary abelian \(p\)-group \(A\) acting on a mod-\(p\) homology \(n\)-sphere,
\[
 n-r(A)=\sum_{\substack{A'\le A\\[A:A']=p}}(r(A')-r(A)),
 \tag{2}
\]
with \(r(H)\) the dimension of its fixed set, and \(r(H)=-1\) for an empty fixed set. This is the genuine global mod-prime sphere statement, not the local fixed-point formula: see [Davis, *Multiaxial Actions on Manifolds*, 1978, Theorem 7 (Borel's formula), printed p.74 / physical p.80](https://people.math.osu.edu/davis.12/old_papers/MultiaxialActions.pdf#page=80), explicitly including the finite elementary abelian case and the empty-set convention. It applies to our actual smooth finite deck action on the compact \(X\). In particular:
* A free elementary rank-two \(C_p^2\)-action on \(X\) is impossible: its own and every index-\(p\) subgroup's fixed sets are empty, so (2) would give \(4=0\).
* An elementary rank-three \(C_p^3\) subgroup of the actual \(G\)-action on \(X\) is impossible because all point stabilizers are cyclic. Such a subgroup and every one of its index-\(p\) (rank-two) subgroups fix no points, again giving \(4=0\).

The free actual \(p\)-group \(K\) contains no \(C_p^2\) by the first observation. It is cyclic (allowing the trivial group): every nontrivial finite \(p\)-group contains a central order-\(p\) subgroup; any distinct order-\(p\) subgroup would commute with that one and give a forbidden \(C_p^2\). A finite \(p\)-group with a unique subgroup of order \(p\), for odd \(p\), is cyclic, by [Burnside, *Theory of Groups of Finite Order*, second ed. 1911, Theorem V, printed p.131 / physical p.162](https://people.math.rochester.edu/faculty/doug/otherpapers/burnside1911.pdf#page=162). This uses only the genuine finite \(p\)-group action above, not spherical three-manifold classification.

## 2. Exact inertia commutator calculation in the finite completion

Thus the assumed finite group would have an extension
\[
                  1\longrightarrow K\cong C_{p^a}
                    \longrightarrow G\longrightarrow V\cong C_p^3
                    \longrightarrow1
 \tag{3}
\]
for some \(a\ge0\). Write \(a_i\) also for the images of its three actual meridian generators. They still have order \(p\). If \(K\) is trivial then \(G=C_p^3\) already contradicts (2).

For \(a\ge1\), let \(K_0=K[p]\) denote the unique subgroup of order \(p\) in \(K\). It is characteristic in \(K\), hence normal in \(G\), and central because the \(p\)-group \(G\) acts on \(C_p\) through the automorphism group of order \(p-1\). Each \(a_i\) acts by conjugation on \(K\) by an exponent \(b_i\) with \(b_i^p=1\bmod p^a\). If \(a=1\) then \(b_i=1\). If \(a\ge2\) then
\[
                           b_i=1+u_i p^{a-1}\pmod{p^a}.
 \tag{4}
\]
Indeed reduction mod \(p\) already gives \(b_i=1\) there since the multiplicative group has order \(p-1\). For a nonidentity such exponent write it as \(1+p^d u\), \(d\ge1\), \(p\nmid u\). The binomial theorem for odd \(p\) gives \(v_p((1+p^d u)^p-1)=d+1\): the linear term has valuation \(d+1\) whereas the others have strictly larger valuation. Therefore \(d+1\ge a\), which proves (4).

For every pair, the commutator \(c_{ir}=[a_i,a_r]\) lies in \(K\) by (3). The identity
\[
           [a_i^p,a_r]
                =\prod_{v=0}^{p-1} a_i^v c_{ir}a_i^{-v}
                =c_{ir}^{1+b_i+\cdots+b_i^{p-1}}
\]
holds with the order of the factors immaterial because they belong to the abelian \(K\); here \([x,y]=xyx^{-1}y^{-1}\). The left side is one. By (4), for odd \(p\),
\[
             1+b_i+\cdots+b_i^{p-1}
                    \equiv p+u_i p^{a-1}\tbinom p2
                    \equiv p\pmod{p^a}
\]
when \(a\ge2\); for \(a=1\) the same conclusion is immediate. Thus \(c_{ir}^p=1\), so every actual pair meridian commutator lies in the **central** \(K_0\).

It follows that the subgroup \(H=\langle a_1,a_2,a_3\rangle\) of the actual \(G\) has class at most two. Indeed the pair commutators are central, so all its commutators are generated by their powers by class-two collection. These central commutators have exponent dividing \(p\). The generators themselves have order \(p\); the class-two formula for the \(p\)-th power of a product, with the remaining commutator term of exponent \(\binom p2\), proves that every element of \(H\) has exponent dividing \(p\). Since the three actual meridian images form the basis of \(V\), \(H\to V\) is onto. Its kernel \(H\cap K\) is contained in \(K_0\) by the exponent condition, and hence is trivial or central cyclic of order \(p\).

If this kernel is trivial then \(H=C_p^3\). Otherwise the central extension \(H\to V\) has a commutator pairing \(\Lambda^2 V\to K_0=\mathbb F_p\), obtained by choosing lifts of its horizontal vectors. It is well-defined because the kernel is central, and alternating bilinear by class-two identities. An alternating scalar-valued form on the three-dimensional vector space \(V\) has rank zero or two: its skew-symmetric matrix has determinant zero over the odd field, and any nonzero off-diagonal entry gives a rank-two minor. It therefore has a radical line. That line together with any independent vector spans an isotropic plane (and any plane suffices in the zero-form case). The full preimage of this plane in the actual \(H\) is abelian, since the commutator vanishes on it; it has order \(p^3\) and exponent \(p\), so is a genuine \(C_p^3\) subgroup of \(G\). Both cases contradict the second Borel consequence in §1. The assumed finite pro-\(p\) completion of \(\Gamma\) is impossible.

By the true finite-index extension (1) the actual ordinary \(\Pi\) has infinite pro-\(p\) completion: it identifies with the open subgroup of index \(p^3\) of that infinite completion by the same cofinality. This proves the assertion at the genuine prime degree \(p\) itself, including \(p=3\) and \(p=5\).

## 3. Arbitrary actual degree divisible by the odd prime

For an actual \(m\) divisible by \(p\), its true orbifold group over \(N\) is
\[
          \Gamma_m=\pi_1^{\rm orb}(N;F_1,F_2,F_3;m).
\]
At each core the true local index in \(Y_m\to N\) is \(m\) by the actual order-\(m\) inertia-square chart. Thus this is the same genuine exterior group with its three \(m\)-th-power meridian relations. Since \(p\mid m\), killing the corresponding \(p\)-th powers gives a real marked quotient \(\Gamma_m\twoheadrightarrow\Gamma\) from §1. The just-proved infinite pro-\(p\) completion of \(\Gamma\) therefore forces the pro-\(p\) completion of \(\Gamma_m\) infinite. This argument only needs the true meridian quotients and does not assume the independent-coordinate translation register at even \(m\).

The actual ordinary \(\Pi_m=\pi_1(Y_m)\) is of finite index in \(\Gamma_m\) by its true finite wreath branch extension. Hence its image closure in the infinite pro-\(p\) completion of \(\Gamma_m\) has finite index (the images of finitely many cosets cover that closure as in the determinant-free Golod–Shafarevich theorem), and is infinite. Its dense ordinary image makes \(\Pi_m\) have finite \(p\)-group quotients of unbounded order. No equality of its induced pro-\(p\) topology is used here when the original index has other prime factors. Finite generation of the genuine compact manifold group gives nested characteristic \(p\)-power-index normal subgroups of unbounded index by intersecting all normal subgroups of bounded \(p\)-power index, as in the earlier tower theorem. These are the asserted actual connected regular ordinary covers. For \(m\ge3\) with no odd prime divisor, \(m\) is a power of two; all such degrees at least eight are already covered by the determinant-free strict presentation criterion. Only \(m=4\) remains outside the combined assertion in the range \(m\ge3\). \(\square\)
