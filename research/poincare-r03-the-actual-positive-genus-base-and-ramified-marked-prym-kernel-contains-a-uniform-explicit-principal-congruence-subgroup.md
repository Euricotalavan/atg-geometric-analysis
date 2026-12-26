# The actual positive-genus base-and-ramified-marked Prym kernel contains a uniform explicit principal congruence subgroup

**R585 — actual explicit depth with both ambient manifolds retained.** In the [actual positive-genus arithmetic Prym setting](poincare-r03-the-actual-positive-genus-simple-threefold-base-and-ramification-marked-kernel-has-an-arithmetic-prym-symplectic-image.md), \(h\ge1,\ b\ge3\), use its actual anti lattice \(L_{\mathrm{anti}}\), rational-standard symplectic lattice \(\Lambda\), and honest images \(T'\lhd S'\le\operatorname{Sp}(\Lambda)\) of the two nested actual liftable marked subgroups. Then
\[
        \Gamma_\Lambda(2^{64}3^9)\subseteq T',\qquad
        \Gamma_{L_{\mathrm{anti}}}(2^{65}3^9)\subseteq T_- .
\]
Here the latter means genuine integral isometries of the actual weighted lattice congruent to identity at that integer level. The bounds are uniform in \(h,b\), the actual level colours and the actual bridge banks. No optimality is asserted. Each claimed marked action is still achieved by a true re-gluing preserving the actual \(Y,Q\) and actual ramification knot. Neither a determinant target nor source recognition is part of this proof.

## 1. The base-identity liftable group supplies arbitrary isolated deep transvections at two and three

The actual construction of the preceding arithmetic Prym theorem gives all the two opposite Siegel radicals \(U(48Z),L(48Z)\) in the honest image \(S'\), for symmetric integral \(Z\). Fix a finite simultaneous reduction modulus \(M\) divisible by six; for \(p=2,3\) put \(r=v_p(48)\), so \(r=4,1\) respectively. If \(p^d\Vert M\), then in its genuine \(S'\)-image both radicals with entries arbitrary multiples of \(p^r\bmod p^d\), supported only in that primary factor, are present. Indeed choose each integer coefficient divisible by \(48\), zero modulo all the other primary factors, and any specified residue divisible by \(p^r\) modulo \(p^d\), by elementary CRT. These are actual images of the already supplied true marked maps; no claim that a transvection in an arbitrary rational half-handle vector is itself a single geometric twist is used.

We claim that the whole isolated depth-\(2r\) subgroup at \(p\) in the finite ring is contained in the actual reduction of \(S'\). If that depth is not visible the statement is vacuous. For two actual opposite radicals with matrices \(I+p^r B\), \(I+p^r C\), their commutator has leading term \(p^{2r}(BC-CB)\bmod p^{2r+1}\). Here \(B,C\) are respectively upper and lower strictly block matrices with symmetric upper-right and lower-left blocks \(Z_1,Z_2\). Hence these commutators realize the isolated depth-\(2r\) direction
\[
                       \begin{pmatrix}Z_1Z_2&0\\0&-Z_2Z_1\end{pmatrix}.
\]
The products \(Z_1Z_2\) of symmetric field matrices span the full \(m\times m\) matrix space: use \(Z_1=E_{ii}\), \(Z_2=E_{ii}\) for a diagonal basis matrix and \(Z_2=E_{ij}+E_{ji}\) for the \((i,j)\) matrix unit, \(i\ne j\). At the same depth we also have all actual isolated upper and lower symmetric directions directly from the radicals. These three kinds span the actual entire symplectic Lie algebra in characteristic \(p\), including two, since expanding the symplectic identity gives block form
\[
                         \begin{pmatrix}A&B\\C&-A^{\mathsf T}\end{pmatrix},
                                  \quad B=B^{\mathsf T},\ C=C^{\mathsf T}.
\]
Multiplication of matrices of that depth adds their leading terms. Thus every such leading term is realized by an isolated actual finite \(S'\)-image element.

The binomial formula lifts a leading direction at depth \(j\) to the same one at depth \(j+1\) by the \(p\)-th power, for \(p=3,j\ge1\), and for \(p=2,j\ge2\). In those ranges all remaining terms are divisible by \(p^{j+2}\). Our depth \(2r\) is within the required range for both primes. Hence every visible later layer is also attained. Starting with any genuine symplectic finite-ring matrix congruent to \(I\) modulo \(p^{2r}\), multiply successively by the inverses of actual isolated image elements matching each leading term (which belongs to the indicated Lie algebra by the symplectic identity). The residual is identity after finitely many layers. This proves exact containment of the entire isolated subgroup at depths \(8\) and \(2\) respectively. In particular, for **any** vector \(u\in\Lambda\), the \(\Lambda\)-standard transvection \(I+p^k E_u\) at \(k\ge8\) for two or \(k\ge2\) for three is available as an isolated actual finite image of some element of \(S'\). Again its availability is by genuine group products, not a claim about an individual branch arc realizing \(u\).

## 2. The actual local ramification-identity element and depth 64 at two

The actual full-colour local disk \(D_0\) was kept in the sign-adapted branch disk of the preceding theorem. Its actual kernel element gives the integral standard \(\Lambda\)-action
\[
                  A=\mathcal T_v^6\mathcal T_{v'}^{-6}\in T',
         \qquad \omega(v,w)=\pm2,\quad v'=\mathcal T_w^2v.
\]
The vectors \(v,w\) lie in the integral unimodular disk summand \(K\), and \(v\) is primitive there (the branched double of the complement of its two-mark disk, after capping the outer boundary circles, is connected). It is therefore primitive in \(\Lambda\). All of the exact integer calculations in [the sphere-level explicit two-depth theorem, §1](poincare-r03-the-actual-ramified-marked-level-kernel-contains-a-uniform-explicit-integral-symplectic-principal-congruence-subgroup.md) apply here as well, since their inputs were just these actual vectors. In detail choose integral \(z\in K\) with \(\omega(v,z)=1\), put \(\varepsilon=\omega(v,w)/2\), and \(Y_0=E_{Av}-E_v\). Then
\[
 Av=2257v-192\varepsilon w,\qquad
 \omega(Y_0z,z)=1-(2257-192\varepsilon\,\omega(w,z))^2,\qquad
 v_2(\omega(Y_0z,z))=5.
\]
The last follows from the difference and sum of the integer inside the square from one, of valuations four and one.

In the finite simultaneous modulus take isolated \(t_u=I+2^8 E_u\) at two for any integral \(\Lambda\)-vector, available as an actual image of \(S'\) by §1. By genuine normality, \([A,t_v]\) lies in the actual image of \(T'\) and is identity in all other factors. Its two-primary matrix is
\[
                I+2^8 Y_0+O(2^{16}).
\]
The exact multiplication rule of the sphere-level proof says that for \(H=I+2^a U+O(2^{a+s})\), \(t=I+2^k E\), \(a,k\ge s\ge1\), the commutator \([t,H]\) is \(I+2^{a+k}[E,U]+O(2^{a+k+s})\). Use it twice with \(t_z,k=s=8\). The resulting actual isolated element of the \(T'\)-image is
\[
       I+2^{24}[E_z,[E_z,Y_0]]+O(2^{32})
        = I+2^{24}(-2\omega(Y_0z,z)E_z)+O(2^{32}).
\]
The coefficient has exact valuation six; thus its leading depth is \(30\), with mod-two direction \(E_z\).

As in that earlier proof, if an actual isolated element has the form \(I+2^i U\) with \(i\ge30\) and \(U\equiv E_u\bmod2\) for nonzero \(u\bmod2\), and \(\omega(y,u)\) is odd, then use two more commutators with the isolated \(I+2^8 E_y\). The same error rule with \(s=2\) gives
\[
 \begin{split}
  I+2^{i+16}[E_y,[E_y,U]]+O(2^{i+18})
       &=I+2^{i+16}(-2\omega(Uy,y)E_y)+O(2^{i+18})\\
       &\equiv I+2^{i+17}E_y\pmod{2^{i+18}} .
 \end{split}
\]
All brackets are integral before reducing their leading terms; the extra exact factor two is retained, and \(\omega(Uy,y)\) is odd by the chosen nonorthogonality. This is the substantive precision point in characteristic two. Since \(z\bmod2\ne0\), any nonzero \(y\bmod2\) is either nonorthogonal to it, or there is a vector nonorthogonal to both (the union of two proper hyperplanes is not the entire space). Thus at most two such pairs of commutators realize every rank-one \(E_y\) at depth at most \(30+17+17=64\). Raise earlier depths by powers of two to reach exactly 64. These operations are valid at every finite modulus where the depth is visible; if it is not visible the target subgroup is trivial.

Every rank-one \(E_y\) spans together the full symplectic Lie algebra over \(\mathbb F_2\), as in the earlier proof via the identification with symmetric bilinear forms: squares of individual coordinate linear forms give diagonal matrices, squares of their sums minus the individual squares give the off-diagonal symmetric matrices. Multiplication of depth-64 elements and then repeated squaring give all leading directions at all depths at least 64. Correcting the actual matrix of any element in the finite-ring subgroup layer by layer therefore proves exact containment of the isolated depth-64 subgroup in the actual image of \(T'\).

## 3. Depth nine at three and the integral simultaneous conclusion

At three the same genuine \(A\) has
\[
           A\equiv I+3X\pmod9,\qquad X=2(E_v-E_{v'})\ne0
\]
as actual \(\Lambda\)-matrices over \(\mathbb F_3\). Nonzero follows from \(\omega(v,v')=8\), a unit; their nonzero rank-one maps have distinct images. Choose \(z\bmod3\) with \(\omega(Xz,z)\ne0\), by the odd-characteristic polarization argument of [the earlier explicit three-depth theorem](poincare-r03-the-actual-ramified-marked-level-kernel-has-a-uniform-explicit-three-primary-symplectic-congruence-depth.md). The exact isolated \(I+3^2 E_z\) is an actual finite \(S'\)-image element by §1. Form its commutator twice around \(A\); the leading depth is now \(1+2+2=5\), with nonzero scalar multiple of \(E_z\) (the integral bracket identity is \([E_z,[E_z,X]]=-2\omega(Xz,z)E_z\)). The first commutator already isolates the three-primary component because the other visible factor is identity there. Two further commutators with \(I+3^2 E_y\) for \(y\) nonorthogonal to \(z\) give genuine isolated depth-nine elements with leading scalar multiple of \(E_y\), since the coefficient \(2\omega(y,z)^2\) is a unit. These \(E_y\) span the full symplectic Lie algebra over \(\mathbb F_3\): for orthogonal \(y\), use \(w\) nonorthogonal to \(z\) and \(E_{y+w}+E_{y-w}-2E_w=2E_y\); all rank-one directions span by polarization. Cubing and finite correction as above therefore give the entire isolated depth-nine subgroup in the actual \(T'\)-image.

Finally the arithmetic Prym theorem supplies some \(\Gamma_\Lambda(M_0)\subseteq T'\). Enlarge this to a finite multiple \(M\) divisible by \(6\cdot2^{64}3^9\). Its prime-at-least-five components can be chosen arbitrarily and independently in the genuine \(T'\)-image by that earlier theorem. Sections 2 and 3 give the whole two- and three-primary subgroups at depths 64 and 9, respectively, independently of the other factors. The actual reduction kernel \(\Gamma_\Lambda(M)\) is contained in \(T'\). Thus any actual integral standard symplectic matrix congruent to identity modulo \(2^{64}3^9\) belongs to \(T'\). Translating back to the actual weighted lattice, \(2\Lambda\subseteq L_{\mathrm{anti}}\subseteq\Lambda\) proves that a genuine integral weighted isometry congruent to identity modulo \(2^{65}3^9\) belongs to this standard-lattice subgroup: for \(x\in\Lambda\), use \(2x\in L_{\mathrm{anti}}\) to see its difference from identity carries \(\Lambda\) into \(2^{64}3^9\Lambda\). It is symplectic of determinant one, so is an integral automorphism of \(\Lambda\). This gives the stated second inclusion.

All membership arguments were in actual marked subgroup images at finite moduli, followed by the genuine finite-index congruence kernel, rather than by a formal Lie algebra deformation of an actual threefold cover. The uniform bound is available for every such supplied positive-genus bridge chart; further integral homology realization needs the genuine weighted anti-disk lattice comparison. \(\square\)