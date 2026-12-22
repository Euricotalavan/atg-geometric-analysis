# R168 finite extension: interior ratio collapse in balanced large-anchor layouts

This extends the R168 **normalized leading** macro result to actual finite hyperbolic distance tables. Consider a sequence of balanced literal \(2+2+2+2\) four-page layouts with at least 27 exact wires, choosing a double anchor page disjoint from the one possible omission (pad by an arbitrary omission if all wires are claimed). Unfold the other six against it as in R167: anchors \((\pm a,0)\), six folded sites \((x_i,bY_i)\), where \(b\) is their maximum altitude, \(0<Y_i\le1\), and spine \(y=b(\ell+\nu x)\) with \(\ell>a|\nu|\). Assume \(a\to\infty\), \(b=o(a)\), and \(x_i/a\to\xi_i\in(-1,1)\) for all six. Do not assume distinct limiting ratios or a lower bound on \(b\). Then all six \(\xi_i\) coincide; moreover all limiting \(Y_i=1\) and their normalized spine-depth limits are zero. This does not exclude that one-cluster regime.

A perpendicular spine would make every folded exterior longitude lie outside the anchors' longitude interval, because both anchors are on one side. Thus in this interior-ratio sector the spine has the stated finite-slope chart (reflect globally if necessary). Put \(\xi=x/a\), \(p=b^2/a>0\), and \(\varepsilon=b/a\to0\). After subselection, \(\ell\to L,\ a\nu\to V\), since \(0<Y_i\le1\) and \(Y_i>\ell(1-|x_i/a|)\). The exact reflected cross correction to unfolded squared length, divided by \(b^2\), is
\[
 \frac{4[Y_i-\ell-a\nu\xi_i][Y_j-\ell-a\nu\xi_j]}{1+b^2\nu^2},
\]
where here the displayed \(\xi_i=x_i/a\) are the current ratios. It has the same coarse limit and \(C^1\) behavior as the R168 leading correction, since \(b\nu\to0\).

## Stable exact Fermi coordinates

For either anchor's exact log-cosh feed let
\[
 F_\pm=\log\cosh\sqrt{(a\mp x)^2+b^2Y^2}
       -\log\cosh(a\mp x).
\]
Integrating its derivative with respect to altitude squared gives the exact \(F_\pm/p\) formula
\[
 \int_0^1 \frac{Y^2}{2r_\pm}\tanh(a r_\pm)\,d\lambda,\qquad
 r_\pm=\sqrt{(1\mp\xi)^2+\varepsilon^2\lambda Y^2}.
\]
On compact interior ratio and bounded height patches this converges in \(C^1\) to \(Y^2/[2(1\mp\xi)]\); the derivative of the tanh term loses only a factor \(a\) against its exponential tail. The exact Fermi longitudinal and transverse coordinates \(t,v\) obey
\[
 H_a(t)-H_a(x)=F_--F_+,\qquad
 J:=\log\cosh v=F_--[\log\cosh(a+t)-\log\cosh(a+x)],
\]
where \(H_a(z)=\log\cosh(a+z)-\log\cosh(a-z)\) is strictly increasing. On a slightly wider interior patch \(H'_a=2+O(e^{-ca})\). The first equation brackets \(t\) in this patch using \(p=o(a)\) and the monotone endpoint changes of order \(a\). Hence \(t=x+pU\) with bounded \(U\). The exact implicit relation
\[
 U\int_0^1 H'_a(a\xi+\theta pU)\,d\theta=(F_--F_+)/p
\]
then shows \(C^1\) convergence \(U\to (Y^2/4)[(1+\xi)^{-1}-(1-\xi)^{-1}]\); partial derivatives of the integral in \(\xi,U\) are exponentially small times \(a,p\), and its \(U\)-equation derivative is bounded away from zero. Similarly \(J/p\) converges in \(C^1\) to \((Y^2/4)[(1+\xi)^{-1}+(1-\xi)^{-1}]\). In particular \(J=O(p)\) and, wherever \(Y\) is bounded below, \(J\ge cp\) with \(c>0\).

## Coarse equations even on repeated ratios

Write \(g=x_i-x_j\), \(T=t_i-t_j\), and \(D=d_H(i,j)\). In all cases use the exact hyperboloid identity
\[
 \cosh D-1=\cosh(v_i-v_j)-1+e^{J_i+J_j}(\cosh T-1).
 \tag{A}
\]
If the coarse ratios are equal, \(g=o(a)\), \(T=g+O(p)\). If \(p\ge1\), \(|v_i|=O(p)\) by \(|v|\le J+\log2\), and \(|T|\le D\le |T|+O(p)\). If \(p\le1\), \(|v_i|=O(\sqrt p)\) by \(J=O(p)\), so (A) gives \(0\le \cosh D-\cosh|T|\le C p\cosh|T|\). For \(|T|\le1\) this gives \(D^2-T^2=O(p)\) by the derivative of \(z\mapsto\cosh\sqrt z\), bounded below by \(1/2\). For \(|T|\ge1\), it gives \(D-|T|=O(p)\) by applying log and using \(\tanh|T|\ge\tanh1\); the square difference is \(O((1+|T|)p)\). These cases show \((D^2-g^2)/b^2\to0\) uniformly along every equal-ratio subsequence, because \((1+|g|+p)/a\to0\). Subtracting the folded height square recovers \(-(Y_i-Y_j)^2\).

On separated ordered interior ratio patches \(g/a\ge\delta>0\), \(T=g+p(U_i-U_j)\). The logarithmic hyperboloid correction to the log-cosh identity is
\[
 \log\left(1-\frac{\tanh v_i\,\tanh v_j}{\cosh T}\right).
\]
Its absolute value divided by \(p\) is exponentially small even for supertiny \(p\), since \(\tanh^2v=1-e^{-2J}\le2J\). On patches with \(Y_i,Y_j\) bounded below it is also \(C^1\)-exponentially small after this division: write \(\tanh v=\sigma\sqrt{1-e^{-2J}}\); its values and coordinate derivatives are \(O(\sqrt p)\) using \(cp\le J\le Cp,\ \nabla J=O(p)\). For \(p\le1\) this follows by the square-root derivative denominator \(\gtrsim\sqrt p\), and for \(p\ge1\) by the factor \(e^{-2J}\). Derivatives of \(1/\cosh T\) cost \(O(a)\) against the exponential tail. Flipping one sign changes the normalized residual by \(O(e^{-c'a})\), with no derivative required for this last estimate.

Subtract \(\log\cosh g\) and divide by \(p\); the foregoing convergences give the limit \((U_i-U_j)+J_i/p+J_j/p\). The inversion from log-cosh to \(D\) preserves these convergences for \((D-g)/p\). Explicitly, evaluate the integral mean inverse derivative on the log-cosh segment between \(g\) and \(D\); it is \(1+O(e^{-c'a})\), also in \(C^1\) on the separated patches because the distance is \(\asymp a\) and coordinate derivatives are \(O(a)\). The distance bracket \([g/2,3g/2]\) follows first by the log-cosh gap \(O(p)=o(a)\). Multiplying by \((D+g)/a\) gives the same unequal-ratio coefficient (1) of R167 after subtracting the folded height square. The value estimates through this paragraph do not require \(Y_i,Y_j\) bounded below; only the derivative estimates for the signed transverse term do.

These two coarse laws now force all limiting \(Y_i>0\) by the R168 connected-cross argument, including any zero-to-positive edge at equal coarse ratio. The ratio residuals subsequently have the indicated \(C^1\) convergence on positive-height neighborhoods. Subtracting the exact cross correction written above preserves that convergence.

## Height dominance within a collapsed intact double

Suppose an intact same-page pair has one limiting ratio, with \(Y\) limiting positive as just shown. If \(g\ne0\) and \(|Y_i-Y_j|=O(|g|/a)\) on a subsequence, the \(C^1\) bound on \(U\) gives \(|T-g|=O(p|g|/a)\), and the matched book length \(D_B=\sqrt{g^2+b^2(Y_i-Y_j)^2}\) satisfies \(D_B-|g|=O(p|g|/a)\). In particular \(|T|,D_B\asymp|g|\). Apply the mean value theorem to \(x\mapsto\log(\cosh x-1)\), whose derivative \(\coth(x/2)\) is \(O(1+1/|g|)\) between these lengths. It gives a difference \(O(p(1+|g|)/a)=o(p)\), contradicting (A), which forces the difference at least \(J_i+J_j\gtrsim p\). Thus \(|Y_i-Y_j|\gg |g|/a\) in the same subsequential sense as R168. If \(g=0\), distinct same-page labels have different heights and there is no longitude term.

For opposite signed Fermi heights it is enough to prove \(|Y_i-Y_j|>a^{-2}\) eventually. Otherwise \(|g|\ge1/a\) is excluded on a subsequence by the preceding dominance. For \(|g|<1/a\) and \(|Y_i-Y_j|\le a^{-2}\), one has \(D_B=O(a^{-1})\) and \(|T-g|=O(p/a^2)\) from the same \(C^1\) feed bound. Since \(D_B=D\ge|T|\), the nonnegative difference \(D_B^2-T^2\) is at most \(b^2(Y_i-Y_j)^2+2|g||T-g|=O(p/a^3)\). The mean value theorem for \(\cosh\sqrt z\) on this small range gives \(\cosh D_B-\cosh |T|=O(p/a^3)\). But (A) and the opposite signs give \(\cosh(v_i-v_j)-1\gtrsim p\), since \(|v_i|,|v_j|\gtrsim\sqrt p\) by \(J\ge cp\) and \(\log\cosh v\le v^2/2\). Contradiction.

## Transfer of the normalized proof

Subtract the two retained cross residuals from any intact collapsed double to a fully fed external mark at a different coarse ratio. For equal signs the \(C^1\) convergence and the height dominance give exactly the limiting derivative of R168. For opposite signs, first replace one sign in its expression and use the exponentially small sign jump divided by the now polynomially bounded height gap. This still gives the same limiting derivative. All hypotheses of the R168 projective and one-omission argument now hold with no further changes, giving a single coarse ratio. At that ratio every retained cross forces identical limiting heights and zero limiting depth; connectivity and \(\max_iY_i=1\) make all six limiting heights equal to one. The same sign cancellation and height dominance arguments use relative estimates at every stage, so the theorem imposes no lower bound on \(b\).
