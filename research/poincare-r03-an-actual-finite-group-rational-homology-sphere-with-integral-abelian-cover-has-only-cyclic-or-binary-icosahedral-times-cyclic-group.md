# An actual finite-group rational homology sphere with integral abelian cover has only cyclic or binary-icosahedral-times-cyclic group

Let \(M\) be a genuine closed connected oriented rational homology three-sphere with \(H_1(M;\mathbb Z)=C_d\), \(d\ge1\). Suppose its actual connected \(d\)-sheeted abelian cover corresponding to the commutator subgroup is an integral homology sphere. If the actual fundamental group \(\Gamma=\pi_1(M)\) is finite, then
\[
                        \Gamma\cong C_d
       \quad\text{or}\quad
       \Gamma\cong SL_2(\mathbb F_5)\times C_d,\qquad (d,30)=1
\]
in the second alternative. For \(d=1\) this includes the usual finite perfect-group alternative. These are restrictions on the genuine finite **group**, not closed-manifold recognition.

In particular, in the [actual integral flat-port cover theorem](poincare-r03-the-actual-flat-torsion-ports-of-rank-minimal-summand-surgery-have-integral-homology-sphere-abelian-covers.md), each of the actual three nonunit order factors \(2,3,5\) has either infinite group or its own finite cyclic group. The same applies to any actual flat port of order divisible by \(2\), \(3\), or \(5\). Neither finiteness nor a genus-one splitting of an arbitrary summand is asserted.

## 1. Genuine period-four restrictions and the outer automorphism

The actual finite universal cover \(\overline M\) of \(M\) is closed, oriented, simply connected and has the integral homology of a three-sphere by integral Poincaré duality. Its deck action preserves orientation. Thus a genuine finite cellular structure downstairs and its lifts give the exact equivariant sequence
\[
                 0\to\mathbb Z\to C_3\to C_2\to C_1\to C_0
                    \to\mathbb Z\to0 ,
\]
with free \(\mathbb Z\Gamma\) middle modules and trivial endpoints. This is the actual periodic extension used in the [finite integral homology sphere group theorem, §1](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md). Restrict to any subgroup and apply the four dimension-shifting connecting maps. On a cyclic subgroup \(P\) it supplies a generator of \(H^4(P;\mathbb Z)\) from \(1\in\widehat H^0(P;\mathbb Z)\). Every genuine normalizer element acts semilinearly on the restricted chain sequence and as identity on its two trivial endpoint modules, so the generator must be invariant under its conjugation action. In particular an automorphism of cyclic \(P\) given by multiplication by \(a\) has \(a^2=1\bmod |P|\), because in the actual cyclic cohomology ring the degree-four generator is the square of the degree-two one. This is a restriction from the actual oriented covering action, not merely finite order of \(\Gamma\).

Also \(\Gamma\) has no subgroup \(C_p\times C_p\) for any prime \(p\). For example the exact above sequence is a periodic resolution after splicing the trivial endpoints, even on its restriction to such a subgroup. The [Thomas–Wall periodic group test, Proposition 1.2, physical p.3](https://www.numdam.org/item/CM_1971__23_1_101_0.pdf#page=3) gives cyclic or generalized quaternion Sylow groups for finite periodic cohomology, so applies to that restricted subgroup itself. Equivalently \(H^4(C_p\times C_p;\mathbb Z)\cong C_p^3\) by the integral cohomology Künneth formula, whereas the four connecting maps would identify it with the cyclic group \(\widehat H^0(C_p\times C_p;\mathbb Z)\). No homeomorphism of \(\overline M\) with the standard sphere is used.

The fundamental group of the actual abelian cover equals \(B=[\Gamma,\Gamma]\). It is a finite integral-homology-sphere group by the actual cover premise, so the [finite integral homology sphere group theorem, §2](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md) gives \(B=1\) or \(B\cong SL_2(\mathbb F_5)\), the binary icosahedral group. If \(B=1\), the actual abelianization already says \(\Gamma=C_d\).

Otherwise \(B\) is perfect, with center \(\{I,-I\}\) and quotient \(A_5\). We recall the precise small automorphism calculation. An automorphism of \(B\) acting trivially on \(A_5\) differs pointwise from identity by the central sign, a homomorphism \(B\to C_2\); this is zero by perfectness. An automorphism inducing an inner automorphism of \(A_5\) can be composed with the inverse inner automorphism of an actual lift in \(B\), and then is identity. Thus \(\operatorname{Out}(B)\) embeds into \(\operatorname{Out}(A_5)\). The five Sylow two-subgroups of \(A_5\) are its four-groups fixing one of its five letters. The automorphism action on these five is faithful: an automorphism fixing them pointwise induces the same permutation for conjugation by \(g\) and its image, for every \(g\); the inner action of \(A_5\) on these five is faithful by simplicity. So \(\operatorname{Aut}(A_5)\) embeds in \(S_5\) with inner subgroup of order \(60\), and \(|\operatorname{Out}(B)|\le2\).

Conjugation on \(B=SL_2(\mathbb F_5)\) by \(D=\mathrm{diag}(2,1)\in GL_2(\mathbb F_5)\) is not inner. If it equalled conjugation by some \(b\in B\), the matrix \(b^{-1}D\) would commute with both upper and lower unit unipotent matrices, hence would be scalar (commuting with the upper one forces lower-left entry zero and equal diagonal entries; commuting with the lower one forces upper-right entry zero). But its determinant is \(2\), not a square in \(\mathbb F_5^\times\), impossible for a scalar matrix. Consequently this is the unique nontrivial outer class.

If some actual element of \(\Gamma\) induces that outer class on the characteristic subgroup \(B\), multiply it by an element of \(B\) so that its conjugation on \(B\) is exactly conjugation by \(D\). The actual adjusted element normalizes the cyclic subgroup
\[
             P=\left\{\begin{pmatrix}1&u\\0&1\end{pmatrix}:
                   u\in\mathbb F_5\right\}\le B
\]
and acts by \(u\mapsto2u\). On the degree-four cyclic cohomology this acts by \(2^2=4\ne1\bmod5\), contradicting the genuine invariant period-four generator just established. Therefore every conjugation action of \(\Gamma\) on \(B\) is inner.

## 2. Eliminate all three small primes from the cyclic quotient

The true quotient \(\Gamma/B=C_d\) is cyclic. For \(d=1\) no further argument is needed. Otherwise choose any lift of its generator, and multiply by an element of \(B\) inducing the inverse of its inner conjugation. The resulting actual lift \(c\) centralizes all of \(B\), and
\[
                            c^d\in Z(B)=\{I,-I\}.
\]
Since \(c\) and \(B\) generate \(\Gamma\), this describes the entire actual group.

Suppose \(p=3\) or \(5\) divides \(d\). Then the image of \(c^{d/p}\) in the actual quotient has order \(p\), and its \(p\)-th power is \(I\) or \(-I\). As \(p\) is odd, multiplying by the central \(-I\) if necessary gives an actual element \(u\) of order \(p\) outside \(B\) whose image in the quotient still has order \(p\). It centralizes \(B\). Choose an order-\(p\) element \(v\) of \(B\) (these exist since \(120\) is divisible by \(3,5\)). The commuting cyclic groups generated by \(u,v\) have trivial intersection, the first projecting injectively to the actual quotient and the second contained in its kernel. They give a subgroup \(C_p\times C_p\), impossible by §1.

Suppose instead \(2\mid d\). Put \(w=c^{d/2}\), which has order-two image in the true quotient and satisfies \(w^2=I\) or \(-I\). In the first case \(w\) is an actual involution outside \(B\). In the latter, take \(v=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\in B\), with \(v^2=-I\), and replace \(w\) by \(wv\). Since \(w\) centralizes \(B\), this product is again an actual involution outside \(B\). In both cases the actual involution commutes with \(-I\in Z(B)\), and they generate a four-group, again impossible by §1.

It follows that \((d,30)=1\). In particular \(d\) is odd, so replacing \(c\) by \((-I)c\) if necessary gives \(c^d=I\). Its actual image has order \(d\), hence its own order is exactly \(d\) and its generated cyclic subgroup intersects \(B\) trivially. It centralizes \(B\), and the two generate all of \(\Gamma\). This proves the asserted direct product alternative.

Applying this to each already proved integral abelian cover in the actual rank-minimal connected-sum filling proves the final stated restriction on the finite summand groups. No spherical geometry, lens-space recognition, or recognition of an arbitrary simply connected manifold occurs in this proof.