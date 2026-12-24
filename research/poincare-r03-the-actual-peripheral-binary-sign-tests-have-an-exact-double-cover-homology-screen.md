# The actual peripheral binary-sign tests have an exact double-cover homology screen

Keep the genuine original bank words \(u\in\pi_1(V_A)\) and \(v_1,v_2\in\pi_1(B)\) of [the actual peripheral binary-lift theorem](poincare-r03-actual-peripheral-transfers-force-opposite-binary-lift-signs-in-the-full-original-bank.md). In particular the near word \(u\) has zero integral abelianization, and the actual old opposite words \(v_1,v_2\) may be oriented to have the same primitive nonzero abelian class. Choose an actual free basis in each old bank. Write
\[
 \operatorname{Pin}(2)=\{e^{i\theta},\,e^{i\theta}j:\theta\in\mathbb R\}\ \subset\ \mathrm{SU}(2)
\]
in unit quaternions. This is the preimage of the line-preserving group in \(\mathrm{SO}(3)\) for the fixed unoriented \(i\)-axis. The laws below concern local vertex representations in this subgroup, not a common globally preserved axis.

* The actual near sign \(u\mapsto-I\) occurs in \(\operatorname{Pin}(2)\) exactly when some genuine connected double cover of \(V_A\) has a nonzero anti-invariant rational first-homology class from the lift of the actual \(u\)-rim.
* The simultaneous actual opposite signs \(v_1\mapsto-I,\ v_2\mapsto I\) occur in \(\operatorname{Pin}(2)\) exactly when some genuine connected double cover of the full physical \(B[c_2]\) has a nonzero anti-invariant rational first-homology class from a lift of the actual old \(c_1\).

These give finite marked tests for this family of local binary solutions, involving at most all nonzero sign characters of the old free banks. In the genus-three two-page case, if both tests succeed they give an odd projective representation of the genuine zero surgery. A failure of either test excludes only these local \(\operatorname{Pin}(2)\) solutions, not all binary solutions or the original simply connected case.

## 1. Exact angles and the marked twisted row

Let \(F=\langle x_1,\ldots,x_s\rangle\) be a free old bank group and \(\chi:F\to\{1,-1\}\) a sign character. Put \(\chi(x_i)=(-1)^{\epsilon_i}\). Any homomorphism with this component character to \(\operatorname{Pin}(2)\) is exactly an assignment \(x_i\mapsto e^{i\theta_i}j^{\epsilon_i}\). For a word \(w\), denote its ordinary exponent sums by \(E_i(w)\). Its signed row \(D_\chi(w)\in\mathbb Z^s\) is computed as follows. A positive occurrence \(x_i\) following prefix \(h\) contributes \(\chi(h)\) in the \(i\)-coordinate; a negative occurrence \(x_i^{-1}\) there contributes \(-\chi(h)\chi(x_i)\). In particular
\[
                   D_\chi(w)\equiv(E_i(w))_{i=1}^s\bmod 2 .
\]

For \(\chi(w)=1\), multiplication of the quaternion assignments gives the exact formula
\[
   w(\theta)=
     \exp\!\left(i\left(
       D_\chi(w)\cdot\theta+\frac{\pi}{2}\sum_i\epsilon_iE_i(w)
     \right)\right).
\]
The final sum is even. Indeed move each \(j\) past the angles using \(j e^{i\theta}=e^{-i\theta}j\). An inverse contributes angle \(-\chi(x_i)\theta_i\) before its \(j^{-\epsilon_i}\); each earlier \(j\)-power multiplies the angle sign by the indicated prefix character. All \(j\)-powers accumulate to \(j^{\sum_i\epsilon_iE_i(w)}\). This proves the formula including the constant sign. A central target must have component character \(+1\), and the formula gives every such angle solution for the fixed \(\chi\).

The row has an exact cellular meaning. The old handlebody retracts onto its true free core graph. In the genuine double cover for nontrivial \(\chi\), the two lifts of an oriented basis edge differ by the actual deck involution \(\tau\). On the anti-invariant rational edge chains use the first lift minus its translate. Following a lifted positive edge reads the sheet of its preceding vertex, and following a negative edge reads its terminal sheet with a minus sign. Thus the difference of a lifted even loop and its deck translate has chain row \(D_\chi(w)\). For a true attached 2-handle along an even word \(v\), use its attaching two-cell in this core model. The two actual lifts of its cell give one anti-invariant boundary row \(D_\chi(v)\). This is the cellular homotopy model obtained by retracting the actual handlebody and then taking the true attaching map, not a substitute word or unmarked cover. Changing a lift of the old loop negates the row. Changing its old base path also changes its even row by at most the character sign of that access, by the same tracking formula. These changes do not affect any of the homology tests.

## 2. Exact near and opposite criteria

For the near word \(u\), the ordinary exponent sums vanish. For fixed \(\chi\) the target is exactly \(D_\chi(u)\cdot\theta=\pi\bmod 2\pi\), which is solvable if and only if this row is nonzero. For the trivial character the row is zero. For nontrivial \(\chi\) there are no 2-cell relations in the free core graph of the actual \(V_A\), and \(\chi(u)=1\) makes its row an anti-invariant cycle. The row is nonzero precisely when the indicated original lifted class survives after projecting to anti-invariant rational homology. Here one must use the cover of the true **near handlebody** \(V_A\), not its capped daughter in which we have already killed \(u\).

For the opposite words choose the indicated orientations with common exponent vector \(E\). A candidate \(\chi\) must kill \(E\), so it descends to the actual cap \(B[c_2]\). Write \(D_i=D_\chi(v_i)\). Both constants in §1 are the same integral multiple of \(\pi\), and \(D_1\equiv D_2\equiv E\) modulo two. The reduction of \(E\) is nonzero, since \(E\) is primitive. For the trivial character the rows agree integrally, and the two required opposite signs are impossible.

For any character killing \(E\), if the two rows are linearly independent over \(\mathbb Q\), their real angle map onto \(\mathbb R^2\) is surjective. Solve the two specified opposite angle targets, including their same known constant, then reduce modulo \(2\pi\). If the two rows are dependent, both are nonzero. Write \(D_i=m_i D\) for an integral primitive row on their common rational line. Each \(m_i\) is odd because \(D_i\) has nonzero reduction modulo two. If a solution existed, multiplying the two target congruences by \(m_2,m_1\) and subtracting would give zero on the left but an odd multiple of \(\pi\) on the right: the constants coincide and the prescribed signs differ. This is impossible. Thus the exact opposite test is rank two for some genuine nontrivial descended character.

In the actual double cover of \(B[c_2]\), the even word \(v_1\) gives the anti-invariant cycle \(D_1\). Its anti-invariant first homology is the kernel of the signed edge incidence map modulo the single relation span \(\mathbb Q D_2\) from the old \(c_2\)-cell. Its indicated class is therefore nonzero exactly when \(D_1,D_2\) are independent. This agrees with the exact angle criterion and proves the geometric statement. The resulting \(B[c_2]\) representation is irreducible in \(\mathrm{SU}(2)\), since the old \(c_1\) has zero cap homology and a reducible representation would kill it.

In genus three the two true capped pages are tori, so the vertex solutions glue projectively by the independent marked edge conjugators of the prior theorem. Although each local representation above can preserve an unoriented line projectively, the glued odd representation cannot preserve any common global line: the genuine odd torus and its zero map to the global first homology give [the actual line obstruction](poincare-r03-an-actual-zero-surgery-admissible-flat-class-forces-klein-four-holonomy-on-every-nonseparating-torus.md#2-exact-torus-and-edge-tests). In higher genus the local equations do not bypass the genuinely marked edge compatibility problem.