# An actual affine projective cover has a small exact adjoint cycle matrix for the dense-character test

Keep a supplied complete actual affine strip power-word progression of oriented integral homology spheres and one fixed generating \(A_5\)-tuple on its genuine genus-\(g\) first-bank generators. Work on a residue modulo \(30\) where every actual relator passes the true projective tuple, so the regular 60-sheet cover \(\widehat Y_s\) exists with its fixed labels. Let \(\rho_s\) be the genuine binary lift of the projective action, unique for these marks by the [actual projective-cover rigidity theorem](poincare-r03-actual-projective-cover-rigidity-turns-casson-growth-into-dense-su2-representations.md).

There is an exact affine \((3g-3)\times3g\) matrix over \(\mathbb Q(\sqrt5)\) whose cokernel, over \(\mathbb R\), is dual to the genuine \(H^1(Y_s;\operatorname{ad}\rho_s)\). Thus an actual full-row-rank sample of this small matrix proves that the corresponding binary character is transverse for all but finitely many parameters on the residue, with at most \(3g-3\) possible parameter exceptions. This can succeed even if the full actual 60-sheet cover has nonzero rational first homology. It is a fixed-tuple rigidity test, not a claim that all tuples pass or that failure precludes a dense representation.

## 1. Genuine equivariant chains and their exact small dimensions

Use \(F=A_5\), the standard rotation group of the icosahedron, and \(K=\mathbb Q(\sqrt5)\). The three-dimensional standard rotation module \(V_K\) is defined over \(K\). For example use the actual icosahedron with vertices the cyclic coordinate permutations of \((0,\pm1,\pm(1+\sqrt5)/2)\). A rotation preserving this set sends a basis of three independent vertices to three other such vertices, so its matrix entries lie in \(K\). Its invariant Euclidean inner product gives a nondegenerate \(F\)-equivariant identification with its dual. It has no common fixed vector: all orientation-preserving rotations around one common nonzero vector would be in one abelian circle, whereas \(F\) is nonabelian. Over \(\mathbb R\) it is the actual adjoint action of the full binary lift, with the central sign acting trivially.

Use the fixed right-action cover graph of the [actual affine cycle-matrix theorem](poincare-r03-a-fixed-finite-cover-of-an-actual-affine-strip-ray-has-an-exact-affine-integral-cycle-matrix.md). Its vertices and every family of oriented generator lifts are marked by \(F\); the deck action is left multiplication, commuting with the right label paths. The true 2-cell lifts are likewise marked by their start sheets for each given oriented actual relator. Their boundary is the actual lifted signed chain from that sheet, so the corresponding differential is equivariant: left translation simply relabels every sheet in that chain. The \(0,1,2\) representations over \(K\) are respectively \(K[F]\), \(K[F]^g\), \(K[F]^g\), with these actual deck actions, independent of the parameter. The \(1\)-cycle space \(Z_1\) is fixed too, because the tuple fixes the full generator graph. In the preceding theorem's real nontree cycle coordinates, the 2-cell boundary matrix from \(C_2\) to \(Z_1\) is affine in the residue parameter; the genuine deck action on these same coordinates is fixed.

For any \(F\)-representation \(U\), taking invariants is implemented over \(K\) by the exact projector \(60^{-1}\sum_{h\in F}h\). It is an exact functor, since a lift of a fixed element through an equivariant surjection can be averaged. Tensor with \(V_K\) using the diagonal \(F\)-action. For a regular summand \((K[F]\otimes V_K)^F\) has dimension \(3\): the invariant corresponding to \(v\) is \(\sum_h[h]\otimes(hv)\), and the identity coefficient determines all other coefficients. Since the cover graph is connected, there is an exact sequence
\[
    0\longrightarrow Z_1\longrightarrow C_1
       \longrightarrow C_0\longrightarrow K\longrightarrow0
\]
with its actual augmentation and trivial action on the last term. After tensoring and taking invariants the last space is zero because \(V_K^F=0\). Therefore
\[
        \dim_K(Z_1\otimes V_K)^F=3g-3,\qquad
        \dim_K(C_2\otimes V_K)^F=3g.
\]
Choose bases of these two fixed actual invariant spaces once, for example by column reduction on their exact Reynolds projectors. Restrict the genuine affine boundary map tensored with the identity to them. Its matrix in those bases is affine over \(K\) and has the claimed size; no averaging of the actual surgery parameters or of the relator words was made.

## 2. The true cohomology and the finite sample test

Exactness of tensoring and of invariants identifies the actual cokernel with
\[
                    \bigl(H_1(\widehat Y_s;K)\otimes_K V_K\bigr)^F .
\]
Real extension commutes with these kernels, images and finite projections. Duality of degree-one homology and cohomology over a field, and the self-duality of the actual adjoint module, identify the real dual of this fixed space with
\[
      \bigl(H^1(\widehat Y_s;\mathbb R)\otimes_{\mathbb R}
                                   \mathfrak{su}(2)\bigr)^F .
\]
The dual of the invariant subspace is the invariant dual here: restriction has inverse by composing with the same averaging projection. In the displayed dual cochains the action is the deck action on cochains and the stated adjoint action. The cochain descent of the actual regular cover in the projective-cover rigidity theorem identifies this space with \(H^1(Y_s;\operatorname{ad}\rho_s)\). In particular we have not equated an arbitrary nonzero cover Betti number with a degenerate binary character.

If one specialization has full row rank, one actual full-row minor is a nonzero polynomial over the embedded real field \(K\), of degree at most \(3g-3\). Its finitely many roots are the only places that need be checked for possibly nonzero adjoint cohomology; one reads actual ranks at any indicated integer roots. Thus to use the dense-character Casson test it suffices, for every passing tuple on the tested residue, to check one actual full-rank sample of this smaller matrix. In genus three, for instance, its size is \(6\times9\), in contrast to the \(121\times180\) full cover cycle matrix. If all samples pass, a nonconstant genuine Casson polynomial yields dense \(SU(2)\) representations at every sufficiently late parameter of the residue by the previous theorem. This gives no conclusion of finite group or simple connectivity when an actual sample does not pass.
