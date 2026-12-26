# An actual toroidal finite cyclic surgery over a nonstandard simply connected prime cannot have two-power order

**R600 — the even-prime-power primitive-character obstruction.** Supply an actual nonlocal knot with toroidal exterior over an actual hypothetically nonstandard closed oriented irreducible simply connected source \(Q\). Suppose its actual nonmeridional surgery has finite cyclic group. Its actual order \(p\) cannot be a power of two. The same conclusion applies to a genuine finite \(SU(2)\)-abelian group by the all-parity finite group theorem. The argument uses the *actual known lens summand of the last toroidal descent*, not a lens-type recognition of arbitrary finite cyclic group recipients. It uses only one primitive character and does not impose a coherent trivial unit over several characters.

## 1. Actual linking and the two primitive torsion alternatives

Mirror the actual diagram so the retained coefficient is the positive integer \(p\). In the [genuine last torus-knot pocket](poincare-r03-every-actual-pocket-removed-by-finite-cyclic-toroidal-genus-descent-is-a-positive-torus-knot-exterior-with-winding-at-least-two.md), use its actual winding \(r\ge2\), \(d=uv\) the product of its genuine coprime positive torus parameters, and \(m=rd\). Thus \(p=rm\pm1\), \(p\ge23\), \(\gcd(p,r)=1\), and its genuine final cap contains the known oriented \(L(p,r^2)\) with an actual SC connected-sum factor. If \(p\) is a power of two, \(r,d,m\) are odd and \(r\ge3\). Its actual symmetric regularized Alexander polynomial \(P\) has all coefficients in \(\{-1,0,1\}\) and degree \(2g_*\le p-4\) by the original strict integral rank bound and actual genus drop at least two.

Use the [oriented meridian linking and primitive torsion computation, §1](poincare-r03-an-actual-toroidal-finite-cyclic-surgery-over-a-nonstandard-simply-connected-prime-cannot-have-odd-prime-power-order.md#1-actual-linking-mark-and-the-primitive-character-coefficient-relation). On the genuine final \(p\)-surgery meridian the actual self-linking is \(1/p\), and on the actual unknot \(p/r^2\)-surgery meridian on the genuine lens it is \(r^2/p\) in the same convention. Retaining the actual oriented lens connected sum and comparing the genuine typed character gives \(z^2\equiv r^2\pmod p\) for the lens meridian exponent \(z\), with the two known lens primitive torsion exponents \(z,r^{-2}z\) up to signs (a negative exponent changes only a trivial unit). The actual torsion formula, including the simple-homotopy removal of the genuine SC connected-sum factor, consequently gives
\[
            P(\zeta)\ \doteq\
                  \frac{(1-\zeta)^2}{(\zeta^z-1)(\zeta^{r^{-2}z}-1)}
\]
for one primitive \(p\)-th root \(\zeta\). This is the same genuine positive surgery and ordinary character normalization of that earlier computation.

Write \(h=p/2\), which is even. Of the two even factors \(z-r,z+r\), one has 2-adic valuation exactly one, since \(z,r\) are odd and the difference \(2r\) has valuation one. Thus for \(p=2^s\) the other is divisible by \(h=2^{s-1}\). Consequently \(z\equiv\pm r\) or \(\pm r+h\pmod p\). Since \(r^{-2}\) is odd, the \(h\) shift in the latter case occurs in both exponents. And \(r^{-1}\equiv\pm m\) because \(rm=p\pm1\). Put \(S_j(t)=1+t+\cdots+t^{j-1}\) and \(B(t)=S_m(t^r)S_r(t^m)\). The genuine algebraic identities
\[
                 S_r(t)S_m(t^r)=S_m(t)S_r(t^m)=S_{rm}(t)
\]
give \(1/(S_r(\zeta)S_m(\zeta))\doteq B(\zeta)\), since \(S_{rm}(\zeta)\) is \(1\) or \(-\zeta^{-1}\).

If \(z\equiv\pm r\) the primitive torsion condition is therefore \(P(\zeta)\doteq B(\zeta)\). If \(z\equiv\pm r+h\), use \(\zeta^h=-1\) in both denominator terms to obtain
\[
                    P(\zeta)\doteq
                    \frac{(1-\zeta)^2}{(1+\zeta^r)(1+\zeta^m)} .
\]
Both \(r,m\) are odd, and \(-\zeta=\zeta^{1+h}\) is another primitive root, given by a Galois automorphism of the same field (the exponent \(1+h\) is odd). Apply this automorphism to the displayed equality itself, including its single trivial unit. This yields the second alternative
\[
                 (1-\zeta)^2P(-\zeta)\doteq (1+\zeta)^2B(\zeta).
\]
All signs and shifts in either formula are only the allowed \(\pm\zeta^j\); they can be absorbed by multiplication on the \(P\)-side. No fixed Euler structure across different characters is assumed.

## 2. Antiperiodic coefficient bounds and the winding-\(\boldsymbol{r\ge5}\) contradiction

For a primitive \(2^s\)-root the minimal polynomial is \(t^h+1\). Work in the integral ring \(\mathbb Z[t]/(t^h+1)\), writing coefficients as an antiperiodic list \(a_{i+h}=-a_i\) indexed on \(\mathbb Z\). Since \(P\) has degree \(<p=2h\) and its actual coefficients have absolute value at most one, its reduced coefficients, or those of \(P(-t)\), have absolute value at most two (folding the other slot by subtraction). The allowed rotations and signs are signed permutations of these coefficients and keep this bound.

Before this fold, the cyclic coefficient list of \(B\) in \(\mathbb Z[t]/(t^p-1)\) is especially simple. In the coefficient coordinate \(x=r^{-1}i\bmod p\), a term of \(B\) has \(x=i_0+dj\) with \(0\le i_0<m,\ 0\le j<r\). Thus put
\[
    f(x)=\#\{(i_0,j):x=i_0+dj,\ 0\le i_0<m,\ 0\le j<r\}
    \quad (0\le x<p).
\]
Its support is \([0,(2r-1)d-1]\) and does not wrap in that coordinate. Its peak is exactly \(r\) for \(x\in[m-d,m-1]\), which lie in every constituent interval. In these coordinates adding \(h\) preserves the antipode (multiplying by the odd \(r^{-1}\) fixes \(h\bmod p\)). So the antiperiodic coefficient at physical slot \(i\) with coordinate \(x\) is \(f(x)-f(x+h\bmod p)\). At a peak this last value is exactly \(r\): \(h>rd\), and adding \(h\) to the peak places it strictly past the support and before \(p\). This is already incompatible with the bound two for any monomial-aligned \(P\) in the ordinary \(z=\pm r\) alternative.

In the shifted \(z=\pm r+h\) alternative let \(A\) be the monomial/sign-aligned reduction of \(P(-t)\), with coefficient bound two. The proved primitive equality is now an equality
\[
                          (1-t)^2 A=(1+t)^2 B
                       \quad\text{in }\mathbb Z[t]/(t^h+1).
\]
Every coefficient on the left has absolute value at most \(2+4+2=8\). Suppose \(r\ge5\). Use the coefficient of the right side whose central term (the term with coefficient two) is at a peak with coordinate \(x\in[m-d,m-1]\). The two other terms have coordinates \(x\pm r^{-1}=x\pm m\) in some order. Their antiperiodic coefficients are zero. Indeed \(x+m\ge(2r-1)d\) misses the support, and \(x+m<h\) since \(h>2rd\) for \(r\ge5\); its antipode also misses the support. Similarly \(x-m\bmod p\in[p-d,p-1]\) misses the support, and its antipode lies in \([h-d,h-1]\), strictly above the support since \(h>2rd\). The displayed right coefficient is therefore exactly \(2r>8\), a contradiction.

## 3. Winding three in the shifted row: exact antiperiodic moments

It remains to exclude \(r=3\) with the shifted ambiguity. Write \(d=2k+1\), \(p=9d+\epsilon\), \(\epsilon=\pm1\), \(h=(9d+\epsilon)/2\). Write \(b_i\) for the length-\(h\) antiperiodic representative of \(B\), and \(S=\sum_{i=0}^{h-1}b_i\), \(M=\sum_{i=0}^{h-1} i b_i\). We claim
\[
  b_0=0,\qquad
  (S,M)=
  \begin{cases}
       (-1,-2d-1),&\epsilon=+1,\\
       (1,2d),&\epsilon=-1 .
  \end{cases}
\]
The first equality follows since in the \(r^{-1}\)-coordinate both slot zero and its antipode \(h\in[4d,5d-1]\) have exactly one constituent interval. For the sums, the ordinary exponent of a contribution from \(j=0,1,2\) is \(3x\) with \(jd\le x\le(j+3)d-1\). Its antiperiodic sign is \((-1)^e\) and its resulting slot \(3x-eh\), with \(e=\lfloor3x/h\rfloor\). Use the cut indices \(c_1=\lceil h/3\rceil=3k+2\), \(c_2=\lceil2h/3\rceil\) (equal to \(6k+4\) for \(\epsilon=+1\) and \(6k+3\) for \(\epsilon=-1\)), and \(c_3=h\). Summing length and arithmetic progression on each respective \(j\)-interval gives the following pairs, where the second coordinate sums the signed slot:
\[
\begin{array}{c|ccc}
 & j=0 & j=1 & j=2\\ \hline
\epsilon=+1 &(1,\,6k+2)&(-1,\,-5k-2)&(-1,\,-5k-3)\\
\epsilon=-1 &(1,\,3k+1)&(1,\,5k+2)&(-1,\,-4k-1).
\end{array}
\]
Explicitly \(j=0\) has pieces \([0,c_1),[c_1,3d)\) of signs \(+,-\), \(j=1\) pieces \([d,c_1),[c_1,c_2),[c_2,4d)\) of signs \(+,-,+\), and \(j=2\) pieces \([2d,c_2),[c_2,c_3),[c_3,5d)\) of signs \(-,+,-\). On the \(e\)-piece each pair is the sum of \(((-1)^e,(-1)^e(3x-eh))\) over its listed integer interval. This verifies the table and its asserted totals directly.

To extract one forced coefficient, set \(F=(1+t)^2 B\) in the antiperiodic ring, and let \(a_i\) be the actual coefficients of \(A\). Let \(D_i=a_i-a_{i-1}\), so \(F_i=D_i-D_{i-1}\). Denote \(S_F=\sum F_i\) and \(M_F=\sum iF_i\) over \(0\le i<h\). Antiperiodicity gives \(D_{-1}=-S_F/2\), and summing the prefix sums yields \(\sum D_i=hS_F/2-M_F\). Since \(a_{-1}=-\sum D_i/2\), the exact coefficient is
\[
                   a_0=F_0-\frac12 S_F-\frac h4 S_F+\frac12 M_F.
\]
To express this in the true \(B\)-coefficients, the two anti shifts have sums \(S-2b_{h-1}\) and \(S-2b_{h-1}-2b_{h-2}\), and moments \(M+S-hb_{h-1}\) and \(M+2S-(h+2)b_{h-1}-hb_{h-2}\). Substitution with weights \(1,2,1\) in \(F=(1+t)^2B\), and \(F_0=b_0-2b_{h-1}-b_{h-2}\), cancels both endpoint terms and gives
\[
                  a_0=b_0+2M-hS
                    =\begin{cases}
                         (d-3)/2,&\epsilon=+1,\\
                         (1-d)/2,&\epsilon=-1 .
                       \end{cases}
\]
These are consequences of the one exact equality of antiperiodic coefficients, not heuristic numerical lens data. Here \(p=2^s\equiv\pm1\pmod 9\) forces \(3\mid s\) by the period-six residues of \(2^s\bmod 9\). Since \(p\ge23\), the first such power is \(64\), which would give \(d=7\), impossible as the actual product of coprime integers \(u,v\ge2\). The next possible power is \(512\), and hence \(d\ge57\). Both displayed values then have absolute value greater than two, contradicting the genuine \(A\) bound.

This exhausts the actual two-power marking alternatives, and excludes them in the stated genuinely toroidal branch. No claim is made for a genuinely already-hyperbolic original, or for a finite cyclic order with several distinct prime factors. \(\square\)
