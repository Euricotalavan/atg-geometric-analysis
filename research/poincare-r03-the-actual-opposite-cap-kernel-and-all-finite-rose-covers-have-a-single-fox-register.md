# The actual opposite cap kernel and all finite rose covers have a single Fox register

R499, seat 5. In the [actual phase-zero marked \(A[b]\) complement](poincare-r03-the-opposite-degree-map-fixes-the-actual-genus-two-lower-bank-and-splits-the-old-cap-group.md), keep the genuine genus-two handlebody quotient \(f:P=A[b]\to P_0\) relative to the common actual boundary. Write \(r:\pi_1(P)\twoheadrightarrow F=\pi_1(P_0)\) and \(K=\ker r\). There is a single exact integer group-ring element \(u\in\mathcal R=\mathbb Z[F]\), read from the actual old \(b\)-word in an adapted actual handlebody marking, with augmentation \(\pm1\), giving
\[
                              H_1(K;\mathbb Z)\cong \mathcal R/\mathcal R u
\]
in the left deck convention below. Every genuine finite cover of \(P\) pulled back from a finite rose cover has its entire integral \(H_1,H_2\) computed by the corresponding single right-multiplication matrix on its finite cosets. Its actual boundary image in \(H_1\) is an **integral primitive direct summand** identified by the marked target handlebody cover; all extra homology, including torsion, is in the other summand. This identifies a calculation, not the numerical coefficients of \(u\) for an unspecified seed, and does not assert a perfect kernel.

## 1. Read the actual adapted old-word and its two-chain boundary

Start with the actual three one-handles of the old \(A\), and the true \(b\)-attaching loop. Composing with the marked quotient gives an epimorphism \(\pi_1(A)\twoheadrightarrow F\). The classical Nielsen reduction for a generating tuple of a free group puts its three images, by elementary Nielsen operations, in the form of a basis of \(F\) followed by the identity. For this rank-two case one may use the [Grushko generating-tuple theorem, as stated in *Generating tuples of free products*](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/blms/bdm009) on \(\mathbb Z*\mathbb Z\), followed by the ordinary integer operations in each factor. Perform the corresponding **basis marking** of the actual old \(A\): elementary inversions and permutations are old handle reversals/relabelings, and an elementary multiplication is a real handle-foot slide of that marked spine. This does not move the actual attaching \(b\)-curve in the manifold or assume any contact-minimum property. Call the resulting old free generators \(x,y,z\), their true target basis \(X,Y\), and their images \(X,Y,1\). Read \(w\) as the based **actual** \(b\)-relator in this basis.

Use cellular chains of the cover for \(K\) with the deck group \(F\) acting on the left. Coefficients are placed to the left of each geometric lift. The actual single \(0\)-handle, three \(1\)-handles, and one \(b\)-attachment give the based cellular two-complex of the real cap (using the spine, with no further \(2\)- or \(3\)-cells). Then
\[
 d_1(a,b,c)=a(X-1)+b(Y-1),\qquad
 d_2(v)=(v u_x,v u_y,v u),
\]
where \(u_x,u_y,u\) are the evaluated Fox derivatives of \(w\), with \(u\) the derivative in the \(z\)-variable. Use \(\partial_i(ab)=\partial_i(a)+a\partial_i(b)\) on group words, so the coefficients are projected initial path segments; this is the actual lifted two-cell boundary formula ([Fox, *Free Differential Calculus I*, physical PDF pp. 2, 5](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/fox1.pdf#page=2)). It also follows directly by lifting the true attaching loop and counting the signed traversals of each actual handle edge with its initial deck vertex. Thus the displayed formulas use right multiplication on coordinates of free **left** modules, not an assumption that \(\mathcal R\) is commutative.

The first two coordinates of \(d_1\) are the finite-chain incidence of the actual target rose's universal covering tree, hence injective together. Since \(d_1 d_2=0\) and the \(z\)-edge closes at each vertex, necessarily \(u_x=u_y=0\). The augmentation of \(u\) is the signed \(z\)-exponent of \(w\), which is a unit: the old \(b\)-class is primitive in \(H_1(A)\) by the original IHS complementary Lagrangians, and generates the kernel of \(H_1(A)\to H_1(F)\) because the marked quotient \(H_1(P)\to H_1(F)\) is an isomorphism. In the adapted basis that kernel is precisely \(\mathbb Z[z]\). It now follows from the displayed chains that \(H_1(K;\mathbb Z)=H_1(P_K;\mathbb Z)=\mathcal R/\mathcal R u\), with \(\mathcal R u\) a left ideal. No arbitrary relator basis or transfer of a physical relation to a different manifold is involved.

## 2. Genuine finite covers and their integral boundary summands

Let \(H\le F\) have finite index, let \(X_H\) be the connected actual corresponding rose cover, and let \(P_H,P_{0,H}\) be respectively the induced cap cover and the genuine handlebody cover. Take \(M_H=\mathbb Z[H\backslash F]\), with the right action \(Hg\cdot a=Hga\). The actual cell lifts of the finite cover are obtained by tensoring the preceding free left chains with \(M_H\). Set \(U_H(m)=m u\), an integer linear map on this coset lattice. The resulting chain complex is the actual rose incidence complex together with the two-term complex \(M_H\xrightarrow{U_H}M_H\) in degrees \(2,1\); the third edge is a loop at each coset. In particular
\[
 H_2(P_H;\mathbb Z)=\ker U_H,\qquad
 0\longrightarrow\operatorname{coker}U_H\longrightarrow H_1(P_H;\mathbb Z)
          \xrightarrow{\,f_{H*}\,}H_1(P_{0,H};\mathbb Z)\longrightarrow0 .
\]
To identify this projection, compose the marked \(f\) with a spine retraction of \(P_0\). It is homotopic as a based map to the map that reads \(x,y\) as the named target edges, kills \(z\), and extends over the \(b\) relation in the rose; the target is a \(K(F,1)\), and the two induced homomorphisms agree. In the lifted handle chains this is precisely the projection to \(X_H\). Also \(P_{0,H}\) retracts to \(X_H\), so \(H_1(P_{0,H};\mathbb Z)\) has rank \([F:H]+1\). The displayed sequence and identification hold without assuming the finite cover is regular.

There is an intrinsic marked integral splitting in addition to the chosen chain splitting. The lifted \(f_H:P_H\to P_{0,H}\) is a degree-one map of pairs whose restriction to the actual boundary is a homeomorphism. Indeed the two original boundaries were identified and have the same pulled-back connected cover (their maps onto \(F\) are surjective); the boundary map has degree \(+1\), hence so does the relative map by naturality of the oriented boundary fundamental class. Use the integral Poincaré–Lefschetz transfer
\[
 f_!:H_1(P_{0,H};\mathbb Z)\longrightarrow H_1(P_H;\mathbb Z),\qquad
 f_!=\operatorname{PD}_{P_H}\, f_H^*\,\operatorname{PD}_{P_{0,H}}^{-1},
\]
where the duality maps use relative cohomology. Naturality of cap product with the actual relative fundamental classes gives \(f_{H*}f_!=1\), so the exact sequence splits integrally. Identify the two true boundary covers by their homeomorphism and write their inclusion maps as \(i_P,i_0\). The inclusion \(H_1(\partial)\to H_1\) is Poincaré–Lefschetz dual to the boundary connecting morphism \(H^1(\partial)\to H^2(P,\partial)\), with the same orientation convention on the two actual sides. By naturality
\[
                            i_{P*}=f_!\,i_{0*}.
\]
The target is the genuine covered handlebody, whose boundary surjects on its first homology. It follows that the boundary image is exactly the direct summand \(f_!H_1(P_{0,H};\mathbb Z)\), and the boundary homology kernel is exactly its genuine marked handlebody kernel. The extra summand is the specified \(\operatorname{coker}U_H\). This uses the relative map of the **actual pair**, not just an abstract split group epimorphism. The marked transfer splitting need not equal the coordinate splitting from the chosen Nielsen spine. No assertion that \(u\) is a unit, or that any particular cover has no extra homology, follows.
