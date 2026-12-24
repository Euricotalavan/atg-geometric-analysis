# The actual original swapped zero has no octahedral odd character

Keep any genuine switched \(P(3,2)\) chart of the original \(Y\), and its actual preferred zero \(N=Y^0_\gamma\) with three true nonseparating torus seams. No projective representation of \(N\) odd on its actual seams has full octahedral image \(S_4\subset SO(3)\). The result uses the original signed three-seam Alexander register, not the Alexander coefficient of the auxiliary opposite zero. There is no hypothesis on the sign or size of the original coefficient, and no meridional core conclusion.

## 1. An octahedral character gives a real degree-minus-one quotient of the original module

Suppose such an epimorphism \(\rho:\pi_1(N)\to S_4\) exists. Let \(c\) be the actual inverse core oriented to generate the genuine quotient \(\chi:\pi_1(N)\to\mathbb Z\), and \(K=\ker\chi\). Since \(H_1(N;\mathbb Z)=\mathbb Z[c]\), \(K\) is the commutator subgroup. Compose \(\rho\) with the quotient \(S_4\to S_3\) by its normal double-transposition Klein four \(V\). The actual image of \(K\) is \([S_3,S_3]=C_3\), since the composite is onto. Conjugation by the actual \(c\) acts on this \(C_3\) by inversion: the composite sign on \(\pi_1(N)\) is nontrivial, so it is the reduction modulo two of \(\chi\), and \(c\) maps to a transposition in \(S_3\).

Writing the target \(C_3\) additively as \(\mathbb F_3\), this gives a nonzero quotient
\[
 H_1(K;\mathbb F_3)\ \longrightarrow\ (\mathbb F_3,\ T=-1)
\]
of actual Laurent modules under the true deck action. A reversal replacing conjugation by \(c\) by conjugation by \(c^{-1}\) leaves \(-1\) unchanged. The module is the first homology of the genuine cyclic cover; universal coefficients add no term in degree one from \(H_0\cong\mathbb Z\).

Use the [actual original six-endpoint Laurent matrix](poincare-r03-the-actual-original-swapped-rim-has-a-coprime-sleeve-and-a-signed-alexander-register.md#2-the-original-preferred-zero-gives-a-square-laurent-system) and the [true sleeve value \(v=1\)](poincare-r03-the-actual-swapped-sleeve-generates-the-original-outside-cap-homology.md). It presents this genuine module over \(\mathbb F_3[T,T^{-1}]\), with determinant the reduction, up to a unit, of
\[
      \Delta(T)=1+C(T+T^{-1}-2),\qquad |C|=w d_0d_1 .
\]
The \(-1\) quotient says the cokernel of the specialized matrix at \(T=-1\) is nonzero. Its determinant is therefore zero in \(\mathbb F_3\), so \(1-4C=0\) there, equivalently \(C\equiv1\pmod3\). In particular \(w,d_0,d_1\) are each units modulo three. This argument includes \(C=0\): that case already fails this necessary equation.

## 2. All three true seams then survive, but the real octahedral quotient kills them

In the actual three-vertex decomposition, the two endpoint matrices incident on each \(M_i\) have determinant of absolute value \(d_i\), and the two on \(W_Z\) have determinant of absolute value \(w\). Thus all six endpoint maps in the real \(T=-1\) specialization are invertible over \(\mathbb F_3\); the only deck multiplier, on the \(T_*\) relation, is itself a unit. The specialized cokernel is precisely the quotient of the three vertex homologies by the three actual edge identifications. This follows by the right-exact specialization of the real Laurent presentation. In this quotient the images of the two endpoints of each edge are the entire images of their respective vertex groups, and they coincide by the edge relations. The true graph is connected, so any one vertex image and the image of any one actual edge each equal the complete specialized cokernel. It follows that the actual edge homology of **each** seam surjects onto the quotient \(\mathbb F_3\) supplied in §1. This concerns chosen real lifts of those seams to the cyclic cover; changing a lift multiplies its image by \((-1)^k\), and cannot alter surjectivity.

On the other hand the actual seam loops have \(\chi=0\). Their \(\rho\)-images lie in the even permutations \(A_4<S_4\). Oddness on each torus forces its image to be a full Klein four of perpendicular half-turns. The unique Klein four in that \(A_4\) is the normal double-transposition \(V\), killed by \(S_4\to S_3\). Thus the actual composite to \(C_3\) on every real seam is zero, contradicting the marked surjectivity. This excludes the whole odd \(S_4\) sector of the actual original preferred zero. No conclusion is drawn about an \(A_5\) or dense image matching the true inverse core.
