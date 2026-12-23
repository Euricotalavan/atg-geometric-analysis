# A longitude commutator certificate for original genus-one descent

Use the actual primitive-annulus setting of [the ordinary Seifert-genus filter](poincare-native-primitive-annulus-ordinary-Seifert-genus-filter.md). Thus \(U\) is the marked cut \(A\)-solid torus, \(W=\overline{M\setminus U}\) is irreducible with one torus boundary, and the actual opposite contact winding is \(k\ge2\). Let \(\ell\) be the actual homological longitude on \(\partial W\), and \(h_W\) its ordinary minimum orientable spanning genus. Then
\[
 \operatorname{cl}_{\pi_1 W}(\ell)=h_W,\qquad
 \operatorname{scl}_{\pi_1 W}(\ell)=\max\{0,h_W-\tfrac12\}.
\]
Consequently a witnessed expression of \(\ell\) as strictly fewer than \(k\) commutators in the actual marked group \(W\), or a strict certified upper bound \(\operatorname{scl}_{\pi_1 W}(\ell)< k-\tfrac12\), proves that the original \(M\) is a union of two solid tori. With \(\pi_1M=1\), the literal genus-one gluing is \(S^3\). Neither estimate follows in general from simple connectivity. The equalities are the standard singular/embedded genus theorem applied to this actual exterior; the certificate does not replace that theorem with a formal commutator calculation.

## 1. Actual relative surface from a word

There is a primitive generator \(z_W\in H_2(W,\partial W;\mathbb Z)\) with boundary \([\ell]\), and the boundary map is injective because \(H_2(W)=0\). This is ordinary homology of the complement of the actual solid torus in an integral homology sphere. The negative Euler norm of \(z_W\) is \(\max\{0,2h_W-1\}\): cap inessential boundary circles of an integral representative, cancel adjacent oppositely oriented pairs of parallel boundary longitudes by annuli, and discard closed components, as in the ordinary-genus proof.

A product of \(m\) commutators for \(\ell^n\) in \(\pi_1 W\) gives a continuous map of a genus-\(m\) surface with one boundary, with boundary the \(n\)-fold traversal of the actual \(\ell\). Indeed send the oriented handle generators to the given actual paths and use the word equality to fill the attaching boundary loop, or attach the equality homotopy to the standard surface boundary. Fix that boundary pointwise as a prescribed covering map, and put all interior images in the interior by inserting a collar and using an inward push elsewhere. It is a proper map of pairs in [Gabai's Definition 6.16 and Corollary 6.18](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-18/issue-3/Foliations-and-the-topology-of-3-manifolds/10.4310/jdg/1214437784.pdf#page=40), using the integral relative class \(n z_W\) by its boundary. Therefore
\[
 \max\{0,2h_W-1\}=x(z_W)=x_s(z_W)
       \le \frac{\max\{0,2m-1\}}{n}.
\]
For \(n=1\) this gives the commutator-length lower bound (if the genus is zero, the actual longitude bounds a disk and is already trivial). The true embedded genus-\(h_W\) surface supplies the reverse inequality.

Taking \(n\to\infty\) for minimal \(m=\operatorname{cl}(\ell^n)\) gives the stable lower bound. To see the matching upper construct an actual connected \(n\)-fold covering of the original spanning surface when \(h_W\ge1\) and \(n\) is odd: send the first handle generators to the permutations \(A:i\mapsto i+1\) and \(B:i\mapsto2i\) of \(\mathbb Z/n\), and the others to the identity. The permutation \([A,B]\) is a cyclic shift by \(-1\), and \(A\) gives transitivity; the cover has exactly one boundary circle of degree \(n\). Its Euler characteristic is \(n(1-2h_W)\), so it gives \(\operatorname{cl}(\ell^n)\le[n(2h_W-1)+1]/2\). The usual subadditivity limit yields the upper bound, also when \(h_W=0\) by the disk. The strict inequality at \(k-\tfrac12\) therefore gives \(h_W<k\) and applies the native genus-one descent, not an identification of some other filling.

## 2. A finite sufficient certificate from the literal Heegaard words

Let \(r_1,\ldots,r_{g-1}\in F_B\) be the based true retained A-meridian relators. The actual complement \(W\) is \(B\) with the corresponding 2-handles: the original cut \(A\)-1-handles are outside \(U\) and their lateral annuli are exactly the attaching annuli of the 2-handles when seen from \(B\). Its residual boundary is the actual capped torus. Thus \(\pi_1W=F_B/\langle\!\langle r_1,\ldots,r_{g-1}\rangle\!\rangle\), with its native peripheral marking. Read a word \(z\in F_B\) for \(\ell\) by taking an actual longitude on that torus, moving it off the finitely many scar disks, and reading the original \(B\)-image. For example choose the true meridian of \(U\) oriented to generate \(H_1(W)\), then take any oriented winding-one longitude of \(U\) and subtract its \(W\)-homology multiple of that meridian. This determines the actual homological peripheral slope, not just a group word with zero abelianization.

Since the longitude is null in \(H_1(W)\), choose integers \(m_j\) with \([z]=\sum m_j[r_j]\) in \(F_{B,\mathrm{ab}}\), by integral linear algebra. The literal free word \(z\prod_j r_j^{-m_j}\) is in \([F_B,F_B]\), and still maps to the true \(\ell\) in \(\pi_1 W\). Any expression of that word as \(<k\) commutators in \(F_B\) is sufficient. One entirely finite way to obtain an upper certificate is to pair inverse letter occurrences of this zero-abelian word on an oriented polygon boundary, and glue oppositely oriented paired edges. The closed orientable polygon surface gives its genus by Euler characteristic; deleting the interior face leaves a genus surface with the displayed boundary word (map its edge graph to the \(B\)-rose). There are finitely many pairings for that chosen word, and the empty word gives genus zero. A pairing of genus \(<k\) suffices without proving it is optimal among free representatives. Conversely a poor pairing, or even a poor free-word bound for this chosen lift, gives no obstruction to a shorter product in the actual quotient. This certificate has no uniform bound in the Heegaard genus.

## 3. Exact positive search over all marked lifts

For the actual surjection \(\pi:F_B\to G=\pi_1W\), one also has
\[
 \operatorname{cl}_{G}(\ell)=
    \min_{\substack{z'\in[F_B,F_B]\\\pi(z')=\ell}}\operatorname{cl}_{F_B}(z'),
 \qquad
 \operatorname{scl}_{G}(\ell)=
    \inf_{\substack{n\ge1,\ z'\in[F_B,F_B]\\\pi(z')=\ell^n}}
        \frac{\operatorname{scl}_{F_B}(z')}{n}.
\]
The quotient cannot increase either length. Conversely lift the factors of an actual optimal commutator expression for each \(\ell^n\); the product of the lifted commutators is such a lift \(z'\), and its ordinary length is exactly \(\operatorname{cl}_G(\ell^n)\) by the first comparison. Dividing the stable upper estimate for this lifted word by \(n\) and taking the subadditive limit proves the stable equality.

In particular the positive test \(h_W<k\) has a complete certificate search from the true diagram: enumerate finite products of conjugates of the actual \(r_j^{\pm1}\) and products of fewer than \(k\) free commutators, checking by free reduction whether a product of commutators equals the initial longitude lift \(z\) corrected by such relators. This certificate terminates on every positive input by the lifting equality and the actual kernel description. It need not terminate on negative inputs; no uniform certificate length is asserted.
