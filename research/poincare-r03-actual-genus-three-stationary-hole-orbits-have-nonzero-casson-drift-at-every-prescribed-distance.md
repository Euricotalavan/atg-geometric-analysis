# Actual genus-three stationary hole orbits have nonzero Casson drift at every prescribed distance

For every integer \(D\ge2\) there is an actual stationary genus-three orbit on the **same fixed** near bank and old full-image hole \(Y\cong S_{1,3}\) of the [prescribed-distance integral construction](poincare-r03-the-actual-genus-three-pants-stabilizer-gives-integral-homology-sphere-orbits-at-every-prescribed-distance.md). Its closed outputs are integral homology spheres with eventual **exact original distance \(D\)**, and the minimum opposite projection gap in this actual \(Y\) tends to infinity. One can choose the supported pseudo-Anosov so that the Casson invariant has nonzero linear drift on the actual whole orbit. On a tail the closed outputs are pairwise nonhomeomorphic even without orientations, and **each has infinite original fundamental group**. This is a construction of one orbit for each prescribed distance, not an assertion that every such orbit drifts, that the old genus-three splitting is minimal when \(D\) is small, or that there are any simply connected outputs.

## 1. A nonzero Seifert determinant on the actual one-handle page

Use the actual integral opposite attachment of the cited construction, where the old cuff lattice \(U\) is not contained in \(L_B\). Work in its true old integral symplectic basis as in the [actual pants stabilizer, §2](poincare-r03-an-actual-pants-stabilizer-gives-integral-homology-sphere-orbits-at-exact-genus-three-distance-three.md). Write \(H_1(\Sigma;\mathbb Z)=L_A\oplus R\), with \(L_A=\langle e_1,e_2,e_3\rangle\) the actual near meridian lattice, \(R=\langle f_1,f_2,f_3\rangle\), and \(\omega(e_i,f_j)=\delta_{ij}\). Here \(f_1,f_2\) are the two actual independent cuff classes, \(U=\langle f_1,f_2\rangle\), and \(e_3,f_3\) are the two physical classes of a once-holed torus strictly inside \(Y\), the old co-core and one-hit upper dual. The dual can be taken along the genuine upper self-handle and an arc in the planar side cut along the two vertical disk arcs, so it misses those physical old disk rims and cuffs. With \(L_A,L_B\) complementary, the actual \(L_B\) is the graph \((Cz,z)\) over \(R\), for a symmetric integral \(3\)-by-\(3\) matrix \(C\). Coordinates in \(R\) and \(L_A\) are paired in the indicated order.

There exist genuine \(u',v'\in U\) for which, writing \(z=f_3+v'\), one has
\[
                              d=u'{}^{\mathsf T}Cz\ne0 .
\]
Indeed \(U\not\subset L_B\) says \(Cu'\ne0\) for some \(u'\in U\), and the affine set \(f_3+U\) spans \(R\) over \(\mathbb Q\). For any integer \(n\), the true marked classes
\[
                           p=e_3+n u',\qquad q=z
\]
are realized as the two oriented generators of one genuine old embedded once-holed torus \(R_x\) in \(Y\). To see this geometrically, use the two independent core-to-cuff shifts of the earlier stabilizer theorem: band a real \(e_3\) core to each actual cuff parallel and use the paired twist to add its cuff class to \(f_3\); use the same construction with \(f_3\) to add a cuff class to \(e_3\). On \(U^\perp\) these operations fix \(U\), and their shifts add, so suitable powers give exactly these two columns. Apply that actual supported homeomorphism to the genuine original core torus to obtain \(R_x\). This selects a real subsurface without moving any bank or altering any old cuff.

Use the [actual Seifert form on the unchanged level, §1](poincare-r03-an-actual-stationary-full-image-hole-orbit-can-have-nonzero-linear-casson-drift.md). For \(u=(a,b),v=(c,f)\) in the fixed \(L_A\oplus R\) coordinates, its form, up to one overall orientation sign, is
\[
                   S(u,v)=\omega(u_A,v_B)=(a-Cb)^{\mathsf T}f.
\]
In fact \(u_A=(a-Cb,0)\) and \(v_B=(Cf,f)\) in the actual complementary \(A,B\) lattice decomposition. For the displayed true basis \(p,q\) of \(R_x\), the matrix, up to this common sign, is
\[
    \begin{pmatrix}
          -n^2 a_0 & 1-nd\\
          -nd & -b_0
    \end{pmatrix},
    \qquad a_0=u'{}^{\mathsf T}Cu',\quad b_0=z^{\mathsf T}Cz .
\]
Thus its determinant is \(n^2(a_0 b_0-d^2)+nd\), nonzero for at least one of \(n=1,2\) because \(d\ne0\). For that actual \(R_x\), its old separating rim \(x=\partial R_x\) is a real Seifert knot for each same-pairing integral attachment, and \(d_x=\Delta_x''(1)/2=\det S_x\ne0\), by the once-holed torus formula in the same reference.

## 2. Actual supported two-cuff iteration and the original groups

Choose a genuine boundary-fixed homeomorphism \(h\) of \(Y\) with \(d_Y(x,hx)\ge3\) and set \(y=hx\). Such an \(h\) exists by positive translation length of any relative pseudo-Anosov. The two real separating curves fill the old \(Y\); in particular every essential curve of \(Y\) meets their union. Their actual \(\phi=T_x^rT_y^{-1}\) with \(r=1\) or \(2\) is a supported pseudo-Anosov by Penner's criterion and has actual extension in Torelli, fixing every point off \(Y\). The actual old \(R_y=hR_x\) gives a similarly fixed \(d_y=\Delta_y''(1)/2\). Since \(d_x\ne0\), choose \(r\) so \(r d_x-d_y\ne0\).

Apply the actual collar surgery formula for separating twists from the cited Seifert form and Casson calculation. At each iteration of \(\phi\) the two intermediate true lattice pairs are still the same, so both ordinary Casson increments are fixed; the convention sign \(\epsilon\in\{1,-1\}\) is the same for the two positive annular twists. Consequently
\[
     \lambda_C(A\cup \phi^jB_0)
        =\lambda_C(A\cup B_0)+j\,\epsilon(r d_x-d_y).
\]
The actual old stationary distance and bounded-geodesic-image argument for the prescribed-distance construction applies to this very \(\phi\), giving eventual exact \(D\) and divergent minimum projection gap. The displayed nonconstant affine function has pairwise distinct absolute values on a tail, hence those actual outputs are pairwise nonhomeomorphic even after forgetting orientation. By the [actual finite-group Casson bound](poincare-r03-the-actual-finite-group-of-an-integral-homology-sphere-bounds-its-absolute-casson-invariant-by-one.md), every sufficiently late original group is infinite, since the absolute invariant eventually exceeds one. This last step needs no geometric recognition or a high-distance threshold.