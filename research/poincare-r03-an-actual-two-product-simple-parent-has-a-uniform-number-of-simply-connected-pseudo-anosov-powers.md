# An actual two-product simple parent has a uniform number of simply connected pseudo-Anosov powers

Use the [actual fixed simple two-product parent](poincare-r03-the-actual-two-product-compressible-chart-has-a-simple-fixed-handlebody-filling-parent.md) with its genuine genus-two boundary and its marked four-holed sphere \(Y\), and the actual attached genus-two handlebody \(C\). Let \(u,v,\phi\) be orientation-preserving homeomorphisms supported on the actual \(Y\), fixing all its collars, with \(\phi|_Y\) pseudo-Anosov. Let the genuine reattachments be made by \(u\phi^n v\), \(n\in\mathbb Z\). Write \(\tau>0\) for the stable Farey translation length of \(\phi|_Y\). There is one absolute constant \(N_2\) such that the number of integers giving simply connected reattachments is at most
\[
                  N_2\bigl(1+\lfloor 12/\tau\rfloor\bigr)
                         \ \le\ 7N_2 .
\]
The constant does not depend on the original opposite handlebody, the fixed parent, the rim-preserving prefix and suffix, or the chosen pseudo-Anosov. This counts actual powers, not all relative reattachment maps.

## 1. The genuine exceptional meridian roster bounds each cluster of exponents

By [Lackenby, *Attaching handlebodies to 3-manifolds*, Theorems 1–2, PDF p. 2](https://msp.org/gt/2002/6-2/gt-v6-n2-p10-p.pdf#page=2), the given simple parent with its one real genus-two boundary has a set \(\mathscr E\) of exceptional curves, of cardinality at most a constant \(N_2\) depending only on that genus. Some such curve must be an actual meridian of \(C\) in any simply connected reattachment: if no curve in \(\mathscr E\) is such a meridian, the theorem injects the nontrivial handlebody group into the resulting group.

Let \(\delta\) be the sole supported disk rim in the original marked \(Y\), as in §4 of the fixed-parent proof. For the \(n\)-th marked attached copy this slope is exactly \(\delta_n=u\phi^n v(\delta)\) on the same actual \(Y\). If a particular \(\eta\in\mathscr E\) is a meridian in this copy, its actual projection is nonempty because \(Y\) is a hole of that copy. [Masur–Schleimer, Lemma 11.7, PDF p. 24](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=24) puts \(\delta_n\) within six of **every** vertex of \(\pi_Y\eta\): their [Definition 4.4, PDF p. 9](https://sschleimer.warwick.ac.uk/Maths/2012geom_disk_complex.pdf#page=9) uses the diameter of the union of the projections, and the supported slope has singleton projection. Thus if the same \(\eta\) works for \(n\) and \(n'\), compare both supported slopes to any one fixed \(p\in\pi_Y\eta\), obtaining \(d_Y(\delta_n,\delta_{n'})\le12\).

By equivariance in this actual Farey graph,
\[
 d_Y(\delta_n,\delta_{n'})=
 d_Y(v(\delta),\phi^{\,n'-n}v(\delta))
                      \ \ge\ |n'-n|\tau.
\]
The inequality follows directly by comparing successive powers at the same vertex and applying the triangle inequality; stable length is the infimum of displacement divided by exponent. The set of integers witnessed by any one \(\eta\) therefore has diameter at most \(\lfloor12/\tau\rfloor\) and cardinality at most one more. Taking the union over this one fixed \(\mathscr E\) proves the first bound. If the gluing convention uses inverse maps for reattachment, write the inverse as \(v^{-1}\phi^{-n}u^{-1}\); the same estimate applies.

## 2. A uniform positive lower bound in the actual capped four-holed marking

Cap the four collars to marked points. In the true slope parametrization of this four-punctured sphere, a pure orientation-preserving map acts by the subgroup \(\Gamma(2)\) of \(\operatorname{PSL}_2(\mathbb Z)\); see [Hatcher–Margalit, the four-punctured-sphere proof, PDF p. 21](https://ems.press/content/serial-article-files/44234#page=21). The given \(\phi\) is pure since it fixes each actual collar. Boundary twists in the kernel of capping do not change its action on these genuine curve classes. The pseudo-Anosov image is the hyperbolic matrix \(|\operatorname{tr}|>2\) (finite-order and parabolic matrices have, respectively, bounded orbit or a preserved essential curve slope). The same Farey graph action is that of its linear torus lift. By [Baik–Kim–Kwak–Shin, Theorem 18, PDF p. 17](https://arxiv.org/pdf/1908.00472#page=17), this hyperbolic action translates a bi-infinite Farey geodesic. Thus its stable length is a positive integer, the number of edges translated. It cannot be one: any adjacent primitive slope vectors have determinant \(\pm1\), and hence distinct reductions modulo two, whereas the actual pure action preserves each slope's nonzero vector modulo two. So \(\tau\ge2\).

For the product of opposite single twists about the two genuine intersecting pairing curves, the two square-shear matrices give, after choice of orientation, the product \(\begin{psmallmatrix}5&2\\2&1\end{psmallmatrix}\) (or an inverse or conjugate). The slope \(\infty\) maps to \(5/2\) at Farey distance two via \(2/1\). Hence \(\tau=2\) for that particular word, so the general numerical factor seven cannot be improved merely by increasing the universal lower bound on \(\tau\). No assertion that seven powers for one exceptional curve actually occur is made.