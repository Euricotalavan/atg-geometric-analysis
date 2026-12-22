# A meridian-pants metric gives \(2g\) through passages per thin collar

**Theorem.** Let \(S=\partial A=\partial B\) in an actual genus \(g\ge2\) Heegaard splitting with curve-graph distance \(d(\mathcal D_A,\mathcal D_B)\ge3\). Fix a marked curvature \(-1\) metric in which every simple geodesic of length \(<1/5\) bounds an actual \(A\)-meridian disk. Let \(c\) be an essential primitive closed \(B\)-null geodesic with \([c]=0\in H_1(S;\mathbb Z)\) and length at most \(U\). Count actual unordered crossing visit pairs, including all pairs at a multiple site. Then
\[
 N(c)\le 10g^2 e^{U/(4g)}
       +\binom{\lfloor10U\rfloor+1}{2}
       +\binom{\lfloor U/2\rfloor}{2}.                              \tag{1}
\]
In genus two the exponential term is \(40e^{U/8}\). Such metrics always exist on the marked splitting: choose a pants decomposition all of whose cuffs bound disks in \(A\), and assign all cuffs arbitrary lengths \(<1/5\), with arbitrary twists. No other simple curve is short, since it would cross one of these cuff collars (length at least twice its width), or else be peripheral in a pair of pants.

For the actual common-kernel systole the hypothesis \([c]=0\) follows from injectivity of abelianization of the joint map, as in an integral homology sphere. Primitivity follows from torsion-freeness of the image in the product of free groups. This bounds actual crossings in terms of one actual trial length **in the chosen metric**. There is no bound here on that trial length, on arbitrary metrics lacking the short-meridian hypothesis, or on the distance of a simply connected splitting.

## 1. A real opposed disk gives a passage floor

Let \(\mu\) be any short core. Apply the relative tower principle [Jerdonek, Lemma 4.2](https://arxiv.org/pdf/math/0506558#page=20) to a genuine singular \(B\)-disk with boundary \(c\), using the simple fixed mark \(\mu\). If there are multiple visits at a point of \(\mu\), perturb the participating branches in a tiny transverse disk so that each crossing of the mark is separate, preserving the count of parameter visits. This is possible by transversality of geodesics and distinct axes. The output is one actual essential \(B\)-disk boundary \(b\) with
\[
                       i(b,\mu)\le i(c,\mu).                         \tag{2}
\]
Here \(i(c,\mu)\) is the number of transverse parameter visits in the chosen geodesic representative; its axis cannot be the axis of \(\mu\). Otherwise its primitive class would be the meridian \(\mu\) and would bound a disk on both sides, contradicting \(d\ge3\).

Since \(\mu\) is an \(A\)-meridian and \(d\ge3\), the two actual simple curves \(b,\mu\), put in geometric minimum position, must fill: failure to fill supplies an essential simple curve disjoint from both and a curve-graph path of length at most two. For the Euler estimate, a regular neighborhood of the connected union has spine a four-valent graph with \(i(b,\mu)\) vertices and twice that number of edges. Every complementary component is a disk. Indeed any essential boundary of that neighborhood would itself be a disjoint witness; and a null-homotopic boundary bounds a disk on the side opposite the connected neighborhood because the neighborhood contains essential simple curves. Hence \(2-2g=-i(b,\mu)+F\), with \(F\ge1\), so \(i(b,\mu)\ge2g-1\). The signed intersections of \(c\) with the oriented \(\mu\) sum to zero, so the number of parameter crossings is even. Therefore \(i(c,\mu)\ge q:=2g\).

Every such core crossing gives its own full through arc in the true outer collar, not a repeated crossing of the same lifted component. In the Fermi metric \(dr^2+\cosh^2r\,dx^2\), after crossing \(r=0\) in the forward positive direction the radial derivative remains positive and nondecreasing, by \(r''=\sinh r\cosh r\,(x')^2\); on the backward side the analogous statement holds with reversed signs. The two ends thus reach opposite outer walls. This applies also with all signs doubly reversed.

More generally the same proof works with any common integer \(q\ge2\) lower bounding the actual through count at every short core. In the actual meridian setting one may replace \(2g\) by any even \(q\) certified by (2) and lower bounds on the geometric girths of the selected cuffs in \(B\). The theorem does not replace a fixed short core by an unrelated better-positioned simple curve.

## 2. Exact use of the extra radial overhead

Use the [thin–thick and shift count](R243-nullhomologous-filling-thin-thick-crossing-ceiling.md) with each short core of length \(\ell_j<1/5\), collar radius \(w_j=\operatorname{arsinh}(\operatorname{csch}(\ell_j/2))>5/2\), outer cutoff \(w_j-1/2\) and inner cutoff \(w_j-3/2\). Off the inner collars, injectivity radius is \(\ge1/10\), so subdivision into \(\lfloor10U\rfloor+1\) pieces gives at most \(\binom{\lfloor10U\rfloor+1}{2}\) thick pairs. In the outer collar keep only arc components reaching the inner collar. Each costs length at least two, so summing their counts \(m_j\) over disjoint collars gives \(\sum m_j\le\lfloor U/2\rfloor\). Write \(L_j\) for their total length and \(X_j\) for their total longitudinal variation. Actual intersection counting by integer shifts of lifted arcs bounds inner pairs by
\[
                    \binom{m_j}{2}+\frac{m_j X_j}{\ell_j}.
\]
This counts unordered pairs even through multiple points, not a perturbed crossing number.

Pointwise \(ds\ge |dx|+\tanh|r|\,|dr|\). By §1 choose \(q\) disjoint through arcs in the collar; each pays \(2\log\cosh(w_j-1/2)\) radial cost, separate from its longitudinal variation. Each remaining kept arc pays at least \(2\tanh(w_j-3/2)>1\) by the two traversals of the outer-to-inner shell. Thus with \(a_j=2q\log\cosh(w_j-1/2)\), \(s_j=L_j-a_j\ge0\), we have \(X_j+(m_j-q)\le s_j\), and
\[
 \frac{m_jX_j}{\ell_j}
 \le \frac{e^{1/2}}2\,e^{L_j/(2q)}(q+s_j)s_j\,e^{-s_j/(2q)}.
\]
Here \(\cosh(w_j-1/2)\ge e^{-1/2}\coth(\ell_j/2)\ge 2e^{-1/2}/\ell_j\). The suprema of \(q s e^{-s/(2q)}\) and \(s^2e^{-s/(2q)}\) are \(2q^2/e\) and \(16q^2/e^2\). Hence the displayed coefficient is strictly less than \((5/2)q^2\), since \(e^{-1/2}+8e^{-3/2}<5/8+50/27<5/2\). Each \(e^{L_j/(2q)}\ge\cosh(w_j-1/2)>2\), so their sum is no larger than their product for any nonempty family and is zero when there are no collars. Using \(\sum L_j\le U\) and \(\sum\binom{m_j}{2}\le\binom{\lfloor U/2\rfloor}{2}\) proves the claimed three terms with first term \((5/2)q^2e^{U/(2q)}\). Substitution \(q=2g\) gives (1). All collar cutoffs and thick constants are exactly the same as in the two-passage predecessor.
