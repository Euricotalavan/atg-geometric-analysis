# The actual local higher contact minimal graphs have uniform marked holomorphic extensions by a cutoff-translation elliptic parameter argument

**R676 — actual quantitative analytic local compactness without assuming it from individual real analyticity.** Retain any fixed ordinary compact hyperbolic local chart of the actual complete embedded higher-contact minimal limit surfaces of @07:27:38.666840Z and @07:30:17.835897Z, with their genuine marked compact preimage convergence @07:40:16.499416Z and actual compact marked local developing-chart convergence @07:59:32.467596Z §4. Choose any genuine point of such a limit surface in the nonsingular region, including a mixed double or triple contact. Choose a true common local graph direction for the indicated finite collection of actual limit sheet germs (when several meet, avoid their finite tangent planes). In corresponding ordinary hyperbolic upper-half-space developing coordinates, suppose the limit sheet graphs are \(f_i\) and the actual matching finite minimal graphs are \(f_{i,j}\), defined over one common fixed real disk centered at \(x_0\). They are the genuine matching single sheets supplied by the compact geometric convergence, not arbitrary local translates of the finite surfaces. Shrink to a fixed smaller disk if necessary.

Then there is one fixed \(r>0\) such that every indicated \(f_i\) and all sufficiently late actual \(f_{i,j}\) have **genuine holomorphic extensions** to the same complex parameter ball
\[
             \mathcal B_r=\{b\in\mathbb C^2: |b|<r\},
        \qquad b=(b_1,b_2),\quad x=x_0+b,
\]
and the extensions satisfy
\[
 \boxed{\quad
     \widetilde f_{i,j}(b)\longrightarrow \widetilde f_i(b)
       \quad\text{uniformly on each compact subball of }\mathcal B_r .
 \quad}
\tag{1}
\]
The corresponding Cauchy derivative estimates give a uniform positive analyticity radius and factorial derivative bounds in a smaller real base disk. In particular every fixed pair difference and the actual two-component triple difference map have holomorphic extensions converging on that fixed complex neighborhood, not merely real \(C^\infty\) convergence.

This theorem is about the actual minimal graphs **before** a generic perturbation. It does not infer holomorphic convergence of arbitrary real smooth perturbations, a bound on their zero sets, or existence of a common lower count at a nonisolated triple locus. The complex zero-count consequence will require separate isolated-complex-zero and control of the actual chosen generic perturbations.

## 1. The genuinely common local hyperbolic graph equation

By the actual marked local developing-map convergence, choose genuine hyperbolic isometries of the developed ordinary charts so all the specified matching germs converge in one fixed ordinary upper-half-space model \(\{(x,z):x\in\mathbb R^2,\ z>0\}\). A genuine hyperbolic isometry takes the indicated point and the chosen real graph direction to the corresponding point and vertical direction in this model: the stabilizer of a point acts as all oriented orthonormal frame rotations. As usual the Euclidean coordinates of upper half-space are conformal to its hyperbolic metric, so avoiding a direction in a tangent plane has the same true meaning. By the actual smooth local graph convergence and the genuine surface preimage uniqueness (including the fixed local developing lift comparison), on a smaller common base disk the matching actual late sheet disks are graphs \(z=f_{i,j}(x)\), and each converges smoothly to the actual \(f_i(x)\) on compact real base subdisks. We use a disk with closure inside a larger such genuine real graph chart. In particular the heights are uniformly bounded below away from zero and the derivatives are bounded and converge there in \(C^{k,\alpha}\) for every fixed finite \(k\) and \(0<\alpha<1\). This is a comparison of actual local sheets in the common genuine hyperbolic model, not an assertion that arbitrary marked compact coordinate diffeomorphisms are analytic.

As derived explicitly in @07:50:01.318634Z, the actual upper-half-space minimal graph equation from its hyperbolic area density is
\[
 \mathscr F(w)=A(\nabla w):D^2w+\frac2w=0,\qquad
                       A(p)=I-\frac{p p^{\mathsf T}}{1+p^{\mathsf T}p}.
\tag{2}
\]
Here all quantities are real for the actual minimal surfaces. For completeness the density is \(w^{-2}\sqrt{1+|\nabla w|^2}\). The Euler equation is \(\operatorname{div}(w^{-2}\nabla w/\sqrt{1+|\nabla w|^2})+2w^{-3}\sqrt{1+|\nabla w|^2}=0\); multiply by \(w^2\sqrt{1+|\nabla w|^2}\) and combine \(-2|\nabla w|^2/w\) with \(2(1+|\nabla w|^2)/w\) to obtain (2). Its principal matrix is uniformly positive definite for a genuinely bounded real gradient: its eigenvalues in the direction of \(p\) and its perpendicular are \(1/(1+|p|^2)\) and \(1\).

Fix for now one of the finitely many sheet sequences, and write \(w_j=f_{i,j},\ w_\infty=f_i\). Fix \(0<\alpha<1\) and a smooth real closed disk \(\overline D\) around \(x_0\) with closure strictly within the larger actual graph chart. Write
\[
 X=C^{2,\alpha}(\overline D;\mathbb C),\qquad
 X_0=\{v\in X:v|_{\partial D}=0\},\qquad
 Y=C^{0,\alpha}(\overline D;\mathbb C).
\tag{3}
\]
These complex Banach spaces are the usual complexifications of the corresponding real spaces; no derivative boundary condition is placed on \(X_0\). The Hölder spaces on the compact disk are Banach algebras under multiplication at their indicated regularity, with continuous multiplication; a pointwise invertible scalar or matrix function has analytic inversion in a sufficiently small Banach neighborhood by its Neumann series. In particular (2) is analytic as a map from a small open \(X\)-neighborhood of the real \(w_\infty\) into \(Y\), using the complex polynomial \(1+p^{\mathsf T}p\), **not** \(1+\sum |p_i|^2\) with complex conjugation. This polynomial is the genuine real analytic complexification of (2) and remains invertible as a \(C^{1,\alpha}\) function on the small complex neighborhood of the real bounded gradient, where its real initial value is at least one. The height \(w_\infty\) is strictly positive on \(\overline D\), so \(w\mapsto1/w\) is analytic on that same sufficiently small neighborhood as well.

## 2. The Dirichlet derivative and its actual bounded inverse

The derivative of (2) at the real limiting solution in direction \(v\) is
\[
 Lv=A(\nabla w_\infty):D^2v
        +\sum_{k=1}^2
       \bigl(\partial_{p_k}A(\nabla w_\infty):D^2w_\infty\bigr)\partial_kv
                          -\frac{2}{w_\infty^2}v .
\tag{4}
\]
It is a real-coefficient linear second-order operator with smooth coefficients on \(\overline D\), uniformly elliptic because the gradient on this actual compact chart is bounded, and zeroth-order coefficient strictly negative. Thus use the classical Schauder Dirichlet existence/isomorphism exactly with these hypotheses: for an ordinary bounded \(C^{2,\alpha}\) domain, strictly uniformly elliptic real coefficients in \(C^{0,\alpha}\) up to the boundary and nonpositive zeroth coefficient, \(Lv=F,\ v|_{\partial D}=0\) has a unique \(C^{2,\alpha}(\overline D)\) solution for every \(F\in C^{0,\alpha}(\overline D)\) with bounded inverse estimate. A standard primary author reference is D. Gilbarg and N. S. Trudinger, *Elliptic Partial Differential Equations of Second Order*, second ed., Springer (2001 reprint), Theorem 6.14, printed p.107, [official author book](https://doi.org/10.1007/978-3-642-61798-0). Independently check the exact same complete ordinary linear isomorphism assertion and its method of continuity proof in J. Sterbenz, author-hosted [Schauder Theory IV: Applications, Theorem 1.1 and proof, printed pp.1–2](https://mathweb.ucsd.edu/~jsterben/Fall_09/Schauder_applications.pdf#page=1): its coefficients are uniformly elliptic and \(C^\alpha\), nonpositive zero-order term yields the maximum-principle bound, global Schauder estimate, and continuation from the Laplacian. We need precisely the zero-boundary map on the genuine smooth disk. The complexification of this bounded real inverse exists and is bounded as well, by solving separately the real and imaginary parts. Consequently (4) is an actual bounded linear Banach isomorphism \(L:X_0\to Y\).

This is why the analytic parameter proof here has no unresolved kernel from moving the actual graph: we impose **zero boundary variation on the fixed local disk** and the operator (4) has genuinely nonpositive zeroth coefficient. No global Jacobi invertibility of the entire closed or punctured surface is asserted.

## 3. The actual cutoff translations and exact local transformed equation

Choose a fixed real smooth cutoff \(\chi\) supported in the interior of \(D\), with \(\chi\equiv1\) in a neighborhood of \(x_0\). For \(b\in\mathbb R^2\) sufficiently small, set
\[
                       \Theta_b(x)=x+\chi(x)b .
\tag{5}
\]
This is a true smooth diffeomorphism of \(\overline D\) to itself, equal to identity in a whole boundary neighborhood. Indeed extend the cutoff by zero outside \(D\); for \(|b|\|D\chi\|_\infty<1\) the map on \(\mathbb R^2\) is injective by the Lipschitz difference inequality and its derivative is invertible. It is onto \(\mathbb R^2\) either by proper local diffeomorphism or directly by the contraction inverse equation \(x=y-\chi(x)b\), and since it is identity outside \(D\) its restriction preserves \(D\). In particular its inverse and pullback here are ordinary two-dimensional coordinate changes, not abstract motions of the ambient three-dimensional surfaces.

For real \(b\), if \(u=w\circ\Theta_b\), express the equation of \(w\) in terms of the pulled-back graph heights \(u\). Let \(M_b=D\Theta_b\) and for any \(u\) put
\[
  p_b(u)=M_b^{-\mathsf T}\nabla u,\qquad
  T_b(u)=M_b^{-\mathsf T}
     \left(D^2u-\sum_{k=1}^2 (p_b(u))_k D^2\Theta_b^k\right)M_b^{-1}.
\tag{6}
\]
The ordinary real chain rule gives \(p_b(u)(x)=\nabla w(\Theta_b(x))\) and \(T_b(u)(x)=D^2w(\Theta_b(x))\). Therefore the exact transformed equation is
\[
                  \mathscr F_b(u)=A(p_b(u)):T_b(u)+\frac2u=0 .
\tag{7}
\]
In particular \(\mathscr F_b(w_j\circ\Theta_b)=0\) for the genuine real minimal graphs \(w_j\), and \(\mathscr F_0=\mathscr F\). This transformation does not require \(\chi\) itself to be real analytic in \(x\).

Crucially (6)–(7) define a jointly analytic Banach map
\[
                   (b,u)\longmapsto\mathscr F_b(u)\in Y
\tag{8}
\]
on some open complex neighborhood of \(b=0,\ u=w_\infty\). To see this directly, extend \(b\) to \(\mathbb C^2\) in the formula for \(M_b=I+b\otimes D\chi\) and the second derivative \(D^2\Theta_b^k=b_k D^2\chi\). Their dependence on \(b\) is polynomial in the fixed Hölder coefficient spaces. For sufficiently small complex \(b\), inverse \(M_b\) and its transpose inverse are analytic by their convergent matrix Banach-algebra Neumann series near \(I\). The derivative maps \(u\mapsto\nabla u,D^2u\) are bounded linear maps in the indicated Hölder norms, products in (6) are continuous multilinear maps, and both inversions in \(A(p_b(u))\), \(2/u\) remain analytic near the actual real solution as in §1. Thus every term of (7) is analytic. We have not attempted to evaluate a nonanalytic real cutoff \(\chi\) at complex \(x\), nor to define a global complex diffeomorphism \(\Theta_b\): only its **parameter-dependent differential coefficients at real \(x\)** have been complexified in (6). This is the elementary cutoff-translation parameter mechanism, in an actual scalar elliptic graph setting.

## 4. A uniform analytic solution of the localized parameter problem

We now solve the parameter problem with arbitrary nearby **reference height** \(w\in X\) as an auxiliary Banach input, imposing unchanged Dirichlet values through \(v\in X_0\):
\[
                              \mathscr F_b(w+v)=0.
\tag{9}
\]
Here \(w\) itself is not required to solve the original PDE for the construction of the parameter solution. At \((b,w,v)=(0,w_\infty,0)\), equation (9) holds and the derivative with respect to \(v\) is the actual isomorphism \(L\) of (4). We give a direct analytic fixed-point proof to check the uniform neighborhood, rather than assert a qualitative analytic implicit function theorem for each \(j\) separately.

Define
\[
      \mathcal T(b,w,v)=v-L^{-1}\mathscr F_b(w+v)\in X_0 .
\tag{10}
\]
It is jointly analytic on the indicated open neighborhood by (8) and boundedness of \(L^{-1}\). At the central point \(\mathcal T=0\) and \(D_v\mathcal T=I-L^{-1}L=0\). By continuity of the derivative choose \(\varepsilon>0,\ r_0>0,\delta>0\) so that for all complex \(|b|<r_0,\ \|w-w_\infty\|_X<\delta,\ \|v\|_{X_0}\le\varepsilon\), the triple is in the original analytic open set and
\[
              \|D_v\mathcal T(b,w,v)\|\le\tfrac12,\qquad
                   \|\mathcal T(b,w,0)\|_{X_0}\le\tfrac{\varepsilon}{2}.
\tag{11}
\]
This uniform product neighborhood exists because all three variables are close to the single central point, not because a Banach ball is compact. By applying the derivative bound to the straight segment between any two points of the closed \(v\)-ball, (11) gives a contraction on that ball which maps it into itself. Starting with \(v^{(0)}=0\), iterate (10). For every indicated \((b,w)\) the iterations converge to the unique \(v(b,w)\) in that ball satisfying (9), with a uniform geometric tail estimate, e.g.
\(\|v^{(n+1)}-v^{(n)}\|\le2^{-n}\varepsilon/2\).
The iterates are analytic in \(b\) for fixed \(w\) because \(\mathcal T\) is analytic, and also continuous jointly in \((b,w)\). Hence their uniform limit is jointly continuous there, and holomorphic in the finite complex parameter \(b\) for each fixed \(w\) (one may apply continuous complex linear evaluations and the ordinary local uniform holomorphic limit theorem, or the Banach-valued Cauchy integral formula). In particular
\[
                              E(b,w)=(w+v(b,w))(x_0)
\tag{12}
\]
is jointly continuous and scalar holomorphic in \(b\) for each fixed \(w\). Evaluation at \(x_0\) is a bounded linear functional on \(X\). This proves the needed analytic dependence with one common radius, using only the genuine linear Dirichlet inverse and the actual analytic coefficient formula.

For sufficiently late real \(w_j\) we have \(\|w_j-w_\infty\|_X<\delta\), by the genuine compact smooth convergence from §1. For all real \(|b|<r\), with one fixed sufficiently small \(r\le r_0\), \(\Theta_b\) is the diffeomorphism (5) and
\[
          v'_j(b)=w_j\circ\Theta_b-w_j\in X_0,\qquad
                              \|v'_j(b)\|_{X_0}<\varepsilon .
\tag{13}
\]
The latter bound is uniform for all sufficiently late \(j\), including the limit \(j=\infty\): the true \(w_j\) are uniformly bounded in \(C^{3,\alpha}(\overline D)\) (or slightly larger fixed charts), and smooth composition by (5) gives a uniform \(C^{2,\alpha}\) difference tending to zero with \(|b|\). Explicitly use the real identity
\(w_j(x+\chi(x)b)-w_j(x)=\int_0^1 Dw_j(x+t\chi(x)b)\cdot\chi(x)b\,dt\);
the composition derivatives through order two consist of uniformly bounded \(C^{0,\alpha}\) derivatives through order three of \(w_j\) and fixed smooth cutoff derivatives, giving a constant times \(|b|\) in \(C^{2,\alpha}\). The same holds at the boundary since the maps are exactly fixed in its collar. By the true transformed identity (7), \(v'_j(b)\) solves (9), so uniqueness in the fixed ball (11) yields \(v'_j(b)=v(b,w_j)\). As \(\chi=1\) near \(x_0\),
\[
                E(b,w_j)=w_j(\Theta_b(x_0))=w_j(x_0+b)
                              \quad (b\text{ real},\ |b|<r).
\tag{14}
\]
Thus \(\widetilde w_j(b)=E(b,w_j)\) is an actual holomorphic extension of the genuine real graph on this fixed complex parameter ball; likewise for \(w_\infty\). There is no assertion that the complexified PDE graph is a complex minimal surface in the geometric ambient. It is the complexification of its ordinary sheet-height function.

Finally the genuine \(w_j\to w_\infty\) in \(X\) and the joint continuity of (12) imply uniform convergence of \(\widetilde w_j\) to \(\widetilde w_\infty\) on any compact subball of \(|b|<r\). For example a hypothetical nonuniform sequence \(b_j\) in one fixed compact subball has a convergent subsequence, and (12) along \((b_j,w_j)\) and \((b_j,w_\infty)\) contradicts it. Applying the construction to each of the finitely many live sheet germs and taking the minimum of their positive radii proves (1) with actual simultaneous markings. On any strictly smaller complex polydisk inside the ball the uniform scalar bound and Cauchy formula give, for real \(x\) in an even smaller disk, \(|\partial^\nu w_j(x)|\le C\nu!\,R^{-|\nu|}\) with fixed \(C,R>0\), and the corresponding estimates for the finite differences, uniformly for late \(j\). This is the promised uniform analytic derivative control.

**Scope.** The ordinary real-analytic graph result of @07:50:01.318634Z is consistent with this stronger local parameter construction. Our actual equation and true Dirichlet inverse supply a uniform complex radius directly, not a hidden assertion that individual analytic functions converging merely smoothly have uniform holomorphic domains. For arbitrary smooth perturbations of the actual surfaces, the transformed minimal graph equation no longer holds, so the uniform complex extension does not follow. For the future isolated-triple complex multiplicity theorem one must separately choose an actual generic local perturbation whose graph-height changes are holomorphic on a protected smaller complex chart and preserve the genuine marked finite action. This theorem alone establishes no finite total count or arbitrary-source recognition. QED.
