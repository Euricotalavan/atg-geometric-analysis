# All primitive figure-eight page slopes at windings eight and twelve are excluded over \(\mathbb F_9\)

Retain the genuine six-hit figure-eight native branch, with the actual alternate \(Y\) the standard figure-eight surgery of coefficient \(\epsilon/(4q)\), \(\epsilon=\pm1\), its accessory core the actual page word \(J=[x^2,t]\) up to the normal-class choices, and \(x\) a primitive simple page slope with a basis completion \(t\). The original true simply connected filling requires \(\pi_1(Y)/\langle\!\langle J^q\rangle\!\rangle=1\). For every \(q\) divisible by four with \(q\equiv2\) or \(3\pmod5\), that necessary quotient is nontrivial for **every** primitive page slope. In particular both \(q=8\) and \(q=12\) are entirely excluded in the native figure-eight branch. No norm or trace-height cutoff, holonomy selection, or unit solver is used.

## 1. An exact marked finite representation for both signs

In the genuine meridian and longitude presentation from the [true figure-eight trace theorem](poincare-r03-native-figure-eight-effective-finite-page-slopes-by-complex-unit-growth.md), §1, use \(X,Y\) for the two page letters, \(L=[X,Y]\) for the longitude, and the meridian conjugations \(X\mapsto XYX,\ Y\mapsto YX\). Write \(\mathbb F_9=\mathbb F_3[\rho]\), \(\rho^2=-1\), and
\[
    (a_0,b_0)=(-1-\rho,-\rho),\qquad \kappa=1+\rho.
\]
For \((a,b)=(a_0,b_0)\) or \((b_0,a_0)\), \(b=a/(a-1)\). The explicit matrices \(X,Y,V\) of the linked trace theorem define the meridian projectively using \(V\), with determinant-one page matrices. They are valid in \(\mathbb F_{81}\): take \(P+P^{-1}=a\), with \(P\ne0\); the \(P\)-denominators \(P-1,P+1,P^2-P+1,P^4+P^3+P^2+P+1\) cannot vanish. Indeed \(a\notin\{2,-2,1\}\), and \(\kappa\ne2\) excludes the last factor by the exact expression for \(\kappa-2\) in the linked theorem. All equations can also be verified directly over the two finite fields by the attached checker. We use \(\mathrm{PGL}_2(\mathbb F_{81})\); normalizing the determinant of \(V\) is unnecessary. The actual commutator trace is \(\kappa\) and \(L\) has exact order five: its distinct eigenvalues \(s,s^{-1}\) satisfy \(T_4(\kappa)=\kappa\), \(T_2(\kappa)=1-\rho\ne\kappa\), so \(s^4=s^{-1}\), not \(s^4=s\). In particular the projective image is genuinely nontrivial.

For the exact marked relation one can check just four cases because \(L^5=I\):
\[
\begin{array}{c|c|c}
 q\bmod5 & \epsilon & (a,b)\text{ for which }V L^{\epsilon4q}
                                   \text{ is scalar}\\ \hline
 3 & + & (a_0,b_0)\\
 3 & - & (b_0,a_0)\\
 2 & + & (b_0,a_0)\\
 2 & - & (a_0,b_0)
\end{array}
\]
Here \(q=8,12\) are convenient representatives. To check the sign algebraically, \(w=\rho\) and \(w^2-2=0\) in the trace notation of the linked theorem. The eigen pairing requires \(g(u)=T_{4q-\epsilon}(\kappa)/T_{4q}(\kappa)\). At \(q=8,\epsilon=+\) this ratio is \(\kappa/T_2(\kappa)=\rho\), giving \(u=1-\rho\) and \((a,b)=(a_0,b_0)\). At \(q=12,\epsilon=+\) the ratio is \(1\), yielding \(u=(-1-\rho)\) and the swapped pair. Reversal of \(\epsilon\) swaps the two \(u\)-roots. Independently the checker **multiplies** the actual matrices and verifies the specified scalar relation and nonscalarity of the opposite slope for that same pair. It also verifies the two meridian conjugations and the literal \(L^5=I\), not simply a polynomial filling relation. Thus each displayed pair gives an honest nontrivial representation of the actual signed \(Y\).

## 2. Complete signed Farey closure, and the fourth power

The finite trace triple starts from \((a,b,b)\) on the principal signed cone and \((a,b,ab-b)=(a,b,a)\) on the other. The two exact Farey updates are
\[
         (A,B,C)\mapsto(A,C,AC-B),\qquad
         (A,B,C)\mapsto(C,B,BC-A).
\]
Together with the axes these two signed Stern–Brocot cones enumerate every primitive unoriented page slope. The [exact small checker](poincare-r03-native-figure-eight-all-slopes-winding-eight-and-twelve-over-nine-check.js) exhausts the entire reachable trace-state set by a queue with duplicates discarded. In either ordering it has 40 states, and the set of all its literal entries is
\[
                 \{0,\ \rho,\ -\rho,\ 1+\rho,\ -1-\rho\}.
\]
No bound on the integer slopes is used; the closure is the complete finite trace orbit.

For \(A=\operatorname{tr}(x)=0\), the determinant-one \(\rho(x)^2=-I\), so the actual \(J\) maps to identity. Otherwise \(d=\operatorname{tr}J=2-(2-\kappa)A^2\) is \(\rho\) or \(-\rho\) by the displayed list. Thus \(\operatorname{tr}(J^2)=d^2-2=0\) in characteristic three, and \(J^4=-I\) by Cayley–Hamilton. Whenever \(4\mid q\), the actual \(J^q\) is therefore projectively trivial for every primitive slope, while the entire image remains nontrivial. This contradicts the exact necessary quotient of the genuine original simply-connected filling. This proves the stated winding exclusion, not any conclusion for the other winding classes.