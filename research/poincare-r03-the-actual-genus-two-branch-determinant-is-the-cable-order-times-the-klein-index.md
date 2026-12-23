# The actual genus-two branch determinant is the cable order times the Klein index

In the original genus-two one-twisted-bank situation of [the actual cable and Klein-cap chart](poincare-r03-genus-two-one-twisted-bank-gives-an-actual-marked-cable-and-klein-cap.md), keep the real cuff \(b\), actual odd opposite winding \(p\), actual opposite nonseparating meridian \(\delta\), the marked capped-Klein slope \((x^2)^r v^s\), and the actual branched double \(X\) from [the marked opposite-bank double](poincare-r03-one-actual-twisted-bank-determines-the-marked-opposite-bank-branched-double.md). Then
\[
                                  |H_1(X;\mathbb Z)|=p\,|s|.
\]
For \(r\ne0\), the named finite Klein-cap filling has group order \(4|rs|\). In the primitive case \(p=1\), its group order is the product of the absolute original surface-framing coefficient and the actual branched-double homology order. In that case the signed determinant of the actual symmetric reflection block is a negative unit square modulo \(2|r|\) when \(r\ne0\). These are necessary marked relations, independent of any classification of the original simply connected manifold or any forced choice of cap.

## 1. Two measurements of the same original reflection block

Choose a basis \(d,e\) for the original integral \(B\)-Lagrangian \(L_B\) using the actual disk \(\delta\) and a genuine meridian of the solid torus cut off by cutting \(B\) along that nonseparating disk. Take the latter rim off the two real spots before restoring. Orient \(d,e\) and the supplied \(b\) so \(\omega(b,d)=0\) and \(\omega(b,e)=p>0\). This is possible because the actual cuff lies on that cut torus with winding \(p\) and avoids the spots. Choose the \(\omega\)-dual basis of the original complementary \(L_A\), with \(\omega(a_i,d_j)=\delta_{ij}\), where \(d_1=d,d_2=e\). These are integral bases by the genuine Mayer–Vietoris splitting and the unimodular surface intersection form. In the resulting ordered \(L_A\oplus L_B\) coordinates the \(L_A\)-column of \([b]\) is \((0,p)^{\mathsf t}\). Its \(L_B\)-column is \(2w\) with \(w=(\alpha,\beta)^{\mathsf t}\) primitive, since under the actual isomorphism \(q_A:L_B\to H_1(A;\mathbb Z)\) the image of \(b\) is the genuine base boundary word \(x^2y^2\) and \(q_A(w)=\pm(1,1)\) in the original crosscap coordinates. The corresponding original \(q_A(d)=(a_1,a_2)\) of the cable chart gives
\[
                     |\beta|=|\det(q_A(d),q_A(w))|
                             =|a_1-a_2|=2|r|.
\]

The actual fibre reflection \(R=r_{A*}\) has block form \(\left(\begin{smallmatrix}-I&U\\0&I\end{smallmatrix}\right)\). In these symplectic coordinates anti-symplecticity on two vectors of \(L_B\) gives \(U^{\mathsf t}=U\). The reflection fixes the literal \(b\) pointwise, so the displayed true columns give \(Uw=(0,p)^{\mathsf t}\). This is an equality in the original lattice, not just an equality of slopes in a substitute torus.

There is an independent geometric way to determine \(U_{11}\). The real rim \(\delta\) and its image under the actual flip are carried by the true horizontal \(T\). On the capped orientation-double torus the real deck transformation acts by \(x^2\mapsto x^2,\ v\mapsto v^{-1}\), since it is represented by conjugation by the actual orientation-odd crosscap generator \(x\). Basing changes do not affect this abelian torus calculation. Thus the two actual slopes are \((r,s)\) and \((r,-s)\). Their original algebraic intersection is their capped-torus intersection up to orientation: the curves lie in the original horizontal interior, so capping its two real rims introduces no intersection. Consequently
\[
                         |U_{11}|=|\omega(d,Rd)|=2|rs|.
\]

## 2. The determinant, congruence and exact finite order

For \(r\ne0\), \(\beta\ne0\) and \(\gcd(\alpha,\beta)=1\). Write \(U=\left(\begin{smallmatrix}u&z\\z&w_0\end{smallmatrix}\right)\). From \(u\alpha+z\beta=0\) one gets \(u=\beta k,\ z=-\alpha k\) for an integer \(k\), and the second equation gives \(-\alpha^2 k+\beta w_0=p\). It follows that
\[
                      \det U=pk,\qquad
                   p\equiv-\alpha^2 k\pmod{\beta},\qquad |k|=|s|.
\]
The last equality uses the two actual measurements of \(U_{11}\) and \(|\beta|=2|r|\). By the genuine branched-double Mayer–Vietoris calculation its first homology has order \(|\det U|=p|s|\). If \(p=1\), then \(k=\det U\) and \(\alpha\) is a unit modulo \(2|r|\), so the signed \(\det U\) is congruent to \(-(\alpha^{-1})^2\) in that modulus. When \(r=0\), the physical gcd and actual primitive capped slope give \(p=1\), \(s=\pm1\). Now \(\beta=0,\alpha=\pm1\), and \(Uw=(0,1)^{\mathsf t}\) gives \(u=0,\ |z|=1\), so the same absolute determinant formula holds.

Finally for \(r\ne0\) the named Klein cap has presentation \(\langle x,v\mid xvx^{-1}=v^{-1},x^{2r}v^s=1\rangle\), with \(s\) odd and nonzero. The relations imply \(v^{2s}=1\). Equivalently this is \((C_{2|s|}\rtimes_{-1}\mathbb Z)/\langle x^{2r}v^s\rangle\), since adding the consequence \(v^{2s}=1\) changes no relation. The indicated element is central, because \(x^{2r}\) centralizes \(v\) and \(v^s=v^{-s}\) in this finite cyclic group. Its generated subgroup intersects the finite cyclic factor trivially, by projection onto the genuine infinite cyclic exponent of \(x\) before this quotient. The surviving cyclic kernel has order \(2|s|\) and its quotient has order \(2|r|\), proving the exact order \(4|rs|\). For \(p=1\) the original surface coefficient has absolute value \(4|r|\) by the true annular cable chart, and the determinant is \(|s|\), giving the product description.