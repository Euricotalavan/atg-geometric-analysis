# The actual winding-seven binding Casson coefficients determine the signed framing defect

Use the supplied original simply connected winding-seven chart, its [genuine two-binding exterior](poincare-r03-the-actual-winding-seven-pure-rims-give-a-marked-hyperbolic-two-cusp-link-parent.md), and its [signed cusp exchange](poincare-r03-the-actual-winding-seven-open-book-has-a-signed-hyperelliptic-framing-gate.md) with actual defect \(k\). Orient the common ambient so that both true single page-slope surgeries are \(+2\); this is possible because both actual surface framings have the same sign. Read \(k,\kappa_i\) in coherent page/time coordinates for that oriented chart, so that \(\kappa_B-\kappa_A=4k\). Let \(\beta_4\in\{1,3\}\) be the common normalized order-four fibre coefficient in the convention below, and let \(\chi_4(a)\in\{1,-1\}\) be the residue of an odd integer modulo four. Put \(A_j=\Delta_{K_j}''(1)/2\). Then
\[
 A_j=\chi_4(\beta_4)\,\frac{\Delta_{K_j}(-1)-1}{4},\qquad
 A_A-A_B=\chi_4(\beta_4)\epsilon k,\quad
 \epsilon=\chi_4(\kappa_A)=\chi_4(\kappa_B).
\]
Thus the actual signed second derivatives detect whether the two original meridians are exchanged. If \(\beta_4=1\), then both fibre offsets have absolute value in \(1,7\bmod8\), both are at least seven, and \(k\) is even. This is an individual-knot invariant calculation on the original pair, not an evaluation of a general two-component twist surgery or a proof that \(k=0\).

## 1. The two oriented section marks and the Casson–Walker computation

In \(Y_j=W(\mu_i,\alpha_j)\), for \(\{i,j\}=\{A,B\}\), the actual base is \(S^2(2,4,t)\), \(t=|\kappa_i|\ge5\) odd, and actual first homology has order two by the [true mixed surgery theorem](poincare-r03-the-actual-winding-seven-mixed-fillings-have-seifert-fibre-distance-at-least-five.md). Use the positively oriented base and fibre convention of [Némethi–Nicolaescu, §§2.14–2.15, physical pp. 13–14](https://arxiv.org/pdf/math/0111298#page=13): in each fibred solid torus the section circle over the corresponding deleted disk and the regular fibre represent \(-\beta_i O_i\) and \(\alpha_i O_i\) in the core generator. Modulo the fibre shifts, take \(0<\beta_i<\alpha_i\). The integer \(b\) below is in the convention \(e=-b-\sum\beta_i/\alpha_i\), not the normalized plumbing \(b\) of their §2.15. This just gathers the integral part of the unnormalized section ratios into one coefficient. Reversing the total orientation replaces each normalized \(\beta_i\) by \(\alpha_i-\beta_i\), and negates \(e\). Reversing the choices of both base and fibre orientations together preserves the normalized ratios; it does not change the oriented convention.

In particular \(\beta_2=1\). The actual order-four singular fibre coefficient of each mixed filling already comes from its respective disk-based partial filling. The actual orientation-preserving exchange of the two partial manifolds preserves their Seifert structures: the primitive regular fibre is preserved, and [Hatcher, Proposition 2.4 and its nonempty-boundary proof, physical PDF pp. 38–40](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=38) preserve the oriented normalized section coefficients under the resulting fibre-preserving comparison. Its vertical annulus separates the two actual cone points, while horizontal annuli or tori are impossible since \(\chi_{\mathrm{orb}}(D^2(2,4))=-1/4\); both genuine bundles are irreducible (their universal covers come from the surface bundles). Hatcher's proof starts with the named diffeomorphism and preserves its orientation. Thus the order-four coefficient is the same in the two oriented section presentations. It is unaffected by the original meridian sewing on their remaining tori.

Let
\[
       B=4tb+(2+\beta_4)t+4\beta_t,\qquad e=-B/(4t).
\]
This is exactly the abelianized section/fibre determinant: \(8t|e|=|H_1(Y_j)|=2\), so \(|B|=1\). Its signed residue modulo four gives
\[
              B=-\chi_4(\beta_4)\chi_4(t).
\]
When \(B=1\) (the actual \(e<0\) orientation), the fibre relation gives \(\beta_t\equiv4^{-1}\pmod t\) and \(\chi_4(\beta_4)=-\chi_4(t)\). Dedekind sums satisfy \(s(a^{-1},n)=s(a,n)\) by permutation of the defining residues and \(s(-a,n)=-s(a,n)\), so \(s(\beta_t,t)=s(4,t)\) and \(s(\beta_4,4)=-s(t,4)\). Here \(s(1,2)=0\). In the normalization \(\lambda_W\) used for the old surgery formula, [Némethi–Nicolaescu, §5.4 and lens normalization in §5.3, printed p. 296](https://arxiv.org/pdf/math/0111298#page=28) give
\[
 -12\,\lambda_W(Y_j)
   =\frac{-1+1/4+1/16+1/t^2}{e}
            +e+3+12\big(s(\beta_4,4)+s(4,t)\big).
\]
Indeed their \(\lambda/|H_1|\) is \(\lambda_W/2\), as in the same formula on lens spaces obtained by negative rational surgery. Dedekind reciprocity gives \(s(4,t)+s(t,4)=-1/4+17/(48t)+t/48\), and \(s(t,4)=\chi_4(t)/8\) directly from its three-term sum. Substitution at \(e=-1/(4t)\) cancels the inverse-\(t\) and constant terms: the expression becomes
\[
              11t/4-4/t-1/(4t)+3-3+17/(4t)+t/4-3\chi_4(t)
              =3t-3\chi_4(t).
\]
For \(B=-1\), apply the preceding calculation to the opposite orientation (\(B=+1\)) and reverse the invariant's sign. Therefore in the actual chosen \(+2\) surgery orientation,
\[
     \lambda_W(Y_j)=-B\,\frac{t-\chi_4(t)}4
         =\chi_4(\beta_4)\,\frac{\chi_4(t)t-1}{4}.
\]
As a small sign check, the table lists \((b,\beta_t,B;\lambda_W)\) in each of the two section columns. The row \(t=3\) is an arithmetic control only, excluded for the actual hyperbolic bindings.
 
| \(t\) | \(\beta_4=1\) | \(\beta_4=3\) |
|---|---|---|
| 3 | \((-1,1,1;-1)\) | \((-2,2,-1;1)\) |
| 5 | \((-1,1,-1;1)\) | \((-2,4,1;-1)\) |
| 7 | \((-1,2,1;-2)\) | \((-2,5,-1;2)\) |
| 9 | \((-1,2,-1;2)\) | \((-2,7,1;-2)\) |

## 2. Read the genuine single-knot polynomials and the relative defect

The old \(M\) has ordinary Casson number zero by its trivial group, and the actual \(+2\) formula of [Lescop, printed p. 981](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=3) gives \(\lambda_W(Y_j)=A_j\), as \(s(1,2)=0\). The [true two-cover determinant calculation](poincare-r03-the-actual-winding-seven-binding-determinants-measure-the-hyperelliptic-framing-defect.md) gives \(\Delta_{K_j}(-1)=\chi_4(t)t=\epsilon\kappa_i\). This proves the first Casson equality, and subtracting for \(j=A,B\) proves the second. Equality of the genuine two second derivatives is equivalent to \(k=0\); in that case the actual original exchange extends and the prior physical branch recognition applies.

Finally every symmetric integral polynomial \(\Delta=a_0+\sum_{r\ge1}a_r(z^r+z^{-r})\) with \(\Delta(1)=1\) satisfies
\[
     \Delta''(1)/2=\sum_{r\ge1}r^2a_r
       \equiv \sum_{r\ {\rm odd}}a_r
       =\frac{1-\Delta(-1)}4\pmod4 .
\]
If \(\beta_4=1\), comparing with the first equality forces \((\Delta(-1)-1)/4\) even. Thus the actual normalized determinants are \(1\bmod8\), and the absolute offsets are \(1\) or \(7\bmod8\); combined with the mixed lower bound they are at least seven. Their signed difference is divisible by eight, so the actual shear \(k\) is even. This parity consequence requires the indicated oriented coefficient; it is not imposed on the other oriented case.
