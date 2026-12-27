# Every actual pure Conway star center kills its marked limb meridians modulo three

**R617 — an exact mod-three Lagrangian constraint from the genuine cap family.** Retain the actual pure canonical Conway star of [the real even-shift cap theorem](poincare-r03-the-actual-pure-conway-star-admits-all-even-meridian-shift-caps-as-knot-presentations-of-the-same-source.md), with \(m>0\) true torus ports and original true marked limb meridians and longitudes \((\mu_i,\lambda_i)\) on the actual central ordinary-double piece \(H_Y\). Then
\[
 \begin{gathered}
 b_1(H_Y;\mathbb Q)=m,\qquad
       \dim_{\mathbb F_3}H_1(H_Y;\mathbb F_3)=m+1,\\
 [\mu_i]=0\quad\text{in }H_1(H_Y;\mathbb F_3)\quad(1\le i\le m),\\
 [\lambda_1],\ldots,[\lambda_m]
 \text{ are a basis of the full boundary image in }H_1(H_Y;\mathbb F_3).
 \end{gathered}
\]
In particular the integral \(3\)-primary torsion of \(H_1(H_Y)\) is nontrivial cyclic, and every true \([\mu_i]\) is integrally divisible by three in \(H_1(H_Y)\). The actual central \(C_3\) character has kernel precisely that boundary image on mod-three homology. No Seifert or hyperbolic geometry hypothesis is needed for this calculation on the actual family.

## 1. The actual family imposes rank one for every parameter modulo three

Write \(F=\mathbb F_3\), \(V_3=H_1(H_Y;F)\), and \(W=\operatorname{im}[H_1(\partial H_Y;F)\to V_3]\). The boundary intersection form is the true direct sum of \(m\) oriented symplectic planes. Its kernel \(L\) under inclusion is Lagrangian, of dimension \(m\), and \(\dim W=m\). Indeed \(L\) is the image of the relative boundary map, identified by Poincaré–Lefschetz duality with the Poincaré dual of the restriction of \(H^1(H_Y;F)\); its dimension is the rank of inclusion by linear duality. The same identification shows it pairs trivially with the inclusion kernel, hence is isotropic. Rank-nullity on the \(2m\)-dimensional boundary now gives the result. The same argument over \(\mathbb Q\) gives boundary image dimension \(m\) there. Some actual cap filling (for example the genuine all-\(\lambda\) cap) has finite first homology, and its \(m\) slope relations therefore imply \(b_1(H_Y;\mathbb Q)=m\).

For every actual even-shift tuple, the actual ordinary double has one-dimensional mod-three homology by [the actual cyclic three-primary layer theorem](poincare-r03-an-actual-simple-threefold-integral-homology-sphere-source-with-finite-double-homology-has-cyclic-three-primary-profinite-layers-and-unique-monodromy.md). Genuine Mayer–Vietoris for the filled solid tori identifies this homology with the quotient of \(V_3\) by the span of the true classes \(\lambda_i+2k_i\mu_i\). Every tuple \(t_i=2k_i\bmod3\) occurs among these actual knot presentations. Thus \(\dim V_3\) is \(m\) or \(m+1\), and the vectors \(u_i+t_i v_i\) have rank \(\dim V_3-1\) for every tuple in \(F^m\), where \(u_i=[\lambda_i]\) and \(v_i=[\mu_i]\).

## 2. The marked meridian columns must vanish

First suppose \(\dim V_3=m\). In any basis of \(W=V_3\), the \(m\)-column determinant of \(u_i+t_i v_i\) vanishes at every tuple. Being separately affine, it is the zero polynomial: in each variable a degree-at-most-one polynomial vanishing at all three field elements has both coefficients zero, and induction gives the assertion in all variables. Hence every determinant selecting one of \(u_i,v_i\) per \(i\) vanishes.

There is nevertheless an independent such selection. For any subset \(I\) of the port indices, its boundary direct sum of symplectic planes has dimension \(2|I|\), in which the intersection with the isotropic kernel \(L\) has dimension at most \(|I|\). Thus the span of the two images \(u_i,v_i\) over \(i\in I\) has dimension at least \(|I|\). The independent selection follows by elementary induction: if some proper nonempty subset achieves equality, solve there first and quotient by its span, retaining the same rank condition for the other groups. If no such subset achieves equality, choose a nonzero vector in the first pair and quotient by its line. Every remaining nonempty subset formerly had rank at least one plus its size, so retains the condition. The base case is one nonzero vector in its pair. This contradicts the zero determinants, proving \(\dim V_3=m+1\).

Therefore every cap tuple has slope span \(W\), and at zero tuple the actual \(u_i\) form a basis. In this basis let the \(i\)-th column of \(A\) represent \(v_i\). Choose the directions of the genuine peripheral bases so the intersection pairing satisfies \(\langle\mu_i,\lambda_i\rangle=1\) in each component; sign changes do not alter the set of allowed parameters. The Lagrangian kernel is now spanned by the true classes \(\mu_i-\sum_j A_{ji}\lambda_j\), so isotropy says \(A_{ij}=A_{ji}\). The determinant
\[
                       \det\bigl(I+A\,\operatorname{diag}(t_i)\bigr)
\]
is nonzero for every actual residue tuple, and separately affine. With all other entries fixed, a nonconstant affine polynomial of one variable over a field has a root; hence every coefficient of one variable vanishes at all tuples of the others and is the zero polynomial by the preceding induction. Thus the determinant is identically one. Its linear coefficients \(A_{ii}\) vanish, and the coefficient of \(t_i t_j\) is \(A_{ii}A_{jj}-A_{ij}A_{ji}=-A_{ij}^2\); it vanishes only if \(A_{ij}=0\). Hence all true \(v_i\) vanish.

Integral reduction yields the asserted divisibility, since \(H_1(H_Y;F)=H_1(H_Y;\mathbb Z)/3H_1(H_Y;\mathbb Z)\) for this connected compact manifold. The rank difference of one gives exactly one nonzero cyclic factor in its \(3\)-primary finite torsion. Finally the genuine central character is onto and kills the entire actual boundary, since those boundary lifts all have degree one. Its mod-three kernel has dimension \(m\), hence equals the just-identified \(W\). \(\square\)
