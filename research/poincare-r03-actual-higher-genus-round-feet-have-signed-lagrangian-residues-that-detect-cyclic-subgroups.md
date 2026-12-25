# Actual higher-genus round feet have signed Lagrangian residues that detect cyclic subgroups

Keep the genuine connected opposite-sign two-contact chart of genus \(g\ge3\) and the actual integral seam lattice of the [two-Lagrangian divisibility theorem](poincare-r03-the-actual-higher-genus-round-seam-degree-is-an-exact-two-lagrangian-divisibility-test.md). In its notation set \(p=d_B\), \(q=d_A\). Suppose \(p,q>1\). There are two canonical signed residues \(r_A\bmod p\), \(r_B\bmod q\), obtained below by evaluations of the original corner coordinates. If each of these residues, in its own modulus \(n=p,q\), avoids
\[
 r=0,\quad r=1,\quad
 2r=0,\quad 2r=1,\quad 2r=2,\quad
 r=-1,\quad r=2,\quad 3r=1,\quad 3r=2 \pmod n ,
 \tag{*}
\]
then a genuine quotient of the original group contains marked subgroups of orders \(p\) and \(q\). In particular the original group is not trivial, and if finite its order is divisible by \(pq\). These are conditional tests on the actual supplied chart; the two marked factors in this theorem are cyclic **quotients** of the real cut-back bank groups, not alleged closed lens caps.

## 1. Read both signed plate pairs on the original period

Label the true four corners \(00,01,10,11\) as in the lattice theorem. Orient their classes \(c_{ij}\) as the boundary of the connected \(S\), so that their total sum is zero. Orient the two originally selected meridian classes by
\[
 \alpha=c_{00}+c_{01},\qquad
 \beta=c_{00}+c_{10},\qquad c=c_{00}.
\]
This only chooses their old orientations by the actual side pairs. The four true boundary sectors, starting at \(00\), have successive transverse spans
\[
 00\ \xrightarrow{a_1}\ 01\ \xrightarrow{b_1}\ 11\
       \xrightarrow{a_2}\ 10\ \xrightarrow{b_2}\ 00 .
 \tag{1}
\]
Here the \(A\)-sector holds the true interval lying on a fixed side of the \(A\)-rim, and the \(B\)-sector holds the interval on a fixed side of the \(B\)-rim. Thus its two ends are exactly those marked cuffs with the appropriate one index fixed. Either meridional orientation is allowed; choose the one in (1), starting through the common actual seam. In particular the meridional word is the genuine marked \(a_1b_1a_2b_2\) of the [actual seam-killed quotient](poincare-r03-killing-the-actual-higher-genus-round-seam-gives-a-four-word-quotient-and-a-compact-extension-test.md#1-recover-the-exact-two-generator-bank-groups-and-the-four-turn-relation).

Orient the common torus longitude so that \(c_{00}\) is positive. The coherent boundary orientations from \(S\) alternate along (1): across any actual foot annulus its two boundary orientations from the adjoining \(S\) are opposite in the annulus. This holds also on the \(B\) side, where the orientation of the same \(S\) as part of the bank boundary is globally reversed, leaving the opposite-end rule unchanged. The actual positive longitude on the first and second \(A\) slots is consequently modeled by \(c_{00}\) and \(c_{11}\). On the first and second \(B\) slots it is modeled by \(-c_{01}\) and \(-c_{10}\). This explicitly checks the signs on both shores. Each slot has the same transverse direction of the original \(\mu\)-lap; algebraic intersections with these oriented longitude curves give its signed crossing covector up to a common sign on the respective old bank. Such a common sign multiplies a relation by \(-1\), not one of its two coordinates.

Since \(c_{11}=c-\alpha-\beta\), the resulting two true foot classes in \(U_A=H_1(H_A)\) are \(c_B,c_B-\beta\), in that order. In \(U_B=H_1(H_B)\) they are \(c_A-\alpha,c_A\), in that order. Here the exact inclusions into the original handlebodies identify these groups with the old sublattices of the lattice theorem; the opposite Lagrangian components are killed, not merely dropped by a coordinate convention.

Choose any integral covectors \(\phi_A,\phi_B\) with \(\phi_A(\beta)=1\), \(\phi_B(\alpha)=1\) on their respective \(U_A,U_B\). These exist since the two named classes are primitive in those lattices. Define
\[
    r_A=\phi_A(c_B)\bmod p,\qquad r_B=\phi_B(c_A)\bmod q .
\]
Their independence of the covectors follows from the dual-basis calculation in the lattice theorem: the divisibility of \(c_B\) in \(U_A/\langle\beta\rangle\) is \(p=d_B\), and that of \(c_A\) in \(U_B/\langle\alpha\rangle\) is \(q=d_A\).

To see the exact directed residues, the signed abelianized retained meridian relations on a bank are the evaluations of its two real foot classes by a full set of meridian covectors. A genuine complete old disk system supplies the integral dual basis, so using any integral combination imposes exactly its evaluated relation and introduces nothing extra. On \(A\) the chosen covector gives \(r_A a_1+(r_A-1)a_2=0\), and every covector killing \(\beta\) gives a multiple of \(p(a_1+a_2)=0\), together generating precisely that latter relation. Use any initial integer representative before passing to residues. Hence for the actual sum generator \(X=a_1+a_2\) the two marks are \((1-r_A)X,r_A X\). On \(B\) the chosen covector gives \((r_B-1)b_1+r_B b_2=0\), while the others give exactly \(q(b_1+b_2)=0\); thus for \(Y_0=b_1+b_2\) its marks are \(r_B Y_0,(1-r_B)Y_0\). This also shows directly why neither total number of unsigned contacts nor abelianization of the original group suffices to recover the directed residues.

## 2. Apply the four-letter Freiheitssatz only to the indicated quotient

In the marked free-product quotient of the original, abelianize **each separate factor** before imposing the one actual meridional word. This gives a further quotient of the original with presentation
\[
 \bigl(C_p*C_q\bigr)\big/
 \langle\!\langle X^{1-r_A}Y_0^{r_B}X^{r_A}Y_0^{1-r_B}\rangle\!\rangle .
\]
The notation in this presentation is multiplicative. The two entries of each side generate its cyclic factor because their exponents sum to one. The genuine moduli \(p,q\) are coprime by the integral lattice theorem.

By [Shwartz, *On the Freiheitssatz in certain one-relator free products. III*, Assumption 2.1 and Theorem 2.2, printed p.694 / PDF p.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4D08F2D92F1D5F47457F67B1AF913611/S0013091599001224a.pdf/on_the_freiheitssatz_in_certain_onerelator_free_products_iii.pdf#page=2), both cyclic factors inject here under (*). In detail, the hypothesis excludes identity, square-one entries, equality up to inverse, and one entry being a square or inverse square of the other. The inverse equality is impossible from the sum one; the remaining violations are exactly the listed congruences. Thus all four syllables are nonidentity. The two generated subgroups are cyclic, so neither is one of the source's two exceptional groups \(A_4,C_3\oplus C_3\). In the other exceptional list the only cyclic groups have orders \(9,12,15\), and at most one of the two coprime factors can have such an order. This checks the source's alternative in its correct order and proves both natural maps inject.

The quotient therefore retains the two genuine cyclic orders. If the original group is finite, the quotient order divides it and is divisible by these two coprime orders. If the original is simply connected, no such nontrivial quotient exists. For an odd prime modulus \(n\ge11\), (*) excludes exactly the seven residues \(0,1,\tfrac12,-1,2,\tfrac13,\tfrac23\), which are distinct in that range. The excluded-residue cases themselves give no conclusion about the original.
