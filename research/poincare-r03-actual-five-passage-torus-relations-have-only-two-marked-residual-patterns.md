# Actual five-passage torus relations have only two marked residual patterns

Keep the actual torus opposite and genuine \(t,E,F,L,D\) of the [four-passage register](poincare-r03-the-actual-torus-opposite-has-an-exact-four-passage-angle-register.md), with the same \(a,s,\lambda\) and true parity. A genuine five-passage relation with two translations is possible only in the actual \(r=7,\ |\operatorname{tr}(tL)|/2=\cos(3\pi/7)\) case, and both its translation exponents must be \(1\) or \(-1\). Every genuine five-passage relation with four translations forces \(\langle t,L\rangle=\widehat B\) as an actual marked subgroup. Thus outside the stated trace exception, failure of generation by the particular pair \((t,L)\) makes the five-passage test empty. Neither surviving pattern is asserted to occur or to force a finite original.

## 1. The two-translation pattern gives the same strict threshold as four passages

The old parity leaves zero, two or four translations. Strict matrix positivity excludes zero; if exactly two translations are cyclically adjacent, the old opposite-signed off-diagonal test excludes that case as well. Otherwise the reduced cyclic order, started at the correct reflection, is
\[
                    P(w)C(u)P(z)C(v)P(y),
             \qquad u=\lambda^m,\ v=\lambda^n,\quad mn\ne0.
\]
Here \(P,C\) are the actual projective lifts of the three reflection and two translation passages, not arbitrary matrices of these forms. Write the same \(H(w)=as(w+w^{-1})\), \(J(w)=s^2/w+a^2w\), and \(P(w)C(u)=K(w)D(u)\) as in the old proof. If the actual word closes, its projective equality is
\[
                 MD(v)=\pm P(y)^{-1},\qquad M=K(w)D(u)K(z).
\]
Both off-diagonal entries of \(P(y)^{-1}\) are negative, so the two off-diagonal entries of \(M\) must have the same nonzero sign. The sign condition on the genuine matrix entries
\[
 M_{12}=-H(w)J(z)u+J(w)H(z)/u,\qquad
 M_{21}=J(w^{-1})H(z)u-H(w)J(z^{-1})/u
\]
places \(u^2\) strictly between \(J(w)H(z)/(H(w)J(z))\) and \(H(w)J(z^{-1})/(J(w^{-1})H(z))\). For every positive \(w\), \(J(w)/H(w)\) is a strict convex combination of \(s/a\) and \(a/s\), using the two positive weights \(w^{-1},w\). Each displayed threshold lies strictly between \(a^2/s^2\) and \(s^2/a^2\). Thus
\[
                         \lambda^{-|m|}>a/s .
\]
For the inverse cyclic word, the genuine entries \(v_i\) in the old normal form occur in reverse order with inverses (move the first \(t\) past the cyclic start). The nonadjacent pattern then puts the \(v^{-1}\) translation first, with inverse exponent \(-n\), so the same proof gives \(\lambda^{-|n|}>a/s\). No matrix replacement changes these actual exponent magnitudes.

By §1 of the [actual systolic order-seven proof](poincare-r03-the-actual-four-passage-torus-relation-is-exactly-a-systolic-order-seven-midpoint.md), just the inequality \(\lambda^{-|m|}>a/s\) for a nonzero integer already gives \(\kappa=|\operatorname{tr}(tL)|/2<1/2\). The same crossing-axes theorem and genuine cone-order calculation give \(r=7,\ \kappa=\cos(3\pi/7)\). In that proof, the first calculation of §2 rules out any such inequality for \(|m|\ge2\) in this trace case, without using the further four-passage systolic or midpoint conditions. Applied to both inequalities here, it gives \(|m|=|n|=1\).

## 2. The four-translation pattern detects the actual marked generating pair

A relation with four translations can be cyclically started so the sole actual reflection is the last entry in the dihedral word. It reads
\[
                    tL^i\,tL^j\,tL^k\,tL^\ell\,t(L^p E)=1
                    \quad\text{in the genuine }\widehat B ,
\]
with \(i,j,k,\ell\ne0\) and \(p\in\mathbb Z\). Solving this literal equality for \(E\) puts it in the actual subgroup \(\langle t,L\rangle\); the other dihedral involution \(F\) lies there as well since \(L=EF\) or its inverse. The true \(t,E,F\) generate \(\widehat B\). Thus this relation is impossible whenever that particular marked pair does not generate the real group. It is not enough to check generation of a finite target. For example, failure to generate the actual triangle projection is a sufficient certificate of failure upstairs, but successful projective generation alone is not used as a converse.

Together these two results exhaust the five-passage parity patterns. In particular, if the genuine \((t,L)\) fails to generate, and the trace is outside the indicated order-seven case, neither four nor five passages can close. Then the [actual Gersten–Stallings test](poincare-r03-the-actual-torus-opposite-auxiliary-has-an-effective-exact-marked-triangle-angle.md) forces the true common quotient to be infinite. This last consequence uses the full excluded short-angle range; neither a surviving pattern nor a pair that generates implies finiteness.
