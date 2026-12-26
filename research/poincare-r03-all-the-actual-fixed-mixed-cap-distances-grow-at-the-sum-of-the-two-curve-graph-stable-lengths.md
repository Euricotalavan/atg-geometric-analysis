# All the actual fixed mixed-cap distances grow at the sum of the two curve-graph stable lengths

Fix the genuine two-bank high-distance family, both actual pseudo-Anosov movers \(f_V,f_U\), and one actual fixed paired coefficient tuple of the [mixed-slope all-cap theorem](poincare-r03-the-actual-paired-mixed-slope-grid-admits-arbitrarily-high-minimum-distance-on-all-its-partial-and-full-caps.md). Let \(\tau_V,\tau_U>0\) be the stable translation lengths of the two actual movers on the curve graph of the one unchanged genuine level \(\Sigma\). Then for every indexed partially or fully capped choice, with its genuine inherited Hempel distance \(d_I(n)\) at moving power \(n\ge0\),
\[
                       d_I(n)=n(\tau_V+\tau_U)+O(1).
\]
There is one additive error bound for the finite family of all \(2^{2g}\) choices of this one fixed tuple; more generally for any separately supplied finite list of such fixed coefficient tuples the error can be made common to the whole list. No uniform error over an infinite slope grid is asserted.

## 1. Two genuine axes and uniform old projections

Work in the actual genus-\(g\) curve graph with base vertex \(o\). By the [Masur–Minsky loxodromic orbit theorem](https://arxiv.org/pdf/math/9804098#page=14) and ordinary hyperbolic quasi-geodesic stability, each orbit
\[
                   W_H=\{f_H^j o:j\in\mathbb Z\},
                   \qquad H\in\{U,V\},
\]
is a uniform discrete quasi-axis, with its two boundary endpoints the actual stable and unstable laminations viewed as ending laminations. We use the [earlier exact closest-orbit estimates, §1](poincare-r03-the-actual-finite-hidden-family-distance-is-its-curve-graph-stable-translation-length-up-to-a-bounded-error.md#1-bounded-old-disk-projections-and-a-coefficient-one-separation-estimate). Those estimates used only thin triangles and the stability of a genuine loxodromic orbit in the curve graph, not the genus-three specialization or a disk set's own quasi-convexity: for any nearest orbit vertex \(p_H(x)\) of any vertex \(x\), the Gromov product obeys
\[
                 (x\mid p_H(x))_o\ge d(o,p_H(x))-C_H .
\]
The bound \(C_H\) is fixed for each orbit. Nearest vertices exist in the graph by integer distances. For completeness, the bound follows by considering the triangle from \(p_H(x)\) to \(o,x\). A point a fixed distance greater than the orbit's quasi-convexity and triangle constants along \([p_H(x),o]\) must be near \([x,o]\), since if near \([p_H(x),x]\) its nearby orbit vertex is closer to \(x\) than the chosen nearest point. This bounds the product at \(p_H(x)\), equivalently gives the displayed product at \(o\).

In the old fixed physical bank \(C_H\) for any chosen fixed partial cap, the genuine projective disk closure avoids both of this mover's fixed projective laminations by the exact spectral partial-extension lemma. Thus its genuine disk vertices have all their nearest \(W_H\)-projections in a bounded set. Otherwise the displayed product estimate would imply that a sequence of these disk vertices converges to one of the genuine orbit boundary endpoints. By [Klarreich's ending-lamination theorem, Theorem 1.4](https://ems.press/content/serial-article-files/30122#page=4), any of its projective lamination accumulation points has that underlying filling topological lamination; unique ergodicity of the endpoint identifies the projective class itself. This would put one of the two forbidden projective classes in that actual disk closure. Hence the projection bound holds, including for the true compression bodies with remaining torus boundary.

Write \(w_H(n)=f_H^no\). Actual iteration is an isometry preserving this true discrete orbit. Each nearest projection of an actual disk vertex in \(D_H(n)=f_H^n\mathcal D(C_H)\) is consequently a uniformly bounded distance from \(w_H(n)\), by translating the old projection. The Gromov-product estimate above and its unit Lipschitz property in the second variable give, uniformly in the actual translated disk vertex \(x\),
\[
                     (x\mid w_H(n))_o
                         \ge d(o,w_H(n))-C'_H .
\]
The constants may depend on the fixed actual \(C_H\) and the fixed mover but not on \(n\).

## 2. Coefficient-one separation of the two actual rays

The two attracting laminations are distinct filling uniquely ergodic laminations, by the actual choice of \(f_V,f_U\) outside the opposite old bank closures; they therefore give distinct curve-graph endpoints. Consequently \((w_V(n)\mid w_U(n))_o\) is bounded by some \(B\) as \(n\to\infty\) (otherwise a subsequence of the two rays converging to their respective genuine endpoints would have the same boundary limit). For any opposite translated actual disk vertices \(x\in D_V(n)\), \(y\in D_U(n)\), the Gromov-product hyperbolicity inequality applied twice gives
\[
 (w_V(n)\mid w_U(n))_o
   \ \ge\ \min\{(w_V(n)\mid x)_o,(x\mid y)_o,(y\mid w_U(n))_o\}
               -2\delta_*
\]
for a fixed curve-graph product constant \(\delta_*\). The first and third terms in that minimum exceed \(B+2\delta_*\) for all large \(n\), uniformly by §1 and loxodromic displacement. Hence \((x\mid y)_o\le B+2\delta_*\) throughout the actual opposite disk sets. Also \(d(o,x)\ge(x\mid w_V(n))_o\), and likewise on the other side. In the exact identity for \(d(x,y)\) this yields
\[
                  d(x,y)\ge d(o,w_V(n))+d(o,w_U(n))-O(1).
\]
For the matching upper bound, choose any one fixed actual disk rim in each fixed partially capped bank, and take their respective \(f_H^n\) translates. The triangle inequality through \(o,w_V(n),w_U(n)\) bounds their distance from above by \(d(o,w_V(n))+d(o,w_U(n))+O(1)\), since each chosen initial rim is a fixed distance from \(o\). Taking the minimum over opposite actual rims proves the same two-sided additive estimate for the inherited Hempel distance. Finitely many fixed initial partially capped choices can be covered by taking maxima of the finite projection/step constants, and enlarging them to include the initial finite powers.

For each orbit separately the earlier [stable-slope proof, §2](poincare-r03-the-actual-finite-hidden-family-distance-is-its-curve-graph-stable-translation-length-up-to-a-bounded-error.md#2-compare-the-supplied-heights-and-identify-the-stable-slope) gives \(d(o,w_H(n))=n\tau_H+O(1)\): subadditivity gives the stable-length limit; a uniformly close orbit midpoint on every orbit geodesic gives the reverse additive inequality and hence the bounded error by iterating multiples. The stable length is positive by the genuine pseudo-Anosov orbit lower bound. Substituting proves the asserted common coefficient.

In particular, sufficiently late closed cap volumes are bounded below by a positive linear function of the moving power, by the direct [Hamenstädt–Jäckel Theorem 5](https://arxiv.org/pdf/2206.10438#page=7) on these true levels. Moreover one may take a positive arithmetic progression of moving powers whose step exceeds twice the common error divided by \(\tau_V+\tau_U\). The possible distance intervals at distinct such powers are disjoint. At all late powers the true relative genus-\(g\) minimum levels are unique by the fixed mixed-cap theorem, so no recipient from one of these powers is homeomorphic to any recipient from another power in the finite list (homeomorphisms preserve the actual unique minimum-level distance). The statement does not assert distinction of separate slope choices within a single power, exact volume growth coefficients, or recognition of the old source.
