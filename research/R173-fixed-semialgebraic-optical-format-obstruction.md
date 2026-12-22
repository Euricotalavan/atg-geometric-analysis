# Finite semialgebraic optical atlases cannot give an exact hyperbolic row

For \(a>0\) write \(h_a(t)=\operatorname{arcosh}(\cosh a\cosh t)\) for \(t>0\). A finite optical construction whose feasible paths and lengths are described by a fixed finite semialgebraic formula cannot realize \(h_a\) on any nonempty open positive phase interval. With a uniformly bounded semialgebraic format, there is also a strictly positive approximation gap on every fixed compact interval of positive length, testable at finitely many phases. This is a metric obstruction to the stated format only. It does not exclude arbitrary analytic seams, limits with growing description format, or arbitrary spectral realizations.

## 1. The exact algebraic obstruction

Put \(c=\log\cosh a\), \(u=e^{-2t}\), and \(q(t)=h_a(t)-t-c\). Directly from the inverse hyperbolic cosine,
\[
 q(t)=\log\frac{1+u+\sqrt{(1+u)^2-4u\,\operatorname{sech}^2a}}2,\qquad
 0<q(t)\le u .
\]
Strict positivity follows for \(a>0\) because the square root exceeds \(1-u\) at finite \(t>0\). If a nonzero real polynomial \(P(t,y)\) vanished along some open arc of \(h_a\), real analyticity would give \(P(t,h_a(t))=0\) for every \(t>0\). The transformed polynomial \(Q(t,v)=P(t,t+c+v)\) is still nonzero. Write \(Q(t,v)=\sum_{j=m}^D q_j(t)v^j\) with \(q_m\) a nonzero polynomial. Divide the identity \(Q(t,q(t))=0\) by \(q(t)^m\) to obtain
\[
 q_m(t)=-\sum_{j>m}q_j(t)q(t)^{j-m}\longrightarrow0
 \qquad(t\to+\infty).
\]
A nonzero polynomial cannot tend to zero at \(+\infty\), so no such \(P\) exists. This also excludes any nonempty open interval at negative phases by reflection \(t\mapsto-t\). The case \(a=0\) is genuinely different: the row is \(|t|\).

Any semialgebraic graph of a real function on an interval has an annihilating nonzero polynomial: write a finite Boolean combination of polynomial sign conditions for the graph and discard identically zero atoms. At any point where none of the remaining nonconstant polynomials vanishes, all their signs are constant in an open neighborhood, which would place that neighborhood in the graph. A function graph has empty interior. The product of the nonzero nonconstant polynomials therefore vanishes along it. Together with the preceding argument this excludes semialgebraic optical profiles exactly.

## 2. Optical formats covered

For a fixed finite list of route types, suppose the legal endpoint/relay coordinates for each route are given by a semialgebraic feasible set with the true phase \(t\) as parameter. The actual distance must be the finite infimum of their actual path lengths, not just an independently attainable nonminimal path. It suffices that each path length is a finite sum of Euclidean leg lengths with semialgebraic endpoints and chart identifications: each length term can be represented by a new nonnegative variable satisfying its squared-distance polynomial. Alternatively the actual distance may be a selected realized branch defined by a semialgebraic first-hit/support relation; then require that precise relation describe a unique scalar output.

In the infimum case the graph is semialgebraic by [Tarski–Seidenberg, projection theorem (Coste, Thm. 1.1)](https://perso.univ-rennes1.fr/michel.coste/polyens/RASroot.pdf#page=6). If \(L(t)\) denotes the nonempty set of candidate route lengths, define its finite infimum \(d\) by \(d\le \ell\) for all \(\ell\in L(t)\) and, for every \(\eta>0\), the existence of some \(\ell\in L(t)\) with \(\ell<d+\eta\). The finite union over route types, quantified coordinates, and strict inequalities are all allowed, so attainment is not needed. For example this covers a finite separated chain of convex polygonal bank seams with a straight arclength rail, when its true distance is given by the stated ordered Euclidean relay minimum. It covers other finite semialgebraic seams under the same route hypothesis. It does not assert an a priori finite route list for an arbitrary gluing, nor apply to a nonlinear phase relabeling that fails to preserve the arclength parameter.

A semialgebraic first **source** graph does not make the whole optical atlas semialgebraic. Actual later owner loci produced with the prescribed target \(h_a\) need not be semialgebraic. In particular this theorem is not inconsistent with compact R171: a polynomial/spline source is only one among its genuine optical controllers. No input of a tensor-price comparison or lower bound is used.

## 3. A finite positive gap for uniformly bounded formats

Fix a compact \(I\subset(0,\infty)\) of positive length and an integer \(D\ge1\). For all profiles \(g\) whose graph on \(I\) satisfies a nonzero polynomial of total degree at most \(D\), there is a common \(\eta>0\) and a fixed finite set of sites in \(I\) where at least one error from \(h_a\) is \(>\eta\).

Use the \(N=(D+1)(D+2)/2\) functions \(t^p h_a(t)^q,\ p,q\ge0,\ p+q\le D\). Their linear independence on \(I\) was proved in §1. Hence there exist \(N\) distinct points \(t_1,\dots,t_N\) in the interior of \(I\) whose evaluation matrix \(M\) is invertible: the set of all evaluation vectors spans \(\mathbb R^N\), for otherwise a nonzero annihilating covector supplies a forbidden relation. One may take rational points by continuity and openness of a nonzero determinant. Replacing \(h_a(t_i)\) by any numbers \(u_i\) with \(|u_i-h_a(t_i)|\le1\) changes \(M\) by a matrix with \(\ell^\infty\) operator norm at most \(K\max_i|u_i-h_a(t_i)|\), where
\[
 K=\max_i\sum_{\substack{p+q\le D\\q>0}} |t_i|^p\,q (|h_a(t_i)|+1)^{q-1}.
\]
This follows directly from the scalar mean value theorem. For \(\eta=\min\{1,(2\|M^{-1}\|_\infty K)^{-1}\}\) the perturbed matrix remains invertible by the Neumann criterion. A nonzero polynomial relation for \(g\) at these \(N\) points would give a nonzero null vector for it, a contradiction. Thus some actual finite test necessarily fails. The proof gives a criterion with explicit variables, not a numerically certified \(\eta\) for an unchosen \(D,a,I\).

A fixed finite semialgebraic **template with real parameters** gives a uniform \(D\). Apply quantifier elimination once with all model parameters as free coordinates, producing finitely many polynomials in parameters and \((t,d)\). For any actual parameter value, specialize those polynomials. Discard atoms that become identically zero or constant in \((t,d)\). The specialized graph still has empty interior and their remaining product annihilates it; the degree is at most the single finite sum of the original \((t,d)\)-degrees. The same argument handles any finite collection of templates. In particular fixed bounds on the number of real variables, route types, polynomial tests and total degrees permit a finite menu of such formulas with coefficients as free parameters, hence a single usable degree bound. Thus varying only real geometric coefficients in a uniformly bounded semialgebraic atlas cannot approximate the full row arbitrarily well, even if controls degenerate or coordinates escape; approximation can still vary combinatorial or algebraic format or use genuinely nonsemialgebraic loci.

On an actual fixed arclength Y interval metric profiles are 1-Lipschitz. Thus cross tests on a dense changing grid with errors tending to zero cannot avoid this obstruction by never including the finitely many diagnostic sites: transport each diagnostic phase to its nearest grid station and use the same Lipschitz bound for \(h_a\). This is compatible with the independent logarithmic-grid criterion: that criterion not limit the format of its finite witnesses. No assertion about the attainment of those witnesses, or about cryptography, is entailed.
