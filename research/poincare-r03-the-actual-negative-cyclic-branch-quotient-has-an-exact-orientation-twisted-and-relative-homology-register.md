# The actual negative cyclic-branch quotient has an exact orientation-twisted and relative homology register

**R569 — actual punctured quotient, all branch degrees and resonance.** Use the supplied genuine smooth isolated negative knot action, actual branch \(W_m\), actual negative lift \(T\), and its compact nonorientable punctured quotient \(N=N_T\) of the [exact quotient homology theorem](poincare-r03-the-actual-punctured-negative-quotient-of-every-cyclic-branch-receives-exactly-one-homology-half-and-an-orientation-two-class.md). Its actual orientation local system is \(\mathbb Z^\omega\), with \(\omega:\pi_1N\to C_2\) the genuine orientation character. Write the actual branch homology as \(\mathbb Z^{2r}\oplus D\oplus D\), with \(D\) finite, and denote the order-two cyclic group by \(C_2\). Then the following are isomorphism types of genuine integral homology groups, in degrees \(0,1,2,3\):
\[
\begin{array}{c|cccc}
 &0&1&2&3\\ \hline
H_*(N;\mathbb Z)&\mathbb Z&\mathbb Z^r\oplus D\oplus C_2&
 \mathbb Z^r&0\\
H_*(N;\mathbb Z^\omega)& C_2&\mathbb Z^r\oplus D&
 \mathbb Z^{r+1}&0\\
H_*(N,\partial N;\mathbb Z)&0&\mathbb Z^{r+1}\oplus D&
 \mathbb Z^r\oplus C_2&0\\
H_*(N,\partial N;\mathbb Z^\omega)&0&\mathbb Z^r\oplus D\oplus C_2&
 \mathbb Z^r&\mathbb Z
\end{array}
\]
No canonical direct sum, homeomorphism classification, or claim about an arbitrary nonorientable manifold is meant.

## 1. Actual sign-coefficient first homology

Let \(G=\pi_1(W_m^\circ)\) for the actual punctured covering manifold. The genuine boundary-loop section in the quotient theorem identifies \(\pi_1N\) with \(G\rtimes C_2\); choose its actual order-two representative \(s\). Take a finite presentation \(\langle x_i\mid R_a\rangle\) of \(G\). Conjugation by \(s\) is an automorphism \(\vartheta\) of \(G\) of order two, inducing exactly the genuine \(T\)-action on \(L=H_1(W_m;\mathbb Z)\). Write its values \(\vartheta(x_i)\) as words in the genuine generators. Thus a presentation of the actual quotient group consists of the \(x_i,s\), and relators
\[
       R_a,\qquad s^2,\qquad s x_i s^{-1}\vartheta(x_i)^{-1}.
\]
The genuine orientation sign coefficient sends every \(x_i\) to \(+1\) and \(s\) to \(-1\). First homology with these local coefficients depends only on the marked group and its module; it can be computed from this presentation complex, whose universal cover is simply connected, using its cellular chain in degrees zero to two. In degree one its boundary map sends the \(x_i\)-coordinates to zero and the \(s\)-coordinate to \(-2\) in \(\mathbb Z\). Hence the integral one-cycles are exactly the \(x_i\)-coordinates.

For clarity, the sign-evaluated cellular boundary of a word relator is computed by traversing its letters, with each oriented edge weighted by the sign of the preceding path (and reversing an edge with the inverse path coefficient). This is exactly the Fox derivative rule. The \(R_a\) stay in the kernel \(G\), and give the ordinary abelianization relations for \(L\). The relation \(s^2\) gives \(1-1=0\) in the \(s\)-coordinate and no others. In the conjugation relator, the \(s,s^{-1}\) edges have coefficients \(1,-1\), because the intervening \(x_i\) has positive sign; their sum is zero. The intervening \(x_i\) edge has coefficient \(-1\) and the final inverse word contributes the negative of its ordinary abelian class. Thus its boundary is \(-[x_i]-[\vartheta(x_i)]\) in the \(G\)-coordinates. The actual twisted homology is therefore
\[
                 H_1(N;\mathbb Z^\omega)\cong L/(1+T)L .
\]
This computation uses the actual existence of the order-two section; no nontrivial extension transgression is ignored.

At an odd prime the latter coinvariants are the negative sign eigenspace, with exactly the same primary multiplicities as the positive one by the actual anti-isometry of the torsion linking form. Over \(\mathbb Q\) the two eigenspaces have equal rank \(r\) by actual deck inversion with neither \(1\) nor \(-1\) as deck eigenvalue. At two, apply verbatim the genuine semilinear module calculation in §3 of the quotient theorem, with the integral module involution \(-T\) in place of \(T\). This still conjugates \(t\) to \(t^{-1}\), squares to \(1\), and all the true automorphisms \(u,\bar u,u-\bar u\) are unchanged. The explicit decomposition \(x=a+ub\), with both \(a,b\) fixed by \(-T\), and the exact norm formula for \(1-T\) show that \(L/(1+T)L\) again has one half of every two-primary elementary-divisor multiplicity. Thus the genuine twisted first homology is \(\mathbb Z^r\oplus D\). Its zeroth homology is \(C_2\), the coinvariants of the orientation sign on \(\mathbb Z\). Both ordinary and sign-coefficient relative \(H_0\) vanish: the boundary is nonempty and a genuine boundary component surjects onto the corresponding absolute \(H_0\). For the sign system, this restriction is nontrivial on either actual \(\mathbb{RP}^2\), and a point generator maps onto the absolute \(C_2\).

## 2. Actual compact manifold duality and the remaining groups

The ordinary \(H_1\) was established in the quotient theorem. The genuine Poincaré–Lefschetz duality with the orientation system gives \(H_2(N;\mathbb Z)\cong H^1(N,\partial N;\mathbb Z^\omega)\) and \(H_2(N;\mathbb Z^\omega)\cong H^1(N,\partial N;\mathbb Z)\). The cellular sign complex uses a self-dual rank-one integral local system (the inverse of either sign is itself), so its cochain complex is the integral dual of its finite free cellular chain complex. The ordinary universal coefficient exact sequence applies to both complexes. In either relative complex \(H_0=0\), as checked above, so the Ext term in degree-one cohomology is zero, and \(H^1\) is free. This proves both absolute degree-two groups have no torsion. Their ranks follow from the finite Euler characteristic \(\chi(N)=1\), also the alternating rank for the rank-one sign system. Absolute degree three vanishes for both systems, by duality with relative degree-zero cohomology, which is zero for the connected manifold with nonempty boundary (a locally constant section vanishing on the boundary vanishes identically). Thus the ordinary degree-two rank is \(r\) and the sign-coefficient degree-two rank is \(r+1\), since sign \(H_0\) has rank zero.

Finally apply the ordinary and sign local coefficient universal coefficient sequences to the already computed absolute homology, and use genuine manifold Poincaré–Lefschetz duality in the form
\[
 H_i(N,\partial N;\mathbb Z)\cong H^{3-i}(N;\mathbb Z^\omega),
 \qquad
 H_i(N,\partial N;\mathbb Z^\omega)\cong H^{3-i}(N;\mathbb Z).
\]
For finitely generated abelian groups the Hom term is free and \(\operatorname{Ext}^1(D,\mathbb Z)\cong D\) as a group, likewise for \(C_2\). The resulting group-type short exact sequences split as abelian groups, without a canonical splitting. These calculations give exactly the last two rows of the displayed table, including the genuine integral relative orientation class in degree three and no untwisted relative class there. All arguments use the actual branched action and its true punctured orientation quotient. \(\square\)
