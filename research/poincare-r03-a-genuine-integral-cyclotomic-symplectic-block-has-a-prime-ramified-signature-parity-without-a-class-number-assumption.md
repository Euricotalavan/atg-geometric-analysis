# A genuine integral cyclotomic symplectic block has a prime-ramified signature parity without a class-number assumption

## 1. The genuine prime-ramified integral norm obstruction (R563)

Let \(K\) be an actual fibred knot in an oriented integral homology sphere. Its true oriented once-bordered page carries the integral unimodular alternating pairing \(\Omega\) and its actual first-return action \(H\) preserves \(\Omega\). Assume the characteristic polynomial has a simple cyclotomic factor \(f=\Phi_N\) and admits an integral Bézout splitting between \(f\) and the complementary factor. Suppose specifically
\[
         N=c\ell^a,\qquad c\in\{3,4,6\},\quad
          \ell\ \text{an odd prime},\quad (\ell,c)=1,\quad a\ge1.
\]
Put \(m=\varphi(N)/2=\varphi(\ell^a)\), which is even. Write \(e_1,\ldots,e_m\in\{\pm1\}\) for the actual half-jumps of the true Levine–Tristram signature at the upper-half primitive \(N\)-th roots in increasing angular order. Then
\[
                   \boxed{\prod_{j=1}^m e_j=(-1)^{m/2}.}     \tag{1}
\]
Equivalently the number of positive half-jumps on this genuine cyclotomic block has parity \(m/2\). This requires neither a principal ideal module nor a class-number computation.

Indeed the actual integral lattice splits into its two kernels by Cayley–Hamilton and the Bézout identity, exactly as in the earlier [actual \(\Phi_{12}\) integral block proof](poincare-r03-an-actual-integral-symplectic-phi-twelve-block-forces-opposite-signature-jumps-and-resolves-the-two-short-icosahedral-sign-rows.md). Mutual reciprocal eigenvalues can occur only in the same block, so the summands are orthogonal for \(\Omega\); each actual integral block is unimodular. On the \(f\)-block identify the rational lattice with \(F=\mathbb Q(\zeta)\), \(\zeta=e^{2\pi i/N}\), with true return \(H:x\mapsto\zeta x\). The genuine integral block is a rank-one lattice over \(O=\mathbb Z[\zeta]=O_F\), by the [standard cyclotomic integral-basis and ramification theorem, Milne Theorem 6.4, physical p.101](https://www.jmilne.org/math/CourseNotes/ANT.pdf#page=101). With any such rational identification the actual lattice is a fractional \(O\)-ideal \(I\), not necessarily principal. Invariance of the actual pairing gives
\[
             \Omega(x,y)=\operatorname{Tr}_{F/\mathbb Q}(b x\bar y),
             \qquad \bar b=-b,\quad b\ne0.
\]
As before this follows by writing the genuine rational linear functional \(\Omega(x,1)\) with the nondegenerate trace, and moving multiplication by \(\zeta\) across the symplectic pairing. Write \(O^\#\) for the codifferent, namely the lattice trace-dual to \(O\). All nonzero fractional ideals in this maximal order are invertible. Thus the dual of \(I\) for this pairing is \(b^{-1}O^\#\bar I^{-1}\). The actual pairing is unimodular, giving the genuine lattice equation
\[
                              b I\bar I=O^\#.                 \tag{2}
\]

There is an explicit skew generator \(b_0=\zeta^{m-1}/f'(\zeta)\) of \(O^\#\). For completeness, if \(n=\deg f\), Lagrange interpolation at all \(n\) roots gives \(\operatorname{Tr}(\zeta^k/f'(\zeta))=0\) for \(0\le k<n-1\) and \(1\) for \(k=n-1\): these are the leading coefficients of the interpolating polynomials. All subsequent powers have integral trace of this form by the recurrence of the monic integer polynomial \(f\). Thus the matrix with entries \(\operatorname{Tr}(\zeta^{i+j}/f'(\zeta))\) for \(0\le i,j<n\) is integral with zero entries below the anti-diagonal (where \(i+j<n-1\)), and entries one on that anti-diagonal; its determinant is \(\pm1\). It proves \(O^\#=f'(\zeta)^{-1}O=b_0O\) since \(\zeta\) is a unit. Also \(f(t)=t^{2m}f(t^{-1})\), so at its root \(f'(\zeta)=-\zeta^{2m-2}f'(\zeta^{-1})\); hence \(\bar b_0=-b_0\). Equation (2) consequently reads
\[
                    u I\bar I=O,\qquad u=b/b_0\in F^+
                           =\mathbb Q(\zeta+\zeta^{-1}).
\]

We may replace the fractional ideal by a genuinely equivalent integral ideal coprime to the rational prime \(\ell\) without changing the sign of \(u\) at any real embedding. First make \(I\) integral by a rational scalar. At the finitely many primes \(\mathfrak P\) above \(\ell\), choose \(M\) large enough that all \(M v_{\mathfrak P}(\ell)-v_{\mathfrak P}(I)\) are nonnegative. The Chinese remainder theorem for distinct actual prime ideals selects a nonzero \(s\in O\) with valuations precisely these nonnegative integers at all such primes: prescribe an element in \(\mathfrak P^k\setminus\mathfrak P^{k+1}\) modulo \(\mathfrak P^{k+1}\) at each. Then scaling \(I\) by \(s/\ell^M\) gives an integral ideal with valuations zero above \(\ell\). In these new coordinates \(b\), hence also \(u\), is divided by \((s/\ell^M)\overline{(s/\ell^M)}\), whose every real embedding is strictly positive. We thus use the new integral \(I\) and preserve all true signs.

Every prime ideal \(\mathfrak Q\) dividing this integral \(I\) has norm congruent to \(1\bmod\ell\): it is above some rational prime different from \(\ell\), and the residue field contains the reduction of an actual primitive \(\ell\)-th root of unity \(\xi\) in \(O\). Its order is still \(\ell\) since the identity \(\prod_{j=1}^{\ell-1}(1-\xi^j)=\ell\) forbids any proper collapse at \(\mathfrak Q\). Thus
\[
 N_F(I)\equiv1\pmod\ell,\qquad
 \left|N_{F^+/\mathbb Q}(u)\right|=N_F(I)^{-1}.
\]
The norm equation follows by taking absolute ideal norms in \(u I\bar I=O\), using \(N_{F/\mathbb Q}(u)=N_{F^+/\mathbb Q}(u)^2\). It determines the magnitude but not yet sign.

The real field \(F^+\) has a single prime over \(\ell\), totally ramified and with residue field \(\mathbb F_\ell\). Indeed \(F=\mathbb Q(\zeta_{\ell^a},\zeta_c)\) has cyclotomic Galois group the product of the two unit groups, the second of order two. The inertia group at \(\ell\) has order \(\varphi(\ell^a)=m\) by the cited exact cyclotomic ramification theorem and is contained in the kernel of restriction to \(\mathbb Q(\zeta_c)\) since that field is unramified at \(\ell\). Therefore it is exactly that kernel. Complex conjugation acts nontrivially on \(\mathbb Q(\zeta_c)\) for every one of \(c=3,4,6\), regardless of whether \(\ell\) splits in that quadratic field. Passing to the Galois quotient defining \(F^+\) maps the inertia group isomorphically onto its full Galois group of order \(m\). Thus the claimed uniqueness, total ramification and residue field follow. Since \(I\) has no prime factor over \(\ell\), \(u\) is a local unit at the real field's prime by (2), and all its real Galois conjugates have the same reduction there (every residue automorphism is trivial on \(\mathbb F_\ell\)). Consequently
\[
                 N_{F^+/\mathbb Q}(u)\equiv u^m=1\pmod\ell .
\]
Here rational reduction is legitimate since the norm's exact magnitude is \(1/N_F(I)\), prime to \(\ell\) in its denominator, and \(\ell-1\mid m\). The negative sign is impossible since \(\ell\) is odd and \(N_F(I)\equiv1\pmod\ell\). Thus the product of signs of the actual real embeddings of \(u\) is positive.

Finally write the reciprocal polynomial as \(f(t)=t^m R(t+t^{-1})\) with \(R\) monic of degree \(m\); the expression follows from the recurrence for \(t^j+t^{-j}\). Its \(m\) distinct real roots are the values of \(t+t^{-1}\) at the upper-half roots \(t=e^{2\pi i\theta}\) of \(f\). Ordered by increasing \(\theta\in(0,1/2)\) these strictly decrease. At one such root the actual skew generator has image
\[
                 {t^{m-1}\over f'(t)}
                     ={1\over R'(t+t^{-1})(t-t^{-1})}.
\]
The imaginary signs alternate \(-,+,-,+,\ldots\), since \(t-t^{-1}=2i\sin 2\pi\theta\) with sine positive and the monic real \(R'\) has alternating signs starting positive at its largest root. Multiplying by the actual \(u\) cannot change the product of these signs, as its real norm is positive. In the true complexified eigenbasis of the actual \(F\)-block, the sesquilinear coefficient \(v^*\Omega v\) for a unit coordinate at the embedding \(t\) is the conjugate embedding image of \(b=b_0u\), exactly by the extended trace formula. Thus by the [actual oriented Seifert-form jump computation](poincare-r03-an-actual-simple-unit-root-fibre-has-an-exact-cyclic-branched-lift-signature-transfer.md#1-the-genuine-oriented-seifert-and-monodromy-computation-r563), the actual half-jump is the sign of the imaginary part of that image of \(b\) at \(t\). The computation uses only that these reciprocal eigenlines are simple, distinct from 1, and orthogonal to the other block; other components of the actual signature matrix are nonsingular near this root and contribute no jump. The product of the \(m\) signs is consequently \((-1)^{m/2}\), proving (1). Reversing the overall signature convention changes all \(m\) signs and does not affect their product. ∎

## 2. Exact sharpening of all six actual icosahedral rows

In the actual six \(I\)-rows with genuine signed full-cover [Casson equality](poincare-r03-the-genuine-fibrewise-deck-action-of-the-six-icosahedral-reciprocal-caps-upgrades-signature-congruence-to-exact-casson-equality.md) the monic characteristic polynomials are exactly the ones supplied there by the marked earlier surgery table. Each has a genuine block to which (1) applies. The first two use \(\Phi_{12}\) with \(c=4,\ell=3\), \(m=2\), as already verified. For \(p=77,83\), the actual polynomial is
\[
         {t^A+1\over t+1}\Phi_{20}(t),\qquad A=19,21.
\]
At any primitive twentieth root \(t=\zeta\), the first quotient is respectively \(\zeta^{-1}\) or 1, since \(A=-1\) or \(1\bmod20\). These are explicit units of \(\mathbb Z[t]/(\Phi_{20})\), so the true integral Bézout identity follows by monic polynomial division. Here \(c=4,\ell=5,m=4\) in (1). For \(p=103,113\) the actual monic polynomial is \(\Phi_{3A}(t)\Phi_{18}(t)\) with \(A=17,19\). At a primitive eighteenth root \(\zeta\) use the binomial torus-polynomial formula
\[
       \Phi_{3A}(\zeta)=
         {(\zeta^{3A}-1)(\zeta-1)\over(\zeta^A-1)(\zeta^3-1)}.
\]
The denominators do not vanish. Since \(A=-1\) or \(1\bmod18\), the genuine evaluation is respectively \(\zeta^{-2}\) or 1, again explicit units in \(\mathbb Z[t]/(\Phi_{18})\). The Bézout identity isolates the \(\Phi_{51}\) or \(\Phi_{57}\) block itself. In (1) choose \(c=3,\ell=17\) or \(19\), giving \(m=16\) or \(18\) respectively. These actual integral block calculations do not require class numbers of the two larger fields.

The [immutable exact parity replay](poincare-r03-actual-icosahedral-cyclotomic-integral-signature-parity-replay.js) takes the earlier unchanged [six-row exact modular replay module](poincare-r03-actual-icosahedral-p-fold-cover-signature-casson-modular-replay.js) as input. It enumerates the weighted positive subsets with precisely the required total weight for the actual signed Casson equality, using exact integer arithmetic. The count agrees with the prior complete signed counts. It retains only the actual subsets for which the number of positive signs at upper roots of the indicated block order has parity \(m/2\). The upper-half roots and weights are generated by the existing exact fraction replay; membership in the primitive block is exactly the reduced denominator \(N\). The output is
\[
\begin{array}{r|r|r|r|r}
p&N&m&\text{earlier candidates}&\text{remaining candidates}\\\hline
43&12&2&2&1\\53&12&2&2&1\\77&20&4&6&3\\83&20&4&6&3\\
103&51&16&7&2\\113&57&18&12&3
\end{array}
\]
with the precise ordered remaining signs listed below:
* \(p=43\): \(\texttt{------+}\).
* \(p=53\): \(\texttt{------+-}\).
* \(p=77\): \(\texttt{---------+--+},\ \texttt{--------+--+-},\ \texttt{-------+-----}\).
* \(p=83\): \(\texttt{----------+--+},\ \texttt{---------+--+-},\ \texttt{--------+-----}\).
* \(p=103\): \(\texttt{-----------+---+-+-},\ \texttt{----------+---+--+-}\).
* \(p=113\): \(\texttt{--------------+-++-+-},\ \texttt{------------+---+-+-+},\ \texttt{-----------+---+--+-+}\).

At \(p=77\) all three of these remain consistent with the two nonzero actual intermediate Casson outputs in the [proper-branch-cover theorem](poincare-r03-the-two-actual-proper-branched-subcovers-of-the-order-seventy-seven-icosahedral-row-have-exact-nonzero-casson-values.md). These are genuine necessary signed constraints from integral page topology and arithmetic, not realization or knot recognition statements, and they do not assert that all six actual full rows occur.
