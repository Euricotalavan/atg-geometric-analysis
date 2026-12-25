# Actual Casson-zero knot fillings below twelve have one more marked Alexander possibility, and no new even possibility

Supply a true oriented integral homology sphere \(Y\) with \(\lambda(Y)=0\), and a true knot \(K\subset Y\) whose symmetrically normalized Alexander polynomial has alternating nonzero coefficients in \(\{+1,-1\}\) and positive Laurent degree \(d\le6\). Let \(n/q\) be its actual positive surgery ratio in lowest terms, put \(b=\gcd(n,2)\), \(N=n/b\), and assume \(\Delta_K\) does not vanish on any \(N\)-th root of unity. This includes every prime-power \(n\). If \(5\le n/q<12\), the resulting group has an irreducible \(SU(2)\) representation except possibly in these marked sectors:
\[
\begin{array}{c|c|c}
\Delta(t)&n\text{ odd}&n\text{ even}\\\hline
t+t^{-1}-1 & |n-6q|=1 &(n,q)=(6,1)\\
t^2+t^{-2}-t-t^{-1}+1 & |n-10q|=1 &(n,q)=(10,1)\\
t^3+t^{-3}-t^2-t^{-2}+1& n=12q-1&\text{none}.
\end{array}
\]
These are necessary conditions only, not knot recognition or sufficiency. In particular, the last polynomial does not distinguish the actual \(T(3,4)\) from the actual \((2,3)\)-cable of a trefoil. No Seifert genus assumption is made.

## 1. Signature envelope on the genuine sample, and extension range

Use the [actual Casson-zero degree-five proof](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md), which proved from the independently marked odd and even counts that genuine \(SU(2)\)-abelianness forces
\[
   S=\frac b8\left|\sum_{m=0}^{N-1}\sigma_K(e^{2\pi i m/N})\right|=qD,
       \qquad D=\tfrac12\Delta_K''(1)>0.
\]
It also proves that the jump at an upper-half unit root of multiplicity \(a\) is at most \(2a\), from the genuine Hermitian Seifert matrix and its block determinant, regardless of actual Seifert genus. In particular if there are at most \(M\) such roots with multiplicity, \(S\le M(n-b)/4\). If their fractional angles \(u_i\in(0,1/2)\) are listed with multiplicity, the same actual jump estimate gives
\[
          S\le\frac n4\sum_i(1-2u_i)+\frac {bM}4 .
                                                              \tag{1}
\]
For each actual simple root the weight before choosing the jump sign is exactly \(b(N-1-2\lfloor Nu_i\rfloor)/4\), including the genuine even midpoint just once. The initial signature is zero. There are at most \(d\) angles with multiplicity, since the centered integral polynomial has degree \(2d\) after adjusting its monomial, and neither endpoint \(t=\pm1\) is a root.

The previous result covers \(5\le n/q<11\) for \(d\le5\). We first handle \(11\le n/q<12\) for \(d\le5\), and then handle \(d=6\) for all \(5\le n/q<12\). In any subinterval with \(n/q<12\), a leading gap (degree \(d-1\) missing) for \(d\ge4\) gives \(D\ge4d-4\ge3d\), hence \(S\le d(n-b)/4<qD\). When \(d=3\) such a gap gives \(D\ge8\); for support \(\{3\}\) \(D=9\), so strict \(n/q<12\) gives \(3n/4<9q\). For support \(\{3,1\}\), the polynomial \(P(x)=x^3-4x+1\) in \(x=t+t^{-1}\) has a real root below \(-2\), so \(M\le2\) and \(S\le n/2<8q\). In degree two with a gap the actual polynomial is \(t^{-2}\Phi_{12}(t)\), \(D=4\); its angles \(1/12,5/12\) give \(S\le n/4+b/2<4q\). The two remaining degree-one and degree-two polynomials have exactly the same residue conditions as before: their one or two simple cyclotomic roots are unchanged, and the opposite-sign two-root envelope \(n/10+b/2<3q\) remains valid for \(n<12q\). See §3 of the degree-five proof for their exact two parity residue calculations.

For degree three with the top two degrees present, \(t^3\Delta=\Phi_{14}\) or \(\Phi_6\Phi_{12}\). The first has \(D=6\) and (1) gives \(S\le3n/7+3b/4\), strictly below \(6q\) in \(11\le n/q<12\): odd \(q=1\) gives \(n=11\), odd numerator with \(q\ge2\) uses \(n<12q\), and an even numerator has odd \(q\ge3\), again with \(n<12q\). The other shape is the explicit residue in §3.

## 2. All degrees four through six from exact root brackets

Use \(x=t+t^{-1}\) and \(C_0=2,\ C_1=x,\ C_i=xC_{i-1}-C_{i-2}\). The actual polynomials in this section all have top degrees \(d,d-1\); the optional positive degrees are the subsets of \(\{d-2,\dots,1\}\), with the true alternating centered constant term. This gives the following complete \(D\) lists, in numerical subset-mask order where the first optional degree gives the lowest bit:
\[
\begin{array}{c|l}
 d& D\\\hline
4&7,11,8,10\\
5&9,18,13,14,10,17,12,15\\
6&11,27,20,18,15,23,16,22,12,26,19,19,14,24,17,21 .
\end{array}
\]
For the bound based on degree, all \(d=5,D\ge15\) and \(d=6,D\ge18\) pass immediately since \(n<12q\). In the remaining algebraic cases, the exact Sturm data below give the number \(M\) of roots in \((-2,2)\) with multiplicity. Every listed Sturm sequence ends at a nonzero constant; no endpoint is a root. The signs are for negative Euclidean remainders with positive primitive rescaling. The [complete exact arithmetic replay](poincare-r03-actual-twelve-slope-alexander-degree-six-signature-replay.js) gives the sequences, as well as the sign evaluations used below.
\[
\begin{array}{c|c|l|c|c|c}
d&D& P(x)\ \text{ascending coefficients} & -2&2&M\\\hline
4&11&(-1,3,-3,-1,1)&+-+--&++++-&2\\
5&9&(-1,5,4,-5,-1,1)&-+-+--&++++--&3\\
5&12&(-3,4,5,-5,-1,1)&++-+-+&++++++&4\\
5&13&(-5,5,5,-5,-1,1)&-+-+-+&++++++&5\\
5&14&(1,2,3,-4,-1,1)&-+-++-&+++++-&3\\
6&11&(-1,-5,9,5,-6,-1,1)&+-+-+--&++++---&4\\
6&12&(-3,-4,9,5,-6,-1,1)&+-+-+--&+++++--&4\\
6&17&(-1,-7,8,6,-6,-1,1)&--+-+-+&+++++++&5
\end{array}
\]
The coarse bound \(M(n-b)/4\) handles all these rows except \((5,13)\) and \((6,11)\). For \((5,13)\), the Sturm variations at \(-2,-1\) are \(5,3\); the two angles greater than \(1/3\) give \(S\le11n/12+5b/4<13q\) in the new interval (even numerator has \(q\ge3\), odd \(q\ge1\)). For \((6,11)\) the integer signs of \(P\) at \(-2,-13/8,-1\) are \(+,-,+\) (cleared values \(5,-696799,4\)). The two angles greater than \(1/3\) and \(M=4\) give \(S<2n/3+b<11q\) for all \(n<12q\).

For \(d=4,D=7,8,10\), the exact cyclotomic shapes from the degree-five proof give \(11n/20+b,\ 8n/15+b,\ 5n/9+b\), respectively, as bounds on \(S\). The latter two are strictly below \(qD\) (odd \(q\ge1\), and even numerator has \(q\ge3\) in the new interval). For \(D=7\), with odd \(n\), \(q\ge3\) gives \(11n/20+1<7q\), \(q=2\) gives \(n=23\) and \(273/20<14\), and \(q=1\) gives \(n=11\) and exact floor bound \(6<7\) from the four actual angles \(1/10,3/10,1/12,5/12\). With even \(n\), \(q=3\) gives \(n=34\) and \(207/10<21\); \(q\ge5\) gives \(11n/20+2<7q\) by \(n<12q\).

For \(d=5,D=10\), \(P(x)=-3+6x+4x^2-5x^3-x^4+x^5\). At \(-2,-3/2,-1,1/2,7/4,15/8\) its cleared values are \(-7,39,-2,11,-13,5511\), respectively. Thus all five roots are simple and one lies in each consecutive interval. The first angle exceeds \(3/8\) because \(-3/2<-\sqrt2\); the second exceeds \(1/3\); the third exceeds \(1/6\); the fourth and fifth each exceed \(1/24\) because \(15/8<2\cos(\pi/12)=\sqrt{2+\sqrt3}\). The sum exceeds \(23/24\). Hence \(S<37n/48+5b/4\). This is below \(10q\) for odd \(n\) with \(q\ge2\) (using \(n<12q\)), for odd \(n=11,q=1\) by substitution, for even \(n=34,q=3\) by substitution, and for even \(n\) with \(q\ge5\) by \(n<12q\).

For \(d=6,D=14,15,16\), the signs at \(-2,-13/8,-1\) are \(+,-,+\) for all three polynomials:
\[
\begin{array}{c|l|r|r|r|r}
D&P(x)\ \text{ascending coefficients}&P(-2)&8^6 P(-13/8)&P(-1)&P(0)\\\hline
14&(-3,-6,10,5,-6,-1,1)&9&-102879&4&-3\\
15&(-5,-5,10,5,-6,-1,1)&5&-1053151&1&\text{unused}\\
16&(1,-8,8,6,-6,-1,1)&1&-711647&7&\text{unused}
\end{array}
\]
Therefore at least two roots are at angles greater than \(1/3\), and for \(D=14\) a third root in \((-1,0)\) has angle greater than \(1/4\). We can bound using six angles with multiplicity, regardless of simplicity; filling unused slots by the larger coefficient \(1\) in (1) only weakens the bound. For \(D=14\), this gives \(S<25n/24+3b/2\); for \(D=15,16\) it gives \(S<7n/6+3b/2\). These are below \(14q,15q,16q\), respectively: for odd \(q=1\) with odd numerator use \(n\le11\), for odd numerator and \(q\ge2\) use \(n\le12q-1\), and for even numerator and odd \(q\ge3\) use \(n\le12q-2\). The sole remaining case for degree six, \(n\) even and \(q=1\), has \(n\le10\) and is handled by the coarse \(6(n-b)/4\le12\) for \(D=14,15,16\); for the other degree-six rows the already supplied estimates also give the strict inequalities here. This covers even \(q=1\) throughout \(5\le n/q<12\). For the \((6,11)\) bound \(2n/3+b<11q\), no special \(q=1\) argument is needed. Thus no degree-six polynomial, of genuine genus six or otherwise, survives.

## 3. The exact exceptional signed register

A separate [Lean arithmetic check](R555ActualTwelveSlopeResidueArithmetic.lean) verifies only the four integer implications for the same-sign and mixed-sign odd/even registers below; it does not formalize the signature or topology input.

For \(t^3\Delta=\Phi_6\Phi_{12}\) the three actual simple upper angles \(1/12,1/6,5/12\) give \(D=5\). Let their nonnegative weights be \(w_1\ge w_2\ge w_3\), with the actual sign of each jump allowed to be either sign. If signs are mixed, then the magnitude of any signed sum is at most \(w_1+w_2-w_3\). When \(n=12k+s\) is odd (\(b=1\)), the exact residuals after subtracting \(5k\) from \(w_1+w_2+w_3\), or \(4k\) from \(w_1+w_2-w_3\), are
\[
\begin{array}{c|rrrrrr}
s&1&3&5&7&9&11\\\hline
\text{all}&0&1&2&3&4&5\\
\text{mixed}&0&1&2&2&3&4.
\end{array}
\]
Since \(q\ge k+1\), the mixed bound is at most \(4q<5q\), and the all-signs value reaches \(5q\) only at \(s=11\) with \(q=k+1\). Equivalently \(n=12q-1\); the residue \(s=1\) would require \(q=k\) and is above the interval.

If \(n\) is even, write \(N=12k+s\). The exact all-signs residual after subtracting \(10k\) as \(s\) runs from 0 to 11 is
\[
(-3/2,\ 0,\ 3/2,\ 2,\ 7/2,\ 4,\ 9/2,\ 6,\ 13/2,\ 8,\ 17/2,\ 10).
\]
(The actual samples never have \(s=0,6\), by the stated root nonvanishing.) No such residual is \(5\bmod10\), as would be necessary for \(5q\) with \(q\) odd. The exact mixed residual after subtracting \(8k\) is at most \(4\) for \(s\le5\), and at most \(8\) for \(s\ge6\). Because \(n<12q\) and \(q\) is odd, these give \(q\ge2k+1\) and \(q\ge2k+3\), respectively. Thus the mixed bound is at most \(4q<5q\) again. This proves the stated even exclusion and the single marked odd possibility, with no assignment of the actual knot type or assumption that all allowable jump directions are realized.
