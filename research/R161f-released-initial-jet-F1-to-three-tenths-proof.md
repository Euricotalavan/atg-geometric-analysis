# R161f: a real two-bank F1 family through .3 after releasing the initial jet

**Positive scoped result.** There is a genuine supported two-bank optical family for the single distinguished positive focus \(F_1\) and every \(t\in[0,.3]\), with the prescribed hyperbolic mixed length \(\operatorname{arcosh}(\cosh 1\cosh t)\). This deliberately does not retain the R160e initial physical jet or prefix, and does not add the second, third, or fourth distinguished \(X\) focus. The result certifies the real two-bank geometry rather than claiming a complete four-radius price or an extension of a preassigned character.

Use the literal incoming profile
\[
 f(x)=.05-.16x+.06x^2,\qquad F_1=(-\log\cosh1,0).
\]
This replaces the initial hit and slope \((0,.04),-.18\) by \((0,.05),-.16\). For \(t>0\), put \(a=\sinh(t)/\tanh1\). The true incoming line hits the graph at the unique root of \(x+a f(x)=t\). The derivative with respect to \(x\) is positive throughout \(0\le x\le .3\); at \(x=0\) the residual is negative for \(t>0\) since \(f(0)\cosh(.3)/\tanh1<1\), and at \(x=t\) it is positive. At \(t=0\) the root is exactly zero. The stable quadratic root used by the tape is
\[
 x=\frac{-2C}{B+\sqrt{B^2-4AC}},\quad
 A=.06a,\qquad B=1-.16a,\qquad C=.05a-t .
\]
Its abscissa is increasing because \(x'=(1-f(x)\cosh(t)/\tanh1)/(1+a f'(x))>0\) on the stated range. The first controller is the closed convex hull of the actual contact graph of \(f\); a tangent at any hit supports every other hit.

For each true first contact, reflect the actual incoming unit direction using the actual graph normal, subtract the actual first arm from the hyperbolic distance budget, and let \(P=Q+\rho E\) be the terminal contact from the usual ellipse formula
\[
 \rho=\frac{D^2-\|Q-F_1\|^2}{2(D+(Q-F_1)\cdot E)} .
\]
The directed tape checks \(0<\rho<D\), nonzero correctly directed terminal normal \(N=Q-F_1+DE\), and all actual inward and ordinate signs (not just the squared equality). Hence the two remaining planar arms have lengths \(\rho\) and \(D-\rho\). The recurrence \(C=-C_0+2D f''x'/(1+s^2)\) and the direct \(C=M+D\omega\) are outwardly intersected for the same actual ray. With \(L=N\cdot E\) and \(W=C-(D-\rho)\omega\), the true terminal abscissa derivative is \(-N_yW/L\) and the signed angular derivative is \(-LC/\|N\|^2\). The tape checks them positive on every closed cell. Thus the terminal curve is a real graph whose slopes decrease, and its downward support lines all support each other. The closed convex hull of this contact graph is the second convex controller, rather than fitting separate endpoint angles. The hulls are in disjoint positive and negative half-planes. The three-leg length is jointly convex in the two contact points, and its two gradients at the constructed contacts are positive multiples of their inward support normals. The convex first-order inequality therefore makes the specified supported route a minimum over the two hulls.

The matching directed Q36 source atg-r161-released-initial-jet-F1-to-three-tenths-q36.mjs accepts the entire phase interval in 9 visits and 5 closed leaves, maximum depth 3. Every tracked physical margin exceeds .00687755; the terminal abscissa and signed angular derivatives exceed .26063221 and .02249062. No polynomial chart between separately priced configurations has been inferred. The exact example shows that the origin-jet obstruction is specific to retaining the prior physical jet (or its topology), not a prohibition on all first-two-bank constructions of length .3.

Replay: `node code/atg-r161-released-initial-jet-F1-to-three-tenths-q36.mjs`. The closed cover and the first- and second-bank support argument were independently checked.
