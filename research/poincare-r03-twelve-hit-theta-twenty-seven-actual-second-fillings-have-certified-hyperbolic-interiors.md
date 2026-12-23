# Twenty-seven actual second theta restorations have certified complete hyperbolic interiors

Use the actual twelve-hit theta–theta chart, with none of its original restoring meridians of Eisenstein norm one. Normalize the first real port by the proven parent isometries, and use the [actual second-slope lists](poincare-r03-twelve-hit-theta-nonunit-original-restorations-have-marked-parity-and-second-slope-pruning.md) on the two [genuine three-cusped triangulations](poincare-r03-twelve-hit-theta-short-noncoordinate-restorations-have-exact-hyperbolic-triangulations.md). In the true signed bases \((u,-v),(q,-p),(r,s)\) for the surviving ports \(V,W,W'\), the following actual second fills have complete finite-volume hyperbolic interiors with two remaining cusps:
\[
\begin{array}{c|c|l}
\text{first true slope}&\text{second port}&\text{actual second coefficients }(m,n)\\\hline
xy^2&V&(-3,2)\\
xy^2&W&(-3,1),(-2,1),(-2,3)\\
xy^2&W'&(-4,1),(-3,1),(2,1)\\
x^3y&V&(-3,1),(2,1),(-3,2),(1,2),(-2,3),(-1,3)\\
x^3y&W&(-3,1),(-3,2),(-1,2),(1,2),(-1,3)\\
x^3y&W'&(-3,1),(-2,1),(1,1),(2,1),(-3,2),(-1,2),(1,2),(-2,3),(-1,3).
\end{array}
\]
This leaves six candidates **not certified here**, rather than exceptional: after \(xy^2\), \(V:(-2,1),(1,1)\); after \(x^3y\), \(V:(-2,1),(1,1),(-1,2)\) and \(W:(1,1)\). The proof below is an exact rational gluing certificate, not a claim from the success or failure of a numerical shape finder. Nor does hyperbolicity of one of these two-cusp stages identify a subsequent closed restoration.

## 1. The real marked equations

Work on the exact old tetrahedron face tables of the first-fill theorem with its coherent orientations, and on the [genuine signed surviving cusp paths](poincare-r03-twelve-hit-theta-two-short-hyperbolic-restorations-have-exact-surviving-marked-cusp-shapes.md). For an ordered tetrahedron use shapes \(z,1/(1-z),(z-1)/z\). For each actual edge equivalence class multiply its actual shape factors. For a cusp path use the oriented local complex triangle \(0,1,z_{ja}\) at each true ideal vertex \(j\) with order \((j,a,b,c)\) even, and compute the similarity coefficient from the two ends of the crossed face side. That coefficient is exactly \((X_l-X_r)/(Y_{P(l)}-Y_{P(r)})\), with the same actual face gluing \(P\). Products in travel order give the actual marked affine holonomies. In particular their linear coefficients are Laurent monomials in the individual \(z_i,1-z_i\) up to sign. The script in the [standalone exact verifier](poincare-r03-twelve-hit-theta-second-fill-positive-hyperbolicity-rational-verifier.md) constructs these integer exponent rows from the identified true edge and marked cusp-side paths. For an actual filling slope \((m,n)\), its row is \(m\) times the first plus \(n\) times the second signed row on its actual chosen cusp.

If \(s\) is the number of tetrahedra and \(3\) is the number of currently complete cusps before this second restoration, take \(s-3\) independent edge exponent rows and augment them with the genuinely prescribed filled slope row and the first genuine generator row at each of the other two cusps. The \(s-3\) rows span all actual edge rows over \(\mathbb Q\), verified by exact row rank in both triangulations for every chosen set. For an exponent row \(j\) denote its signed multiplier by
\[
             P_j(z)=\epsilon_j\prod_i z_i^{a_{ji}}(1-z_i)^{b_{ji}},
             \qquad \epsilon_j\in\{1,-1\},
\]
and \(F_j=P_j-1\). This yields a square Laurent system \(F=0\). The genuine edge and surface similarity identities give the corresponding unwrapped logarithms relative to each actual complete first-fill structure, with zero variation prescribed on every edge and on surviving complete cusps, and \(+2\pi i\) variation on the oriented specified second meridian. Reversing the slope orientation would merely change this convention, not the restoration. This is the setting of [Hoffman–Ichihara–Kashiwagi–Masai–Oishi–Takayasu, §§2.1–2.4 and Thurston Theorem 2.1](https://arxiv.org/pdf/1310.3410#page=9): the genuine positive logarithmic solution gives the complete hyperbolic structure on the actual filled manifold. The angle constraints are essential; the common Laurent value \(1\) alone is not a filling certificate.

## 2. Exact rational existence, branch and completeness checks

The standalone verifier contains every rational center \(\hat z\) as exact integers divided by \(10^{12}\) and the selected independent edge rows. For each case take the closed complex sup-polydisc of radius \(r_0=10^{-6}\) about that center; all imaginary parts are strictly positive on it. Here is the explicit contraction behind the code. Let \(B\) be the rational inverse of \(DF(\hat z)\), rounded toward zero in each real and imaginary component to the \(10^{-12}\) grid. It can be computed by inverting the rational matrix of logarithmic derivatives and applying the diagonal multiplier correction. Let \(d_i,e_i\) be the rational lower bounds \(\max(|\Re\hat z_i|,|\Im\hat z_i|)-r_0\) and \(\max(|\Re(1-\hat z_i)|,|\Im(1-\hat z_i)|)-r_0\). They are strictly positive. Define
\[
 L_j=\sum_i\bigl(|a_{ji}|/d_i+|b_{ji}|/e_i\bigr),\qquad
 K_j=\sum_i\bigl(|a_{ji}|/d_i^2+|b_{ji}|/e_i^2\bigr).
\]
On a straight segment in the polydisc the logarithmic multiplier change is bounded by \(r_0 L_j<1/2\), so its multiplier changes relatively by at most \(2r_0 L_j\). The derivative of each logarithmic multiplier coefficient changes by at most \(r_0(|a_{ji}|/d_i^2+|b_{ji}|/e_i^2)\). Hence in maximum row-sum norm
\[
 \|DF(z)-DF(\hat z)\|_\infty
       \le \max_j |P_j(\hat z)|\,r_0(2L_j^2+K_j).
\]
In the exact evaluation all complex moduli on the right or in matrix norm upper bounds can be replaced by \(|\Re|+|\Im|\). It verifies
\[
 \|I-BDF(\hat z)\|_\infty+
  \|B\|_\infty\max_j |P_j(\hat z)|\,r_0(2L_j^2+K_j)<0.024,
 \qquad \|BF(\hat z)\|_\infty<3.6\cdot10^{-11}
\]
in all 27 cases. Thus \(z\mapsto z-BF(z)\) maps the closed polydisc strictly into itself and is a contraction. Its fixed point solves the square Laurent system: \(B\) is nonsingular since \(\|I-BDF(\hat z)\|_\infty<1\). The numeric process used to discover the integer centers is not an input to this proof.

For the branch check use the genuine continuous arguments of \(z_i\) in the upper half-plane and \(1-z_i\) in the lower half-plane. The variation on a path is obtained by subtracting their row-weighted sum at the actual complete first-fill structure; by the shape formulas this is exactly the real marked angular holonomy, chosen as zero at the complete structure. The code bounds these arguments by quadrants and alternating Taylor intervals for \(\arctan\), using Machin's identity and outward rational rounding, and adds the variation bound \(r_0 L_j\) for moving in a polydisc. Its exact complete reference is enclosed using \(i,(1+i)/2,1+i\) or the actual cubic root \(t\) with \(2t^3+t+1=0\). In the latter case the real root is bracketed by \(-589754512302/10^{12}\) and \(-589754512301/10^{12}\); the imaginary part of \(t\) is between \(872271625460/10^{12}\) and \(872271625463/10^{12}\) by squaring \(\sqrt{1/2+3r^2/4}\). These brackets, with the explicit rational functions \(t,1/(1-t),(t-1)/t,t^{-4}\), put each reference shape within \(10^{-6}\) of the reference center used in the angle check (on these discs \(|t|,|1-t|>1/2\), so their derivative bounds suffice). All selected angles differ from their target \(0\) or \(2\pi\) by less than \(7.2\cdot10^{-5}\) on the certified box, including both true generators of each remaining cusp in the angle check. Since the signed multiplier of a selected row is exactly \(1\) at the certified root, its continuous angle variation is an integral multiple of \(2\pi\) and hence exactly the indicated one. All other edge variations vanish by the exact edge-row span after subtracting the true complete reference, so all actual edge angle sums are \(2\pi\).

Finally the exact affine holonomy of each remaining cusp's prescribed first generator has multiplier one and **nonzero translation**. Its terminal translation is checked by the same genuine path similarities, composing interval affine maps across actual paired faces: at least one component of each translation is uniformly of absolute value greater than \(0.84\) on the box. After the true edge gluing equations, the two genuine peripheral holonomies commute. An affine similarity commuting with a nonzero translation has linear coefficient one, so the second generator there also has linear coefficient one. Together with the branch check this is the genuine complete Euclidean cusp condition: the actual cusp triangles have consistent Euclidean scales and give the complete compact flat torus. On the filled cusp the first signed generator is independent of the filled slope because \(n>0\) in the table; its linear coefficient has modulus different from one by a rational multiplier bound in the same verifier. Thus the primitive filled slope with its one-turn \(2\pi\) equation is the actual smooth finite-volume Dehn filling, as in the cited positive-shape theorem. All retained markings used in these tests are the actual ones from the specified partial fillings.