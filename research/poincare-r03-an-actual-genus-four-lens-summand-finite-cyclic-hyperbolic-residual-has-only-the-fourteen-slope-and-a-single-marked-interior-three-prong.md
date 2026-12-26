# An actual genus-four lens-summand finite-cyclic hyperbolic residual has only the fourteen-slope and a single marked interior three-prong

**R599 — strict descent-only restriction.** In the [actual bounded finite cyclic hyperbolic fibre residual](poincare-r03-every-actual-nonlocal-finite-su-two-abelian-surgery-over-a-nonstandard-simply-connected-prime-has-a-bounded-hyperbolic-fibre-residual.md) for a hypothetical nonstandard simply connected prime source, suppose that the actual final hyperbolic fibred knot has genus four, and that its actual cyclic-group surgery recipient is a genuine known lens connected sum with an actual simply connected closed orientable factor. In the actual positive-surgery orientation, necessarily
\[
 p=14,\quad n=13,\quad
 {\cal P}(t)=\Phi_{15}(t)=1-t+t^3-t^4+t^5-t^7+t^8 .
\]
The known lens summand is \(L(14,9)\) or \(L(14,11)\), in the convention of positive \(p/q\)-surgery on the unknot; these are the same oriented lens type since \(9\cdot11\equiv1\pmod {14}\). The actual pseudo-Anosov stable foliation has nonorientable line field, one true boundary orbit of thirteen prongs, and exactly one true interior singularity, with three prongs. If the original actual finite cyclic surgery had toroidal exterior, the preceding genus-three torsion obstruction implies that either \(g_*\ge5\) (hence original \(g\ge6\)), or this particular genuine final genus-four residual occurs. In the latter case the original must have \(5\le g\le7\), since it has strictly larger genus and \(2g\le p=14\). This does not claim that this final row occurs or exclude arbitrary already-hyperbolic genus-four finite group recipients without the supplied lens-summand condition.

## 1. Complete exact primitive-character arithmetic

The actual strict rank and weighted-prong bounds in the bounded residual give \(8\le p\le15\). Its genuine normalized reciprocal degree-eight staircase Alexander polynomial has constant and leading coefficients \(+1\) and nonzero coefficients alternating \(\pm1\). Thus the four independent interior entries \(a,b,c,d\in\{-1,0,1\}\) are tested in the actual reciprocal form
\[
                   (1,a,b,c,d,c,b,a,1).
\]
There are \(3^4=81\) candidates and precisely eight satisfying the alternation condition. By the [genuine ordinary finite cyclic cover obstruction](poincare-r03-an-actual-finite-cyclic-fibred-knot-cap-has-a-unit-cyclotomic-resultant-and-exact-lifted-degeneration-register.md), the actual cyclic resultant \(\det(I-A^p)\) is \(\pm1\). By the [actual lens-summand simple-homotopy argument and primitive-character obstruction](poincare-r03-an-actual-genus-three-finite-cyclic-hyperbolic-surgery-residual-cannot-have-the-simple-homotopy-type-of-a-known-lens.md), the supposed actual recipient satisfies
\[
 {\cal P}(\zeta)(\zeta^u-1)(\zeta^v-1)
     =s\zeta^j(\zeta-1)^2
\]
at a primitive \(p\)-th root, for some \(u,v\in(\mathbb Z/p)^\times,\ s=\pm1,\ 0\le j<p\). The cited actual connected-sum argument requires no recognition of the SC factor. In this computation we use only the primitive character, not any common trivial-unit choice across characters.

The raw [actual-genus-four-lens-summand-residual-torsion-and-casson-replay.js](poincare-r03-actual-genus-four-lens-summand-residual-torsion-and-casson-replay.js) enumerates the eight alternating polynomials, forms the exact integral companion, powers it, and computes each determinant by exact fraction-free Bareiss elimination. All divisions are checked. The following table records the complete exponents giving unit resultant; the exact determinant values for all eight exponents per row are printed by the script.

| coefficients increasing | exponents \(p\) giving \(\pm1\) | exponents also passing primitive torsion |
| --- | --- | --- |
| \(1,-1,0,0,1,0,0,-1,1\) | 11,13 | none |
| \(1,-1,0,1,-1,1,0,-1,1\) | 8,11,13,14 | 8,14 |
| \(1,-1,1,-1,1,-1,1,-1,1\) | 11,13 | none |
| \(1,-1,1,0,-1,0,1,-1,1\) | none | none |
| \(1,0,-1,0,1,0,-1,0,1\) | 9,11,13,14 | none |
| \(1,0,-1,1,-1,1,-1,0,1\) | 13 | none |
| \(1,0,0,-1,1,-1,0,0,1\) | 11 | none |
| \(1,0,0,0,-1,0,0,0,1\) | 10,11,13,14 | none |

There are eighteen unit-resultant rows. For each, the replay tries all unit pairs, shifts and signs, reduces monomials modulo \(t^p-1\) and then divides by the true monic \(\Phi_p\) over integer coefficients. Zero remainder is precisely equality at a primitive character. There are 39,912 exact tests, with only the second polynomial at \(p=8\) (eight successful unit-pair/sign/shift choices) and \(p=14\) (sixteen choices). It is the explicit cyclotomic \(\Phi_{15}\), as follows also from \((t^{15}-1)(t-1)/((t^3-1)(t^5-1))\). The optional stronger full cyclic-ring test printed by the script is not needed for any conclusion.

## 2. Actual Casson–Walker marking and exhaustive signed lens residues

Both the actual simply connected ambient \(Q\) and the actual simply connected factor \(H\) have ordinary Casson invariant zero: the actual \(SU(2)\) character space has no irreducible representation. Use the Casson-normalized Walker invariant of Ni–Wu, *Cosmetic surgeries on knots in \(S^3\)*, Propositions 3.1 and 3.3, p.9 ([primary](https://www.math.cuhk.edu.hk/~ztwu/Cosmetic.pdf#page=9)), which normalizes \(L(p,q)\) as actual positive \(p/q\) surgery on the known unknot and gives
\[
 \lambda(Q_{p/1}(C_*))=\lambda(Q)+\lambda(L(p,1))
                       +\frac{1}{2p}\Delta''_{C_*}(1),
 \qquad
 \lambda(L(p,q))=-\frac12 s(q,p).
\]
Here the normalized symmetric Laurent polynomial is \(\Delta_{C_*}(t)=t^{-4}\Phi_{15}(t)\), so its exact \(\tfrac12\Delta''(1)=16-9+1=8\). The actual connected-sum recipient \(L(p,q)\#H\) has invariant \(\lambda(L(p,q))\): it is equivalently the genuine local \(p/q\) surgery on an unknot in an actual ball of \(H\), whose polynomial is \(1\), so applying the same formula gives \(\lambda(H)+\lambda(L(p,q))\). This latter justification avoids any different Casson–Walker–Lescop normalization in a connected-sum formula.

For every coprime \(q\) from \(1\) to \(p-1\), the exact common denominator \(8p^2\) for the signed lens values gives numerator
\[
 -\sum_{r=1}^{p-1}(2r-p)\big(2(qr\bmod p)-p\big)
\]
using the Dedekind sawtooth definition in the same primary source. The required surgery value numerator is the \(q=1\) numerator plus \(64p\). The complete possible values and the actual required value are as follows; all orientations are included by the residues \(q\) and \(p-q\).

| \(p\) | common denominator | \(q\) in increasing order | lens value numerators | required numerator |
| --- | ---: | --- | --- | ---: |
| 8 | 512 | 1,3,5,7 | \(-112,-16,16,112\) | 400 |
| 14 | 1568 | 1,3,5,9,11,13 | \(-728,-168,-168,168,168,728\) | 168 |

Thus the actual \(p=8\) genus-four lens-summand row is impossible, and the actual \(p=14\) row retains only \(q=9,11\). The arithmetic is all done in integers also in the above raw replay. No known-sphere assumption on \(Q,H\) enters the Casson counts.

## 3. True prong and descent constraints

In the surviving genuine slope \(p=14\), the actual weighted-prong conditions give \(n\in\{13,14\}\), since the true boundary degeneration is the primitive class \(n\mu+\lambda\) and \(n\le4g_*-2=14\). The actual pseudo-Anosov invariant measured line fields cannot be orientable: otherwise the true homological action has an eigenvalue of absolute value its stretch \(>1\), contrary to the actual cyclotomic \(\Phi_{15}\). The all-even-prong line criterion in the actual homology-sphere page applies: after capping, absence of odd prongs makes the orienting obstruction an invariant class in \(H^1(\overline F;\mathbb F_2)\); the actual \(I-A\) is invertible over \(\mathbb F_2\) by the true homology sphere and Wang sequence, so that line would be orientable. If \(n=14\), the Euler prong formula \(\sum_{\mathrm{interior}}(r_i-2)=4g_*-2-n\) is zero, and no interior \(r_i\ge3\) occurs. All prongs would be even, a contradiction. Therefore \(n=13\), the right-hand interior sum is one, and precisely one actual interior three-prong singularity occurs.

The toroidal original case receives the actual marked descent and actual known-lens-plus-SC final recipient automatically. The preceding genuine genus-three torsion theorem gives \(g_*\ge4\), and the original is strictly larger. The strict integral rank bound gives \(2g\le14\) in this final genus-four row, hence \(5\le g\le7\). This is a necessary restriction on a genuine supplied surgery, not an existence argument or general finite-space recognition. \(\square\)
