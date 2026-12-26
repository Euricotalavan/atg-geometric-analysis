# Every actual lifted negative involution of a rational cyclic branch fixes exactly the square-root number of abelian SU(2) characters

**R571 — genuine finite torsion action count.** Supply an actual knot with the strong-positive involution of the [all-genus ordinary torsion linking theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-hyperbolic-ordinary-torsion-linking.md). For every true full cyclic branch \(W_m\) which is a rational homology sphere, put \(D=|H_1(W_m;\mathbb Z)|\). Each of the actual lifted negative involutions \(U_j=t^jU\), \(j\in\mathbb Z/m\), fixes **exactly \(\sqrt D\)** conjugacy classes of abelian-image representations \(\pi_1(W_m)\to SU(2)\), including the trivial representation. This is a count of genuinely fixed conjugacy classes, not necessarily fixed choices of representatives or fixed irreducible characters. It applies to both reflection parity classes at even degree.

Even without the rational homology sphere hypothesis, let \(T=\operatorname{Tor}H_1(W_m;\mathbb Z)\) and \(D_T=|T|\). Then for every genuine \(U_j\), the two subgroups of \(T\) fixed by \(U_j\) and by \(-U_j\) both have order \(\sqrt{D_T}\), and their intersection has order \(\sqrt{|T[2]|}\). The same is true in the finite character dual of \(T\). When rational first homology is positive, no finite count of all abelian representations of the whole manifold is inferred.

## 1. True lifted actions and all primary fixed subgroup sizes

By the actual branched cap comparison in the earlier theorem, \(H_1(W_m;\mathbb Z)=A/(t^m-1)A\), the actual deck generator \(t\) is an isometry of the genuine perfect symmetric torsion linking form, and \(U\) is an anti-isometry with \(U^2=1\), \(Ut=t^{-1}U\). Consequently each actual deck translate \(U_j=t^jU\) is itself an orientation-reversing involution, satisfying precisely those same algebraic identities. We may take any \(j\) without assuming that \(U_j\) is conjugate to \(U\) or that it has the same fixed centers.

Fix \(V=U_j\). On each odd primary of \(T\), multiplication by two is invertible, so the two actual eigenspaces for \(V=+1,-1\) are complementary, each isotropic since \(V\) reverses the linking sign. The perfect cross pairing identifies them as finite dual groups. Thus their orders are equal to the square root of the primary group order and their intersection is zero.

On the actual 2-primary \(T_2\), the true operators \(t-1\), \(t+1\), and \(w=t-t^{-1}\) are invertible, exactly as in the earlier theorem: \(\Delta(1)=1\) gives the integral inverse of \(t-1\), and \(t+1=(t-1)+2\) is its invertible commuting nilpotent perturbation on the finite 2-group. Put \(E=\ker(V-1)\). The exact same two-coefficient argument gives \(T_2=E\oplus tE\): for \(x\in T_2\), take \(y=w^{-1}(x-Vx)\), \(z=x-ty\); both are \(V\)-fixed, and applying \(1-V\) to an alleged zero sum \(z+ty\) forces \(wy=0\). Moreover \(Vw=-wV\), so \(w\) maps \(E\) bijectively to \(\ker(V+1)\). In particular each has order \(|E|=\sqrt{|T_2|}\). Their intersection is exactly \(E[2]\). The actual direct sum gives \(T_2[2]=E[2]\oplus tE[2]\), so this intersection has order \(\sqrt{|T_2[2]|}\). This includes a possibly trivial 2-primary subgroup.

Taking products of the actual orthogonal primary parts gives the claimed sizes on \(T\). They also hold on its finite character dual \(\widehat T=\operatorname{Hom}(T,\mathbb R/\mathbb Z)\), with the actual pullback operators: the perfect linking pairing identifies \(T\) with \(\widehat T\), exchanging the positive and negative \(V\)-signs under this identification. Explicitly, for \(x\in T\), the character \(b(x,-)\) pulled back by \(V\) is \(b(x,V-)=b(-Vx,-)\), by symmetry and the anti-isometry identity. Thus the sizes and intersection counts are identical. Alternatively the 2-primary argument works directly on the finite dual with the same true deck inversion relation.

## 2. Exact inversion quotient count for the actual rank-zero cover

Suppose now \(H_1(W_m;\mathbb Z)=T\) is finite. Every abelian subgroup of \(SU(2)\) is conjugate into the standard circle of diagonal unitary matrices, since commuting unitary matrices jointly diagonalize. Two characters from the finite abelianization \(T\) into that circle give conjugate \(SU(2)\) representations precisely when the characters agree or are inverses. If the image is noncentral, a noncentral image element has exactly that maximal torus as its centralizer, and conjugation preserving that torus acts either identically or by inversion; for a central image these two possibilities already coincide. This proves the actual abelian conjugacy-class identification
\[
 \{\text{abelian-image }SU(2)\text{ conjugacy classes of }\pi_1W_m\}
      = \widehat T/(\chi\sim-\chi).
\]

The class of \(\chi\) is fixed by the genuine \(V\) exactly when \(V^*\chi=\chi\) or \(V^*\chi=-\chi\). Put \(C_\pm=\ker(V^*\mp1)\). Each has cardinality \(\sqrt D\) by §1, and the overlap has size \(r=\sqrt{|T[2]|}\). Therefore the set of characters representing fixed classes has cardinality \(2\sqrt D-r\). The inverse operation on this union has exactly \(r\) one-point orbits, namely the self-inverse characters in it; these are precisely \(C_+\cap C_-\). Orbit counting gives the exact number of fixed conjugacy classes
\[
                    \frac{(2\sqrt D-r)+r}{2}=\sqrt D.
\]
No dense or irreducible image is being counted. This calculation concerns every genuine lifted negative involution of the actual cyclic branched cap; it does not assert such a symmetry for an arbitrary rational homology sphere. \(\square\)
