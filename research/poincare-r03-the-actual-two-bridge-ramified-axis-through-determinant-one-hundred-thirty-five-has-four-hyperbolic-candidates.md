# The actual two-bridge ramified axis through determinant 135 has four hyperbolic candidates

**R578 — genuine finite necessary register, not fibre recognition.** Let the actual base be a nontrivial two-bridge knot \(K(p,q)\) in the independently known sphere, in Schubert's convention \(p=|\Delta_K(-1)|\), with \(p\le135\). Supply a genuine connected simple threefold cover, actual disk-bounding ramification \(B\), and pseudobranch \(J\). If the actual \(\mu_B\)-axis character fibres the two-core exterior, then, up to mirror, the base is the trefoil or one of the four actual hyperbolic knots
\[
       K(21,13)=7_7,\quad K(39,17),\quad K(45,19),\quad K(87,19).
\]
In the six genuine signed input rows representing those four non-trefoil types, the actual marked \(B\) really does bound a disk in the supplied cover (there is a marked Tietze certificate below); the necessary link indices are respectively \(6,6,6,10\). The four hyperbolic axis directions remain undecided by this result. In particular knowing their actual ramification is unknotted and that the required two-variable Alexander determinant has unit extreme coefficients does **not** show these pairs to be braided.

## 1. The actual sixfold register and the marked exterior presentation

[Schubert, *Knoten mit zwei Brücken*, Satz 4 and 6, physical pp. 12–14](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/schubert2.pdf#page=12) allows \(0<q<p\) odd and coprime to odd \(p\), taking mirrors if needed, and identifies the actual double branch lens space of order \(p\); his final table [physical p. 38](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/schubert2.pdf#page=38) identifies \(K(21,13)=7_7\). The actual meridian presentation, e.g. [Clay–Desmarais–Naylor, §3, printed p. 474](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/18122F6FCCA7945CB6C633799474A78F/S0008439500022086a.pdf/testing_biorderability_of_knot_groups.pdf#page=3), in our swapped \((p,q)\) convention is
\[
 G=\langle a,b\mid aw=wb\rangle,\qquad
 w=b^{\epsilon_1}a^{\epsilon_2}\cdots a^{\epsilon_{p-1}},\qquad
 \epsilon_j=(-1)^{\lfloor jq/p\rfloor}.
\]
Here \(a,b\) are the two actual positive meridians. A genuine transitive simple colouring must send them to distinct transpositions, so all such colourings are conjugate. Label sheets \(0,1,2\) with \(a=(12)\), \(b=(01)\); then \(aw=wb\) in these permutations holds exactly when \(3\mid p\) (in the permutations \(w=(ba)^{(p-1)/2}\)). On a genuine two-bridge decomposition its punctured sphere surjects to each true trivial tangle group, hence maps onto the full \(S_3\) by van Kampen; each bank's two real meridians are therefore distinct transpositions. Each actual simple irregular lifted bank is a ball: the cover of the trivial product disk with two real simple branch points is connected of Euler characteristic \(3-2=1\), hence a disk, and the bank is its product with an interval. The supplied actual source thus consists of two true balls and is the independently known sphere. This does not infer a sphere from simple connectivity alone.

For the real ordinary index-three exterior \(X\), use the tree \(0\xrightarrow{b}1\xrightarrow{a}2\). The four non-tree generators in its exact Reidemeister–Schreier presentation are
\[
 J_0=a,\quad U=b a^2 b^{-1},\quad V=b^2,\quad K_0=ba b(ba)^{-1}.
\]
The genuine fixed sheet over \(a\) gives \(J_0=\mu_J\); the two-cycle over \(a\) gives \(U=\mu_B\). Over \(b\), \(V\) is another positive ramified meridian and \(K_0\) another positive pseudobranch meridian, up to based conjugacy. This is the true meridian marking from the disk-power charts, not a preferred-longitude substitution. The positive-letter rewrite table \(a,b\) by starting sheet is \((J_0,1),(1,V),(U,K_0)\); a negative letter uses the inverse entry at its destination. The three actual relators lift \(a w b^{-1} w^{-1}\) starting at each sheet. In particular actual restoration of \(J\) kills exactly \(J_0\).

There is also a genuine absolute integer linking formula in this marking:
\[
                   \left|\operatorname{lk}(B,J)\right|
                      =2\left|\sum_{\substack{1\le j<p\\ j\equiv1\ (3)}}\epsilon_j\right|.
                   \tag{1}
\]
For detail, use [Burde, *Links covering knots with two bridges*, §2 and Theorem 1, physical pp. 4–6, printed pp. 211–213](https://da.lib.kobe-u.ac.jp/da/kernel/E0034692/E0034692.pdf#page=5). The actual regular \(2p\)-sheeted dihedral cover has core circles \(C_j\) indexed by the cyclic deck translation modulo \(p\), each maps with degree one to \(K\), and \(\operatorname{lk}(C_0,C_j)=\epsilon_j\) in consistent orientations. Its actual free \(C_{p/3}\) quotient is the regular sixfold closure \(N\), with the three inertia circles indexed by \(j\bmod 3\). The image of \(C_0\) is \(F_1\) using the transposition quotient \(N\to Q\) branched at \(J\); the image of \(C_{-1}\) is one of the actual other two circles \(F_2\), covering \(B\) with degree one. A spanning chain of \(C_{-1}\) in the known sphere pushes down to a spanning chain for \(F_2\). Its intersection with the actual \(F_1\) in \(N\) is the sum of intersections with all \(C_{3k}\) upstairs. After the real double branch \(N\to Q\), the intersection with the true \(J\) is twice that number by the actual local normal disk degree. Translating \(-1\) to \(0\) makes the differences \(3k+1\), giving (1) up to a simultaneous orientation sign irrelevant to the absolute value. This uses the actual intermediate regular cover and actual branching, not a new unmarked link with the same determinant. In particular the sum comprises the odd number \(p/3\) of signs, so its absolute double is \(2\bmod4\).

## 2. The genuine planar-fibre test

Set \(t=\mu_B,\ s=\mu_J\) in the actual abelianization; the four marked weights are \((s,t,t,s)\). Compute the three Fox rows from the relators in §1, delete the \(U\) column, and call the integral Laurent determinant \(D(t,s)\). If the actual ramified-axis class fibres, and \(m=|\operatorname{lk}(B,J)|\), the [actual ramified-axis theorem](poincare-r03-an-actual-normalized-threefold-source-can-fibre-in-the-ramified-axis-direction-only-in-the-known-sphere-braid-case.md) gives a disk with \(m\) holes as the actual page. In this case \(D\) must have \(t\)-span \(m\), and its unique extreme \(t\)-coefficients must be units of \(\mathbb Z[s^{\pm1}]\), that is, a single Laurent monomial with coefficient \(\pm1\) at each end.

Here is a direct module proof of the test. Let \(A=\mathbb Z[s^{\pm1},t^{\pm1}]\). The actual cellular boundary row in degree one is \((s-1,t-1,t-1,s-1)\). Its kernel has the free basis
\[
  (t-1)e_{J_0}-(s-1)e_U,\qquad e_V-e_U,\qquad e_{K_0}-e_{J_0},
\]
because \(s-1,t-1\) are relatively prime in \(A\). The determinant for projecting this basis onto the three retained coordinates is \(t-1\). Thus \(D\) is \(t-1\) times a square-presentation determinant for first homology of the actual universal abelian cover. Only first homology is used, so the presentation complex suffices even without an asphericity assertion about that complex.

Under the supplied axis fibration, the character \(s\) on the actual page sends each oriented small hole loop to \(1\) after choosing its orientation as the actual positive meridian of \(J\); all are holes about the actual \(J\), and the map is onto. The genuine cyclic page-cover \(H_1\) is a free \(\mathbb Z[s^{\pm1}]\)-module of rank \(m-1\), by the wedge of \(m\) circles chain boundary \((s-1,\ldots,s-1)\). The actual deck action of \(t\) is an automorphism \(A_t\) over that coefficient ring (the two deck operations commute). First homology of the actual universal abelian cover is this page module, with \(t\) acting by \(A_t\). Its presentation \(tI-A_t\) has degree \(m-1\), leading coefficient \(1\) and constant coefficient a unit because \(A_t\) is invertible. Equality up to a unit of square determinants presenting the same module follows from the zeroth Fitting ideal. Multiplying by \(t-1\) proves the claimed necessary test. No sufficiency of monicity, or of a particular coefficient, has been used.

## 3. Exact arithmetic and actual disk certificates for the residual

The [untouched integer replay](poincare-r03-actual-two-bridge-ramified-axis-fox-roster-replay.js) enumerates every odd reduced row in this bound with \(3\mid p\), uses (1), and evaluates \(D\) by its six-term determinant over the genuine two-variable exponent pairs. In a lift row the prefix weights before a positive occurrence and after a negative occurrence are exactly the Fox coefficients; all accumulation uses integers. The exact partition is: 480 input rows; 239 non-trefoil rows with linking two (excluded by the [sharp two-strand theorem](poincare-r03-the-actual-ramified-axis-fibre-with-absolute-linking-two-occurs-exactly-in-the-marked-trefoil-cover.md)); 234 additional rows failing the fibre determinant test; seven remaining rows:
\[
\begin{array}{c|r|r|c|c}
p&q&m&\text{bottom monomial of }D&\text{top monomial of }D\\\hline
3&1&2&1&-t^2s\\
21&13&6&t^{-3}s^5&-t^3s^{-6}\\
39&17,23&6&-t^{-2}s^4&t^4s^{-3}\\
45&19&6&t^{-1}s^3&-t^5\\
87&19,55&10&t^{-4}s^8&-t^6s^{-7}
\end{array}
\]
In particular the actual rows \((27,5)\) and \((33,7)\) have the needed \(t\)-span six, but the bottom coefficients \(2-4s+s^2\) and \(s^{-1}-4+4s\) are not units. The two \(q\)'s on each of the indicated double rows are inverses modulo \(2p\) by Schubert's actual equivalence theorem. These four non-trefoil types are not torus types \(q=\pm1\); their actual hyperbolicity is the known-sphere two-bridge result [Hatcher–Thurston, printed p. 231](https://pi.math.cornell.edu/~hatcher/Papers/2-bridgeKnots.pdf#page=7).

For every retained original input row, kill the actual \(J_0\) in exactly its marked presentation, then cyclically freely reduce. One of the three relators is \(K_0^{-1}\) in every row. Deleting \(K_0\) and reducing again gives two empty words and just \(UV^{-1}\) or its rotation \(V^{-1}U\); the replay prints each literal pre- and post-substitution list (up to cyclic choice). This is a Tietze certificate \(\pi_1(X(\mu_J))=\mathbb Z\) for the actual exterior of \(B\). The boundary torus of that actual exterior cannot inject into its cyclic group. The ordinary Loop Theorem gives a physical compressing disk; the slope is the actual preferred longitude since its integral homology kernel is exactly the longitude line. Adding the actual radial annulus in \(\nu B\) gives a genuine embedded spanning disk for the supplied \(B\). Neither this disk certification nor any determinant row solves finite generation of the genuine axis kernel in the four hyperbolic cases. \(\square\)
