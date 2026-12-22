# Homological location of the class-two defect of a supplied first-stage lift

Omit any finite set \(\mathcal S\) of cross commutations from \(P=F_A\times F_B\), let \(E\to P\) be the resulting actual rose-subcomplex group and \(J\) its kernel. Write
\[
 E_1=E/[J,J],\qquad E_2=E/\gamma_3 J,\qquad
 M=J_{\rm ab}=\mathbb Z[P]^{\mathcal S},\qquad
 L=\gamma_2J/\gamma_3J=\Lambda^2 M .
\]
Use the relative cellular regular-module computation of [the simultaneous omitted-square note](R282-omitted-square-higher-lifts-and-common-cover-quadratic-adjustment.md) and the free kernel model. Then there is an integral splitting
\[
 H_2(E_1;\mathbb Z)\ \cong\ H_2(E;\mathbb Z)\ \oplus\ L_P,
\]
where \(H_2(E)\) is exactly the subgroup of **literal retained square tori**. The homological transgression for \(E_2\to E_1\) is the second projection, up to one commutator orientation sign. In particular if a full-onto marked \(\Phi:\Pi\to P\) has a supplied actual lift \(f:\Pi\to E_1\), then this lift admits a lift to \(E_2\) if and only if the fundamental class \(f_*[\Sigma]\) lies wholly in the indicated retained-torus summand. This reformulates the exact class-two test without asserting a choice of \(f\) that passes it.

## 1. The two summands

With the homological Lyndon–Hochschild–Serre sequence of \(1\to M\to E_1\to P\to1\), the second page is
\[
          E^2_{p,q}=H_p(P;H_q(M;\mathbb Z)).
\]
One may use the Serre homology sequence of \(K(M,1)\to K(E_1,1)\to K(P,1)\); the coefficient action is induced by actual conjugation. Since \(M\) is a free abelian group on the colored translates of the missing squares, \(H_q(M;\mathbb Z)=\Lambda^q M\) (also for an infinite basis, taking a filtered union of finite subtori in the classifying space). For \(q>0\) this is a free regular \(P\)-module, one copy for each \(P\)-orbit of finite subsets of \(q\) distinct **colored** positions. Indeed the stabilizer of a finite nonempty subset for left translation is trivial: stabilizing would make a power fix one position, and \(P\) is torsion-free. Order one representative subset in each orbit and transport the orientation freely. Hence every \(E^2_{p,q}\) with \(p>0,q>0\) vanishes. On \(q=0\) only \(p\le2\) occurs because the true product-of-roses classifying complex for \(P\) is two-dimensional.

The only differential that can affect total degree two is \(d_2:H_2(P)\to M_P\), from \((2,0)\) to \((0,1)\). It sends each omitted square torus class to its respective omitted commutator unit, with sign, and each retained torus to zero. This can be read by lifting the two torus generator loops: the obstruction to closing its single 2-cell is the missing commutator in the exact kernel, reduced in \(M_P\). The torus classes are an integral basis of \(H_2(P)\) by Künneth, and the omitted units are the integral basis of \(M_P=\mathbb Z^{\mathcal S}\), so the kernel is exactly the span of retained tori. The entry \(E^2_{0,2}=L_P\) survives unchanged: no outgoing differential can start there and the only possible incoming bidegrees are \((2,1)\) and \((3,0)\), both zero. The filtration therefore yields
\[
 0\longrightarrow L_P\longrightarrow H_2(E_1)
              \longrightarrow \langle\text{retained tori in }H_2(P)\rangle
              \longrightarrow0,
\]
with the left edge map induced by the inclusion of \(M\), factoring through coinvariants. For the right splitting, use the actual retained square tori of the Rose product subcomplex for \(E\) and map them into \(E_1\): their projections to \(P\) are the specified basis with the true marked coordinates, so this gives a genuine integral splitting.

These torus classes are all of \(H_2(E)\), if one uses this notation for the summand: the retained subcomplex is the two-dimensional Salvetti complex for the retained bipartite commutation graph. Its cubical vertex link has at most one edge for each ordered-sign pair of retained A/B directions, is bipartite and triangle-free, hence flag; the cubical link criterion makes its universal cover contractible. Its cellular 2-boundaries vanish by the commutator attaching words and it has no higher cells. Equivalently, surjectivity \(H_2(Y)\to H_2(\pi_1Y)\) and independent images in \(H_2(P)\) already suffice to identify this particular summand.

## 2. The next transgression is exactly the unwanted component

In \(1\to L\to E_2\to E_1\to1\), \(M\) acts trivially on \(L\), so the homology target \(H_0(E_1;L)\) is \(L_P\). The transgression vanishes on the retained-torus summand because those maps already come from actual \(E\) and hence lift to \(E_2\). On the other summand apply naturality to the restriction \(1\to L\to J/\gamma_3J\to M\to1\). Its \(H_2(M)=\Lambda^2M\) transgression maps the torus of two basis vectors to the commutator of their chosen lifts, which is exactly the same wedge class by the free class-two identification \(L=\Lambda^2M\). Thus it is the identity up to the orientation convention; factoring the target and edge injection through coinvariants proves the claimed projection.

Finally pull back the extension along \(f:\Pi\to E_1\): its class lies in \(H^2(\Pi;L)\cong L_P\) by orientable surface duality, since the action factors through the stipulated onto \(\Phi\). Evaluating it on the fundamental class is the same as evaluating the homological transgression on \(f_*[\Sigma]\). Concretely on the single surface relation, both are the class of the product of the chosen generator commutators in the kernel, modulo the deck action. It vanishes precisely if the pulled-back extension splits, i.e. if this **particular** \(f\) lifts one stage. Neither this decomposition nor regularity of the modules implies that a different \(f\) can be chosen with zero unwanted component.

## 3. Exact homological test at every action-retaining lower-central stage

For \(r\ge1\) put \(E_r=E/\gamma_{r+1}J\), \(J^{(r)}=J/\gamma_{r+1}J\), and \(L_{r+1}=\gamma_{r+1}J/\gamma_{r+2}J\). Here \(\gamma_1J=J\), so \(E_1,E_2\) agree with the previous notation. These are the lower-central stages of the FREE KERNEL, not the different relative filtration formed by iterated \([E,-]\). For every \(r\),
\[
 H_2(E_r;\mathbb Z)
   \ \cong\ H_2(E;\mathbb Z)\ \oplus\ (L_{r+1})_P,
 \tag{3.1}
\]
where the first factor is again the literal retained-torus image. The homological transgression of \(E_{r+1}\to E_r\) is exactly the second projection up to the one chosen commutator sign convention. A supplied marked surface lift at stage \(r\) (over actual jointly onto \(\Phi\)) extends to stage \(r+1\) iff its fundamental class lies wholly in that retained-torus summand.

Indeed \(H_1(J^{(r)})=M\) with the same actual regular \(P\)-action. The free presentation by the actual free group \(J\) gives the integral Hopf formula
\[
 H_2(J^{(r)})=\frac{\gamma_{r+1}J\cap[J,J]}{[J,\gamma_{r+1}J]}
              =L_{r+1}.
\]
This is natural with respect to conjugation by elements of \(E\), and inner elements of \(J\) act trivially on the right; thus the two \(P\)-actions match. In the LHS sequence for \(1\to J^{(r)}\to E_r\to P\to1\), regularity of \(M\) is all that is needed in positive homological degree: the terms \((1,1),(2,1)\) vanish, and \((3,0)\) is zero since \(P\) has the actual two-dimensional product-of-roses classifying space. These exhaust the potential incoming differentials to \(H_0(P;H_2(J^{(r)}))\). The outgoing \(d_2\) on \((2,0)\) is the same marked omitted-square map to \(M_P\), by naturality of \(E_r\to E_1\) and its isomorphism on the H1 of kernels. Thus the low-degree sequence yields exactly the extension with kernel \((L_{r+1})_P\) and quotient the retained torus lattice. Lifting those literal tori from \(E\) splits it, proving (3.1). This reasoning does not assume that the homology of a free nilpotent group in arbitrary degree is regular.

In \(1\to L_{r+1}\to E_{r+1}\to E_r\to1\), conjugation on the layer factors through \(P\) since commutating by \(J\) goes to \(\gamma_{r+2}J\). Restrict to \(1\to L_{r+1}\to J^{(r+1)}\to J^{(r)}\to1\). The homological five-term transgression \(H_2(J^{(r)})\to L_{r+1}\) is an isomorphism: both H1 groups are \(M\), the action of \(J^{(r)}\) on the layer is trivial, and the preceding map \(H_2(J^{(r+1)})\to H_2(J^{(r)})\) is zero by Hopf naturality applied to the identity of the free presentation group \(J\) and the inclusion \(\gamma_{r+2}J\subset\gamma_{r+1}J\). In these Hopf identifications the map is the relation-lifting map (up to the fixed sign): a word in \(\gamma_{r+1}J\) representing a relator at the old stage lifts to its same word in the kernel \(\gamma_{r+1}J/\gamma_{r+2}J\) at the next. This also follows by the cellular interpretation of transgression for the free presentation. Take \(P\)-coinvariants and use naturality with the restriction diagram to identify the transgression on the second summand of (3.1). It vanishes on the first summand because each retained torus already lifts all the way to \(E\).

Surface duality and the extension-class evaluation on the marked fundamental class now apply exactly as in §2, with coefficient action through actual onto \(P\). This is a complete criterion for EACH SPECIFIED stage lift. It supplies no sequence of simultaneously adjustable stage lifts in this action-retaining filtration and no implication that a compatible inverse-limit lift, if found, is discrete.
