# An actual tree-binding twist grid has a marked homology determinant and rigid root slices

Use [the actual tree-binding twist grid and its signed totals](poincare-r03-actual-tree-binding-multitwists-factor-through-signed-sums-and-short-affine-hyperplanes.md). Suppose a specified total tuple \(\mathbf t^0\) gives an integral homology sphere, and write \(T_j=t_j-t_j^0\). There is an explicit integral matrix \(F\) on the actual outer ports, read from the genuine restored core link of this one marked member, such that the exact criterion for another tuple to be an integral homology sphere is
\[
                  \left|\det\!\left(I-F\,\operatorname{diag}(m_j T_j)\right)\right|=1 .
\]
In particular on **any** single-coordinate slice fixing all other signed totals, a block of winding \(m_j\ge3\) allows at most one integral homology sphere total. At winding two a slice allows at most two, and their exact possibility is given below; the unit case can allow every integer total. These are homology criteria, not criteria for cyclicity or triviality of the original filled group.

## 1. Actual core-link coefficients and the full determinant

In the marked tuple \(\mathbf t^0\), each actual attached binding is a solid torus. Choose its genuine core \(K_j\) and regard all their exteriors as the one common marked \(N\): the deleted solid tori can be restored up to collars of their true outer ports. Orient each \(K_j\) so that its oriented meridian agrees with the positive-section marking \(\mu_j=\mu_j(t_j^0)\) of the circle-sum formula. Let \(\lambda_j\) be its preferred longitude, oriented along \(K_j\), on its true port. In an integral homology sphere this is the unique such lift that is null homologous in the exterior of \(K_j\) alone, so it uses no arbitrary framing of a drawn knot. The genuine oriented regular fibre has the unique form
\[
                f_j=b_j\mu_j+q_j\lambda_j,\qquad
                |q_j|=m_j,\quad \gcd(b_j,m_j)=1 .
\]
Here \(q_j\) retains the actual sign; the magnitude is the true meridian–fibre intersection. Primitivity of the actual fibre slope gives the coprimality.

The actual \([\mu_j]\) form a basis of \(H_1(N;\mathbb Z)\): Mayer–Vietoris for replacing the original genuine solid tori gives the isomorphism from their full boundary homology to \(H_1(N)\oplus\bigoplus_j H_1(V_j)\), and the meridian part is exactly the inverse image of the first summand. The coefficient of \([\mu_i]\) of a class in \(H_1(N)\) is its oriented linking with the actual \(K_i\) in the baseline homology sphere. Indeed it is the map to \(H_1\) of the single-core exterior, normalized by its genuine positively oriented meridian, equivalently intersection with a spanning oriented surface for \(K_i\). Hence \([\lambda_j]\) has coefficient zero on \([\mu_j]\) and \(\ell_{ij}=\operatorname{lk}(K_i,K_j)\) on \([\mu_i]\) for \(i\ne j\). Thus the actual fibre matrix, with columns in this meridian basis, is
\[
                         F_{jj}=b_j,\qquad F_{ij}=q_j\ell_{ij}\quad(i\ne j).
\]
The actual new meridians are \(\mu_j-m_j T_jf_j\) on these very same outer tori. Attaching the true solid tori kills precisely these classes in first homology: their core generators in the Mayer–Vietoris presentation are eliminated by any complementary slope per torus. Thus the actual abelianization of the new closed member is the cokernel of the displayed determinant matrix, and it is zero exactly when the absolute determinant is one. For closed oriented connected manifolds this is equivalent to the integral homology sphere condition by duality.

## 2. Rebase a single actual slice, rather than change its port

Fix the other totals and assume this slice has an integral homology sphere member, otherwise there is nothing to prove. Use that member as the baseline. Partially restore the other ports by their actual fixed solid tori. The remaining manifold is literally the genuine knot exterior of \(K_j\) in this baseline homology sphere, hence has first homology \(\mathbb Z[\mu_j]\). The same original physical torus and regular fibre remain, and \(\Delta(\mu_j,f_j)=m_j\) is unchanged by the rebasing. Its preferred longitude is the one for this actual knot exterior and \(b_j\) is now read in its genuine new meridian–longitude basis, not held from an unrelated slice.

In relative total \(T\), the filling kills \((1-m_j b_jT)[\mu_j]\). If \(m_j\ge2\), primitivity forces \(b_j\ne0\). The criterion is exactly \(m_j b_jT\in\{0,2\}\): when \(m_j\ge3\) it gives only \(T=0\); when \(m_j=2\), one additional total occurs exactly when \(|b_j|=1\), at \(T=1/b_j\). When \(m_j=1\) and \(b_j=0\), all \(T\) are homology spheres; when \(m_j=1\) and \(b_j\ne0\), besides \(0\) the only possible \(T\) is \(2/b_j\) when integral. No hyperbolicity of the partial restoration is required, and no finite global tuple count follows merely by applying these slice tests separately.
