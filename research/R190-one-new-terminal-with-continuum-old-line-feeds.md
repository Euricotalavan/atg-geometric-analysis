# One actual new terminal with a continuum of exact old-line feeds

Fix one admitted field. Let \(P=B\times_2 H\) be an actual compatibly priced product, with a complete CAT(0) base containing a complete line \(L\), and with a wide real Hilbert factor H. Its given full old price need not be invariant. Use arclength \(x\) on L, \(A(x)=(L(x),0)\). Fix an arbitrary perpendicular target height \(T>0\) and any chosen real \(x_0\). There is a nontrivial compact interval \(I\) with \(x_0\) in its interior and a single relative compatible price retaining the **entire old P** such that one genuinely new point Q has
\[
 d(A(x),Q)=D(x):=\operatorname{arcosh}(\cosh T\cosh x)
 \qquad(x\in I).
\]
These are precisely the hyperbolic-plane Fermi distances to one fixed off-line point over coordinate zero. The true geodesic from each old \(A(x)\) to this same Q begins with a positive old pure interval having the correct initial signed line component, and ends with a positive pure interval in one registered new copy of P. In fact the two copies share one literal controller curve. No additional mixed old-to-fresh distances are asserted; terminal angles in this continuum construction are its actual pure ones, not in general the target angles. There is no arbitrary old-plane or arbitrary-Fermi-band sharing claim.

## 1. Exact optical curves and a strictly supported patch

Work in the actual complete flat \(L\times H\), writing scalar line coordinates. Let
\[
 k=D',\qquad \lambda=\sqrt{1-k^2}=\frac{\sinh T}{\sinh D}>0,
 \qquad k'=\lambda^2\coth D .
\]
These follow by differentiating the exact hyperbolic formula. Set \(D_0=D(x_0),k_0=k(x_0)\) and choose \(a_0>0\) so small that
\[
 a_0<\tanh D_0,\qquad H_0^2:=D_0^2-x_0^2-2a_0(D_0-x_0 k_0)>0.
\]
This is possible since \(D(x)>|x|\) for \(T>0\). Choose orthonormal factor directions \(e_0,e_1\), put \(U=H_0 e_0\), and write \(Z=(0,U)\) for the folded terminal. Let \(t(x)=t_0+t_1(x-x_0)\) with \(t_0=a_0/(D_0-a_0)>0\), and define \(a(x)=D(x)t(x)/(1+t(x))\), \(b(x)=D(x)-a(x)\). Write
\[
 h(x)=\frac{D(x)-xk(x)-(D(x)^2-x^2-H_0^2)/(2a(x))}
                 {\lambda(x) H_0}.
\]
Then \(h(x_0)=0\). One can make \(h'(x_0)=0\) by choosing
\[
 a'(x_0)=\frac{a_0 x_0 k'(x_0)+D_0k_0-x_0}{D_0-x_0 k_0};
\]
indeed \(h'(x_0)\lambda(x_0)H_0=-x_0 k'(x_0)-(D_0k_0-x_0)/a_0+
(D_0-x_0k_0)a'(x_0)/a_0\). The map from \(t_1\) to \(a'(x_0)\) is affine of nonzero slope \(D_0/(1+t_0)^2\). Sufficiently small changes of that choice are allowed below, so insist \(t_1\ne0\) even if the exact zero-derivative choice happened to be zero.

On a small interval with \(t>0\) and \(|h|<1\), choose the unit factor direction
\[
 u(x)=h(x)e_0+\sqrt{1-h(x)^2}\,e_1,
 \quad v(x)=(-k(x),\lambda(x)u(x)),\quad
 W(x)=A(x)+a(x)v(x).
\]
The actual Euclidean length calculation gives \(\|Z-W(x)\|=b(x)>0\) exactly, since \(\langle U,u(x)\rangle=H_0 h(x)\). The unnormalized outward sum normal times the final arm length is
\[
 N(x)=Z-A(x)-D(x)v(x)=b(x)\left(\frac{A(x)-W(x)}{a(x)}
                                +\frac{Z-W(x)}{b(x)}\right).
\]
Differentiating \(D=|A-W|+|Z-W|\) and using its actual \(D'=k\) gives \(N\cdot W'=0\) exactly. Differentiating N directly and using \(|v|=1\), \(v_x=-k\) for its scalar component, and \(\lambda^2=1-k^2\), gives
\[
 \begin{split}
 N'\cdot W'&=-\lambda^2+(a+D)k'-Da\|v'\|^2\\
 &=\lambda^2\big[(D\coth D-1)(1-a\coth D)-aD\|u'\|^2\big].
 \end{split}
\]
The second formula follows from \(\|v'\|^2=(k')^2/\lambda^2+\lambda^2\|u'\|^2\). At \(x_0\) the expression is strictly positive with \(h'=0\), because \(a_0<\tanh D_0\) and \(D_0\coth D_0>1\). Preserve this strictness under the small possible change of \(t_1\) made above. Hence \(N(x_0)\cdot W''(x_0)<0\). By joint continuity, choose one fixed compact nontrivial interval I containing \(x_0\) in its interior on which \(N(x)\cdot W''(y)<0\) for every \(x,y\in I\), and all preceding signs hold. In particular \(N(x)\ne0\), and for any \(x\ne y\) in I integration of the second derivative from \(x\), with \(N(x)\cdot W'(x)=0\), gives the strict other-gate support
\[
 N(x)\cdot(W(y)-W(x))<0 .
\]
The sign is the same from either order. This is support by a genuine common folded controller geometry, not a limit of cone-angle estimates.

## 2. Actual finite injective controllers and the one-common-terminal selection

Take any finite distinct \(x_i\in I\). Keep \(a_i,b_i,h_i,k_i,\lambda_i,Z\) at their exact real values. Perturb just the unit tags to
\[
 u_i^\epsilon=h_i e_0+\sqrt{1-h_i^2}
                  (\sqrt{1-\epsilon^2}\,e_1+\epsilon e_i^*),
\]
where the \(e_i^*\) are orthonormal and perpendicular to \(e_0,e_1\). For every sufficiently small \(\epsilon>0\) the \(u_i^\epsilon,U\) are linearly independent. The exact length formulas stay fixed, and all other-gate strict supports persist, since this is one fixed finite roster. Let \(W_i^\epsilon\) be the perturbed actual gates; let \(J_i^\epsilon\) be half the fresh outgoing unit leg minus the old outgoing unit leg. At a nonzero \(J_i^\epsilon\) include one sufficiently short genuine displacement along it as another shared controller mark. The corresponding \(N_i^\epsilon\) is perpendicular to its own \(J_i^\epsilon\). Its inequalities against the other gate and tangent positions persist by choosing their lengths short. When \(J_i^\epsilon=0\) no tangent arm is needed.

There is one affine functional \(f\) on H whose graph contains all of these actual marks. To see it, set \(\gamma=1/t_1\), \(f_0=x_0-\gamma t_0\); then \(x_i=f_0+\gamma a_i/b_i\). Assign \(f(0)=f_0\), \(f(U)=-\gamma\), and \(f((W_i^\epsilon)_H)=(W_i^\epsilon)_L\) on their independent nonzero tag vectors using the linear part of f. Because the direction-defect \(dx-df\) of the difference of the two relevant unit arms is
\[
 \frac{-f(U)}{b_i}-\frac{x_i-f_0}{a_i}=0 ,
\]
the true tangent segments also lie in the graph of f. This gives injective factor projection on the **whole Euclidean convex hull** K of the declared finite shared controller. No bound on the norm of \(df\) is required, and no limit is taken in this affine condition.

The R190 exact injective-line capacity gives exact controlled lengths for short true normal probes along \(N_i^\epsilon\): the actual nearest point of each is \(W_i^\epsilon\) by the support just verified on the full K. Register one fresh full copy of the old P with this same finite S and these same folded probe coordinates. The R185 common-controller actual-old-port matching gives both arms of every normal test simultaneously at their exact summed length in one relative price. All old and fresh pure data are retained. The now opposite normal rays and the actual shared one-sided \(J_i^\epsilon\) tangent give exactly opposing optical directions by the two-half-plane CAT(1) link argument (if \(J_i^\epsilon=0\) this is already a normal test). Therefore all the paths \(A(x_i)\) through \(W_i^\epsilon\) to **the same** fresh Q, registered at \(Z\), are genuine geodesics. Their two positive arms have the exact lengths \(a_i,b_i\), and \(d(A(x_i),Q)=D(x_i)\).

## 3. Common fixed-price limit and nonnative terminal

Take increasingly fine finite phase menus in I always containing \(x_0\), and in each finite test choose \(\epsilon\) as small as needed for all guards and tending to zero. Retain the same old full price and the same fresh registered product price throughout. Any old/fresh marked distance is bounded by its two appropriate pure routes to \(A(x_0)\) and Q plus the fixed D at \(x_0\). Fixed-field finite-price compactness and completion thus give one common selected limit (use the cofinal finite support version if the original old source is not separable).

For each dense phase already tested, \(W_i^\epsilon\to W(x_i)\) **inside the two genuine pure registered charts** using the exact norm of the tag perturbation. The two copies of \(W(x_i)\) therefore coalesce literally; transport also preserves the true route distances \(a_i,b_i\). Completion and continuity of \(A,W,a,b,D\) give all real \(x\in I\). Every old initial positive subinterval thus has the literal direction \((-k(x),\lambda(x)u(x))\) in old \(L\times H\), and every final positive arm lies in the one common fresh pure chart. In particular the initial Fermi tangent angle to the old line is exact. If B is smooth at the foot, projection onto the entire old base tangent also matches the target line feed within its ambient base plane.

The common Q is not anywhere in the original actual P. Otherwise the global geodesics would lie in this closed convex genuine product and have linear Hilbert components, requiring its Hilbert norm to be \(D(x)\lambda(x)=\sinh T\,D(x)/\sinh D(x)\) for every x in I. This is not constant on any nontrivial interval, since \(D(x)\) varies with \(|x|\) and \(z/\sinh z\) decreases strictly for positive z. This argument does not assume the base cannot branch. No additional prior ambient host outside the chosen P is excluded.