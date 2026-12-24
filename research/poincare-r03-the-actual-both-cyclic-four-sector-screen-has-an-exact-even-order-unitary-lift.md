# The actual both-cyclic four-sector screen has an exact even-order unitary lift

Keep the actual two-slope quotient \(G\), the two actual finite cyclic auxiliary groups of orders \(m,n>1\), and the four named exponents \(r,s,t,u\) from the [marked projective screen](poincare-r03-the-actual-both-cyclic-four-sector-residue-has-an-exact-projective-representation-screen.md). Thus \(m,n\) are coprime, \(r+t\) and \(s+u\) are units in the respective cyclic groups, and \(G\) is perfect. Write \(d_x=\gcd(m,r-t)\), \(d_y=\gcd(n,s-u)\). Then:
* \(G\) has a nontrivial \(\mathrm{SO}(3)\) representation exactly when \(d_x,d_y>1\), the same criterion as for \(\mathrm{PSL}_2(\mathbb C)\).
* \(G\) has a nontrivial \(\mathrm{SU}(2)\) representation, or equivalently a nontrivial \(\mathrm{SL}_2(\mathbb C)\) representation, exactly when \(d_x,d_y>1\) and \(mn\) is even.

The assertions characterize these representation targets for the specified common quotient, not for the entire original group. Any nontrivial representation here pulls back to one on the original group, through its actual quotient map. Since \(G\) is perfect those nontrivial images are noncyclic. The absence of these tests does not prove original simple connectivity or \(\mathrm{SU}(2)\)-cyclicity.

## 1. The actual compact projective witness

The necessity of the two gcd conditions follows from the prior \(\mathrm{PSL}_2(\mathbb C)\) calculation. For sufficiency choose prime divisors \(p\mid d_x\), \(q\mid d_y\); the coprimality and the true unit sums give \(p,q\) odd, distinct, and \(r,s\) units modulo \(p,q\). Take two unit quaternions
\[
 U=\cos\alpha+\sin\alpha\,\mathbf v,\qquad
 V=\cos\beta+\sin\beta\,\mathbf w,\qquad
 \alpha=\frac{(p-1)\pi}{2p},\quad \beta=\frac{(q-1)\pi}{2q},
\]
where \(\mathbf v,\mathbf w\) are unit pure imaginary directions with Euclidean inner product \(\cot\alpha\cot\beta\). Since \(\alpha,\beta\) lie in \([\pi/3,\pi/2)\), this inner product is strictly between zero and one and those real directions exist. The scalar part of \(UV\) is then zero by quaternion multiplication, so \((UV)^2=-1\). The images \(\overline U,\overline V\) in \(\mathrm{SO}(3)=\mathrm{SU}(2)/\{\pm1\}\) have exact orders \(p,q\): their rotation numerators \((p-1)/2,(q-1)/2\) are relatively prime to their respective moduli, and \(\overline{UV}\) has exact order two. Define the images of \(x,y\) by taking the \(r\)-inverse and \(s\)-inverse powers of \(\overline U,\overline V\) in their respective cyclic groups. Their orders are still exactly \(p,q\), so the actual order relations \(x^m,y^n\) hold. The differences vanish modulo these new orders by choice, so the genuine sector relation is \((\overline U\overline V)^2=1\). This is a compact witness without an assumption that a geometric triangle with those parameters is spherical.

## 2. The exact central sign of a linear lift

A nontrivial \(\mathrm{SL}_2(\mathbb C)\) representation of \(G\) projects nontrivially, since an image in the scalar center would be abelian and hence trivial. Its projective generator orders \(p>1,q>1\) then satisfy \(p\mid d_x,\ q\mid d_y\), by the exact previous calculation. These particular orders need not be prime. They are nevertheless odd: \(r=t\bmod p\) and \(s=u\bmod q\), and the unit sums give \(\gcd(2r,p)=\gcd(2s,q)=1\). In particular the projective powers \(\overline A^r,\overline B^s\) have full orders \(p,q\) and so cannot be mutual inverses, since their orders are coprime and greater than one. Their product has order exactly two by the actual relation. Consequently for *every* lift \(A^r B^s\) its square is \(-I\): in \(\mathrm{SL}_2(\mathbb C)\) the only matrices with square \(I\) are the two scalar matrices, whose projective classes are trivial.

Write \(A^p=(-I)^{\epsilon_x}\), \(B^q=(-I)^{\epsilon_y}\) for the chosen generator lifts, with \(\epsilon_x,\epsilon_y\in\{0,1\}\). Using the actual named exponents, the linear relator becomes
\[
 A^r B^s A^t B^u
 =(-I)^{\epsilon_x(t-r)/p+\epsilon_y(u-s)/q}(A^r B^s)^2 .
\]
If both \(m,n\) are odd, the genuine order relations \(A^m=B^n=I\) require both lift signs to be positive: \(m/p,n/q\) are odd. The right hand side is then \(-I\), contradiction. Thus \(mn\) must be even.

Conversely take the compact projective witness of §1 and suppose \(m\) is even; then \(n\) is odd by coprimality. Choose the lift \(A\) of its \(x\)-rotation with \(A^p=-I\), which is possible because \(p\) is odd and the two lifts differ by \(-I\). It has exact order \(2p\), which divides \(m\). Choose the actual \(y\)-rotation lift with \(B^q=I\), of exact order \(q\mid n\). The true unit sum \(r+t\) modulo even \(m\) is odd, so \(t-r\) is odd and its quotient by the odd divisor \(p\) remains odd. The displayed sign is therefore negative and cancels \((A^r B^s)^2=-I\). This gives a nontrivial actual \(\mathrm{SU}(2)\) representation. If \(n\) is even instead, use its odd difference quotient and put the negative generator sign on that side. This proves the exact claim even for the larger complex linear target.

Finally, in the original four-sector geometry one can apply the sufficient tests even when the two auxiliary groups are not cyclic, provided their actual abelianizations are finite cyclic of orders \(m,n>1\). Kill their two commutator subgroups in the actual two-slope quotient. The resulting quotient has exactly the same cyclic presentation, with exponents now read in the two genuine abelianizations; the original exterior homology still gives the true coprimality and unit sums. Thus the positive representation tests still pull back and obstruct simple connectivity (and in the even case obstruct \(\mathrm{SU}(2)\)-cyclicity). The converse in this setting concerns only this additional abelianized-sector quotient, not the actual unabelianized one.
