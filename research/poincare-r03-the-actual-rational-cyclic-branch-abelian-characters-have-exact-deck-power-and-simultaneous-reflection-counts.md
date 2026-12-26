# The actual rational cyclic branch abelian characters have exact deck-power and simultaneous reflection counts

**R571 — finite genuine abelian conjugacy classes.** Supply the actual strong-positive knot action of the [fixed-negative-character theorem](poincare-r03-every-actual-lifted-negative-involution-of-a-rational-cyclic-branch-fixes-exactly-the-square-root-number-of-abelian-su-two-characters.md), and an actual full cyclic degree-\(m\) branch \(W_m\) which is a rational homology sphere. Denote its true integral Alexander module by \(A\), marked deck generator \(t\), and genuine lifted negative involutions \(V_j=t^jU\). Choose any integer \(a\) (taken modulo \(m\)) and set \(d=\gcd(a,m)>0\) (in particular \(d=m\) if \(a=0\)). Define the actual finite groups
\[
 \begin{split}
 B_+&=H_1(W_d;\mathbb Z),\\
 B_-&=\begin{cases}
 A/(t^d+1)A,&m/d\text{ even},\\
 H_1(W_d;\mathbb F_2),&m/d\text{ odd}.
 \end{cases}
 \end{split}
\]
Here \(W_d\), and \(W_{2d}\) in the even-ratio case, are the genuine full cyclic branches at divisors of \(m\). Put \(D_\pm=|B_\pm|\). In the even-ratio case
\[
                 D_-=\frac{|H_1(W_{2d};\mathbb Z)|}
                              {|H_1(W_d;\mathbb Z)|}.
\]
The exact number of abelian-image \(SU(2)\) conjugacy classes on the actual \(W_m\) fixed by \(t^a\) is
\[
                              \frac{D_++D_-}{2}.
\]
The exact number simultaneously fixed by both \(t^a\) and **any** actual \(V_j\) is
\[
                    \sqrt{D_+}+\sqrt{D_-}
                              -\sqrt{|B_+[2]|}.
\]
These counts include the trivial class, depend on the genuine deck subgroup through \(d\) and its index parity, and are independent of \(j\). They concern only abelian characters, not irreducible extensions to an orbifold group or a count when \(W_m\) has positive first Betti number.

## 1. The exact two signed deck quotients with integral coefficients

The actual cycle projection and meridional cap give \(T=H_1(W_m;\mathbb Z)=A/(t^m-1)A\) with the actual deck mark. The groups on which an abelian character of \(T\) must factor if its pullback by \(t^a\) equals respectively itself or its negative are
\[
 T/(t^a-1)T=A/(t^m-1,t^a-1)A,\qquad
 T/(t^a+1)T=A/(t^m-1,t^a+1)A.
\]
Take \(a\ge0\) modulo \(m\), put \(z=t^d\), \(M=m/d\), \(b=a/d\); then \(\gcd(M,b)=1\). The first integral Laurent ideal is exactly \((z-1)\), by the integer Bézout identity on the exponents applied to the invertible \(z\). More explicitly, modulo the two generators \(z^M=z^b=1\) implies \(z=1\), and the two generators vanish at \(z=1\).

For the second integral Laurent ideal use \(z^M=1,\ z^b=-1\). If \(M\) is even, \(b\) is odd; in the identity \(uM+vb=1\), \(v\) is odd, so \(z=-1\). Conversely both generators vanish at \(-1\). Thus the ideal is precisely \((z+1)\). If \(M\) is odd, raising the second relation to \(M\) gives \(1=-1\), hence \(2=0\) in the quotient ring; now both \(z^M=z^b=1\), so Bézout gives \(z=1\). Conversely both relations hold modulo \((2,z-1)\). Thus the ideal is exactly \((2,z-1)\). These arguments are in the genuine integral Laurent ring with invertible \(z\); they do not discard the prime-two row. By the actual marked cyclic branch formula and the degree-one universal coefficient theorem these are exactly \(B_+\) and the stated \(B_-\). They are finite because they are quotients of the actual finite \(T\).

For the size ratio in the even case, \(2d\mid m\), so the actual \(A/(t^{2d}-1)A\) is also finite. The true integral Alexander module is torsion-free as an abelian group: take its actual square Laurent Seifert presentation matrix \(P\) of primitive determinant \(\Delta\), with \(\Delta(1)=1\). If \(\ell x=Py\) in a free Laurent module for a prime \(\ell\), reducing modulo \(\ell\) makes \(P\) injective over the Laurent domain because its determinant remains nonzero. Therefore \(y=\ell y'\) and \(x=Py'\), proving no \(\ell\)-torsion. Also \(A\otimes\mathbb Q\) is a finite-dimensional vector space, and multiplication by \(t^{2d}-1\) is invertible there since its cokernel is zero (the actual branch is rational). Hence both \(t^d-1\) and \(t^d+1\) are injective on the genuine integral \(A\), by the torsion-free inclusion. Multiplication by \(t^d-1\) therefore gives an exact sequence
\[
 0\longrightarrow A/(t^d+1)A
       \xrightarrow{\ t^d-1\ } A/(t^{2d}-1)A
       \longrightarrow A/(t^d-1)A\longrightarrow0.
\]
The actual orders give the asserted ratio.

## 2. Deck-fixed conjugacy classes and simultaneous genuine signs

Write \(\widehat T=\operatorname{Hom}(T,\mathbb R/\mathbb Z)\). As in the actual fixed-negative-character proof, abelian \(SU(2)\) conjugacy classes are the quotient \(\widehat T/(\chi\sim-\chi)\). A class fixed by \(t^a\) is represented by a character of exactly one of the two signed deck quotients, unless it is self-inverse and then it belongs to both. The two character sets have sizes \(D_+,D_-\). Their intersection consists exactly of the self-inverse characters of the first group \(B_+\). If its size is \(r_0\), the union has size \(D_++D_--r_0\), with exactly \(r_0\) self-inverse characters. Counting inverse orbits proves \((D_++D_-)/2\).

Every actual \(V_j\) preserves the two signed deck relations up to invertible Laurent factors because \(V_jt=t^{-1}V_j\). To impose simultaneous fixation on conjugacy classes, there are four possible sign equations for the two pullbacks. We show that in either signed deck quotient the two \(V_j\)-sign character groups each have size \(\sqrt{D_\pm}\).

For \(B_+=H_1(W_d;\mathbb Z)\), this follows immediately from the actual fixed-subgroup theorem at the divisor cover, where the genuine \(V_j\) descends with its actual deck mark. For the even-ratio \(B_-\), first consider an odd prime \(\ell\). The two factors \(t^d-1,t^d+1\) differ by two, so after localization at \(\ell\) their ideals are comaximal. The true abelianization of \(W_{2d}\) in that primary splits into the two signed eigenspaces for its actual involutive deck power \(t^d\); the minus part is precisely the \(\ell\)-primary of \(A/(t^d+1)A\). These actual eigenspaces are orthogonal for the perfect ordinary linking form of \(W_{2d}\): pairing a positive and negative vector with the common deck isometry gives the negative of the same odd-primary value. Thus the minus part is perfect and stable under the actual \(V_j\) (inversion fixes \(t^d\) at degree \(2d\)). Its \(V_j\) positive and negative eigenspaces are perfectly cross-paired by the anti-isometry and have equal order. The same assertion holds in its character dual. In the odd-ratio case \(B_-\) has only the prime-two part.

For the actual 2-primary part of either possible \(B_-\), use the exact inherited \(t-1\) inverse from the true Alexander normalization and the genuine relation \(V_jt=t^{-1}V_j\); these hold on the quotient and on its finite character dual. As in the all-genus fixed-group proof, \(t+1=(t-1)+2\) is invertible by nilpotence on the finite 2-group, so \(w=t-t^{-1}\) is invertible. The exact two-coefficient formula splits that actual dual as \(E\oplus tE\), where \(E\) is its \(V_j\)-fixed subgroup, and \(w\) exchanges the positive and negative sign subgroups bijectively. Both have size the square root of the order of that primary part, also when the group is a vector space over \(\mathbb F_2\). This verifies all four sign-row sizes without pretending that \(B_-\) itself is a full branched manifold in the odd-ratio or prime-two case.

A character not equal to its own inverse can belong to only one of the four sign rows, since each sign is then uniquely determined. A self-inverse character in any of the four rows belongs to all four. Those common characters are exactly the \(\mathbb F_2\)-valued characters of \(B_+\) fixed by the actual descended \(V_j\): their signed deck equations coincide and their signed negative equations coincide. In this character group the same \(t-1,w\) inverse and \(E\oplus tE\) calculation gives fixed group order
\[
                           r=\sqrt{|B_+[2]|}.
\]
The four-row union thus has size \(2\sqrt{D_+}+2\sqrt{D_-}-3r\), with precisely \(r\) self-inverse characters. Its inverse-orbit count is the claimed \(\sqrt{D_+}+\sqrt{D_-}-r\).

All actions here are the actual induced actions of the specified deck group and supplied negative lifts. The proof neither extends abelian representations to an arbitrary larger group nor predicts the existence, multiplicities, or fixed sets of irreducible representations. \(\square\)
