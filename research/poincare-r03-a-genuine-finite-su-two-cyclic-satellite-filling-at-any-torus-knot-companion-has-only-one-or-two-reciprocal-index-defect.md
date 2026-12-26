# A genuine finite SU(2)-cyclic satellite filling at any torus-knot companion has only one or two reciprocal index defect

Supply a genuine positive-genus knot in an oriented SU(2)-cyclic integral homology sphere, with irreducible exterior and an actual finite SU(2)-cyclic nonzero filling. At a true essential exterior torus suppose the actual marked companion is a nontrivial signed torus knot \(T(A,\pm B)\) in the standard sphere, with coprime \(1<A<B\). Mirror the entire diagram if necessary so that the actual reduced slope is \(p/q>0\) with \(p,q>0\). Put \(W>0\) for the genuine absolute winding and \(m=AB,\ e=\gcd(p,W),\ d=\gcd(p,W^2)\). Then the actual companion is right-handed and
\[
                |p-mqW^2|=d,\qquad d/e\in\{1,2\}.
\]
The true companion filling is thus a lens. If \(d=e\), the [actual relative degree-one companion pinch](poincare-r03-an-actual-splice-filling-pinches-to-both-marked-side-surgeries-exactly-when-the-companion-integral-index-allows.md) applies. If \(d/e=2\), write \(\alpha=\nu_2(p),\ \beta=\nu_2(W)\); then \(\beta\ge1\), and:
* if \(m\) is even or \(\beta\ge2\), then \(\alpha=\beta+1\);
* if \(m\) is odd and \(\beta=1\), then \(\alpha\ge3\).
For odd \(W\) and even \(p\), both \(A,B\) must be odd. The theorem applies at a genuinely supplied torus-knot companion; it does not recognize an arbitrary companion or assert any occurrence.

## 1. Genuine surgery restrictions and the full root guard

The actual finite SU(2)-cyclic surgery is cyclically finite and rank-minimal, and the genuine irreducible exterior fibres, by the genus-independent initial argument in the [actual finite surgery theorem](poincare-r03-an-actual-knot-of-genus-at-most-five-with-a-finite-su-two-cyclic-filling-has-atoroidal-exterior.md). The actual torus gives the real fibred capped pattern and companion in the [genuine torus transfer, §§1–2](poincare-r03-a-single-actual-nonzero-su-two-cyclic-filling-in-genus-at-most-three-excludes-every-essential-exterior-torus.md); in particular \(W>0\). The actual capped pattern \(P\) is in an SU(2)-cyclic integral homology sphere and has an actual finite SU(2)-cyclic filling at the genuine \(p/q\), by the pattern-side quotient. The true surgery \(p/(qW^2)\) on the actual companion \(X\) is SU(2)-cyclic by the compact-representation extension in that same transfer; we do not assume a finite companion group in applying it.

The actual ordinary \(p\)-fold cyclic cover of the finite recipient has zero first rational Betti number. It is the true cyclic exterior bundle with return \(H^p\) capped at the actual primitive \(\widetilde\mu+q\widetilde\lambda\) in the boundary lattice \(\langle p\mu,\lambda\rangle\); that cap kills the stable coordinate and its page boundary term is zero in homology. Thus no \(p\)-th root is an actual old Alexander root, by the mapping torus homology computation. The actual Alexander product \(\Delta_K(t)=\Delta_P(t)\Delta_X(t^W)\) makes all pattern samples and all indicated companion powers regular.

The explicit [Sivek–Zentner, Proposition 4.3](https://zentner.app.uni-regensburg.de/surgery.pdf#page=12) asserts for a genuine nontrivial known-sphere torus knot that a nonmeridional SU(2)-cyclic slope lies on the actual lens rows \(m_{\rm sgn}+1/j\), \(j\ne0\), or at its fibre slope \(m_{\rm sgn}\) when an order is two, where \(m_{\rm sgn}\) is the signed order product. Every one of these slopes has the sign of \(m_{\rm sgn}\) because \(m\ge6\), so the actual companion is right-handed. The true fibre slope would give \(p=mqW^2\). A primitive \((mW)\)-th root is then a \(p\)-th root and its \(W\)-th power is an actual primitive \(m\)-th root of the torus Alexander polynomial; this contradicts the preceding genuine cover guard. The actual reduced companion pair \(s_0=p/d,\ u_0=qW^2/d\) therefore satisfies \(s_0-mu_0=\delta\), \(\delta=\pm1\). This proves the asserted distance and lens conclusions before the index argument.

Define the positive companion half derivative
\[
 D=\Delta_X''(1)/2=(A^2-1)(B^2-1)/24,\qquad C=4D.
\]
For example substitute \(t=e^x\) in the true symmetric torus Alexander polynomial to write its ratio as \(\sinh(ABx/2)\sinh(x/2)/(\sinh(Ax/2)\sinh(Bx/2))\), then use symmetry and the order-two Taylor coefficient. Let \(b=\gcd(p,2)\), \(N=p/b\), \(c=\gcd(N,W)\). The [actual signed root-regular surgery equation](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger) applies to both actual old Casson-zero sources \(K,P\), at the true \(p/q\), independently of its separate degree estimates. Subtract and use the [actual signed splice transfer](poincare-r03-genuine-fibred-splices-and-cyclic-fibre-lifts-have-exact-root-regular-signed-signature-transfer.md). Each powered companion sample has exactly \(c\) old preimages, and the true half derivative difference is \(W^2D\). With
\[
 s=p/e,\qquad u=qW^2/e,\qquad b'=\gcd(s,2),\qquad k=d/e,
\]
the integer identity \(bc=eb'\) follows by taking valuations. At odd primes both sides have the exponent in \(e\); if \(p\) is even, its two 2-adic exponents are \(1+\min(\alpha-1,\beta)\) and \(\min(\alpha,\beta)+\min(1,\alpha-\min(\alpha,\beta))\), equal whether \(\beta<\alpha\) or \(\beta\ge\alpha\). It gives the exact marked equation
\[
       C u=b' F(s/b'),\qquad
       F(n)=-\tfrac12\sum_{\zeta^n=1}\sigma_X(\zeta)
       \quad(n>0\text{ regular}).                            \tag{1}
\]
Here \(s=ks_0,\ u=ku_0\), so \(s=mu+\delta k\). Moreover every \(s\)-th root is a regular companion sample, since it is a \(W\)-th power of a \(p\)-th root and the full ordinary-cover guard applies. In particular every \(k\)-th root is regular, even when \(k\) is not coprime to \(m\).

## 2. Signed torus lattice facts and the divisible branch

Use the integer grid \(1\le i<A,\ 1\le j<B\), with \(S=i/A+j/B\). None of \(S=1\) occurs. Write \(R\) for the multiset of positive integers \(r=m(S-1)>0\) in its upper half \(S>1\); its size is the true genus \(g_X=(A-1)(B-1)/2\). The usual torus Alexander formula puts the corresponding \(r/m\) among the actual Alexander angles. In fact the full \(m\)-root register consists of these and their mirrors: all grid sums are distinct modulo one by coprimality, and a resulting numerator is divisible by neither \(A\) nor \(B\). Thus root regularity is exactly \(nr/m\notin\mathbb Z\) for every \(r\in R\).

By [Litherland, Proposition 1 and its jump calculation, printed pp. 74–75](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/litherland.pdf#page=3), at a genuine regular angle \(0<x<1\) the signed value \(-\sigma_X(e^{2\pi i x})/2\) is the number of grid points with \(1-x<S<1\) minus the number with \(S<x\). Here one uses reflection \((i,j)\mapsto(A-i,B-j)\) to exchange \(S>1+x\) and \(S<1-x\). Consequently at every positive regular \(n\),
\[
                 F(n)=\sum_{r\in R}\left(n-1-2\lfloor nr/m\rfloor\right).       \tag{2}
\]
Indeed for the lower-half point of sum \(1-r/m\), its contributions to the two counts switch at \(r/m\) and \(1-r/m\). Formula (2) also defines \(F\) on negative regular integers. It shows
\[
        F(-n)=-F(n),\qquad F(n+m)=F(n)+C .
\tag{3}
\]
The oddness uses \(\lfloor-y\rfloor=-1-\lfloor y\rfloor\) off integers. The second difference is \(\sum_{r\in R}(m-2r)=C\): divided by \(m\) this sum is the integral of \(-\sigma_X/2\), namely \((A^2-1)(B^2-1)/(6AB)\) by [Borodzik–Oleszkiewicz, Proposition 2.1, physical p. 2](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/borodzik3.pdf#page=2). This is a signature computation in the actual torus convention, not an assumption about the actual companion filling.

Also \(F(n)>0\) for every regular \(n\ge2\), and \(F(1)=0\). To see the strict assertion without pointwise signs assumed, for \(0<x\le1/2\) inject the grid points with \(S<x\) into those with \(1-x<S<1\): reflect whichever fraction \(i/A,j/B\) is larger, obtaining sum \(1-|i/A-j/B|\). The two fractions cannot tie by coprimality, and the reflected coordinate is uniquely the one greater than \(1/2\); thus the map is injective. This proves nonnegativity at regular upper-half angles, and hence at all regular angles by conjugation. For \(x\in[1/3,1/2]\), the point \((\lfloor A/2\rfloor,\lfloor B/2\rfloor)\) has both fractions at most \(1/2\) and \(2/3<S<1\), so is an additional target. For the strict lower bound, coprimality excludes both being even, and also excludes the pair \((3,3)\): if both odd, \(S=1-1/(2A)-1/(2B)>2/3\); otherwise one fraction is \(1/2\) and the other is at least \(1/3\). Every regular \(n\ge2\) samples a point \(\lfloor n/2\rfloor/n\) in this interval, proving positivity.

If \(b'\mid k\), then \(u/b'\) is integral, and (3) gives \(F(s/b')=C u/b'+\delta F(k/b')\). Equation (1) forces \(F(k/b')=0\), so \(k=b'\) by positivity and the actual regularity of \(k/b'\). This covers all possibilities except \(b'=2\) with \(k\) odd.

## 3. The odd midpoint checkerboard branch and all valuations

In the remaining branch, \(s_0=s/k\) is even, so the true lens equation \(s_0=mu_0+\delta\) forces \(m,u_0\) odd. Hence \(A,B\) and \(u\) are all odd. From \(s/b'=m(u-1)/2+(m+\delta k)/2\) and (1)–(3), we obtain
\[
                         F((m+\delta k)/2)=C/2.              \tag{4}
\]
The midpoint integers are regular: if a real Alexander angle \(r/m\) made a midpoint multiple integral, its doubled multiple with the same \(r/m\), after subtracting \(r\), would contradict regularity at \(k\).

The full odd-by-odd-order grid has equally many points of either parity \(i+j\) because both coordinate index lists have even length. Reflection of both coordinates preserves that parity, and exchanges the two halves \(S<1,S>1\). Therefore exactly half of the \(r=m(S-1)>0\) are odd, since \(r\equiv i+j-1\bmod2\). For odd positive \(k\), with \(\epsilon_r=r\bmod2\) in \(\{0,1\}\), equation (2) can now be expanded exactly:
\[
 F((m+k)/2)-C/2
   =\frac{g_X(k-1)}2
       -2\sum_{r\in R}\left\lfloor\frac{\epsilon_r+kr/m}{2}\right\rfloor.      \tag{5}
\]
The floor sum counts, for each \(1\le l\le k-1\), the roots with \(r/m>l/k\) and \(r\equiv l\bmod2\): set \(l=2j-\epsilon_r\) for each positive integer \(j\) in the floor. No endpoint equals \(l/k\) by the actual \(k\)-root guard.

For each pair \(l,k-l\), put \(x=l/k<1/2\) with \(l<k-l\); their required parities are opposite. The two counts in this pair sum to at most \(g_X/2\). In fact the subset \(r/m>1-x\) of the second parity reflects on both coordinates to actual grid points with \(S<x\) and that same parity when measured by \(m(S-1)\). Apply the preceding reflect-the-larger-coordinate injection to obtain points \(1-x<S'<1\), now of the **opposite** parity because both orders are odd. Reflect both coordinates again: these are upper-half points with \(0<r/m<x\) of the first parity. They are disjoint from the first count \(r/m>x\) of that parity, whose entire class has size \(g_X/2\). All maps are actual integer grid injections, not an analytical estimate.

For \(k\ge3\), the pair with \(x=(k-1)/(2k)\) has \(x\ge1/3\), and its bound is strict. Use \(i=(A-1)/2\) and the two values \(j=(B-1)/2,(B+1)/2\). Their sums are \(1-1/(2A)\mp1/(2B)\), both strictly between \(2/3\) and 1, since \(3\le A<B\). They have opposite parity and both are valid points of the lower target interval \(1-x<S'<1\). The lower point has both fractions less than \(1/2\), so cannot be a reflect-the-larger image. The higher point has a unique fraction greater than \(1/2\); reflecting it back gives the lower point whose sum exceeds \(2/3\), so is not a source point \(S<x\). Thus either required target parity has an unused point. Summing over the \((k-1)/2\) pairs and applying (5) gives \(F((m+k)/2)>C/2\). By (3), \(F((m-k)/2)=C-F((m+k)/2)<C/2\). Both signs contradict (4). The only remaining odd \(k\) is one; (5) indeed gives equality at that index, but no geometric sufficiency is implied.

Finally \(k=2\) has \(\alpha>\beta\ge1\) and \(\min(\alpha,2\beta)=\beta+1\), by the definitions of \(d,e\). If \(\beta\ge2\) this forces \(\alpha=\beta+1\). If \(m\) is even, \(s_0\) is odd by the lens equation, so \(\alpha=\nu_2(d)=\beta+1\) again. If \(m\) is odd and \(\beta=1\), then \(q\) is odd, \(\nu_2(d)=2\), and \(u_0=qW^2/d\) is odd; so \(s_0=mu_0+\delta\) is even and \(\alpha\ge3\). When \(W\) is odd and \(p\) even, \(s_0\) is even and the same lens equation forces odd \(m\). This completes all marked assertions. ∎

**Exact small control.** The [integer checkerboard replay](poincare-r03-actual-general-torus-companion-index-checkerboard-replay.js) tests all coprime \(2\le A\le35,\ A<B\le53\): 728 mean identities, 22,023 positive regular ordinary rows with \(2\le n\le33\), 238 unit midpoint rows and 3,531 strict regular midpoint rows with odd \(3\le k\le31\). The positive minima are 1 ordinary and 2 midpoint. This bounded test is not a hypothesis or a substitute for the all-orders injections.