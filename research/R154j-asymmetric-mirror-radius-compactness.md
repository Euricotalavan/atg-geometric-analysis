# R154j. Asymmetric large second mirror radius: a compact radius reduction

For every finite \(B\ge1\) there is \(R(B)\) such that the R152 mirror-tower 26-wire slate is impossible when \(1\le r_1\le B\) and \(r_2\ge R(B)\). All station positions are covered. Combined with the [gap-free theorem](R154i-large-mirror-all-stations.md) for sufficiently large smaller radius \(r_1\), this places every candidate in the mirror architecture with \(r_1\ge1\) inside a bounded radius region. Coincident radii remain a boundary of that region, and no assertion about \(r_1<1\) or the unresolved intermediate region is made here.

Write \(r=r_1\) and \(R=r_2\), and use the notation \(G,d,V,K,f,h,\psi,p,\epsilon,\eta\) of [the large-mirror proof](R154i-large-mirror-all-stations.md); in particular \(f=\log\cosh s,\ h=\operatorname{sech}^2s,\ L=\log2\). Three exact shared stations force \(0<s_0<b<s_1<s_2\) and equality of the two divided slopes of \(V\). We will again show the left slope is strictly larger.

## Uniform asymmetric limits and the cap on \(s_0\)

Define
\[
 W_r=G_r-2r f,\qquad V_\infty=f^2-s^2,\qquad E_R=2(R+f)\epsilon_R+\epsilon_R^2.
\]
The exact identity
\[
 V=W_r+\frac r{R-r}(W_r-V_\infty-E_R)
\]
gives uniform convergence of \(V'\) and \(V''\) to \(W_r'\) and \(W_r''\) on \(s\ge0,\ 1\le r\le B\). Indeed the derivative bounds of the preceding large-mirror proof make \(E_R'\) and \(E_R''\) uniformly small, and the remaining derivatives in parentheses are uniformly bounded there. The cap follows from \(K(s_0)+m_\infty s_0+C_\infty<0\) and \(s_0<1\). On \([0,1]\), \(K=2f+(V_\infty-W_r+E_R)/(R-r)\to2f\) uniformly. Also \(m_\infty\to2\) and \(C_\infty\to-2L\), uniformly in the same radius range. Thus \(s_0\le \mu+o(1)\) where
\[
 \mu=(\log3)/2,\qquad \mu+f(\mu)=L .
\]

Write \(\delta_r=d_r^2-(s+\log\cosh r)^2\), \(P=\psi(s+f-L)\), and \(\chi_R=\delta_R-2R\psi-P\) as in the preceding proof. Subtracting the asymptotic affine line of \(V\) gives \(J=(R\delta_r-r\delta_R)/(R-r)\). Define \(J_r^\circ=\delta_r-2r\psi\). Then
\[
 J=J_r^\circ+\frac r{R-r}(J_r^\circ-P-\chi_R).
\]
On bounded station windows both \(J,J'\) converge uniformly to \(J_r^\circ,(J_r^\circ)'\). The convergence has a useful relative tail: for \(s\ge2\),
\[
 |J-J_r^\circ|+|J'-(J_r^\circ)'|=O_B(R^{-1}s e^{-2s}).
\]
For example \(|\chi_R|+|\chi_R'|\lesssim (R+s+1)e^{-2R}e^{-2s}\) as already proved, and \(P,P',J_r^\circ,(J_r^\circ)'\) are \(O_B(s e^{-2s})\). For the last estimate, interchange the roles of \(s,r\) in the exact quadratic: \(d_r=s+\log\cosh r+e^{-2s}\tanh^2r+O(e^{-4s})\), with the differentiated expansion \(-2e^{-2s}\tanh^2r+O(e^{-4s})\) for the remainder after subtracting \(s+\log\cosh r\). The constants are uniform on \(1\le r\le B\). Thus there are \(S_B,c_B>0\) such that
\[
 J_r^\circ(s)>c_Bs e^{-2s},\qquad (J_r^\circ)'(s)<-c_Bs e^{-2s}\qquad(s\ge S_B).
\]
These follow by squaring the expansion and subtracting \(2r\psi\); the respective leading terms are \(2s\tanh^2r\,e^{-2s}\) and \(-4s\tanh^2r\,e^{-2s}\), with errors \(O_B(e^{-2s}+s e^{-4s})\). The same strict signs hold for the finite-radius \(J,J'\) beyond this fixed cutoff when \(R\) is sufficiently large.

## The short station is strictly below the affine line

For \(0\le s\le\mu\), \(P(s)\le0\). Also \(J_r^\circ=P+\chi_r\), where
\[
 \chi_r=2(r+f)\epsilon_r-2(r+s-L)\eta_r+\epsilon_r^2-\eta_r^2 .
\]
For \(r\ge1,\ 0\le s\le .56\), write \(p=e^{-2r}<1/7\). Rationalizing the exact log argument for \(\epsilon_r\) gives
\[
 \epsilon_r=\log\left(1+
 \frac{2p(1-h)}{\sqrt{(1+p)^2-4ph}+1-p}\right),
 \qquad 0\le\epsilon_r\le\eta_r,\qquad
 \epsilon_r/\eta_r\le\tfrac43 s^2 .
\]
Indeed the square root is at least \(1-p\), \(\eta_r\ge p/(1+p)\), and \(1-h=\tanh^2s\le s^2\). Now \(\frac43s^2(r+f)<r+s-L\) in this range: use \(f\le s^2/2\), reduce to \(r=1\) because the right-minus-left coefficient of \(r\) is positive, and split at \(s=.2\). The left endpoint bound in the first interval is less than \(.055\) while the right is greater than \(.3\); in the second the left is below \(.485\) while the right is greater than \(.5\). Hence \(\chi_r<0\). This establishes \(J_r^\circ(s)<0\) on \([0,\mu]\). Compactness in \(r\in[1,B]\) extends the strict upper negativity to some uniform interval \([0,\mu+\rho]\). Since \(s_0\le\mu+o(1)\) and the finite-radius \(J\) converges uniformly on that interval, \(J(s_0)<0\).

## A single maximum yields a strict three-region envelope

Let \(d=d_r(s)\) and \(U(d)=(d\cosh d-\sinh d)/\sinh^3d\). The R152 derivative calculation gives
\[
 W_r''(s)=2h(s)[\tanh^2r\,U(d)\cosh^2d-r] .
\]
The bracket strictly increases in positive \(s\): \(d\) increases and \(U(d)\cosh^2d\) strictly increases. At zero the bracket is \(r(\coth r-1)-1<0\), since \(e^{2r}>1+2r\). It tends to infinity as \(s\to\infty\). Thus \(W_r''\) changes sign exactly once, from negative to positive. Its derivative starts at zero and tends to \(\lambda_r=2(\log\cosh r-r)<0\), increasing to that limit after the inflection. Therefore \(W_r'\) crosses \(\lambda_r\) exactly once before the inflection, say at \(a\). As \(J_r^\circ\) is \(W_r\) minus its affine asymptote, \(J_r^\circ\) strictly increases up to \(a\), strictly decreases thereafter, and has limit zero. In particular \(J_r^\circ(a)>0\).

For each fixed \(r\), choose \(a_-<a<a_+\) close to \(a\), with \(a_+\) before the inflection. Choose \(\gamma>0\) such that \(J_r^\circ>\gamma\) throughout \([a_-,a_+]\) and \((J_r^\circ)'(a_-)<\gamma/(4a_+)\). This is possible by continuity at the strict maximum. The derivative is decreasing on \([a_-,a]\), and negative beyond \(a\), so \(\sup_{s\ge a_-}(J_r^\circ)'(s)<\gamma/(4a_+)\). Also \(W_r'(a_-)>\lambda_r\) while \(W_r'\le\lambda_r\) on \([a_+,\infty)\).

These comparisons persist for \(V,J\) when the smaller radius is in some neighborhood of the fixed \(r\) and the larger radius is sufficiently large. This follows from the uniform derivative convergence, continuity in the smaller radius (uniform for derivatives in the tails, by the same exponential bounds or the uniformly bounded mixed derivatives of \(E_r\)), and compactness on finite station windows. For \(J>0\) and \(J'<0\) after \(a_+\) one uses strict bounded-window margins up to \(S_B\) and the relative tail beyond it. Now:
- If \(s_1\le a_-\), \(V''<0\) through \(a_+\), and beyond \(a_+\) its derivative is strictly below \(V'(a_-)\). The left divided slope is therefore strictly above \(V'(s_1)\) and the right at most \(V'(s_1)\).
- If \(a_-\le s_1\le a_+\), the left divided slope of \(J\) exceeds \(\gamma/(2a_+)\), since \(J(s_0)<0\), \(J(s_1)>\gamma/2\), and \(s_1-s_0\le a_+\). The right is less than \(\gamma/(2a_+)\) by the derivative upper bound.
- If \(s_1\ge a_+\), the left divided slope of \(J\) is positive and the right negative.

A finite subcover of the compact smaller-radius interval gives one sufficiently large upper-radius threshold for the entire interval. All three cases contradict the necessary station equality.


## Removing the unit lower-radius assumption in the asymmetric compactness theorem

The asymmetric threshold theorem from the preceding proof holds for **every compact positive interval** \(0<a\le r_1\le B\): there exists a finite \(R(a,B)\) excluding the 26-wire mirror slate when \(r_2\ge R(a,B)\), all stations included. Combined with the gap-free large-smaller-radius theorem, this places every mirror candidate with \(r_1\ge a\) in a bounded radius region, without requiring \(a\ge1\). It does not supply a threshold uniform as \(a\downarrow0\).

The sole substantive change is proving \(J_r^\circ(s)<0\) for \(0\le s\le\mu=(\log3)/2\) also when \(r<1\). Recall \(J_r^\circ=\delta_r-2r\psi(s)\), \(\delta_r=d_r^2-(s+\log\cosh r)^2\), and \(\psi(s)=\log(1+e^{-2s})\).

For \(0<r\le1/2\), strict concavity of \(z\mapsto\operatorname{acosh}(z)^2\) and the supporting tangent at \(\cosh s\) give
\[
 \delta_r(s)\le d_r(s)^2-s^2\le 2s\coth s\,(\cosh r-1).
\]
Use the continuous derivative value at \(s=0\). The function \(s\coth s\) strictly increases and is \(\log3<1.1\) at \(\mu\); \((\cosh r-1)/r\) strictly increases in \(r>0\). Thus
\[
 \delta_r(s)/r\le 2.2\, [2(\cosh(.5)-1)]<2\log(4/3)\le2\psi(s).
\]
The strict numerical middle inequality is checked in the [standalone Q54 supplement](../code/atg-r154-asymmetric-compactness-arbitrary-positive-lower-radius-q54.mjs) with a margin exceeding \(0.0138\).

On \(r\in[.5,1]\), \(s\in[0,.56]\), the same supplement evaluates the actual \(J_r^\circ\) by directed interval subdivision. It uses 65 accepted leaf cells and proves an upper bound below \(-.0114\) throughout. This supplies the middle radius region. For \(r\ge1\) retain the explicit analytic inequality of the asymmetric theorem.

All remaining convergence, tail and finite-neighborhood arguments in that theorem work verbatim on \([a,B]\). For the elementary derivative bounds involving the smaller radius, the compact logarithm formula is simply used on \(p\in[0,e^{-2a}]\) rather than \([0,e^{-2}]\); it is smooth since its discriminant is bounded below by \((1-e^{-2a})^2>0\). In the far \(s\)-tail the lower comparison factor is \(\tanh^2a>0\). Constants are permitted to depend on \(a,B\), exactly as in the stated radius threshold. This gives a compact radius reduction for every fixed exclusion of the degenerate \(r_1=0\) boundary. This bounds the radii only; it does not bound station positions uniformly as \(r_2-r_1\to0\), or make a boundary solution a finite witness.
