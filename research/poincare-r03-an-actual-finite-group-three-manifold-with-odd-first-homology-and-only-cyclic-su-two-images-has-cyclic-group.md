# An actual finite-group three-manifold with odd first homology and only cyclic SU(2) images has cyclic group

## 1. Genuine finite covering data and exact arithmetic restriction (R564)

Let \(M\) be an actual closed, connected, oriented three-manifold with finite fundamental group \(G\). Suppose \(|H_1(M;\mathbb Z)|\) is odd and every homomorphism \(G\to SU(2)\) has cyclic image. Then
\[
                              \boxed{G\text{ is cyclic}.}
\]
This applies to odd order one as well. It is solely a finite-group and actual covering theorem, not a recognition of the actual universal covering three-manifold.

Indeed the genuine universal cover is compact, simply connected and oriented, with the integral homology of \(S^3\) by Poincaré duality and \(H_1=0\). The actual lifted finite cellular structure therefore gives the exact four-step sequence of free \(\mathbb ZG\)-modules with trivial end actions
\[
 0\longrightarrow\mathbb Z\longrightarrow C_3
   \longrightarrow C_2\longrightarrow C_1
   \longrightarrow C_0\longrightarrow\mathbb Z\longrightarrow0.
\]
As in [the actual finite integral-homology-sphere group theorem, §1](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md#1-the-actual-oriented-finite-cover-gives-the-period-and-its-restrictions), splice this to obtain period dividing four, and for every cyclic subgroup \(A\le G\) of order \(m\), the four Tate connecting maps carry \(1\in\widehat H^0(A;\mathbb Z)\) to a generator in \(H^4(A;\mathbb Z)\cong\mathbb Z/m\). This generator is fixed by the actual normalizer of \(A\), by naturality of the same sequence restricted to \(A\) and the trivial deck action on orientation and augmentation copies of \(\mathbb Z\). In particular if a normalizing element acts on \(A\) as exponent \(r\), its action on degree four is multiplication by \(r^2\), by the degree-two character generator of the integral cyclic cohomology ring. Hence \(r^2\equiv1\pmod m\).

## 2. All six genuine periodic group possibilities

Use precisely the classical periodic-group classification with presentations in [Thomas–Wall, *The topological spherical space form problem I*, Proposition 1.2 and Table 1.3, printed pp.102–103 / physical pp.3–4](https://www.numdam.org/item/CM_1971__23_1_101_0.pdf#page=4). Since the actual cohomology is periodic, the table applies purely algebraically. We do not use the table to claim that a particular group has a free linear action on its actual cover.

* **Type I.** The generators are \(A,B\) with \(A^{m_1}=B^{m_2}=1\), \(BAB^{-1}=A^r\), \(\gcd(m_2(r-1),m_1)=1\), \(r^{m_2}\equiv1\pmod {m_1}\). This is the indicated split cyclic-by-cyclic presentation, so \(A\) has order \(m_1\). Its abelianization is cyclic of exact order \(m_2\): abelianizing the conjugation relation and using \((r-1,m_1)=1\) kills \(A\), while the quotient map \(B\mapsto1\) to \(\mathbb Z/m_2\) shows no further relation on \(B\). In the actual odd-homology case \(m_2\) is odd. The actual normalizer test in §1 for \(\langle A\rangle\) gives \(r^2\equiv1\pmod {m_1}\), while the presentation gives \(r^{m_2}\equiv1\pmod {m_1}\). Hence \(r\equiv1\pmod {m_1}\), by the oddness of \(m_2\). Now \((r-1,m_1)=1\) forces \(m_1=1\), so this group is cyclic.

* **Type II.** The additional generator \(R\) satisfies \(R^2=B^{m_2/2}\) and conjugation relations involving \(A,B\). Sending \(R\) to the nonzero element of the order-two group and \(A,B\) to zero respects every displayed relation and is onto. This contradicts odd abelianization.

* **Type III.** The table adds \(P,Q\) with \(P^4=1\), \(P^2=Q^2=(PQ)^2\), \(A\) commuting with \(P,Q\), and \(BPB^{-1}=Q,\ BQB^{-1}=PQ\). The table condition is \(3\mid m_2\) (and \(m_2\) is odd). There is an explicit nonabelian unit-quaternion representation: put
\[
        A\mapsto1,\quad P\mapsto i,\quad Q\mapsto j,\quad
        B\mapsto-\tfrac12(1+i+j+k).
\]
The displayed quaternion for \(B\) is unit and has order three: the quaternion \((1+i+j+k)/2\) has real part \(1/2\), imaginary unit direction \((i+j+k)/\sqrt3\) and cube \(-1\). Conjugating by it (or its negative) cycles \(i\mapsto j\mapsto k=ij\mapsto i\), verified directly by quaternion multiplication. Thus \(B^{m_2}=1\), all Type-I relations involving \(A\) hold, the quaternion squares of \(i,j,ij\) are \(-1\), and both actual table conjugations hold. This is a true homomorphism into the unit quaternions \(SU(2)\), and \(i,j\) do not commute. It contradicts the actual cyclic-image hypothesis; no assumption that the table's abstract group is itself the binary tetrahedral group is needed.

* **Type IV.** This is Type III with additional \(R\) having \(R^2=P^2\) and with the listed conjugation relations on \(A,B,P,Q\). Sending \(R\) to the nonzero element of the order-two group and \(A,B,P,Q\) to zero respects every listed relation and gives a quotient of order two, forbidden by odd abelianization.

* **Type V.** The group is \(K\times\operatorname{SL}_2(\mathbb F_\ell)\) for the Type-I factor \(K\) and prime \(\ell\ge5\). In the actual \(\operatorname{SL}_2(\mathbb F_\ell)\) factor, take the unipotent cyclic subgroup \(U=\{\bigl(\begin{smallmatrix}1&x\\0&1\end{smallmatrix}\bigr):x\in\mathbb F_\ell\}\). Its actual normalizer contains \(\operatorname{diag}(t,t^{-1})\) acting by \(t^2\), for each \(t\in\mathbb F_\ell^\times\). By §1 the action on \(H^4(U;\mathbb Z)\) multiplies by \(t^4\) and must fix its generator. The cyclic multiplicative group of the field has order dividing four, forcing \(\ell=5\). Now the actual direct-product projection onto \(\operatorname{SL}_2(\mathbb F_5)\), the classical binary icosahedral group, followed by its unit-quaternion realization gives a nonabelian \(SU(2)\) homomorphism. This violates the hypothesis.

* **Type VI.** The table supplies the Type-V subgroup of index two. The actual quotient of order two again contradicts odd abelianization.

Thus the only actual possibility is the cyclic Type-I group. Conversely cyclic groups certainly have only cyclic images, but no realization of an arbitrary cyclic group action or identification of a given finite cyclic-group manifold is used here. ∎