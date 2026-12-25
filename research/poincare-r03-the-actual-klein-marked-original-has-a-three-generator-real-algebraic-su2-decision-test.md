# The actual Klein-marked original has a three-generator real-algebraic SU(2) decision test

Supply the genuine isolated orientation-reversing comparison of an integral homology sphere \(Q\), with its true even quotient rim \(v\) and a true capped Klein-boundary word \(u\) of primitive degree \(+1\) or \(-1\). There is an exact three-unit-quaternion real-algebraic test for a noncyclic representation of the **original** group \(\pi_1(Q)\), with at most twelve real coordinates. It does not require that its representation extend to the larger quotient group, that any genuine chart must occur, or that a particular algebraic certificate has small coefficients.

## 1. Three actual orientation-kernel relators in the genuine tree basis

By the [actual Klein meridian-square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md), the original group is the true orientation kernel of \(G=\langle x,y\mid v,u^2\rangle\). Write \(F=F(x,y)\) and \(J=\ker(\chi:F\to C_2)\) for the index-two free subgroup with the true orientation character. Name an odd generator \(x\); put \(e=\chi(y)\in\{0,1\}\). The literal two-sheeted slit and its real \(x\)-tree give the basis
\[
                      p=x^2,\quad q=yx^{-e},\quad
                      r=xyx^{-(1-e)}
\]
of \(J\). For example this is the real oriented edge rule \(g a\,\overline{ga}^{-1}\) in the two actual sheet states with \(\bar g=1,x\); the tree edge for the first \(x\) crossing contributes the identity. The same rule applied to signed letters gives the ordinary based Schreier read of every orientation-even word; do not separately cyclically rotate factors before reading a product.

The actual primitive capped Klein degree reduces modulo two to the orientation character, so \(u\) is odd. Both relators \(v,u^2\) are even. Their full normal closure in \(F\) is normally generated **inside \(J\)** by
\[
                         v,\quad uvu^{-1},\quad u^2 .
\]
Indeed every \(f\in F\) is \(h\) or \(hu\) with \(h\in J\); conjugation by the representative \(u\) sends \(u^2\) to itself. This use of \(u\) as coset representative concerns normal generation only. There is no change of the actual tree basis or any assumption that \(u\) is a free generator. Equivalently the \(x\)-coset basis for \(F/J\) gives the same normal closure because \(x=(xu^{-1})u\) with \(xu^{-1}\in J\). Consequently
\[
  \pi_1(Q)\cong
      \langle p,q,r\mid \operatorname{Sch}(v),\operatorname{Sch}(uvu^{-1}),
                                          \operatorname{Sch}(u^2)\rangle
\]
with each \(\operatorname{Sch}\) computed in that real tree basis. Each pre-reduction read uses at most one non-tree letter per old letter. In particular the displayed relator lengths are at most \(|v|+2|u|\), using literal based lengths in the stated marks.

## 2. A complete real-algebraic test and a separate sufficient shortcut

Take three variable unit quaternions \(Z_p,Z_q,Z_r\), with four real coordinates each. Impose the three unit-norm equations and the four coordinate equations saying that each of the three displayed relators evaluates to \(1\). On unit quaternions inversion is coordinate conjugation, so these are polynomial equations over the integers. Finally impose the strict polynomial inequality
\[
                      \sum_{g=p,q,r} \|Z_g-1\|^2>0 .
\]
A solution is exactly a nontrivial \(SU(2)\) representation of the original group. Since the original \(Q\) is an integral homology sphere, \(\pi_1(Q)\) is perfect; the image of a perfect group in a cyclic group is trivial. Thus the inequality is exactly the noncyclic representation condition.

[Tarski's real quantifier elimination, §2 of *A Decision Method for Elementary Algebra and Geometry*](https://math.uchicago.edu/~shmuel/lg-readings/Tarski%27s%20original%20paper.pdf#page=19) decides the resulting existential sentence. The real algebraic numbers form a real closed field, so by the same quantifier-elimination theorem an integral-coefficient sentence true in \(\mathbb R\) is true there. Therefore any positive marked case also has a witness over a real algebraic number field, verifiable by exact operations and root isolation. This is a decision procedure for a supplied actual marking. It asserts no practical bound on the sizes or degrees of witness fields.

The two-generator trace certificates used in the [actual compact residue proof](poincare-r03-the-three-actual-twenty-nine-rim-compact-residues-have-exact-real-polynomial-quaternion-witnesses.md) are a sufficient shortcut: a projective compact representation of \(G\) whose restriction to \(J\) is nontrivial lifts on the actual integral-homology-sphere original, because \(H^2(\pi_1 Q;\mathbb Z/2)=0\). The twelve-coordinate criterion is not restricted to such extendible projective characters. In particular failure of a two-generator trace ansatz does not certify \(SU(2)\)-cyclicity of the original. The completeness of the present test comes from the genuine original three-relator presentation itself, not from any assumed extension to \(G\).