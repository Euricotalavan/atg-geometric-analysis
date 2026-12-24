# The actual nonparallel-annulus chart has infinitely many degree-five interior rims

Keep the genuine genus-two nonparallel annulus chart, the actual four-holed subsurface, and the basis \((k,t)\) of [the signed pillowcase register](poincare-r03-the-actual-nonparallel-annulus-pillowcase-has-a-two-bridge-magnus-register.md). Write \(m\ne0\) for the unchanged genuine scar winding. For each \(h\ge1\) take the actual primitive interior slope
\[
                  (p,n)=(4h-1,8h).
\]
These are pairwise distinct on the actual four-holed subsurface. They give genuine nonseparating curves on the old level with zero bank homology; they are root-free and lie at distance two from this actual bank by [the native interior atlas](poincare-r03-every-actual-nonmeridional-interior-rim-of-a-nonparallel-annulus-chart-is-root-free-at-distance-two.md). In the integral Magnus coordinates \(k\mapsto1+X,\ t\mapsto1+Y\), their first nonzero terms have exact degree five and are, up to overall sign,
\[
  h\,m^4\,\operatorname{ad}_X^4(Y)
       = h\,m^4(X^4Y-4X^3YX+6X^2YX^2-4XYX^3+YX^4).
\]
In particular their images in the old bank are also pairwise nonconjugate up to inversion. Their two-component two-bridge auxiliaries have linking zero. This is a local assertion about the old marked bank and its genuine rims, not the existence of a simultaneous suitable rim in a second bank or a conclusion about a filled original manifold.

## 1. Cut the exact native sign sequence into blocks

The slope is primitive since \(4h-1\) is odd and \(\gcd(4h-1,8h)=\gcd(4h-1,2)=1\). Apply the actual phase \(u=0\) of the signed register. With \(s=1\) the word before substitution is \(\prod_{i=0}^{n-1}a^{\varepsilon_{2i}}b^{-\varepsilon_{2i+1}}\), with \(\varepsilon_j=+1\) if and only if \(jp\bmod 2n<n\). If the actual global sign is \(s=-1\), turn both \(a,b\) into their inverses in this computation; after substitution this simply replaces \(m\) by \(-m\).

At \(j=4i+\ell\), \(0\le\ell\le3\), the residue is \((4h-1)\ell-4i\bmod16h\). At \(i=0\) its four signs are \(+,+,+,-\). For \(1\le i<h\) they are \(-,+,+,-\), and for \(h\le i<2h\) they are \(-,-,+,+\). The first of these two ranges is empty when \(h=1\). For the remaining \(2h\) indices \(i\), adding \(2h\) to the old \(i\) changes the residue by \(8h\bmod16h\), and so reverses all four signs. Hence, with \(\iota(a)=a^{-1},\ \iota(b)=b^{-1}\), the exact word is
\[
 \omega=w\,\iota(w),\quad w=P_0P_1^{h-1}P_2^h,\quad
 P_0=ab^{-1}ab,\quad P_1=a^{-1}b^{-1}ab,\quad P_2=a^{-1}bab^{-1}.
\]
Use the group commutator \([x,y]=xyx^{-1}y^{-1}\) and put \(C=[a,b]\). Direct multiplication gives \(P_0=a^2P_1\), \(P_2=bP_1^{-1}b^{-1}\), \(P_1=a^{-1}b^{-1}Cba\), and \(\iota(P_1)=C\). Thus the exact based expression is
\[
                      \omega=a^2[P_1^h,b]a^{-2}[C^h,b^{-1}].
\]
Both displayed commutators are trivial in the class-two quotient of \(F(a,b)\), so the actual linking register gives linking zero. The same-derived bank word below need not vanish in its higher filtration.

## 2. Compute the first nonzero term after actual bank substitution

Put \(U=k^m,\ V=t k^m t^{-1}\), the actual substituted images of \(a,b\). Work in the ring of noncommuting rational formal series. Write \(O(j)\) for terms of degree at least \(j\), and brackets of series for associative commutators. Then
\[
 A=\log U=mX+O(2),\quad B=\log V=A+m[Y,X]+O(3),\quad
 P=[A,B]=m^2[X,[Y,X]]+O(4).
\]
Here the logarithms are of the Magnus series. In the following displays \(C,P_1\) denote their substituted group words.

For the needed truncated logarithm, if \(D,F\) have degrees at least one and \([D,F]\) has degree at least \(d\), then
\[
 \log[e^D,e^F]=[D,F]+\tfrac12[D+F,[D,F]]+O(d+2).
\]
Indeed \(e^D e^F e^{-D}=e^{e^{\operatorname{ad}D}F}\). Expanding that exponent to two outer brackets and then multiplying its exponential by \(e^{-F}\) gives the displayed linear and half-bracket terms; each omitted term has either at least two further degree-one brackets around \([D,F]\), or at least two occurrences of \([D,F]\) with an additional bracket. This applies here with \(d=3,4\). Consequently
\[
 \log C=P+\tfrac12[A+B,P]+O(5),\qquad
 \log P_1=P-\tfrac12[A+B,P]+O(5),
\]
the second formula following by conjugation by \(U^{-1}V^{-1}\).

Apply the same formula to the two last commutators of §1, whose logarithms have degree at least four. Modulo \(O(6)\), the formulas are
\[
\begin{aligned}
 \log[P_1^h,V]
   &=h[P,B]-\tfrac h2[[A+B,P],B]+\tfrac h2[B,[P,B]],\\
 \log[C^h,V^{-1}]
   &=-h[P,B]-\tfrac h2[[A+B,P],B]+\tfrac h2[B,[P,B]].
\end{aligned}
\]
Conjugation of the first by \(U^2\) adds \(2h[A,[P,B]]\) modulo \(O(6)\). The logarithm of the product is the sum modulo \(O(6)\) because both start in degree four. The Jacobi identity gives
\[
 [[A+B,P],B]=[A+B,[P,B]]-[P,[A+B,B]]
            =[A+B,[P,B]],
\]
using \([A+B,B]=P\). The entire sum is therefore
\[
   \log\omega(U,V)=h[A,[P,B]]+O(6)
                 =h\,m^4\,\operatorname{ad}_X^4(Y)+O(6).
\]
All lower degrees vanish, and the coefficient of \(X^4Y\) is nonzero. Passing from logarithm back to the Magnus series leaves degree five unchanged. Changing the based access by conjugacy preserves the first term; reversing the rim orientation negates that term. Thus the magnitudes \(h|m|^4\) also distinguish the bank conjugacy classes up to inversion.
