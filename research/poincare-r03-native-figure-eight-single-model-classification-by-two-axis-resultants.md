# Exactly which fixed single figure-eight trace models screen every native page slope for windings 2–14?

Keep the actual opposite-sign six-hit reciprocal figure-eight branch and the integral trace family in [the all-root finite roster theorem](poincare-r03-native-figure-eight-effective-finite-page-slopes-by-complex-unit-growth.md), §§4–5. A *single model* here means one residue characteristic, one root of the marked \(P_q\) in its algebraic closure, one actual filling sign, and the resulting projective page representation. It *screens a slope* if the actual original group's quotient to that model is nontrivial by the marked test that \(J^q=[x^2,t]^q\) becomes projectively trivial. For \(2\le q\le14\), a single model screens every primitive page slope exactly for \(q=8,12\), in the already verified characteristic-three models with \(w^2+1=0\). This does not address simultaneous screens by several models or representations outside this trace family.

## 1. The two actual axes force common polynomial roots

Write \(a=1+u,\ b=1+u^{-1},\ w=u+u^{-1}\), \(\kappa=w^2+w-4\), and \(P_q=(T_{8q}(\kappa)-w-1)/(w-1)\), where \(T_j(z)=2\cos(j\arccos(z/2))\) denotes the integral trace polynomial, equivalently \(T_0=2,T_1=z,T_{j+1}=zT_j-T_{j-1}\). Use the positive filling sign integral formula for \(u\) in the linked theorem; the negative sign exchanges \(u\) and \(u^{-1}=w-u\). In every allowed residue field and at every root, \(ab=w+2\ne0\) because \(P_q(-2)=-1\). Likewise \(2-\kappa\) is a unit by the earlier trace theorem.

For one coordinate axis take \(x=X,t=T\), and for the other take \(x=T,t=X^{-1}\), which positively completes the axis. The trace of \(J\) is \(d(A)=2-(2-\kappa)A^2\), with \(A=a\) or \(b\) respectively. This completion formula is independent of the actual based companion choices up to sign/conjugacy and inversions as in the linked theorem. In particular \(J\) itself is **not scalar** on either axis: \(J=I\) contradicts \(d(A)\ne2\); if \(J=-I\) in odd characteristic, then \(x^2tx^{-2}=-t\), forcing \(\operatorname{tr}t=0\), contrary to the other nonzero axis trace. In characteristic two the second case is the first. Cayley–Hamilton gives
\[
 J^q=U_{q-1}(d)J-U_{q-2}(d)I,\quad U_0=1,\quad U_1=d,\quad U_{j+1}=dU_j-U_{j-1}.
\]
Since \(I,J\) are linearly independent in every characteristic on the axes, projective \(q\)-torsion there is equivalent to vanishing of \(U_{q-1}\). Thus if a single model screens all slopes, its residue root is common to the reductions of \(P_q\), \(U_{q-1}(d(a))\), and \(U_{q-1}(d(b))\). All polynomials can be represented in \(\mathbb Z[w]/(P_q)\); the two winding signs swap the two axis polynomials, so their common gcd is unchanged.

## 2. Exact finite classifier and the two non-universal residual fields

[Exact Python/SymPy checker](poincare-r03-native-figure-eight-single-model-classification-by-two-axis-resultants-check.py) computes over \(\mathbb Z\), before any modular gcd. The gcd of the two integer axis resultants, in order from \(q=2\) through 14, is
\[
 (1,1,1,1,1,1,9,1,1,1,24219,1,1).
\]
The second nontrivial value is \(24219=3^4\cdot13\cdot23\), all three primes verified by trial division below five. A common residue root implies that the characteristic divides both integer resultants, even if a polynomial drops degree (the first polynomial is monic). Therefore only these primes need examination. The exact three-polynomial gcd in the indicated finite polynomial ring is \(w^2+1\) for \((q,p)=(8,3),(12,3)\), \(w+4\) for \((12,13)\), and \(w-10\) for \((12,23)\). This covers every extension field too, since the universal root of the finite gcd is necessary in the algebraic closure.

For the positive sign, the last two residue candidates fail other genuine primitive Farey slopes:
\[
\begin{array}{c|c|c|c|c|c}
p&w&(r,s)&A=\operatorname{tr}x&d(A)&U_{11}(d(A))\\ \hline
13&9&(1,2)&9&7&6\\
23&10&(2,-1)&21&4&1
\end{array}
\]
Here the two words can be taken as \(XT^2\) and \(X^2T^{-1}\), so the trace computations are just single signed Farey steps. Scalar \(J=I\) is excluded by \(d\ne2\); \(J=-I\) is excluded by \(d\ne-2\). The nonzero \(U_{11}\) therefore gives a genuine nonscreened slope. The actual opposite filling sign swaps \(a,b\); the signed quarter-turn \((r,s)\mapsto(-s,r)\) identifies the two trace rosters including their companions by the exact trace theorem, so each miss transfers to the opposite sign. The p=3 candidates are all-slope screens for both signs by [the verified literal F9 matrix proof](poincare-r03-native-figure-eight-all-slopes-winding-eight-and-twelve-over-nine.md). The two roots of \(w^2+1\) are conjugate by Frobenius; all conjugate models and all further scalar extensions retain the same vanishing tests.

Thus scanning more characteristics cannot find another universal **single** model for \(2\le q\le14\). A proper individual screen may still participate in an all-slope union of several screens. Nothing here proves or disproves such a union, or asserts realizability of any candidate manifold.
