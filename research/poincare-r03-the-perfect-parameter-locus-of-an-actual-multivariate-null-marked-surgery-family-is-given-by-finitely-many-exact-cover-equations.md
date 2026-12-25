# The perfect parameter locus of an actual multivariate null-marked surgery family is given by finitely many exact cover equations

Let \(F=F_g\) have its indicated finite free basis, let \(\mathbf T=(T_1,\ldots,T_n)\), and supply one square finite-support polynomial matrix \(D(\mathbf T)\) over \(R=\mathbb Z[\mathbf T][F]\). There is a terminating algorithm producing a finite list of finite quotients \(F\twoheadrightarrow L_i\) and their actual ordinary regular-action determinant polynomials \(f_i(\mathbf T)=\det D_{L_i}(\mathbf T)\) such that, at every integer tuple \(\mathbf t\),
\[
 \operatorname{coker}_{\mathbb Z[F]}D(\mathbf t)=0
 \quad\Longleftrightarrow\quad
 f_i(\mathbf t)^2=1\quad\text{for every listed }i .
\]
The algorithm also gives a finite group-ring matrix certificate over the scalar polynomial quotient by these very equations. In particular the whole integral zero-cokernel locus is determined by finitely many genuine regular-cover screens, not an unbounded search over covers at each individual integer.

Apply this to the actual polynomial matrix \(D=P+Q\Lambda\) of the [initially perfect fixed null-marked surgery-link family](poincare-r03-the-perfect-parameters-of-an-actual-polynomial-slope-null-marked-surgery-family-are-exactly-decidable.md). Its exact perfect-kernel locus among genuine primitive filled members is cut out by these finitely many determinant equations, intersected with the supplied actual primitive slope domain. Indeed at a primitive tuple the real drilled-cover computation identifies the specialization cokernel with the marked kernel's first homology. The quotient groups \(L_i\) are quotients of the same actual free target; their regular representations give the ordinary meridian-cover homology conditions on every primitive member. This does not turn a nonprimitive tuple into a manifold, assert that a filled domain is a known sphere, or identify a perfect kernel with a trivial one.

## 1. Construct the finite list by successive actual witnesses

Put \(A=\mathbb Z[\mathbf T]\) and begin with the zero scalar ideal \(I_0\). Suppose at the \(s\)-th step the list and the ideal
\[
             I_s=(f_1^2-1,\ldots,f_s^2-1)\subseteq A
\]
have been produced. Work with this explicit finite-type scalar quotient \(A_s=A/I_s\), keeping exactly the supplied word support of the polynomial matrix with coefficients reduced in that quotient. Run the [finite-type scalar module decision theorem, §§1–2](poincare-r03-a-nonzero-finitely-presented-free-group-module-over-a-finite-type-scalar-ring-has-a-finite-scalar-witness.md#1-a-nonzero-central-scalar-fibre-really-exists) over \(A_s[F]\). This decision always finishes: its positive certificate is a finite integral polynomial combination expression of every basis relation (equivalently a square inverse over the quotient group ring), while its negative certificate is a finite-field scalar character of \(A_s\) with nonzero evaluated regular cokernel for a finite quotient of \(F\). The quotient scalar equations are simply included among the finite defining polynomial equations. Their membership identities are effective by enumerating polynomial combinations; no oracle for zero of an arbitrary group-ring module is used.

If the matrix has zero cokernel over \(A_s[F]\), stop. Otherwise the scalar witness gives \(A_s\to k\) into an actual finite field, a tuple \(\boldsymbol\tau\) of the images of the parameter variables and a finite group image \(L_{s+1}\) with
\[
                   f_{s+1}(\boldsymbol\tau)=0
\]
in \(k\). Here \(f_{s+1}\) is the **integral polynomial determinant in the original scalar ring** \(A\) of the ordinary regular matrix of the original \(D\) evaluated in this finite group. Its scalar image is the determinant of the witness matrix by the regular group-ring coefficient evaluation. It is not a determinant taken at a substituted integer value. All earlier generators of \(I_s\) vanish under the scalar character. But \(f_{s+1}^2-1\) maps to \(-1\ne0\) in \(k\). Hence
\[
                   I_s\subsetneq I_{s+1}
                 = I_s+(f_{s+1}^2-1) .
\]
Adjoin this actual new quotient and polynomial equation and repeat. Strictness holds regardless of the characteristic of \(k\), including characteristic two. If the polynomial becomes a constant giving an inconsistent integral equation, the same procedure is still valid; the scalar quotient may eventually be the zero ring, in which the matrix trivially has zero cokernel.

There can be no infinite succession of these steps, because \(A\) is Noetherian by the Hilbert basis theorem, so the displayed strictly ascending ideal chain must terminate. Each individual step is a terminating decision, and computation of each finite-group ordinary regular determinant is an ordinary finite polynomial calculation. No bound on the number of steps, group sizes, or runtime is asserted.

## 2. Why the final register is an exact uniform test

Let the final list have \(s\) entries. The stopping certificate gives an actual finite-support matrix \(E\) over \((A/I_s)[F]\) with \(ED=I\); the finite-type scalar theorem gives the equivalent two-sided inverse. Lift each coefficient of \(E\) to an integral polynomial representative in \(A\). The coefficient identities of \(ED-I\), after free-word reduction, are then finite integral polynomial combinations of the listed \(f_i^2-1\); the module certificate can retain these explicit combinations (and likewise for the other inverse identity if desired). Thus the stopping certificate is checkable solely by finite polynomial and free-word operations.

If \(\mathbf t\) is an integer satisfying all the listed \(f_i(\mathbf t)^2-1=0\), its evaluation homomorphism \(A\to\mathbb Z\) factors through the exact quotient \(A/I_s\). Apply it to the certified group-ring left inverse to obtain \(E(\mathbf t)D(\mathbf t)=I\) over \(\mathbb Z[F]\), hence zero cokernel, and in fact a two-sided inverse. Conversely if \(D(\mathbf t)\) has zero cokernel, each ordinary finite regular quotient of that specialization has zero cokernel, so its integral square matrix is unimodular. In particular every listed determinant is \(1\) or \(-1\). This proves both implications. If the list is empty, the stopping certificate is an actual polynomial inverse over \(A[F]\) and all integer tuples qualify. If there are no possible solutions, the exact equations simply have no integer solution; the statement does not supply any general decision on their integer solvability.

For actual primitive filling parameters all these determinants test the same marked target-free-group covers from the genuine family, not arbitrary cover data of an unrelated presentation. The positive simultaneous screen, with the final inverse certificate, really implies that the marked kernel is perfect; unlike the bare finite collection of necessary cover ranks, it is sufficient uniformly across this supplied polynomial family.

The theorem determines a finite equation **description** of the locus and gives a terminating decision at each supplied integer parameter. It does not claim a decision procedure for emptiness, finiteness or enumeration of the integral solutions of arbitrary polynomial equations in several variables. In one variable the earlier polynomial-slope theorem already gives the stronger finite-list-or-everywhere decision, including the primitive arithmetic domain. No arbitrary geometric realization or sphere-recognition conclusion is added here.
