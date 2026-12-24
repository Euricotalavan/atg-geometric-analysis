# The actual small-trace systolic order-seven opposite has an exact marked residue screen

Keep the genuine exceptional \(P(3,2)\) unit-charge common presentation with actual opposite \(T(3,7)\) up to mirror, marked trace \(|\operatorname{tr}(tL)|/2=\cos(3\pi/7)\), and actual **systolic** projected \(L=EF\). There is a geometrically defined integer phase \(m\) for the two real passages. The exact residue criterion below supplies an element of order seven in a projective **image** of the actual common quotient. Such a residue excludes the known Poincaré original: its order-120 group has no quotient with order divisible by seven. It also excludes any other stated finite-original branch already known to have group order dividing 120. The criterion imposes no conclusion when no usable prime is exhibited. The nonsystolic small-trace case is not included.

## 1. Recover the actual phase from the genuine order-seven tessellation

All elements initially denote the same genuine \(t,E,F,L\) as in the [marked angle theorem](poincare-r03-the-actual-torus-opposite-auxiliary-has-an-effective-exact-marked-triangle-angle.md). Write a bar for projection to \(\Delta(2,3,7)\). With \(\eta=\pi/7\), let \(\bar c\) be the primitive rotation of angle \(2\eta\) or \(-2\eta\) at the centre of \(\bar t\bar L\) such that \(\bar t\bar L=\bar c^3\). The assumed half-trace gives exactly this choice, using \(3\) invertible modulo seven. Put \(T=|\operatorname{tr}\bar L|=1+2\cos(2\eta)\), by the actual systole [Philippe, Corollary 5.2, physical p. 29](https://www.numdam.org/article/AIF_2008__58_7_2659_0.pdf#page=29). The product-of-rotations formula gives
\[
                 T/2=\cosh(d)\sin(3\eta),
\]
where \(d\) is the distance from the actual \(\bar t\)-centre to the \(\bar c\)-centre. For example put the centres at heights \(1,e^d\) in the upper half-plane, take the two diagonal-conjugate rotation matrices with angles \(\pi/2,3\eta\) in \(SL_2\), and take the absolute trace of their product. Since \(\sin(3\eta)/\sin\eta=1+2\cos(2\eta)\), it follows that \(\cosh d=1/(2\sin\eta)\), the distance between the order-two and order-seven vertices in the fundamental triangle, by the angle cosine law.

These **actual** vertices must be adjacent. Fold the genuine reflection tessellation to its closed fundamental triangle. The fold is continuous, piecewise an isometry and length-nonincreasing on the actual connecting geodesic; it folds it to a path between the order-two and order-seven vertices of the same length as their intrinsic distance. Thus its image is exactly the unique joining side, traversed with no backtracking. No point of the interior of that path hits a vertex. The preimage of the open side consists of disjoint open mirror edges, so the original open geodesic is in one actual edge. This uses the true equality of distances, not just names of two cone orders.

For these adjacent vertices the genuine projective \(\bar\phi=\bar t\bar c\) is the rotation of order three, by the actual adjacent \((2,3,7)\) triangle. Let
\[
 \bar E_0=\bar\phi\bar t\bar\phi^{-1},\qquad
 \bar F_0=\bar\phi^{-1}\bar t\bar\phi,\qquad
 \bar L_0=\bar E_0\bar F_0 .
\]
The relation \(\bar\phi^3=1\) gives \(\bar t\bar L_0=(\bar t\bar\phi)^3=\bar c^3\), hence \(\bar L_0=\bar L\). The three canonical centres are equilateral, being cyclically rotated by \(\bar\phi\). The perpendicular foot onto the \(\bar E_0,\bar F_0\) axis is therefore the true midpoint.

A systolic \(L\) is primitive in the actual triangle group (a proper power would have a shorter positive hyperbolic translation length). Its projected axis-preserving group has translations exactly \(\langle\bar L\rangle\): the discrete subgroup of translations of that axis is cyclic, and primitivity makes \(\bar L\) its generator. All orientation-preserving plane isometries in the triangle group which reverse that axis are this cyclic group times the half-turn \(\bar E_0\). As the true \(\bar E,\bar F\) reverse the same directed \(\bar L\) and have product \(\bar L\), there is a unique integer \(m\) with
\[
                  \bar E=\bar L^m\bar E_0,\qquad
                  \bar F=\bar L^{m-1}\bar E_0 .
\]
These marks lift with no central ambiguity. Conjugate the actual \(t\) by a lift of \(\bar\phi\) or \(\bar\phi^{-1}\) to obtain genuine involutions \(E_0,F_0\). If two actual involutions project to one element, they differ by a power of the true central infinite fibre, and squaring forces that power to vanish. In the genuine dihedral \(\langle E_0,F_0\rangle\), the elements \((E_0F_0)^m E_0,(E_0F_0)^{m-1}E_0\) are involutions. Thus they are exactly \(E,F\), and their product is the actual \(L=E_0F_0\). The exponent is not erased by choosing an unmarked axis.

## 2. A usable exact prime and actual substitution

Let \(\alpha=2\cos(\pi/7)\), \(R=\mathbb Z[\alpha]\), and \(T=\alpha^2-1\). Let \(\lambda>1\) satisfy \(\lambda+\lambda^{-1}=T\), as in the real positive lift \(\bar L=\operatorname{diag}(\lambda,\lambda^{-1})\). Define
\[
 D=T^2-4=-4+\alpha+\alpha^2,\qquad
 K=4\cos^2(3\eta)=2-\alpha,\qquad S=D+K=\alpha^2-2 .
\]
The equalities follow in \(R\) using \(\alpha^3-\alpha^2-2\alpha+1=0\). Put \(w_j=\lambda^j+\lambda^{-j}\), so \(w_0=2,\ w_1=T,\ w_{j+1}=T w_j-w_{j-1}\), and \(w_{-j}=w_j\). The two elements tested in the actual phase are
\[
                     P_m=S w_m^2-D,\qquad
                     R_m=S(w_m^2-4)+D.                            \tag{1}
\]
Suppose one of these vanishes at a field quotient of \(R\) of characteristic \(p\ge5,\ p\ne7\), with \(D\) nonzero there. Work over a finite extension of that field as needed. The exact ring test is independent of which square roots are chosen below.

Here is why the condition supplies an actual representation. Use the three genuine vertex rotations \(\bar t,\bar\phi,\bar c\) from §1 and their standard \(SL_2\) lifts with traces \(0,1,\alpha\) for \(t,\phi,t\phi\), respectively. They are the usual two generators of the geometric triangle \((2,3,7)\); choose the sign of the lift of \(t\) to make the third trace positive. Over the residue field they may be represented by
\[
 t_f=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad
 \phi_f=\begin{pmatrix}z&\bar\alpha\\0&1-z\end{pmatrix},
 \qquad z(1-z)=1 .
\]
They give the actual marked projective triangle representation: \(t_f^2=\phi_f^3=-I\), and the trace cubic yields \((t_f\phi_f)^7=-I\) by Cayley–Hamilton or the seventh trace identity. Since the trace cubic at \(2,-2\) gives \(1,-7\), this last projective element has exact order seven in the stated characteristic. All remaining markings are its already stated genuine triangle words. Their traces reduce correctly: for the trace pair \(0,1,\alpha\), the two quadratic identities and \(BA=-AB+A+\alpha I\) reduce all word traces to polynomials in \(\alpha\) with integer coefficients. This also handles negative exponents. Taking the lift of \(L\) with trace \(T\) is only a choice of overall sign; keep that choice on reduction. A square root of either nonzero denominator \(T+2\) or \(2-T\) exists after a finite extension.

In the true common presentation \(Q=(C_3*B)/\langle\!\langle x b x d\rangle\!\rangle\), the genuine \(b=tE,d=tF\) give \(d^{-1}b=L^{-1}\). Thus for \(x=Z b^{-1}\) the exact required relation \(x b x=d^{-1}\) holds projectively whenever \(Z^2=L^{-1}\) projectively. Take the two explicit square roots
\[
       Z_+=(L^{-1}+I)/\sqrt{T+2},\qquad
       Z_-=(L^{-1}-I)/\sqrt{2-T}.
\]
They have determinant one and square to \(L^{-1}\) and \(-L^{-1}\), respectively. In the exact real normalization, the canonical midpoint gives \(\bar E_0=R(\lambda^{1/2})\), so \(\bar E=R(\lambda^{m+1/2})\). Here \(R(w)\) is the lift in the [actual four-passage register](poincare-r03-the-actual-torus-opposite-has-an-exact-four-passage-angle-register.md), and \(s^2=S/D\) in its notation. With the above square roots, the trace squares of \(Z_\pm E t=Z_\pm b^{-1}\) are \(s^2 w_m^2\) and \(-s^2(w_m^2-4)\), respectively. This can be checked directly from the diagonal factors \((\lambda^{-1/2},\lambda^{1/2})\) and \((i\lambda^{-1/2},-i\lambda^{1/2})\). These are **trace-ring** identities: multiply each by \(T+2\) or \(2-T\) and \(D\), and use the integral polynomial word-trace reduction, so they remain valid under this exact residue marking, without requiring any real normalization over a finite field.

Precisely (1) now gives trace square one for one of the two residue choices of \(x\), hence \(x^3=1\) projectively by its determinant-one characteristic polynomial. This and the true saddle relation extend the representation of \(B\) to \(Q\). Since the true even \(B\) surjects onto the triangle group (its central fibre is odd upstairs), the constructed image contains the genuine order-seven vertex rotation. In particular it has order divisible by seven, giving the asserted incompatibility with a group of order dividing 120.

For example direct cubic recurrence and multiplication determinants give
\[
\begin{array}{c|rrrr}
|m|&0&1&2&3\\ \hline
N(P_m)&-29&41&1&-211\\
N(R_m)&13&-13&-13&169
\end{array}
\qquad N(D)=13 .
\]
These are determined by the displayed \(w_j\) recurrence and the three columns of multiplication on \(1,\alpha,\alpha^2\). A prime divisor of such a norm gives a maximal ideal of \(R/pR\) on which the tested element vanishes. The primes 29, 41 and 211 are therefore usable in phases \(0,\pm1,\pm3\), respectively. This argument by itself does not resolve \(m=\pm2\) or assert a prime in every other phase.
