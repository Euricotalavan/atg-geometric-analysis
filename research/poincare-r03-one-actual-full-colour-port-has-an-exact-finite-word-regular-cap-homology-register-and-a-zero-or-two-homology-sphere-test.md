# One actual full-colour port has an exact finite-word regular-cap homology register and a zero-or-two homology-sphere test

**R580 — actual finite algorithm in the fixed marked ramified fibre.** Supply the genuine full-colour two-trivial-arc cap of an actual simple threefold presentation of a knot in the known sphere, with its fixed actual outside and actual ramification slope \(r_0\), as in [the exact three-map local Hurwitz register](poincare-r03-the-actual-local-four-point-threefold-cover-has-a-three-map-hurwitz-register-and-a-cross-strand-pseudobranch-twist-obstruction.md). Here a compatible cap is always one in the actual full-colour rational tangle orbit retaining \(r_0\) (hence retaining the supplied irregular source and its actual ramified arcs). The old regular sixfold closure is **not** initially required to be an integral homology sphere.

There is a finite, exact test determining whether this whole actual fibre contains an integral-homology-sphere regular cap, and if so giving both of its actual slopes: there are either zero or exactly two. Moreover if one integral-homology-sphere cap is supplied as old cap, all normalized cap recipients have finite cyclic first integral homology of odd order. For each fixed positive odd order \(p\), their true marked regular cap slopes form an explicitly computable finite list of size at most
\[
    \begin{cases}
       2\varphi(p),&3\nmid p,\\
       3\varphi(p),&3\mid p,
    \end{cases}
 \tag{1}
\]
where \(\varphi\) is Euler's totient. In particular along any sequence of pairwise different actual cap slopes in that one fibre, the regular-cap first homology orders tend to infinity. The exact two rows for \(p=1\) are those of [the actual two-IHS cap theorem](poincare-r03-every-actual-normalized-full-colour-port-with-an-integral-homology-sphere-regular-cap-has-exactly-two-such-caps.md). No arbitrary prescribed integer order is asserted to occur.

## 1. Preliminary homological test without an old homology sphere

Let \(M\) be the genuine ordinary double outside and \(\widetilde M\to M\) its actual connected regular degree-three ordinary cover, with the genuine index-three peripheral lattice \(\widetilde P\subset P=H_1(\partial M;\mathbb Z)\). These are fixed actual manifolds with one torus boundary each, by the actual full-colour connected boundary covering. Every true compatible primitive downstairs cap slope is in this covering lattice, and its genuine upper meridian maps with degree one to that slope. The actual compatible fibre has fixed old labelled pairing. Its rational cap assignments are intrinsic also for nonpure descriptions because the true marked rational tangle is determined by its meridian slope and its colour extension by the actual punctured boundary; the corresponding actual full-colour same-pairing maps are pure, as checked in [the actual hyperbolic-outside fibre theorem, Section 1](poincare-r03-one-actual-hyperbolic-full-colour-conway-outside-double-has-at-most-one-short-cap-in-each-ramification-retaining-fibre.md). No metric hypothesis of that theorem is used here.

If any regular cap of this port is an integral homology sphere, necessarily
\[
                         H_1(\widetilde M;\mathbb Z)=\mathbb Z,
                     \qquad H_1(M;\mathbb Z)=\mathbb Z .
 \tag{2}
\]
For the upper group, filling kills one actual slope class and leaves zero first homology, so this group is cyclic. A connected orientable compact manifold with single torus boundary has positive first Betti number (Euler characteristic zero, \(b_0=1,b_3=0\)); therefore the cyclic group is infinite cyclic. For the lower group, use that particular integral-homology-sphere cap as old cap in the actual two-IHS theorem, Section 1: the ordinary closed double has homology \(C_3\), its actual solid-torus core generates it by the connected unbranched cap cover, and genuine relative duality gives \(H_1(M)=\mathbb Z\). This deduction is valid without knowing which cap, if any, has that homology. The groups (2) can be computed from actual finite cellular decompositions of the supplied compact outsides. If either test fails, the answer is zero.

Assume both tests pass. Oriented duality and the universal coefficient theorem give \(H^2(\widetilde M)=0\): there is no torsion in \(H_1\), and \(b_2=0\) by Euler characteristic. Hence \(H_1(\widetilde M,\partial\widetilde M)=0\), so the actual boundary inclusion onto \(H_1(\widetilde M)\) is surjective. Choose an actual upper integral boundary basis consisting of \(\mu\) mapping to a generator of \(H_1(\widetilde M)\) and its primitive nullhomologous partner \(\lambda\); this is an actual homological basis, not necessarily the old cap basis. Denote the images in \(P\) by \(u,t\), respectively. The true upper longitude image \(t\) is primitive downstairs: if \(t=d t'\) with primitive \(t'\) and \(d>1\), it is nullhomologous in the torsion-free lower \(H_1(M)\) since \(t\) is, hence the genuine degree-three deck character annihilates \(t'\). It would belong to \(\widetilde P\), contradicting upper primitivity of \(\lambda\). Thus \(t\) is primitive, and because \(u,t\) are the image of this actual upper basis,
\[
                            |\det_P(u,t)|=3.
 \tag{3}
\]
Also \(\widetilde P\) is precisely the index-three colour lattice of the actual ordinary double boundary cover. Its image modulo three is one line, containing the nonzero \(t\bmod3\).

Let \(s_0\) be the true supplied old downstairs cap (not required to be an IHS cap). Every possible regular integral homology sphere cap has a true upper slope with coefficient \(+1\) on \(\mu\) after choosing its sign. Its downstairs vector must therefore be
\[
                                s=u+q t .
 \tag{4}
\]
The two vectors \(u,t\) are a basis modulo two by (3). If the old actual partition \(s_0\bmod2\) equals \(t\bmod2\), no vector (4) has that pairing, and the answer is zero. Otherwise exactly one parity of \(q\) gives the old pairing. Any common divisor of the lower primitive-upstairs vector (4) divides three: the inverse of the matrix with columns \(u,t\) has denominator only three, and the upper coordinate vector \((1,q)\) is primitive. Exactly one residue of \(q\bmod3\) gives the zero lower vector modulo three, since \(u,t\) lie on the same line, \(t\ne0\bmod3\). Thus there are precisely two eligible residue classes of \(q\bmod6\), and every vector in those classes is primitive in \(P\), has the old pairing, and belongs to the true colour line. Each therefore lies in the actual compatible pure cap orbit by [the genuine compatible ramified-fibre theorem](poincare-r03-every-actual-compatible-ramified-pillow-slope-has-one-dense-free-kernel-orbit-of-downstairs-rational-caps.md).

## 2. The exact finite test within each residue class

For (4) choose any representative \(q_0\) of one of those two residue classes. Let \(h\) be a genuine compatible pure boundary map sending \(s_0\) to this vector. We compute \(h\) and its true ramified lift word below. The real pure twist \(T_t\) about the essential sphere curve of slope \(t\) is a genuine compatible liftable map: \(t\) is in the exact colour-kernel line and hence the actual enclosing two-point meridian product is the identity, as in the two-IHS theorem. Its real double-torus action moves (4) by \(q\mapsto q\pm6\); the sign is fixed by the actual shear and (3). Its ramified lift-and-forget word \(P_t=L_B(T_t)\) is a nontrivial primitive peripheral parabolic at the label partition of \(t\), because the actual ramified puncture degrees are all one with the same puncture label. In the case under consideration this is a different labelled partition from \(s_0\).

Use the genuine ramified pure generators \(X,Y\) and the downstairs generators \(x_D,y_D\) of the exact finite-word theorem. Here \(X\) fixes the supplied \(r_0\); the actual \(s_0\)-stabilizer is generated by the old \(x_D\) with \(L_B(x_D)=X\). In the abelianization of the true free group on \(X,Y\), a peripheral at a different partition than \(X\) is conjugate to \(Y^{\pm1}\) or \((XY)^{\pm1}\); hence the \(Y\)-exponent of \(P_t\) equals \(+1\) or \(-1\). An arbitrary cap in this residue class has vector \(T_t^j h(s_0)\), and retains \(r_0\) precisely when
\[
                       P_t^j L_B(h)\in\langle X\rangle .
 \tag{5}
\]
The integer \(j\) in any possible solution is forced:
\[
                     j=-\frac{\exp_Y L_B(h)}{\exp_Y P_t}.
 \tag{6}
\]
Test this one integer by literal free-word reduction in (5). If it passes, the exact corresponding slope is realized by the actual compatible pure map \(T_t^j h\), and appending an appropriate old stabilizer power kills its ramified word without changing the physical cap. If it fails there are no cap slopes of this residue class retaining \(r_0\). This is exact membership in the actual free pure mapping-class group, not an abelianized sufficiency claim.

Here is a fully finite evaluation of the actual maps used. In the actual downstairs slope basis \(s_0=(1,0)\) and \(y_D\)-curve \((0,1)\), choose signs so \(x_D,y_D\) act as the double shears
\[
                x_D=\begin{pmatrix}1&2\\0&1\end{pmatrix},
              \qquad y_D=\begin{pmatrix}1&0\\-2&1\end{pmatrix}.
\]
For any desired primitive vector of the old parity, a pure word carrying \(s_0\) to it can be obtained by the even Euclidean algorithm: while the second coordinate is nonzero, subtract an appropriate even multiple of the smaller absolute coordinate from the larger via one of the two shears, reducing the larger to absolute value at most the smaller. Equality cannot occur since one coordinate is odd and the other even, so the maximum strictly decreases; the final primitive vector is \((\pm1,0)\). Reverse the reductions for the desired projective word. A desired compatible colour vector is nonzero on the true old colour line modulo three, so any such pure word carrying \(s_0\) to it preserves that line and is in the true liftable subgroup. To compute \(T_t\), one can likewise conjugate the standard peripheral twist of the parity class of \(t\) by a genuine pure word taking its slope to \(t\); even straightforward enumeration terminates by pure parity transitivity. Since \(t\) is the colour-kernel slope, the resulting word is in the actual liftable subgroup.

For clarity a direct downstairs-to-ramified word computation follows from the two exact marked tables of the finite-word theorem. Use the actual parameter involution \(\tau\) with \(\mu=\nu\circ\tau\); it transports the real starting sheet \(A=b_*\) to the genuine real sheet \(D\) of the actual \(\nu\) covering over \(\mu(b_*)\), with the same standard real access generators. Thus on the four actual states \(A,B,C,D\), the downstairs generators act by \(x_D=(A B C), y_D=(B D C)\), starting at \(D\) and reading word factors in their actual first-factor-first access convention. Take the prefix-closed paths from this state to be
\[
           t_D=1,\qquad t_B=y_D^{-1},\qquad
                t_C=y_D,\qquad t_A=y_D^{-1}x_D^{-1}.
\]
A forward edge \(s\xrightarrow{a}s'\) contributes the loop \(t_s a t_{s'}^{-1}\) and a reverse edge the inverse corresponding loop, as in the usual Schreier rewriting for this genuine connected cover. The only nonidentity forward loops and their true ramified words are
\[
\begin{array}{c|l|c}
  D\xrightarrow{x_D}D &x_D&X\\
  C\xrightarrow{x_D}A &y_Dx_D^2y_D&1\\
  C\xrightarrow{y_D}B &y_D^3&Y\\
  B\xrightarrow{x_D}C &y_D^{-1}x_Dy_D^{-1}&X\\
  A\xrightarrow{y_D}A &y_D^{-1}x_D^{-1}y_Dx_Dy_D&Y.
\end{array}
\tag{7}
\]
All other forward loops are trivial. To verify the nontrivial words without a new based-marking choice, use respectively the actual \(\mu\)-words of the earlier real Schreier parameter elements \(v,\ v^{-1}U_3^{-1},\ y,\ U_2U_3v,\ U_3U_1\), with \(v=x^3\); direct free reduction of that theorem's \(\mu_*\) table gives precisely the middle column. Its actual \(\lambda_*\) table gives exactly the right column, namely \(X,1,Y,X,Y\). Thus any genuine downstairs input returning to \(D\) gives its actual ramified word by this finite state rewriting and free reduction. No numerical inverse of the covering map or unmarked conjugation is used.

Apply (5)–(7) to the two candidate residue classes from Section 1. If neither succeeds, there is no true IHS regular cap in this normalized fibre. If either succeeds, it supplies an actual IHS regular cap, which can be used as an old genuine full-colour cap of the same fixed outside and fixed \(r_0\). By the exact two-IHS theorem the fibre then has exactly two such cap slopes; since the test finds every possible row, both are returned. This gives the asserted finite test even without an initial IHS cap.

## 3. Exact register at every fixed first homology order from an old IHS cap

Now suppose some actual IHS regular cap is given and use it as the old cap \(s_0\), as in the two-IHS theorem. Write \(s_0,t\) for the actual projections of its genuine upper meridian and upper preferred longitude basis. Every genuine compatible slope of the fixed ramified fibre is primitive downstairs and upstairs, and has vector \(p s_0+q t\) for true upper integer coordinates \(p,q\). Because \(s_0,t\) are independent modulo two and the actual pairing is \(s_0\), necessarily \(p\) is odd and \(q\) even. In particular \(p\ne0\); orient the slope by \(p>0\). Its actual regular filled first integral homology is \(C_p\), the quotient of the true \(\mathbb Z=H_1(\widetilde M)\) by the upper coefficient \(p\). By the genuine sharp divisibility theorem the actual lower determinant from the old slope is \(3|q|\in12\mathbb Z\), so every realized \(q\) is in fact divisible by four.

For each fixed odd \(p>0\), a possible vector \(p s_0+q t\) requires \(\gcd(p,q)=1\) and has primitive lower vector exactly when in addition \(p s_0+q t\not\equiv0\bmod3P\); these are sufficient by the index-three lattice determinant argument. These conditions and the even parity of \(q\) depend only on its residue modulo \(6p\). The genuine twist \(T_t\) shifts this actual upper coordinate \(q\) by \(\pm6p\), since the determinant of the cap with \(t\) is \(3p\). Its ramified image is at a different label partition from the old \(X\), as before by the odd determinant of \(s_0,t\). Hence the exact same residue-class procedure (5)–(7), using this shift \(\pm6p\), gives precisely zero or one cap per eligible residue. Its actual sign is read from the genuine double-shear matrix on projective slope lines, orienting the resulting upper meridian coefficient \(p>0\).

There are \(3\varphi(p)\) even residue classes \(q\bmod6p\) coprime to \(p\), because \(p\) is odd. If \(3\nmid p\), for each coprime class modulo \(p\) the three even lifts realize each residue modulo three exactly once. Exactly one is excluded by lower primitivity, since \(p s_0,t\) are nonzero on the same true colour line modulo three. This leaves \(2\varphi(p)\) eligible classes. If \(3\mid p\), all the coprime classes have \(q\not\equiv0\bmod3\), so lower primitivity excludes none and gives \(3\varphi(p)\). This proves (1), and the finite word test returns the actual list rather than merely an upper bound. For \(p=1\) its two genuine entries were already computed explicitly in the two-IHS theorem.

Summing the finite upper bound (1) over a bounded range of \(p\) gives only finitely many true distinct cap slopes of bounded regular homology order. This proves the asserted divergence of the first homology orders along a sequence of pairwise distinct actual caps in this one fibre. It is an obstruction to preserving an entire bounded actual integral first homology profile by indefinitely many different replacements of a single fixed port, not a claim about arbitrary changing ports, arbitrary sources, or nonrational replacements. \(\square\)