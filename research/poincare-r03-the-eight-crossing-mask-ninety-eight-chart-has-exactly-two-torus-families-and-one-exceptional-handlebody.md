# The actual \(0120324516746357:98\) chart has exactly two torus families and one exceptional marked handlebody

Use the original genus-two filling trace with actual temporal word \(0120324516746357\) and mask \(98\), or its simultaneous mirror. The whole boundary-marked handlebodies killing the trace are precisely the two actual torus-filling families at \(\delta_0=\mathsf{Ad}\) and \(\delta_1=\mathsf{ACBD}\) and the one actual exceptional handlebody \(H_*\). The two families have the one previously marked overlap, and \(H_*\) is outside both. Every original integral homology sphere pairing of this chart has a genuine original one-hit and destabilizes to \(S^3\). In particular this holds under the original simply connected hypothesis. No other eight-crossing chart is covered.

## 1. Two actual abelian family phases and one exceptional phase

Keep the actual rooted \(a,b,c,d\) and relators \(W=\mathsf{abACBDcd}\) and \(\mathsf{cdbACBDcaCACBDabcd}\) of the [two actual torus families](poincare-r03-two-actual-compression-rims-in-eight-crossing-mask-ninety-eight-have-one-marked-family-overlap.md), §§1–3. Capitals mean inverse. The first relation gives \(\mathsf{ACBD}=\mathsf{BADC}\). Inserting it in the second word and freely reducing gives \(V=\mathsf{cdADaCBADCabcd}\). Use \(W,V\) below.

Consider any actual epimorphism killing the trace to a free group of rank two. Write \(a_1,b_1,c_1,d_1\) for the four vectors in its abelianization over \(\mathbb Q\), which span dimension two. The degree-two equations from \(W,V\) are
\[
 a_1\wedge b_1-b_1\wedge c_1+c_1\wedge d_1=0,\qquad
 a_1\wedge c_1+2a_1\wedge d_1+b_1\wedge c_1+b_1\wedge d_1=0.
\]
Use the [faithful exponential expansion](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §§1–2, over \(\mathbb Q\). Any pair of actual words with independent degree-one vectors can serve as the formal axes \(X,Y\): their primitive logarithms are a filtered substitution with invertible linear part, hence a recursive formal change of variables in the complete noncommutative algebra. This changes no identity and does not assume the two words already freely generate the actual group.

First take \(a_1,b_1\) independent, put \(c_1=(x,y), d_1=(z,w)\) in these formal axes, and write \(m,n\) for twice the coefficients of \([X,Y]\) in the two other logarithms. Put \(D=1+y+w\). The degree-two constraints and the two degree-three coefficients of \(V\) give
\[
 z=y+2w-x,\qquad Dx=y^2+2yw-1,\qquad
 m=-2w+y+y^2-2yw-xy,\quad n=w(2-2w+y-x).
\]
The coefficient of \(\mathsf{XYY}\) for \(W\), multiplied by \(-6D\) and using these substitutions, is \(3wD(5y+2w+3)\). If \(D=0\), then the second equation implies \((y+1)^2=0\), which gives \(w=0\). At \(w=0\) the degree-two equation is \((1+y)(1+x-y)=0\). The root \(y=x+1\) gives \(d_1=a_1\); the root \(y=-1\) gives \(a_1+b_1+c_1+d_1=0\). These are precisely the two named compression phases in homology.

For \(w\ne0\) we have \(D\ne0\) and
\[
 w=-\tfrac12(5y+3),\qquad x=\frac{8y^2+6y+2}{3y+1}.
\]
Here is the exact degree-four elimination. Write the still unknown coefficients in \(2\log c,2\log d\) on \([X,[X,Y]],[Y,[X,Y]]\) as \((r,s),(t,u)\). In each relation take its coefficients of \(\mathsf{XXXY},\mathsf{XYXY},\mathsf{YYYX}\) scaled by \(24,12,-24\), respectively. Denote the constant parts, after the degree-two and degree-three substitutions, by \(K_0,K_1,K_2\) for \(W\) and \(K_3,K_4,K_5\) for \(V\). The linear parts in these same normalized coordinates are \(12\) times the rows of
\[
\begin{pmatrix}
-z&0&x&0\\
-1-w&-z&y&x\\
0&-1-w&0&y\\
1&0&2&0\\
1&1&1&2\\
0&1&0&1
\end{pmatrix}.
\]
Solving the last three for \(r,s,u\) in terms of \(t\), put \(J=K_3+K_5-K_4\); the first three now have constant parts
\[
 C_0=zK_3+K_0,\quad C_1=(1+w)K_3+z(K_5+J)+xJ+K_1,\quad
 C_2=DJ+(1+w)K_5+K_2
\]
and coefficients of \(12t\) equal to \(2z+x,\ 2+4w+2y,\ D\). Eliminating \(t\) with the third row, then inserting the displayed rational \(x,w\), clearing denominators and taking primitive polynomial parts, gives precisely
\[
 (y+1)(5y+3)(3y+1)^4(2y^2-13y-1),\qquad
 (y+1)(5y+3)(3y+1)^4(12y^2+y-1).
\]
Indeed the last quadratic factors as \((4y-1)(3y+1)\), and \(y=1/4\) does not annihilate the first quadratic. Further \(y=-1/3\) makes the actual denominator zero and \(y=-3/5\) gives \(w=0\). Thus \(y=-1,\ w=1,\ x=-2,\ z=3\). In the now independent actual axes \(p=a,q=c\), this is the actual abelian phase of \((a,b,c,d)=(p,p^{-2}q^{-1},q,q^{-1}p)\).

For completeness, suppose \(a_1,b_1\) are dependent. If \(a_1=0\), the wedge equations give \(b_1\wedge(c_1+d_1)=(b_1+d_1)\wedge c_1=0\). Rank two forces \(b_1,c_1\) independent and gives \(d_1=-b_1-c_1\), landing in the \(\delta_1\) phase. Otherwise write \(b_1=k a_1\). If \(d_1\) is parallel to \(a_1\), then \(a_1,c_1\) are independent, and the wedge equations give \(k=-1,\ d_1=a_1\), landing in the \(\delta_0\) phase. In the remaining case use \(a,d\) as the independent axes and write \(c_1=(ky,y)\). The wedge equation is \(2+y+k+ky=0\), so \(k\ne-1\) and \(y=-(k+2)/(k+1)\). With twice quadratic coefficients \(m,n\) for \(b,c\), the two cubic coordinates of \(W\), divided by \(3\) in the \((6[\mathsf{XXY}],-6[\mathsf{XYY}])\) scaling, are \(m-kn+kym-k^2y,\ -n+ym-ky\). They give \(m=0,n=-ky\). The two cubic coordinates of \(V\) with that same scaling (without dividing by \(3\)), after substitution and multiplication by \((k+1)^2\), are
\[
             -15k-21k^2-6k^3,\qquad -12-15k-3k^2.
\]
The second permits only \(-1,-4\) and the first is nonzero at \(-4\). This last case is impossible.

## 2. Actual word rigidity, including the common abelian phase

For the \(\delta_0\) phase \(d_1=a_1\), the actual symbols \(T=d,\ B_0=db,\ C_0=DC,\ \delta_0=\mathsf{Ad}\) give the inverse formulas \(a=T\delta_0^{-1}, b=T^{-1}B_0,c=C_0^{-1}T^{-1}\). The two \(B_0,C_0\) vectors lie on one line by the actual surface word in this phase (or by the first wedge equation with \(a_1=d_1\)). Rank two implies one of them is independent of \(T\). Use \(X=\log T\) and either \(Y=\log B_0\) or \(Y=\log C_0\) as actual formal axes. Use as baseline \(\delta_0=1\), with the other of \(B_0,C_0\) set to \(\exp(kY)\) for its rational degree-one coefficient \(k\). This baseline satisfies the actual words \(W,V\): after \(\delta_0=1\) their physical quotient is \(\langle T,B_0,C_0\mid [B_0,C_0]\rangle\), as checked in the two-family proof. In the \(B_0\) axes compare \(a,c\) to this baseline; in the \(C_0\) axes compare \(a,b\).

For the \(\delta_1\) phase \(a_1+b_1+c_1+d_1=0\), instead take \(T=c,\ B_1=CB,\ C_1=D,\ \delta_1=\mathsf{ACBD}\). The inverse formulas are \(a=B_1 C_1\delta_1^{-1}, b=B_1^{-1}T^{-1},d=C_1^{-1}\). In the abelian phase the wedge equations make \(B_1,C_1\) parallel (substitution gives \(d_1\wedge(b_1+c_1)=0\)); one is independent of \(T\) by rank two. Use this word and \(T\) as formal axes and the baseline \(\delta_1=1\), with the other of \(B_1,C_1\) set to \(\exp(kY)\); it satisfies \(W,V\) by that same actual physical commutator quotient. In the \(B_1\) axes correct \(a,d\); in the \(C_1\) axes correct \(a,b\). For the exceptional phase use actual axes \(p=a,q=c\); the true baseline for \(b,d\) is \(p^{-2}q^{-1},q^{-1}p\) by the [actual exceptional handlebody calculation](poincare-r03-the-eight-crossing-mask-ninety-eight-chart-has-an-actual-marked-handlebody-outside-both-torus-families.md), §1.

These comparisons are in the faithful formal group, allowing a rational power only in a baseline, not claiming a rational power is an actual word. Write each corrected word as its baseline followed by a group-like correction with zero degree one. If there is a discrepancy, let \(U_*,V_*\) be the first potentially nonzero homogeneous parts, of common degree \(j\ge2\). They are primitive. At degree \(j+1\) the two relation equations are \([L_i,U_*]+[M_i,V_*]=0\). The signed linear prefix pairs are:
\[
\begin{array}{c|c|c|c|c|c}
 \text{axis choice}&\text{slots}&L_1&M_1&L_2&M_2\\\hline
 (T,B_0)&a,c&(1,-1)&(0,-1)&(-1,k)&(0,1)\\
 (T,C_0)&a,b&(1,-k)&(0,-1)&(-1,1)&(0,1)\\
 (T,B_1)&a,d&(1,1)&(1,0)&(-1,2k)&(-1,2k+1)\\
 (T,C_1)&a,b&(1,k)&(1,k+1)&(-1,2)&(-1,1)\\
 (p,q)\text{ exceptional}&b,d&(1,1)&(0,1)&(-1,0)&(0,-1).
\end{array}
\]
For the first two rows their sum forces \([Y,U_*]=0\) unless \(k=1\); then the first equation forces \([Y,V_*]=0\). For the third and fourth rows their sum forces \([Y,U_*+V_*]=0\) unless \(k=-1/2,-2\), respectively; then the first equation forces \([Y,U_*]=0\). The exceptional row similarly forces first \([Y,U_*]=0\), then \([Y,V_*]=0\). A nonzero degree-one form has no commuting primitive homogeneous term at degree at least two: choose that form as a letter; the associative centralizer of that letter consists of its powers, and powers of degree at least two are not primitive. Thus all these rows unless at the indicated overlap constants force the corrections to vanish.

Those excluded constants are exactly the common abelian phase: in the \(\delta_0\) descriptions the other compression vector is, up to sign, \(B_0-C_0\), and in the \(\delta_1\) descriptions \(d_1-a_1=-(B_1+2C_1)_1\). At the common phase choose \(X=\log d,\ Y=\log(db)\), which are independent because \(B_0=C_0\) at degree one and the tuple spans dimension two. The true overlap baseline is \(a=d=p,\ b=p^{-1}q,\ c=q^{-1}p^{-1}\), with \(p=d,q=db\) fixed actual words. The correction slots are \(a,c\). The first equation is
\[
      (\operatorname{ad}X-\operatorname{ad}Y)U_*-\operatorname{ad}Y\,V_*=0 .
\]
At \(j=2\), both corrections are multiples of the one primitive \([X,Y]\), and this equation alone makes both zero, since \([X,[X,Y]]\) and \([Y,[X,Y]]\) are independent. Thus any nonzero discrepancy has \(j\ge3\). For the sum of \(W,V\) as correction equations the signed linear prefix terms vanish in both slots. Its degree-\(j+2\) terms therefore do not involve the unknown degree-\(j+1\) corrections; direct corrections cancel by exponent balance, and products of two corrections have degree at least \(2j>j+2\). The explicit signed quadratic adjoint prefix sums are
\[
 (\operatorname{ad}X)^2+2\operatorname{ad}Y\,\operatorname{ad}X-(\operatorname{ad}Y)^2,\qquad
 -(\operatorname{ad}Y)^2
\]
in the \(a,c\) slots. Subtract \(\operatorname{ad}Y\) applied to the first equation from this summed equation. It gives \([X+Y,[X,U_*]]=0\). The inner bracket is primitive of degree \(j+1\), so vanishes by the same centralizer test, and two more applications to \(U_*\) and \(V_*\) give both zero. This finishes word rigidity also at the shared phase.

## 3. Exact compilation and consequences on the original marked level

The companion [exact local integer verifier](poincare-r03-the-eight-crossing-mask-ninety-eight-exact-rank-two-classification-verifier.md) checks the actual word replacement, the two cubic reductions, the quartic rows and primitive polynomials, and both prefix tables. The code checks identities of noncommutative expansion coefficients and of integer polynomials, not approximate roots or a finite search for actual possible solutions.

By faithfulness the \(\delta_i\) phase in §2 kills that literal original compression word, and the exceptional phase is the exact actual \(H_*\) marked map: its two surviving actual generators generate the entire rank-two target, and are a free basis by Hopficity. Each actual handlebody killing \(\gamma\) yields one of these epimorphisms. In a \(\delta_i\) phase the corresponding original embedded nonseparating rim bounds an actual meridian by Dehn's lemma; cutting it yields its exact one-handle compressionbody and an actual solid-torus filling. Thus the two entire actual families are the ones already marked, not just those whose abelian maps have the stated phases. Conversely each listed family and \(H_*\) already has a genuine realization killing the trace. Equality of the exceptional target kernel with its known physical handlebody kernel determines the actual marked handlebody by the same marked kernel criterion as in the [eight-crossing original chart theorem](poincare-r03-the-actual-eight-crossing-0120341567465273-mask-106-chart-has-three-marked-handlebodies-and-forces-original-stabilization.md), §2.

The two-family proof gives actual weak reduction for every pair of their members, and the genuine exceptional proof gives the original one-hit whenever just one side is \(H_*\). If both are \(H_*\), use a parallel copy of an actual common meridian for weak reduction. For an integral homology sphere the [original weak genus-two homology-sphere theorem](poincare-r03-every-actual-weak-genus-two-integral-homology-sphere-splitting-has-an-original-one-hit.md) turns every weak case into an original one-hit. Actual genus-one destabilization and the actual unimodular genus-one gluing give \(S^3\); no general original recognition is invoked.