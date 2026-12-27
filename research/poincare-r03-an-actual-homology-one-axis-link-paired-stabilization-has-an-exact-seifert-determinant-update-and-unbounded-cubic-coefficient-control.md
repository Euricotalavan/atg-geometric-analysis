# An actual homology-one-axis-link paired stabilization has an exact Seifert determinant update and unbounded cubic coefficient control

**R627 — algebraic-geometric step for a zero-linking source axis with a nonzero cubic Conway coefficient.** Retain an actual odd-strand colored simple-threefold knot braid in the determinant-three integral-homology-sphere tower, \(n\ge7\), whose genuine irregular page is two-binding and pseudo-Anosov. Assume the mutual oriented linking of its two actual irregular axis components is \(\ell=\pm1\) (the same integer as the regular common linking). Then one genuine pair of the signed pseudo-Anosov-preserving Markov stabilizations can produce final linking zero while giving a nonzero coefficient of \(z^3\) in the Conway polynomial of its actual resulting two-component irregular axis link. **Both signs of the first stabilization remain available with this nonvanishing and zero-linking conclusion.** The old closed tower and the old colored branch knot are retained. No use of a prime final strand count is needed for this single-pair statement; its first-sign freedom is intended for the later prime choice.

Proof. Let \(V\) be the genuine integral Seifert pairing of the embedded irregular page in the actual integral homology sphere \(Q\), with the positive pushoff convention \(V(x,y)=\operatorname{lk}(x^+,y)\). An actual boundary radical generator \(a\) is one of the page-oriented axis components. In actual page homology the other oriented boundary is \(-a\). Thus
\[
 V(a,a)=-\ell=:L,\qquad L\in\{1,-1\}.
\]
Choose an integral basis of the old page homology whose last vector is \(a\), and whose preceding vectors project to a genuine symplectic basis of the closed capped page homology. The antisymmetrization of the old Seifert form is the surface intersection pairing with a global sign convention; its radical is \(\langle a\rangle\), and its preceding even-dimensional block \(J=W-W^T\) is a unimodular skew matrix, with determinant one. Write the actual old integral Seifert matrix as
\[
 V=\begin{pmatrix}W&U\\ U^T&L\end{pmatrix},
 \qquad S=(W+W^T)/2,\qquad J=W-W^T ,
\]
where \(U\) is integral because the boundary radical pairs symmetrically with the other classes.

Write \(M(z)=t^{1/2}V-t^{-1/2}V^T\), \(z=t^{1/2}-t^{-1/2}\), using the analytic formal branch \(t^{1/2}+t^{-1/2}=\sqrt{z^2+4}\) near \(z=0\). Its determinant is the actual one-variable symmetric Conway polynomial up to a global sign, and its order and nonzero coefficients are unaffected by that sign. We work in this fixed actual determinant convention. Its block form is
\[
 M(z)=
 \begin{pmatrix}A(z)&zU\\ zU^T&zL\end{pmatrix},
 \qquad A(z)=\sqrt{1+z^2/4}\,J+zS .
\]
In particular its linear coefficient in \(z\) is \(L\), by expansion at the boundary radical. Denote its coefficient of \(z^3\) by \(D_3\).

## 1. Exact geometric paired determinant

Use a genuine first joining stabilization of this actual irregular page, along an actual oriented joining arc, with new genuine Hopf core \(x\) and chosen self-framing sign \(\varepsilon_1=\pm1\). Follow by a genuine second stabilization along the true first-handle co-core transported using the simultaneous relative homology kernel, as in the [actual pseudo-Anosov-preserving paired theorem](poincare-r03-actual-colored-paired-markov-stabilizations-change-regular-axis-linking-by-one-while-preserving-pseudo-anosov-irregular-return.md). Choose its actual self-framing sign \(\varepsilon_2\), with second core \(y\). This theorem allows the second pseudo-Anosov-preserving transport once the first joining arc has high displacement; below we arrange that actual hypothesis for our chosen first arc.

The same geometric Hopf plumbing proof applies to the irregular page itself: its two moves attach one true handle each. The old-page pairings are unchanged in the old summand. The new core \(x\) has one zero cross-pairing direction against all old classes (the true separating-ball side of the Murasugi plumbing), with its other cross-pairings determined by the actual surface intersection, since \(V-V^T\) is the signed intersection. Let \(c=(v,1)^T\) be the column of the latter skew-form intersections of the old basis classes with \(x\), orienting \(x\) so its last coordinate is \(1\); this is possible since a joining arc crosses the genuine boundary class algebraically once. The new core \(y\) has zero actual algebraic intersection with every original page class, because in the reference pair its first-handle co-core misses the original page cycles and the transported path has exactly the same integral relative endpoint class. It intersects the first core \(x\) algebraically once, by the actual co-core chart and the same preservation. Hence both its old-original cross Seifert pairings vanish by the actual Murasugi zero-side and antisymmetrization argument, while its two cross pairings with \(x\) have one zero direction and the other coefficient \(+1\) or \(-1\). These are all actual Seifert form statements in the same closed \(Q\), from the physical Hopf ball and its acyclic complement as established in the paired theorem, §3.

In the augmented Alexander matrix, the column and row linking the old block to \(x\) are \(t^{1/2}c,-t^{-1/2}c^T\), or \(t^{-1/2}c,-t^{1/2}c^T\), according to which actual oriented plumbing side has the zero pairing. Their scalar factor product is \(-1\) in either case. The two entries between \(x,y\) likewise have scalar product \(-1\), independent of the individual sign from their orientations or the plumbing side. The new diagonal entries are \(\varepsilon_1z,\varepsilon_2z\), and the old-to-\(y\) entries are zero in both directions. Schur complementation in the new two-by-two block, of determinant \(1+\varepsilon_1\varepsilon_2z^2\), therefore gives the exact determinant identity
\[
 \det M_{\rm new}(z)
   =(1+\varepsilon_1\varepsilon_2z^2)\det M(z)
                    +\varepsilon_2 z\,c^T\operatorname{adj}(M(z))c .
\]
This follows equally by minor expansion and makes no assumption that the original Alexander matrix is invertible at \(z=0\). The new linear coefficient is \(L+\varepsilon_2\), since \(c^T\operatorname{adj}(M(0))c=1\). This agrees with the true geometric linking update \(\ell-\varepsilon_2\). For \(\varepsilon_2=-L\), the new cubic coefficient is
\[
                       D_3-\varepsilon_1+\varepsilon_2 F_2(c),
 \qquad
 F_2(c)=[z^2]\,c^T\operatorname{adj}(M(z))c .
\tag{*}
\]
Thus it suffices to choose the genuine first joining arc with \(F_2(c)\) of sufficiently large absolute value; then both first signs give a nonzero coefficient.

## 2. Genuine unbounded choices of that coefficient

We compute the quadratic part of \(F_2(v,1)\) in \(v\). In formal power series \(A(z)\) is invertible and
\[
 A^{-1}=J^{-1}-zJ^{-1}SJ^{-1}+O(z^2),\qquad
 \det A=1+O(z^2),
\]
the second expansion having no linear term because \(A(-z)=-A(z)^T\) in even size. Block adjugate or Schur expansion gives exactly
\[
 c^T\operatorname{adj}(M)c
 =\det A\left[
 (1-zv^TA^{-1}U)(1-zU^TA^{-1}v)
 +(zL-z^2U^TA^{-1}U)\,v^TA^{-1}v\right].
\]
Since \(J^{-1}\) is skew, its quadratic evaluation on any single vector vanishes. Consequently the degree-two homogeneous part in \(v\) of the coefficient \(F_2\) is
\[
                  -v^T J^{-1}(LS-UU^T)J^{-1}v .
\]
It is not identically zero. Indeed \(LS=UU^T\) would force \(S\) integral since \(L=\pm1\) and \(U\) is integral. But \(W=S+J/2\) is integral, impossible because the unimodular \(J\) has an odd entry. Equivalently the symmetric matrix \(J^{-1}(LS-UU^T)J^{-1}\) is nonzero, so its quadratic form is nonzero in characteristic zero.

Choose a primitive integral direction \(v_0\) on which this quadratic part is nonzero. By unimodularity of \(J\) it is the intersection covector of a primitive old capped fibre homology class, with the common possible sign. Represent that class by an actual simple nonseparating curve \(b\) in the interior of the old page (the integral surface symplectic primitive-curve realization). Choose a genuine joining proper arc \(\gamma\) meeting \(b\) transversely once; cut along \(b\), which leaves a connected surface, and join the two original boundary components to the two corresponding scars by disjoint proper arcs as in the genuine two-step initialization. Twisting \(\gamma\) by the actual \(T_b^k\) preserves its endpoints and joining type. Its first-core intersection column is \(c(k)=(v+k v_0,1)^T\), up to replacing \(v_0\) by its negative, by the ordinary Dehn twist arc-homology formula and single actual intersection. Thus \(F_2(c(k))\) is a genuine quadratic polynomial in \(k\) with nonzero leading coefficient, and its absolute value can be made arbitrarily large.

Fix such an actual arc choice with \(|F_2(c(k))|>|D_3|+1\). To achieve the required high displacement while preserving this very choice of \(c\), use the [genuine odd-strand marked relative homology kernel](poincare-r03-the-actual-odd-strand-two-binding-irregular-page-also-has-a-simultaneous-relative-homology-kernel-with-pseudo-anosov-lifts.md), with these endpoints marked. It transports this joining arc to a genuine arc of the same integral relative endpoint class, whose associated true pants closure curve has arbitrarily large displacement under the actual irregular pseudo-Anosov return. The intersection column \(c(k)\) is unchanged. Realize that particular joining arc by the actual colored access theorem, then apply the pseudo-Anosov-preserving paired Markov theorem as in §1, with second sign chosen so its true self-framing is \(\varepsilon_2=-L\). Both first signs are allowed since the high-displacement first arc is fixed, and the second can be chosen by the actual co-core transport for either such sign. Formula (*) now forces a nonzero cubic coefficient in either case. The linking is zero by the real paired linking rule, and all old layers and both actual pseudo-Anosov stabilization returns satisfy the same exact assertions as that theorem. This proves the genuine marked control. No assertion about a prescribed cubic coefficient value or about the original source's simple connectivity follows. \(\square\)