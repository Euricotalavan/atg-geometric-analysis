# An actual nonfibred knot over rank one has at most one finite reciprocal and a unit source Casson invariant

Let \(Y\) be an actual oriented integral homology three-sphere with \(\dim_{\mathbb C}I^\#(Y)=1\). Supply a genuine positive-genus knot \(K\subset Y\) with irreducible, nonfibred compact exterior. If some genuine nonzero preferred reciprocal filling \(Y_{1/n}(K)\) has finite fundamental group, \(n\in\mathbb Z\setminus\{0\}\), then necessarily
\[
 \begin{gathered}
 n=\pm1,\qquad g(K)=1,\qquad
 \dim KHI(-Y,K,1)=2,\qquad
 \dim I^\#(Y_{1/n}(K))=3,\\
 h(Y)=n,\qquad \lambda(Y)=-n,\qquad h(Y_{1/n}(K))=0 .
 \end{gathered}
\]
Here \(h\) is the original instanton Frøyshov invariant in its negative-definite-monotone convention, and \(\lambda\) is Casson's invariant with the usual preferred reciprocal surgery sign. In this same convention the actual symmetrically normalized Alexander polynomial is
\[
               \Delta_K(t)=D(t+t^{-1})+1-2D,\qquad D\in\{0,2\}.
\]
The corresponding actual filled Casson value equals \(-n\) if \(D=0\) and \(n\) if \(D=2\). In particular there is **at most one** nonzero reciprocal finite-group filling, with its coefficient sign determined by the source Casson invariant. These are necessary conditions only.

For an actual marked nonfibred cuff or balanced-partner exterior whose supplied closed surface survives every filling numerator of absolute value at least two, this also limits the genuine nonmeridional finite-group fillings to at most that one reciprocal slope: preferred zero already has \(H_1\cong\mathbb Z\). For a genuine genus-three one-bank index-one cuff, the nonzero marked Alexander-end residue is further limited to the positive normalized coefficient \(D=2=| (a\cdot b)\det J |\), and the old Casson invariant has magnitude one, not three. No knot or ambient is recognized by these numerical constraints.

## 1. Actual knot dimension and recipient ordinary/reduced equality

The [actual top-bent-rank theorem](poincare-r03-the-actual-top-knot-instanton-rank-controls-the-next-bent-grade-and-the-full-denominator-defect-over-rank-one.md) gives \(k=\dim KHI(-Y,K,g(K))\ge2\) by the real nonfibred hypothesis, and the rank lower bounds at genuine slope \(1/n\) are \(1+2|n|(k-1)\) if \(g(K)=1\) and \(1+4|n|(k-1)\) if \(g(K)\ge2\). An actual reciprocal filling is an integral homology sphere. The [portable finite-group framed rank bound](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md) is at most three, so finite group forces \(|n|=1\), \(g(K)=1\), \(k=2\), and recipient rank precisely three. This restriction does not assume a particular genus-one knot type.

Write \(I\) and \(\widehat I\) for the genuine ordinary and reduced instanton groups of an integral homology sphere, respectively, over characteristic zero. By the same actual Scaduto theorem used in the finite-group bound, the framed rank of any such manifold is \(1+2\dim(\ker(u^2-64)|_{\oplus_{j=0}^3\widehat I_j})\). Since the degree-four map on the reduced group is invertible and its square-minus-64 map nilpotent, any nonzero reduced group has a nonzero kernel on this four-grade summand. Thus rank one of the actual source implies \(\widehat I(Y)=0\).

Let \(Y'=Y_{1/n}(K)\) be the purported finite recipient. The actual finite-group representation argument yields \(\dim I(Y')\le2\). Its rank three forces \(\widehat I(Y')\ne0\); degree-four periodicity forces \(\dim\widehat I(Y')\ge2\). The actual grade-wise subquotient description of the reduced group therefore forces equality of ordinary and reduced dimensions two, and equality of their dimensions in every actual degree separately. Moreover the two reduced classes lie in two degrees differing by four, so the ordinary Euler characteristic has magnitude two. Over rational or complex coefficients the dimensions agree by scalar extension of the original rational Floer complex. Hence the actual recipient has
\[
              h(Y')=0,\qquad \lambda(Y')\in\{-1,1\}.
\]
Indeed [Frøyshov, *Equivariant aspects of Yang--Mills Floer theory*, §8, Definition 3 and the immediately following Taubes Euler identity, physical pp.26--27](https://arxiv.org/pdf/math/9903083#page=26) uses cohomological conventions \(h=\frac12(\chi(HF^*)-\chi(\widehat{HF}^*))\) and \(\chi(HF^*)=-2\lambda\). The reduced and ordinary Euler characteristics of the actual recipient agree, whereas the actual source has zero reduced Euler characteristic. In particular the original invariant in this convention satisfies \(h(Y)=-\lambda(Y)\). This direct use of the original cohomological convention avoids treating a grading choice in the framed group as an absolute Casson sign.

Because the true genus is one, the actual normalized symmetric Alexander polynomial has the displayed form for some integer \(D\). If \(D\ne0\), its breadth is two, and the actual knot-instanton Euler theorem for arbitrary integral-homology-sphere ambient [Li--Ye, Theorem 1.6, physical p.4](https://arxiv.org/pdf/2101.05169#page=4), with the actual meridian as generator, identifies both outer coefficients up to sign with the true outer graded Euler characteristics. The monomial grading ambiguity has exponent zero by support between \(-1\) and \(1\) and the nonzero breadth-two ends. In view of the actual top rank \(k=2\), \(|D|\le2\) and \(D\) is even. If \(D=0\) the same evenness statement is immediate. Thus at this stage \(D\in\{-2,0,2\}\). The genuine [reciprocal Casson surgery identity](https://arxiv.org/pdf/math/0509335#page=2) gives
\[
                            \lambda(Y')=\lambda(Y)+nD.
\]
It follows that the old Casson invariant is odd, and hence \(h(Y)\) is odd.

## 2. The true definite genus-one surgery bound and its sign

In [Frøyshov, same paper, §8, Lemmas 7 and 9, physical p.28](https://arxiv.org/pdf/math/9903083#page=28), the original invariant is monotone along a genuine negative-definite cobordism from one integral homology sphere to another with \(H_1(W;\mathbb Z)=0\). More precisely Lemma 9 gives, for an actual genus-one knot and its actual preferred \(-1\) surgery,
\[
                         0\le h(Y_{-1}(K))-h(Y)\le1 .
\]
Although the lemma is stated initially with \(h(Y)\ge0\), the text explicitly removes this hypothesis using additivity, Theorem 14 on physical p.27. To see that extension in the present actual setting, take a genuine connected sum away from the knot and its genus-one Seifert surface with sufficiently many copies of the known oriented Brieskorn sphere with \(h=1\) (Theorem 3 on physical p.2). The original actual knot still has a genus-at-most-one surface there. If this knot becomes genus zero, it bounds a disk and its preferred \(-1\) surgery is the local ball-unknot surgery returning that same ambient, so the inequality is automatic. Otherwise the stated genus-one lemma applies with nonnegative source \(h\). Surgery commutes with that genuine connected sum and additivity subtracts the same added integer from both sides. Thus this bound applies to the original actual \(Y,K\) at any \(h(Y)\).

For the genuine integral surgery trace the only added handle is the actual \(-1\)-framed two-handle; the source and target are integral homology spheres, \(H_1(W;\mathbb Z)=0\) follows from the relative handle sequence and its intersection form is \([-1]\) in the class capped by the true preferred Seifert surface. This meets the monotonicity hypotheses used in the lemma. Reversing the orientation of the ambient and trace changes the sign of the true preferred surgery coefficient, and \(h(-M)=-h(M)\), as in the same original theory. Therefore for actual \(+1\) surgery the reversed estimate reads
\[
                         0\le h(Y)-h(Y_{+1}(K))\le1 .
\]
No identification of the recipient's group with a particular manifold is needed for either inequality.

If \(n=-1\), the true recipient has \(h(Y')=0\), so \(-1\le h(Y)\le0\). The verified odd parity forces \(h(Y)=-1=n\). If \(n=1\), the reversed estimate gives \(0\le h(Y)\le1\), so \(h(Y)=1=n\). In particular \(\lambda(Y)=-n\). Substituting this relation into the actual Casson surgery formula yields
\[
                             \lambda(Y')=n(D-1)\in\{-1,1\}.
\]
Consequently \(D=0\) or \(D=2\), proving the precise normalized-sign residue. Both opposite signs could not satisfy the required old value \(\lambda(Y)=-n\).

For the marked cuff applications use the genuine supplied irreducible/nonfibred cut and the actual all-numerator-\(\ge2\) injected-surface theorem, as in [the actual one-cuff comparison](poincare-r03-any-actual-one-cuff-index-one-seam-in-one-bank-supplies-a-marked-nonfibred-cuff-exterior.md). When the supplied genus-three end is nonzero, the [actual cuff Alexander rank residue](poincare-r03-actual-cuff-alexander-ends-give-marked-instanton-rank-defects-and-finite-reciprocal-residues.md) reads its magnitude from the true opposite seam matrix. The preceding argument fixes its normalized sign and tightens the old Casson list. None of these applications forces the existence of such a supplied seam in an arbitrary splitting or proves that the one possible coefficient actually has finite group.
