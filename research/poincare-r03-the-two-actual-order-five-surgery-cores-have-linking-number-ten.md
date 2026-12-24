# The two actual order-five surgery cores have linking number of magnitude ten

Use the fixed genuine hyperbolic \(V\) and explicit simultaneous filling family \(Y_{A,p}\) of the [true two-cusp construction](poincare-r03-one-actual-two-cusp-parent-realizes-hyperbolic-original-order-five-homology-spheres-with-a-fixed-cyclic-auxiliary.md). In **every** corresponding original integral homology sphere, the two actual added core knots have linking number of absolute value \(10\). This assertion does not require long slopes. The true alternate double filling is \(L(5,2)\#(S^1\times S^2)\) up to orientation, and the mixed filling retaining the actual original outer slope and using the alternate inner slope has \(H_1\cong\mathbb Z/20\). Nothing about the latter filling's homeomorphism type is asserted.

## 1. Two actual meridians and their determinant identities

Fix any admissible pair \((A_b,p)\). The original \(Y_{A_b,p}\) is an integral homology sphere, and removing actual solid-torus neighborhoods of the two filling cores gives the same \(V\). Orient the cores and use their true oriented meridian classes \(m_o,m_i\), represented by \(\alpha_{A_b},\lambda_{A_b,p}\) up to independent signs. When writing the slope transitions, choose these oriented representatives to be precisely the two vectors in the [marked slope law](poincare-r03-one-actual-two-cusp-order-five-parent-has-a-uniform-hyperbolicity-threshold-and-volume-law.md). The genuine two-link exterior in the integral homology sphere has \(H_1(V)=\mathbb Zm_o\oplus\mathbb Zm_i\). After selecting the corresponding core orientations, the preferred longitude of either component has image the signed mutual linking number \(L\) times the other component's meridian: compute coefficients by linking with each core, using zero linking with its own core. This is an integral meridian basis, not a rational pair of independent directions.

Let \(\sigma\) be the actual alternate outer slope and \(\ell\) the true meridian of the pre-auxiliary solid torus on the inner side. Their actual images in this basis have the form
\[
        [\sigma]=a m_o+\epsilon_o L m_i,\qquad
        [\ell]=b m_i+\epsilon_i p L m_o,\qquad
        \epsilon_o,\epsilon_i\in\{1,-1\}.
\]
Indeed the coefficient of the preferred longitude in a marked peripheral slope is its signed intersection with the corresponding true meridian. These intersection magnitudes are \(1\) on the outer cusp and \(|p|\) on the inner cusp by the exact physical slope law. This allows either of the older surface orientation conventions without changing the statement. Moreover \(|a|=5|p|\): killing \(m_i\) fills the actual inner cap, and the outer \(\sigma\)-filling then gives exactly the actual \(L(5,2)\# X_H\), with \(|H_1(X_H)|=|p|\).

At this fixed \(p\), all \(A=A_b+2j\), \(j\in\mathbb Z\), are actual constructions. Their precise peripheral classes are \(m_o+4\kappa j[\sigma]\) and \(m_i-pj[\ell]\), where \(\kappa\) is the fixed sign of the outer strip comparison. This uses the one true common \(V\), not identifications between abstract equal-order filled homology groups. Each being an original integral homology sphere, the two-column determinant has absolute value one. Its formula is
\[
  1+(4\kappa a-pb)j
       -4\kappa p\,\bigl(ab-\epsilon_o\epsilon_i pL^2\bigr)j^2 .
\]
A real polynomial with absolute value one at every integer is constant, and its constant is \(1\). The two coefficient equations give \(b=4\kappa a/p\), so \(|b|=20\), and \(ab=\epsilon_o\epsilon_i pL^2\). Thus \(L^2=100\), as claimed, without cancelling an unsigned winding or a framing.

## 2. Exact alternate fillings at the same marked cusps

Filling the original outer meridian \(m_o\) and the inner \(\ell\) kills \(m_o\) and \(b m_i\) in this actual exterior, so its first homology is \(\mathbb Z/20\). The argument started with an arbitrary admissible \((A_b,p)\), hence covers every actual outer slope of the explicit family. Equivalently its independence from \(A\) follows directly from the zero quadratic determinant, which says the images of the two alternate slopes are proportional.

For the physical double alternate, first attach the genuine \(\sigma\) plates to the exterior with the inner torus unfilled. The four true dividing disks cap the same interface \(S\) to its separating sphere, exactly as in the genuine old \(\sigma\)-decomposition. On the \(R\) side the cap is the actual \(L(5,2)\). The other side, with its capping ball restored but the inner torus retained, is the same actual pre-auxiliary \(C_0\cup_\Sigma C\); the original plate attachments took place at the outer torus, disjoint from the retained lower torus. The one-hit cancellation in the two-cusp construction identifies \(C_0\cup C\) with a solid torus whose genuine meridian is \(\ell\). Thus its \(\ell\)-fill is the meridian-to-meridian gluing \(S^1\times S^2\). Reassemble along the actual sphere to get \(V(\sigma,\ell)\cong L(5,2)\#(S^1\times S^2)\), respecting the physical two cusp labels during surgery.
