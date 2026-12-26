# An actual integral symplectic Phi-twelve block forces opposite signature jumps and resolves the two short icosahedral sign rows

## 1. Actual integral block and its two signs (R563)

Let \(K\) be a genuine fibred knot in an integral homology sphere with signed symmetric Alexander polynomial of augmentation one, and let \(H\) be its true oriented page-return action on the integral first homology \(L\), equipped with the unimodular alternating page pairing \(\Omega\). Suppose its monic characteristic polynomial is \(F(t)\Phi_{12}(t)\), with \(\Phi_{12}\) occurring once and with an integral Bézout identity \(AF+B\Phi_{12}=1\) in \(\mathbb Z[t]\). Then the actual Levine–Tristram signature jumps at the two upper-half primitive twelfth roots (angles \(1/12,5/12\)) have opposite signs.

Indeed the true integral lattice splits exactly, not just rationally:
\[
 L=\ker F(H)\oplus\ker \Phi_{12}(H).
\]
For any \(x\in L\) the Bézout identity expresses \(x=A(H)F(H)x+B(H)\Phi_{12}(H)x\), with the terms lying in the respective opposite kernels by Cayley–Hamilton. Intersection is zero by the same identity. Over \(\mathbb Q\), the two blocks are orthogonal, since the symplectic action pairs only mutually reciprocal generalized eigenvalues and the four primitive twelfth roots form their own reciprocal orbit disjoint from all roots of \(F\). (Equivalently, moving a polynomial in \(H\) across the pairing replaces \(H\) by \(H^{-1}\).) Hence the actual rank-four summand \(L_{12}=\ker\Phi_{12}(H)\) has a unimodular alternating pairing: in an actual direct-sum basis, the determinant of the integral pairing is the product of the two integral block determinants and is one.

Write \(\zeta=e^{2\pi i/12}\), \(E=\mathbb Q(\zeta)\), \(O=\mathbb Z[\zeta]\). The action of the actual \(H\) makes \(L_{12}\) a lattice over \(O\) with rationalization one-dimensional over \(E\) (the characteristic polynomial on it is exactly \(\Phi_{12}\)). The standard cyclotomic integral-basis result gives \(O=O_E\) [Milne, *Algebraic Number Theory*, Theorem 6.4(b), physical p.101](https://www.jmilne.org/math/CourseNotes/ANT.pdf#page=101). In the power basis \(1,\zeta,\zeta^2,\zeta^3\) the ordinary trace matrix has determinant 144:
\[
 T=\begin{pmatrix}4&0&2&0\\0&2&0&-2\\2&0&-2&0\\0&-2&0&-4\end{pmatrix}.
\]
Minkowski's exact ideal-class representative bound [Milne, Theorem 4.3, physical p.72](https://www.jmilne.org/math/CourseNotes/ANT.pdf#page=72) for degree four and two complex places is
\[
 {4!\over4^4}\left({4\over\pi}\right)^2\sqrt{144}
 ={18\over\pi^2}<2.
\]
Every ideal class therefore contains an integral ideal of norm one; the maximal order has class number one. Identifying the rational lattice with \(E\), the genuine \(O\)-stable integral lattice is a fractional ideal (choose a nonzero rational identification then clear its finitely many denominators). It is principal, so after choosing a generator the actual lattice is \(O\), and the true \(H\) is multiplication by \(\zeta\).

In these coordinates the genuine rational pairing is \(\Omega(x,y)=\operatorname{Tr}_{E/\mathbb Q}(a x\bar y)\) for a unique \(a\in E^\times\) with \(\bar a=-a\). To see this, invariance under \(\zeta\) gives \(\Omega(bx,y)=\Omega(x,\bar b y)\) for every \(b\in E\); the trace pairing identifies the linear functional \(\Omega(x,1)\) with multiplication by \(a\) followed by trace. Alternation is exactly \(\bar a=-a\). The true integral unimodularity says \(aO=O^\#\), where \(O^\#=\{z:\operatorname{Tr}(zO)\subset\mathbb Z\}\) is the codifferent. Conjugation preserves \(O\), so the dual lattice for \(\Omega\) is \(a^{-1}O^\#\), proving the equality.

There is a useful explicit skew generator
\[
 a_0=(1-2\zeta^2)/6.
\]
Its trace-pairing matrix \(S_0=(\operatorname{Tr}(a_0\zeta^{i-j}))_{0\le i,j\le3}\) is
\[
 S_0=\begin{pmatrix}0&0&-1&0\\0&0&0&-1\\1&0&0&0\\0&1&0&0\end{pmatrix}.
\]
The two trace matrices follow directly from the four embeddings \(\zeta\mapsto\zeta^j\), \(j=1,5,7,11\), or from \(\zeta^4=\zeta^2-1\). As \(S_0\) is integral unimodular, the same dual-lattice calculation proves \(a_0 O=O^\#\). Also \(\bar a_0=-a_0\). Thus \(a/a_0=u\) is a real algebraic integral unit of \(O\), with inverse also integral. The true maximal real subfield is \(\mathbb Q(\sqrt3)\) because \(\zeta+\zeta^{-1}=\sqrt3\), and its integral ring is \(\mathbb Z[\sqrt3]\) by the usual quadratic-integer criterion. Writing \(u=x+y\sqrt3\), \(x,y\in\mathbb Z\), we have \(x^2-3y^2=\pm1\). The negative choice is impossible modulo 3. Consequently its two real conjugates have the same sign.

At the two upper embeddings \(\zeta\mapsto \zeta,\zeta^5\) the element \(a_0\) is respectively \(-i/(2\sqrt3)\) and \(+i/(2\sqrt3)\). Since \(u\) has equal conjugate signs, the two images of \(a=a_0u\) have opposite imaginary signs. Complexify the rational lattice and use its coordinates indexed by the four field embeddings. Algebraic field conjugation permutes index \(j\) with \(-j\); the complex conjugation from the real lattice also conjugates the coordinate values. The eigenvector \(v_j\) with unit coordinate at \(j\) and zeros elsewhere has \(Hv_j=\zeta^j v_j\). Its true value \(v_j^*\Omega v_j\) equals the image of \(a\) at the index \(-j\), as follows by inserting \(v_{-j}\), \(v_j\) into the extended trace formula for \(\Omega\). Therefore the two upper eigenlines have opposite imaginary signs. In the genuine Seifert-form convention of the [actual simple-unit-root page signature transfer](poincare-r03-an-actual-simple-unit-root-fibre-has-an-exact-cyclic-branched-lift-signature-transfer.md), the half-jump at a simple upper eigenangle is \(-\operatorname{sgn}c\) when \(v^*\Omega v=ic\); flipping the global page-sign convention reverses both signs together. This proves the asserted opposite jumps. Crucially, an arbitrary rational symplectic action with the same characteristic polynomial need not obey this restriction: the actual integral unimodular split is used.

## 2. Two actual icosahedral signatures are now unique

In the [genuine signed six-row Casson equality](poincare-r03-the-genuine-fibrewise-deck-action-of-the-six-icosahedral-reciprocal-caps-upgrades-signature-congruence-to-exact-casson-equality.md), the two short rows \(p=43,53\) have actual monic characteristic polynomial \(\Phi_{2A}(t)\Phi_{12}(t)\) with respectively \(A=11,13\). At a primitive twelfth root \(\zeta\), the first factor is
\[
 \Phi_{2A}(\zeta)={\zeta^A+1\over\zeta+1}
 =\begin{cases}\zeta^{-1}&A=11,\\1&A=13.\end{cases}
\]
It is thus a unit in \(\mathbb Z[t]/(\Phi_{12})\), with integral inverse given respectively by \(t\) or 1. The integral Bézout identity required in §1 follows by polynomial division by the monic \(\Phi_{12}\). The earlier actual sign equality left two sequences per row, indexed in increasing upper-half root angle. At \(p=43\) they were \(\texttt{-----+-}\) and \(\texttt{------+}\), with the \(\Phi_{12}\) positions 2 and 7; at \(p=53\) they were \(\texttt{------+-}\) and \(\texttt{-------+}\), with the \(\Phi_{12}\) positions 2 and 7. The opposite-jump necessity therefore leaves exactly
\[
 \boxed{p=43:\ \texttt{------+},\qquad p=53:\ \texttt{------+-}.}
\]
Thus on these two rows even the entire actual signed unit-circle signature step function away from its roots is determined: all half-jumps are negative except at angle \(5/12\) and its conjugate has opposite jump. The orientation is the actual positive-slope normalization of the earlier Casson equality (mirroring reverses signs). This does not identify the knot or imply its monodromy is periodic.
