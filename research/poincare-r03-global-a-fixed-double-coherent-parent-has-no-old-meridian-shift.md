# A fixed double-coherent parent has no old meridian shift

Fix the true three-cusped doubly drilled reciprocal parent from an actual residual original \(M=X_2(\mu,m_A,m_B)\) with trivial fundamental group. Keep all three slope lines: \(\mu_n=\mu+nc\) on the old torus, and \(m_{i,k}=U_{i1}+k(U_{i1}-U_{i2})\), \(k\ge1\), on each actual bank torus. Then **every integral homology sphere on these three lines has \(n=0\)**, whether or not the varying pair of new fillings produces another strongly irreducible reciprocal chart. On the fixed old filling its remaining two lines have an exact signed bilinear determinant. Except in the one degenerate case specified below, there are finitely many integral homology-sphere pairs. The degenerate case has an exact linear equation, not a claimed finite topological roster.

## 1. Three true slopes and the determinant

Use [the actual three-core linking matrix](poincare-r03-global-two-actual-coherent-primitive-banks-have-a-marked-three-core-linking-matrix.md), §§1–2, in this same original homology sphere. Its returning bank orders \(p,q\) are odd and at least five by the actual coherent primitive theorem. Put \(\eta_i=U_{i1}-U_{i2}\) and write \(m_A=m_{A,k_{A0}}\), \(m_B=m_{B,k_{B0}}\). In the true meridian basis of \(H_1(X_2)\) there are signs \(e,\delta,f_A,f_B\) and actual integers \(r_A,r_B\) such that
\[
      c=\delta p q\mu+e\lambda_o,\qquad
      \eta_i=r_i m_i+f_i\lambda_i .
\]
The three preferred longitude classes have the actual symmetric linking vectors of that theorem. Set
\[
 a=e\delta f_A d_A^2,\qquad b=e\delta f_B d_B^2,\qquad
 D=r_A r_B-ab,
 \qquad d_A,d_B\in\{1,3\}.
\]
Thus \(r_A p=2+a q\), \(r_B q=2+b p\), and \(ab=f_A f_B\ell_{AB}^{\,2}\). In particular
\[
                    D=\frac{4+2a q+2b p}{p q}.
\]
This is an integer, and is a multiple of four: the numerator is a multiple of four since \(p,q,a,b\) are odd, and the denominator is odd. Also \(|D|\le 4/(p q)+2|a|/p+2|b|/q\le 4/25+36/5<8\), so \(D\in\{-4,0,4\}\).

Write \(x=k_A-k_{A0}\), \(y=k_B-k_{B0}\) and \(p'=p+2x\), \(q'=q+2y\). These are positive odd integers at least three. Fill the three genuine tori independently, killing precisely the three indicated meridian vectors in \(H_1(X_2)\), by the usual solid-torus Mayer–Vietoris elimination. Use columns in the reference order \(\mu,m_A,m_B\), which has determinant \(1\) at the reference. With \(n=0\), quotient by \(\mu\) first and use the two genuine longitude vectors to obtain the determinant
\[
                        t_0=1+r_A x+r_B y+Dxy.
\]
The coefficient of \(n\) in the full determinant is \(\det(c,m_A+x\eta_A,m_B+y\eta_B)=\delta p' q'\). Indeed after the same literal \(c\)-fill, the true map to \(H_1(X_2(c))=\mathbb Z a_A\oplus\mathbb Z a_B\) sends the two new slopes to \(\varepsilon_A p'a_A,\varepsilon_B q'a_B\), while \(c\) has the nonzero \(\mu\)-coordinate \(\delta p q\) in the reference basis. This determines the coefficient with its sign: the determinant with first column \(c\) factors through the indicated rank two quotient, and the ratio to its value at \(x=y=0\) is \(p'q'/(pq)\). No old longitude is redefined at a varying filling.

Now substituting the two equations for \(r_A,r_B\) gives the exact full determinant \(t\):
\[
                    t=\left(\delta n+\frac D4\right)p' q'
                                   -\frac{a q'+b p'}2 .
\]
For example this identity follows upon expanding \(p'q'/pq+a x q'/p+b y p'/q\) for \(t_0\). The closed filling is an integral homology sphere precisely when \(t=1\) or \(-1\).

## 2. Old shift zero, complete finite factorization away from the degeneracy

If \(p'=3\) and \(|a|=9\), reducing
\[
                   4t=(4\delta n+D)p'q'-2a q'-2b p'
\]
modulo three contradicts \(t=\pm1\). Thus \(p'\ge5\) whenever \(|a|=9\); symmetrically \(q'\ge5\) whenever \(|b|=9\). This check is essential because a varying line may contain an order-three cap even though neither reference cap has that order.

If \(a,b\) have opposite signs, then
\[
          \left|\frac D4\right|
             =\left|\frac1{pq}+\frac{a}{2p}+\frac{b}{2q}\right|
             \le\frac1{25}+\frac9{10}<1.
\]
The integer \(D/4\) is therefore zero. With \(t=\pm1\), the determinant now gives
\[
                   \delta n+\frac D4
                    =\frac{t}{p'q'}+\frac{a}{2p'}+\frac{b}{2q'}.
\]
If either coefficient has magnitude nine, the last two terms, of opposite signs, sum in absolute value to at most \(9/10\), and \(1/(p'q')\le1/15\). If both coefficients have magnitude one, the same bound is instead \(1/6\) for their sum and \(1/9\) for the first term. In either case the displayed number has absolute value strictly less than one, and hence \(n=0\).

If \(a,b\) have the same sign \(s\), the expression for \(D/4\) has sign \(s\) and is nonzero: the magnitude of the sum of its last two terms is at least \(1/(2p)+1/(2q)>1/(pq)\). Together with the range of \(D\), this gives \(D/4=s\). For the varying determinant the right side of the last display still has sign \(s\), since \((|a|q'+|b|p')/2\ge3>|t|\). Its absolute value is at most \(9/10+9/10+1/9<2\), using the modulus-three guard on each magnitude-nine term (a magnitude-one term is at most \(1/6\)). Being an integer with this sign and magnitude, it is exactly \(s\), and again \(n=0\).

For \(D\ne0\), put \(A=|a|\), \(B=|b|\). The exact fixed-old homology-sphere equation factors into positive odd integers:
\[
                         (2p'-A)(2q'-B)=AB+4s t.
\]
Positivity follows from the modulus-three guard and \(p',q'\ge3\). This gives the finite complete homology-sphere roster for the fixed chart, discarding any factor that does not yield positive odd \(p',q'\ge3\): both \(A,B=1\) have no solutions; \((A,B)=(9,1)\) gives only \((p',q')=(5,7),(5,3)\), with the opposite ordering for \((1,9)\); \((A,B)=(9,9)\) gives
\[
                          (5,47),(7,13),(13,7),(47,5),(5,43),(43,5).
\]
The last list comes from factor pairs of \(85\) or \(77\); factors \(7,11\) of \(77\) give even \(p',q'\) and are inadmissible. This is a first-homology calculation about one fixed marked parent, not the assertion that any nonreference filling has trivial fundamental group.

For \(D=0\), the sign comparison above shows that \(a,b\) have opposite signs, and the complete actual homology-sphere equation is
\[
                              a q'+b p'=-2t,\qquad t\in\{1,-1\}.
\]
In particular the magnitudes \(9,9\) cannot occur in this case, since the left side would be divisible by nine. The other cases give the two parallel lines \(p'-q'=\pm2\), or \(q'-9p'=\pm2\) and its swapped order. These are equations for homology spheres, not existence or uniqueness of simply connected fillings along their infinitely many integral solutions. No hyperbolicity of the actual old-first \(X_2(\mu)\) is asserted.
