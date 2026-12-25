# An actual marked larger lens port forces cyclotomic local Alexander factors when its order is large enough

Supply a genuine rank-minimal preferred integer surgery of coefficient \(\epsilon pq\), \(\epsilon=\pm1\), on an actual knot in an oriented framed-rank-one integral homology sphere. Let its actual recipient be \(L_p\#N_q\), with \(p>q>1\), \((p,q)=1\), \(L_p\) an actual lens of order \(p\) with its actual projected inverse surgery-dual mark, and \(N_q\) a genuine rank-minimal rational homology sphere of homology order \(q\). The latter may include real homology-sphere summands. Use the genuine normalized local polynomial \(P(x)\) of the [actual two-summand theorem](poincare-r03-an-actual-two-summand-rank-one-surgery-has-a-normalized-local-alexander-factor-and-one-possible-endpoint.md), with \(x=t^q\) on the larger pure port. Write \(d=\deg P\). If
\[
                                  p>36d+18,
\]
then \(x^dP(x)\) is a product of ordinary cyclotomic polynomials over \(\mathbb Z\) (or \(1\) if \(d=0\)). The assertion is on the local Alexander factor of the stated actual marked lens surgery. It does not assert occurrence, any topology for \(N_q\), or cyclotomicity below the stated quantitative guard.

## 1. Unwrap a genuine cyclic coefficient gap

Write \(U_j(x)=2-x^j-x^{-j}\). In the actual pure \(p\)-characters, the [true marked torsion formula](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) and its actual signed linking identity give
\[
                   P(x)^2 U_a(x)U_b(x)=U_1(x)U_c(x)
                              \quad\bmod(x^p-1),
\tag{1}
\]
where \(a=k,\ b=(qk)^{-1},\ c=q^{-1}=ab\bmod p\) in terms of the true named lens dual \(k\). Indeed after the unit reparameterization \(x=t^q\), the squares of the actual absolute denominator factors are \(U_a,U_b\) (an actual sign does not change \(U_j\)); the two numerator factors give \(U_1,U_c\). At every nontrivial cyclic root the genuine meridian torsion equality applies since all these exponents are units. Reciprocity with real integer coefficients gives \(P(\xi)\in\mathbb R\) for \(|\xi|=1\), so \(|P(\xi)|^2=P(\xi)^2\). At the trivial root both sides of (1) are zero as well. Thus all \(p\) distinct complex roots give the genuine cyclic ring equality (1), not just a primitive-root congruence.

Expand \(U_aU_b\) in (1) as at most nine monomial terms \(m_jx^j\). Every summand on the left is a translated copy of the **entire** Laurent \(P(x)^2\), supported in a cyclic interval of length \(4d+1\) counting integer positions (including potential internal zeros). The right is the sum of three translates of the entire \(U_1\), each in a cyclic interval of length three, with multiplicities \(2,-1,-1\) at centers \(0,c,-c\). The union of all these intervals occupies at most \(9(4d+1)+3\cdot3=36d+18\) cyclic residues. Even if some intervals overlap or some centers coincide, this is still an upper bound on the complete reserved positions. Thus there is a cyclic residue outside **every full interval** by the true strict order inequality.

Choose that vacant residue as the cut and represent every other residue by its unique integer in the open interval of length \(p\) between successive lifts of the cut. Any full reserved interval has length smaller than \(p\) and avoids the cut, so consecutive points of it lift to consecutive integers in this same interval. In particular the lift of each translated \(P^2\) packet is exactly \(x^{j'}P^2\) with the correct unchanged signed local exponents, where \(j'\) is the chosen integer representative of that packet's center. There is no independent reordering or polynomial truncation. The three \(U_1\) translates lift in the same way. Hence the equality of cyclic coefficients lifts to a genuine ordinary Laurent equality
\[
             P(x)^2\sum_j m_jx^{j'}
                        = U_1(x)(2x^u-x^v-x^w)
                           \quad\text{in }\mathbb Z[x^{\pm1}],
\tag{2}
\]
where \(u,v,w\) are the integer representatives of \(0,c,-c\) in the one common interval. The chosen cut avoids every actual packet, regardless of coefficients that may cancel when the packets are added.

## 2. Reciprocal roots cannot leave the circle

Multiplying by a unit, the right side of (2) is \(U_1(x)(2-x^{v-u}-x^{w-u})\). The numbers \(v-u,w-u\) are nonzero, each has magnitude strictly less than \(p\), and they are opposite residues modulo \(p\). If their signs are opposite, their sum has magnitude less than \(p\), so they are negatives of one another as actual integers. Then the second factor is \(U_j(x)\) for a genuine positive integer \(j\). All its nonzero complex roots, as well as those of \(U_1\), are on the unit circle.

If \(v-u,w-u\) are both positive, the second factor has no roots of modulus less than one, since there \(|x^{v-u}+x^{w-u}|<2\). If both are negative, it has no roots of modulus greater than one, by the same inequality for \(x^{-1}\). Divisibility in (2) then forbids \(P\) from having an off-circle root: its actual Laurent reciprocity \(P(x)=P(x^{-1})\) pairs each nonzero root off the circle with the root given by inversion, which lies in the opposite region. The right hand side of (2) is not identically zero, since \(c\) is a unit, \(p>2\), and the three center residues \(0,c,-c\) are distinct. This proves unit modulus for every actual root (with \(x^dP\) having nonzero constant).

Finally \(x^dP(x)\) is an actual monic integral polynomial by the normalized alternating coefficient theorem. A monic integral polynomial with all roots on the unit circle is a product of cyclotomic polynomials. For this use of Kronecker's argument, the monic polynomials with roots the \(m\)-th powers of its roots have integral coefficients by Galois invariance and algebraic integrality. Those coefficients are bounded by the degree's binomial coefficients uniformly in \(m\). Hence there are only finitely many such polynomials and every nonzero root has only finitely many distinct positive powers. Factoring the original monic polynomial then gives precisely the asserted cyclotomic factors, with multiplicities. This elementary final step does not infer any additional geometric realization.