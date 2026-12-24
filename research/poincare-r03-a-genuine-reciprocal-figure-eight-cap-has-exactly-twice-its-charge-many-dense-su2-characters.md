# A genuine reciprocal figure-eight cap has exactly twice its charge many dense SU(2) characters

Let \(N\) be the actual figure-eight knot exterior in the known \(S^3\), with true meridian \(\mu\) and preferred longitude \(\lambda\). Its actual integral-homology-sphere filling \(N(\mu+j\lambda)\) has exactly \(2|j|\) irreducible \(SU(2)\) characters, all dense and all distinguished by the eigenangle of the genuine \(\lambda\). The count includes zero at \(j=0\). In particular when \(N\) is used as the actual longitude lower cap of the two-contact zero target, and its two true Weyl slopes are \(\mu+j\lambda\) and \(\mu+(j\pm4)\lambda\), the full honest restriction roster consists of \(2|j|+2|j\pm4|\) distinct dense lower characters, with one genuine extension circle over each. No claim is made here about a representation killing the original inverse surgery core.

## 1. Count the real simultaneous peripheral pairs

Use the true actual eigenline relation (1) of the [figure-eight longitude theorem](poincare-r03-every-irreducible-actual-homology-sphere-figure-eight-cap-has-infinite-order-longitude.md#1-verify-the-eigenvalue-relation-without-division-by-a-potentially-vanishing-term). Its \(M,L\) are simultaneous eigenvalues of the actual \(\mu,\lambda\) on one line. An irreducible filling character has \(L\ne\pm1\) by that theorem. Choose the unique eigenline with \(L=e^{i\beta}\), \(0<\beta<\pi\), and then \(M=e^{-ij\beta}\) is prescribed by the actual surgery relation. Set \(x=M^2+M^{-2}=2\cos(2j\beta)\). The exact identity becomes
\[
      2\cos\beta=x^2-x-4,\qquad
      x=\frac{1-v(\beta)}2,\quad v(\beta)=\sqrt{17+8\cos\beta}.
\]
The plus root is \(>2\) for \(\beta<\pi\) and is impossible. Thus \(-2<x<-1\). Define \(\theta(\beta)=\arccos((1-v(\beta))/4)\), decreasing from \(\pi\) to \(2\pi/3\). The two alternatives for the true angle congruence are \(2|j|\beta-\theta(\beta)\in2\pi\mathbb Z\) and \(2|j|\beta+\theta(\beta)\in2\pi\mathbb Z\). They do not coincide in this open interval. An exact derivative check gives
\[
   |\theta'(\beta)|^2
   = \frac{(v+5)(v-3)}{4v^2}
   \le \frac15.
\]
Indeed \(1-((1-v)/4)^2=(v+3)(5-v)/16\) and \(\sin^2\beta=(5-v)(5+v)(v-3)(v+3)/64\), and the displayed quotient is increasing for \(3<v<5\). For \(j\ne0\) both congruence functions are strictly increasing. The minus function ranges over \((-\pi,2\pi|j|-2\pi/3)\), meeting exactly the \(|j|\) multiples from \(0\) to \(2\pi(|j|-1)\). The plus function ranges over \((\pi,2\pi|j|+2\pi/3)\), meeting exactly the \(|j|\) multiples from \(2\pi\) to \(2\pi|j|\). This proves there are exactly \(2|j|\) candidate eigenpairs before realizability is checked.

## 2. Every counted pair is genuinely unitary, with exactly one character

Use the literal Mathews triangular presentation, meridian eigenline and longitude equations of the cited theorem (primary PDF pp. 2–3 therein). Put \(u=M^2,\ A=L+u,\ B=(u-1)(1-L),\ P=u^2+1-3u\). At any just counted pair the symmetric identity implies \(u B^2+PAB-PA^2=0\). If \(A=0\), this forces \(B=0\); since then \(L=-u\), \(B=(u-1)(1+u)\) vanishes only for \(u=\pm1\), contrary to \(-2<x<-1\). Thus set \(Z=B/A\). It satisfies the exact monic Riley equation
\[
                        Z^2+(x-3)Z+(3-x)=0 .
\]
For \(C=3-x\in(4,5)\), both roots \((C\pm\sqrt{C(C-4)})/2\) are real and satisfy \(0<Z<C-1=2-x\): for the upper bound, \(\sqrt{C(C-4)}<C-2\). Since \(M=e^{i\alpha}\) with \(\alpha=-j\beta\), \(2-x=4\sin^2\alpha\) and the sine is nonzero.

To realize the actual unitary character, choose two unit imaginary quaternion axes \(e_1,e_2\) with dot product
\[
                         e_1\cdot e_2=1-\frac{Z}{2\sin^2\alpha}\in(-1,1).
\]
The two unit quaternions \(\cos\alpha+e_i\sin\alpha\) have the prescribed common meridian eigenvalue \(M\), are noncommuting, and their first times the inverse of their second has trace \(2-Z\). In the common triangular form used by Mathews an immediate multiplication gives \(\operatorname{tr}(\rho(a)\rho(b)^{-1})=2-Z\). Hence the chosen pair has exactly the specified triangular parameter \(Z\): choose the actual \(M\)-line of the first and \(M^{-1}\)-line of the second, and rescale the first off-diagonal entry to one. These lines are distinct and the rescaling is possible because there is no shared eigenline. This actual pair satisfies the group relation by the Riley equation from that source. Its actual preferred-longitude eigenvalue on the same first line is precisely the specified \(L\): the source's true linear longitude equation is \((u-1+Z)L=(u-1)-Zu\), whose coefficient is nonzero since \(Z\) is real and \(u\) is not real. The actual surgery word is killed since \(ML^j=1\) on that line and its inverse on the other commuting eigenline. Thus an actual irreducible unitary filling character realizes every candidate.

Conversely the parameters \(M,L,Z=B/A\) determine a single triangular conjugacy class of the actual two meridians. Two irreducible unitary pairs conjugate in \(SL_2(\mathbb C)\) are conjugate in \(SU(2)\): the positive factor of an intertwiner commutes with the unitary pair and is scalar by irreducibility, or equivalently its polar unitary factor is also an intertwiner. The unique chosen positive longitude eigenangle avoids counting inverse eigenlines twice. This proves the exact count. For \(j=0\) the actual meridional filling is the known \(S^3\). For \(j\ne0\) density follows from the actual non-torsion longitude theorem. Finally the two genuine Weyl cap slopes differ by \(4\lambda\) up to sign, so their irreducible restrictions are disjoint by non-torsion; the [actual two-cap restriction calculation](poincare-r03-the-actual-longitude-zero-target-has-two-marked-lower-su2-cap-registers.md) supplies exactly one honest extension circle per such character. These are genuine restriction fibres, not a statement about isolated components of the whole interior character space.