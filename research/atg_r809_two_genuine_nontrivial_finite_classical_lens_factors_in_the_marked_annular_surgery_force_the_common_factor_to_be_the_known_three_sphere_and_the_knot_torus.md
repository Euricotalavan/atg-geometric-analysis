## R807. Two genuine nontrivial finite classical lens factors force the common factor to be a known \(S^3\)

**Theorem.** In the marked setting of R806, suppose
\[
p=|q_c|\ge 2,\qquad q=|q_d|\ge 2.
\]
Then the actual separating meridian \(D_0\subset H_0\) supplied there has the following consequences:

1. Attaching a 2-handle to \(R\) along \(\gamma=\partial D_0\subset P\) produces a genuine solid torus \(Y\), in which both surviving annular face cores \(a_+,a_-\) are longitudinal.
2. The common closed factor satisfies **\(M_R\cong S^3\)**, not merely \(H_1(M_R)=0\). In particular \(|r|=1\).
3. The actual classical knot \(k_0\) is a torus knot of absolute parameters \(p,q\), and its marked surgery coefficient has absolute value \(pq\).

Consequently
\[
S^3_x(k_0)\cong L_c\#L_d,\qquad Q_x(k)\cong M_H.
\]

The proof uses the additional marked geometry of R806, rather than a general assertion about arbitrary reducible surgeries.

### 1. A genuine separating torus in the known sphere

Remove the interior of a thin product neighborhood \(h=D_0\times I\) from \(H_0\), leaving the two actual solid tori \(U_c,U_d\). The neighborhood misses the two cuff footprints.

Regroup the known sphere as
\[
S^3=X\cup_T Y,\qquad
X=U_c\cup_{B_c}V\cup_{B_d}U_d,\qquad
Y=R\cup_{\gamma}h.
\]
Here \(h\) is literally a 2-handle from the \(R\) side. The common boundary \(T\) is a torus consisting of the four consecutive annuli
\[
F_c,A_+,F_d,A_-,
\qquad F_i=\operatorname{cl}(\partial U_i-B_i).
\]
Write \(f\) for their common core slope.

With compatible orientations, van Kampen gives
\[
\pi_1(X)=\langle u,v\mid u^{q_c}=v^{q_d}\rangle,
\qquad
\pi_1(X)/\langle\!\langle f\rangle\!\rangle
\cong C_p*C_q.
\]
In particular \(X\) is not a solid torus.

Both sides of \(T\) are irreducible, by the classical smooth Schoenflies theorem and connectedness of their boundaries. Since \(T\subset S^3\), the Loop Theorem and amalgamated-product normal form give a compression on at least one side. An irreducible manifold with compressible torus boundary is a solid torus. The nonabelian quotient excludes the \(X\) side.

Thus **\(Y\) is an actual solid torus**.

### 2. Its meridian necessarily meets \(f\) once

Choose a transverse slope \(t\) on \(T\) crossing each of the four annuli in one spanning arc. Then \((f,t)\) is a slope basis.

In the quotient \(C_p*C_q\) above, the image of \(t\) is, up to conjugacy, a product \(ab\) of respective generators of the two cyclic factors. Indeed, close each spanning arc in \(F_i\) by a spanning arc in \(B_i\). The resulting curve on \(\partial U_i\) intersects the attaching slope once, so its winding is coprime to \(q_i\). The closing paths through \(V\) contribute nothing after killing \(f\).

Write the actual meridian of \(Y\) as
\[
\mu_Y=\alpha f+\beta t,\qquad n=|\beta|=\Delta(\mu_Y,f).
\]

Filling \(X\) by \(Y\) gives the independently known \(S^3\). Killing \(f\) additionally therefore gives
\[
1\cong
\langle a,b\mid a^p=b^q=(ab)^n=1\rangle,
\]
where for \(n=0\) the last relation is omitted.

The case \(n=0\) is impossible because \(C_p*C_q\) is nontrivial. Every \(n\ge2\) is also impossible: the displayed triangle group is nontrivial. For completeness, this last fact has an elementary matrix verification. Set
\[
z=e^{\pi i/p},\quad w=2\cos(\pi/q),\quad
A=\begin{pmatrix}z&0\\0&z^{-1}\end{pmatrix},\quad
B=\begin{pmatrix}s&1\\s(w-s)-1&w-s\end{pmatrix}.
\]
Choose \(s\in\mathbb C\) so that \(\operatorname{tr}(AB)=2\cos(\pi/n)\), possible since \(z\ne z^{-1}\). Both matrices have determinant one. Their images in \(\mathrm{PSL}_2(\mathbb C)\) satisfy the displayed relations by their eigenvalues, and the image of \(A\) is nonidentity.

Hence necessarily
\[
\boxed{\Delta(\mu_Y,f)=1.}
\]

### 3. Recognition of the actual common factor

Consider attaching the three disjoint 2-handles along
\[
a_+,\quad a_-,\quad\gamma
\]
to \(R\), then capping every resulting sphere boundary with a standard ball.

Attaching the first two initially gives the defining punctured \(M_R\). The remaining handle attaches along a circle on its sphere boundary and is redundant after the two resulting sphere caps are installed.

In the other order, attaching along \(\gamma\) first gives \(Y\). The two remaining curves are parallel essential curves of slope \(f\) on its boundary. One performs the ordinary filling \(Y(f)\); the second is again redundant after sphere capping.

This is a literal handle rearrangement: a 2-handle attached to a sphere boundary together with its two new ball caps replaces the original ball cap by another ball.

Therefore
\[
M_R\cong Y(f)\cong S^3,
\]
the last identification being the elementary distance-one genus-one filling.

### 4. Actual knot and signed coefficient

The middle longitudinal annulus of \(V\) separating its two cuff faces contains \(k_0\). Its two boundary circles on \(T\) cobound a longitudinal annulus through \(Y\), since \(f\) is longitudinal there. Choose that annulus as circle times a chord in a product structure on \(Y\).

Their union is a genuine Heegaard torus. On each side the corresponding halves of \(V\) and \(Y\) are longitudinal solid tori, regarded as \(D^2\times S^1\), glued along two disjoint interval-annuli of the base disks. The transverse disks glued along two boundary intervals form an annulus; orientability gives a circle product over it. This supplies an actual \(T^2\times I\) collar on the entire \(\partial U_i=B_i\cup F_i\), so each complementary side is a solid torus. The core \(k_0\) therefore has absolute torus-knot parameters \(p,q\).

In the preferred classical marking \(x=\lambda_0+s_0\mu_0\), the actual decomposition gives
\[
|s_0|=pq,\qquad \gcd(p,q)=1.
\]
More precisely, orient the solid-torus cores \(C_c,C_d\) to define the signed windings compatibly with \(k_0\). Moving two parallel copies through the respective cuff faces gives
\[
s_0=q_cq_d\,\operatorname{lk}_{S^3}(C_c,C_d).
\]
Thus the coefficient sign is not determined by the winding signs alone.

**Scope.** No Cabling Conjecture, general three-summand theorem, geometrization, or homotopy-sphere recognition is used. The decisive extra input is the genuine classical separating disk and the resulting embedded torus in the **known** sphere. The result recognizes the shared \(M_R\) completely, but neither recognizes \(M_H\) nor resolves the hypothetical source \(Q\).