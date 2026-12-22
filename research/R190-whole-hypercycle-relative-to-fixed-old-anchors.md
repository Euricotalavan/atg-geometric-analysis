# Exact whole hypercycles relative to a prescribed sufficiently short old anchor pair

Fix a finite field admitted by the audited R185 relative whole-factor-fibre theorem. Let \(P=\mathbb H^2\times_2 H\) be an actual already compatibly priced old product with a separable infinite-dimensional Hilbert factor, and retain its entire fixed old price. Let \(L\) be a genuine old base line through \(o\). There are constants \(t_0,\eta_0>0\) with the following property. For each \(0<t<t_0\) and prescribed \(0<r<\eta_0 t\), keep the two actual old anchors \(L(\pm r)\). In target \(\mathbb H^3\), take the perpendicular plane through \(o\), a line in that plane at distance
\[
                   s=\operatorname{arcosh}(\cosh t/\cosh r)
\]
from \(o\), and the **whole signed hypercycle at distance \(t\)** from that line on \(o\)'s side. One relative extension realizes the exact complete ambient hyperbolic metric of that hypercycle and both entire old-anchor distance profiles, with all hypercycle marks genuinely fresh in one common registered flat fibre at a positive fixed transverse offset. The old center or any other spectator mixed rows are not prescribed. The proof is local in the parameter inequality, but the target hypercycle is a fixed unbounded continuum, not a small portion and not a finite menu rescaled with its size.

## 1. Exact target rows and geometric margin

Write \(F(v)=\operatorname{arsinh}(\sqrt v)^2\), \(A=\cosh^2t\), \(v(u)=A\sinh^2(u/2)\), and parametrize the fresh hypercycle by the true signed longitudinal coordinate \(u\in\mathbb R\) of its foot on the target line, where \(o\)'s foot has coordinate zero. The target pure squared distance is \(g_A(u-u')=4F(v(u-u'))\). The target Lorentz formula from \(o\), and then perpendicularity to the two old anchors, give the mixed cosine
\[
 \cosh r(\cosh s\cosh t\cosh u-\sinh s\sinh t)
  =1+2(v(u)+a),
\quad
 a=\frac{\sinh^2 t-\sinh t\,\sqrt{\sinh^2 t-\sinh^2 r}}2 .
\]
To check the last normalization, write \(B_0=\sinh^2 t\) and \(B=\cosh r\sinh s\sinh t=\sinh t\sqrt{\sinh^2t-\sinh^2r}\). Then the mixed cosine is \(A\cosh u-B=1+2v(u)+(B_0-B)\), so \(a=(B_0-B)/2\). Both mixed squared distances are \(g_A(u)+q_{A,a}(u)\) where
\[
        q_{A,a}(u)=4(F(v(u)+a)-F(v(u))),\qquad q_{A,a}(0)=4F(a).
\]
Along every \(t\to0\), \(r/t\to0\) with \(r>0\), rationalizing the definition of \(a\) gives
\[
 2a=\frac{\sinh^2r}{1+\sqrt{1-\sinh^2r/\sinh^2t}},\quad
 a/r^2\longrightarrow\tfrac14,\qquad
 \frac{t^2}{r^4}(4F(a)-r^2)\longrightarrow\tfrac14 .
\]
For the last calculation, put \(z=\sinh^2r/\sinh^2t=o(1)\) and use
\(4a=\sinh^2r(1+z/4+O(z^2))\) and \(F(a)=a+O(a^2)\).
 
## 2. The available stationary spectral density

Use \(\widehat f(k)=(2\pi)^{-1}\int_{\mathbb R}e^{-iku} f(u)\,du\). Let \(\Psi_A(u)=g_A(u)-u^2\) and \(L_0(u)=2\log\cosh(u/2)\). The audited [R189 Laplacian correction](R189-equidistant-h2-leaf-positive-definite-laplacian-hilbert-correction.md), §§1–4, gives not only that \(\Psi_A\) is CND, but that
\[
                   \Psi_A-2\log A\,L_0
                          \quad\hbox{is CND on the true line}
                   \qquad (1<A\le3/2).
\]
Indeed that proof writes \(\Psi_A=4\int_1^A P(\beta\,\sinh^2(u/2))\,d\beta/\beta\), with \(P(v)=vF'(v)\). Its radial H² Laplacian has the literal constant positive component \(1/2\) and a sum of PD terms, individually nonnegative for \(\beta\le3/2\). The same regular radial inverse sends the constant 1 to \(L_0\) and the other PD terms to CND. Restrict that actual radial-kernel conclusion to the geodesic line; no product price or fresh old identification is used in this kernel step.

For clarity one can read the requisite stationary representation directly. The exact second derivative is
\[
        \Psi_A''(u)=2(A-1)\,\frac{1-v(u)F'(v(u))}{1+v(u)} .
\]
This follows from \(v'^2=v(v+A)\), \(v''=v+A/2\) and
\(2v(1+v)F''+(1+2v)F'=1\). It and two further \(u\)-derivatives are integrable, with exponential tails times a polynomial; at zero the expression is analytic. The same holds for \(L_0''\). The second derivative of an even \(C^2\) CND difference kernel is PD, by testing its zero-mass form on the difference of a finite signed point measure and its translate and dividing by the squared shift. Hence the Fourier transforms of both \(\Psi_A''\) and \((\Psi_A-2\log A\,L_0)''\) are nonnegative; for an integrable PD function this can also be seen by testing with increasingly wide, normalized compactly supported exponentials. They are integrable by the two further differentiations. The finite-at-each-\(u\) Lévy density representation is therefore
\[
 \Psi_A(u)=\int_{\mathbb R}(1-\cos ku)\rho_A(k)\,dk,\qquad
 \rho_A(k)=\frac{\widehat{\Psi_A''}(k)}{k^2}
       \ \ge\ \frac{2\log A}{k\sinh(\pi k)}\quad (k\ne0).
\]
Here \(L_0''=\frac12\operatorname{sech}^2(u/2)\) has transform \(k/\sinh(\pi k)\). The density identity follows by taking two derivatives under the integral and matching the even zero initial data. Near \(k=0\), the factor \(1-\cos ku\) cancels the potential \(k^{-2}\).

## 3. Exact shifted Hilbert feature and the strict Fourier budget

Let \(Q(k)=\widehat{q_{A,a}}(k)\), real even. The function \(F'\) is holomorphic on \(\mathbb C\setminus(-\infty,-1]\), as follows from its elementary square-root formula and its removable singularity at zero. Fix a constant \(b\) with \(\pi/2<b<\pi\), e.g. \(3\pi/4\). For small \(t\), all \(v(u)+z\) with \(|\operatorname{Im}u|\le b\) and \(0\le z\le a\) avoid this cut. Indeed at \(\operatorname{Re}u=0\) they are at least \(-A\sin^2(b/2)>-1\); elsewhere off the real axis their imaginary part is \((A/2)\sinh(\operatorname{Re}u)\sin(\operatorname{Im}u)\ne0\). For real \(u\) they are nonnegative. At large \(|\operatorname{Re}u|\) the expression stays in a sector uniformly separated from the negative ray, with magnitude comparable to \(e^{|\operatorname{Re}u|}\); uniformly \(F'(v(u)+z)=O((1+|\operatorname{Re}u|)e^{-|\operatorname{Re}u|})\) there. This follows directly from \(\operatorname{arsinh}\sqrt v/\sqrt{v(1+v)}\). Compact remaining regions stay uniformly off the cut. Thus the formula \(q_{A,a}=4\int_0^a F'(v+z)\,dz\) and contour shift give \(|Q(k)|\le C a e^{-b|k|}\). In particular \(Q\) is integrable, its ordinary Fourier inversion holds, and
\[
                        J_{A,a}=\tfrac12\int_{\mathbb R} Q(k)^2/\rho_A(k)\,dk
\]
is finite, by the lower bound in §2.

In the real Hilbert space \(\mathbb R\oplus L^2(\mathbb R,dk;\mathbb R^2)\), take the actual feature
\[
 W(u)=\Big(u,\,\sqrt{\rho_A(k)/2}
              \big(\cos(ku)-1+Q(k)/\rho_A(k),\,\sin(ku)\big)\Big).
\]
Its difference norms squared are \(g_A(u-u')\), so this entire orbit is genuinely norm-continuous and separable. Its squared norm is
\[
 \|W(u)\|^2=g_A(u)+q_{A,a}(u)-q_{A,a}(0)+J_{A,a}.
\]
Indeed expansion under the integral contributes
\(-\int(1-\cos ku)Q(k)\,dk=q_{A,a}(u)-q_{A,a}(0)\) plus \(J_{A,a}\). These expressions involve only convergent integrals.

It remains to leave positive height after this exact translation cost. For \(v_0(u)=\sinh^2(u/2)\) let
\[
 f_0(u)=F'(v_0(u))=u/\sinh u,\qquad
 P_0(u)=P(v_0(u))=\tfrac u2\tanh(u/2),\qquad
 \rho_P(k)=\widehat{P_0''}(k)/k^2 .
\]
As \(t\to0\), \(r/t\to0\), the uniform real-axis dominated estimates above give \(Q/r^2\to\widehat{f_0}\) pointwise (because \(4a/r^2\to1\)). The exact \(\Psi_A''\) formula similarly gives \(\rho_A/t^2\to4\rho_P\) pointwise at \(k\ne0\), by \(L^1\) convergence of \(\Psi_A''/t^2\to4P_0''\). This latter convergence also follows by differentiating \(g_A\) in A near 1, with integrable uniform tails from the displayed second-derivative identity. The integrands for \(t^2J_{A,a}/r^4\) are uniformly dominated by \(C|k|\sinh(\pi|k|)e^{-2b|k|}\), since \(\log A/t^2\to1\), \(a/r^2\to1/4\), and §2 gives its explicit lower bound. This is integrable both near zero and infinity. Hence
\[
 \frac{t^2 J_{A,a}}{r^4}\longrightarrow
         \tfrac18\int_{\mathbb R}\widehat {f_0}(k)^2/\rho_P(k)\,dk
            =\tfrac18(2-\pi/2)<\tfrac14 .
\]
Here are the Fourier constants. The transform of \(L_0''\) follows by \(z=e^u\) and the beta integral \(2\int_0^\infty z^{-ik}/(1+z)^2dz=2\pi k/\sinh(\pi k)\) before the \(1/(2\pi)\) normalization. Rescaling and inverting this transform gives \(\widehat f_0(k)=\frac\pi4\operatorname{sech}^2(\pi k/2)\). The identity \(P_0''=L_0''+\frac u2(L_0'')'\) gives \(\rho_P(k)=\frac\pi2\cosh(\pi k)/\sinh^2(\pi k)\). Their ratio integral, upon \(x=\pi k\), is \(\frac12\int_{\mathbb R}\tanh^2(x/2)\operatorname{sech} x\,dx=2-\pi/2\): the integrand without the \(1/2\) is \(-\operatorname{sech}x+2/(1+\cosh x)\). 

Comparing with §1 gives \(4F(a)-J_{A,a}>r^2\) throughout some uniform neighborhood \(0<t<t_0,\,0<r<\eta_0 t\). Otherwise failure along a sequence with \(t\to0\), \(r/t\to0\) contradicts the strict two-parameter limit. The equality cases at \(r=0\) are not needed.

## 4. Exact fixed-old-price attachment

Choose one true transverse Hilbert unit \(e_\perp\) and split \(H=\mathbb R e_\perp\oplus E\); in E place the actual feature span and one extra orthogonal real unit \(e_*\). Use the [R185 relative whole factor-fibre selector](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md) on the given old \((\mathbb H^2\times_2\mathbb R e_\perp)\times_2 E\), one registered actual fresh copy over the literal fibre \(\{(o,0)\}\times E\). Select a fixed \(h>0\) small enough that \(b_*^2:=4F(a)-J_{A,a}-(r+h)^2>0\). Put each fresh mark at \((o,h e_\perp,W(u)+b_*e_*)\) in that same genuine fresh page. Its positive h keeps it outside the old complete product. Fresh pure distances and the old-to-fresh mixed squared distances are respectively \(g_A(u-u')\) and
\[
 (r+h)^2+\|W(u)\|^2+b_*^2=g_A(u)+q_{A,a}(u).
\]
Thus the exact target ambient hypercycle and both signed old-anchor profiles hold simultaneously in one relative price without moving the old signed pair or reselecting any individual fresh geometry.


## 5. Uniform upgrade: all \(0<r\le t\) for sufficiently small \(t\)

The ratio restriction in the introductory statement and §§1–4 can be removed: there is a \(t_0>0\) such that the **same exact whole-hypercycle result** holds for every \(0<t<t_0\) and **every prescribed** \(0<r\le t\). At \(r=t\) the formula gives \(s=0\), so \(o\) is on the target foot line and the target hypercycle is placed on either chosen side. No actual old or fresh source hypothesis changes.

For the uniform comparison let \(B_0=\sinh^2t\). The mixed shift of §1 satisfies exactly
\[
   0<a\le B_0/2,\qquad
   \sinh^2r=4a-\frac{4a^2}{B_0},
   \qquad 
   r^2=F(4a-4a^2/B_0).
\]
This follows by squaring \(B_0-2a=\sqrt{B_0(B_0-\sinh^2r)}\), whose two sides are nonnegative throughout this range. Concavity of \(F\), its zero value at zero, and its decreasing positive derivative give
\[
 \begin{aligned}
  4F(a)-r^2
   &=[4F(a)-F(4a)]
     +[F(4a)-F(4a-4a^2/B_0)]\\
   &\ge \frac{4a^2}{B_0}\,F'(4a).
 \end{aligned}
\]
Thus \(t^2(4F(a)-r^2)/a^2\ge 4-o(1)\) uniformly, using \(B_0/t^2\to1\), \(4a\le2B_0\), and \(F'(0)=1\).

For the Fourier side, use \(q_{A,a}/a=4\int_0^1 F'(v+za)\,dz\) instead of normalizing by \(r^2\). Along **every** \(t\to0\), \(0<a\le B_0/2\) it tends to \(4f_0\) in real-axis \(L^1\) by the previously displayed uniform exponential estimate; its Fourier transform is bounded by the same \(C e^{-b|k|}\) uniformly. Combine with \(\rho_A/t^2\to4\rho_P\) and the same integrable dominating function from §3 to get
\[
 \frac{t^2 J_{A,a}}{a^2}
    \longrightarrow 2\int_{\mathbb R}\widehat f_0(k)^2/\rho_P(k)\,dk
                =4-\pi
\]
uniformly over \(0<a\le B_0/2\) (the sequential statement for arbitrary admissible \(a=a(t)>0\) is equivalent). Since \(4-\pi<4\), there is a uniform strict gap \(4F(a)-J_{A,a}>r^2\), even if \(r\) is arbitrarily tiny compared with \(t\) or exactly equals \(t\). Choose the positive per-configuration h and common pad by §4. No quantitative universal lower bound on h as \(r\downarrow0\) is asserted.


**Review status.** Independent Fourier and relative-price review passed on the original proof and the uniform all-r≤t upgrade. Not Lean-formalized.
