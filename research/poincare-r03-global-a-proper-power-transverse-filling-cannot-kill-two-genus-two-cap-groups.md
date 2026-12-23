# A proper-power transverse filling cannot kill two genuine genus-two cap groups

Let \(E_*\) be an actual compact oriented one-torus-boundary manifold with two genuine slopes \(c_*,\mu_*\). Suppose that its marked \(c_*\)-filling is the actual connected sum \(Y_1\#Y_2\), with each actual capped summand closed orientable and of Heegaard genus at most two. If
\[
             \Delta(c_*,\mu_*)=m\ge2,\qquad
             \pi_1(E_*(\mu_*))=1,
\]
then at least one of the actual \(Y_i\) is standard \(S^3\). This does not in general identify which cap is standard or recognize the original \(\mu_*\)-filling. In the [genuine powered-panel reallocation](poincare-r03-global-an-actual-powered-reciprocal-panel-can-be-reallocated-but-there-cannot-be-two.md) it provides an independent cap argument from the actual transverse power. The [powered bound via Boyer–Zhang and BCSZ](poincare-r03-global-an-actual-powered-reciprocal-panel-has-exponent-at-most-five.md) separately identifies the changed cap and gives the stronger full powered-branch conclusions.

## 1. An elementary projective representation for a mixed proper-power quotient

Let \(G_1,G_2\) have nontrivial representations into \(\mathrm{PSL}_2(\mathbb C)\). We show \((G_1*G_2)/\langle\!\langle w^m\rangle\!\rangle\) is nontrivial for any word \(w\) and integer \(m\ge2\). Project first to the free product of the two actual image groups \(P_1,P_2\subset\mathrm{PSL}_2(\mathbb C)\). This is an epimorphism. If the projected word is trivial or conjugate into one factor, the quotient by its \(m\)-th power still maps onto the other nontrivial factor by killing the first. Otherwise cyclically reduce and start in the first factor, giving an alternating representative
\[
                           A_1B_1\cdots A_kB_k
\]
with all projective letters nonidentity, \(k\ge1\). For a trace calculation choose arbitrary lifts of each displayed letter to \(\mathrm{SL}_2(\mathbb C)\). This does **not** require a homomorphic lift of either factor. All these particular lifts are nonscalar. Choose separate conjugating bases for the two factors in which every one of the finitely many listed lifts has both off-diagonal entries nonzero: a nonscalar complex \(2\times2\) matrix has at most two invariant lines, so the two basis lines may avoid the finite union of excluded lines for that factor. Scaling a basis vector normalizes its determinant without changing its lines.

For \(t\in\mathbb C^\times\), keep the first factor representation and conjugate the second by \(D_t=\operatorname{diag}(t,t^{-1})\). This defines a genuine projective representation of the free product. An \(\mathrm{SL}_2\) lift of the evaluated alternating word is the product \(\prod_i A_i D_t B_i D_t^{-1}\), using the chosen letters, and its trace is a Laurent polynomial \(P(t)\). The coefficient of its top term \(t^{2k}\) is
\[
                           \prod_i (A_i)_{21}(B_i)_{12},
\]
since this term requires taking \(t^2(B_i)_{12}E_{12}\) from each conjugated \(B_i\), and \(E_{12}A E_{12}=A_{21}E_{12}\) with the same factor on taking the cyclic trace. Analogously the coefficient of \(t^{-2k}\) is \(\prod_i(A_i)_{12}(B_i)_{21}\). Both are nonzero. Hence for any prescribed \(\tau\in\mathbb C\), the ordinary polynomial \(t^{2k}(P(t)-\tau)\) has positive degree and nonzero constant coefficient, so has a nonzero complex root. Use \(\tau=2\cos(\pi/m)\). The resulting two eigenvalues of our determinant-one word matrix are the distinct \(e^{i\pi/m},e^{-i\pi/m}\). Its \(m\)-th power is \(-I\), and its projective class has order \(m\). Thus the genuine projective representation kills \(w^m\), and remains nontrivial on the first factor. The choice of signs of individual lifts causes no obstruction, since the trace target is attained for the chosen lifts and the relator conclusion is projective. This proves the claim without assuming faithful cap representations or any torsion-free free-product theorem.

## 2. The cap representations exist without closed simply connected recognition

Any closed orientable manifold \(Y\) with Heegaard genus at most two and \(\pi_1(Y)\ne1\) has a nontrivial projective representation as used in §1. If \(H_1(Y)\ne0\), take a nontrivial cyclic finite quotient of its finitely generated abelianization, and embed that quotient into \(\mathrm{PSL}_2(\mathbb C)\). Otherwise its genus must be two: a genus-zero manifold is standard and a genus-one manifold has cyclic fundamental group, which is trivial if its first homology is zero.

By [Birman–Hilden, Theorem 5, printed pp. 321–322](https://www.math.columbia.edu/~jb/hs_of_bcovs.pdf#page=9), use the actual genus-two splitting to give an honest double branched cover of a link in a separately constructed standard \(S^3\). The orbifold group of that link, obtained by killing each meridian square, has the actual cover group as its index-two kernel. Since the kernel has trivial abelianization, its whole image in the abelianization of the orbifold group is trivial. The latter abelianization is therefore \(C_2\), so the branch link is one component by its mod-two meridian abelianization. It is a nontrivial knot: the double branched cover of the unknot is known standard \(S^3\), contrary to \(\pi_1(Y)\ne1\). Now [Kronheimer–Mrowka, Corollary 7.17, physical p. 63](https://arxiv.org/pdf/0807.4891#page=63) gives a genuine irreducible \(\mathrm{SU}(2)\) representation of that knot group with traceless meridian. It projects to the branch orbifold group in \(\mathrm{SO}(3)\subset\mathrm{PSL}_2(\mathbb C)\), since meridian squares map to \(-I\) before projection. Its restriction to the actual cover group is nontrivial: otherwise the projected representation comes from \(C_2\), whose inverse image in \(\mathrm{SU}(2)\) is cyclic, contradicting irreducibility. This proves the claimed nontrivial projective representation using \(S^3\) only for a genuine auxiliary branched quotient.

The same proof shows that a simply connected **actual genus at most two** summand is standard: for genus zero or one this is the elementary genus-zero/genus-one gluing classification. At genus two the same genuine cover has one branch component; if its branch knot were nontrivial the projective argument would yield a nontrivial representation of its actual cover group, impossible. The unknot cover is standard. This is not a general assertion about closed simply connected manifolds.

## 3. Use the actual two slopes and actual summands

Choose a genuine primitive transverse torus slope \(v\) with \(\Delta(c_*,v)=1\). In the actual peripheral lattice \(\mu_*=a c_*\pm m v\) for an integer \(a\). In the true \(c_*\)-filling the class of \(\mu_*\) is therefore the \(m\)-th power of the image of \(v\), up to inverse, by the abelian torus group and the actual killed \(c_*\). Van Kampen gives
\[
 \pi_1(E_*(c_*))/\langle\!\langle v^m\rangle\!\rangle=1:
\]
it is the quotient of the actual exterior group normally killing both slopes, and already killing \(\mu_*\) gives the trivial original group. The separating sum sphere of the actual cap gives the exact free product
\(\pi_1(E_*(c_*))=\pi_1(Y_1)*\pi_1(Y_2)\). If both actual groups were nontrivial, §2 gives their two nontrivial projective images, and §1 shows that the genuine proper-power quotient cannot be trivial. Consequently one actual cap group is trivial, and the precise genus at most two argument identifies that summand as standard.

In the powered reallocation there really are two such caps: the four actual \(c_1\) seams cap off the unchanged \(Q\) by four true meridian disks in the \(c_1\)-filling solid torus, leaving the two real sector handles and the sphere cap for each actual genus-two bank. The true distance from the original \(\mu_1\) is the winding \(m\), so the independent argument above applies. It does not choose the standard side, eliminate a specific small \(m\), or identify the original filled manifold.