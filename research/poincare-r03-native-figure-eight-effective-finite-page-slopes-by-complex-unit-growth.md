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
## 4. The actual model reduces at every prime, and the tests are global norms

Let \(T_j\) be the trace Chebyshev polynomials \(T_0=2,T_1=z,T_{j+1}=zT_j-T_{j-1}\). Put \(n=8q\) and
\[
 P_q(w)=\frac{T_n(w^2+w-4)-w-1}{w-1}\in\mathbb Z[w].
\]
This is the literal monic polynomial of degree \(16q-1\) obtained by dividing out the cusp root; \(T_n(-2)=2\) since \(n\) is even. The chosen finite character has \(P_q(w)=0\) since \(w\ne1\). Its \(2-\kappa=(2-w)(w+3)\) is a **global algebraic unit**: \(P_q(2)=P_q(-3)=-1\), so neither \(w-2\) nor \(w+3\) can vanish in any residue field, including characteristic two. This argument does not require irreducibility of \(P_q\).

Although the displayed rational matrices may have denominators, they have integral traces \(a,b,\operatorname{tr}(XY)=b\). Over the local DVR \(\mathcal O\) at any prime of the finite coefficient field, the \(\mathcal O\)-span of \(I,X,Y,XY\) is an algebra. Indeed use the Cayley–Hamilton relations for \(X,Y\), and the identity
\[
             YX=-XY+bX+aY+(b-ab)I
\]
obtained by expanding \((XY)^{-1}=Y^{-1}X^{-1}\). In particular both \(X,Y\) and their inverses act on the full stable lattice given by the image of this algebra on \(\mathcal O^2\). It is finitely generated and torsion-free and contains \(\mathcal O^2\), hence is free of rank two over the DVR. In a lattice basis, \(X,Y\) and their inverses have integral entries. The actual projective meridian equals \(L^{-\epsilon4q}\) for the sign \(\epsilon=\pm1\) of the actual filling, so it also has an integral lift in this basis and all the exact relations pass to the residue field. Reduction is never projectively trivial because \(\kappa\ne2\) in every residue field, whereas two scalar fibre matrices have commutator trace \(2\). This constructs an honest residue representation for every prime, not merely an integral trace assignment.

Consequently \(A_x\) and \(U_{q-1}(d)\) must be **global algebraic units**, where \(U_0=1,U_1=d,U_{j+1}=dU_j-U_{j-1}\). The first nonunit gives a reduction making \(\rho(x)^2=-I\); the second gives one making \(\rho(J)^q\) scalar by Cayley–Hamilton. A zero in characteristic zero is covered by any residue prime since the displayed traces are integral. These are necessary conditions, not sufficiency or classification. The same argument over the cyclotomic extension makes \(d-\theta\) a global unit for the single root in §2. Thus one can in fact use only primes dividing \(2-\theta\) in the normalized unit-equation bound.

Moreover the two signed trace curves are explicit **integral polynomials in \(w\)** modulo \(P_q\). In the chosen sign,
\[
  g(u)=\frac{T_{4q-\epsilon}(\kappa)}{T_{4q}(\kappa)},\qquad
  u=\frac{g(u)-w^2+2}{1-w}.
\]
The first follows by taking exact traces of \(M=\pm L^{-\epsilon4q}\); the second is \(g(u)=w^2-2+(1-w)u\). For a literal integer polynomial implementation, \(T_{4q-\epsilon}(\kappa)-(w^2-2)T_{4q}(\kappa)\) vanishes at \(w=1\), so divide it over \(\mathbb Z[w]\) by \(1-w\). Then multiply modulo \(P_q\) by \(T_{4q}(\kappa)(P_q(w)+1)/(w+3)\), where the division by \(w+3\) is likewise an exact integer division. This is the inverse of \(T_{4q}(\kappa)\) because \(T_{4q}(\kappa)^2=w+3\bmod P_q\), and \((w+3)(P_q+1)/(w+3)=1\bmod P_q\). The other trace \(u^{-1}\) is \(w-u\).

**Every complex root of \(P_q\), not just the small-disk root, gives an honest model of the same actual signed filling.** For any such root set \(\kappa=w^2+w-4\) and use a root \(s\) of \(s+s^{-1}=\kappa\); then \(s^{8q}+s^{-8q}=w+1\). Here \(\kappa\ne\pm2\): the \(+2\) alternatives are \(w=2,-3\), both excluded; the \(-2\) alternatives are \(w=1,-2\), and \(P_q(1)=-3(8q)^2-1\), \(P_q(-2)=-1\). Thus the distinct simultaneous eigenlines and the sign switch of §1 are valid. For the matrices one also needs \(a\ne\pm2\); \(a=2\) gives \(w=2\), and \(a=-2\) gives \(w=-10/3\), \(\kappa=34/9>2\) with \(T_{8q}(\kappa)>2\ne w+1\), impossible. The other displayed \(P\)-denominators are nonzero: \(P^2-P+1=P u\ne0\), and \(P^4+P^3+P^2+P+1=0\) would force \(\kappa-2=(a-2)^2(a^2+a-1)/u^2=0\) by direct substitution. Also \(\operatorname{tr}M\ne0\) since \(w\ne-3\). The exact computations now work for each root and each actual sign, and the indicated polynomial \(u\) selects that sign.

Thus an exact integral necessary test, requiring no irreducibility or root isolation, is
\[
        |\operatorname{Res}_w(P_q,A_x)|=1,\qquad
        |\operatorname{Res}_w(P_q,U_{q-1}(d))|=1 .
\]
Indeed each root, with multiplicity if needed, supplies the honest model at which both trace expressions must be units. The total products over all roots are rational integers, and their being products of algebraic units forces integer absolute value one. Equivalently finding just one prime where the two corresponding modular gcds are not both constant proves exclusion for that slope. A modular test failure is sufficient to exclude; passing finitely many tests or even both global norms is not a realization claim.

## 5. The finite slope list also gives a finite actual filling-pair roster

For each enumerated slope, fix one annulus \(L\) of that isotopy class on the actual once-holed page \(Q\), and fixed joining points on its two rims. Any physical \(L\) in the same unoriented class is carried to it by an ambient page isotopy; choose either rim naming and either orientation if needed. Choose a reference seam \(B\to D\) in the complementary pair of pants. A simple proper \(B\)-to-\(D\) seam with these endpoints has two relative cuff turn integers. The [literal native seam comparison](poincare-r03-final-six-hit-norm-three-actual-strong-inversion.md), §2, shows that the two actual level seams in the \(0110\) chart differ by the coherent pair \((2,2)\) or \((-2,-2)\).

A common integer at either cuff is not an extra marked knot parameter. Rotate that cuff through the desired full number of turns via a page isotopy supported in its two-sided collar; its final restriction gives the prescribed twist on the pants side and the inverse twist on the annulus side. The two collars can be disjoint; the compensating twists miss the knot. Applying the **whole isotopy** to both levels and their vertical joins gives an ambient isotopy in the actual page product, with final endpoints at the fixed points. Thus the first seam's pair can be set to \((0,0)\), and only the displayed two differences remain. Embedded simple arcs in those fixed relative classes are properly isotopic, so choose one standard pair. Apply their isotopies at the two separate levels, leaving the vertical joins fixed. This construction does not perform a Dehn twist on the ambient glued manifold: it is isotopic to the identity already in the actual page collar. Its ambient isotopies extend by the identity off a slightly larger collar, including throughout the rest of the actual \(Y\).

Modulo \(\phi\), the same conclusion holds for actual knot isotopy, not just traces. In the true open book of the actual reciprocal binding, suspend the boundary-fixed return; time one induces the return simultaneously on the two nearby page sheets and the join collars. This circle-direction flow extends across the actual binding disk as angular rotation, since the return is the identity on a small boundary collar. Thus each power of the actual return is realized by an ambient isotopy of the reciprocal \(Y\) acting on this local knot presentation. Its action on slope classes is the stated \(\phi\), regardless of relative boundary twist.

Finally these ambient isotopies transport the actual tube meridian, and transport the actual kernel longitude of the exterior because it is the primitive kernel of \(H_1(\partial E)\to H_1(E)\) in the same integral homology sphere. There is no added framing integer: the homological longitude is fixed intrinsically, not the surface parallel of a newly redrawn projection. In these actual meridian-longitude coordinates the genuine reverse filling has numerator a unit by \(H_1(M)=0\), and denominator of magnitude \(q\) by the genuine intersection. Include both signed \(1/q\) slopes. For each fixed signed binding fill and fixed \(q\), this effectively gives a finite list of actual knot-exterior-and-slope homeomorphism types covering all native candidates. Together with the independently checked volume recognition for \(q\ge23\), this is an effective finite roster for the remaining unrecognized branch; it does not identify every entry, assert that all entries arise from the native chart, or supply a practical bound on list construction.
## 6. Exact small-norm exclusion for every remaining winding

In the actual figure-eight branch, every native primitive page slope with
\[
       |\det(x,Fx)|\le1000,\qquad 2\le q\le14
\]
is ruled out by the exact two resultant tests in §4, including the actual norm-one and norm-five cases. This is an explicit finite certificate in the **separately** verified remaining winding range of [the non-Ricci-flow cusp-waist gate](poincare-r03-figure-eight-native-cusp-waist-recognition-for-winding-fifteen.md). It is not an upper bound on the norm of a possible curve. Appendix §5 and the new \(q\ge15\) recognition coexist with this calculation; the unrecognized arithmetic-geometric branch, if any, has \(2\le q\le14\) and annular norm \(>1000\), in the finite but not practically exhausted roster of §§2–5.

Here is the exact native orbit cutoff used by the accompanying [resultant checker](poincare-r03-native-figure-eight-bounded-native-resultants-check.py). Write the primitive slope as \((r,s)\), \(F=\bigl(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\bigr)\), \(\varphi=(1+\sqrt5)/2\), \(z=r-s\varphi\), and \(N=|r^2-rs-s^2|>0\). The physical monodromy acts by multiplication by \(\varphi^{-2}\) on \(z\). Choose its unique representative with \(z>0\) and
\[
                      \varphi^{-2} N\le z^2<\varphi^2 N.
\]
Indeed the interval ratio is \(\varphi^4\), exactly the multiplier on \(z^2\), and \(z>0\) removes the overall slope sign. Both real embeddings of that representative have magnitude \(\le\varphi\sqrt N\), so \(|r|,|s|<2\sqrt N\) by the explicit inverse linear formulas. The checker scans an enlarged integer square and retains exactly this half-open interval and the gcd condition. Comparisons in \(\mathbb Z[\varphi]\) use only integer squaring with a prior sign check. The resulting roster has 520 phase classes and 262 distinct formal trace pairs; duplicate polynomials are tested once.

It suffices to compute the \(+\) filling character for both signs. The quarter-turn \((r,s)\mapsto(-s,r)\) is a bijection on these monodromy orbits after reselecting representatives: it conjugates \(F\) to \(F^{-1}\) and reverses the sign of \(r^2-rs-s^2\). On the marked page basis it takes the trace triple \((a,b,b)\) to \((b,a,ab-b)=(b,a,a)\), precisely the negative filling character of §1. Thus the same plus-sign roster tests every minus-sign slope as well, without identifying the two filling markings.

The executable uses only exact integer polynomial arithmetic. Compute a slope trace first as \(A(w)+B(w)u\) with \(u^2-wu+1=0\). Multiplication in this quadratic ring and the signed Stern–Brocot rules explicitly evaluate each primitive slope; then substitute the exact signed polynomial for \(u\) from §4 and compute the integral resultant against \(P_q\). Compute the other resultant only when the first is a unit. In each of the 13 rows, **only the two norm-one phases** have first resultant of absolute value one, and each of their \(U_{q-1}\) resultants has absolute value greater than one. For example at \(q=2\) they equal \(4161170833\) and \(682819057\) for phases \((-1,-1)\) and \((1,0)\), respectively. The checker independently asserts these two counts and zero survivors in every row, and emits exact minimum nonunit trace norms and short residue receipts. There is no floating computation or factorization assumption in the checker.