# Every degree of the actual six-turn native exterior has a binary-dihedral representation at every four-divisible numerator

Keep the genuinely supplied six-turn native exterior \(E_j\), with its actual integral meridian degree and preferred marking, and any of its genuine ordinary cyclic exterior covers \(E_{j,m}\) of degree \(m\ge1\). For **every nonzero integer \(j\), every degree \(m\), and every actual primitive slope \(p\mu_m+q\lambda_m\) with \(4\mid p\)**, the actual filling of \(E_{j,m}\) admits an irreducible binary-dihedral representation in \(SU(2)\). This includes \(p=0\) in every degree, even when the actual meridional branched cap is not an integral homology sphere. It neither asserts density of these representations nor claims that every filled compact image is binary dihedral.

## 1. The genuine negacyclic Alexander quotient is nontrivial in every degree

The actual infinite cyclic covering space for \(E_{j,m}\) is the genuine old one for \(E_j\), with deck generator \(s=t^m\) for the actual covered degree \(\phi_m=\phi/m\) on the genuine mod-\(m\) subgroup. By the [actual doubled module theorem](poincare-r03-the-actual-six-turn-native-branch-covers-have-an-exact-doubled-integral-homology-register.md), its actual Alexander module \(A\) as a \(\mathbb Z[t^{\pm1}]\)-module before restriction of scalars is
\[
       A=(\mathbb Z[t^{\pm1}]/(f_j(t)))^{\oplus2},
       \qquad f_j(t)=1+6jP(t),\quad P(t)=t^3+t^{-3}-t^2-t^{-2}.
\]
Thus the actual quotient of the covered Alexander module on which its true deck generator \(s\) acts by inversion is
\[
             B_m=A/(s+1)A
                 =\left(\mathbb Z[t]/(t^m+1,f_j(t))\right)^{\oplus2}.
\]
Here \(t\) is invertible in the negacyclic ring since \(t^m=-1\). This is a genuine integral presentation, not the corresponding branched-cap module (which used \(t^m-1\)). It is finite: the linear operator of multiplication by \(f_j(t)\) on \(\mathbb Z[t]/(t^m+1)\) has no zero eigenvalue over \(\mathbb C\), because each root of \(t^m+1\) is a root of unity and \(f_j\) has no such zeros for \(j\ne0\). Its determinant is congruent to \(1\) modulo \(6|j|\), since its integral matrix is the identity modulo this integer. Consequently \(B_m\) has odd order. We prove that it is never the trivial group.

Write \(m=d h\), \(d=2^{\nu_2(m)}\), \(h\) odd. The polynomial \(t^d+1\) divides \(t^m+1\) by the ordinary alternating geometric sum, so the genuine integral quotient presentation gives a surjection \(B_m\twoheadrightarrow B_d\). It is sufficient to prove the assertion for powers of two \(d\). For \(d=1\) the single determinant is \(f_j(-1)=1-24j\), of absolute value greater than one. At the two roots of \(t^2+1\), \(t^3+t^{-3}=0\) and \(t^2+t^{-2}=-2\); the determinant for \(d=2\) is \((1+12j)^2>1\). At the four roots of \(t^4+1\) one has \(t^3+t^{-3}=-(t+t^{-1})\) and \(t^2+t^{-2}=0\); the values of \(t+t^{-1}\) are \(\sqrt2,-\sqrt2\) each twice. The determinant for \(d=4\) is therefore \((1-72j^2)^2>1\).

For \(d\ge8\), let \(T\) be the integral multiplication by \(t\) on the true negacyclic basis \(1,t,\ldots,t^{d-1}\) in the rank-\(d\) ring \(\mathbb Z[t]/(t^d+1)\). For each nonzero integer \(a\) with \(|a|<d\), multiplication by \(t^a\) is a signed permutation with no fixed basis vector, so its trace is zero. The exponents of \(P\) lie in \([-3,3]\) with no zero exponent, and those of \(P^2\) lie in \([-6,6]\) with constant coefficient exactly \(4\). Hence
\[
                       \operatorname{tr}P(T)=0,\qquad
                       \operatorname{tr}(P(T)^2)=4d .
\]
The linear coefficient of the integer polynomial \(\det(I+zP(T))\) is zero and its quadratic coefficient is \(((\operatorname{tr}P(T))^2-\operatorname{tr}(P(T)^2))/2=-2d\). All the higher coefficients are integral. Thus the actual determinant obeys
\[
     D_d(j)=\det(I+6jP(T))\equiv 1-72dj^2
                         \pmod{(6|j|)^3}.
\]
It is also congruent to \(1\) modulo \(6|j|\). If its absolute value were one, the latter congruence would force \(D_d(j)=1\). The order-three congruence would then give \(3|j|\mid d\), impossible for the positive power of two \(d\). Hence \(B_d\), and consequently \(B_m\), is nontrivial. This proof works for both signs of nonzero \(j\), uses no loop enumeration, and retains the exact genuine covered degree.

## 2. Construct and extend the actual binary-dihedral image

The real covered degree \(\phi_m:\pi_1(E_{j,m})\twoheadrightarrow\mathbb Z\) is split by its actual primitive covered meridian \(\mu_m\), which maps to one. In particular its kernel is the same genuine infinite-cyclic kernel as in §1; no assumption that this degree is the entire integral abelianization is made. The abelianization of that kernel is the true module \(A\). Quotienting the kernel by the subgroup corresponding to \((s+1)A\) gives the split semidirect quotient \(B_m\rtimes\mathbb Z\), where the real meridian action on \(B_m\) is \(-1\).

Choose a nontrivial circle character \(\chi:B_m\to U(1)\), which exists as \(B_m\) is finite nontrivial abelian. Its image is cyclic of some odd order \(n>1\), because \(B_m\) has odd order. Map this quotient kernel by \(\chi\), and map the actual covered meridian generator to the unit quaternion \(\mathbf j\). This respects the actual inversion action and has \(\mathbf j^2=-1\). It is a genuine \(SU(2)\) homomorphism from the actual covered exterior. The group generated by \(\chi(B_m)\) and \(\mathbf j\) is the binary dihedral group of order \(4n\): the subgroup generated by the circle character and \(-1\) is cyclic of order \(2n\), and its other coset is represented by \(\mathbf j\) with square the central involution and conjugation inversion. It is nonabelian because an odd-order nonidentity circle element does not equal its own inverse.

The true peripheral lattice of the actual connected ordinary cover is \((\mu_m,\lambda_m)\mapsto(m\mu,\lambda)\). A real Seifert surface for the original knot lifts into the true infinite cyclic cover because its loops have degree zero. Its one boundary in that real lift is the actual preferred longitude lift \(\lambda_m\), up to the base-access conjugation; thus \(\lambda_m\) has zero class in the actual kernel abelianization. The constructed representation kills it, independently of the extra homology of the finite-degree branched cap. Finally the actual primitive slope relation \(p\mu_m+q\lambda_m\) has image \(\mathbf j^p=1\) precisely when \(4\mid p\). The representation therefore extends over every genuine stated filling, with the same binary-dihedral nonabelian image. It is irreducible in \(SU(2)\). In particular the true preferred zero filling is covered in every even and odd degree, while the genuine meridional case lies outside the four-divisible condition. ∎