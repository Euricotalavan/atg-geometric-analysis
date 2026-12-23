# The actual seven-crossing four-center chart has five small marked handlebody targets and an exact conic

Keep the actual oriented genus-two filling trace under the hypotheses of the [seven-crossing chart roster](poincare-r03-seven-crossing-genus-two-null-traces-pack-four-actual-essential-systems-and-force-length-above-four-systoles.md), and use **only** its visit word \(01203415635246\) with mask \(50\), or the simultaneous mirror. After the actual four extreme caps are replaced by their spoke stars, the two true words admit the rank-two analysis below. Write \(C=\det(P_1,S_1)\) in any oriented integral abelianization basis of the actual free target. Exactly five boundary-marked handlebodies with \(|C|\le1\) kill this trace, with the explicit targets in §3. In every other such marked handlebody, \(|C|\ge5\) and every prime divisor of \(|C|\) is \(1\bmod4\). No existence is asserted for a large-\(|C|\) target or for this trace in an arbitrary splitting.

## 1. The four real centers and the two true words

In the actual chart the low extreme faces are the embedded quad with physical crossing vertices \(0,6,5,3\) in boundary order and the embedded triangle \(2,1,4\); the high faces are the embedded quad \(0,1,5,2\) and the embedded triangle \(3,4,6\). These follow by applying rotation after inverse to the actual seven-double visit order and mask. In the convention of that roster the five genuine dart circuits are
\[
 (0,12,20,4),\ (1,17,21,9),\
 (2,23,14,27,10,3,6,19,26,7,22,11,18,15),\
 (5,13,25),\ (8,24,16).
\]
Their heights in that order are \(2,0,1,0,2\). Same-height extreme caps are disjoint, and each true crossing is incident to exactly one low and one high cap. Inside each of the four actual disks, draw radial spokes from its center to the physical crossing vertices it contains. For each crossing \(j\), join its two true spokes to make a genuine edge \(x_j\) from its low-cap center to its high-cap center. The actual four-center graph has the seven ordered endpoint pairs
\[
 (L_0,H_0),(L_1,H_0),(L_1,H_0),(L_0,H_1),
 (L_1,H_1),(L_0,H_0),(L_0,H_1).
\]
The union of the extreme caps retracts to this graph by the four disk-to-star retractions, agreeing at their actual intersection vertices. The extreme caps already contain every old trace edge (even temporal edges belong to high caps and odd ones to low). Deleting a small open disk in the middle face leaves an annulus in that face, which retracts to its outer attaching circuit relative to the rest. Thus the actual punctured original surface retracts to the graph, and the middle face adds the only true surface relation.

Use the genuine spanning tree \(x_0,x_1,x_3\), and close each remaining oriented edge by tree access paths to one fixed center. Denote the based loops of \(x_2,x_4^{-1},x_5^{-1},x_6\) respectively by \(P,Q,R,S\). The trace traverses an old cap edge by the path from its corresponding center, then the next actual crossing changes from that cap to the other through the two marked spokes. Starting at crossing zero with the incoming low edge in the given time direction, even visits contribute \(x_j\) and odd visits \(x_j^{-1}\). This reads the based old trace as \(P Q R S R^{-1} P^{-1}Q^{-1}S^{-1}\), up to a common start change. Along the literal middle circuit above, the sign from the crossing preceding each dart is positive on a high outgoing edge and negative on a low one. Reading this circuit and collapsing the same tree gives \(P R S Q S^{-1}P^{-1}Q^{-1}R^{-1}\). In particular the actual two equations in a quotient killing the trace are
\[
                         PQRS=SQPR,\qquad PRSQ=RQPS.
\]
The four based loops generate the actual surface group and, under each handlebody inclusion, the actual rank-two target. No later word change is assumed to preserve the actual surface individually.

## 2. Every actual free target obeys an exact integral conic

Use the [exact prefix update and higher primitive coefficient test](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2. In an integral abelianization basis write the six signed minors of the four actual images as
\[
 (A,B,C,D,E,F)=(\det(P_1,Q_1),\det(P_1,R_1),\det(P_1,S_1),
        \det(Q_1,R_1),\det(Q_1,S_1),\det(R_1,S_1)).
\]
Because the four images generate the actual \(F_2\), the minors have greatest common divisor one. The degree-two differences of the two product comparisons above are
\[
                A+C+E+F=0,\qquad A+B-E=0.
\]
For instance the inversion pairs for the first comparison contribute \((P,Q),(P,S),(Q,S),(R,S)\); those for the second contribute \((P,R),(P,Q),(S,Q)\). The Plücker identity \(AF-BE+CD=0\) therefore gives
\[
                            C(D-A)=A^2+E^2.
\]
If \(C=0\), then \(A=E=0\) and hence \(B=F=0\). The rank-two span then requires \(Q_1,R_1\) independent and \(P_1=S_1=0\).

If \(C\ne0\), work over the rationals in the basis with \(P_1=(1,0),S_1=(0,1)\); this is a linear variable change, not a target automorphism. Put \(Q_1=(u,y)\), \(R_1=(z,w)\). The two degree-two identities give \(u=y+w,\ z=-1-2y-w\). Simultaneous formal conjugation makes the degree-two logarithm coefficients of \(P,S\) zero, and write \(p,q\) for twice those of \(Q,R\). Use the exact prefix update with \(T\) twelve times the degree-three bracket coefficient vector. For the two balanced relators in the displayed order, its entries divided by six are
\[
\begin{array}{c|ll}
 &X&Y\\\hline
 PQRSR^{-1}P^{-1}Q^{-1}S^{-1}
   &p+y+yw+2y^2&-q-p-w-w^2-y-3yw-2y^2\\
 PRSQS^{-1}P^{-1}Q^{-1}R^{-1}
   &q+p-y+yw&p-w-w^2-y-yw .
\end{array}
\]
Each row is obtained by the update \(T\mapsto T+3(A_0t-u_0s)+\det(A_0,u_0)(A_0-u_0)\) when appending an input letter with degree-one vector \(u_0\) and twice its degree-two coefficient \(t\); \(A_0,s\) are the old prefix data. Balancing cancels each individual degree-three logarithm coefficient. Eliminating \(p,q\) gives
\[
                           y(y+1)+u(u+1)=0 .
\]
Since the actual integral \(A=Cy\) and \(E=Cu\), this is \(A^2+E^2+C(A+E)=0\). Substitution in the Plücker equation yields \(D=-E\). Hence the greatest common divisor of \(A,E,C\) is one.

If \((A,E)\ne(0,0)\), choose a primitive ordered pair \((m,n)\) with ratio \(A:E=m:n\). The integral conic and that greatest common divisor say exactly that, for a common sign,
\[
              (A,E,C)=\pm\frac{(m(m+n),\,n(m+n),\,-m^2-n^2)}{g},
 \qquad g=\gcd(m+n,2).
\]
Indeed the conic determines the indicated rational ray, whose integer vector has greatest common divisor \(\gcd(m+n,m^2+n^2)=\gcd(m+n,2)\). If \(A=E=0\) use \((m,n)=(1,-1)\), which gives \(|C|=1\) as required by primitivity. Thus \(|C|\) is odd (if both \(m,n\) are odd their norm is \(2\bmod8\)), and a prime \(3\bmod4\) dividing it would divide both \(m,n\), since \(-1\) is not a quadratic residue at such a prime. This proves the stated necessary large-order guard.

## 3. Exact words for the five small targets

If \(C=0\), put \(U=P,V=S\) as words with zero degree one, and put \(A_0=Q_1,B_0=R_1\) independent. If one of \(U,V\) is nontrivial, let \(U_k,V_k\) be their first common possibly nonzero formal terms, in degree \(k\ge2\). They are primitive by the exponential-expansion argument cited above, §2. Right-divide the first product comparison by \(QR\) and the second by \(RQ\). At degree \(k+1\) this gives
\[
 [A_0,U_k]-[A_0+B_0,V_k]=0,\qquad
 [A_0+B_0,U_k]+[A_0,V_k]=0.
\]
For example the first comparison is \(U\,\operatorname{Ad}_{QR}V=V\,\operatorname{Ad}_Q U\), and the second is \(U\,\operatorname{Ad}_R V=\operatorname{Ad}_{RQ}U\,\operatorname{Ad}_{RQ}V\). The two coefficient forms after adding \(t\) times the second to the first have determinant \(-1-t^2\) in the \(A_0,B_0\)-basis. At \(t=\pm i\) the first form is nonzero and the second is its multiple \((t-1)/(1+t)\), different at the two roots. The primitive centralizer test applied twice forces \(U_k=V_k=0\), a contradiction. Thus \(P=S=1\) as actual words, and \(Q,R\) form an actual free basis.

If \(|C|=1\), the numbers \(y,u\) in §2 are integers; both \(j(j+1)\) are nonnegative on integers, so \(y,u\in\{0,-1\}\). The four marked base word pairs in those degree-one phases are respectively
\[
\begin{array}{c|c}
 (y,u)&(Q_0,R_0)\\\hline
 (0,0)&(1,P^{-1})\\
 (-1,0)&(S^{-1},S)\\
 (0,-1)&(P^{-1},S^{-1})\\
 (-1,-1)&(S^{-1}P^{-1},P).
\end{array}
\]
Substitution satisfies the two literal product comparisons in the free group on \(P,S\) in every row. To see that the degree-one phase forces the actual word row, put \(Q=Q_0U,R=R_0V\) so both auxiliary words have zero degree one. For their first potentially nonzero degree-\(k\) primitive terms, the respective relations at degree \(k+1\) have the same coefficient forms in every row:
\[
 [P_1-S_1,U_k]-[S_1,V_k]=0,\qquad
 [P_1+S_1,U_k]+[P_1,V_k]=0.
\]
For a direct signed check, in a relator replace each positive \(Q,R\) by \(Q_0U,R_0V\) and each inverse by \(U^{-1}Q_0^{-1},V^{-1}R_0^{-1}\); the forms are the signed sums of the preceding \(P,S\) prefix abelianizations. The arrays of these two sums in the four listed rows are all \(((1,-1),(0,-1))\) and \(((1,1),(1,0))\), respectively. Individual next-degree auxiliary terms cancel, and two auxiliary corrections have degree at least \(2k\ge k+2\). The determinant again is \(-1-t^2\) after the same linear combination, now with ratio \(t/(1+t)\) of the \(P_1\) coefficients, distinct at \(t=\pm i\). The primitive centralizer test forces \(U=V=1\). The original onto property makes \(P,S\) a genuine basis, by Hopficity of the rank-two free group.

Conversely each of the five word models defines an onto map from this actual surface group to \(F_2\) killing the actual trace, and different models have different marked kernels: the zero model kills both \(P,S\), and in each of the other four the basis \(P,S\) fixes the distinct displayed \(Q,R\) values. [Jaco's maximal-rank realization, Lemma 4.1, printed pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes each such kernel on the actual marking by a handlebody, uniquely up to marked homeomorphism by [Biringer–Johnson–Minsky, Lemma 4.2, PDF pp. 15–16](https://arxiv.org/pdf/1011.0021#page=15). The five are therefore actual marked handlebodies, not just abelian shadows. This does not rule out the larger determinant sectors, and it asserts no genus reduction for their gluings.
