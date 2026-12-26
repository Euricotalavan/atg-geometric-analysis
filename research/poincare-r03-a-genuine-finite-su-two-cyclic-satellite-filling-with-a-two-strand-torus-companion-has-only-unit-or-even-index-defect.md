# A genuine finite SU(2)-cyclic satellite filling with a two-strand torus companion has only unit or even index defect

Supply an actual positive-genus knot with genuine irreducible exterior in an oriented SU(2)-cyclic integral homology sphere. Suppose its actual reduced nonzero surgery is finite and SU(2)-cyclic. At an actual essential torus suppose the genuine associated companion, with its preferred meridian and longitude, is the signed standard \(T(2,\pm m)\), where \(m\ge3\) is odd. Write \(W>0\) for the real absolute winding, and mirror the entire actual diagram if necessary so that the given slope \(p/q>0\) has \(p,q>0\). Then the actual companion is right-handed and, with \(e=\gcd(p,W)\) and \(d=\gcd(p,W^2)\),
\[
 |p-2mqW^2|=d,\qquad d/e\in\{1,2\},\qquad
 d/e=2\ \Longrightarrow\ \nu_2(p)=\nu_2(W)+1,\quad \nu_2(W)\ge1 .
\]
In particular the true companion filling at \(p/(qW^2)\) is a lens, not the genuine reducible fibre-slope filling. An odd \(W\) forces odd \(p\); if \(d=e\), the [actual relative companion pinch](poincare-r03-an-actual-splice-filling-pinches-to-both-marked-side-surgeries-exactly-when-the-companion-integral-index-allows.md) applies. Nothing asserts that these necessary conditions are sufficient or that any supplied diagram exists.

## 1. Actual root guards and the signed identity for the genuine companion

The genus-independent rank-minimality and fibre argument in the [actual finite filling theorem](poincare-r03-an-actual-knot-of-genus-at-most-five-with-a-finite-su-two-cyclic-filling-has-atoroidal-exterior.md) applies to the actual old surgery. The genuine fibre cut and caps of the [actual torus transfer, §§1–2](poincare-r03-a-single-actual-nonzero-su-two-cyclic-filling-in-genus-at-most-three-excludes-every-essential-exterior-torus.md) give the associated pattern knot \(P\), itself genuinely fibred in its real old SU(2)-cyclic homology sphere and with a finite SU(2)-cyclic filling at the actual slope \(p/q\). Write \(X\) for the actual companion. The real page decomposition gives the actual normalized symmetric Alexander product
\(\Delta_K(t)=\Delta_P(t)\Delta_X(t^W)\), and the [genuine root-regular splice transfer](poincare-r03-genuine-fibred-splices-and-cyclic-fibre-lifts-have-exact-root-regular-signed-signature-transfer.md) gives \(\sigma_K(\zeta)=\sigma_P(\zeta)+\sigma_X(\zeta^W)\) at every old root-regular sample.

In fact no \(p\)-th root can be an old Alexander root. The genuine meridian \(p\)-fold exterior cover is the actual \(H^p\) bundle, and the ordinary cyclic filling cover caps with the actual primitive \(\widetilde\mu+q\widetilde\lambda\) in the lattice \(\langle p\mu,\lambda\rangle\). The true lifted page longitude has zero class in homology, and the cap kills the genuine stable coordinate, so the first rational Betti number of the actual cover is \(\dim\ker(I-H^p)\). The actual recipient group is finite, as is its true cover group, so this dimension is zero. By the normalized product this also guards the pattern samples and their companion powers. This is an ordinary finite cover of the old recipient, not an assumed finiteness statement for the companion surgery.

Put \(h=(m-1)/2\), \(D=h(h+1)/2\). The true companion polynomial is
\(\Delta_X(t)=t^{-h}(t^m+1)/(t+1)\), and \(\Delta_X''(1)/2=D\): substituting \(t=e^x\) gives \(\cosh(mx/2)/\cosh(x/2)\), and the first \(t\)-derivative at 1 is zero by symmetry. The standard right-handed companion has upper-half simple signature jumps \(-2\) at
\(\alpha_j=(2j-1)/(2m)\), \(1\le j\le h\), and the opposite jumps at \(1-\alpha_j\). This follows directly from [Litherland, *Signatures of iterated torus knots*, Proposition 1 and the jump calculation, printed pp. 74–75](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/litherland.pdf#page=3): for the \((2,m)\) lattice pairs the quantities \(1/2+j/m\) above one cross from its positive to negative count at the upper-half angles. The value starts at zero; thus in the convention of the signed Casson equation its value at a regular sample is minus twice the number of intervals \((\alpha_j,1-\alpha_j)\) containing that sample. The mirror reverses the sign.

Now apply the actual [signed root-regular Casson equation for arbitrary integral homology spheres](poincare-r03-a-genuine-knot-of-alternating-alexander-degree-at-most-five-in-any-casson-zero-integral-homology-sphere-has-an-exact-compact-representation-slope-screen.md#1-degree-controls-the-signature-envelope-even-when-genus-is-larger), the equation before its separate degree estimates, to both \(K\) and \(P\). Both actual old Casson invariants vanish since their actual source groups are SU(2)-cyclic, both actual filled groups are SU(2)-cyclic and all required roots are regular. Let \(b=\gcd(p,2)\), \(N=p/b\), \(c=\gcd(N,W)\). Subtracting their equations and using the two genuine transfers gives
\[
                    0=\frac{bc}{8}\sum_{\zeta^{N/c}=1}\sigma_X(\zeta)+qW^2D .
\tag{1}
\]
The actual \(\zeta\mapsto\zeta^W\) power map on the sampled roots has precisely \(c\) preimages per powered sample; the second derivative difference is exactly \(W^2D\). The mirror companion would have nonnegative signature at every sample and is incompatible with (1), so the true companion is right-handed after making \(p/q>0\).

## 2. Exact index arithmetic from the uniform signature steps

Set \(s=p/e,\ u=qW^2/e,\ b'=\gcd(s,2),\ N'=s/b'\). These are integer marks, not assumed a reduced surgery pair. The exact equality \(bc=eb'\) gives \(N'=N/c\). For odd primes this is immediate by valuations; at 2, if \(p\) is even with valuations \(v=\nu_2(p)\), \(z=\nu_2(W)\), the left exponent is \(1+\min(v-1,z)\) and the right exponent is \(\min(v,z)+\min(v-\min(v,z),1)\), equal in both cases \(z<v\) and \(z\ge v\).

For a regular \(N'\)-sample the endpoints \(N'\alpha_j\) are nonintegral. The number of sample indices in the \(j\)-th interval is \(N'-1-2\lfloor N'\alpha_j\rfloor\). With \(N'=2mk+a\), \(0\le a<2m\), their sum over \(j\) is \(4Dk+C_a\), where
\[
                  C_a=h(a-1)-2\sum_{j=1}^{h}\left\lfloor
                                         \frac{a(2j-1)}{2m}\right\rfloor .
\]
Here \(\sum_{j=1}^h(2j-1)=h^2\). Equation (1) is therefore
\[
                        4Du=b'(4Dk+C_a).                    \tag{2}
\]
This uses the actual root guard even when the fake pair is not reduced.

The \(C_a\) strictly increase along each parity progression in \(0\le a<2m\): in the transition \(a\mapsto a+2\) each floor rises by at most one, since \((2j-1)/m<1\), and the first stays zero. Thus \(C_{a+2}-C_a\ge2\). At the relevant odd indices one has
\[
                    C_1=0,\qquad C_m=2D,\qquad C_{2m-1}=4D .
\]
Indeed the middle floors are \(j-1\), and at \(2m-1\) they are \(2j-2\). At the relevant even indices one has
\[
 C_0=-h,\quad C_2=h,\quad C_{m-1}=2D-h,\quad
 C_{m+1}=2D+h,\quad C_{2m-2}=4D-h .
\]
For \(m-1\) and \(m+1\) the floors are still \(j-1\), since \(0<(2j-1)/(2m)<1/2\). At \(2m-2\) they are \(2j-2\), since \(0<(2j-1)/m<1\). As \(0<h<2D\), there is no multiple of \(2D\) in the even-index progression: the jump from \(C_0\) to \(C_2\) skips zero, the jump from \(C_{m-1}\) to \(C_{m+1}\) skips \(2D\), and its last value is below \(4D\).

If \(s\) is odd, \(b'=1\) and \(a\) is odd. The only possible multiples of \(4D\) in (2) are at \(a=1,2m-1\). They give \(s=2mu\pm1\) and \(\gcd(s,u)=1\). If \(s\) is even, \(b'=2\); the only multiples of \(2D\) occur at \(a=1,m,2m-1\), all odd, and give \(s-2mu=2,0,-2\) respectively. The middle row would force \(p=2mqW^2\), so \(2mW\mid p\), contradicting the actual ordinary cover guard at a primitive \((2mW)\)-th root because \(\Delta_X(t^W)\) vanishes there. At the two remaining indices \(u=2k\) or \(2k+2\); hence both \(s,u\) are even, and their difference \(s-2mu=\pm2\) forces gcd two.

Finally \(\gcd(s,u)=d/e\) by \(\gcd(p,q)=1\). Dividing through by that gcd gives the actual reduced companion numerator/denominator pair with distance one from the real regular-fibre slope \(2m\). This is the lens row of [Sivek–Zentner, Proposition 4.3 and the actual Moser marking](https://zentner.app.uni-regensburg.de/surgery.pdf#page=12). If \(d/e=2\), the valuation formula for \(d/e\) gives \(z\ge1\) and \(v>z\), and \(N'=s/2\) has just been shown odd, so \(v=z+1\). If \(p\) were even and \(W\) odd, the even fake pair row would give the impossible \(z\ge1\). This proves all assertions. ∎