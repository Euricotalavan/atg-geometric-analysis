# An actual integral cyclotomic block gives an exact all-degree branched-cover homology register

## 1. Genuine isolated cyclotomic blocks, all covering degrees (R563)

Supply an actual fibred knot \(K\) in an oriented integral homology sphere and its genuine monodromy action \(H\) on the integral page lattice \(L\). For any positive degree \(d\), the actual meridional cyclic branched cover \(W_d\) of that knot has
\[
                 H_1(W_d;\mathbb Z)=\operatorname{coker}(H^d-I:L\to L).
\]
Indeed the actual exterior cover is the mapping torus of the real \(d\)-fold return on the same page; the true branched cap kills precisely the lifted stable meridian. Now suppose a simple cyclotomic factor \(\Phi_N\) is integrally Bézout-isolated in the actual characteristic polynomial as in the [actual symplectic-block theorem](poincare-r03-a-genuine-integral-cyclotomic-symplectic-block-has-a-prime-ramified-signature-parity-without-a-class-number-assumption.md). Its actual split summand contributes exactly the following **integral** group to the above cokernel, with \(s=N/\gcd(N,d)\):
\[
 G_N(d)=
 \begin{cases}
  \mathbb Z^{\varphi(N)}, &s=1,\\
  (\mathbb Z/\ell)^{\varphi(N)/\varphi(s)},&s=\ell^r,\ r\ge1,\ \ell\text{ prime},\\
  0,&s>1 \text{ not a prime power}.
 \end{cases}                                                   \tag{1}
\]
For clarity the integral Bézout hypothesis is used to make this a true direct summand; it is not an inference that arbitrary integer matrices with the same characteristic polynomial have identical integral cokernels.

To prove it, the actual summand is a rank-one rational module over the cyclotomic field \(F=\mathbb Q(\zeta_N)\) with actual integral lattice a fractional ideal \(I\) of \(\mathbb Z[\zeta_N]=O_F\), as before, and \(H\) acts by multiplication by \(\zeta_N\). If \(s=1\), the map \(H^d-I\) vanishes there exactly. Otherwise let \(\xi=\zeta_N^d\), a primitive \(s\)-th root. The determinant of multiplication by \(1-\xi\) on the actual ideal lattice is the field norm to \(\mathbb Q\), of absolute value \(\Phi_s(1)^{\varphi(N)/\varphi(s)}\). For \(s>1\) the standard identity \(\prod_{h\mid s,\ h>1}\Phi_h(1)=s\), by evaluating \((t^s-1)/(t-1)\) at 1, gives \(\Phi_s(1)=\ell\) for prime powers \(s=\ell^r\) and one otherwise: induct on \(s\), with the prime-power values accounting for exactly the product of all prime-power divisors of \(s\). Hence the non-prime-power map is integrally unimodular. In the prime-power case the group is killed by \(\ell\): the product \(\ell=\prod_{(j,s)=1}(1-\xi^j)\) includes \(1-\xi\) as a factor in \(O_F\), and the remaining product preserves the actual \(O_F\)-ideal \(I\). Its exact determinant order is \(\ell^{\varphi(N)/\varphi(s)}\), so it is precisely the elementary vector group in (1). No assumption that the actual ideal is principal or that an eigenbasis is an integral basis is needed.

## 2. Full marked registers for five rows, and the actual mixed block of the sixth

For the six positive half-integer actual \(I\)-rows of the [earlier eight genuine elliptic filling theorem](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md), the actual integral Bézout block splittings from the [prime-ramified signature parity](poincare-r03-a-genuine-integral-cyclotomic-symplectic-block-has-a-prime-ramified-signature-parity-without-a-class-number-assumption.md) immediately give, for **every** positive \(d\),
\[
\begin{array}{r|l}
p&H_1(W_d;\mathbb Z)\\\hline
43&G_{22}(d)\oplus G_{12}(d)\\
53&G_{26}(d)\oplus G_{12}(d)\\
77&G_{38}(d)\oplus G_{20}(d)\\
103&G_{51}(d)\oplus G_{18}(d)\\
113&G_{57}(d)\oplus G_{18}(d)
\end{array}
\]
with each \(G\) explicitly given by (1). The degree \(d\) is the real meridional branched covering degree; it need not divide \(p\). These formulas are intrinsic to the supplied actual knot and cover, and in particular recover the integral homology spheres at all \(d\mid p\). For \(p=83\), the actual splitting is only the \(\Phi_{20}\) block and the mixed polynomial \((t^{21}+1)/(t+1)=\Phi_6\Phi_{14}\Phi_{42}\), so in this row write \(H_1(W_d)=G_{20}(d)\oplus C(d)\). On the actual rank-20 mixed lattice \(L_0\), the genuine return action \(H_0\) satisfies \(H_0^{21}=-I\) by its characteristic polynomial. The actual \(J=-H_0\) has order 21 and characteristic polynomial \((t^{21}-1)/(t-1)\). Put \(g=\gcd(d,21)\). Then the exact necessary integral possibilities are
\[
 C(d)=
 \begin{cases}
   (\mathbb Z/2)^{g-1},&d\text{ odd},\\
   \mathbb Z/21,&d\text{ even},\ g=1,\\
   \mathbb Z^{20},&d\text{ even},\ g=21,\\
   \mathbb Z^{g-1}\oplus(\mathbb Z/\ell)^r,\quad
       r\in\{1,g\},\ \ell=21/g,&d\text{ even},\ g=3\text{ or }7 .
 \end{cases}                                                   \tag{2}
\]
The last line leaves two actual integral-lattice alternatives, not a claim one can select between them by the rational characteristic polynomial alone.

For odd \(d\), the actual \(H_0^d\) has \(-1\) occurring \(g-1\) times, and its other eigenvalues occur in complete primitive even-order cyclotomic sets of order twice an odd integer greater than one. Their determinant factors at 1 are all one by (1)'s integer polynomial argument. Hence its cokernel order is \(2^{g-1}\). It is killed by two because \((H_0^d)^{21/g}=-I\), so the first line follows. For even \(d\) the actual action is \(T=J^d\). At \(g=1\) it permutes the nontrivial twenty-first roots, its determinant is 21 and its finite group of square-free order is cyclic. At \(g=21\) the actual action is identity.

For the two other even cases \(T\) has genuine prime order \(\ell=21/g\). Its fixed rational dimension is \(g-1\). The actual norm operator \(P=1+T+\cdots+T^{\ell-1}\) satisfies \(P(T-I)=0\). If \([x]\) is torsion in the true integral cokernel then \(P x=0\), since a nonzero multiple of \(x\) lies in \((T-I)L_0\) and the lattice is torsion-free; conversely for \(P x=0\), reducing in the actual cokernel gives \(\ell[x]=[P x]=0\). Thus the torsion is exactly the image of the cokernel of \(T-I\) restricted to \(\ker P\). That latter cokernel has order \(\ell^g\), because the genuine nontrivial eigenvalues of \(T\) are the full primitive \(\ell\)-roots each with multiplicity \(g\); it is itself killed by \(\ell\) by the same norm argument. The torsion rank is therefore at most \(g\) and can be examined at the prime \(\ell\).

Use the actual commuting order-\(g\) action \(U=J^\ell\) on \(L_0\otimes\mathbb Z_\ell\) (here \(\mathbb Z_\ell\) denotes the \(\ell\)-adic integers, not the cyclic group). It splits the lattice into the actual \(U\)-fixed summand and its other cyclotomic summand by the integral \(\ell\)-adic Bézout identity, since \(\Phi_g(1)=g\) is a unit in \(\mathbb Z_\ell\). On the fixed summand the actual \(T\) has precisely the primitive \(\ell\)-roots each once: the original \(J\)-indices fixed by \(U\) form exactly the original primitive \(\ell\)-root set. Its cokernel therefore contributes exactly one \(\mathbb Z/\ell\), as its determinant is \(\ell\). On the remaining summand the torsion dimension is at most \(g-1\) by the preceding norm-kernel calculation applied to that summand (the multiplicity of each primitive \(\ell\)-root there is \(g-1\)).

* If \(g=7,\ell=3\), the remaining actual torsion is killed by the operator \(\Phi_7(U)\), since the entire remaining lattice is. The polynomial \(\Phi_7\) is irreducible over \(\mathbb F_3\) (the order of \(3\bmod7\) is six). This torsion is an \(\mathbb F_{3^6}\)-vector space, of \(\mathbb F_3\)-dimension at most six, hence of dimension zero or six.
* If \(g=3,\ell=7\), the actual nontrivial \(U\)-summand splits further over \(\mathbb Z_7\) into its two primitive cube-root eigenlattices by Hensel lifting the distinct roots 2 and 4 modulo 7. Their differences, and each difference from 1, are units. Because the original genuine mixed lattice carries the unimodular symplectic pairing (it is the actual orthogonal complement to the integrally split \(\Phi_{20}\)-block), the two new summands are paired perfectly and are individually isotropic: invariance pairs only mutually inverse eigenvalues, so the pairing identifies one integral \(\mathbb Z_7\)-lattice with the exact dual of the other. On them the actual \(T\), which commutes with \(U\) and preserves the pairing, has mutually inverse-transpose matrices in dual bases. Thus their cokernels have the same torsion dimension, since \(A^{-{\mathsf T}}-I=-A^{-{\mathsf T}}(A^{\mathsf T}-I)\) and transposition preserves Smith factors. On each the norm-kernel determinant shows that dimension at most one: the primitive seventh-root set occurs once there. Their combined dimension is consequently zero or two.

Finally the free rank \(g-1\) is the genuine fixed rational dimension, and finite torsion plus free abelian rank determines the integral finitely generated abelian group. Adding the fixed summand's single \(\mathbb Z/\ell\) proves exactly the alternatives in (2). Neither local lattice computation assumes an integral direct splitting of the three rational factors \(\Phi_6,\Phi_{14},\Phi_{42}\). Thus all the stated integral registers are true for the supplied actual covers without any old closed-manifold recognition. ∎
