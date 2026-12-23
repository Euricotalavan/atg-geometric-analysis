# Distinct Alexander breadths of the original cores and bounded rank excess of the marked mixed filling

Keep the genuine six-hit opposite-sign reciprocal figure-eight chart, with true signed \(k=\epsilon q\), \(j=k-f\), the page framing \(f\), and \(|f|>4q\). Let \(K_B,K_D\) be the actual two original core knots in the original integral homology sphere \(M\), not their auxiliary page versions. With \(m=f-k=-j\), the exact breadths of their one-variable Alexander polynomials are
\[
  \operatorname{br}\Delta_{K_D}=3|m|+q+\operatorname{sgn}(m),\qquad
  \operatorname{br}\Delta_{K_B}=3|m|+q-\operatorname{sgn}(m).
\]
Their two edge coefficients have magnitude one. The actual mixed completion \(M_D=R(\xi_B,\eta_D)\) other than the original has framed instanton rank between \(|m|\) and \(|m|+q(2+2|n-2|)\), where \(n\) is the literal reciprocal binding denominator (\(|n|=4q\)). In particular there is a Seifert genus gap between the original \(D\) knot and its true auxiliary page-surgery description, despite the rank excess of their common signed \(m\)-surgery being bounded solely by \(q\). No genus bound in terms of this Floer rank is asserted.

## 1. Exact extreme supports of the original knots

Write \(r=-f\), so \(j=k+r\) and \(\operatorname{sgn}(j)=\operatorname{sgn}(r)\). Then \(|j|>3q\). The real [two-variable Fox calculation and its Torres specializations](poincare-r03-native-original-link-multivariable-alexander-fox-specialization.md), §3, in the actual oriented deck generator \(z\) gives
\[
\begin{aligned}
 \Delta_{K_D}(z)&\doteq (z^{2j}-z)(z^j+1)(z^k-1)-z^{2j}{\cal D}(z),\\
 \Delta_{K_B}(z^{-1})&\doteq z(z^{2j+1}-1)(z^j+1)(z^k-1)-z^{2j+1}{\cal D}(z).
\end{aligned}
\]
The [actual reciprocal page calculation](poincare-r03-native-page-knot-genus-exact-by-twist-and-seifert-surface.md), §§1–2 fixes the normalized support of \({\cal D}\) to \([-r,1]\) for \(r>0\), and to \([0,1-r]\) for \(r<0\). The indicated intervals use this exact normalization, not an independent Laurent translate. Put \(k_-=\min(k,0),\,k_+=\max(k,0)\). The product parts and remaining terms have the following supports (extreme exponents of each product attained):
\[
\begin{array}{c|c|c|c}
 & &\text{product extremes}&\text{remaining exponents at most}\\\hline
 j>0&D&[1+k_-,\,3j+k_+]&[j+k,\,2j+1]\\
 j>0&B&[1+k_-,\,3j+2+k_+]&[j+k+1,\,2j+2]\\
 j<0&D&[3j+k_-,\,1+k_+]&[2j,\,j+k+1]\\
 j<0&B&[3j+2+k_-,\,1+k_+]&[2j+1,\,j+k+2]
\end{array}
\]
Each last-column interval is strictly interior to the corresponding preceding interval by \(|j|>3q\) and \(q\ge2\). The two product extremes are unique products of extreme monomials in the three Laurent factors, of coefficient \(\pm1\), so no cancellation is possible. This proves the displayed breadths. In particular the two original knots have distinct Alexander polynomials, even allowing orientation reversal and mirror. No self-homeomorphism of \(R\) can exchange the two original boundary tori and their two actual meridian slopes: such a map would extend over the two marked meridian fills and exchange the genuine knots.

The ordinary Alexander degree bound for an actual knot in an integral homology sphere gives \(2g(K_D)\ge3|m|+q+\operatorname{sgn}(m)\), and similarly for \(B\). This only bounds the two original genera from below; it does not say their genera differ. The true \(D\)-page auxiliary knot \(x\) below has genus exactly \((|f|+1)/2\) by the cited page theorem, which is strictly smaller than this lower bound for \(g(K_D)\), since \(|m|>3q\) and \(|f|\le |m|+q\).

## 2. Exact bounded rank excess, not a recognition

The [actual single-page swap](poincare-r03-native-figure-eight-page-framed-second-cusp-gives-shifted-alternate-and-lens.md), §§1–4 and the [signed peripheral comparison](poincare-r03-native-figure-eight-single-page-framing-casson-sign-calibration.md), §1 identify \(M_D=R(\xi_B,\eta_D)\) as both genuine signed \(m\)-surgery on the original \(K_D\) in \(M\) and genuine signed \(m\)-surgery on the smaller-genus \(x\) in \(Y'=X(m_0+(n-2)v)\). Here \(m_0\) denotes the preferred genuine figure-eight meridian, to distinguish it from the surgery integer \(m\). In that very same true knot exterior in \(Y'\), the signed integer slope \(f\) is a genuine lens fill of order \(|f|\). The difference of \(m,f\) as integers is \(|k|=q\). This comparison does not just identify two homology orders.

By [Baldwin–Sivek I, Lemma 7.3 and Theorem 4.6](https://arxiv.org/pdf/2004.08699#page=38) the true closed \(Y'\) has framed rank \(d'=1+2|n-2|\). The actual lens fill has rank its first homology order. The framed [surgery exact triangle, Theorem 2.4 and the general-ambient decoration paragraph](https://arxiv.org/pdf/2004.08699#page=11) applies to **any** actual ambient \(Y'\). The unknot/meridian corner is \(Y'\), and the other two corners for each step are consecutive integer knot surgeries. Since \(Y'\) is an integral homology sphere, the two adjacent integer coefficients have opposite parity; choose either empty decoration or the knot meridian so all three groups have trivial mod-two class, exactly as that primary paragraph states. At each step the two ranks differ by at most \(d'\). Thus
\[
                |m|\ \le\ \dim I^\#(M_D)\ \le\ |f|+q\,d'
                        \ \le\ |m|+q(1+d').
\]
The lower bound is the framed Euler characteristic of the true rational homology sphere \(M_D\).

If additionally \(\dim I^\#(M)=1\), let \(r_D,\nu_D\) be the ordinary [general-ambient rank parameters, Baldwin–Sivek II Remark 6.3](https://arxiv.org/pdf/2206.11531#page=24), for \(K_D\) in its actual original meridian and zero longitude. The two large signed Euler bounds give \(r_D\ge|\nu_D|\) directly. Writing \(e=\dim I^\#(M_D)-|m|\) gives
\[
   r_D-|\nu_D|\le e,\qquad |\nu_D|\le |m|+e/2,\qquad
   0\le e\le q(2+2|n-2|)\le q(8q+6).
\]
The first inequality is the triangle inequality on \(|m-\nu_D|\), and the second follows from \(r_D\ge|\nu_D|\) and \(|m-\nu_D|\ge|\nu_D|-|m|\). These controls are exact but do not bound the Seifert genus merely from the rank formula. In particular no universal inequality between \(r_D+|\nu_D|\) and \(2g(K_D)-1\) is used. The main observed mismatch is between genuine knot genera in two descriptions of one actual filled manifold, not between the ranks of different filled manifolds.