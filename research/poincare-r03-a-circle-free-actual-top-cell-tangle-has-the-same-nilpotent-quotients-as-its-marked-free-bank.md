# A circle-free actual top-cell tangle has the same nilpotent quotients as its marked free bank

Keep the actual canonical top-cell map of an integral homology-sphere Heegaard presentation. Supply one regular marked null extension whose genuine preimage tangle in the standard domain ball has no circle components, as in the [top-cell tangle criterion](poincare-r03-the-actual-top-cell-null-extension-recognizes-the-sphere-exactly-when-its-marked-tangle-exterior-is-a-handlebody.md). Let \(W\) be its actual exterior, \(G=\pi_1(W)\), and \(q:G\to F_g\) its genuine angularly marked exterior map to the original \(A\)-rose. Put \(\gamma_1 G=G,\ \gamma_{j+1}G=[G,\gamma_jG]\), and similarly for the free group. Then \(q\) is a split epimorphism, and the map it induces in every lower central degree is an isomorphism:
\[
             G/\gamma_jG\ \xrightarrow[\cong]{\ q_j\ }\ F_g/\gamma_jF_g
             \qquad(j\ge1).
\]
Moreover
\[
                  \ker q=\bigcap_{j\ge1}\gamma_jG .
\]
Thus every homomorphism from the actual tangle exterior group to a nilpotent group factors uniquely through this **same marked** \(q\). In particular finite nilpotent targets cannot distinguish elements in its kernel. For this supplied circle-free extension, \(W\) is a genuine handlebody if and only if \(G\) is residually nilpotent. This does not assert that an arbitrary extension lacks circles or that its group is residually nilpotent.

## 1. The exact meridional abelianization

In the genuine standard domain ball glue the \(g\) deleted products \(D^2\times I\) back to \(W\). Their common locus with \(W\) is the disjoint union of their \(g\) actual lateral annuli; all the product pieces are balls. Thicken collars for Mayer–Vietoris. Since \(H_2(D^3)=H_1(D^3)=0\), the map
\[
            H_1\!\left(\coprod_{i=1}^g(S^1\times I)_i;\mathbb Z\right)
                         \longrightarrow H_1(W;\mathbb Z)
\]
is an isomorphism. This gives the actual small tube meridians as an integral basis, not just the rank of \(H_1(W)\). There are no omitted torus pieces because the supplied regular extension has no closed components.

By the marked angular identification, the image of the meridian of strand \(j\) is, up to access conjugation and orientation, the true \(j\)-th relator in \(F_g\). Their exponent columns form a unimodular matrix: they are the actual exponent-sum presentation of \(H_1(Y)=0\) with \(g\) relations and \(g\) generators. It follows that \(q_*\) on \(H_1\) is an integral isomorphism. The stronger fact that \(q\) itself is onto comes separately from its restriction to the true outer boundary: there it is the actual \(A\)-bank map, which is onto \(F_g\). Choose a lift in \(G\) of each member of the actual free basis of \(F_g\). By freeness these choices define a homomorphism \(s:F_g\to G\) with \(q s=1\). No claim is made that any particular chosen lifts form an embedded geometric system.

## 2. Lower-central generation, the kernel, and the actual handlebody test

Here is the elementary generation fact needed for the section. In a nilpotent group \(N\), a subgroup \(J\) whose image is the whole abelianization equals \(N\). Prove this by induction on the nilpotence class. In the nonabelian case let \(C\) be the final lower central subgroup. It is central and contained in the commutator subgroup. The image of \(J\) in \(N/C\) still generates its abelianization, so the induction gives \(N=JC\). Commutators of elements of \(JC\) are commutators of elements of \(J\), whence \([N,N]\subseteq J\). Together with surjectivity onto abelianization this gives \(J=N\). This proof in fact needs no finite generation; here the groups in question are quotients of the finite-type tangle exterior group.

For \(j\ge2\), apply this to the image of \(s\) inside the nilpotent group \(G/\gamma_jG\). Its abelianization is exactly \(G/[G,G]\), and the image of \(s\) is onto it by the isomorphism of §1 and \(q s=1\). Thus \(s_j:F_g/\gamma_jF_g\to G/\gamma_jG\) is onto. Since \(q_js_j=1\), the maps are inverse isomorphisms; \(j=1\) is trivial. This directly proves the lower-central assertion without needing a comparison of aspherical models or moving any actual markings.

It follows from these isomorphisms that \(\ker q\subseteq\bigcap_j\gamma_jG\). For the reverse inclusion use residual nilpotence of the free group. Explicitly its Magnus expansion sends \(x_i\) to \(1+X_i\) in integer noncommuting formal power series. In a nontrivial reduced block word \(x_{i_1}^{e_1}\cdots x_{i_m}^{e_m}\), with adjacent indices distinct and every \(e_a\ne0\), the coefficient of \(X_{i_1}\cdots X_{i_m}\) is \(\prod_a e_a\ne0\). No block can supply two consecutive equal variables in this monomial, and its length forces one variable from each of the \(m\) blocks. Thus the expansion detects the word. Commutators between units of the form \(1+I^p\) and \(1+I^q\), with \(I\) the positive-degree ideal, belong to \(1+I^{p+q}\) by multiplying modulo \(I^{p+q}\). Hence the expansion sends \(\gamma_jF_g\) into \(1+I^j\), and their intersection is trivial. Applying \(q\) to the intersection for \(G\) proves the claimed kernel equality.

A homomorphism to a nilpotent target of class \(c\) kills \(\gamma_{c+1}G\), and therefore \(\ker q\), so the factorization through \(q\) is unique. Finally \(G\) is residually nilpotent exactly when its lower-central intersection is trivial, i.e. exactly when \(q\) is injective. The marked tangle criterion then supplies the actual handlebody \(W\) and its physical gluing to the known second ball with the same tubes; conversely such an actual \(W\) has \(q\) injective by that criterion. None of these lower-central isomorphisms proves the residual property itself. In particular adding more nilpotent quotient tests does not address that remaining question.
