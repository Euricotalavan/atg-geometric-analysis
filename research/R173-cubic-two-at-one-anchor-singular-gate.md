# R173: two exterior outsiders at one anchor endpoint force a singular feed

**Scope.** As in the cubic exactly-one-anchor theorem, the literal-book occupancy is \(3+2+2+1\) on open pages, p–q in the triple is the only omitted wire, their normalized depths are guarded, the five exterior physical depths are \(O(\varepsilon^3)\), and a separated exact exterior double A gives normalized anchors \(0,1\). Assume exactly two other exterior labels K,L tend to normalized longitude 0; the remaining exterior label J tends to \(r\notin\{0,1\}\). Then the A0 and K,L limiting cubic depths vanish; p and q use the same H orientation. In the notation below their common signed derivative value satisfies \(G=c/10\). More precisely, J is either N with \(0<r<1,\ d_J=3w_r/5\), or D with \(r>1,\ b=-3c(r-1)/5,\ d_J=-w_r/2\). The proof does not exclude those singular cases. No additional endpoint or multiscale inference is made.

## First cubic and orientation gates

Use the same notation and formulas (1),(2) of the exactly-one-anchor theorem, with \(c<0,\ \eta=2\ell+w,\ \chi=2d+w\). In particular K,L at 0 have \(a d_i=0\). If \(a>0\), their cubic depths vanish; their rows force J to be D positive. An opposite H sign for q contradicts \(Z_i+Y_i=-2a\ne0\) at K; a same sign gives the nonzero horizontal derivative \(-va/3\) at K and zero normalized vertical derivative, contradicting the exact p/q reference comparison using J to bound the heading. Thus \(a=0\). If \(d_K>0\) (likewise L), opposite H sign is impossible at K. The same-sign horizontal derivative here is \(-2\eta'(0)d_K\), and has zero vertical counterpart, so \(\eta'(0)=0\). This means \(b=-c/2\) and \(\eta=c x^2\). Consequently J is D positive; its exact K row must be a cross, and \(-\eta(r)\chi_K=4d_Jd_K\) forces \(\ell(r)=0\), contradicting \(b=-c/2\) and \(r\ne0\). Hence \(a=d_K=d_L=0\).

Let T be the third triple-page label. Its exact feed to p and any one outsider with \(w\ne0\) imply that T approaches the spine and its normalized raw ordinate is \(O(\varepsilon^2)\); this uses only p and J, not q. Indeed if T remains off-spine its exact p wire fixes the H sign to agree with p, the J feed makes the limiting normalized ordinate equal to p's, and the common guarded derivative of the p and T feeds to J makes the p–T chord asymptotically horizontal by the nonzero normalized vertical derivative. The anchored determinant expansion then contradicts their exact same-page gap, even for coinciding limits. If T tends to the spine more slowly than \(\varepsilon^2\), its p feed forces the unflipped H branch (otherwise the transverse displacement would be too large), and its direct exact J feed has nonzero leading difference at order \(\varepsilon^2|y_T|\) in rescaled squared units, since \(w_J\ne0\). These are precisely the local relative estimates from the “third triple-page label” part of the companion same-page-double theorem.

For clarity use \(\Psi_P^\sigma(R)=d_H(P,\Phi_\sigma(R))^2/\varepsilon^2-|P_{\rm raw}-R|^2\) on the raw reflected-anchor chart, without an added book correction. An exact T feed to a same-page reference is \(\Psi=0\). If the p,q H signs were opposite, their two \(\Psi/\varepsilon^2\) limit functions in \((x,U=u/\varepsilon^2)\), divided respectively by \(2v_p,2v_q\), are
\[
 w_p(x)+(1-\sigma)U,\qquad w_q(x)+(1+\sigma)U .
\]
Both force \(x_T=0\) or 1 and \(U_T=0\). In either signed branch their \(C^1\) limiting Jacobian there is invertible: one row is axial with \(w_i'(x_T)\ne0\), the other has transverse coefficient 2. The anchor is an exact zero of both actual equations (both ordinary reference-to-anchor chords are the matched book distances), and by integrating the Jacobian on the connecting segment the only nearby common zero is that anchor. An actual T cannot be the anchor, even when it has the same limiting position. Thus p,q have the same H sign.

## Regular candidate roots and the mixed-signed pair on the endpoint

Put \(e=\eta'(0)\), \(D_0=2c(G-c/10)\), and suppose first that \(eD_0\ne0\). Use the exact outside candidate maps \(F^\sigma=(\Xi_p^\sigma/\varepsilon^2,J^\sigma_\varepsilon)\), defined in the exactly-one-anchor theorem by adding \(-4h_p h(R)\) to the ordinary squared-feed residual and taking the relative q−p difference. Their all-branch local calculations hold here as well: any actual K or L is an exact zero, both maps have invertible limiting Jacobians at 0, and their expansion divided by the actual positive scaled A0 depth \(a_\varepsilon\) fixes the endpoint candidate values
\[
 \begin{array}{c|ccc}
 \sigma& x/a_\varepsilon & U/a_\varepsilon
      & h(R)/(\varepsilon^2 a_\varepsilon)\\ \hline
 - &2/e &(ce-D_0)/e^2&D_0/e^2\\
 + &2c/D_0 &(ce-D_0)/D_0&c^2/D_0 .
 \end{array}\tag{3}
\]
Depth positivity forces \(D_0>0\). One exact zero per sign in this small neighborhood implies K,L use opposite signs: two marks of the same sign and same input would give identical H marks and hence cannot match their positive K–L distance (even on different pages).

There is a relative improvement to (3) when the displayed two transverse limits both vanish. Because \(F^+(x,0)=F^-(x,0)\) exactly, the difference \(F^+(x,U)-F^-(x,U)\) is exactly \(U\) times a smooth vector, with limiting vector at the origin \((-4v,4c-4\kappa)\) from the previous Jacobian calculation. Subtract the two exact zero equations, evaluate the branch difference at the minus site, and integrate the plus Jacobian along their connecting segment. This proves
\[
 U_+/U_-\longrightarrow e^2/D_0>0,\qquad
 |x_+-x_-|\le C|U_-|.
 \tag{4}
\]
Indeed the plus inverse times the branch-difference vector has transverse correction \(e^2/D_0-1\) with the sign from solving \(F^+(R_+)-F^+(R_-)=-[F^+(R_-)-F^-(R_-)]\). If \(U_-=0\) both maps agree and local uniqueness would give coincident H marks, again impossible, so division in (4) is valid. This proof is independent of the size of \(U_-/a_\varepsilon\).

The true H squared gap minus ordinary folded squared gap of these opposite-sign sites is \(4\varepsilon^4 U_+U_-\) plus an error \(O(\varepsilon^6 U_-^2)\) in rescaled squared units. To see this, change the sign of one ordinary ordinate first, so \(4\varepsilon^4 U_+U_-\) is the explicit Euclidean change. The anchored same-sign comparison then has leading term of size \(O(\varepsilon^6 U_-^2)\) by (4), and its analytic diagonal-quadratic remainder has still smaller order. By (4) the total is positive. Thus K,L must lie in different pages. Their exact book squared correction is \(4h(R_+)h(R_-)\), and dividing by \(4\varepsilon^4 a_\varepsilon^2\) using (3) gives
\[
 (ce-D_0)^2=c^2D_0 .
 \tag{5}
\]
In particular both leading transverse ratios in (3) are nonzero.

The endpoint label that mates with J in its double has the same transfer sign as J, since opposite signs would give a nonzero difference of order \(\varepsilon^4a_\varepsilon\) in their exact same-page ordinary squared gap. Explicitly J has nonzero limiting reflected ordinate \(U_J\) in any pure type considered here. With one endpoint near the anchor the common-sign anchored defect is \(O(\varepsilon^6 a_\varepsilon)\) for either choices of signed inputs, since the analytic defect vanishes at \(R=0\) and is quadratic in transverse ordinates on the simultaneous sign-symmetric signed chart. Therefore it cannot cancel the nonzero signed Euclidean change \(4\varepsilon^4 U_J U_K\). In the common-sign case the exact same-page row instead forces, from the anchored leading determinant,
\[
 U_K/x_K\longrightarrow U_J/r.
 \tag{6}
\]
The other determinant tends to \(-U_J\) after extracting the factor \(\varepsilon^2\). The analytic next coefficient has \(O(\varepsilon^4a_\varepsilon)\) after extracting its explicit \(\varepsilon^4\): in variables \((x,U)\) it is \(O(\varepsilon^4)\) in first derivatives, by sign symmetry and axial vanishing, and equals zero at the first anchor. Thus the defect remainder is \(O(\varepsilon^8a_\varepsilon)\), enough even when \(a_\varepsilon\) is arbitrarily small.

If J is both types, so \(\eta(r)=\chi_J=U_J=0\), then positive depth requires \(r<0\) because \(\eta(r)=0,\ r=1+2b/c\le1\) and \(w_r<0\). Formula (2) for N gives \(G-c/10=d_J/(1-r)+3cr/5>0\), contrary to \(D_0>0\); this eliminates the case where \(U_J=0\). For pure D in (6), K has sign plus and \(U_J/r=(cr+e)/2\). Equations (3),(6) yield \(D_0=-c^2r>0\), so \(r<0\). But the D formula \(G-c/10=b r/(r-1)+3cr/5>0\) then implies \(D_0<0\). For pure N, \(r=1+2b/c\), \(e=-cr\), and K uses the minus branch. From (3),(6),
\(D_0=-c^2r^2-2cd_J\).
Put \(L_0=D_0/c^2>0\). Substituting \(G_N-c/10=d_J/(1-r)+3cr/5\) gives \(L_0(2-r)=r(6-11r)/5\). Since \(r<1\), necessarily \(0<r<6/11\).

## The raw third label excludes every remaining nonsingular case

Use first the pure N option just found when \(e D_0\ne0\). If T has nonaxial limiting longitude \(x_T\), then \(Z_T=-Y_T=w(x_T)/2\) by its exact p and anchor feeds. Its exact J wire gives \(4\ell(x_T)d_J+w(x_T)(Z_J+Y_J)=0\); for N this forces \(\eta(x_T)=0\), hence \(x_T=r\). Its raw cubic ordinate then equals \(\ell(r)=-w_r/2\), whereas J's reflected ordinate is \(\ell(r)-d_J\). The two are separated at cubic scale and both transfers use the flipped sign. Since \(0<r<1\), their anchored determinant product is negative at leading order (the determinant factors after division by \(\varepsilon^2\) are \(r\) and \(r-1\) times their nonzero ordinate difference). But their exact book distance exceeds the ordinary input square, since they are in different pages with both physical depths strictly positive. Thus T is axial in the limit. At an axial endpoint s, \(Z_T=Y_T\) and its exact J row becomes \(-4\ell(s)d_J-2w_rY_T=0\). This excludes s=1 since \(Y_T=2bd_J/w_r>0\) is above the spine \(\ell(1)=-b\). Hence \(x_T=0,Y_T=0\).

For the other case \(e=0,D_0\ne0\), take \(\eta=cx^2,b=-c/2\); J must be D positive and \(r\) outside \([0,1]\). A nonaxial T again gives \(4\ell(x_T)d_J+w(x_T)(Z_J+Y_J)=0\). Substituting D data reduces the left side to \(2bc x_T r(r-x_T)\), so \(x_T=r\), but the raw ordinate \(Y_T=-w_r/2\) exceeds \(\ell(r)\) by \(-cr^2/2>0\), impossible for a raw position on T's page. At axial s=1 the J row gives \(Y_T=\ell(1)\ne0\), forcing unflipped H sign. The limiting ordinary p/q comparison at \(x=1\) in that branch is \(-2cY_T\), which cannot vanish for T. This identity follows explicitly from the ordinary comparison function displayed below. Thus also in this case \(x_T=0,Y_T=0\).

Finally, in the same-sign case the ordinary reference map is
\((\Psi_p^\sigma/\varepsilon^2,(\Psi_q^\sigma-\Psi_p^\sigma)/(\varepsilon^4\Delta u))\).
Its limiting second coordinate is
\[
 \frac{v^2x(x-1)(-2\bar u+4x-1)}{45}
      +4\kappa w(x)-2\sigma w'(x)U+2\kappa(1-\sigma)U.
\]
This follows by adding \(4(m-\kappa)(\ell-U)\) to the outside comparison function. Both reference equations at actual anchor \(R=0\) vanish exactly. At that origin the first Jacobian row, divided by \(2v\), is \((-c,1-\sigma)\); the second row is \((J_x+4m(m-\kappa),\,2\sigma c+2\kappa(1-\sigma))\). For \(\sigma=+1\) invertibility is immediate, and for \(\sigma=-1\) its Schur complement is \(D_0\). Uniform \(C^1\) control along the actual p−q segment is as in the exactly-one-anchor proof, so in either case \(D_0\ne0\) excludes a second common zero tending to \(0\). The actual T cannot be the anchor. This exhausts the nonsingular cases.

We have proved \(D_0=0\). If J has depth zero it is N and (2) would give \(G-c/10=(3c/5)r\ne0\), contradiction. For type N the same formula with \(d_J>0\) gives \(d_J=3w_r/5\) and \(0<r<1\) (since \(r=1+2b/c\le1\)). For type D formula (4) of the exactly-one-anchor theorem gives \(b=-3c(r-1)/5\), \(r>1\), and \(d_J=-w_r/2\). A two-type tie would require an N root \(r<1\) and D \(r>1\), so these two remaining options are pure. Their actual realizability remains open in this note.


## Upgrade: the only remaining local case has \(\eta'(0)=D_0=0\)

Still with the two-endpoint assumptions, suppose \(D_0=0\) but \(e\ne0\). The minus outside map is invertible (its first-column derivative is \(2ve\) and transverse factor \(2e\)), so there is at most one flipped outside zero near the endpoint. From the exact-offset linearization (3), valid for that branch even at \(D_0=0\), it satisfies
\[
 x_-=(2/e+o(1))a_\varepsilon,\qquad
 U_-=(c/e+o(1))a_\varepsilon,\qquad
 h_- = o(\varepsilon^2a_\varepsilon).
 \tag{7}
\]
For plus, the first coordinate of \(F^+\) has limiting U derivative \(-4v\ne0\). Its actual local zero is therefore a graph \(U=U_\varepsilon(x)\), converging in \(C^2\) to \(\eta(x)/2\). This follows from the exact analytic signed chart: the stated reference expansions can be differentiated twice spatially on the compact scaled candidate neighborhood, and the reference difference is integrated along its actual p–q segment first. Its reduced scalar \(j_\varepsilon(x)=J^+_\varepsilon(x,U_\varepsilon(x))\) has limiting polynomial
\[
 j(x)=-D_0x(x-1)-2mc x^2+\frac65 c^2 x^2(x-1).
\]
Indeed substitute \(U=\ell+w/2\) into the exact limiting comparison polynomial in the exactly-one-anchor proof, and use \(G=-\kappa+2v\bar u/15\). Since \(m=-b\le0,\ c<0,\ D_0=0\), \(j''(0)=-4mc-12c^2/5<0\). Thus \(j_\varepsilon\) is strictly concave on a uniform neighborhood of 0. Moreover \(U_\varepsilon(0)/a_\varepsilon\to-1\) by the exact baseline of \(F^+\) and the first-row U derivative. Hence \(j_\varepsilon(0)/a_\varepsilon\to4(m-\kappa)-J_U|_{\sigma=+1}=-2c>0\). A strictly concave function positive at 0 can have at most one negative zero within this neighborhood.

At any plus zero tending to 0 we must have \(|x_+|/a_\varepsilon\to\infty\): otherwise the first row implies a bounded \(|U_+|/a_\varepsilon\), and the scaled exact two rows reduce to \(0\cdot(x_+/a_\varepsilon)=2c\), impossible. Along the first-row graph,
\[
 U_+=(e/2+o(1))x_+,\qquad
 h_+/\varepsilon^2=(c/2+o(1))x_+.
 \tag{8}
\]
These follow from the limiting U derivative of the graph and \(U_\varepsilon(0)=O(a_\varepsilon)\), and the exact affine signed normal. Positive depth therefore requires \(x_+<0\), and there is at most one actual plus zero. This one-sided uniqueness holds also at \(e=0\), though the transverse leading term in (8) then vanishes. Since K,L are distinct with exact mutual gap, they must use opposite branches when \(e\ne0\).

For this opposite-branch pair the ordinary signed squared change is \(4\varepsilon^4U_-U_+\), of nonzero magnitude comparable to \(\varepsilon^4 a_\varepsilon |x_+|\) by (7),(8). Its same-sign anchored correction after flipping one input is \(O(\varepsilon^6 a_\varepsilon |x_+|)\), with no size restriction on \(a_\varepsilon/|x_+|\). Indeed the common-sign anchored defect expressed in the two cubic variable pairs \((x,U),(y,V)\) is \(O(\varepsilon^6)\) in mixed second derivatives on compact neighborhoods: the exact Euclidean comparison starts at order \(\varepsilon^2\) and vanishes quadratically in the simultaneous transverse ordinates \((\varepsilon^2U,\varepsilon^2V)\) by parity and exact axial agreement. It vanishes identically when either pair equals \((0,0)\) by exact anchored distance. Integrate the mixed derivative from both origins to bound its absolute value by \(C\varepsilon^6 (|x|+|U|)(|y|+|V|)\). On the other hand the exact book correction is either zero (same page) or \(4h_-h_+=o(\varepsilon^4 a_\varepsilon |x_+|)\) by (7),(8). The nonzero leading signed change cannot match it. Thus \(e\ne0,D_0=0\) is impossible.

Combining both parts, the sole remaining limiting data are
\[
 e=D_0=0,\qquad b=-c/2,\qquad \eta(x)=c x^2,\qquad
 r=11/6,\quad J\text{ type D}.
\]
The last equality follows from \(b=-3c(r-1)/5\) in the D case above; the N case would require the nonzero simple root r, impossible for \(\eta=c x^2\). This is a necessary singular condition, not a construction or an exclusion of that last case.


## Final upgrade: the double-singular case is also impossible

In fact when \(e=0\) the following argument does not need \(D_0\). As in the raw-label argument above, \(\eta=cx^2\) forces J to be D at \(r\notin[0,1]\), and the exact direct T–J row forces \(x_T\to0,U_T\to0\): a nonaxial T would have to tend to r above the spine, and the limiting ordinary p/q comparison rules out endpoint 1 with its nonzero raw ordinate. The ordinary plus p/q map is always invertible near 0, so any T in the remaining case must use the flipped branch.

Replace the potentially singular q comparison by the exact ordinary direct T–J feed. For a raw candidate \(R=(x,\varepsilon^2U)\), let
\[
 B_J^\sigma(x,U)=
 \frac{d_H(H_J,\Phi_\sigma(R))^2/\varepsilon^2-
       |J_{\rm raw}-R|^2}{\varepsilon^4}.
\]
This residual vanishes at T. At 0 its exact value is \(4 h_{A0}h_J/\varepsilon^4=4a_\varepsilon d_{J,\varepsilon}\), because the anchor-to-J H wire is exact and its true book square differs from the raw ordinary square by the product of depths. The depth-product expression is exact in the normalized chart. In \(C^1\) this residual tends to
\[
 -4\ell(x)d_J-2U(\sigma Z_J-Y_J).
\]
Indeed the H longitude of J shifts from its raw longitude by \(\varepsilon^4(2m d_J+o(1))\), its H and raw squared transverse coefficient difference is \(-4\ell(r)d_J\), and the ordinary anchor transfer of the raw candidate has only \(O(\varepsilon^6)\) longitudinal shift in this bounded cubic patch. The squared-distance curvature residual between these shallow inputs is \(O(\varepsilon^6)\) in \(C^1(x,U)\) by analyticity and axial vanishing. These terms give the displayed formula before taking its first derivative.

For \(\sigma=-1\) the Jacobian of \((\Psi_p^-/(\varepsilon^2\,2v),B_J^-)\) at 0 tends to
\[
 \begin{pmatrix}
 -c&2\\
 -4m d_J&4\ell(r)
 \end{pmatrix}.
\]
It is invertible: eliminate \(U=cx/2\) using the first row, then the remaining factor is \(2c(\ell(r)-d_J)=2c U_J\ne0\) since \(2m=c\) and \(U_J=c r^2/2\). At the actual anchor the first coordinate is exactly 0 and the second is \(O(a_\varepsilon)\). Integrating the Jacobian between anchor and T therefore gives \(x_T,U_T=O(a_\varepsilon)\), and its first row further gives \(U_T=(c/2)x_T+o(a_\varepsilon)\). But the actual signed normal depth of T satisfies
\[
 h_T/\varepsilon^2=
 -a_\varepsilon+(m+o(1))x_T-(1+o(1))U_T
 =-a_\varepsilon+o(a_\varepsilon)<0.
\]
The sign is impossible for the raw triple-page point. This concludes the full no-go for two outsiders at one endpoint with the third distinct and nonaxial, within the initial cubic and guarded scope. The final assertion supersedes both earlier necessary-condition statements.
