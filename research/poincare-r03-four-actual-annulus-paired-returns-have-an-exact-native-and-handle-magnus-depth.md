# Four actual annulus-paired returns have an exact native and handle Magnus depth

Take the actual four-contact AA row of the [native support roster](poincare-r03-four-actual-bounding-pair-contacts-have-an-exact-native-support-roster.md), in the genuine genus-three sole-joining separating-cap bounding-pair chart. Thus the actual two return ribbons are pants and each has a genuine inner annulus joining its monogons. The formula below uses both page markings in the **original** handlebody, not the abstract free group of the opposite mixed piece. It does not force AA or assert anything about an arbitrary closed restoration.

## 1. The two true native page words and the joining variable

Use the genuine signed return words of the roster: the \(+\) page returns are \(x,yx^{-1}y^{-1}\), and the \(-\) page returns are \(u,vu^{-1}v^{-1}\). These are the actual first-return and inner-annulus paths based through each page's sole scar. After cutting the old joining co-core \(a\), the original bank is the connected true \(V_A\), of free group \(F=\pi_1(V_A)\). Choose an access in that bank between the two true scars and a basepoint at the first one. Restore the old joining handle to get \(F*\langle t\rangle\), where \(t\) compares the handle access to the chosen path in \(V_A\). Orient the access so the opposite scar uses conjugation by \(t\). Both of its loops \(u,v\) receive the **same** conjugation: their inner-annulus paths stay on that page, and only their common base access uses the old joining handle. This is the physical access of the [original annular computation](poincare-r03-four-actual-annular-contacts-read-exact-old-magnus-depth-from-two-native-cores.md), now with both signed AA paths kept.

Use lower-case letters also for their actual images in \(F\), and put \(u'=tut^{-1}\), \(v'=tvt^{-1}\). Up to the based choice for the old oriented seam \(c_2\), its original word, and its native retraction \(W_0\) obtained by \(t\mapsto 1\), are
\[
 W=xu' yx^{-1}y^{-1}v'u'^{-1}v'^{-1},\qquad
 W_0=xu yx^{-1}y^{-1}vu^{-1}v^{-1}.
\]
Here \(W_0\) is an algebraic native reference word, not a claim about another physical curve. Set \(P=[x,y]\), \(Q=[u,v]\), and \(Q'=tQt^{-1}\), with group commutators \([g,h]=ghg^{-1}h^{-1}\). Then the **exact** factorization is
\[
 W=[x,u']\,(u'Pu'^{-1})\,Q',\qquad W_0=[x,u]\,(uPu^{-1})\,Q.
\]
Indeed \(x^{-1}P=yx^{-1}y^{-1}\) and \(u'^{-1}Q'=v'u'^{-1}v'^{-1}\), so the intermediate terms cancel in the displayed order.

## 2. Exact degree and noncanceling first term

In an actual free basis of \(F\), use integral noncommutative Magnus variables, and give the original \(t\) the additional variable \(T\). Write \(\nu(g)\) for the first positive degree of \(\mathcal M(g)-1\), with \(\nu(1)=\infty\). The standard free group identification with the lower central filtration and the tensor algebra is [Fox's theorem as in Satoh, Theorem 7.3(1), physical p. 28](https://arxiv.org/pdf/1204.0876#page=28). Use \([B,C]=BC-CB\) in the tensor algebra.

Suppose \(x,u\ne1\), put \(j=\nu(x)\), \(k=\nu(u)\), \(q=\nu(Q)\), and let \(X,U\) be the first homogeneous terms of \(x,u\). The first \(T\)-containing degree of \(\mathcal M(W)\) is exactly
\[
 d=1+\min(j+k,q).
\]
Its term of degree \(d\) involving \(T\) is the sum of \([X,[T,U]]\) if \(j+k=d-1\) and \([T,Q_q]\) if \(q=d-1\), where \(Q_q\) is the first term of \(Q\) and the second summand is absent if \(Q=1\). The exact original depth is therefore
\[
               \nu(c_2)=\min\{\nu(W_0),\,1+\min(j+k,q)\}.
\]
If the two depths are equal, the leading terms add; one has no \(T\), and the other has a \(T\) in every monomial. For completeness, if \(x=1\) the original word is \(Q'\) exactly, and if \(u=1\) it is \(P\) exactly, so these exceptions are read directly.

To check the formula, the first difference of the series for \(u'\) and \(u\) is \([T,U]\) in degree \(k+1\), by multiplying by \(1+T\) and \((1+T)^{-1}\). In the commutator factor \([x,u']\), a changed term has to include a positive-degree term of \(x\); its first possible degree is \(j+k+1\), where the difference is exactly \([X,[T,U]]\). This follows by expanding a commutator in the two augmentation coordinates: its degree-two terms are the two ordered products with opposite signs, and every higher monomial uses both coordinates and at least one extra positive-degree factor. The change in \(u'Pu'^{-1}\) has degree at least \(k+1+\nu(P)\), since conjugating the constant term has no effect. As \(\nu(P)\ge j+1\) (or \(P=1\)), this is strictly above \(j+k+1\). The \(Q'\) difference begins with \([T,Q_q]\) in degree \(q+1\) when \(Q\ne1\). All three factors have constant term one, so multiplying the factors adds exactly the listed contributions in the earliest candidate degree. Also setting \(T=0\) is exactly the native retraction; the difference contains no \(T\)-free monomial.

It remains to prove noncancellation in degree \(d\), including a tie. Consider just the monomials starting in \(T\), and delete that initial \(T\). The two candidate polynomials yield \(-UX\) and \(Q_q\), respectively. If only one is present it is nonzero, using the tensor algebra's monomial basis or its no-zero-divisor property. On a tie, \(Q_q\) is primitive in the tensor Hopf algebra over \(\mathbb Q\), as a homogeneous free Lie element; so are \(U,X\). But \(UX\) is **not** primitive: its extra coproduct is \(U\otimes X+X\otimes U\). If \(j\ne k\), its two summands are in different bidegrees. If \(j=k\) and they are linearly independent, evaluate on a linear functional taking \(U\) to one and \(X\) to zero in the first factor; if dependent, the extra coproduct is a nonzero scalar multiple of \(2U\otimes U\). Thus \(Q_q-UX\ne0\). This proves \(d\) is the first such degree and justifies taking the minimum with the native degree.

In particular take \(X,Y,U,V\) to be the four degree-one forms, which may vanish. The actual degree-two form is
\[
                  D=[X,Y]+[X,U]+[U,V].
\]
If \(D\ne0\) the original depth is exactly two. If \(D=0\) but \(X\) and \(U\) are nonzero, then \(j=k=1\), the native degree is at least three, and \(d=3\) since \(q\ge2\). The original depth is then **exactly three**. This includes two full-rank page projections, but makes no depth-three claim from the AA topology alone if one of the degree-one guards fails.
