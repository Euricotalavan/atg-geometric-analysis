# A persistent actual same-handed multitwist of integral homology spheres has zero framed linking matrix

Start with an actual genus-\(g\) Heegaard splitting of an oriented integral homology sphere \(Y_0=A\cup_\Sigma B_0\), and fix genuinely pairwise disjoint oriented essential circles \(\lambda_1,\ldots,\lambda_h\) on its true level. For integers \(k_i\ne0\), let \(Y_t\) have the same first bank and actual second-bank meridian system changed by
\[
                         \prod_{i=1}^h T_{\lambda_i}^{k_i t},\qquad t\ge0.
\]
Calibrate all \(T_{\lambda_i}\) to the **same handedness** on the oriented surface. Assume all \(k_i\) have the same sign; parallel circles may be retained, or combined before testing the sign after deleting zero rates. Then the following are equivalent:

1. Infinitely many actual \(Y_t\) are integral homology spheres.
2. All actual \(Y_t\) are integral homology spheres.
3. The actual link of the \(\lambda_i\) in \(Y_0\) has zero integral framed linking matrix, with the self-framings from the actual level.

This applies to the actual [affine-strip multitwist progression](poincare-r03-an-actual-affine-strip-ray-is-eventually-an-actual-multitwist-on-each-complete-progression.md) when it has an integral homology-sphere base and its true physical twist rates, calibrated to one ambient handedness, meet the sign requirement. It does not force these signs, assert a topological classification of any member, or conclude simple connectivity from zero linking.

## 1. Actual signed lattice and actual surface framings

Write \(L_A,L_B\) for the two actual meridian kernels in \(H_1(\Sigma;\mathbb Z)\) at \(t=0\). They are complementary integral Lagrangians, by Mayer–Vietoris and the integral homology-sphere hypothesis. Choose integral bases \(a_1,\ldots,a_g\) of \(L_A\) and \(b_1,\ldots,b_g\) of \(L_B\) with \(\langle a_i,b_j\rangle=\delta_{ij}\) for oriented intersection on the level. This is only an integral choice for computing homology; the \(b_i\) need not themselves be chosen as individual geometric disk rims. Write the actual \(i\)-th leading curve class as
\[
               [\lambda_i]=\sum_j U_{ji}a_j+\sum_j V_{ji}b_j ,
                    \qquad U,V\in\operatorname{Mat}_{g\times h}(\mathbb Z).
\]
The matrix \(G=U^{\mathsf T}V\) is symmetric, because the curves are disjoint on the real level and hence \(U^{\mathsf T}V-V^{\mathsf T}U=0\).

Moreover \(G\), up to one common orientation sign, is exactly the actual framed linking matrix in \(Y_0\). To see this integrally, for a fixed \(i\) take integer sums of actual meridian disks of \(A\) and \(B_0\), with boundary cycles realizing the two projections of \([\lambda_i]\), respectively. The difference between \(\lambda_i\) and those two actual boundary cycles is the boundary of an integral 2-chain in the level. Adding that chain to the disk sums gives an actual 2-chain bounding \(\lambda_i\) in \(Y_0\). Push \(\lambda_j\) into a short collar on the \(A\) side. It is disjoint from the level chain and the \(B_0\)-disk sum, and meets the product collar of the \(A\)-disk sum exactly in the oriented intersections with its boundary curves on the level. Thus its signed intersection with the bounding chain is \(\langle \sum_a U_{ai}a_a,\lambda_j\rangle=G_{ij}\) up to the common orientation sign. This computes ordinary linking for distinct circles. For \(j=i\), the collar push-off gives the same framing as the parallel push-off within the level: the two normal directions along the oriented curve differ by a constant quarter-rotation in its normal plane, hence give homotopic nonzero normal fields. Thus the diagonal is the true marked surface self-framing as well.

## 2. The same-handed determinant criterion

Put \(K=\operatorname{diag}(k_1,\ldots,k_h)\). The action on integral level homology of a geometric Dehn twist about an actual circle is the transvection with its signed intersection functional; it follows by following a transverse representative through the true twist annulus. Since the actual circles have zero pairwise intersection, the transvections have vanishing cross terms. Project the twisted meridian basis to \(H_1(A;\mathbb Z)\cong L_B\). Up to the one common choice of positive twist sign, the matrix is
\[
                        I_g+\epsilon\,t\, V K U^{\mathsf T},
                        \qquad \epsilon\in\{1,-1\}
\]
(the sign is fixed globally). The actual first homology of \(Y_t\) is the cokernel of this matrix, by the genuine handlebody attachment. Its determinant at zero is \(1\). If infinitely many \(Y_t\) are integral homology spheres, the determinant equals \(1\) or \(-1\) infinitely often and hence is the constant polynomial \(1\). Conversely a constant determinant \(1\) gives the homology-sphere condition at every parameter.

The identity \(\det(I+XY)=\det(I+YX)\) for rectangular matrices gives
\[
                \det(I_g+\epsilon\,t VKU^{\mathsf T})
                  =\det(I_h+\epsilon\,t KG).
\]
For example this identity follows by taking the determinant of the real block matrix with diagonal identity blocks and off-diagonal blocks \(X,-Y\), eliminating once in each block order. Constancy with value \(1\) is equivalent to \(KG\) being nilpotent, by its characteristic polynomial. Let \(S=\operatorname{diag}(\sqrt{|k_1|},\ldots,\sqrt{|k_h|})\). The same-handed hypothesis makes \(K=\eta S^2\) with a single \(\eta\in\{1,-1\}\), so the similarity
\[
                              S^{-1}KGS=\eta SGS
\]
exhibits \(KG\) as similar to a real symmetric matrix. A nilpotent real symmetric matrix is zero; hence \(KG=0\), and \(G=0\) since \(K\) is invertible. Conversely \(G=0\) gives the constant determinant \(1\), and even \((VKU^{\mathsf T})^2=0\). The integral framed linking calculation then gives all three equivalent conditions.

The sign hypothesis is a real algebraic restriction. For example the nonzero symmetric \(G=\left(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\right)\) and \(K=\operatorname{diag}(1,-1)\) already have \(KG\) nonzero nilpotent. This is just a matrix control on the inference; no realization of that example by a strong level or by an affine ray is used. Mixed-handed families are not ruled out by this same-handed argument.
