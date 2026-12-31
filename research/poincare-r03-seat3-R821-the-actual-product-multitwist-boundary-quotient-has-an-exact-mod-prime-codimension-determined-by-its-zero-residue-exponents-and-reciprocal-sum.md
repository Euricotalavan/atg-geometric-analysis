# Exact mod-prime dimension of the product-multitwist boundary quotient

This is a linear-algebra refinement of the marked product-handlebody boundary-multitwist comparison established in
poincare-r03-seat3-R819-the-actual-product-handlebody-boundary-multitwist-has-a-complete-integral-smith-register-and-a-genuine-zero-twist-connected-sum-decomposition.md
and the common-kernel obstruction of
poincare-r03-seat3-R819-an-arbitrary-field-maximal-common-quotient-rank-and-nontrivial-center-exclude-common-simple-kernels-with-exact-mod-prime-product-multitwist-tests.md
(when that latter obstruction's other actual hypotheses hold).

Fix \(r\ge2\), arbitrary signed integer twist exponents \(k_1,\ldots,k_r\), possibly zero, and a prime \(p\). Let
\[
V=\mathbb F_p^r/\langle e_1+\cdots+e_r\rangle,\qquad
W=\operatorname{span}_{\mathbb F_p}\{k_i\bar e_i-k_1\bar e_1:2\le i\le r\}\subset V,
\]
where \(\bar e_i\) is the image of the standard basis vector \(e_i\). Define \(z=\#\{i:p\mid k_i\}\), and if \(z=0\) define \(S=\sum_i k_i^{-1}\in\mathbb F_p\). Then
\[
\dim_{\mathbb F_p}(V/W)=
\begin{cases}
z-1,&z\ge1,\\
1,&z=0,\ S=0,\\
0,&z=0,\ S\ne0.
\end{cases}
\]
This is precisely the codimension of W IN V. It is not the dimension of the entire first homology of the genuine product comparison. In the latter actual manifold the \(2h\) handle generators are separate free summands, when the page has genus h. No claim of rank alone deciding general common-meridian existence.

**Proof.** In V/W the elements \(k_i\bar e_i\) agree; denote this common value by t. If \(z\ge1\), one of these elements is zero, so t=0; all \(\bar e_i\) with nonzero coefficient k_i vanish. The remaining z generators have precisely one relation, their sum zero, giving dimension z−1. If \(z=0\), all generators eliminate to \(\bar e_i=k_i^{-1}t\), and the sole remaining relation is \(St=0\). This gives dimension one if S=0 and zero otherwise. All eliminations are genuine linear presentation transformations, so no additional relations are implicit.

In particular:
- codimension one iff \(z=2\), or \(z=0,\ S=0\);
- codimension zero iff \(z=1\), or \(z=0,\ S\ne0\);
- codimension at least two iff \(z\ge3\).

There is also a division-free register. Put \(D=\sum_{i=1}^r\prod_{j\ne i}k_j\in\mathbb Z\). Then
\[
\dim(V/W)=\max\{z-1,\mathbf1_{p\mid D}\}.
\]
For z=0 use \(D=(\prod_i k_i)S\) in the field, for z=1 the unique term omitting the zero residue is nonzero, and for z≥2 every term vanishes.

Some checks, valid for arbitrary signed exponents:
- All k_i=1: defect one exactly when p divides r.
- Exactly m≥1 zero entries, the others one: defect m−1 for every prime.
- (1,−2,−2): defect one for every prime, including p=2 where z=2.
- Appending any number of pairs (1,−1) preserves the defect for all primes, since z is unchanged and the reciprocal pair cancels when z=0.

The statement about V/W is autonomous and purely algebraic; it neither requires the page genus nor asserts that the corresponding boundary twist comparison arises inside an arbitrary simply connected 3-manifold.
