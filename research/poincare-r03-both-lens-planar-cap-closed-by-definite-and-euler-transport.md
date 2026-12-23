# A genuine both-lens connected-planar cap is excluded by definite and Euler transport

**Scoped conclusion.** In the actual connected-planar least-genus-three chart, suppose the genuine capped filling is \(N=Z(c)=N_A\#N_B\), with both \(N_A,N_B\) nontrivial lens spaces, and the actual original meridional filling \(M=Z(m)\) is simply connected. This is impossible. No assumption that \(M\) is standard, or that it has rank-one Heegaard Floer homology, is used.

The [both-lens marked parity input](poincare-r03-both-lens-planar-cap-parity-and-genuine-mixed-cyclotomic-factor.md), §1, gives the actual positive integral surgery description \(N=M_n(K)\), after simultaneous orientation reversal if necessary, for the actual core \(K\) of the old meridional solid torus. It gives \(n=|H_1(N)|=2g-1>1\), for the Seifert genus \(g\) in the original \(M\). This uses the already verified actual hyperbolicity and reducibility hypotheses, the general instanton positive-chain slope bound, and the longitudinal upper bound; the actual cap sphere separates two nontrivial lens groups. Its Alexander polynomial conclusion, from the general-IHS instanton positive chain, tautness at the two extremes and the graded Euler identity, is that the symmetric normalized \(\Delta(t)=\sum_{j=-g}^g a_jt^j\) has alternating unit nonzero coefficients, beginning with \(a_g=1\). The present proof does not need the stronger next-to-top or mixed cyclotomic conclusions of that input.

## 1. The signed Euler comparison for the actual IHS surgery

Let \(L_n=S^3_n(U)\) for the genuine positive \(n\)-surgery on a standard unknot, used only as a reference. Set \(H=\langle t\mid t^n=1\rangle\), using the true oriented old meridian generator in each filled manifold. Use spin-centred identifications of the spin-c torsors: since \(n\) is odd, the unique spin structure is the origin, and the increments are by the Poincaré dual of the indicated meridian. For either manifold the signed torsion element of its spin Euler structure is in \(\mathbb Q[H]\). In this convention the coefficient of \(t^i\) is the torsion function at label \(-i\), by the equivariance that changing Euler structure by \(t^i\) multiplies the element by \(t^i\); the sign of the label will not matter for the symmetric difference.

Here the signed formula is available directly for an arbitrary **integral homology sphere**, with no \(S^3\) substitution. In [Turaev, Surgery formula for torsions and Seiberg–Witten invariants, Appendix 1, p. 43 and Appendix 2, p. 44](https://arxiv.org/pdf/math/0101108#page=44), specialize the final algebraically split formula to a **single** oriented knot of framing \(n>0\). The first sum is empty, the product over other components is empty, and the remaining expression for a charge \(k\) is
\[
   -t^{(k+1)/2}\big((t-1)^{-1}_{\rm red}\big)^2\Delta(t).
\]
The surgery homology orientation is the canonical one: Appendix 2 (2.b) has multiplier \((-1)^{b_1(N)+1+1}\operatorname{sgn}(n)=+1\). The charge \(k=1\) is the spin origin in both surgeries, because [§§1.6–1.7, pp. 6–7](https://arxiv.org/pdf/math/0101108#page=7) identify charge translation by \(2\) with the actual meridian, and charge conjugation in the filled manifold with \(k\mapsto 2-k\). The Euler-structure and spin-c identifications are the ones used in [Turaev §12.1](https://arxiv.org/pdf/math/0101108#page=40) and [Rustamov, §§2–3](https://arxiv.org/pdf/math/0409294#page=5). The reduced inverse is evaluated by \(1/(t-1)\) at each nontrivial character, and by zero in the augmentation component. Thus the two spin-centred torsion elements satisfy
\[
   (\tau_N-\tau_{L_n})(\zeta)
       =-\frac{\zeta(\Delta(\zeta)-1)}{(\zeta-1)^2}
       \quad(\zeta^n=1,\ \zeta\ne1),\qquad
   (\tau_N-\tau_{L_n})(1)=0 .
\]
This includes characters at which the Alexander polynomial vanishes and uses one common marking for all characters.

For \(i\in\mathbb Z\) put \(T_i=\sum_{j\ge1}j a_{|i|+j}\) and \(F(t)=\sum_i T_i t^i\). These numbers vanish for \(|i|\ge g\). The elementary second difference calculation gives
\[
           (t+t^{-1}-2)F(t)=\Delta(t)-1,\qquad
           F(1)=\sum_{j\ge1}j^2a_j=\frac12\Delta''(1).
\]
For each nonzero exponent the first identity follows from \(T_{i-1}-T_i=\sum_{j\ge i}a_j\) for \(i\ge1\); the constant follows from \(\Delta(1)=1\). Finite Fourier evaluation over all \(n\)th roots is injective on \(\mathbb Q[H]\). Hence, with \(F\) reduced into that group ring,
\[
     \tau_N-\tau_{L_n}
       =-F+\frac{\Delta''(1)}{2n}(1+t+\cdots+t^{n-1}).
\]
For \(n=2g-1\), the range of the exponents of \(F\) is the complete centred interval \([-(g-1),g-1]\), so no two coefficients are folded together.

In [Rustamov, Theorem 3.4 and the definitions immediately preceding it](https://arxiv.org/pdf/math/0409294#page=5), the renormalized Heegaard Floer Euler characteristic for every rational homology sphere is \(\widehat\chi(Y,i)=-\tau(Y,i)+\Lambda(Y)\), where \(\Lambda\) is his Casson–Walker convention. The nullhomologous-knot Casson–Walker surgery formula holds in an arbitrary IHS ([Wu, Proposition 2.4, printed p. 1161](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf#page=5)). In the Rustamov convention its positive integral coefficient formula is
\[
          \Lambda(N)-\Lambda(L_n)=\Lambda(M)+\frac{\Delta''(1)}{2n}.
\]
The normalization is **minus one half** of the convention in Wu, not the same sign: compare [Rustamov's equation (2)](https://arxiv.org/pdf/math/0506320#page=3) with Wu's Proposition 2.4 on the genuine standard \(S^3\) reference. This calibrates the universal invariant and surgery coefficient, not the original ambient. The original \(\Lambda(M)=0\) because the Casson count of irreducible representations is empty. The constant term across the labels therefore cancels, and \(\widehat\chi(N,i)-\widehat\chi(L_n,i)=T_i\) in every centred label.

Both \(N\) and \(L_n\) really are Heegaard Floer L-spaces: lens spaces have the minimum rank, and their connected sum has product rank by the Heegaard Floer connected-sum formula. The correction invariant is accordingly \(d=-2\widehat\chi\) for these two manifolds. In every centred label,
\[
                 d(N,i)-d(L_n,i)=-2T_i<0 .
\]
Indeed \(T_{g-1}=a_g=1\), and the alternating unit signs give \(T_i-T_{i+1}=\sum_{j>i}a_j\in\{0,1\}\) for \(i\ge0\), so \(T_i\ge1\) throughout this centred interval. In particular this comparison asserts nothing about \(HF^+(M)\).

## 2. An actual diagonal filling of the original M contradicts the Euler comparison

Let \(P\) be a real smooth negative-definite plumbing filling **the oriented \(N\)**, the boundary connected sum of the two negative linear lens plumbings. Each orientation of a lens has such a negative linear plumbing, taking the corresponding oriented lens parameter in the Hirzebruch–Jung expansion. Let \(W\) be the orientation reversal of the true positive integer two-handle trace from \(M\) to \(N\), so \(\partial W=-N\sqcup M\). The negative form of \(W\) is \([-n]\); a primitive generator \(\sigma\) is the capped actual Seifert surface of \(K\), of square \(-n\). The actual compact smooth gluing
\[
                       X=P\cup_N W,\qquad \partial X=M
\]
is negative definite: \(N\) is a rational homology sphere, so the two rational second-homology forms give an orthogonal sum for \(X\). Both \(P,W\) have zero integral \(H_1\) (the plumbing is a 0-handle and 2-handles in the two summands, connected along the boundary, and \(W\) is the reversal of the single handle attachment to an IHS). Integral Mayer–Vietoris gives \(H_1(X)=0\) because \(N\) is connected. By the integral homology sphere boundary and Poincaré–Lefschetz duality, \(H_2(X)\) is free and the form is unimodular.

The original \(M\) has \(h(M)=0\) for the ordinary instanton Frøyshov invariant: the only flat SU(2) connection is the trivial reducible, which is isolated and nondegenerate since \(H_1(M)=0\), so the irreducible complex may be taken empty. Its ordinary and reduced cohomology vanish, and [Frøyshov, Definition 3, p. 25](https://arxiv.org/pdf/math/9903083#page=26) gives zero. [Frøyshov, Theorem 3(ii), p. 2](https://arxiv.org/pdf/math/9903083#page=2) states that a negative definite smooth compact filling with non-diagonal integral form would give \(h(M)>0\). It follows that this actual \(X\) has the negative standard diagonal lattice. This is an invariant of the genuine simply connected boundary; it does not require capping that boundary by a 4-ball or recognizing it.

Let \(b=b_2(X)\) and choose a characteristic covector \(u\) whose coordinates in a diagonal basis are all \(+1\). It has \(u^2+b=0\). It is \(c_1(\mathfrak s)\) for some spin-c structure on \(X\): the characteristic condition is the lift of \(w_2\) by the Wu formula and \(H_1(X)=0\), and \(H^3(X;\mathbb Z)=H_1(X,\partial X;\mathbb Z)=0\); spin-c structures are a torsor over \(H^2(X;\mathbb Z)\) and shifting changes \(c_1\) by twice that shift. Let \(i\in\mathbb Z/n\) be its spin-centred boundary label on the oriented \(N\) using the same actual old meridian as above. Write \(\ell=\langle u|_W,\sigma\rangle\). Then
\[
                \ell+n\equiv 2i \pmod{2n}
\]
up to simultaneously negating the centred labels. To see the marking, the dual of the cocore in the original two-handle trace evaluates one on \(\sigma\) up to sign; its restriction to \(N\) is the dual of the **actual attached core**. That core represents the actual old meridian up to sign because the meridian meets the new filling meridian once. The value \(\ell\equiv n\pmod{2n}\) gives the unique spin label, since \(c_1\) restricts to zero and \(n\) is odd. Translation changes \(\ell\) by twice the integral cocore evaluation. This identifies the same affine labels on \(N\) and the unknot reference, up to conjugation, which fixes their correction terms.

Use only the Ozsváth–Szabó negative-definite inequality on the **real plumbing \(P\)**, with boundary \(N\), as in [Greene, §2, (7) and the proof of Lemma 2.3](https://arxiv.org/pdf/1009.1130#page=5):
\[
         (u|_P)^2+b_2(P)\le 4d(N,i).
\]
On the true negative trace, \((u|_W)^2+1=1-\ell^2/n\). Choose the representative \(j\) of \(i\) (or \(-i\), equivalently) with \(0\le j<n\); the least absolute value in the required residue class is \(|2j-n|\). The correction term of positive unknot surgery in that same label is \(((2j-n)^2-n)/(4n)\), equivalently the maximum over this residue class in the negative reference trace as in Greene's proof. Thus
\[
       (u|_W)^2+1\le 1-\frac{(2j-n)^2}{n}=-4d(L_n,i).
\]
Add the two inequalities, using the actual orthogonal rational splitting of \(X\):
\[
           0=u^2+b\le4d(N,i)-4d(L_n,i)<0 .
\]
This excludes the two genuine lens caps in the stated connected-planar branch. It neither excludes a non-L-space cap nor forces the original carrier into this branch; it is not an original \(S^3\)-recognition theorem.
