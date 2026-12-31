# Actual planar product multitwists: nontrivial center by an explicit SL₂ representation

Let F be a genuine compact connected planar orientable surface with \(r\ge3\) boundary circles, \(H=F\times I\) its genuine genus-\(g=r-1\) product handlebody, and \(f=\prod_iT_{b_i}^{k_i}\) actual twists on the \(r\) vertical strips, fixing horizontal faces. Assume every \(|k_i|\ge2\). In the notation and actual collar filling model of
poincare-r03-seat3-R819-the-actual-product-handlebody-boundary-multitwist-has-a-complete-integral-smith-register-and-a-genuine-zero-twist-connected-sum-decomposition.md,
the common quotient of the two genuine boundary epimorphisms \(q_0,q_1=q_0\circ f_*\) is the actual product comparison group
\[
 G=\langle b_1,\ldots,b_r,t\mid t\ {\rm central},\
 b_1\cdots b_r=1,\quad t b_i^{k_i}=1\ (1\le i\le r)\rangle .
\]
Then this group's central element t is nontrivial, witnessed by an explicit representation into \(\mathrm{SL}_2(\mathbb C)\) taking t to −I. In particular if the nonzero exponents \(k_i\) have a common prime divisor, the two actual compared disk sets have no common meridian, even in this PLANAR case (previous positive-genus Heisenberg argument does not apply). No infinite order of t or converse to the common-prime criterion is asserted.

## 1. Explicit trace construction

Put \(s_i=2\cos(\pi/|k_i|)\). Any determinant-one complex matrix B_i of trace s_i has distinct eigenvalues \(\exp(\pm\pi\sqrt{-1}/|k_i|)\), so \(B_i^{k_i}=-I\), for either signed exponent. We construct such matrices with product I.

If \(P\in\mathrm{SL}_2(\mathbb C)\) has distinct eigenvalues, in an eigenbasis let \(P=\mathrm{diag}(a,a^{-1})\). For any stipulated complex traces s,u set
\[
 B=\begin{pmatrix}x&1\\x(s-x)-1&s-x\end{pmatrix},
 \qquad x=\frac{u-a^{-1}s}{a-a^{-1}} .
\]
Then det B=1, tr B=s and tr(PB)=u by direct entry calculation; denominator nonzero. Return to the original basis by conjugation.

Start with B_1 of trace s_1, thus with distinct eigenvalues. For \(2\le i\le r-2\) choose B_i of trace s_i via this formula so \(P_i=B_1\cdots B_i\) has trace zero, guaranteeing distinct eigenvalues ±i. Finally choose B_{r-1} of trace s_{r-1} so its partial product P_{r-1} has trace s_r; put \(B_r=P_{r-1}^{-1}\), whose trace is also s_r by det=1. When r=3 the intermediate loop is empty. This achieves \(B_1\cdots B_r=I\), every prescribed trace. Therefore the assignments \(b_i\mapsto B_i,t\mapsto-I\) satisfy the actual presentation relations; in particular t≠1 in G. There is no use of orbifold or source geometry.

## 2. Actual common-meridian implication

Let a prime p divide every k_i. From the exact arbitrary-field mod-prime product register in
poincare-r03-seat3-R819-an-arbitrary-field-maximal-common-quotient-rank-and-nontrivial-center-exclude-common-simple-kernels-with-exact-mod-prime-product-multitwist-tests.md
§3 (its abelianization calculation is valid also for h=0), dim over F_p of H1(G;F_p) is g=r−1: each k_i vanishes modulo p, leaving exactly the r boundary generators subject to their sum zero (t eliminated). The same prior theorem §1 is universal for genuine closed orientable genus g≥2 and any two epimorphisms to F_g, without positive genus on a product page: maximal field rank together with nontrivial center excludes any common essential simple kernel curve. Our planar product q_i are genuine such epimorphisms and t gives the required center. Therefore no common meridian in these actual compared product caps. A common prime divisor with r≥3 and all k_i nonzero automatically gives |k_i|≥2, so that is precisely the stated extension of the positive-genus mod-prime test to the planar case; no statement when some k_i=0, no arbitrary other-bank application.
