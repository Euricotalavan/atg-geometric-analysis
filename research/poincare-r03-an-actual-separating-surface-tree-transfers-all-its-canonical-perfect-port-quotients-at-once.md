# An actual separating surface tree transfers all its canonical perfect port quotients at once

Let \(M\) be a closed oriented integral homology sphere. Cut it along a genuine finite disjoint system of embedded connected two-sided closed orientable surfaces. Keep the actual complementary blocks and the actual surface identifications. The incidence graph is a tree. For every actual block \(U_i\), each of its true ports has a canonical primitive meridian Lagrangian determined by the homology of the **whole** opposite branch at that port. Attach actual handlebodies with those meridian lattices, making a genuine integral homology sphere \(Z_i\). Let \(G_i\) be its marked quotient which makes the images of its true port groups **individually abelian**.

Then \(G_i\) is perfect and independent of the choices of actual handlebody markings with the specified lattices. The original actual group surjects onto their whole direct product:
\[
                              \pi_1(M)\twoheadrightarrow\prod_i G_i .
\]
Thus every \(G_i\) is trivial if the original \(M\) is simply connected, and the product is a genuine finite quotient if the original group is finite. Every actual cap \(\mathrm{SU}(2)\) representation with individually abelian port images transfers to the original. For genus-one or sphere ports the corresponding abelian condition is automatic. No port is assumed to inject, no arbitrary cap representation with nonabelian port images is transferred, and no cap or original sphere recognition is inferred. In particular the result applies to the real capped surface system of [the relative valued escape](poincare-r03-a-valued-meridian-escape-has-an-actual-relative-surface-cap-with-tree-incidence.md), even when integrally preferred caps are not incompressible.

## 1. The whole actual opposite branch determines each marked lattice

Collapsing the actual surface collars to edges and the complementary blocks to vertices induces a surjection on the fundamental group of the incidence graph; each graph loop lifts using real connecting paths inside its blocks. Since \(H_1(M;\mathbb Z)=0\), this connected graph has no cycle. At an actual block \(U=U_i\), cutting just its own boundary surfaces therefore leaves, on the other side of each actual port \(E\), one connected whole branch \(R_E\) with exactly that boundary component. The \(R_E\)'s are pairwise disjoint away from \(U\); cutting this star leaves the internal gluings of each \(R_E\) untouched. This is the genuine decomposition \(M=U\cup\bigsqcup_E R_E\) with connected collars on all real \(E\)'s.

All homology here is integral unless a field is displayed. Mayer–Vietoris and \(H_2(M)=H_1(M)=0\) give the actual signed isomorphism
\[
          \bigoplus_{E\subset\partial U} H_1(E)
             \ \xrightarrow{\ \cong\ }\
                    H_1(U)\oplus\bigoplus_{E\subset\partial U}H_1(R_E).
\]
Only the column of the actual \(E\) contributes to its branch row \(H_1(R_E)\); hence its actual boundary map is onto, and \(H_1(R_E)\) is free as a summand in this isomorphism. Put \(P_E=\ker(H_1(E)\to H_1(R_E))\). This is primitive. The half-lives–half-dies pairing from the exact sequence of the actual pair \((R_E,E)\) and Poincaré–Lefschetz duality makes \(P_E\otimes\mathbb Q\) a Lagrangian in the single real port's symplectic space. Thus \(P_E\) is an integral primitive Lagrangian (zero at a sphere port). The displayed Mayer–Vietoris isomorphism restricts to an isomorphism \(\bigoplus_E P_E\to H_1(U)\): the kernel of projection to all the branch rows is exactly the direct sum of their respective kernels. The sign convention on those rows does not change them.

Realize each \(P_E\) by the meridians of an actual handlebody \(V_E\) with its true attaching parametrization. A primitive integral Lagrangian extends to a symplectic basis of the port; mapping a standard meridian system to it is realized by a surface homeomorphism, using [Farb–Margalit, Theorem 6.4, printed p. 177 / physical PDF p. 187](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=187), and choosing the opposite boundary orientation for the actual filling. Genus zero uses the ordinary ball. In Mayer–Vietoris the map to \(H_1(V_E)\) is onto with kernel precisely \(P_E\). Consequently the genuine capped \(Z_i\) has \(H_1=H_1(U)/\sum_E P_E=0\); it is closed connected orientable and hence an integral homology sphere.

Use common base accesses through the real boundary collars at \(U\). In van Kampen on each actual \(E\)-attachment, the map to the handlebody group is onto, and its kernel is the normal closure of its genuine complete meridian system. Thus \(\pi_1(Z_i)\) is the quotient of \(\pi_1(U)\) by those real meridian words. After making each actual port image abelian, the added meridian relations are exactly its primitive homology lattice. Equivalently
\[
        G_i=\pi_1(U)\Big/
        \left\langle\!\left\langle
            j_E\bigl(\mathrm{ab}_E^{-1}(P_E)\bigr)
                    \ :\ E\subset\partial U
        \right\rangle\!\right\rangle ,
\]
where \(j_E\) is the true based boundary map and \(\mathrm{ab}_E\) denotes abelianization of that port group. This gives the asserted independence, up to the harmless effect of common based conjugation. No commutation between two *different* port images is added. Since \(\pi_1(Z_i)\) has zero abelianization, its quotient \(G_i\) is perfect.

## 2. Transfer one block, and separate every factor by actual commutators

For the one target \(U_i\), retain its natural surjection to \(G_i\). On the whole actual opposite branch \(R_E\), use the composite
\[
         \pi_1(R_E)\longrightarrow H_1(R_E)
                \ \cong\ H_1(E)/P_E
                \longrightarrow G_i ,
\]
where the middle identification is the inverse of the one from the actual port inclusion, and the last map is its actual abelian port image in \(G_i\). These homomorphisms agree with the true target map on the genuine boundary groups, using the actual gluing identifications. Take the base paths through the actual single collar between \(U_i\) and each \(R_E\). Van Kampen for this genuine star of submanifolds gives a homomorphism \(p_i:\pi_1(M)\to G_i\), onto because the target group maps onto. This step uses neither port \(\pi_1\)-injectivity nor a separate assignment to the internal pieces of the opposite branch.

Take the product of these actual homomorphisms, choosing one global basepoint and transporting the chosen local ones along actual paths. For a block \(U_i\) and any different target \(U_j\), the actual \(U_i\) lies within one whole branch opposite a port of \(U_j\). Its image under \(p_j\) is thus abelian (or conjugate to that abelian image from the access change). It follows that every actual commutator of two based loops of \(U_i\) dies on all factors except possibly \(i\). On the \(i\)-th factor the whole commutator subgroup of \(\pi_1(U_i)\) maps onto \([G_i,G_i]=G_i\), since the original block map is onto and \(G_i\) is perfect. Each individual whole factor is therefore in the product image supported only in that coordinate. These factor subgroups generate the whole finite direct product, proving the simultaneous surjection without an independent-set condition.

In the relative-surface application the actual caps and actual complement are used before computing these lattices. In contrast to killing the whole incident surface group on each side, this transfer retains its full allowed abelian port image, and a cap representation factors through \(G_i\) exactly when its own true port images are individually abelian.
