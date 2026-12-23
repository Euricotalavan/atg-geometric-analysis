# The actual original-group finite test excludes a common infinite slope family at every residual figure-eight winding

Use only the actual opposite-sign six-hit reciprocal figure-eight branch of the [verified based original-group compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md), §§1–2. The range \(q\ge15\) has a separate actual geometric recognition theorem, and \(q=8,12\) have the separate [all-slope modulo-nine exclusion](poincare-r03-native-figure-eight-all-slopes-winding-eight-and-twelve-over-nine.md). For each remaining \(q\in\{2,3,4,5,6,7,9,10,11,13,14\}\), this note excludes the family
\[
                (5-2e_qj,-2+e_qj),\qquad j\in\mathbb Z,
\]
as primitive **unoriented** slopes in the same marked figure-eight page. It does not exclude all primitive slopes at any of these residual windings. The norm is \(\left|31-25e_qj+5(e_qj)^2\right|\), hence unbounded.

## 1. Complete explicit signed witnesses for this phase only

The [exact finite matrix receipt checker](poincare-r03-native-figure-eight-direct-group-all-residual-winding-phase-cosets-check.js) verifies 352 explicit direct original-group evaluations, 32 at every indicated winding. This extends the separately audited [winding-fourteen phase proof](poincare-r03-native-figure-eight-direct-group-winding-fourteen-infinite-phase-coset.md), including its proof of independence from the actual completion and its full boundary orientation registration. The initial phase \(\omega= L^{-2}R^{-2}\), in sequential convention, has oriented columns \((5,-2),(-2,1)\). At each \(q\), the four choices \(\omega,\omega C,\omega I,\omega CI\) handle both first-curve orientations and both true boundary orientations. Independently all eight choices of \((\mathrm{sign}(k),\mathrm{sign}(n),\tau)\) are included, where \(k=\pm q\), \(n=\pm4q\) and \(\psi=\operatorname{Ad}_{v_0^n}\phi_0^\tau\). This only overcovers otherwise unregistered sign relations.

Each row lists actual determinant-one matrices for the two initial lower letters, the stable image \(A\) and the claimed \(J\). The verified equations are the exact annular relation, the actual \(J\) word, and the two original meridian words:
\[
 A x_+ A^{-1}=x,\qquad J=A t_+ A^{-1}t^{-1},\qquad
 H=J^kx,\qquad A=H^2,\qquad J=H^2(Hv^{-1})^{-2}.
\]
The upper pair is always the true return inverse evaluated in the **same** page representation before the common phase substitutions. The certifier checks all identities modulo the central sign and every \(J\) is nonidentity; these are not representations obtained by imposing a tiny alternate quotient. The q=6 witnesses all use \(\mathrm{PSL}_2(\mathbb F_{17})\), q=9 uses two fields \(\mathbb F_7,\mathbb F_{11}\), and all other rows use \(\mathbb F_{11}\).

## 2. Exact periods of the supplied representatives

After the common prefix \(\omega\), before either optional orientation change, take the orders of the two evaluated companion elements \(t,t_+\) in each of the 32 rows. If \(e_q\) is their joint least common multiple, the insertion \(R^{e_qj}\) leaves each of these rows unchanged, both upper and lower: \((x,t)\mapsto(t^{e_qj}x,t)\), and the analogous formula holds for \(t_+\). Crucially \(R^{e_qj}\) is an actual integer page automorphism: although it fixes the finite evaluations, it replaces the integral first column by \((5-2e_qj,-2+e_qj)\). Its determinant with \((-2,1)\) is still one. The completion argument of the winding-fourteen note is exact: actual completions differ by a terminal \(t\mapsto tx^m\) and a simultaneous conjugation by a power of the fixed boundary class, and neither changes the represented relations.

The same small checker evaluates the exact orders by successive Cayley powers up to the corresponding finite-group order; equality allows the central sign. For reproducibility the table also shows the conservative period obtained by taking the lcm of full group orders.
\[
\begin{array}{c|rrrrrrrrrrr}
q&2&3&4&5&6&7&9&10&11&13&14\\ \hline
\text{group-order lcm}&660&660&660&660&2448&660&9240&660&660&660&660\\
e_q&330&6&330&165&72&15&420&330&30&165&330
\end{array}
\]
The smaller periods apply to these supplied witness families, not to every representation over the displayed fields. No claim is made of a least possible period across other choices. These infinite exclusions are within the named marked branch only and do not bound the norms of arbitrary surviving slopes.
