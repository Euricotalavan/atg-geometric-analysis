# Four marked filling coordinates are proper in the genuine strict reciprocal N2 chart

Keep the actual strict high-contact reciprocal two-splitter \(N2\) chart and all hypotheses of the signed winding-two criterion for a trivial actual original group. In its actual \(\mu\)-first four-cusp reference let the four marked integer coordinates be
\[
                         r,\quad s,\quad a-T,\quad b-T,\qquad T=r+s ,
\]
using the true original dual recoveries \(a,b\) and the genuine twist coordinates. For any fixed bound on **one** of these four absolute values, the necessary signed polynomial gate leaves only finitely many ordered reference/candidate rows with \(|L|>1\). The small-linking rows can already be recognized. Equivalently all four marked slope coordinates go to infinity together along any unbounded sequence of remaining necessary rows. This is proved arithmetically with the actual slope registration; it does not assume parent hyperbolicity.

Consequently, **if** the at most four actual \(\mu\)-first four-cusp parents admit complete finite-volume hyperbolic structures, the entire genuine strict reciprocal branch reduces to one effective finite ordered candidate list. One would not need to prove hyperbolicity of every possible short partial filling. No hyperbolicity of any parent, removal of that finite list, forcing of this particular chart, or general original recognition is asserted.

## 1. The real first fill and its four retained coordinate meanings

The [actual four-reference construction](poincare-r03-native-N2-four-marked-reciprocal-five-cusp-crossing-circle-mothers.md), §§1–2, puts the genuine common old \(J_0\) and two dual \(A^\vee,B^\vee\) components in a standard reference sphere, with the actual upper/lower crossing discs outside the retained \(J_0\) tube. It gives the precise reference slopes
\[
            \bigl(a-T,\ b-T,\ \delta/k,\ 1/(-r),\ 1/(-s)\bigr),
\qquad
            (m,u)=(m_0+10r,u_0+10s),\quad
            (m_0,u_0)\in\{-2,2\}\times\{3,7\}.
\]
The actual sign on each disk longitude is fixed in that geometry; the preferred correction is **subtract** \(r+s\) from each true integral recovery, not add it. The [genuine signed original winding](poincare-r03-native-N2-common-pillowcase-orientation-gives-a-signed-casson-fox-gate.md), §1, says that for triviality of the original group the actual old slope is \(\lambda-2\ell\) with the common orientation, so \(\delta/k=-1/2\). First fill just this genuine \(J_0\)-tube along that slope. It is the actual standard genus-one unknot filling on the genuine \(J_0\), of meridional numerator one, not closed recognition by a group calculation. The other four actual tori are literally retained. In particular their preferred bases also remain the preferred bases in that new sphere: the real \(J_0\) links each other component zero, and its old preferred longitude is zero in the five-tube abelianization. Thus the first surgery kills just the \(J_0\) meridian in first homology and leaves the ordinary self-framing coefficients of all four true peripheral curves unchanged. Alternatively one can simply keep the four precisely transported reference bases on the same four tubes. Call the resulting true marked four-cusp exteriors the \(\mu\)-first parents, without implying torus injectivity or geometry.

The actual four remaining meridian words in their fixed bases are now
\[
        (a-T)m_A+\ell_A,\quad (b-T)m_B+\ell_B,\quad
                         m_X-r\ell_X,\quad m_Y-s\ell_Y .
\]
The signs and the integer directions are part of the result. An overall orientation reversal of any individual component reverses both basis curves simultaneously and does not change those integers.

## 2. Exact properness of the four coordinates

Set \(p_0=m_0/2,\ q_0=(u_0-5)/2,\ S_0=p_0+q_0\in\{-2,0,2\}\). Let \(P=r+p_0,\ Q=s+q_0,\ L=P+Q-1=T+S_0-1\) be the true signed variables. The [closed signed polynomial identity](poincare-r03-native-N2-strict-two-twist-closures-have-an-exact-signed-conway-polynomial-gate.md), §§1–3, is
\[
 \begin{split}
       ab &= L^2+\epsilon,\qquad \epsilon=\pm 1,\\
       3\epsilon\,\operatorname{signat}(B_0)
          +(a+b)(L^2-\epsilon-2)
         &= 2(L^3-L)+72L+24(1-S_0)-144PQ ,
 \end{split}
\]
where \(B_0\) is the true two-dual integral framing matrix. It is a necessary equation for the actual trivial-group original filling, not a sufficient recognition. The [small-linking theorem](poincare-r03-native-N2-balanced-marked-returns-and-small-linking-recognize-the-actual-original-fill.md), §1, treats \(|L|\le1\), including zero-product recoveries, so assume \(|L|\ge2\).

**One short crossing-circle coordinate.** For \(h=2P-1\), use \(Q=L+1-P\) to divide the equation by \(K=L^2-\epsilon-2>0\):
\[
 \begin{split}
 (a+b-2L) K
      &=\bigl[2(\epsilon+1)-72h\bigr]L+36h^2-12-24S_0
                                   -3\epsilon\,\operatorname{signat}(B_0).
 \end{split}
\]
Here \(h\) is a nonzero odd integer. The remainder on the right never vanishes for \(|L|\ge2\). If \(\epsilon=1\), signature is \(2\operatorname{sgn}(a+b)\) because the product is positive; the last term is \(2\bmod4\) while every other term is \(0\bmod4\). If \(\epsilon=-1\), the signature is zero, and a vanishing remainder gives \(-6hL+3h^2-1-2S_0=0\). Reduction modulo three forces \(S_0=-2\); hence \(2hL=h^2+1\). Then \(h\mid1\), so \(h=\pm1\) and \(L=\pm1\), excluded. In particular
\[
        |L|^2-3 \ \le\ (72|h|+4)|L|+36h^2+66 .
\]
If \(|L|\ge74|h|+10\), writing \(d=|h|\ge1\) the left side minus this upper expression is at least
\[
       (74d+10)(2d+6)-36d^2-69=112d^2+464d-9>0,
\]
a contradiction. Thus \(|L|\le74|h|+9\). A bound \(|r|\le N\) gives \(|h|\le2N+3\), hence \(|L|\le148N+231\). The exact identity is symmetric in \(P,Q\), so the same bound holds from \(|s|\le N\). This also gives a finite necessary roster for any fixed genuine signed value of one individual marked return, not just their imbalance.

**One short dual recovery coordinate.** Suppose \(|a-T|\le N\), and put \(j=a-L=(a-T)-(S_0-1)\), so \(|j|\le N+3\). The true nonzero integer \(a=L+j\) divides \(j^2+\epsilon\) because \(ab=L^2+\epsilon\). This remainder cannot be zero for a row with \(|L|\ge2\). Indeed zero requires \(\epsilon=-1,\ j=\pm1\), and then \(a+b=2L\). The exact original equation just displayed, with \(\epsilon=-1\) and signature zero, forces
\[
               6P Q=3 L+1-S_0 .
\]
Modulo three this gives \(S_0=-2\), so \(2PQ=L+1=P+Q\) and \((2P-1)(2Q-1)=1\). The only integer possibilities are \((P,Q)=(0,0),(1,1)\), again \(|L|=1\), a contradiction. Hence \(|a|\le j^2+1\), and
\[
                    |L|\le |a|+|j|
                           \le (N+3)^2+(N+3)+1.
\]
The same argument applies to \(|b-T|\le N\).

It follows that if any one of the four indicated coordinate magnitudes is at most \(N\), then
\[
                    |L|\le\max\{148N+231,(N+3)^2+(N+3)+1\}.
\]
There are finitely many such \(L\). For each \(|L|\ge2\), enumerate the two nonzero products \(L^2\pm1\), every signed ordered divisor pair, and four true reference choices. The exact polynomial identity fixes \(PQ\) from that data, and \(P+Q=L+1\) gives at most two ordered pairs. These then fix \((r,s,m,u)\) and the actual \(d\) in those references. This is an effective finite bound resulting from a short **actual** slope coordinate, not an independent determinant assumption or an assertion that all of the rows can occur.

## 3. Conditional application to simultaneous long filling

For any one of the actual parents, **if** its interior has a complete finite-volume hyperbolic metric, choose pairwise disjoint horoball cusp neighborhoods and take Euclidean vectors for the fixed integral bases above on their boundary tori. For a dual slope the geodesic length of \(v+t w\), with \(w\) its actual meridian vector and \(v\) its actual longitude vector, is at least \(|t|\lVert w\rVert-\lVert v\rVert\), where \(t=a-T\) or \(b-T\). For a crossing-circle slope use its actual longitude for \(w\) and its actual meridian for \(v\); the sign of \(t=-r\) or \(-s\) does not affect this bound. Every \(w\ne0\). Thus a fixed integer \(N\), chosen from verified lower bounds on the four \(\lVert w\rVert\) and upper bounds on the four \(\lVert v\rVert\), makes all four lengths greater than six whenever all four actual coordinate magnitudes exceed \(N\).

[Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1, physical p.12](https://people.maths.ox.ac.uk/lackenby/word8-12.pdf#page=12) applies simultaneously to the collection of these four actual slopes on the four boundary tori of such a genuine hyperbolic parent. In particular it yields infinite fundamental group for their actual filling, contradicting triviality. There is no need to assume any geometry of the closed filling or classify signs of its new cusps. An actual trivial-group row must therefore have at least one of its four coordinate magnitudes \(\le N\); §2 already makes the whole row finite. With such metric certificates on all four actual parents, take the maximum of their four chosen values of \(N\). The previously recognized \(|L|\le1\) rows can be set aside, including the unbounded free recovery coefficient in the zero-product case. This proves the stated conditional finite reduction with no induction over further short partial fills and no unconditional hyperbolicity assertion.
