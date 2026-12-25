# The actual reduced planar banks have signed cohort-lattice residues and cyclic abelianizations

Supply a genuine connected planar opposite-disk comparison of an actual strongly irreducible genus-\(g\) Heegaard splitting of an oriented integral homology sphere \(Y\), as in the [actual planar cuff-graph theorem](poincare-r03-every-actual-planar-opposite-disk-pair-has-a-marked-cuff-graph-and-a-four-word-reduced-seam-quotient.md). Retain its true four row/column incidence types, a marked representative cuff per type, and the true four-cycle words on the two actual reduced banks \(\bar P_A,\bar P_B\). These are the banks after killing the whole actual seam and the actual duplicate-star steps, not recognized closed cap groups.

Write \(\Lambda=L_A\oplus L_B\) for the true complementary meridian Lagrangians in \(H_1(\Sigma;\mathbb Z)\), with oriented intersection form \(\omega\). Let \(u\) be the sum of the actual cuff classes of type \(00\), oriented from the real \(S\). Let \(\alpha,\beta\) be the selected meridian classes oriented as the actual row-zero and column-zero cuff sums. Put
\[
 U_A=L_B\cap\alpha^\perp,\qquad U_B=L_A\cap\beta^\perp,\qquad
  p=\operatorname{div}\bigl(u_B\bmod\mathbb Z\beta\bigr),\qquad
  q=\operatorname{div}\bigl(u_A\bmod\mathbb Z\alpha\bigr),
\]
where \(u=u_A+u_B\) and the divisibility of the zero vector is zero. Then \(\gcd(p,q)=1\), and
\[
      H_1(\bar P_A;\mathbb Z)\cong\mathbb Z/p\mathbb Z,\qquad
      H_1(\bar P_B;\mathbb Z)\cong\mathbb Z/q\mathbb Z
\]
with the genuine pair-sum generators specified below. When \(p,q>0\), their signed marks are the exact directed residues
\[
       (A_1,A_2)=((1-r_A)X,r_A X),
            \qquad (B_1,B_2)=(r_B Z,(1-r_B)Z),
 \quad X=A_1+A_2,\quad Z=B_1+B_2 .
 \tag{1}
\]
The same formula with integral \(r_i\) applies on an infinite cyclic side. This is a lattice test on the **reduced** shore groups, not an identification of the total seam-degree subgroup in an exterior for \(n>2\), nor a claim that an arbitrary level supplies the planar chart.

## 1. The primitive cohort lattice and the genuine old images

Orient all genuine cuff classes \(c_i\) as the boundary of the actual connected \(S\). The same true row and column sides in \(N\) show that the row-zero and column-zero sums are the selected classes \(\alpha,\beta\), with their orientations chosen this way. In the cuff lattice the four type sums are exactly
\[
    u,\quad \alpha-u,\quad \beta-u,\quad u-\alpha-\beta
       \qquad\text{in order }00,01,10,11.
 \tag{2}
\]
Indeed the total cuff sum is zero and the indicated first row and first column sum give the two selected classes. This is the actual planar subsurface orientation relation, not an abstract assignment of signs to intersections.

The true cuff lattice is primitive in \(H_1(\Sigma)\): as in the [actual planar comparison](poincare-r03-an-actual-planar-four-contact-pair-cuts-off-a-genus-three-handlebody-with-four-injected-pants.md#2-planar-genuine-patches-and-the-marked-old-lattice), \(H_1(S)\) injects primitively by the planar Mayer–Vietoris calculation, and capping its holes makes its boundary sublattice primitive. The cuff lattice has the sole relation, the total sum of its actual cuffs. In the free labelled cuff lattice before imposing that relation, choose one actual cuff representative per nonempty type. Replacing those four standard basis elements by the four type sums and leaving all nonrepresentative standard elements gives an integral basis, since the four selected coordinates read the identity matrix on those sums. Modulo the total relation, the first three type sums and the nonrepresentative elements give a basis. Thus the rank-three cohort sublattice spanned by \((\alpha,\beta,u)\) is primitive in the cuff lattice and hence in \(\Lambda\); it is isotropic because all its generators are sums of actual disjoint cuff classes. In particular this primitivity does not depend on the number of cuffs in a cohort being one.

The full-bank Mayer–Vietoris map, since \(Y\) is an integral homology sphere, identifies \(\Lambda\) with \(H_1(A)\oplus H_1(B)\), and the two genuine meridian kernels are complementary primitive Lagrangians. The true old \(H_1(A_0)\) identifies with \(U_A\) and \(H_1(B_0)\) with \(U_B\): restoring the selected genuine disk scar handle adds one crossing generator to that bank, and the old homology is the zero algebraic-crossing sublattice for the real selected class. The coordinates \(u_B,u_A\) lie in these respective sublattices, since the true cohort cycles miss the selected rims.

Choose integral dual bases \(x_i,y_i\) for \(L_A,L_B\) with \(\alpha=x_1,\beta=y_2\). This is possible as the two genuine selected classes are primitive, and \(\beta\) lies in the annihilator of \(\alpha\). With \(W=\alpha^\perp\cap\beta^\perp\), the quotient \(W/\langle\alpha,\beta\rangle\) is the unimodular symplectic lattice on the remaining dual ranks \(i\ge3\). The class of \(u\) there is primitive because \(\langle\alpha,\beta,u\rangle\) is primitive. Its two coordinates in this quotient are exactly \(u_A\bmod\alpha\) and \(u_B\bmod\beta\), up to the dual-basis descriptions. Hence the combined greatest common divisor of their coordinates is one, precisely \(\gcd(p,q)=1\). Equivalently \(p\mathbb Z=\omega(u_B,U_B)\) and \(q\mathbb Z=\omega(u_A,U_A)\) up to a common orientation sign of each image.

## 2. The exact signed endpoint flow of the true old disks

Use the same actual directed representative cycle
\[
      00\xrightarrow{A_1}01\xrightarrow{B_1}11
         \xrightarrow{A_2}10\xrightarrow{B_2}00
\]
and the same genuine duplicate-star steps as in the actual quotient. On a given physical planar patch, after killing its cuff loops in \(S\), any directed proper path from cuff \(i\) to cuff \(j\) has the abelianized endpoint difference \(e_j-e_i\). This is literal on that patch: choose one true cuff access path per cuff, and any discrepancy between the two chosen ends is a loop generated by the patch cuffs. After killing the actual same-type star steps, endpoint differences between any two cuffs of that one type are zero. On the reduced patch the oriented representative cross step is therefore measured by the net signed endpoint flow at its **target type**: a path ending at that type contributes \(+1\), a path starting there contributes \(-1\), and the two cancel for a path with both ends in that type.

Take a genuine old meridian rim \(\delta\), oriented and transverse to the cuffs. Its segments in \(S\) disappear in the actual quotient. Its segments in each patch give the endpoint flow just described. On a bank, at a cuff oriented as boundary of \(S\), the outward normal from \(S\) to the patch followed by the cuff tangent is the orientation of the surface containing \(S\); if the bank uses the opposite orientation this is reversed on all its cuffs. Accordingly an exit from the patch to \(S\) has the same signed intersection with its oriented cuff for every cuff in that bank, and an entry has the opposite sign. Thus the actual net flow into the target type of a cross step is the evaluation of the old meridian covector on that true target cohort sum, up to **one common sign on this bank**. This is simply the signed count of the actual segments of the rim, and does not discard a sign on one coordinate independently.

On \(A\) the two target cohorts are \(01,10\). Their actual images in \(U_A\) from (2) are \(-u_B,\beta-u_B\). Negating the common sign if necessary gives the pair of evaluated foot classes \((u_B,u_B-\beta)\). On \(B\) the target cohorts \(11,00\) have actual images \(u_A-\alpha,u_A\) in \(U_B\), in that order. These determine **all** abelianized relations of the corresponding true reduced bank: choose a complete genuine old disk system with rims away from the selected scars. Its oriented meridian covectors form an integral dual basis of \(U_A\) or \(U_B\). The preceding endpoint computation applies to their exact disk relators, which present the genuine reduced bank by the marked quotient theorem. Thus using all integral covectors is exactly the integral span of the actual relators, not a relaxation or added relation.

Choose integral covectors \(\phi_A,\phi_B\) with \(\phi_A(\beta)=1\), \(\phi_B(\alpha)=1\). Put \(r_A=\phi_A(u_B)\bmod p\), \(r_B=\phi_B(u_A)\bmod q\), interpreting a residue modulo zero as its integral value. Independence of the choice of covector is precisely the two indicated divisibilities: any two choices differ by a covector killing the named selected class. On \(A\) the distinguished covector gives \(r_A A_1+(r_A-1)A_2=0\); the other covectors, killing \(\beta\), give exactly the span of \(p(A_1+A_2)=0\). This expresses \(A_1,A_2\) by the genuine pair-sum generator \(X\) as in (1). On \(B\) the distinguished covector gives \((r_B-1)B_1+r_B B_2=0\), and the others give \(q(B_1+B_2)=0\), proving the second pair and its precise order. These computations include \(p=0\) or \(q=0\) without extra torsion; by coprimality the other index in that event is one.

In particular for \(p,q>1\) there is a genuine further quotient of the actual original
\[
 (C_p*C_q)/\langle\!\langle
       X^{1-r_A}Z^{r_B}X^{r_A}Z^{1-r_B}
       \rangle\!\rangle
\]
by separately abelianizing the two reduced factors. The existing [marked cyclic four-letter test](poincare-r03-actual-higher-genus-round-feet-have-signed-lagrangian-residues-that-detect-cyclic-subgroups.md#2-apply-the-four-letter-freiheitssatz-only-to-the-indicated-quotient) can therefore be applied with these actual directed residues if its stated numerical conditions hold. On an infinite cyclic side the same purely group-theoretic [compact extension argument](poincare-r03-killing-the-actual-higher-genus-round-seam-gives-a-four-word-quotient-and-a-compact-extension-test.md#2-the-group-only-compact-extension-with-the-same-actual-signed-turns) uses the actual pair-sum generator. Neither consequence treats the other marked bank as a cap manifold. At \(n=2\) the stars are empty and this recovers the two-turn signed lattice test; at \(n>2\) the additional actual quotient is indispensable.
