# R154c. Exact boundary obstruction to low-degree relay grafts onto the full cubic center

**Theorem (limited optical topology).** Keep the actual [R151f cubic center](R151f-cubic-closed-central-tenth.md) geometry through \(Y_{1/10}\), including the real \(X_j\) tips, pure register, controller order, and the marked strictly inward specular routes. Try to adjoin a new interval beginning at \(Y_{1/10}\) in the same physical five-controller chain, with a convex hull at each controller containing both old and new actual contacts and supporting both their optical routes. If the new \(K_2\) relay contacts of routes \(j=2,3,4\) lie on one differentiable polynomial graph of degree at most four, with its genuine tangents, this is impossible. This does not rule out retuning the old cubic center, using the same terminal-generated relay envelope, using a different or higher-degree relay atlas, disconnected additions, or other metric/spectral constructions. It also applies to an attempted one-sided graft that omits the exact left label only if its routes limit to a positive-arm, strictly inward, supported route at that label.

## 1. Coincidence of the boundary optical routes

Let \(q_0=Y_{1/10}\), with fixed last \(q_{m+1}=F_j\) in the corresponding unfolded physical chart for one prescribed \(j\). A route is a tuple \((q_1,\ldots,q_m)\) in the product of the genuine convex controller hulls, and its length is the convex function
\[
 S(q_1,\ldots,q_m)=\sum_{i=0}^m |q_{i+1}-q_i|.
\]
At a real supported specular contact the \(q_i\)-gradient is \(e_{i-1}-e_i\), where both are the actual previous and next unit directions. It is a positive multiple of the inward supporting normal; thus the convex supporting inequality at all contacts gives a global minimum of \(S\) on that product. In particular both the old and new routes for the common boundary wire are minima of the **same** function with the same endpoints, not of two different hulls.

Take their midpoint tuples. They also lie in the product, and equality in the resulting convexity inequality for \(S\) forces equality in every individual norm triangle because every norm deficit is nonnegative. With all individual arms positive, the old and new displacement vectors for each stage are therefore positive multiples. At the first stage both rays begin at the same point, and the old and new contact candidates lie on the same oriented ray. If one is strictly later, its positive inward normal has positive dot with the arm direction, putting the earlier candidate strictly outside its supporting half-plane. That contradicts the common convex hull. The first contacts must coincide. Repeat along the next parallel displacement from that common point to identify every contact by induction. The two actual unit directions at each positive inward reflection determine the same nonzero normal \(e_{\rm in}-e_{\rm out}\), and hence the same tangent.

As an immediate corollary, if the new common \(K_1\) graph is a cubic, it must be the **same original cubic** at an actual boundary graft. At least two distinct \(K_1\) contact abscissas and their tangent slopes are available (verified old true first contacts). The difference of two cubics with both values and first derivatives equal at two distinct abscissas has four zeros counting multiplicity, so vanishes. This does not assert that the original cubic alone obstructs every deeper retune.

## 2. An exact Hermite obstruction at \(K_2\)

Write \((a,y_a,s_a),(b,y_b,s_b),(c,y_c,s_c)\) for the old \(K_2\) position-and-slope data of the three **actual physical main** routes \(j=2,3,4\) at \(t=.1\), with \(a<b<c\). These are obtained from the R151f nested root point proof, not the unused auxiliary roots or floating display. Thus a new supported common graph must have these exact three values and slopes.

Let \(h=b-a\), \(t=(x-a)/h\), \(v=(c-a)/h>1\). Let \(H(t)\) be the unique cubic with values \(y_a,y_b\) and scaled slopes \(h s_a,h s_b\) at \(t=0,1\). It can be computed directly as
\[
 H(t)=y_a+h s_a t+\bigl(3(y_b-y_a)-h(2s_a+s_b)\bigr)t^2
       +\bigl(h(s_a+s_b)-2(y_b-y_a)\bigr)t^3.
\]
Any polynomial of degree at most four with the first two Hermite pairs is \(H(t)+\lambda R(t)\) for \(R(t)=t^2(t-1)^2\). Since \(R(v)>0\), matching the third pair implies the exact scalar identity
\[
 h\left(s_c-\frac{H'(v)}h\right)R(v)
   -\left(y_c-H(v)\right)R'(v)=0 .
\]
The standalone directed Q36 [runner](../code/atg-r154-frozen-center-boundary-hermite-obstruction-q36.mjs) (`node code/atg-r154-frozen-center-boundary-hermite-obstruction-q36.mjs`) executes the exact R151f \(t=.1\) endpoint oracle and these interval polynomial operations directly. It proves \(a<b<c\) and the displayed left side \(>1.78\cdot10^{-18}\) (outward enclosure \([1.7879975,2.1329182]\cdot10^{-18}\), digits rounded outward). Hence even a quartic fails. More simply, the difference \(2(y_b-y_a)-h(s_a+s_b)\) is \(<-2.66\cdot10^{-10}\), so even its first two exact pairs reject a quadratic. The old cubic Hermite prediction at the third point is off by more than \(2.59\cdot10^{-14}\) in ordinate. All conclusions concern actual physical middle-center wiring at the shared boundary, not extrapolations from the previous fixed-gap corridor tests.
