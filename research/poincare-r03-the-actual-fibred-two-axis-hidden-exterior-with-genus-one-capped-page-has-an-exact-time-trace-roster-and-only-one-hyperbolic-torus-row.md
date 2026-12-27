# The actual fibred two-axis hidden exterior with genus-one capped page has an exact time-trace roster and only one hyperbolic torus row

**R629 — necessary integral trace classification from the true time-cover relation.** Retain the actual simultaneous fibering and marked page-cover geometry in [the genuine paired fibering theorem](poincare-r03-the-actual-two-axis-hidden-exteriors-fibre-together-and-their-genuine-page-cover-has-equal-boundary-windings-and-cyclic-full-inertia.md). Thus \(q,r>1,\ N=|U|=qr\), the true cyclic fiber deck subgroup \(V\) has order \(r\), the time quotient is \(C_q\), and both actual boundary windings \(d_a,d_b\) are coprime and satisfy
\[
 m=d_a d_b|\det(I-A_0)|,\qquad
 |\det(I-A_0^q)|=|\det(I-A_0)|>0,
 \qquad \gcd(m,N)=1 .
\]
Suppose the actual **lower** capped page \(\overline F\) has genus one, so its true orientation-preserving capped monodromy matrix is \(A_0\in\operatorname{SL}_2(\mathbb Z)\). Put \(T=\operatorname{tr} A_0\). Then its trace and actual base time degree must lie in exactly the following necessary list (which is exhaustive for the displayed trace determinant equality with \(q>1\)):
\[
\begin{array}{c|c|c}
T & \text{condition on }q & m/(d_a d_b)\\ \hline
-2 & q \text{ odd}&4\\
-1 & 3\nmid q&3\\
0 & q\text{ odd}&2\\
1 & \gcd(q,6)=1&1\\
-3 & q=2&5
\end{array}
\]
In particular if the capped torus monodromy is hyperbolic as a torus matrix (\(|T|>2\)), then \(T=-3,\ q=2,\ m=5d_a d_b\). In this row the actual two axis windings are both odd, the true full abelian deck group has
\[
 U\cong C_2\oplus C_r,\qquad r\ \text{even},\qquad 5\nmid N,
\]
and its actual inertia orders \(a_x,a_y\) satisfy \(\gcd(a_x,a_y)=2\). If \(m=1\) instead, a genus-one lower page requires \(d_a=d_b=1,\ T=1\), its capped monodromy has exact order six on integral first homology, and \(\gcd(q,6)=1\).

The word “hyperbolic” in the singled-out torus-matrix row refers to its eigenvalues, not directly to the geometry or pseudo-Anosov condition of the actual punctured page return. Neither occurrence of any line in genuine hidden geometry nor existence of the supplied fibration is asserted.

## 1. Exact classification of the matrix determinant identity

Since \(A_0\) is an integral determinant-one \(2\times2\) matrix, its characteristic polynomial is \(z^2-Tz+1\), and \(\det(I-A_0)=2-T\). Let \(T_q=\operatorname{tr}(A_0^q)\). It is the sum of the \(q\)-th powers of the two eigenvalues counted with algebraic multiplicity, so this remains true for a nondiagonalizable repeated eigenvalue. The marked time-cover equality is precisely
\[
                      |2-T_q|=|2-T|>0 .
\]
Trace \(T=2\) is excluded. We analyze all other integers.

For \(T=-2\) the repeated eigenvalue is \(-1\), so \(T_q=2(-1)^q\), giving equality with absolute determinant \(4\) exactly for odd \(q\). For \(T=-1\) the eigenvalues are the two primitive third roots, so \(T_q=-1\) if \(3\nmid q\), and \(T_q=2\) otherwise. This gives the second row with absolute determinant \(3\). For \(T=0\) the eigenvalues are the two primitive fourth roots; their \(q\)-th power sum is zero for odd \(q\), is \(-2\) for \(q\equiv2\bmod4\), and \(2\) for \(q\equiv0\bmod4\). Equality with absolute determinant \(2\) occurs just for odd \(q\). For \(T=1\) the eigenvalues are the two primitive sixth roots. Their power sum is \(1,-1,-2,2\) according as \(q\bmod6\) lies in \(\{1,5\},\{2,4\},\{3\},\{0\}\). Equality with absolute determinant \(1\) occurs exactly when \(\gcd(q,6)=1\). In this trace-one case the characteristic equation \(A_0^2-A_0+I=0\) gives \(A_0^3=-I,A_0^6=I\), and the primitive sixth-root eigenvalues rule out any shorter order.

For \(T\ge3\), the real eigenvalues are \(\lambda,\lambda^{-1}\) with \(\lambda>1\). Their power sums strictly increase for positive exponents, since \(\lambda^j+\lambda^{-j}=2\cosh(j\log\lambda)\). Hence \(T_q>T>2\) when \(q>1\), violating equality. For \(T\le-3\) put \(s=-T\ge3\); the eigenvalues are \(-\lambda,-\lambda^{-1}\) with \(\lambda>1\) and \(\lambda+\lambda^{-1}=s\). Let \(s_j=\lambda^j+\lambda^{-j}\), strictly increasing for positive \(j\). For odd \(q>1\), \(|2-T_q|=2+s_q>2+s=|2-T|\), impossible. For even \(q\), equality becomes \(s_q=s+4\). But \(s_2=s^2-2\) and
\[
                    s_2-(s+4)=(s-3)(s+2)\ge0
\]
with equality only at \(s=3\). For even \(q>2\) the strict increase of the power sums makes the left side larger still. Consequently the only further solution is \(s=3,q=2\), that is \(T=-3,q=2\); it indeed satisfies the equality since \(s_2=7=s+4\). This proves the complete necessary trace list and, at the level of the numerical trace identity, its sufficiency. The third column is \(|2-T|\) and hence the exact quotient of \(m\) by \(d_a d_b\), by the actual fibering formula.

## 2. Actual deck group and the unit-linking row

In the unique hyperbolic torus-matrix row we have \(q=2\), so \(N=2r\), and \(m=5d_a d_b\). Coprimality implies \(5\nmid N\), and because \(N\) is even it also implies both actual windings \(d_a,d_b\) are odd. The actual meridian-lattice Smith theorem for this hidden cover identifies
\[
 U\cong C_d\oplus C_{N/d},\qquad d=\gcd(a_x,a_y),\quad d\mid N/d,
\]
where \(a_x,a_y\) are precisely the two genuine cyclic axis inertia orders. Here \(U\) is noncyclic, so \(d>1\). Its largest possible element order is \(N/d\), since the indicated invariant factors divide one another. The actual \(V\le U\) from the paired fibering theorem is a cyclic subgroup of order \(r=N/2\), whence \(N/2\le N/d\), forcing \(d\le2\). Therefore \(d=2\), \(r=N/2\) is even by divisibility of invariant factors, and \(U=C_2\oplus C_r\). This is derived from the actual marked inertia Smith register, not imputed to an arbitrary abelian group from the time degree alone.

If \(m=1\), the actual boundary product formula forces \(d_a=d_b=1\) and \(|2-T|=1\). Among the exhaustive trace list, the only possibility is \(T=1\) and \(\gcd(q,6)=1\), with the exact capped homology order six already proved. For all other rows, the necessary coprimality with the actual \(N\) remains in force as stated. The result concerns this capped integral monodromy and actual deck data, not an identification of the punctured-page mapping class or original source. \(\square\)
