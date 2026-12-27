# Every actual simple-threefold integral homology sphere presentation reduces to determinant three by pure even cubes preserving exact elevation linking

Seat 3, R629/R630. Supply any actual connected simple threefold knot presentation of an oriented integral homology sphere \(Q\) over the known sphere, with genuine ramified and singleton knots \(R,J\). Let \(d_{\rm reg}=\operatorname{lk}_Q(R,J)/2\) be the actual common signed regular-elevation linking integer (the genuine regular-elevation identity). Then it admits a determinant-three normalization with the same actual oriented \(Q\), actual ramified knot carried (and any actual spanning disk carried), and **the same exact \(d_{\rm reg}\)**. All local replacements may be chosen to be even powers of the true source-retaining distance-two half-twist cube. In particular no linking-drift assumption for a nonpure individual cube is used. This improves the old determinant reduction by preserving the entire signed elevation-linking integer, not just its parity. It does not prescribe either signed order-three form or assert the normalized double is already hyperbolic.

## 1. Actual pure cyclic linking replacement and exact true branch-linking retention

The actual integral double homology \(H_1(Y)\) has finite odd order, its three-primary group is cyclic \(C_{3^r}\) for \(r\ge1\), and the actual regular covering character is nonzero on its generator. Use exactly the genuine nonsingular cyclic replacement of [the R627 ramified-knot-retaining determinant-three theorem](poincare-r03-every-integral-homology-sphere-admits-a-determinant-three-simple-threefold-knot-presentation-with-a-genuine-ramified-unknot.md). Choose an actual nonsingular cyclic block containing that entire three-part and, if needed, one nonsingular cyclic block of order \(p^s\) of another odd prime \(p\). Its order \(a=3^r p^s\) (or \(3^r\) alone) is odd and its generator has nontrivial actual colour. The physical axis realization and local distance-two theorem produce real meridian/parallel \((m,f)\), \(a=\varphi(m)\), \(b=\varphi(f)\) with \(b\) a unit modulo \(a\), and genuine matched half-twist slope \(\nu=jm+2f\), odd \(j\), with \(c=ja+2b\). Thus \(c\) is any odd integer whose unit class modulo \(a\) agrees with the actual doubled self-pairing numerator \(2b\) after unit-square rescaling of the actual generator. This uses the actual supplied axis realization after each rescaling and the actual odd framing choices, not a formal change of the old link.

Restrict the original cube-power parameter \(k\) to the even integers \(k=2l\). The actual new cap basis is
\[
 m'=m+12l\nu,\qquad f'=f-6lj\nu,\qquad
 a'=a+12lc,\qquad b'=b-6ljc,\quad ja'+2b'=c .
\]
The exact R627 genuine linking calculation thus replaces the doubled actual cyclic self-pairing by \(c/a'\) modulo one (with positive denominator normalize its numerator by \(\operatorname{sgn}(a')c\)), with actual cyclic order \(|a'|\). Its actual old orthogonal complement is unchanged, carried in the drilled exterior, so the full homology order changes by the factor \(|a'|/a\). Every such genuine even cube power is a pure marking map of the actual lower sphere with a full eight-marked upper pure lift.

It also preserves the actual **signed** elevation linking exactly. The genuine matched lower distance-two curve cuts off precisely the two endpoints of one old lower string. They have opposite oriented endpoint signs; the actual two ramified and the actual two singleton endpoints over them have those same respective signs. The genuine degree-three preimage disk of the transitive pair contains exactly those four marks. The even cube power is a power of \(h_\nu^6=T_\nu^3\), whose actual full upper lift is a full twist of that genuine disk. The checked actual mixed character in [the pure lift kernel linking theorem](poincare-r03-the-actual-pure-transitive-conway-lift-kernel-changes-irregular-branch-linking-by-exactly-multiples-of-four-while-retaining-the-ramified-knot.md), §1, gives drift equal to the product of the actual R and J sign sums times the twist exponent. Both sums are zero, so no signed linking changes. This uses individually fixed pure endpoints and genuine relative collar linking, no inference from a root of a twist. All true upper ramified-tangle extensions and genuine lower knot pairings are the same as in R627.

It remains purely arithmetical to select actual allowed \(c,l\) giving finite descent with coefficient twelve instead of six.

## 2. Short unit-square representatives for every prime at least eleven

Let \(p\ge11\) be prime. Among the odd integers \(c\equiv1\bmod3\), \(0<|c|<p/2\), both quadratic types occur modulo \(p\). The square representative is \(1\). For primes \(11\le p\le167\) the following gives actual nonsquare representatives, in increasing prime order:
\[
\begin{array}{c|rrrrrrrrrrrr}
 p&11&13&17&19&23&29&31&37&41&43&47&53\\
 c&-5&-5&-5&-5&7&-11&-5&-5&7&7&13&-5\\ \hline
 p&59&61&67&71&73&79&83&89&97&101&103&107\\
 c&-5&7&7&-5&-5&-5&-11&7&-5&7&-17&7\\ \hline
 p&109&113&127&131&137&139&149&151&157&163&167\\
 c&-11&-5&7&-5&-5&-5&-11&-5&-5&7&-11
\end{array}
\]
This finite replay was calculated by the following integer-only rule (positive modular remainder). It also directly checks the table, without assuming the existence of any of the genuine geometric axes from a computational search:
\[
\begin{array}{l}
 \text{For each odd }p=11,13,\ldots,167,\text{ keep it if no integer }2\le j\le\lfloor\sqrt p\rfloor
     \text{ divides }p.\\
 S_p=\{j^2\bmod p:1\le j<p\}.\\
 \text{Among integers }-\lfloor p/2\rfloor\le c\le\lfloor p/2\rfloor
     \text{ choose those with }c\text{ odd},\ c\bmod3=1,\ c\bmod p\notin S_p\cup\{0\}.\\
 \text{Choose least }|c|,\text{ breaking a tie by the smaller integer.}
\end{array}
\]
The displayed 35 rows are the outputs, each has \(2|c|<p\).

For \(p>168\), the relevant \(c=6n+1\) form one consecutive arithmetic progression of length \(L\ge p/6-1\), all nonzero residues mod \(p\). Multiplication by \(6^{-1}\) transforms this into a consecutive interval in the finite field, changing all Legendre signs at most by one common sign. Suppose all its signs are equal. Extend the Legendre character \(\chi\) by zero at zero. At \(L-7\) distinct start positions the eight-term sum
\(\sum_{j=0}^7\chi(t+j)\) then has square \(64\). But the elementary exact correlation formula
\[
 \sum_{t\in\mathbb F_p}\chi(t+i)\chi(t+j)=
 \begin{cases}p-1&i=j,\\-1&i\ne j\end{cases}
\]
gives the sum over all \(t\) of the squares of those eight-term sums as \(8(p-8)\). For completeness the unequal-shift identity counts the solutions of \(y^2=(t+i)(t+j)\): completing the square factors into two factors whose nonzero product is \((i-j)^2\), so there are \(p-1\) pairs, whereas the character count is \(p\) plus the displayed sum. Thus \(64(L-7)\le8(p-8)\), equivalently \(8L\le p+48\). The lower bound \(8L\ge4p/3-8\) contradicts this for \(p>168\). Both types occur as claimed. Negating the set gives both types for the odd \(c\equiv-1\bmod3\) class too.

In an actual selected cyclic block of order \(a=3^r p^s\), the doubled numerator's unit-square type is specified just modulo 3 and modulo \(p\): a unit square root modulo an odd prime lifts through all prime powers by the derivative \(2u\) being a unit, and the Chinese remainder theorem combines them. Thus for \(p\ge11\) choose the indicated \(0<|c|<p/2\le a/6\) in the required unit-square type. For \(p=5\) use \(1\) for square or \(7\) for nonsquare in the modulo-three plus class; for \(p=7\) use \(1\) or \(-11\). Negating both choices gives the correct two possibilities in the modulo-three minus class (the quadratic types swap exactly when \(-1\) is a nonsquare at that prime). These are all smaller in absolute value than \(a/6\), except the incompatible cases \(a=15,\ a=21,\ a=63\). For any compatible case \(c=\pm1\) also satisfies the strict bound.

For all cases with \(0<|c|<a/6\), take \(l\) the nearest integer to \(-a/(12c)\). Then
\[
                    0<|a+12lc|\le6|c|<a,
\]
where nonzero also follows from oddness. This is a genuine reduction in the actual full homology order.

## 3. Three explicit exceptional detours and termination

The exceptional incompatible unit-square types have the following exact genuine pure-twist detours. We describe the modulo-three plus sign; if the required sign is minus, negate every specified numerator and its corresponding \(l\) in the detour, preserving each actual signed denominator and transforming the subsequent actual positive-denominator numerator accordingly. This realizes exactly the opposite modulo-three class with the correct quadratic type under negation. All the named integers are odd and units in the specified actual cyclic block.

* At \(a=15\), the incompatible case in the plus class requires a nonsquare modulo five. Choose \(c=-137\), which is \(1\bmod3\), \(3\bmod5\), thus in the actual required doubled-form unit-square class, and \(l=4\). The actual signed denominator is \(15-48\cdot137=-6561=-3^8\). The new actual cyclic block is a pure three-power. As below, it reduces directly to order three by another pure move with numerator \(1\) or \(-1\) matching its actual new modulo-three squareclass. This is a finite genuine detour from order 15 to order 3, not a claim the intermediate order decreased.
* At \(a=21\), the incompatible plus case requires a nonsquare modulo seven. Choose \(c=-11\) (\(1\bmod3,\ 3\bmod7\)), \(l=2\). Then \(21-24\cdot11=-243=-3^5\). The same pure three-power operation gives order three in the actual new block.
* At \(a=63\), the incompatible plus case likewise has \(c=-11\); choose \(l=1\) to get \(63-12\cdot11=-69\). With positive denominator \(69\) the actual doubled core numerator is \(11\), which is \(2\bmod3\) and a nonsquare modulo 23. Indeed the squares mod 23 of \(1,\ldots,11\) are \(1,4,9,16,2,13,3,18,12,8,6\), so both \(11\) and \(-1\) are nonsquares. Choose \(c'=-1\) in this actual unit-square type and \(l'=6\); the next denominator is \(69-72=-3\). Thus order 63 becomes order three. In the opposite sign case the corresponding new numerator is \(-11\), a square mod23 congruent to \(1\bmod3\), so the corresponding \(c'=1,l'=-6\) gives the same signed denominator. All choices refer to the actual new carried cyclic block, with the old complement unchanged.

For a pure cyclic three-power of order \(a=3^r>3\), choose \(c'=\pm1\) matching its actual doubled numerator modulo three (unit-square lifting always allows this). Every odd multiple of three is either \(3\bmod12\) or \(9\bmod12\). Choose target denominator \(+3\) in the first case and \(-3\) in the second. Their difference from \(a\) is divisible by 12, and the corresponding integer \(l\) with \(a+12lc'=\pm3\) is therefore allowed. This is one pure actual move.

Now repeatedly choose a nonsingular cyclic block consisting of the whole three-primary factor and one other chosen prime-primary cyclic factor, as in R627. Every composite step of §§2–3 yields strictly smaller total positive double homology order after its stated finite detour, since the unchanged complementary factor is part of the actual linking calculation and the chosen factor strictly decreases. Thus the process terminates at a pure three-power, then the above pure final step reaches order three. All steps are genuine even half-cube powers, each actual ramified knot is carried and each true signed linking \(2d_{\rm reg}\) is retained exactly by §1. The determinant-three regular closure therefore has \(H_1(X;\mathbb Z)=0\) by the actual index-three integral sign-layer theorem.

Every original integral homology sphere can start with a true ramified-unknot presentation via the independently checked Hilden–Montesinos–Thickstun theorem; this pure normalization retains its actual disk and its original exact elevation linking. No signed form or linking value was presumed to be realizable before the supplied input. No hyperbolic geometry claim has entered this determinant descent.