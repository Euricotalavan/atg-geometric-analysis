# The actual separating-middle cycle has a unimodular port register and a three-splice branch

Keep the actual genus-three separating-middle [three-block zero-surgery cycle](poincare-r03-a-genus-three-separating-middle-has-an-actual-three-block-zero-surgery-cycle.md) in an integral homology sphere. Denote the actual cycle blocks by \(W_A,W_B,P\), and the three genuine interface tori by \(T,T_A,T_B\). The signed first-homology incidence map from the actual edge tori to the actual blocks is an integral isomorphism
\[
 \bigoplus_{E\in\{T,T_A,T_B\}} H_1(E;\mathbb Z)
 \ \longrightarrow\
 H_1(W_A;\mathbb Z)\oplus H_1(W_B;\mathbb Z)\oplus H_1(P;\mathbb Z).
\]
In particular \(H_1(P;\mathbb Z)\cong\mathbb Z^2\). This requires neither the representation hypothesis nor incompressibility in the closed surgery. If in each block the boundary-to-block map on one port has determinant zero, then the three genuine interfaces are actual **meridian–longitude splices** of three labelled algebraically split two-component link exteriors in integral homology spheres. No claim that any of those three ambient homology spheres is standard is made.

## 1. The actual integral incidence and paired determinants

For each \(H=A,B\), the genuine \(W_H=V_H[c]\) is obtained from a genus-two handlebody by attaching the actual separating \(c\)-handle. The attaching word vanishes on \(H_1(V_H)\), so \(H_1(W_H;\mathbb Z)=\mathbb Z^2\). The surface framing of the actual old \(c\) is zero since it is the boundary framing of its old spanning page, so \(H_1(M_0(c);\mathbb Z)=\mathbb Z\).

Apply Mayer--Vietoris using actual collars of the three disjoint interface tori. Its first-homology and zeroth-homology part has form
\[
 \bigoplus_E H_1(E)\ \xrightarrow{\delta}\
 \bigoplus_U H_1(U)\longrightarrow H_1(M_0(c))
 \longrightarrow
 \ker\!\left(\bigoplus_E H_0(E)\longrightarrow\bigoplus_U H_0(U)\right)
 \longrightarrow 0 .
\]
Every indicated block and interface is connected. The last kernel is exactly \(\mathbb Z\), the cycle of the physical graph (each edge has its two actual distinct endpoints). Thus the map from \(H_1(M_0(c))=\mathbb Z\) onto it is an isomorphism, and \(\delta\) is surjective. The near block \(P\) is connected, compact and oriented with two toral boundaries. Doubling, or Poincaré--Lefschetz duality, gives \(\chi(P)=\chi(\partial P)/2=0\); its two oriented boundary classes have just the one sum relation in \(H_2(P;\mathbb Q)\) by the pair sequence, so \(b_2(P)\ge1\) and \(b_1(P)=1+b_2(P)\ge2\). The edge source has rank six, while the target has rank at least \(2+2+2=6\). Hence the rank is exactly six and the kernel of the surjection is zero (a rank-zero subgroup of a finite-rank free abelian group is zero). The target is therefore torsion-free as well, proving the stated isomorphism and the exact rank of \(H_1(P)\).

For any one of the blocks \(U\), use integral symplectic bases on its two boundary tori with their own **induced boundary orientations**, and use any one integral basis on \(H_1(U)\). Write \(P_1,P_2\) for the resulting two square inclusion matrices. Over \(\mathbb Q\), the kernel of the boundary-to-block map is Lagrangian for the direct sum boundary intersection form, by the half-lives--half-dies pairing (equivalently use the pair connecting map and Poincaré--Lefschetz duality). The map is surjective here by projection of the actual incidence isomorphism. Consequently its two row covectors span an isotropic subspace for the dual boundary form. With \(J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)\), this says \(P_1JP_1^{\mathsf T}+P_2JP_2^{\mathsf T}=0\), where an overall sign from using the dual form cancels. Thus
\[
                             \det P_1=-\det P_2.
\]
Reversing the chosen basis of the block reverses both determinants. This in particular makes the zero condition on a block independent of which actual port was tested.

## 2. In the all-zero branch the three real matching matrices are splices

Suppose every block has that determinant zero. Each port map then has rank at most one. For a given block the two port images together generate \(H_1(U)=\mathbb Z^2\), by the actual incidence isomorphism. Thus neither rank is zero, and the images are independent rank-one subgroups whose direct sum is the whole integral group. In particular each image generator is primitive. At that block choose these two actual image generators as its homology basis, retaining which port produced which one.

After this choice, each edge \(E\) contributes exactly to the two image lines at its two physical endpoints and nowhere else. Regroup the six target coordinates by edges. The incidence matrix is now the direct sum of three integral two-by-two matrices, each an isomorphism because the whole incidence map is an isomorphism. On \(E\), each row is the primitive integral covector of the actual adjacent port map, up to the incidence sign. Its kernel is the primitive slope \(\lambda_{U,E}\) of that physical port. The two rows have determinant of absolute value one, so their primitive kernel slopes have geometric torus distance one. This follows by taking the integral quarter-turn of the row vectors in any single genuine oriented basis on \(E\); the signs do not matter to the unoriented slopes.

On each physical port of each block, fill along the **opposite block's kernel slope** on that same identified torus, now denoted \(\mu_{U,E}\). It goes to a primitive generator of the relevant rank-one line, because it meets the block's own kernel slope once. Filling its two ports along these two genuine slopes thus kills the two independent integral generators and gives a closed integral homology sphere. Keep the actual two filling cores in it. Their ordinary meridians are exactly the just-used slopes, and their preferred longitudes are the two old kernel slopes: each has zero image already in the full two-cusp block exterior, and meets the corresponding meridian once. Thus the actual two-component link is algebraically split; the two preferred longitudes have zero coefficients in both actual meridian coordinates. Drilling the same real cores recovers the marked block. Finally each original edge identifies each block's actual meridian with the other block's actual preferred longitude by construction. This is the claimed physical three-splice description, not just an abstract linking-form equivalence. No diffeomorphism of an individual block, or recognition of an auxiliary sphere via its group, is needed.