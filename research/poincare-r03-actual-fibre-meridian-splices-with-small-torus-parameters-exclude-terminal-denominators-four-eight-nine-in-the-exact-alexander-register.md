# Actual fibre–meridian splices with small torus parameters exclude terminal denominators four, eight and nine in the exact Alexander register

**R603 — reproducible finite necessary-condition exclusion only.** Use the genuine actual spliced-recipient marked Alexander register of [the exact all-character coefficient theorem](poincare-r03-an-actual-fibre-meridian-torus-knot-splice-surgery-has-an-exact-all-character-integral-alexander-coefficient-register.md), and the actual compressed-source-side splice descent whose final possible reduced denominator is \(b\in\{4,8,9\}\). If the actual two nontrivial torus knots of the supplied oriented splice each have coprime absolute parameters \(2\le s<t\le12\), and the actual splice homology order \(h\le1200\), then those three possible terminal denominators cannot satisfy even the necessary actual torsion-coefficient and rational-L-space breadth conditions. This is a finite checked exclusion under the stated actual hypotheses, not an assertion for arbitrary torus parameters or arbitrary surgery or source types.

The raw completely reproducible exact JS is [the integral torsion register replay](poincare-r03-actual-splice-terminal-denominator-four-eight-nine-integral-torsion-register-replay.js), current 19:54:55.468179Z. No external package or floating-point coefficient approximation is used. Its actual enumeration is:

* All 34 positive coprime pairs \((s,t)\) with \(2\le s<t\le12\), and all 595 unordered pairs of these pairs, including identical pairs.
* All four **labelled** sign assignments \((+,+),(-,-),(+,-),(-,+)\) of their signed torus products, even when some rows are equivalent by swapping banks or mirroring. Put \(L=cd,\ U=uv,\ h=|LU-1|,\ \kappa=\operatorname{sgn}(LU-1)\); retain precisely \(h\le1200\). This gives 966 signed pair rows. The actual surgery sign is positive after transporting the entire oriented diagram by mirroring if needed; all splice orientation products are represented.
* Each \(b=4,8,9\) with \(\gcd(b,h)=1\), giving 2,696 denominator rows before the linking-mark filter. For each, test every \(1\le j<h\) with \(\gcd(j,h)=1\) and the genuine necessary linking congruence \(bj^2\equiv\kappa U\bmod h\); this gives 2,946 actual marked arithmetic rows. Both \(j\) and \(-j\) are included, not quotient-counted; there is no claim that each tested row occurs.

For each such row construct literally the seven geometric-sum factor product \(B(t)\) of the cited all-character integral register, with the three numerator factor lengths \(b^{-1},j,Lj\) taken in their positive unit representatives, and the four inverse factors \(S_{e^{-1}}(t^e)\) for \(e=cj,dj,uLj,vLj\) as actual residues. Every cyclic vector coefficient is a JavaScript \(\texttt{BigInt}\) integer. Multiplication by one factor \(S_n(t^e)\) on a length-\(h\) cyclic vector \(v_i\) is the exact identity \(w_i=\sum_{k=0}^{n-1}v_{i-ke\bmod h}\). Its efficient traversal is justified by
\[
 w_{i+e}=w_i+v_{i+e}-v_{i-(n-1)e}.
\]
Since \(e\) is a genuine unit, traversal visits every slot exactly once. The replay asserts that every slot is an integer and that augmentation multiplies by \(n\) at every factor. It verifies the exact congruence of the final augmentation before computing the genuine centered vector \(\kappa B+(1-\kappa B(1))S_h/h\).

Because \(b>1\), the necessary actual instanton-L-space breadth \(2g-1\le h/b\) gives \(2g<h\) (all these \(h\ge35\)), so there is no endpoint collision and every actual folded coefficient must be in \([-1,1]\). Reject a raw coefficient range exceeding two, since no global sign, shift or addition of a uniform constant changes that range. For all other rows check the actual centered entries exactly. The shortest cyclic interval supporting the nonzero vector has breadth \(h-\text{maxGap}\), where maxGap is the largest cyclic distance between successive nonzero slots. This is an **optimistic necessary lower bound** for the actual aligned breadth, which might instead be constrained to the gap between the two positive ends. Reject if \(b(h-\text{maxGap}-1)>h\) by the genuine rank-one rational ray. The replay also implements the stricter actual sign alternation, positive-end wrap, reciprocal even breadth, and final genus at least three tests, but in this run no row reached them.

The actual direct replay gave:
\[
\begin{array}{c|r}
\text{terminal denominator}&\text{tested marked rows}\\\hline
4&960\\
8&1032\\
9&954\\\hline
\text{total}&2946
\end{array}
\]
and the disjoint rejection counts were 1,426 by coefficient range \(>2\), and the remaining 1,520 by the optimistic breadth bound. **No survivor.** The observed exact coefficient range histogram was \(2:1520,\ 3:688,\ 4:574,\ 5:128,\ 6:26,\ 7:6,\ 8:4\); its total agrees with the full row count. Unlike the preliminary diagnostic, this includes the fourth signed assignment, all marked \(j\) residues, and no identification of mirror or sign-equivalent labelled rows. The breadth test already rejects every centered range-two candidate and needs no assumed actual occurrence of any numerical register. No conclusion beyond these explicitly bounded parameters follows from this finite computation. \(\square\)
