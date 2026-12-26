# An actual simple threefold homology-sphere source has an exact pronilpotent regular-closure register

**R574 — actual regular manifold covers of the supplied Hilden–Montesinos model.** Let \(Q\) be a supplied oriented integral homology sphere with a genuine connected simple irregular threefold knot branch over the independently known sphere. Keep its genuine regular degree-six closure \(N\), its genuine free \(C_3\)-quotient \(W\), and the actual three transposition deck actions. Write
\[
     \Gamma=\pi_1N,\qquad B=\pi_1W,\qquad
     T=H_1(N;\mathbb Z),\qquad E=H_1(W;\mathbb Z).
\]
They come with the genuine ordinary regular degree-three manifold-cover inclusion \(\Gamma\subset B\), not just an abstract extension. The [actual regular-closure arithmetic](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md) gives finite odd \(T,E\), a genuine index-three injection \(T\to E\), trivial true \(C_3\) action on \(T\), and the following \(3\)-primary possibilities:
\[
       T_{(3)}=C_{3^e},\qquad
       E_{(3)}=C_{3^{e+1}}\quad
       \text{or }(e=1,\ E_{(3)}=C_3^2).
\]
Here \(e=0\) denotes the trivial group. In the exceptional elementary group the actual linking form is hyperbolic with isotropic kernel line.

For **every prime \(\ell\ne3\)**, the genuine inclusion induces an isomorphism of pro-\(\ell\) completions
\[
                     \widehat{\Gamma}_{\ell}\ \cong\ \widehat B_{\ell}.
\]
More precisely, every actual regular finite \(\ell\)-group cover of \(N\) is the pullback of a unique corresponding regular finite \(\ell\)-group cover of \(W\), with the same labelled fibre group and an actual commuting free order-three action. For \(\ell=3\),
\[
                     \widehat{\Gamma}_3=T_{(3)},\qquad
                     \widehat B_3=E_{(3)}
\]
are finite abelian, with the genuine inclusion the indicated homology inclusion. At \(\ell=2\) both completions are trivial. Thus the inclusion on actual pronilpotent completions is injective of index three, with the only nonidentity coordinate in the quotient at the prime \(3\). No finiteness, residual nilpotence or recognition of either actual manifold fundamental group follows from these statements.

Also for any characteristic normal subgroup \(L\triangleleft\Gamma\) with finite quotient an \(\ell\)-group \(P=\Gamma/L\), \(\ell\ne3\), the full genuine composite orbifold covering has finite deck extension
\[
        \pi_1^{\rm orb}(S^3,K;2)/L
                    \ \cong\ (P\times C_3)\rtimes C_2 .
\]
The actual transposition acts by inversion on the indicated \(C_3\) and by an involution on \(P\) acting as minus identity on \(P/\Phi(P)\), where \(\Phi(P)\) is its Frattini subgroup. This describes the actual finite extension; it does not assert that the transposition is inversion on the whole nonabelian \(P\).

## 1. Exact finite prime-power extension and cofinal kernels

Fix a prime \(\ell\ne3\) and a genuine characteristic normal \(L\) with \(P=\Gamma/L\) a finite \(\ell\)-group. Since \(\Gamma\) is normal in the actual \(B\), \(L\) is normal in \(B\) and \(B/L\) has the exact sequence
\[
                1\longrightarrow P\longrightarrow B/L
                       \longrightarrow C_3\longrightarrow1 .
\]
By Cauchy's theorem for finite groups there is an element \(s\) of order three in \(B/L\), necessarily mapping to a generator of this actual deck-label quotient because the kernel is an \(\ell\)-group. Thus this extension is a semidirect product. Its action of \(s\) on \(P/\Phi(P)\) is trivial: the group \(P/\Phi(P)\) is an elementary abelian quotient of the genuine \(H_1(N;\mathbb F_\ell)\), on which the actual order-three deck transform is trivial by the regular-closure arithmetic. A choice of lift of \(s\) differing by an element of \(\Gamma\) changes this action only by an inner automorphism, itself trivial on that abelian elementary quotient.

For completeness, the relevant elementary finite \(\ell\)-group automorphism argument is as follows. Every maximal proper subgroup of a finite \(\ell\)-group is normal of index \(\ell\) (use the strict normalizer property of a proper subgroup of a finite \(\ell\)-group). Hence its Frattini subgroup, the intersection of those subgroups, is \(P^\ell[P,P]\): the latter is contained in every maximal subgroup, and the intersection of all kernels of nonzero linear maps from \(P/(P^\ell[P,P])\) to \(C_\ell\) is exactly \(P^\ell[P,P]\). A tuple lifting an ordered basis of the quotient generates the whole group, for otherwise it would be contained in a maximal subgroup. Let \(d=\dim_{\mathbb F_\ell}P/\Phi(P)\). The kernel of
\[
             \operatorname{Aut}(P)\longrightarrow
             \operatorname{Aut}(P/\Phi(P))
\]
acts freely on the set of the \(|\Phi(P)|^d\) tuples lifting one fixed ordered basis: fixing such a tuple fixes a generating set pointwise. Its order divides that \(\ell\)-power, so this automorphism kernel is itself an \(\ell\)-group. The argument includes the trivial \(P\) or \(d=0\) case. The automorphism of \(P\) induced by \(s\) has order dividing three and lies in that kernel. Consequently it is the identity, and
\[
                            B/L=P\times C_3 .
\]
The order-three complement is unique: in this direct product an element of order dividing three has trivial \(P\)-coordinate. Its identification with the specified original deck quotient is therefore canonical; no choice of a generator is needed.

Now consider **any** normal subgroup \(L_0\triangleleft\Gamma\) with finite \(\ell\)-group quotient, without assuming characteristic. The finitely generated actual closed-manifold group \(\Gamma\) has only finitely many homomorphisms into each finite group and only finitely many finite groups of any bounded order up to isomorphism (each can be specified by a finite multiplication table). Given \(|\Gamma/L_0|=\ell^n\), intersect the kernels of all homomorphisms of \(\Gamma\) to finite \(\ell\)-groups of order at most \(\ell^n\). This genuine subgroup \(L\) is characteristic, lies in \(L_0\), and has finite \(\ell\)-group quotient: it embeds that quotient in the finite direct product of the target \(\ell\)-groups. These characteristic kernels are thus cofinal among the genuine finite normal \(\ell\)-quotient kernels.

We have just proved \(B/L=(\Gamma/L)\times C_3\). The normal subgroup \(L_0/L\) of the first direct factor is therefore normal in this full direct product. Consequently \(L_0\) is normal in the actual \(B\), and
\[
                     B/L_0=(\Gamma/L_0)\times C_3
\]
with the same canonical labelled \(C_3\) complement. In particular the map from the actual \(\Gamma\) to its quotient \(P_0=\Gamma/L_0\) extends to the actual \(B\) by projecting this direct product to \(P_0\).

Every homomorphism \(\Gamma\to F\) to a finite \(\ell\)-group \(F\), not necessarily onto, therefore extends to a homomorphism \(B\to F\) by the just-proved direct product on its image. This extension is unique. Indeed for \(b\in B\) one has \(b^3\in\Gamma\), and the power map \(x\mapsto x^3\) is bijective on the finite \(\ell\)-group \(F\), with inverse the power given by an integer inverse of \(3\) modulo its exponent. Thus the value on \(b\) is uniquely determined by the known value on \(b^3\). Accordingly restriction from \(B\) to \(\Gamma\) is a natural bijection on every finite \(\ell\)-group representation set (with fixed target and exact element labels). Inverse limits of the actual finite \(\ell\)-quotients give the claimed pro-\(\ell\) isomorphism. Equivalently the cofinal direct-product maps above identify the compatible quotient systems, including their quotient homomorphisms.

## 2. Genuine manifold-cover and full labelled orbifold-cover meaning

Take the actual connected regular cover \(N_{L_0}\to N\) of a normal finite \(\ell\)-group quotient as above. The same genuine subgroup \(L_0\triangleleft B\) defines its composite actual regular cover of \(W\) with deck group \(B/L_0=P_0\times C_3\). The unique subgroup \(C_3\) acts on \(N_{L_0}\) freely because this is an ordinary manifold cover of the actual \(W\). It commutes with the true deck group \(P_0\) over \(N\) and projects to precisely the supplied order-three action on \(N\). Its actual quotient \(W_{P_0}=N_{L_0}/C_3\) is the ordinary regular finite \(\ell\)-group \(P_0\)-cover of \(W\) associated to the unique extended epimorphism. Taking the pullback of this cover along \(N\to W\) gives the original connected \(N_{L_0}\to N\): the corresponding subgroup is the intersection of its actual group kernel with \(\Gamma\), exactly \(L_0\). Conversely any actual regular finite \(\ell\)-group cover of \(W\) restricts to a connected cover of \(N\), since its \(\ell\)-group monodromy image of \(\Gamma\) has quotient a quotient of \(C_3\) and hence is already the whole image. This is the genuine marked topological correspondence, not an inference of geometry from an arbitrary finite extension.

For characteristic \(L\), let \(G=\pi_1^{\rm orb}(S^3,K;2)\) of the actual base. Its exact finite quotient by \(\Gamma\) is the supplied labelled \(S_3\); the genuine \(B\) is the index-two subgroup over \(A_3\). The characteristic \(L\) is normal in this actual \(G\), so \(B/L=P\times C_3\triangleleft G/L\). The unique order-three complement in \(B/L\) is characteristic within this direct product, since its elements are exactly those of order dividing three. Hence it is normal in \(G/L\). The actual base meridian has order two in \(G\) and projects to a transposition in \(S_3\), so its image \(t\) in \(G/L\) really has order two and splits the extension over \(B/L\). It acts on the unique \(C_3\) by inversion from the supplied \(S_3\) quotient. The normal \(P\) is also preserved under it, and the actual action on \(P/\Phi(P)\) is minus identity since this is a quotient of \(T/\ell T\), and the genuine transposition acts by minus identity on \(T\). This proves the stated genuine deck extension, with the true marked inertia element \(t\), while excluding any unproved assumption about its action on nonabelian elements of \(P\).

## 3. The exceptional prime is completely finite abelian

At \(\ell=3\), the actual earlier linking register makes \(T_{(3)}\) cyclic. Every finite \(3\)-group quotient of \(\Gamma\) then has cyclic Frattini quotient, since its elementary abelian quotient is a quotient of the actual \(T/3T\) of dimension at most one. The elementary generating-tuple argument of §1 shows such a finite \(3\)-group itself is cyclic (or trivial). Therefore every finite \(3\)-group image factors through the actual finite cyclic \(T_{(3)}\). That group itself is realized by the abelianization quotient. It follows that
\[
                              \widehat{\Gamma}_3=T_{(3)} .
\]

For any genuine finite \(3\)-group quotient \(R\) of \(B\), the image of \(\Gamma\) is a normal subgroup of order at most \(3^e\) by the preceding result, and the quotient by that image is a quotient of the genuine \(B/\Gamma=C_3\). Thus \(|R|\le3^{e+1}\). The actual abelianization quotient \(E_{(3)}\) has exactly this order. More precisely if \(R\) is any such finite quotient, take the joint image in \(R\times E_{(3)}\); it is again a finite \(3\)-group quotient of \(B\), of order at most \(3^{e+1}\), and projects onto \(E_{(3)}\) of that exact order. This projection is an isomorphism, so \(R\) factors through \(E_{(3)}\). Consequently the entire actual pro-three completion is \(E_{(3)}\). Under these natural identifications the true inclusion of the pro-three completions is the actual index-three homological inclusion from the original linking theorem. Similarly, for \(\ell=2\) the actual finite odd homology \(T,E\) gives zero elementary abelian two-primary quotient, forbidding any nontrivial finite two-group quotient by the same Frattini argument.

Finally the pronilpotent completion is the direct product of the pro-\(\ell\) completions over primes \(\ell\): every finite nilpotent group is the direct product of its Sylow groups, and homomorphisms to it split into the corresponding finite prime-group homomorphisms. The verified natural pro-\(\ell\) inclusions thus give exactly the claimed injection of index three at the pronilpotent level. This makes no assertion of faithfulness of either original group's map into that completion. \(\square\)
