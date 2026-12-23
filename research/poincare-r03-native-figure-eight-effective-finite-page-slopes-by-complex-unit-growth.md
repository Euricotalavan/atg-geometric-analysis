# Effective finite marked page-slope roster in the six-hit figure-eight residual

Use the genuine native six-hit figure-eight branch: \(Y\) is the actual \(\pm1/(4q)\)-filling of the standard figure-eight exterior, \(q\ge2\), and the physical accessory core has page class \(J=[x^2,t]\) up to conjugacy and reversal, with \(x\) a simple primitive page slope and \(t\) a basis completion. The original genuine simply-connected fill at distance \(q\) implies
\(\pi_1(Y)/\langle\!\langle J^q\rangle\!\rangle=1\). For each fixed \(q\) and either sign, the possible \(x\) lie in a finite effective arithmetic roster **modulo the actual figure-eight monodromy**. No emptiness or practical runtime is claimed, and no class in the roster is asserted realized.

## 1. Exact complex arithmetic representation for the true filling

Use the standard based figure-eight fibre presentation from [Charles Daly, §2 example and §3.1 (13)](https://link.springer.com/article/10.1007/s10711-025-01039-w): a boundary section acts by \(\phi(X)=XYX,\ \phi(Y)=YX\), and the actual longitude is the commutator \([X,Y]\). This section is the actual \(S^3\)-knot meridian up to orientation, not an arbitrary longitude-shifted peripheral section. Indeed killing it sets \(X=XYX\) and \(Y=YX\), which kills both generators. A section of a once-holed-torus fibration is peripheral of degree one, so in the standard figure-eight coordinates it is \(m+n\ell\) after orientation. If \(n\ne0\), [Kronheimer–Mrowka, Theorem 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1) excludes the ensuing trivial group at \(1/n\). Thus \(n=0\), verifying the true marking on the real binding and the actual \(\pm1/(4q)\) slopes.

Put \(a=1+u,\ b=1+u^{-1}=a/(a-1),\ w=u+u^{-1}\). Let \(P+P^{-1}=a\), and write \(\gamma=b/(P+1)\). Use fibre matrices
\[
 X=\operatorname{diag}(P,P^{-1}),\qquad
 Y=\begin{pmatrix}\gamma&1\\P\gamma^2-1&P\gamma\end{pmatrix}.
\]
They have determinant one and trace triple \((a,b,b)\). The matrix
\[
 V=\begin{pmatrix}
 1/P &-\dfrac{P(P+1)(P^2-P+1)}{(P-1)(P^4+P^3+P^2+P+1)}\\
 -\dfrac{P-1}{(P+1)(P^2-P+1)} &1
 \end{pmatrix}
\]
satisfies \(VX=XYXV,\ VY=YXV\) by multiplication. Its determinant is \((P+1)^2(P^2-P+1)/(P(P^4+P^3+P^2+P+1))\). Setting \(L=[X,Y]\) and \(M=V/\sqrt{\det V}\) gives by the same rational calculation
\[
 \kappa=\operatorname{tr}L=w^2+w-4,\quad
 (\operatorname{tr}M)^2=w+3,\quad
 \frac{\operatorname{tr}(ML)}{\operatorname{tr}M}=g(u):=u-1+u^{-2}.
\]
All denominators shown are nonzero if \(a\) is near \((3\pm i\sqrt3)/2\) as below: a vanishing \(P\)-factor would make \(P\) a root of unity and \(a\) real; also \(w+3\ne0\). Exact multiplication takes place in \(\mathbb Q(P)\), with \(u=P+P^{-1}-1\), so the identities need no approximate character.

We construct \(s\ne\pm1\) with \(s+s^{-1}=w^2+w-4\) and \(w+1=s^{8q}+s^{-8q}\). Use a variable \(z\) with \(s=-e^z\), and define
\[
 w(z)=\frac{-1+\sqrt{17-8\cosh z}}2,\qquad
 F(z)=2\,\operatorname{arsinh}\!\left(\sqrt{(w(z)-1)/4}\right).
\]
On \(|z|<17/40\), the first square root is the analytic branch near \(3\). The second square root is analytic, using the actual double zero at \(z=0\): rationalization gives \(w(z)-1=-4(\cosh z-1)/(\sqrt{17-8\cosh z}+3)\), and after removing \(z^2\) its factor is nonzero on the disk. Either sign is allowed. This gives \(2\cosh F(z)=w(z)+1\). The series estimate
\[
 |\cosh z-1|\le \frac{289}{3200}\left(1-\frac1{60}\right)^{-1}<\frac{23}{250}
\]
follows by bounding every ratio of terms after the first by \(1/60\). Along the straight segment in the disk of squared-root arguments, the derivative bound gives \(|\sqrt{17-8\cosh z}-3|<13/100\), hence \(|w-1|<13/200\). Consequently the inner argument of \(\operatorname{arsinh}\) has absolute value \(<13/100\), and the derivative bound \(1/\sqrt{1-(13/100)^2}\) gives \(|F|<27/100\).

For \(z_0=i\pi/(4q)\), the disk \(|z-z_0|\le1/32\) is contained in \(|z|<17/40\) because \(\pi<22/7\). On its boundary \(|F(z)/(8q)|<1/32\). Rouché gives a zero of \(z-z_0-F(z)/(8q)\) inside. This \(z\) is not zero, since \(F(0)=0\) and \(z_0\ne0\). Thus \(s\ne\pm1\); \(w+1=2\cosh(8q z)\) holds as \(8q z_0=2\pi i\), giving the two desired identities. In particular \(s\) is algebraic by the monic equation
\[
 s^{32q}-s^{24q}-s^{16q+1}-2s^{16q}-s^{16q-1}-s^{8q}+1=0.
\]
The two \(u\)-roots in \(u+u^{-1}=w\) are close to \(u_0=(1\pm i\sqrt3)/2\): since \(|w^2-1|<(13/200)(2+13/200)\), the square-root derivative for \(w^2-4\) on the corresponding disk about \(-3\) gives \(|u-u_0|<11/200\). The inverse \(u^{-1}\) is the other root with the same bound. One can isolate the desired algebraic \(s\) effectively, without numerical approximation as an axiom: enumerate the finite roots of its polynomial, both associated \(w,u\) and eigenvalues, and accept exact algebraic inequalities for the two trace disks \(|a-(3\pm i\sqrt3)/2|<11/200\), \(|b-(3\mp i\sqrt3)/2|<11/200\), the exact two desired identities, and the sign check below. Existence was just proved; there is no need to unambiguously recognize a holonomy root.

The actual \(L,M\) commute by the exact monodromy equations. In their simultaneous eigenspaces let \(L\) have first eigenvalue \(s\) and \(M\) first eigenvalue \(\eta\). The trace-square equation gives \(\eta^2+\eta^{-2}=w+1=s^{8q}+s^{-8q}\), hence \(\eta^2=s^{8q}\) or \(s^{-8q}\). Since \(w\ne1,-3\), the alternatives are distinct: \(w=1\) would give \(\cosh z=1\) in the small disk, impossible since \(z\ne0\). Thus one of \(M L^{4q},M L^{-4q}\) is scalar. The two choices of \(u\) realize the two different signs, since \(g(u)+g(u^{-1})=\kappa\) interchanges \(\operatorname{tr}(ML)/\operatorname{tr}M\) and \(\operatorname{tr}(ML^{-1})/\operatorname{tr}M\); the two eigenvalues \(s,s^{-1}\) distinguish them. This is a genuine algebraic projective representation of \(Y\) for its actual sign.

## 2. One finite unit equation in an explicitly specified field

Pick a prime \(l\mid q\), and \(\theta=\zeta_{2l}+\zeta_{2l}^{-1}\) for a primitive \(2l\)-th root. Work in a number field \(K\) containing the algebraic entries in §1 and that cyclotomic root. Use a finite \(S\) containing the infinite places, all denominators of the three matrices, and all primes dividing \(2-\theta\) or \(2-\kappa\). Outside \(S\), reduction of the matrices gives the actual projective \(Y\) relation and a nontrivial image: if both fibre matrices reduced to scalars, the commutator trace would be \(2\), contrary to the choice of \(S\).

For any actual simple primitive slope \(x\), let \(A_x=\operatorname{tr}\rho(x)\). With \(d=\operatorname{tr}\rho(J)\), the Cayley–Hamilton identity gives
\[
                   d=2-(2-\kappa)A_x^2 .
\]
Indeed a basis completion has commutator trace \(\kappa\), and \(\operatorname{tr}[X_1^2,T_1]-2=(\operatorname{tr}X_1)^2(\operatorname{tr}[X_1,T_1]-2)\). Completion or orientation changes only conjugacy or reversal of the page commutator for this test (equivalently its trace is the displayed slope polynomial). Both \(A_x\) and \(d-\theta\) must be \(S\)-units: a zero of the first at a good prime makes \(X_1^2=-I\), and a zero of the second makes \(J^l=-I\) by the monic divisibility \(T^2-\theta T+1\mid T^l+1\). That integral division remains valid in every residue characteristic, including repeated roots. Either zero gives a nontrivial actual quotient killing \(J^q\), contradicting the actual simply-connected filling. The traces are \(S\)-integers by the literal integral matrix reduction (also by their trace polynomials). The finite equation is therefore
\[
 \frac{(2-\kappa)A_x^2}{2-\theta}+\frac{d-\theta}{2-\theta}=1
\]
with both terms \(S\)-units. The explicit effective exponent bounds for arbitrary \(K,S\) in [Alvarado et al., §§3–4](https://arxiv.org/pdf/1903.00977#page=6) give a computable bound \(B\) for \(|A_x|\) at this complex embedding and finite exact lists if desired. No realistic small bound is inferred when the number field has large degree.

## 3. Exact finite Farey search modulo the actual return

The dual Farey tree has the genuine \(\phi=\bigl(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\bigr)\) axis through the triangle with slopes \(e_1,e_2,e_1+e_2\). Its path to the translate has two edges: first replace \(e_2\) by \(2e_1+e_2\), then \(e_1\) by \(3e_1+2e_2\). Backward moves from the first triangle start across its other axis edge, so the concatenated two-edge paths have no backtrack and are the invariant line. The two vertex types modulo \(\phi\) have trace triples \((a,b,b)\) and \((b,a,a)\), by the exact Markoff update \(ab-b=a,\ ab-a=b\). In particular every triangle outside the line belongs, up to the actual \(\phi\) action, to one of two rooted components, whose initial triangles are
\[
                   (b,b,b^2-a),\qquad(a,a,a^2-b).
\]
This is a full projective slope search, not just a positive quadrant. On the line itself it is enough to record \(a,b\) at actual slope representatives; more generally the two fundamental line triangles suffice. The actual meridian conjugates all \(\phi\)-images in \(\pi_1(Y)\), so the phase quotient respects the native commutator test, not only its approximate trace.

In either rooted component, put \(t=a\) or \(b\), \(t'=b\) or \(a\), \(x_0=t,\ x_1=t^2-t'\). The fans retaining either one of the two small initial directions give the sequence \(x_{j+1}=t x_j-x_{j-1}\) with the same traces. Every remaining branch first leaves such a fan by replacing the retained \(t\) in \((t,x_j,x_{j+1})\) (\(j\ge1\)), and thereafter always replaces a non-previous-most-recent entry. Let \(\lambda\) be the root of \(Z^2-tZ+1\) of modulus greater than one. Write
\[
         x_j=C\lambda^j+D\lambda^{-j},\qquad
         C=\frac{x_1-t/\lambda}{\lambda-\lambda^{-1}},\quad D=t-C .
\]
Uniform rational bounds are
\[
           |\lambda|>83/50,\qquad |C|>9/5,\qquad |D|<7/10 .
\]
Here are explicit endpoint and perturbation checks. At \(t_0=(3\pm i\sqrt3)/2,\ t'_0=\overline t_0\), the chosen square root of \(t_0^2-4\) is
\[
 \sqrt{(\sqrt{13}-5/2)/2}\ \pm i\sqrt{(\sqrt{13}+5/2)/2}.
\]
Substitution into the displayed formulas gives, by rational bounds on these radicals, \(|\lambda_0|>1.72,\ 2.06<|C_0|<2.07,\ |D_0|<.41\). For a reproducible interval one may begin with \(1.732050<\sqrt3<1.732051\) and \(3.605551<\sqrt{13}<3.605552\), and bound the two displayed inner radical values in \((.743488,.743490)\) and \((1.747218,1.747221)\), respectively. The perturbations \(|t-t_0|,|t'-t'_0|<.055\) give \(|x_1-x_{1,0}|<.251,\ |(t^2-4)-(t_0^2-4)|<.196\). The square-root derivative bound gives \(|\sqrt{t^2-4}-\sqrt{t_0^2-4}|<.054\) and so \(|\lambda-\lambda_0|<.055\). Thus \(|\lambda|>1.66,\ |t/\lambda-t_0/\lambda_0|<.068\). The displayed \(C\) formula and \(|\lambda-\lambda^{-1}|>\sqrt{3.605-.196}\) give \(|C-C_0|<.235\), hence the three asserted bounds (for \(D\), add \(.41+.055+.235=.70\)).

Writing \(r=|\lambda|\), for every \(j\ge1\)
\[
     |x_j|\ \ge |C|r^j-|D|r^{-j}> (9/5)r^j-(7/10)r^{-j}.
\]
This exceeds \(5/2\) already at \(j=1\). It also proves strict increase of actual magnitudes: compare this lower envelope for \(j+1\) to the upper envelope \(|C|r^j+|D|r^{-j}\), using \(|C|r^j(r-1)>|D|r^{-j}(1+1/r)\) by the uniform bounds. When leaving the fan by replacing \(t\), the new trace has modulus at least \(|x_j||x_{j+1}|-|t|>|x_{j+1}|\), since \(|t|<1.81\). All entries are now \(>5/2\). In every descendant the most recently exposed entry has maximal modulus, and the next new entry has modulus greater than \(3/2\) times that modulus by the triangle inequality in the flip formula. These are complex absolute-value estimates, not signed real Markoff inequalities.

The two line triangles and the two rooted components therefore give an exact bounded search: take all fan indices before the displayed exponential lower bound exceeds \(B\), and from each possible exit take only the finite descendant depth before the \(3/2\) bound exceeds \(B\). Across each edge only its new slope needs testing, since the old two were already seen. Independently test the necessary \(S\)-unit condition exactly in \(K\). This yields a finite effective necessary roster modulo \(\phi\) for each actual \(q\), with no claims of efficient computation, slope realization, or universal elimination. When the separate hyperbolic volume gate applies it restricts the unrecognized cases to \(2\le q\le22\).
