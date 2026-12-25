# The actual finite unit three-product restoration has an exact graded three-row Floer register

Retain the real \(+3\) restoring comparison in the [actual finite-unit correction-term theorem](poincare-r03-the-actual-finite-unit-charge-three-product-opposite-has-a-signed-reducible-surgery-correction-term-register.md), and its [graded sign-pair veto](poincare-r03-the-actual-positive-three-restoration-cannot-connect-the-two-opposite-correction-term-signs.md). Use \(\mathbb F=\mathbb F_2\), let \(r\ne0\) be the true signed reciprocal denominator of the actual opposite \(X=X_H\), and set
\[
 \begin{gathered}
 v=V_0(R_\rho)=V_1(R_\rho)=(d(Y)-d(X))/2,\quad
 R=\dim_{\mathbb F} HF_{\rm red}^+(X),\\
 \delta_i=\sum_{s\equiv i\pmod3}\dim_{\mathbb F} A_s^{\rm red}(R_\rho).
 \end{gathered}
\]
Then \(v=0\) or \(1\). All three actual surgery spin-c rows have the same reduced rank \(R\), and their reduced modules are killed by \(U\) and supported in just one degree relative to their own tower bottom. Write \(\epsilon\in\{0,-1\}\) for that common relative degree. If \(v=0\), then \(V_s=0\) for all \(s\ge0\), and \(\delta_0=\delta_1=\delta_2=R\). If \(v=1\) and \(\epsilon=-1\), then \(V_2=0\) and the same rank equalities hold. If \(v=1\) and \(\epsilon=0\), then the actual remaining possibilities satisfy
\[
 \begin{gathered}
   V_2,V_3\in\{0,1\},\quad V_3\le V_2,\quad V_4=V_5=\cdots=0,\\
   \delta_0=R-2V_3,\qquad \delta_1=\delta_2=R-V_2.
 \end{gathered}
\]
In particular in every retained case \(\sum_i\delta_i+2\sum_{s\ge2}V_s=3R\). These are constraints on the actual restoring knot in the known finite original, not on the different switched \(\gamma\).

## 1. The six genuinely oriented opposite comparator rows

Write \(u=|r|\). In the actual orientation of the preceding theorems, the true signed comparator table with its ordinary reduced Floer module is
\[
\begin{array}{c|c|c|r|r|r}
 K &r & d(X)& R&\epsilon&\text{necessary actual }d(Y)\\ \hline
 \text{right trefoil}&>0&-2&u-1&0&-2\\
 \text{right trefoil}&<0&0&u&-1&2\\
 \text{left trefoil}&>0&0&u&0&2\\
 \text{left trefoil}&<0&2&u-1&-1&2\\
 \text{figure-eight}&>0&0&u&-1&2\\
 \text{figure-eight}&<0&0&u&0&2
\end{array}
\]
where \(R=0\) rows are discarded by the actual injected non-L-space condition. The correction terms and the first and last columns about \(d(Y)\) follow from the signed plateau and the already proved graded sign-pair veto; we verify here the reduced-module degrees rather than inferring them from Euler characteristics.

By [Hendricks–Manolescu, §§8.1–8.2, Figures 15–17, physical pp. 51–54](https://web.stanford.edu/~cm5/hfi.pdf#page=52), the thin complexes of the standard trefoils consist of their three-generator staircases, and the figure-eight is a point and one square. The Maslov degree of a thin basis element at \((i,j)\) is \(i+j-\tau(K)\). For the right trefoil positive reciprocal surgery the full tower calculation in §1 of the graded sign-pair veto gives
\[
                         HF_{\rm red}^+(S^3_{1/u}(K))=\mathbb F_{-2}^{u-1},
                         \qquad d=-2.
\]
For the left trefoil use its negative staircase (the reflected dual of the right one): generators at \((0,-1),(-1,-1),(-1,0)\) of Maslov degrees \(0,-1,0\), with each of the two endpoints mapping by the differential to the middle generator. Include all their \(U\)-translates. The quotient \(A_0^+=C\{\max(i,j)\ge0\}\) has its tower bottom in degree zero and one additional degree-zero class killed by \(U\): the two endpoint classes in the displayed positions are cycles, the sum is the bottom of the tower lifted from higher translates, and an individual endpoint is independent modulo the tower. The complex \(B^+=C\{i\ge0\}\) has only its degree-zero tower. For \(|s|\ge1\) there is no reduced \(A_s^+\), as follows also by the genus-one large-surgery cut (the discarded corner contains both endpoints or the middle in the corresponding translated pair). The exponents \(V_s,H_s\) vanish for \(s\ge0\), respectively \(s\le0\). In the figure-eight square take the top corner at \((0,0)\) of degree zero, its two lower adjacent generators at \((-1,0),(0,-1)\) of degree \(-1\), and their common boundary at \((-1,-1)\) of degree \(-2\), with the differential of the top corner the sum of the two adjacent ones. The separate point is at \((0,0)\) in degree zero. In \(A_0^+\) the two adjacent generators give the one reduced class of degree \(-1\) modulo the sum boundary, killed by \(U\); the point gives the tower. This is also the explicit \(A_0^+\) calculation in §8.2 of the cited paper, physical p. 54. Again \(V_0=H_0=0\), no other nonzero nonnegative \(V_s\), and no reduced groups at \(|s|\ge1\).

For positive \(1/u\), these latter two comparison cones have zero tower exponents on all repeated \(s=0\) entries. By the tower-kernel formula there is only the single infinite tower and no finite tower-only summands. Each of the \(u\) real repeated reduced entries contributes one reduced vector, by [Gainullin Proposition 15 and Corollary 14, physical pp. 11–12](https://arxiv.org/pdf/1411.1275#page=12). The absolute shifts on these repeated \(s=0\) entries are equal: its degree-zero tower bottom in each maps by \(U^0\) to both adjacent \(B\)-towers, whose grading therefore agrees along the repeated stretch, calibrated by the correction term zero. Thus all the reduced vectors are in degree zero for the left trefoil positive reciprocal and degree \(-1\) for the figure-eight positive reciprocal. They are killed by \(U\) in the **reduced quotient**, since its entire grading support is a single degree and \(U\) lowers degree by two; there is no assumption of an arbitrary module splitting of the reduced source maps.

For a negative reciprocal use \(S^3_{-1/u}(K)=-S^3_{1/u}(\bar K)\) in the actual signed orientation. The absolute duality and exact sequence give the degree transform \(g\mapsto -g-1\) on reduced \(HF^+\): the orientation reversal duality takes degree \(g\) to the dual \(HF^-_{-g-2}\) class, by [Ozsváth–Szabó, proof of Proposition 4.2, physical p. 21](https://arxiv.org/pdf/math/0110170#page=21); then the reduced \(HF^+\)-to-\(HF^-\) connecting map lowers degree by one. In field coefficients the dual reduced ranks agree, the \(U\)-actions are dual, and \(d\) negates. Since the figure-eight is amphichiral, this gives the three negative rows as stated, including the relative grading \(-\epsilon-1\). We have not independently reoriented any of the actual manifolds.

Finally the actual positive order-three lens factor changes only the absolute shift in every spin-c structure, not these relative reduced gradings or ranks. This is exactly the connected-sum module comparison of the graded sign-pair proof (lens factor has a single free \(HF^-\) generator). Consequently the actual \(+3\) surgery row \(i\) has
\[
                      HF_{\rm red}^+(Y_3(R_\rho),i)=\mathbb F_{D_i+\epsilon}^{R},
                         \qquad D_i=d(Y_3(R_\rho),i).
\]

## 2. Apply the genuine three-row cone and its absolute tower grades

Use the same actual \(A_s^T,B_s\) exponents for \(R_\rho\) in the IHS L-space \(Y\) as the preceding graded veto. In addition to \(H_{-s}=V_s\), we have \(H_s=V_s+s\). Indeed the vertical projection in the unshifted doubly filtered grading has degree zero, whereas the horizontal projection, \(U^s\) shift and basepoint-exchange symmetry together have degree \(-2s\). On an element sufficiently high in the common \(A_s^T\) tower, equality of degrees of its two actual images in copies of \(HF^+(Y)\) therefore gives exactly \(H_s-V_s=s\). This uses the same absolute source shift for both \(B\)'s and does not require that the source is the standard sphere.

Apply the pure-tower kernel decomposition of [Gainullin Lemma 13 and Corollary 14, physical pp. 10–11](https://arxiv.org/pdf/1411.1275#page=10), as in the actual graded veto where the transfer from ordinary sphere to IHS L-space was checked explicitly. The actual \(i\)-row has indices \(s=i+3j\), \(j\in\mathbb Z\). For \(i=0\) the finite tower lengths, on both tails, are \(V_{3n}\) for \(n\ge1\). For \(i=1\) they are \(V_{3n-1}, V_{3n+1}\) for \(n\ge1\), respectively on negative and positive tails, with the distinguished tower from \(j=0\). For \(i=2\) the two lists are the same by \(H_{-s}=V_s\) with the distinguished tower at \(j=-1\) when \(V_2<V_1\). In the tie \(V_2=V_1\) one may choose the indicated other center, or keep Gainullin's tie convention and replace the first entry \(V_2\) of a finite tail by the equal \(V_1\); the total lengths are unchanged. Thus the finite pure-tower total ranks on the actual three spin-c rows are
\[
                   T_0=2\sum_{n\ge1} V_{3n},\qquad
                   T_1=T_2=\sum_{n\ge1}(V_{3n-1}+V_{3n+1}).
\]
Here and below \(V\) always belongs to the actual \(R_\rho\).

Each finite pure-tower module injects into the **full reduced target**, with its grading, by the actual tower-divisibility argument of §2 of the preceding graded veto. Also, the full kernel modulo the tower-only kernel is the direct sum of actual \(A_s^{\rm red}\)'s on that row as graded vector spaces, because the tower-only map surjects. This is the projection/linear argument of Gainullin Proposition 15, and uses the actual tail exponents. Consequently \(R=T_i+\delta_i\) for each row; no module splitting between the finite pure-tower terms and arbitrary \(A_s^{\rm red}\)'s has been assumed. All the finite pure-tower gradings differ from \(D_i\) by an even integer by the exact absolute recursion in Lemma 13.

The sign-pair veto and preceding actual correction-term table give \(v\in\{0,1\}\). If \(v=0\), monotonicity gives \(V_s=0\) for all \(s\ge0\), so all \(T_i=0\). If \(v=1\) and \(\epsilon=-1\), the actual odd relative reduced degree cannot contain any of the finite pure-tower modules just described; in particular the \(V_2\) block of row \(i=1\) vanishes. Thus \(V_s=0\) for \(s\ge2\) and again all \(T_i=0\).

If \(v=1\) and \(\epsilon=0\), then by monotonicity all \(V_s\) for \(s\ge1\) are at most one. The first positive-index finite summand in the actual \(i=1\) row has length \(V_4\) and bottom degree
\[
               D_1+2(H_1-V_4)=D_1+2(2-V_4)
\]
by the same exact grading recursion; here \(H_1=V_1+1=2\). If \(V_4\ne0\), then \(V_4=1\) and this summand is a nonzero vector at \(D_1+2\), forbidden by the actual \(\epsilon=0\) target. Hence \(V_4=0\), so all later \(V_s=0\), and the only possibly positive further terms are \(V_2,V_3\in\{0,1\}\), with \(V_3\le V_2\). The finite ranks become \(T_0=2V_3,T_1=T_2=V_2\). The announced per-row constraints follow. This also shows, for example, that a reduced rank-one actual opposite cannot have \(V_3=1\). It is not a determination of the actual knot Floer complex, a genus bound from the comparator, or a sufficiency test for any original finite group.
