# The actual planar mechanical-gap Seifert test needs only its shortest gap to be positive

Supply the genuine nonprimitive coherent planar annular cut with actual \(p,k,r\), actual topology and precisely the markings of the [small-inverse-residue two-cone theorem](poincare-r03-a-genuine-planar-small-inverse-residue-forces-a-two-cone-seifert-layer-and-an-exact-finite-filling-roster.md). For either sign of the true inverse successor take \(q\in\{1,\ldots,p-1\}\) with \(q\equiv\pm r^{-1}\pmod p\) and let \(b,t\) be the actual integer Euclidean remainder and quotient
\[
                kq=b+tp,\qquad 0<b<p,\quad 0\le t\le k-1.
\]
The remainder is nonzero since \(k,q\) are units modulo \(p\). The genuine nonprimitive constraint \(r\not\equiv\pm k\pmod p\) ensures \(b\ne1,p-1\). If \(t\) is a unit modulo \(k\), let \(c\in\{1,\ldots,k-1\}\) be its inverse. Then the following weaker sufficient condition already gives **every conclusion** of the actual small-inverse-residue theorem:
\[
                        \boxed{\quad \gcd(t,k)=1,\qquad p>b(k-c).\quad}
\]
In particular the real \(S\) is a genuine disk-base two-cone Seifert layer of orders \(k,b\), with the exact actual finite/rank-one degree-one filling roster there. For each actual \(p,k,r\), at most one of the two signs can satisfy this displayed condition. The criterion does not assert that an arithmetic row is realized by a chart, or that failure proves the actual exterior non-Seifert.

## 1. Exact improvement of the genuine gap computation

The earlier small-inverse-residue theorem assumed \(p>(k-1)b\), using that uniform bound to order the \(k\) marked addresses. Retain the actual cyclic gap argument but only assume the new bound. Since \(t\) is a unit, \(\gcd(k,b)=\gcd(k,tp)=1\), and \(b\ge2\) by the genuine nonprimitive assumption above. As in that proof, set \(\ell_m=cm\bmod k\), taken in \(\{0,\ldots,k-1\}\), with \(\ell_k=0\), and consider the integer addresses
\[
                    A_m=\frac{mp+b\ell_m}{k},\quad 0\le m\le k .
\]
These are integers because \(t\ell_m\equiv m\pmod k\) and \(b+tp=kq\); for each \(m<k\), \(A_m\equiv\ell_m q\pmod p\). Since \(\ell_m\) runs through all \(k\) actual marked block labels, these are exactly the possible addresses modulo \(p\); it remains to order them as actual representatives, not to assume their order.

But their signed consecutive differences, including the last one, are exactly
\[
 A_{m+1}-A_m=D-b+b e_m,\qquad
 D=(p+bc)/k,\qquad
 e_m=1-\left(\lfloor (m+1)c/k\rfloor-\lfloor mc/k\rfloor\right)\in\{0,1\}.
\]
The shortest difference \(D-b=(p-b(k-c))/k\) is now strictly positive by the displayed improved hypothesis. All the differences are therefore positive integers, and \(A_0=0,\ A_k=p\). This proves directly that these actual representatives lie in their required order in \([0,p)\), including the last gap. No old estimate involving \(p>(k-1)b\) is needed.

The remainder of the genuine proof is unchanged: the actual relator becomes the primitive positive Christoffel word in \(X=x^b,w=x^{D-b}f\), with exponent counts \(k-c,k\). The actual Tietze amalgam gives the infinite centre of degree \(kb\). Waldhausen's exact bounded theorem, applied to the genuine irreducible exterior with infinite first homology, gives its actual orientable disk-base two-cone Seifert structure. The genuine cyclic lens slope is a section and its actual regular fibre degree is \(kb\). The proof of the exact finite/rank-one roster uses only these true marks, the genuine primitive Floer-simple fibre, and the genuine relative genus-two splitting. Thus all those conclusions apply under the new hypothesis.

## 2. The two signs cannot both pass

For the opposite inverse successor \(q'=p-q\), its remainder and quotient are exactly \(b'=p-b\), \(t'=k-t-1\), because the remainders are nonzero. If both sides passed they would have \(t,t'\) units and inverses \(c,c'\) in the stated positive ranges. Neither \(k-c\) nor \(k-c'\) can be one: for example \(c=k-1\) would give \(t=k-1\) and therefore \(t'=0\), contradicting the other unit requirement. Thus both \(k-c,k-c'\ge2\), and the respective strict gap inequalities would imply \(2b<p\) and \(2(p-b)<p\), an impossibility. This also handles \(k=2\) directly: in that case a valid \(t=1\) has \(c=1\), the gap condition is \(p>b\), and the other sign has \(t'=0\). The case \(b=1\) or \(p-1\) was genuinely excluded by \(r\not\equiv\pm k\), so no false cone of order one appears.

The original small-residue condition implies this new one because \(1\le c\le k-1\). Likewise any supplied no-wrap inverse step \(q_0\in(0,p/2)\) with \((k-1)q_0<p\) enters this arithmetic condition after the correct sign choice: \(kq_0\ne p\) by \(\gcd(k,p)=1\). If \(kq_0<p\), take \(q=p-q_0\), \(b=p-kq_0\), \(t=c=k-1\); then the shortest-gap inequality is simply \(p>b\). If \(kq_0>p\), use \(q=q_0\), \(b=kq_0-p<q_0\), \(t=c=1\); then \(b(k-1)<q_0(k-1)<p\). This is an algebraic inclusion of the given no-wrap rows, not a replacement for their independent physical topology proof.

For a strict arithmetic illustration, if the actual nonprimitive row \((p,k,r)=(11,5,9)\) is supplied, its marked \(q=5\) gives \(b=3,t=2,c=3\). Here the old sufficient bound \((k-1)b=12<11\) fails, and the inverse step itself wraps since \((k-1)q=20>11\). But the actual shortest gap test gives \(b(k-c)=6<11\), so the sharpened theorem identifies this supplied cut as a genuine disk-base \(5,3\) Seifert layer. This illustrates a genuine strictly weaker arithmetic hypothesis, without claiming that this particular diagram occurs.