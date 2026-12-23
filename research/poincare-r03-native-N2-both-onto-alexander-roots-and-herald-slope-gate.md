# Exact Alexander-root types and a nonuniform representation gate for the actual both-onto N2 exterior

Keep the genuine both-onto reduced \(N2\) exterior with the actual two phase integers \(x,y\), both nonzero, and the actual integral homology sphere \(Y=E(\lambda)\). Put \(S=x+y,\ N=\eta S,\ P=xy\) and \(\epsilon=D_*=\pm1\) in the [signed actual Alexander computation](poincare-r03-native-N2-actual-both-onto-old-core-alexander-polynomial-from-signed-returns.md), §§1–2, and the [signed divisor test](poincare-r03-native-N2-signed-divisors-finite-both-onto-and-total-zero-recognition.md), §1. Assume \(|N|\ge3\). The literal old core has one of the four exact Alexander-root types below. In the three cases with a unit root the genuine exterior has irreducible \(SU(2)\) characters issuing from an abelian character, and all sufficiently large denominators in the marked \(1/n\) filling family give nontrivial \(SU(2)\) representations. This last bound is **per actual exterior**, does not assert a uniform bound, and does not by itself rule out the actual original slope.

## 1. Root locations and strict multiplicities

Use \(T\) for the genuine deck variable, and put \(\xi=2-T-T^{-1}\), the negative of the previous \(z^2\). The Laurent polynomial is
\[
         F(\xi)=1+\epsilon\big[(4P-N)\xi-P\xi^2\big].
\]
At \(\xi=0\) its sign is positive; at \(\xi=4\) its sign is \(-\operatorname{sign}(\epsilon N)\) because \(F(4)=1-4\epsilon N\). At \(\xi=2\) its sign is \(\operatorname{sign}(\epsilon P)\). Indeed, for same-sign nonzero integers \(x,y\) one has \(|P|\ge |x+y|-1=|N|-1\), by minimizing the product of two positive integers of fixed sum. Hence \(4P-2N\) has the sign of \(P\) and absolute value at least \(2|N|-4\ge2\), including when \(N\) has the opposite sign to \(P\). For opposite signs the magnitudes of the two turns differ by \(|N|\); their product has magnitude at least \(|N|+1\), and the same strict sign and bound apply. Thus none of the three test values vanishes.

The leading coefficient of \(F\) as a quadratic is \(-\epsilon P\). Its sign at both real infinities, together with its strict signs at \(0,2,4\), gives the following two disjoint open root intervals in each case:
\[
\begin{array}{c|c|c|l}
 \operatorname{sign}(\epsilon P)&\operatorname{sign}(NP)&
   \text{intervals for the two }\xi\text{ roots}&
   \text{two reciprocal pairs of }T\text{ roots}\\ \hline
 -&+&(0,2),(2,4)&\text{two nonreal unit-circle pairs}\\
 -&-&(0,2),(4,\infty)&\text{one unit-circle pair, one negative real pair}\\
 +&+&(-\infty,0),(2,4)&\text{one positive real pair, one unit-circle pair}\\
 +&-&(-\infty,0),(4,\infty)&\text{one positive real pair, one negative real pair}
\end{array}
\]
Each root interval follows from opposite signs at its two ends, and there are exactly two distinct simple real \(\xi\)-roots since \(F\) is quadratic. In each interval \(T+T^{-1}=2-\xi\) gives the stated type: a real number in \((-2,2)\) gives a nonreal unit pair, one above \(2\) a positive real pair, one below \(-2\) a negative real pair. The correspondence is unramified at every root, since only \(T=\pm1\) are critical for \(\xi(T)\); these were excluded by the strict endpoint signs. Thus all four roots are simple, and no root is \(0\) after multiplying the Laurent polynomial by \(T^2\), since its constant coefficient then equals \(-\epsilon P\ne0\). No conclusion outside the stated \(|N|\) and nonzero-turn hypotheses is needed.

## 2. What a unit root gives for the marked filling family

Apply [Herald, *Existence of irreducible representations for knot complements with nonconstant equivariant signature*, Theorem 1 and Corollaries 2–4, printed pp.22–23 / physical pp.2–3](https://www.maths.ed.ac.uk/~v1ranick/papers/herald1.pdf#page=2). Its hypotheses concern a homology-knot exterior, and Corollary 4 explicitly allows a knot in an integral homology sphere, not just one in a previously recognized standard sphere. Here the genuine knot is the old \(\lambda\)-core in \(Y\), with meridian exactly \(\lambda\) and preferred zero longitude exactly \(\ell\). For any unit root \(e^{2i\alpha}\) in the table, \(0<\alpha<\pi\), Corollary 2 gives an irreducible \(SU(2)\) family approaching the abelian character with meridional eigenvalue \(e^{i\alpha}\). The actual marked longitude of that abelian character is trivial.

The simple root also meets the extra transversality hypothesis of Corollaries 3–4. Indeed the determinant of Herald's real-analytic Hermitian Seifert family along \(e^{i\alpha}\) is the symmetric Alexander polynomial times a smooth nonzero factor at this nonidentity root (their definition and determinant comparison, printed pp.22,34). It has a simple zero there. Thus precisely one eigenvalue can vanish and its derivative is nonzero: a Hermitian analytic one-parameter family has local analytic eigenvalue functions, so otherwise their product would vanish to order at least two. With one crossing eigenvalue the same-direction requirement is automatic. Consequently there exists a finite \(n_0(E)\) for which every actual filling with slope \(\lambda+n\ell\), \(|n|\ge n_0(E)\), has nontrivial \(SU(2)\) representation and therefore nontrivial fundamental group. This uses the genuine family on the literal old cusp. It does not give a knot-independent \(n_0\), exclude a prescribed winding below it, or give an obstruction in the row without unit roots.
