# The actual wrapped even five-track Alexander polynomial has no root of unity

Supply the [actual wrapped even five-track cut and its genuine Alexander calculation](poincare-r03-the-actual-wrapped-even-five-track-cut-has-an-off-unit-alexander-root-and-is-not-seifert.md). Thus \(L=m+\epsilon\ge7\) is odd, \(L\equiv\sigma\bmod5\) for \(\sigma\in\{1,-1\}\), and the genuine primitive determinant is
\[
 \Delta_S(t)=\frac{P(t)}{Q(t)},\quad
 P(t)=1+t^2+t^{-2}+t^L+t^{-L},\quad Q(t)=t^{-2}\Phi_5(t).
\]
The only roots of unity of \(P\) are the four primitive fifth roots, each simple. Consequently \(\Delta_S\) has no root of unity. This concerns the genuine primitive Alexander monodromy of the supplied cut, not a determination of its JSJ pieces.

## 1. Any vanishing root-of-unity row is a minimal labeled five-term sum

Suppose \(\lambda\) is a root of unity with \(P(\lambda)=0\). Keep the five occurrences labeled by \(0,\pm2,\pm L\), even if some complex values coincide. Any proper zero sub-sum must split the five occurrences as a zero pair and a complementary zero triple, since no single summand is zero. Every possible pair is excluded as follows.

- A mixed pair involving one exponent from \(\{\pm2\}\) and one from \(\{\pm L\}\) would give a second disjoint zero pair by complex conjugation, leaving the nonzero summand \(1\).
- The pair of exponents \(L,-L\) would require \((\lambda^2)^L=-1\). The complementary triple requires \(\lambda^2\) to be a primitive cube root, which cannot have that power.
- The pair \(2,-2\) would force \(\lambda^4=-1\), hence actual order eight. The complementary triple would require \(\lambda^L\) to have order three.
- Pairing the exponent \(0\) with either \(2\) or \(-2\) gives \(\lambda^2=-1\) and order four. Because \(L\) is odd, the \(L,-L\) sum is then zero, leaving the other exponent of magnitude two equal to \(-1\), not zero.
- Pairing \(0\) with either \(L\) or \(-L\) gives both \(\lambda^L=\lambda^{-L}=-1\). The remaining triple would require \(\lambda^2+\lambda^{-2}=1\), so \(\lambda^2\) has order six and \(\lambda\) has order twelve. In that case \(\lambda^L=-1\) requires \(L\equiv6\bmod12\), contrary to oddness.

Thus the sum is minimal with its actual five labels. Repetition of a value does not make a missing deletion option, because the pair test exhausted all labeled pairs.

## 2. The square-free order test and the exact denominator cancellation

We give the elementary cyclotomic reduction underlying the needed length-five case of [Mann, *On linear relations between roots of unity*, Mathematika 12 (1965), pp. 107–117](https://doi.org/10.1112/S0025579300005210), directly for this labeled sum.

Let \(\lambda\) have exact order \(N\), and let \(p^a\parallel N\). Write \(\lambda=\xi\eta\), where \(\xi\) has exact order \(p^a\) and \(\eta\) exact prime-to-\(p\) order \(N/p^a\). Put \(K=\mathbb Q(\eta,\xi^p)\). Group the five labeled terms by their exponent \(e\bmod p\); since \(\xi^e=\xi^r(\xi^p)^{(e-r)/p}\) for \(e\equiv r\), this produces an actual polynomial in \(\xi\) of degree at most \(p-1\) with coefficients in \(K\), also for the negative exponents.

If \(a\ge2\) then \([K(\xi):K]=p\) by the ratio of the cyclotomic degrees at \(N\) and \(N/p\). All residue coefficients would have to vanish. There are at least two occupied residue classes because \(e=0\) is present and \(\gcd(2,L)=1\); hence this would be a proper zero sub-sum, which §1 excludes. Thus \(a=1\). Now \(K=\mathbb Q(\eta)\) and \([K(\xi):K]=p-1\); the minimal polynomial is \(1+x+\cdots+x^{p-1}\). The grouped polynomial is nonzero by the same proper-sub-sum test. It is therefore a scalar multiple of this minimal polynomial, and all \(p\) residue classes are occupied. There are only five terms, so \(p\le5\). Thus \(N\mid30\).

If \(5\nmid N\), then \(N\mid6\). If \(\lambda^2=1\), the partial sum \(1+\lambda^2+\lambda^{-2}=3\) exceeds the absolute value of the other two terms. If \(\lambda^2\ne1\), then it is a primitive cube root and that partial sum vanishes. The remaining sum would force \(\lambda^{2L}=-1\), which an element of \(\langle\lambda^2\rangle\) of order three cannot equal. Thus \(5\mid N\).

Write \(\lambda=\zeta\beta\) with \(\zeta\) primitive of order five and \(\beta\) of order dividing six. Since \(L\equiv\pm1\bmod5\), the exponents \(0,\pm2,\pm L\) represent all five residues. Over \(\mathbb Q(\beta)\) the minimal polynomial of \(\zeta\) is the same \(\Phi_5\) (cyclotomic degree ratio four); each residue has exactly the coefficient \(\beta^e\) for its unique exponent \(e\). Thus all coefficients coincide, and the coefficient at zero is \(1\). In particular \(\beta^2=\beta^L=1\), forcing \(\beta=1\) since \(L\) is odd. Conversely any primitive fifth root gives zero by these same five distinct residues. At such a root \(\zeta\),
\[
 \zeta P'(\zeta)=(\zeta-\zeta^{-1})
          \bigl(\sigma L+2(\zeta+\zeta^{-1})\bigr)\ne0 ,
\]
because \(\zeta^L=\zeta^\sigma\), \(L\ge7\), and the magnitude of the last additive term is at most four. These are simple zeros of \(P\) and are exactly the simple zeros of \(Q\). Cancelling \(Q\) therefore leaves no root of unity in the genuine Alexander determinant.