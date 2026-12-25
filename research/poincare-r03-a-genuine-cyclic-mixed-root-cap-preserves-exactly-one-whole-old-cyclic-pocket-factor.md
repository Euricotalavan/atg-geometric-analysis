# A genuine cyclic mixed-root cap preserves exactly one whole old cyclic pocket factor

Keep the actual nonconjugate mixed-root book and one genuine handle cap \(Y=C[\gamma]\) with \(\pi_1(Y)=\mathbb Z\), as in the [marked Fox criterion](poincare-r03-the-actual-solid-torus-mixed-root-book-cap-has-a-fox-divisibility-test-and-no-zero-winding-pocket.md). Keep the actual positive winding orders \(p_i>1\), signed core values \(a_i\), and the genuine three-generator attaching word \(w\) of \(\gamma\). Write \(b_i\) for the signed exponents of \(w\) in that actual basis. Then for a unique marked exceptional index \(j\), with remaining indices \(i,k\),
\[
\begin{gathered}
 B=\gcd(|p_1a_1|,|p_2a_2|,|p_3a_3|)=p_j,\qquad \gcd(p_i,p_k)=1,\\
 \gcd(a_j,p_j)=1,\quad p_j\mid a_i,\ a_k,\qquad
 p_j\mid b_j,\quad \gcd(b_i,p_i)=\gcd(b_k,p_k)=1 .
\end{gathered}
\]
The marked quotient adding \(x_s^{p_s}=1\) for all three actual pockets is the entire \(C_{p_j}\) from this exceptional pocket; both other actual generators have become trivial. In particular \(B=1\) cannot occur for a cyclic cap even when the first Fox column passes. This is a group and winding assertion on the supplied book, not closed recognition.

## 1. Actual relations and natural factor injection

Use the exact actual presentation
\[
 \pi_1(Y)=\langle x_1,x_2,x_3\mid x_1^{p_1}x_2^{p_2}x_3^{p_3},w\rangle.
\]
It is formed along the real annular tree and by the genuine handle on \(\gamma\); in particular one must use the same \(w\), not just its signed homology row. Add the three relations \(x_s^{p_s}=1\) in this actual marking, as a group quotient. The true pant relation then disappears, giving the free product of the three nontrivial cyclic groups of orders \(p_s\) modulo the normal closure of the single image \(\bar w\). It is also the quotient of the genuine cyclic cap by the images of those three added relations, hence is cyclic of order \(B\), with \(x_s\mapsto a_s\bmod B\). Here \(B>0\) by \(\gcd(a_s)=1\). If \(\bar w\) were trivial this quotient would still be the noncyclic free product, so that case cannot occur under the cap hypothesis.

[Chinyere–Howie, *Non-triviality of some one-relator products of three groups*, Corollary 4.2, physical PDF p. 9](https://pure.hw.ac.uk/ws/portalfiles/portal/10483395/Nontriviality.pdf#page=9) gives a factor injecting by its **natural** map in every such one-relator product of three cyclic groups. Thus \(B>1\). By the [exact first-column reduction](poincare-r03-the-actual-mixed-root-book-can-have-a-cyclic-cap-only-if-two-old-winding-orders-are-coprime.md) there are exactly two indices \(i,k\) with \(B\mid a_s\), their old winding orders are coprime, and the remaining index \(j\) satisfies \(\gcd(a_j,B)=1\) and \(B\mid p_j\). The two \(B\)-multiple factors map trivially, so the natural injection must be the \(j\)-th factor. It implies \(p_j\mid B\), hence \(p_j=B\) and the natural map of this factor is onto the whole quotient.

Now abelianize this same exact marked quotient. The true added pocket relations make its group
\[
  \big(C_{p_i}\oplus C_{p_k}\oplus C_{p_j}\big)/
       \big\langle (b_i,b_k,b_j)\big\rangle.
\]
The \(j\)-th coordinate maps by an isomorphism, hence \(b_j=0\bmod p_j\). Both other coordinates are killed, so \((b_i,b_k)\) must generate their direct sum. This gives the two unit residue conditions. A different lift of the actual rim changes its exponent vector by a multiple of the old pant vector and has no effect on these conclusions.

There is also an exact marked divisor family. Add \(x_s^{d_s}=1\) for any divisors \(d_s>1\) of the old \(p_s\). Its quotient is precisely \(C_{d_j}\) from the exceptional pocket, with the other two actual factors killed. Indeed \(\gcd(|d_i a_i|,|d_k a_k|)=B\): it divides \(\gcd(|p_i a_i|,|p_k a_k|)=B\), the latter equality following from the pant sum, and both \(a_i,a_k\) are themselves multiples of \(B\). Thus the full quotient order is \(\gcd(B,|d_j a_j|)=d_j\), with \(x_j\) its generator.

## 2. A true signed suture consequence

Put the actual rim in normal spanning position in the three complementary pocket collars. For suture \(s\), let \(e_s\) be the number of oriented passages from one actual page to the other minus those in reverse (use the same page order at all three). For each fixed direction all passages across one collar have the same unit exponent residue modulo \(p_s\). Indeed close a passage using the real common page access and the actual attaching annulus: its intersection with the oriented primitive strip core on the solid-torus boundary is one in that direction. The meridian-longitude determinant-one equation gives the fixed unit residue, and two closing choices differ only by full old cuff turns. Reversing page direction negates the residue. Actual moving accesses along paths within the pages change the based parts by words in the three old cuff loops, so in the old group they contribute multiples of the \(p_s\) to these exponent residues. Thus \(b_s\equiv u_s e_s\bmod p_s\) for some unit \(u_s\), fixed for the actual collar and the chosen page direction. In particular
\[
                   p_j\mid e_j,\qquad
    \gcd(e_i,p_i)=\gcd(e_k,p_k)=1 .
\]
For example a true four-hit rim in the finite outside branch meets all three sutures by the [all-count missed-suture exclusion](poincare-r03-an-actual-nonseparating-mixed-root-compression-with-a-missed-suture-has-exactly-two-contacts.md). Its actual multiplicities are \(2,1,1\), with each page carrying the two distinct seams from the double-hit cuff to the other two cuffs. Along the connected rim the double-hit cuff is visited between the two single cuffs each time and both of its passages have the same page direction. Its signed count is therefore \(\pm2\), and the other two signed counts are \(\pm1\). The exceptional index must be the double-hit cuff and its old winding order must be exactly two. No four-hit example is asserted.