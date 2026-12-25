# Actual capped JSJ vertex quotients survive a genuine unit-exponent meridian word as finite subgroups

Let \(c\) be an actual knot in an oriented integral homology sphere \(Y\), with genuine meridian \(\mu\) and preferred longitude \(\lambda\). Suppose \(Z=Y_0(c)\) is an actual closed irreducible non-Seifert manifold containing a genuine nonseparating injected torus. For its actual minimal JSJ pieces \(M_v\), let \(V_v\) be the quotient of \(\pi_1(M_v)\) killing all its genuine boundary torus groups. These hypotheses apply to the [genuine genus-three rank-one one-cuff preferred-zero filling](poincare-r03-the-actual-genus-three-rank-one-one-cuff-preferred-zero-filling-has-a-nonempty-jsj-and-two-marked-free-generators.md).

For any chosen finite quotient \(Q_v\) of each \(V_v\), some actual finite quotient of \(\pi_1(Y)\) contains a subgroup isomorphic to the finite direct product \(\prod_v Q_v\). In particular this product order divides the original group order when that group is finite. Arbitrarily large finite quotients of any one \(V_v\) therefore force infinite original group. If the original is simply connected, every \(V_v\) has no nontrivial finite quotient. The method also transfers prescribed representations of the \(V_v\) into the same compact connected Lie group to a representation of the actual original, keeping all those prescribed images on the true trace quotient. No assertion is made that the actual \(V_v\) inject in either original group or original meridional filling.

## 1. The genuine meridian has primitive exponent in the graph factor

By the [actual JSJ cycle and capped vertex theorem](poincare-r03-a-nonseparating-torus-in-an-actual-integral-rank-one-jsj-manifold-forces-one-canonical-cycle.md), the genuine graph quotient is
\[
        \pi_1(Z)\twoheadrightarrow
        D=\left(*_v V_v\right)*\langle t\rangle,\qquad
        \langle t\rangle\cong\mathbb Z.
\]
The canonical graph collapse induces an isomorphism \(H_1(Z;\mathbb Z)\to\mathbb Z\). The actual meridian \(\mu\), now represented by a true core of the preferred filling up to orientation, generates \(H_1(Z;\mathbb Z)\). Thus its actual based image in \(D\), denoted \(w\), has \(t\)-exponent \(+1\) or \(-1\). Original basing conjugation does not affect this exponent or its subsequent normal relation.

In the genuine exterior \(E(c)\) the actual zero filling kills \(\lambda\), and original meridional restoration kills \(\mu\). Hence
\[
 \pi_1(Z)/\langle\!\langle\mu\rangle\!\rangle
 =\pi_1(E(c))/\langle\!\langle\lambda,\mu\rangle\!\rangle
 \quad\text{is a quotient of }\pi_1(Y).
\]
The actual \(D/\langle\!\langle w\rangle\!\rangle\) is a further quotient of this common trace. This is not a claim that the original fills only one relation in the cut JSJ vertices; the intermediate common trace kills both genuine peripheral slopes.

## 2. The compact degree comparison and finite output

Let \(K\) be a compact connected Lie group and supply for every \(v\) a representation \(V_v\to K\). Substitute their fixed images as coefficients in the actual word \(w\), leaving \(t=x\) variable. Its evaluation \(f:K\to K\) is homotopic to \(x\mapsto x^{\epsilon}\), \(\epsilon\in\{1,-1\}\): move each fixed coefficient to the identity along a path in the connected \(K\), leaving each occurrence of \(x^{\pm1}\) unchanged. This homotopy concerns maps of the underlying actual compact manifold \(K\) and does not require the intermediate coefficients to preserve any group relations. The final identity or inverse map is a homeomorphism. The compact connected Lie group is closed and orientable (translate a basis of its tangent space at the identity); for positive dimension this gives degree \(+1\) or \(-1\) and hence surjectivity. If \(K\) is the trivial group surjectivity is immediate. Choose \(x\) with \(f(x)=1\). The universal free-product map with that generator value and the actual prescribed vertex representations kills \(w\), so gives a representation of the common trace and of \(\pi_1(Y)\). The images of the prescribed quotient factors remain as prescribed in this representation.

Take \(Q=\prod_v Q_v\) and embed it faithfully in \(U(|Q|)\) by its actual regular permutation representation. Map each \(V_v\) to its chosen finite quotient in its own direct-product coordinate, then into this same \(U(|Q|)\). The construction gives an actual image of \(\pi_1(Y)\) containing the entire \(Q\), since the actual images of the vertex factors generate all its coordinate subgroups. The image \(G\) is finitely generated because the original compact three-manifold group is finitely generated. For completeness it has a finite quotient still containing an injected copy of this \(Q\). Take the finitely generated integral domain \(R\subset\mathbb C\) generated over \(\mathbb Z\) by entries of a finite generating matrix set and of its inverse matrices. For every \(q\in Q\setminus\{1\}\) invert in \(R\) one chosen nonzero entry of \(q-I\). This is still a nonzero finitely generated integral \(\mathbb Z\)-algebra. A maximal residue field is finite: a field of finite type over \(\mathbb Z\) in positive characteristic is finite by Zariski's lemma, while characteristic zero would give a number field by the same lemma over \(\mathbb Q\). In that case its finitely many ring generators have a common denominator \(d\) in the ring of integers, so their generated ring cannot contain \(1/p\) for a prime \(p\nmid d\), a contradiction. Reduction of the generator matrices modulo such a maximal ideal is invertible (the inverse entries were also included) and separates every \(q\ne1\) from the identity. Its finite image is the asserted actual quotient of \(G\) and then of \(\pi_1(Y)\).

The degree argument is an existence statement and supplies no general algorithm for the actual word solution, finite quotient target size, or occurrence of the requisite geometric chart.
