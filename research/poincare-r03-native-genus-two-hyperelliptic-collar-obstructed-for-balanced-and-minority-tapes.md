# Hyperelliptic collar symmetry is obstructed by the actual balanced and one-minority tapes

Use the actual genus-two reciprocal surface and genuine two-level shadows of the [balanced nested atlas, §§1–2](poincare-r03-native-all-hit-nested-sign-switches-and-balanced-three-block-shadow.md), and respectively the [one-minority atlas, §3](poincare-r03-native-all-hit-signed-height-walk-and-monochrome-shadow-obstruction.md). Let \(\iota\) denote the ordinary genus-two hyperelliptic outer automorphism in these actual surface markings. For either family the oriented shadow is not sent to its inverse conjugacy class. For the balanced tape at every \(p\ge1\), and the one-minority tape with \(n\ge5\), it is not sent to its forward conjugacy class either. Thus no homeomorphism in this hyperelliptic outer class can preserve the knot **inside its actual reciprocal product collar**, even up to an unmarked isotopy in that collar, in these latter cases. The one-minority \(n=4\) forward conjugacy classes do match; that is not a knot isotopy or a symmetry. There is no claim against a homeomorphism that carries the knot out of this collar or changes these surface markings.

## 1. Degree two excludes orientation reversal

The actual nonzero degree-two classes of both tape families are computed in the [marked lower-central calculation, §4](poincare-r03-native-eight-hit-actual-interleaved-groups-and-degree-two-simple-shadow-obstruction.md). The hyperelliptic automorphism acts by \(-I\) on surface homology and hence by \(+I\) on \(\Lambda^2H_1(S;\mathbb Z)/\langle\Omega\rangle\), the actual class-two commutator quotient. This quotient is torsion-free since the surface bivector \(\Omega\) is primitive. Conjugation does not change the class of a word of zero homology, while taking the inverse negates it. This excludes orientation reversal on either actual product-collar knot.

## 2. An exact degree-three calculation excludes the forward balanced class

Use the actual marked presentation \(R=[x,r][t,u]=1\) and the balanced tape
\[
 J=x^p u(x^{-1}u)^p w^{p+1},\qquad w=tu^{-1}t^{-1},\quad p\ge1 .
\]
Put \(c=[x,r]=[t,u]^{-1}\) on the actual surface. An exact representative of the hyperelliptic outer marking on the first handle \((x,r)\) is simultaneous inversion followed by conjugation by \(xr\); on the second handle \((t,u)\) it is simultaneous inversion followed by conjugation by \([t,u]^{-1}tu\). Both fix their own exact boundary commutator. The first squares to conjugation by \(c\), and the second to the same conjugation in the surface group: plain conjugation by \(tu\) after inversion squares to conjugation by \([t,u]\), and the additional exact boundary conjugation reverses this square.

For clarity this is the actual hyperelliptic marking, not just a linear homology test. The marked surface presentation identifies the two actual handle markings with the ordinary two handles by Dehn–Nielsen–Baer. In the standard two-handle hyperelliptic half-turn the separating rim is invariant and its basepoint moves through a half of that rim. Transport along that common half-rim gives the boundary-fixed based action on both punctured tori. Its square is the same full-rim conjugation on both, taken as \(c\) by choosing the half-rim direction. On either punctured torus the outer action is the usual inversion on homology; a based lift fixing the exact boundary differs from the stated lift only by conjugation by a power of the boundary (the boundary commutator is root-free). The required square fixes that integer. This recovers precisely the two stated actions. For the degree-three calculation use these formulas on the four free generators before imposing \(R\).

Work in the noncommutative rational series truncated after degree three, with \(x=e^X,r=e^R,t=e^T,u=e^U\); the capital \(R\) in monomials denotes \(\log r\), not the surface relator. Write \([A,B]=AB-BA\) for the Lie bracket. For the balanced tape put \(m=p+1\), \(C=p(p+1)/2\) and
\[
                        \log J=V+W+O(4),\qquad
 V=C[X,U]+m[U,T],\quad \deg W=3 .
\]
The stated \(V\) is the exact class-two calculation. For the needed degree-three coefficients factor \(J=A B\), where
\[
       A=x^p u(x^{-1}u)^p u^{-m},\qquad B=u^m w^m .
\]
Both factors are homologically zero, so their logs add through degree three. Thus \(W\) contains no mixed \(X,T,U\) terms and no \(R\)-terms. Its \(XXU\) coefficient is
\[
                         W_{XXU}=\tfrac12\sum_{j=0}^{p}j^2 .
\]
Indeed the terms with exactly one \(U\) at the end of that tensor monomial use one of the \(p+1\) positive \(u\)'s with \(x\)-prefix \(x^j\), \(0\le j\le p\), and the constant term of all \(x\)-powers after that \(U\). The final \(u^{-m}\) has trivial \(x\)-prefix and contributes zero there. The coefficient in \(\log A\) equals that in \(A\) at this degree because its degree-one component is zero.

The based involution formulas have expansions
\[
 \iota(X)=-X+[X,R]+O(3),\quad
 \iota(U)=-U+[U,T]+O(3),\quad
 \iota(T)=-T+[T,U]+O(3).
\]
The additional conjugation by the boundary in the second block starts in degree two and changes only the degree-three terms of individual letters, irrelevant in substituting into \(V\). Hence the degree-three part \(D\) of \(\log(\iota(J)J^{-1})\) is
\[
                  -C[[X,R],U]-C[X,[U,T]]+m[T+U,[U,T]]-2W .
\]
In particular its \(XXR\), \(TXU\), \(XTU\) and \(XXU\) coefficients are respectively \(0,0,C,-\sum_{j=0}^p j^2\).

If \(\iota(J)\) were conjugate to \(J\) on the actual marked surface, let \(a\) be the degree-one value of a free lift of a conjugator. Then
\[
                        D=[a,V]+[b,\Omega]
\]
for some \(b\in H_1(S;\mathbb Q)\), with \(\Omega=[X,R]+[T,U]\). To justify the only possible relator term, take the free-group difference from the purported conjugation. It lies in the normal closure of the actual surface relator, whose log starts with \(\Omega\). Modulo degree four its conjugates add (each starts in degree two). Their total exponent is zero because the difference has zero degree two; their common cubic relator term therefore cancels, leaving only brackets of a degree-one term with \(\Omega\). This argument uses the one actual marked presentation, not a presumed rigid identification of higher graded quotients.

Compare the four indicated tensor coefficients. The \(XXR\) coefficient forces \(b_X=0\). The \(TXU\) coefficient then forces \(a_T=0\) (its only remaining possible contribution is \(C[T,[X,U]]\)). The \(XTU\) coefficient gives \(-m a_X=C\). The \(XXU\) coefficient gives \(Ca_X=-\sum_{j=0}^p j^2\). These would require
\[
              \sum_{j=0}^p j^2=C^2/m,
\]
but the left side exceeds the right by \(p(p+1)(p+2)/12>0\). Thus the actual balanced free class is not preserved. In particular this is an exact symbolic test at every \(p\), not an extrapolation from the first few marked words.

## 3. The forward one-minority class is an exact punctured-torus cyclic-word test

In this family the actual support is a once-holed torus, with \(b=[y^{-1},t]\) its actual oriented boundary choice and \(J=b^a yby^{-1}\), where \(a=n-3\ge1\). The hyperelliptic preserves this actual separating support up to isotopy, restricts to \(-I\) on it, and on the free group in the basis \((y^{-1},t)\) one can use simultaneous inversion followed by conjugation by \(y^{-1}t\). Its outer marking follows from the punctured-torus marking theorem. It fixes \(b\) and sends \(y\) to \(y^{-1}b^{-1}\). Thus the forward image is \(J'=b^a y^{-1}by\) up to conjugacy in the support.

Write \(T=t y t^{-1}\), so \(b=y^{-1}T\) here. In the free support group a cyclic word for \(J\) is
\[
              (y^{-1}T)^{a-1}y^{-1}t y^2 t^{-1} y^{-1},
\]
and a cyclic word for \(J'\) is
\[
                          t y^2t^{-1}(y^{-1}T)^{a-1}y^{-2}.
\]
They are reduced cyclic words, of length \(4a+2\), and therefore neither is a power of the peripheral commutator, whose nonzero powers have cyclic lengths divisible by four. Each displayed cyclic word has one positive double run \(y^2\). After that run and the next \(t^{-1}\), the first word has \(y^{-2}\) across the end-to-start join. If \(a\ge2\), the second instead has \(y^{-1}t\). Thus they cannot be cyclic rotations of one another. If \(a=1\), the displayed cyclic tapes do match by rotating and conjugating: this is the stated forward free-class exception at \(n=4\).

Since the actual support is a separating once-holed torus, the surface group is the amalgam of its group and the other punctured-torus group across its literal peripheral cyclic subgroup. Two nonperipheral elements of the first factor can be conjugate in the whole group only if conjugate inside that factor: any reduced conjugating path leaving its vertex would make the element fix an incident edge, hence be conjugate into the peripheral subgroup. Thus the free-support obstruction is the actual surface conjugacy obstruction. Together with §1 this proves the limited collar-symmetry claim, without invoking a meridian replacement, a closed ambient involution, or recognition of the original manifold.