# Actual sole-join returns give an exact slot coefficient and an original Magnus-depth ceiling

Take an actual exact-distance-three separating residual-cap end with a **single original joining handle**: the connected cut bank \(V_A\) has its actual diskbusting capped \(c_1\), whose two complementary pages have one old \(a\)-spot each. Here \(a\) is the real joining co-core, and \(c_2\) is the disjoint opposite middle placed in old minimal position with \(a\). Suppose \(i_\Sigma(a,c_2)=q>0\). If the actual based native returns in their cyclic \(c_2\)-order have first Magnus degrees \(d_1,\ldots,d_q\) in the same real residual free group, the original word satisfies
\[
             \nu_{\pi_1(A)}(c_2)\ \le\ q+\sum_{i=1}^q d_i .
\]
In particular the original lower-central depth is at most \(2q\) if each actual native return has nonzero abelianization in \(V_A\). The coefficient identity below is exact even when their leading terms have algebraic dependencies. This is a ceiling in the supplied physical chart, not a forcing of that chart or of the abelianization hypothesis.

## 1. The actual alternating word and its genuine nontrivial returns

Since the old joining handle connects distinct pages, successive actual crossings of \(a\) alternate the two pages, so \(q\) is even. Close each return through the one actual spot on its own page in the shared spot basing. This is the actual one-page return closure of the [native trace-ribbon theorem](poincare-r03-an-actual-marked-trace-ribbon-has-an-exact-native-rank-and-saturated-homology-image.md#1-the-filled-native-ribbon-and-its-exact-index-alternatives): a null closure on that page would cut off an old return bigon (take an innermost one if other returns lie in the disk), contrary to minimal position. Its simple closed representative remains essential on the whole \(\partial V_A\), since the actual separating \(c_1\) is essential and the one-rim pages are subsurfaces. If the representative were null in \(V_A\), Dehn's lemma would give a true essential disk with that boundary. That boundary is disjoint from the actual capped \(c_1\), contradicting its supplied diskbusting property. All \(q\) native words are therefore nontrivial. Their basings can be transported to one basepoint of the connected \(V_A\) by a fixed residual access between the two true spots.

Adding the old joining handle gives the genuine free product \(\pi_1(A)=F*\langle t\rangle\), with \(F=\pi_1(V_A)\) and \(t\) the actual handle access relative to the chosen residual access. Start the oriented old word with a return to the first spot and orient \(t\) to read the next crossing positively. Then a based representative of the original \(c_2\) is
\[
              r_1t\,r_2t^{-1}\,r_3t\,r_4t^{-1}\cdots r_{q-1}t\,r_qt^{-1}.
\]
Each \(r_i\) is the indicated true native word in \(F\). Transporting both opposite-spot accesses uses the same physical path each time; there is no independent conjugation or fresh variable per return. The old word is obtained by successively following the actual returns and restoring their old crossing intervals, as in the [actual two-core access computation](poincare-r03-four-actual-annular-contacts-read-exact-old-magnus-depth-from-two-native-cores.md).

## 2. A separated-slot coefficient with no other source

Use noncommuting residual Magnus letters in an actual free basis of \(F\), and give \(t\) its additional letter \(T\). Let \(\mathcal P_q\) retain precisely the monomials of the pattern
\[
                    b_1 T b_2 T \cdots b_q T,
\]
with each \(b_i\) a **nonempty** residual monomial. This is a linear coefficient projection in the degree completion, not a ring homomorphism. The exact identity is
\[
 \mathcal P_q\mathcal M(c_2)
  =(-1)^{q/2}\bigl(\mathcal M(r_1)-1\bigr)T
                    \bigl(\mathcal M(r_2)-1\bigr)T\cdots
                    \bigl(\mathcal M(r_q)-1\bigr)T
\]
for the based representative in §1. In fact there are \(q\) actual handle factors \(1+T\) or \((1+T)^{-1}=1-T+T^2-\cdots\). A contribution using two or more letters from one such factor has consecutive \(T\)'s and cannot match the pattern. Since the pattern has \(q\) occurrences of \(T\), **every** handle factor supplies exactly one \(T\). Its coefficient is \(+1\) or \(-1\) in the actual signed order, and there are \(q/2\) negative slots. Then the pattern forces every native slot to supply exactly the corresponding nonempty \(b_i\); choosing a constant in any native slot would give consecutive \(T\)'s, or omit the required initial residual block. Thus its coefficient is the product of the true native coefficients and the one displayed sign, with no other source.

Let \(R_i\) be the first nonzero homogeneous term of \(\mathcal M(r_i)-1\). The exact first homogeneous part of this projection is
\[
                   (-1)^{q/2}R_1 T R_2 T\cdots R_q T
\]
in degree \(q+\sum_i d_i\); it is nonzero by the unique slot separation (choose any one nonzero monomial from each \(R_i\)). The full Magnus degree can be lower, not higher. The [free-group tensor/Magnus identification and Fox's theorem in Satoh, physical p. 28](https://arxiv.org/pdf/1204.0876#page=28) identify this first full degree with the actual lower-central depth, which is unchanged by the based choice. If one were given only an abstract alternating word with a trivial native return, this projection would be zero, and the argument would give no bound via that pattern. The real chart's nontrivial-return guard in §1 is what excludes that exception here.
