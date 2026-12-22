# A dense positive-radius serial optical mesh forces axial margin collapse

**Scope.** This is a necessary condition for the regular serial reflected atlas with folded foci \(F_i=(-\log\cosh a_i,0)\), the standard common axial route, increasing positive target radii, strictly inward supported old contacts, and the required strictly rightward normals and advancing, correctly oriented terminal curvatures. The terminal curves must be the genuine earlier-owner graphs. This is not a statement about other geometric or spectral realizations. It also does not preclude vanishing-margin solutions.

Take a family of such finite optical data having four consecutive radii \(a_{i-1}<a_i<a_{i+1}<a_{i+2}\) whose total spread \(\eta=a_{i+2}-a_{i-1}\) tends to zero inside a fixed compact positive radius interval. Use the true axial transverse notation \(W_j,R_j\) (terminal projected velocity and actual final leg), \(w_j=W_j/R_j\). Then, writing \(A=a_i\), one has in that four-site block
\[
 |w_i|^2=\operatorname{csch}^2 A+O(\eta),\qquad
 |w_{i+1}|^2=\operatorname{csch}^2 A+O(\eta),\qquad
 |w_i w_{i+1}|=\operatorname{csch}^2 A+O(\eta).
\]
The constants depend only on the chosen compact positive radius range, not the ratios of successive gaps. In particular the upper margin of the genuine adjacent curvature gate between those two interior foci is \(O(\eta)\). If the family also routes a farther source whose radius tends to a fixed \(D>A_*>0\), \(A\to A_*\), the genuine older-owner phase map at the second interior owner has derivative of order inverse gap; see §3.

## 1. Exact eliminated angular recurrence

Let \(\ell_j=a_j-a_{j-1}\), \(\lambda_j=\coth a_j\), \(d_j=\lambda_{j-1}-\lambda_j>0\). From the previous *actual axial focus* the terminal advance is \(\delta_j\), its remaining length \(R_j=\ell_j-\delta_j\), and \(K_j=\delta_j/R_j>0\). The focus-to-focus axial vector is an ordinary segment, so the axial geometry and differentiation at this common phase use the same real station as the optical atlas. In the R162 transfer notation the formal transverse state at the old focus has
\[
 q(F_{j-1};\lambda)=(\lambda-\lambda_{j-1})/w_{j-1},\qquad
 \omega(F_{j-1};\lambda)=w_{j-1}+v_{j-1}(\lambda-\lambda_{j-1})
\]
for some scalar \(v_{j-1}\). This affine-in-\(\lambda\) statement is about first variation at zero, not about distances at nonzero phases. The exact identities used here are derived by travel, true previous-owner reflection and the determinant-one transfer, as in R162, with the actual gap in place of unit radii differences.

At the next station,
\[
 w_j=K_j w_{j-1}-d_j\left(\frac{1}{R_j w_{j-1}}+K_jv_{j-1}\right),\qquad
 v_j=\frac{K_jw_{j-1}-w_j}{d_j}+\frac{1}{R_jw_j}.
\]
Indeed \(W_j=q+\delta_j\omega\) at \(\lambda_j\), while differentiating the exact outgoing angular rate \(W(\lambda)/R_j+(\lambda-\lambda_j)/W_j\) gives the second relation. Write \(p_j=-w_jw_{j+1}=|w_jw_{j+1}|\), since successive signs are opposite. The actual terminal relationship \(C_j=(R_j/\delta_j)(\ell_j w_j-q(F_{j-1};\lambda_j))\), with \(C_j\) opposite in sign to \(w_j\), gives precisely
\[
 0<p_{j-1}<d_j/\ell_j.
\]
Eliminate \(v_i\) from the next recurrence. With \(B=d_{i+1}/d_i>0\), the result is the weighted identity
\[
 w_i^2=\frac{1}{1+B}\left(\frac{d_{i+1}}{\delta_{i+1}}-\frac{p_i}{K_{i+1}}\right)
       +\frac{B}{1+B}\left(\frac{d_i}{R_i}-K_i p_{i-1}\right).
 \tag{1}
\]
No boundedness of \(v_i\), and no lower or upper bound on \(B\), is needed. This is the useful exact cancellation for noncomparable gaps.

## 2. Uniform local estimates and vanishing slack

Put \(\beta_j=\operatorname{artanh}((\log\cosh a_j-\log\cosh a_{j-1})/\ell_j)\). This lies strictly between the two radii by monotonicity of \(\tanh\). For the old leftward rapidity \(\gamma_{j-1}\), the rightward normal at new owner \(j\) is equivalent to \(\gamma_{j-1}<\beta_j\), and \(\gamma_j=2\beta_j-\gamma_{j-1}\). Thus the two successive rightward tests at \(i,i+1\) give
\[
 2\beta_i-\beta_{i+1}<\gamma_{i-1}<\beta_i.
\]
Consequently \(\gamma_{i-1},\gamma_i,\gamma_{i+1}=A+O(\eta)\) with uniform constants. For \(j=i,i+1,i+2\), the true axial formula
\[
 \delta_j/\ell_j=\frac{1-\tanh^2\beta_j}{2(1-\tanh\beta_j\,\tanh\gamma_{j-1})}
\]
gives \(\delta_j/\ell_j=1/2+O(\eta)\), \(R_j/\ell_j=1/2+O(\eta)\), \(K_j=1+O(\eta)\), with denominators uniformly separated from zero on the fixed radius range. The smooth mean value identity yields \(d_j/\ell_j=\operatorname{csch}^2 A+O(\eta)\).

The upper curvature bound for each product and (1) give
\[
 w_i^2\ge\operatorname{csch}^2 A-O(\eta),\qquad
 w_{i+1}^2\ge\operatorname{csch}^2 A-O(\eta).
\]
Since \(p_i^2=w_i^2 w_{i+1}^2\le(\operatorname{csch}^2 A+O(\eta))^2\), and \(\operatorname{csch}^2 A\) is bounded below by a positive number on the compact interval, both lower bounds imply the corresponding upper bounds. Thus \(d_{i+1}/\ell_{i+1}-p_i=O(\eta)\) uniformly even for gaps shrinking at quite different rates. The actual second interior angular combination also obeys
\[
 |C_{i+1}|=\frac{R_{i+1}\ell_{i+1}}{\delta_{i+1}|w_i|}
           \left(\frac{d_{i+1}}{\ell_{i+1}}-p_i\right)
   =O(\ell_{i+1}\eta),
 \qquad |\Gamma_{i+1}|=|C_{i+1}|/(2R_{i+1})=O(\eta).
\]
Thus vanishing signed angular-order margins are inherent to a dense regular axial mesh, not an artifact of a particular released initial jet.

## 3. A distant tested focus forces a large true owner-phase derivative

Let a farther actual source have radius \(D_n\to D>A_*\), with \(a_i\to A_*\). At the second interior owner \(j=i+1\), its transverse state evaluated at the genuine common axial station satisfies
\[
 \partial_\lambda W_j
   =R_j\frac{K_jw_{j-1}-w_j}{d_j}.
\]
This comes from station advance and the same exact affine identity as in §1. Along a subsequence with \(\sigma=\operatorname{sgn}w_j\) fixed, the previous result gives \(w_j\to\sigma\,\operatorname{csch} A_*\), \(w_{j-1}\to-\sigma\,\operatorname{csch} A_*\), and \(R_j/d_j\to(2\operatorname{csch}^2 A_*)^{-1}\). Hence \(\partial_\lambda W_j\to-\sigma\sinh A_*\). Its own value \(W_j(\lambda_j)=R_j w_j\) tends to zero, whereas the far source gives
\[
 W_j(\coth D_n)\longrightarrow
 \sigma\sinh A_*(\coth A_*-\coth D).
\]
Because the physical tangent at the zero station and incoming direction there are shared, its own and the far source's abscissa velocities have ratio \(W_j(\coth D_n)/W_j(\lambda_j)\). In the actual older graph's phase parameter \(u\), differentiating the incoming intersection \(P_j(u(t))\) gives precisely this ratio for \(u'(0)\). Thus, independently of subsequence sign,
\[
 \ell_j u'(0)\longrightarrow
 2\sinh^2 A_*(\coth A_*-\coth D)>0.
\]
This rules out a uniform Lipschitz older-owner phase map for any nested family refining such positive X radii while still feeding a distant focus. It does not rule out a wider previous owner horizon, rescaled nonuniform phase charts, nonlinear flattening over short intervals, or a different geometric realization; a large derivative at the initial station alone gives no upper bound on a whole nonlinear phase interval. It is also distinct from the collapsing-to-zero radius scale and the fixed-space spectral finite-grid limit.
