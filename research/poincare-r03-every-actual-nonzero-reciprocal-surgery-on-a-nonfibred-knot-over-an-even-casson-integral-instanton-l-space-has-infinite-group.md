# Every actual nonzero reciprocal surgery on a nonfibred knot over an even-Casson integral instanton L-space has infinite group

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C} I^\#(Y)=1\) and even Casson invariant \(\lambda(Y)\). Supply a genuine knot \(K\subset Y\) of positive Seifert genus with irreducible, nonfibred compact exterior. Then for every integer \(n\ne0\),
\[
                           |\pi_1(Y_{1/n}(K))|=\infty .
\]
In particular this applies to any actual \(SU(2)\)-cyclic integral homology sphere \(Y\): its only honest flat representation is trivial, its ordinary irreducible instanton chain group is zero, so \(\lambda(Y)=0\) and \(\dim I^\#(Y)=1\). No identification of such an ambient with a standard sphere is made.

For an actual balanced-partner exterior with the genuine injected cut boundary in the [balanced-partner theorem](poincare-r03-the-actual-balanced-partner-knot-with-an-injected-handle-addition-cut-cannot-be-fibred.md), over such an ambient, the original meridional restoration is its **only possible finite-group filling**. This extra conclusion also uses the actual irreducibility and the geometric injected-surface persistence at every filling numerator of absolute value at least two.

## 1. The only possible reciprocal rank-three residue and its actual top dimension

Assume some actual nonzero reciprocal filling has finite group. Its coefficient is a genuine preferred slope \(1/n\), and the filled manifold is an integral homology sphere. By the [denominator defect bound](poincare-r03-every-nonzero-rational-filling-of-a-nonfibred-knot-over-an-integral-instanton-l-space-has-a-denominator-rank-defect.md) and the [genus-at-least-two sharpened bound](poincare-r03-a-nonfibred-knot-of-genus-at-least-two-over-an-integral-instanton-l-space-has-at-least-four-rank-defect-per-denominator.md), and using the actual finite-group framed rank upper bound of three, necessarily \(n=\pm1\), the genuine Seifert genus is one, and its framed rank equals three. In the orientation in which the indicated coefficient is negative, the genuine sole middle bent homology \(H(A_0)\) has dimension three. By the actual endpoint groups and the central half-suture identifications in §1 of the sharpened bound, for all sufficiently large \(N\) the three actual half-suture slots satisfy
\[
                   D_{N,0}\cong\mathbb C^3,\quad
                   D_{N,1}\cong D_{N,-1}\cong\mathbb C.
\]
There is no dependence on a fixed known large L-space filling here.

Use precisely the actual stable top and bottom groups and local exact triangles of §2 of that same sharpened bound, but now with \(m=g=1\). Set \(k=\dim KHI(-Y,K,1)=\dim T_{N,1}=\dim T_{N-2,1}\), and \(b=\dim B_{N-1,0}=\dim B_{N-3,0}\). The genuine cyclic exact triangles are
\[
 \mathbb C\longrightarrow T_{N,1}\xrightarrow{x}B_{N-1,0}\longrightarrow\mathbb C,\quad
 \mathbb C^3\longrightarrow B_{N-1,0}\xrightarrow{y}T_{N-2,1}\longrightarrow \mathbb C^3,\quad
 \mathbb C\longrightarrow T_{N-2,1}\xrightarrow{z}B_{N-3,0}\longrightarrow\mathbb C.
\]
Their maps are the same true graded bypass maps of Li–Ye II Lemma 2.8, with the universal opposing compositions \(yx=0\), \(zy=0\) from Li–Ye I Proposition 5.5; see the exact sources and grading checks in the predecessor. Taut nonvanishing gives \(k>0\), and the actual cut product criterion there gives \(k\ge2\) by nonfibering.

The first triangle gives \(b=k-1\) or \(b=k+1\). If \(b=k-1\), the map \(x\) is onto and \(yx=0\) gives \(y=0\). If \(b=k+1\), exactness of the third triangle makes \(z\) injective and \(zy=0\) again gives \(y=0\). In either case the middle triangle gives \(b+k=3\). Its two numerical possibilities are \((b,k)=(1,2)\) and \((2,1)\); the latter violates \(k\ge2\). Thus \(k=2\). The genuine opposite top grade also has dimension two by the torus-boundary suture symmetry (Li–Ye I equation (3.6), as checked in the predecessor for these same actual surface gradings; the meridional sutures meet the genuine longitude once each). This is a portable numerical conclusion, not the genus-one almost-L-space classification in \(S^3\).

## 2. The actual Alexander polynomial has even second coefficient and the Casson change is even

The arbitrary-ambient graded Euler theorem of [Li–Ye, *Instanton Floer homology, sutures, and Euler characteristics*, Theorem 1.6, physical p.4](https://arxiv.org/pdf/2101.05169#page=4) applies to the genuine knot exterior, which has \(H_1\cong\mathbb Z\) with its actual meridian a generator. In their formula \(\chi_{\rm gr}(KHI(Y,K))=\Delta(Y(K))([m]-1)/(t-1)\) up to a signed monomial. Here we choose \(t=[m]\), so this is the genuine knot Alexander polynomial up to that ambiguity. The same applies in reversed orientation, with the symmetric Alexander polynomial unchanged up to its normalization. It is not necessary to identify any absolute normalization of the instanton parity or of the overall grading to get the following conclusion.

Because the genuine genus is one, the symmetric normalized polynomial is
\[
                      \Delta_K(t)=d(t+t^{-1})+(1-2d)
\]
for some \(d\in\mathbb Z\), using the actual genus upper bound on the Alexander polynomial and \(\Delta_K(1)=1\). If \(d=0\), it is even as a coefficient. If \(d\ne0\), the polynomial has width two, and the actual graded \(KHI(-Y,K)\) is supported only in \([-1,1]\). Thus the signed monomial shift of this polynomial must place its two outside terms in grades \(-1,1\). Each of those actual groups has dimension two from §1, so its Euler characteristic, and hence \(d\) up to sign, belongs to \(\{-2,0,2\}\). In all cases \(d\) is even. The exact symmetric normalization gives \(\Delta_K''(1)/2=d\).

Casson's genuine reciprocal-surgery formula for a knot in any oriented integral homology sphere, as recalled in [Meilhan, Theorem 2.1(2), physical p.2](https://arxiv.org/pdf/math/0509335#page=2), now makes the change from \(Y\) to either actual \(\pm1\) filling equal to \(\pm d\). Since the supplied \(\lambda(Y)\) is even, the genuine finite filled member would also have even Casson invariant.

## 3. A finite rank-three integral homology sphere has odd Casson invariant

This last parity is incompatible with *both* finiteness and the exactly three framed rank in §1. For clarity, the [abstract finite-group rank theorem](poincare-r03-a-finite-integral-homology-sphere-group-forces-framed-instanton-rank-at-most-three-without-sphere-recognition.md) gives ordinary irreducible instanton rank \(\dim I(Z)\le2\) for an actual finite-group integral homology sphere \(Z\), by at most two nondegenerate honest irreducible representations. There is no framed Morse–Bott count in this assertion.

By [Scaduto's Theorem 1.3 and §9.3, physical pp.2,55](https://arxiv.org/pdf/1401.2093#page=55), the reduced group \(\widehat I(Z)\) is a grade-wise subquotient of ordinary \(I(Z)\), and has actual degree-four periodicity. The framed rank formula is
\[
               \dim I^\#(Z)=1+
             2\dim\ker\!\left(u^2-64\ \big|\,\bigoplus_{j=0}^{3}\widehat I_j(Z)\right).
\]
Rank three forces the half-periodic sum to have dimension at least one; it has dimension at most one by the ordinary rank bound and the degree-four isomorphism. Consequently \(\widehat I(Z)\) is exactly two-dimensional and supported in two grades differing by four, and the ordinary dimensions must coincide grade by grade since \(\widehat I\) is a grade-wise subquotient and ordinary rank is at most two. Their equal parities give ordinary Euler characteristic \(\pm2\). The ordinary Floer Euler characteristic equals twice the Casson invariant, up to the conventional overall sign (see [Frøyshov, §8, physical pp.26–27](https://arxiv.org/pdf/math/9903083#page=26)). Thus \(\lambda(Z)=\pm1\), contradicting §2.

This proves the actual reciprocal assertion. For the stated \(SU(2)\)-cyclic source the trivial ordinary chain has Euler characteristic zero and reduced homology zero, so the same ordinary/framed formula proves the two required source invariants independently of recognition.

Finally in the actual balanced-partner application, [the marked irreducible and nonfibred exterior theorem](poincare-r03-the-actual-balanced-partner-exterior-is-irreducible-and-over-rank-one-has-no-nonzero-instanton-l-space-filling.md) verifies exactly the present exterior hypotheses. A primitive finite-slope coefficient with numerator \(\pm1\) is reciprocal, treated above. A coefficient with numerator of absolute value at least two preserves the actual separating injected positive-genus surface, by [the genuine marked persistence theorem](poincare-r03-a-balanced-partner-exterior-keeps-its-actual-closed-surface-at-every-filling-numerator-of-absolute-value-at-least-two.md), hence has infinite group. Preferred zero has first homology \(\mathbb Z\), again infinite group. This leaves only the genuine original meridian. Neither the existence nor the universality of a balanced-partner chart, nor a classification of the genus-one knots in arbitrary homology spheres, is asserted.
