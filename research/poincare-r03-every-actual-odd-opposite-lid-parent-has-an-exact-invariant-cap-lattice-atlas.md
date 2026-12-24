# Every actual odd opposite-lid parent has an exact invariant cap-lattice atlas

Keep a supplied genuine orientable opposite-lid product parent \(P=P(p,q)\), where \(p>1\) is odd and \(\gcd(q-1,p)=1\) in the actual signed primitive foot coordinates. This is exactly the condition for such a parent to admit some integral-homology-sphere cap. Let \(T\) be the actual annulus twist about its spanning \(W\)-annulus \(E\). There is a concrete elliptic involution \(j\) of the parent for which no even \(T^n j\) preserves an integral complement of the parent meridian lattice. For every odd \(n\) the formulas below give **all** invariant primitive integral Lagrangian complements and give their actual opposite auxiliary homology orders. Each listed lattice is realized by an actual integral homology sphere cap; this does **not** assert an equivariant cap at each lattice or infer a disk-set symmetry from homology.

## 1. The physical basis and the genuinely fixed ambient crossing class

Use the [two selectable endpoint pairings of the actual elliptic product action](poincare-r03-every-actual-odd-opposite-lid-product-parent-has-a-single-arc-solid-torus-quotient.md#1-actual-primitive-annuli-and-the-two-selectable-fixed-arc-pairings). Choose the other pairing, \(D\) to \(D\), where \(D\) is the actual common nonzero two-torsion point in the two strips. Call this profile \(j\). Its fixed circle obtained by closing the actual \(D\)-interval of \(R\) through its true \(W\)-span crosses the annular edge once. Denote its oriented integral homology class by \(t\). This supplies a genuinely fixed ambient crossing generator \(j(t)=t\) exactly, not a putative average of two crossing classes. On the integral free rank-one image of the punctured-torus homology, choose \(u\) so the common signed foot class maps to \(-p u\): the sole old relation \((q-1)x+py=0\) is primitive. Thus \(u,t\) are an actual integral basis of \(H_1(P)\), with \(j(u)=-u\).

Write \(S\) for the actual four-holed rim complement and \(e_0,e_1\) for the two real \(W\)-strip cores on the closed level, directed by the common longitude. On \(S\), \(j\) swaps the two rims at each lid and has exactly the two fixed points there which are not in their respective attaching collars, one on each lid; the old vertical annulus of the puncture has none. Thus \(S/j\) is an annulus with two interior branch marks. In it choose a proper arc joining the two boundary components off the marks. Both sheet matchings of its endpoints can be obtained: an embedded detour around one actual branch mark, reached from an interior point of the arc through its cut-annulus disk, flips the sheet and misses the other mark. Choose the matching for which its two real lifts close through their respective \(W\)-strips. Use the actual spanning arc in the other strip given by \(j\) of the first. This gives two genuine disjoint loops \(s_0,s_1=j(s_0)\), directed in the same annular crossing direction as \(t\). These are the real basis constructions of the [order-five atlas, §1](poincare-r03-the-fixed-actual-order-five-parent-has-an-exact-elliptic-cap-lattice-roster.md#1-build-the-actual-boundary-basis-before-computing), now with the exhibited fixed ambient access for any odd \(p\).

After naming the strips, the only nonzero pairings of distinct basis entries are \(\omega(e_0,s_0)=1,\ \omega(e_1,s_1)=-1\) and their reverses. These signs are opposite because the two actual unused \(W\)-faces carry opposite induced boundary orientations. The integral intersection matrix is unimodular, hence these are a full integral basis of the genuine genus-two level. The actual actions are
\[
       j(e_0,e_1,s_0,s_1)=(-e_1,-e_0,s_1,s_0),\qquad
       T(e_i)=e_i,\quad T(s_i)=s_i+e_i.
\]
Here \(T\) inserts one same-directed longitude in the real annulus product when crossing its normal interval; this is the profile change from \(j\) to the single-arc involution \(r=Tj\). The genuine inclusion \(\pi\) therefore has columns
\[
       \pi(e_0)=\pi(e_1)=-p u,\qquad
       \pi(s_0)=t+k u,\qquad \pi(s_1)=t-k u
\]
for one actual \(k\in\mathbb Z\), because both \(s_i\) cross the true edge once and \(j(t)=t\), \(j(u)=-u\). By the [integral cap criterion](poincare-r03-every-actual-opposite-lid-product-parent-with-coprime-rim-difference-has-negative-curvature-daughters.md#1-the-true-attached-rim-and-the-exact-integral-cap-criterion), this inclusion is onto, so \(\gcd(p,2k)=1\). In particular the kernel \(L_P\) has the genuine basis \(e=e_0-e_1,\ f=k(e_0+e_1)+p(s_0-s_1)\); solving the two image equations verifies the basis because \(p\) divides the difference coefficient on \(s_0,s_1\). No special value of \(k\bmod p\) is asserted in terms of an unmarked lens parameter.

## 2. All integral Lagrangian complements, and the actual charge

On \(L_P\), \(j(e)=e,\ j(f)=-f\); on the ambient quotient it acts by \(u\mapsto-u,\ t\mapsto t\). For even \(n\), \(T^n j\) therefore acts identically mod two on both the kernel and quotient. If it preserved any integral direct complement to \(L_P\), reduction of that splitting would make its action the identity on the whole boundary mod two. Instead it exchanges the distinct basis vectors \(e_0,e_1\bmod2\). Thus there is no invariant direct complement for even \(n\), even without isotropy.

Since \(jTj=T^{-1}\) by the actual annular profile, it suffices for every odd \(n\) to consider \(r=Tj\) (the others are its actual \(T\)-conjugates). In coordinates \((e_0,e_1,s_0,s_1)\), \(r(x,y,a,b)=(-y+b,-x+a,b,a)\), and on the ambient basis \(r(u)=-u,\ r(t)=t-pu\). Denote the unique lifts in a putative direct complement of \(u,t\) by \(U,V\), respectively. The exact equations \(\pi(U)=u,\ \pi(V)=t,\ r(U)=-U,\ r(V)=V-pU\) give
\[
\begin{split}
 U&=(x,y,w,-w),\qquad x-y=w,\qquad -2p x+(p+2k)w=1,\\
 V&=(X,Y,(1+pw)/2,(1-pw)/2),\\
 X+Y&=(1-pw)/2+p x .
\end{split}
\]
Indeed the two \(s\)-coordinates of \(U\) sum to zero and those of \(V\) sum to one with difference \(pw\); the first \(e\)-row for \(V\) gives the displayed sum. Its remaining image coefficient vanishes by the unit equation for \(U\). Since \(\gcd(p,2k)=1\) and \(p\) is odd, \(p+2k\) is odd and relatively prime to \(2p\), so the unit equation has infinitely many integer solutions and each \(w\) is odd. The split of \(X+Y\) is free. Every listed pair is isotropic, because its pairing is
\[
 x(1+pw)/2-y(1-pw)/2-w(X+Y)=0
\]
by \(x-y=w\). It spans a primitive integral direct complement since it maps isomorphically onto \(H_1(P)\). Conversely the equations were forced, so there is no omitted congruence. Symplectic realization on the genuine level and Mayer–Vietoris realize these as actual integral homology sphere cap lattices exactly as in the [general integral cap criterion](poincare-r03-every-actual-opposite-lid-product-parent-with-coprime-rim-difference-has-negative-curvature-daughters.md#1-the-true-attached-rim-and-the-exact-integral-cap-criterion). The associated equality of boundary actions on this lattice is not an extension over the actual handlebody.

There is also an exact homology value on the original opposite plate cap: attach the two actual two-handles to the chosen \(H\) at \(e_0,e_1\), and cap the resulting real sphere. In \(H_1(H)\cong L_P\) via projection along the complementary lattice, the two attaching classes are \(e_i+pU\); their difference is \(e\), and their common \(f\)-coefficient is exactly \(w\) from the \(s_0\)-coordinate. Thus the actual opposite closed auxiliary has \(H_1\cong C_{|w|}\), with \(w\) odd, \(2kw\equiv1\bmod p\). Conversely every odd integer in this signed congruence satisfies the unit equation for \(x\), so all these charges occur at the stated lattice level. The genuine annulus twists used to obtain the other odd actions preserve the two old cuff classes, and do not change this charge.
