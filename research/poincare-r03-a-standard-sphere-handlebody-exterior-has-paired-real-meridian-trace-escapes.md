# A standard-sphere handlebody exterior has paired real-meridian trace escapes

There is a genuine genus-two handlebody \(V\subset S^3\) whose actual exterior \(X\) is compact hyperbolic with totally geodesic genus-two boundary, and an actual based complete meridian pair \(e_1,e_2\), for which the actual binary register has an escaping rational representation family over a **two-sided compact real meridian arc**. At each small real \(t\ne0\) the prescribed meridian matrices are an irreducible tuple in \(\mathrm{SU}(2)\), tending to \((I,I)\), but a trace of one genuine exterior word has a simple pole. The compact involution provides a distinct conjugate escaping family over the exact same target; the genuine word has opposite nonzero imaginary leading coefficient there.

This gives a physical countercontrol to forbidding trace escapes merely by compact real target germs, an irreducible meridian tuple or genuine geodesic-boundary exterior geometry. It is consistent with [the compact real-place pairing theorem](poincare-r03-actual-meridian-escape-places-pair-over-every-compact-real-register-arc.md). The original is the given standard \(S^3\), not recognized from a group calculation. No distance-three original or relative splitting, dominance or generic finiteness of a whole representation component, or claimed actual placement of the detected Culler–Shalen surfaces is asserted.

## 1. The actual bridge drill preserves the split constituent group and its meridians

Take a genuine trefoil \(K_1\) and an unknot \(K_2\) in two disjoint balls of the standard sphere. Let \(V_i\) be their closed tube neighborhoods and \(Y=S^3\setminus\operatorname{int}(V_1\sqcup V_2)\). Thus \(Y\) is compact connected orientable with **two torus boundary components**. It can be reducible; that is not a restriction in [Myers, *Excellent 1-manifolds in compact 3-manifolds*, Theorem 1.1, physical PDF p. 2](https://openresearch.okstate.edu/bitstreams/b948a900-c087-4041-a3c5-8ccea8ee57fe/download#page=2). Take a genuine reference proper arc between the two torus boundaries crossing the split sphere once, with chosen endpoints away from the two actual meridian circles. The theorem replaces it by a properly embedded **excellent** arc \(\alpha\) homotopic relative to those endpoints. Indeed the sphere and projective-plane conditions there concern components of the *boundary of \(Y\)*, so are vacuous. The drilled exterior \(X=Y\setminus\operatorname{int}\nu(\alpha)\), with corners rounded, is irreducible, boundary-irreducible, atoroidal and acylindrical by excellence. Its sole boundary is the genus-two boundary of the genuine handlebody \(V=V_1\cup\nu(\alpha)\cup V_2\), two true solid tori joined along the ends of one true 1-handle. The excellent hyperbolization with totally geodesic boundary applies, as recorded for actual graph exteriors in [Kent–Souto §1, physical PDF p. 2](https://people.math.wisc.edu/~aekent2/Excellent%20Graphs.pdf#page=2). There are no torus cusps here, so this is the compact geodesic-boundary case.

Choose the actual meridians \(e_i\) as the boundaries of the old \(V_i\)-disks away from the bridge feet. They are a complete system in \(V\): cutting both old solid tori gives two balls with the single joining handle, hence a ball. Use based accesses along the genuine lateral bridge boundary and then short paths on the punctured \(V_i\)-boundaries to these circles. The true bridge co-core rim gives a 2-handle restoration from \(X\) to the **same** \(Y\): \(D^2\times I\) is added back along its \(\partial D^2\times I\), with its two end disks restoring the two torus holes. Thus \(\pi_1(X)\twoheadrightarrow\pi_1(Y)\). On this restoration the lateral bridge access becomes, up to the short chosen foot paths, the core of the genuine attaching cylinder. Because \(\alpha\) was homotopic relative to the two endpoints to the once-through reference arc, the common access between the restored tori is exactly the original split-sphere access up to based homotopy. Van Kampen across the actual split sphere gives
\[
 \pi_1(Y)=\langle x,y\mid x^2=y^3\rangle*\langle u\rangle,
 \qquad e_1\longmapsto xy^{-1},\quad e_2\longmapsto u
\]
with the indicated actual common framing and coherent old orientations. The first is the marked trefoil meridian [Frohman–Kania-Bartoszynska §2.2, physical PDF p. 6](https://ems.press/content/serial-article-files/36776#page=6); the second is the actual unknot meridian generating its solid-torus exterior. Changing the common basepoint gives a single conjugation. In particular the actual restoration of *both* original complete meridians is the known original sphere. No assumption that the split sphere meets the **excellent** arc only once is used; only its reference access class is needed.

## 2. The true compact arc and its simple escaping trace

Work on a punctured complex \(t\)-disc and fix a real rotation \(S=\left(\begin{smallmatrix}c&-s\\s&c\end{smallmatrix}\right)\) with \(c^2+s^2=1\) and \(cs\ne0\). Set
\[
 z=\frac{1+it}{1-it},\quad U_1=\operatorname{diag}(z,z^{-1}),\quad
 U_2=S U_1 S^{-1},\quad
 a=(z^{-1}-z)^{-1},\quad
 L=\begin{pmatrix}a&1\\-1-a^2&-a\end{pmatrix}.
\]
Define \(\rho_t(x)=L,\ \rho_t(y)=U_1^{-1}L,\ \rho_t(u)=U_2\) on the actual split constituent group. Both trefoil matrices have determinant one. Their traces are \(0,1\) respectively: for the second the diagonal sum is \((z^{-1}-z)a=1\). Cayley–Hamilton gives \(L^2=-I=(U_1^{-1}L)^3\); the genuine meridian \(xy^{-1}\) maps to \(U_1\). Pull this family back to the same actual \(X\). Both meridian matrices are unitary on both real rays and tend to \(I\). For small real \(t\ne0\) their eigenline pairs are the standard axes and their \(S\)-rotates, with no common line. In particular the target is a genuine irreducible compact based tuple in the sense of the real-place theorem.

Choose any actual based lift \(\widetilde x\in\pi_1(X)\) of the indicated trefoil generator, using the genuine restoration surjection and the same base access. For the word \(\widetilde x e_2\) the trace is
\[
 a((U_2)_{11}-(U_2)_{22})+(U_2)_{21}+(-1-a^2)(U_2)_{12}.
\]
Here \(a=i/(4t)+O(t)\), the last coefficient is \(1/(16t^2)+O(1)\), and \((U_2)_{12}=cs(z-z^{-1})=4ics\,t+O(t^3)\). The other displayed terms are bounded. Thus
\[
 \operatorname{tr}\rho_t(\widetilde x e_2)=\frac{ics}{4t}+O(1).
\]
The true pole is simple, not a divergence of raw conjugating matrices. The conjugate family \(\rho_t^\sigma=\sigma\circ\rho_{\bar t}\) is rational, has the same actual meridian target for every \(t\) by the equivariant Cayley formula, and has leading term \(-ics/(4t)\) on this same word. This explicitly distinguishes the two marked characters and their normalized graph places over \(0\). Each graph has the retained parameter as a local coordinate on its complete model, so the pair has equal unit ramification and odd individual pole orders; it is the total pair, not each order, that has even parity. These specified rational graphs are not claimed to be components of the entire fibre product.

The obstruction also occurs at the literal valued lattice level. On the trefoil factor in the basis \((v,Lv)\), \(v=(1,0)^T\), the matrices for \(x\) and the true meridian are
\[
 \begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
 \begin{pmatrix}z&-1\\0&z^{-1}\end{pmatrix}.
\]
This follows from \(U_1(Lv)=-v+z^{-1}Lv\). Their \(\mathbb C[[t]]\)-lattice is stable for that whole factor, because \(y=(xy^{-1})^{-1}x\). On reduction the actual meridian is nontrivial unipotent, with unique fixed line, while \(x\) moves that line; the factor residue is irreducible. In fact that stable lattice vertex is the unique fixed vertex of the trefoil factor, because any other fixed vertex would give a fixed first edge and invariant residue line. Thus the genuine meridian matrix reduces to \(I\) at the exterior register lattice but **not** at the trefoil factor lattice. This is a marked algebraic factor of the true restoration quotient, not an identification of an actual physical complementary block of \(X\).
