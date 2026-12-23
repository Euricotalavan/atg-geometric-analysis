# The signed nonunit N2 arithmetic admits infinite Pell controls

This is a **numerical control family** for the necessary conditions from the [actual signed Walker roster](poincare-r03-native-N2-nonunit-reference-walker-roster-is-explicit.md), §4, and the [actual signed-divisor test](poincare-r03-native-N2-signed-divisors-finite-both-onto-and-total-zero-recognition.md), §§1–2. It does not construct a reference splitting, realize an original \(N2\) exterior or its slopes, or give a trivial fundamental group. The point is that the completely signed homology determinant, singleton Casson integrality and original one-equation two-turn Casson test **alone** have infinitely many mutually distinct nonunit integer solutions with both phase integers positive.

## 1. An increasing positive odd Pell sequence

Normalize the overall orientation sign of the numerical equations to \(\eta=1\), so the actual signed total coordinate would be \(N=S=x+y\). Define pairs of positive integers \((v_j,N_j)\) by
\[
 (v_0,N_0)=(1,1),\qquad
 (v_{j+1},N_{j+1})=(5v_j+4N_j,\;6v_j+5N_j).
\]
Indeed multiplication of \(3v+N\sqrt6\) by the norm-one element \(5+2\sqrt6\) gives \(3(5v+4N)+(6v+5N)\sqrt6\), so the norm \(9v^2-6N^2=3\) stays fixed. Thus
\[
                          3v_j^2-2N_j^2=1 .
\]
Both coordinates stay odd by the displayed recurrence, and \(N_j\) is strictly increasing. For \(j\ge1\) one has \(N_j\ge11\) and \(0<v_j<N_j\), since \(v_j^2=(2N_j^2+1)/3<N_j^2\) once \(N_j>1\). Reduction of the Pell relation modulo three gives \(N_j^2\equiv1\bmod3\).

## 2. The exact determinant and signed Walker equation

For any of these \(j\ge1\), put \(N=N_j,v=v_j\), and choose the numerical reference parameters and phase pair as
\[
 p=2N,\qquad t=2N-2,\qquad
 x=(N+v)/2,\qquad y=(N-v)/2.
\]
The two phase integers are strictly positive and their total is \(N\). In the marked meridian coordinates the two formal slopes \((p,1),(1,t)\) are primitive. The signed quantities are
\[
 A_0=4N-4,\qquad D_0=4N(N-1)-1=A_0N-1,\qquad
                         D_*=D_0-A_0N=-1.
\]
Thus \(D_0>1\) is odd, \(\gcd(D_0,A_0)=1\), and the exact signed determinant condition holds. For \(D_*=-1\) the one-sign formula for the necessary Walker integer is
\[
 M_N=\frac{N\bigl[12-A_0(N-2)\bigr]}{12}
      =\frac{N(-N^2+3N+1)}3.
\]
This is an **odd** integer: its numerator factor \(-N^2+3N+1\) is odd, and is divisible by three because \(N^2\equiv1\bmod3\). The exact singleton comparison therefore passes its necessary integral Casson test for either \(r=\pm1\): the value forced by the signed formulas is
\[
                          C_N=\frac{M_N+rN}{2}\in\mathbb Z .
\]
Here \(C_N\) denotes the *numerically forced value*, not an asserted Casson invariant of a physically realized reference manifold.

Finally take \(u=N\) and \(w=(N+r)/2\), so \(u=2w-r\) is an odd integer of magnitude at least three, and \(|w|\ge5\). From the exact Pell relation,
\[
              N-4xy =N-N^2+v^2=\frac{-N^2+3N+1}{3},
              \qquad u(N-4xy)=M_N .
\]
These are precisely the necessary signed divisor equation and both-turn conditions. The associated discriminant is \(N^2-4xy=v^2\), of the required parity, so the square test also passes exactly. As a first linked row of numbers, \(N=11,v=9\) gives \((p,t)=(22,20)\), \((x,y)=(10,1)\), \(D_0=439\), \(D_*=-1\), \(M_N=-319\), and \(w=5\) or \(6\) depending on \(r\). The [exact recurrence check](poincare-r03-native-N2-nonunit-marked-arithmetic-has-infinite-pell-controls-check.js) replays these identities for the first ten nontrivial rows; the induction and equalities above prove them for the entire family. The strict increase of \(N\) and of \(D_0\) shows these controls are not repetitions of one fixed numerical reference. No geometric extra hypothesis or original-group implication is being verified by this replay.


## 3. Two infinite control families at a genuinely fixed winding number

The necessary arithmetic remains infinite even **with a fixed positive winding magnitude** \(q=4\) or \(q=5\). This is a second family, not a property of the Pell recurrence. Keep the same orientation normalization \(\eta=1\). For any integer \(j\ge1\), put
\[
 p=360j,\qquad t=-p-58,\qquad
 N=\frac{p(p+58)}{60}=6j(360j+58).
\]
Consequently \(A_0=-60\) and \(D_0=-60N-1\). The numerical meridians \((p,1),(1,t)\) are primitive; \(D_0\) is negative odd of magnitude \(>1\), \(\gcd(D_0,A_0)=1\), and \(D_*=D_0-A_0N=-1\). The increasing positive integers \(N\) are all divisible by six. Choose
\[
               x=\frac{5N}{6},\qquad y=\frac{N}{6},\qquad u=-9 .
\]
The turns are positive and their total is \(N\). For \(r=+1\) choose \(w=-4\), and for \(r=-1\) choose \(w=-5\), so the exact identity \(u=2w-r\) holds in both cases. Thus the positive numerical winding \(q=|w|\) is constant in each of the two separate sequences.

The exact one-sign Walker formula gives the signed integer
\[
 M_N=\frac{N[12+60(N-2)]}{12}=N(5N-9).
\]
Since \(N\) is even, the singleton value forced by the signed equations, \(C_N=(M_N+rN)/2\), is an integer for either \(r\). Direct substitution gives
\[
 u(N-4xy)=-9\left(N-\frac{5N^2}{9}\right)=M_N,\qquad
                         N^2-4xy=\left(\frac{2N}{3}\right)^2 .
\]
This is the required signed divisor equation, with the discriminant of the same parity as \(N\). All these identities are also checked for the first ten rows in the appended part of the unchanged-prefix [exact runner](poincare-r03-native-N2-nonunit-marked-arithmetic-has-infinite-pell-controls-check.js). The magnitudes of \(D_0\) and \(N\) are unbounded at each fixed \(q\). In particular, simply prescribing either one of these two winding numbers in the displayed necessary arithmetic does not give a finite list of possible numerical references or turn pairs. Neither sequence asserts that any of its rows is realized by the actual native chart.
