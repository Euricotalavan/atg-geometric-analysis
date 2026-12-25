# A fixed finite cover of an actual affine strip ray has an exact affine integral cycle matrix

Keep an eventual **complete** progression of the genuine affine strip ray from [the marked power-word theorem](poincare-r03-an-actual-affine-strip-ray-has-marked-power-word-presentations-and-a-genuine-leading-multicurve.md). Write its parameter as \(t\ge0\) after the specified threshold, and the actual first-bank generators as \(x_1,\ldots,x_g\). Each of its true \(g\) oriented attaching words is a fixed ordered concatenation of fixed words and powers \(v^{a t+b}\) of fixed words, with \(a,b\) nonnegative integers. Each growing power base is read from a real leading level circle up to the prescribed marking. No identification as a twist or surgery family is needed.

Supply a single fixed tuple of permutations of a finite set \(\Omega\) of size \(d\) on these \(g\) actual generators, with transitive generated action. This includes the right regular action of one fixed tuple generating a specified finite group. There is an explicit further finite progression refinement on which either the tuple fails to define an actual cover at every parameter, or it defines a connected degree-\(d\) cover \(\widetilde Y_u\) of every actual member. On each passing subprogression the genuine first homology of that cover is
\[
                 H_1(\widetilde Y_u;\mathbb Z)
                      \cong\operatorname{coker}(B_0+u B_1)
\]
for two explicit integral matrices with \((g-1)d+1\) rows and \(gd\) columns, in a fixed integral basis of actual labelled lifted graph cycles. In particular:

* Its rational first Betti number has one constant generic value, with at most \(R\) exceptional parameters, where \(R\) is the generic matrix rank. Any exceptional rank is smaller, so the generic Betti number is a lower bound at every parameter on the subprogression.
* For every integer \(m\ge2\), its first homology with coefficients in \(\mathbb Z/m\mathbb Z\) is an exactly periodic family of modules, with period dividing \(m\) in the refined parameter \(u\). In particular its \(\mathbb F_p\) first Betti number has that periodicity for a prime \(p\).

The matrices and statements concern only the supplied actual complete progression, the same fixed tuple, and its actual covers. They give neither a universal detecting quotient nor a bound on the degree of such a quotient. The integral torsion size at unbounded parameters is not asserted to be bounded or periodic.

## 1. Refine the parameter and retain every signed lifted path

Use the \(d\) sheets as the vertices of the genuine cover graph of the first-bank rose whenever a cover exists. We can construct this same graph from the fixed tuple independently of that existence. For \(x_i\) it has one oriented edge \((s,i)\) from sheet \(s\) to sheet \(s\cdot\rho(x_i)\), where the permutations are composed in right action convention. The free-group homomorphism \(\rho\) on the actual \(x_i\) is fixed. Its graph is connected by transitivity. Let \(C_1\) be the free abelian group on these \(gd\) oriented edges, \(C_0\) the free abelian group on the \(d\) vertices, and \(\partial_1(s,i)=s\cdot\rho(x_i)-s\) their actual cellular differential.

For any given word \(w\) and start sheet \(s\), denote by \(P_s(w)\) its full signed lifted edge chain in \(C_1\). For a positive letter take the indicated edge from its current sheet; for a negative letter take the negative of that actual oriented edge at the sheet reached by the inverse action. Concatenation gives the exact identities
\[
 \begin{split}
 P_s(w w') &=P_s(w)+P_{s\cdot\rho(w)}(w'),\\
 \partial_1 P_s(w)&=s\cdot\rho(w)-s.
 \end{split}
\]
These are the evaluated Fox chain rules, here directly in the genuine path coordinates. They do not replace a relator by its exponent sums. The signed departure labels in the power-word theorem are the actual crossing labels of the old bank.

For every fixed base \(v\) of a displayed power in any true word choose \(p_v=\operatorname{ord}(\rho(v))\) as a permutation of the entire set \(\Omega\) (use \(p_v=1\) for the identity). Let \(E\) be a positive common multiple of these finitely many orders, with \(E=1\) for an empty list. Refine the parameter to
\[
                     t=t_0+E u,\qquad 0\le t_0<E,\quad u\ge0.
\]
All original true words are exactly evaluated as permutations on this subprogression by their values at \(t_0\): every single evaluated growing factor has constant exponent modulo the order of its own evaluated base. Thus the tuple defines the cover precisely when every actual attaching word evaluates to the identity permutation. This is a test at one parameter on the refined actual progression and remains identical throughout it. If it fails there is no asserted cover; otherwise the unique connected transitive covering of the actual closed manifold exists from this exact permutation action on its presented fundamental group. Equivalently it is assembled by the lifts of the actual first-bank \(0\)- and \(1\)-handles along the indicated graph, the lifts of each true relator \(2\)-handle, and the genuine top-cell lifts. We use only its actual \(0,1,2\) differential to compute first homology.

On a passing residue every prefix evaluation of the fixed concatenation into powers and fixed words is constant. In particular the start sheet of each such factor, for an entire lifted relator from its given base sheet, is constant. For a power \(v^{a t+b}\) put \(a(t_0+E u)+b=p_v M(u)+r\), with \(0\le r<p_v\). The remainder is fixed and \(M(u)\) is a nonnegative integral affine function of \(u\). At any fixed start sheet \(s\), the full repeated block returns to that same sheet after \(p_v\) copies, giving exactly
\[
           P_s(v^{a t+b})
                  =M(u)\,P_s(v^{p_v})+P_s(v^r).
\]
Here the orientation of \(v\) can be arbitrary; its negative letters are included in the same exact path formula. This additive formula counts actual repeated signed edge traversals at their true sheets. No group elements have been commuted: every later factor starts at its actual constant prefix sheet. Fixed words have constant lifted chains. Summing over the displayed concatenation proves that the boundary \(P_s(W_j(t_0+E u))\) of each actual lifted \(j\)-th \(2\)-cell is an integral affine column, for every \(j,s\). It is a cycle, because each true full relator has identity evaluation on every sheet by the passing test. Consequently the entire genuine differential \(\partial_2:C_2\to C_1\), with its \(gd\) actual oriented relator lifts, is affine over the integers on this fixed passage.

## 2. An integral basis, rank, and exact finite-coefficient periods

Take a spanning tree of the fixed connected underlying labelled graph, selecting actual edge occurrences when there are parallel edges. Loops are not included in the tree. For each edge not chosen in the tree, use the genuine cycle which follows that edge in its positive direction and closes by the unique return path in the tree. The coefficient of that chosen edge is \(1\); the coefficients of all other nontree edges are zero. These cycles form an integral basis of \(\ker\partial_1\): for any integral cycle subtract its indicated nontree coefficients times these cycles. The remainder is a cycle supported on a tree and is zero (remove leaves). This determines the basis and its coefficient map integrally, not just after tensoring with a field. There are \(gd-(d-1)=(g-1)d+1\) such basis elements. Thus the coordinates of each actual lifted attaching column in this cycle basis are its original signed nontree edge coordinates. They remain integral affine columns. Call their complete matrix \(B(u)=B_0+uB_1\).

The genuine cover's first homology is \(\ker\partial_1/\operatorname{im}\partial_2\), irrespective of its higher cells. This proves the stated integral cokernel presentation in the fixed basis. In particular it uses exactly the genuine marked words of the complete ray, not a possibly incomplete opposite circle system or a stabilizing change of presentation.

For the rational assertion let \(R\) be the rank of \(B_0+uB_1\) over the rational function field \(\mathbb Q(u)\). Every \((R+1)\)-minor is identically zero. If \(R>0\), pick a nonzero \(R\)-minor polynomial; it has degree at most \(R\) because every matrix entry is affine. Outside its roots the rank is \(R\), and at a root one checks the actual integer matrix if necessary. This leaves at most \(R\) possible exceptional nonnegative integer parameters, and never a rank above \(R\). If \(R=0\) the entire matrix is identically zero. The Betti number is the row count minus the rational rank, giving the asserted exact generic bound and finite exception test.

For any fixed \(m\), taking the cokernel after reduction modulo \(m\) computes \(H_1(\widetilde Y_u;\mathbb Z)\otimes\mathbb Z/m\mathbb Z\), by right exactness of tensor product. This is the actual homology with those coefficients by the integral universal coefficient theorem and the connected cover's torsion-free \(H_0\). The reduced matrices at \(u\) and \(u+m\) are literally equal in the fixed basis. Their finite-coefficient cokernel modules, and hence every prime-field first Betti number, have the indicated exact periodicity. No assertion of periodic integral homology before reduction is made.

## 3. A finite-original test only on the actual passing residues

For illustration suppose additionally the actual closed members of a passing residue are integral homology spheres, and the supplied tuple is a regular degree-\(60\) action of \(A_5\) onto that whole group. If any such actual original has finite fundamental group, the [abstract finite integral homology-sphere group theorem](poincare-r03-a-finite-integral-homology-three-sphere-group-is-abstractly-trivial-or-binary-icosahedral-without-sphere-recognition.md) forces it to be abstractly \(2I\), since it surjects onto the nontrivial \(A_5\). The kernel of this actual quotient has order two, so the true induced cover has integral first homology \(C_2\). Therefore it necessarily has rational first Betti number zero, \(\mathbb F_2\) first Betti number one, and zero first Betti number at every odd prime. The exact matrix tests above can disprove those necessities on full arithmetic subprogressions or at individual parameters. In particular if its generic rational first Betti number is positive, all the original groups on the passing residue are infinite, and for any fixed prime the mismatching residue classes of \(u\) give infinite-original certificates within this actual integral homology-sphere family.

These are only necessary tests for the finite case. Agreement of all chosen tests does not imply a finite original, and this illustration does not force the fixed tuple to exist on any supplied progression. The theorem concerns a fixed genuine finite action and actual covers of the specified complete geometry.
