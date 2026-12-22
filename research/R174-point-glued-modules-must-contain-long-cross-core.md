# Point-glued modules cannot assemble the cofinal four-focus cross from bounded pieces

**Scope.** Take a finite tree of geodesic metric modules, with each edge identifying one actual point of two modules; use the induced length metric. When the modules have compatible full prices over one field, Grenfell's [point gluing theorem, Thm. 10.1, p. 21](https://hexagonmath.org/pdf/2612.03435v1#page=21) is an actual operation on those prices. This obstruction concerns the geometry it produces and holds no matter how the old prices are chosen. The modules can be arbitrary complete CAT(0) priced spaces, not just Euclidean, and their number can grow with the requested accuracy. It does not rule out other ways of changing the metric or any price gluing along a genuine higher-diameter overlap.

Let the resulting metric contain a true signed Y rail over \([-(R+\ell),R+\ell]\), \(R,\ell>0\), and a signed X rail carrying the four signed magnitudes \(1,2,3,4\), with common \(O\). At the tested mixed rows write the uniform absolute error from
\[
 h(a,t)=\operatorname{arcosh}(\cosh a\cosh t)
\]
as \(\epsilon\). If for one actual X focus of magnitude \(a>0\) the four Y probes at \(\pm R,\pm(R+\ell)\) satisfy
\[
 2\epsilon<S_a(R,\ell):=\ell-\big(h(a,R+\ell)-h(a,R)\big),
 \tag{1}
\]
then **one of the original modules itself contains the entire actual segment \(Y_{[-R,R]}\)**. Further, if at one actual \(t_0\in(0,R]\) all four rows from \(X_{\pm3},X_{\pm4}\) satisfy the error bound and
\[
 2\epsilon< 1-\big(h(4,t_0)-h(3,t_0)\big),
 \tag{2}
\]
the same module contains the entire actual \(X_{[-3,3]}\). For any fixed list with at least two magnitudes, replace \(3,4\) by its largest two \(b,a\) and \(1\) in (2) by \(a-b\).

## 1. The separating point obstruction

A tree of point identifications has a simple metric property. Removing an edge from its abstract module tree gives two subtrees meeting in the glued space only at the edge's actual attachment point \(p\). Every distance from one side to the other is the sum of the distances to \(p\). This follows inductively under leaf gluing, or directly by following the unique tree path between original modules: there is no other place to switch sides. Each module stays isometric and geodesically convex in the CAT(0) case; the unique geodesic between any two points of a module is already a geodesic there, and a detour into an attached subtree returns to its entry point. For general geodesic modules the argument below needs only that the given rail between endpoint modules is traversed in tree order by the marked arclength; this follows from the separator formula, including possible zero-length transitions. We use the complete CAT(0) scope for the grid application.

Consider the actual Y interval between the outer probes. It passes through ordered attachment points between its endpoint modules, and between successive transitions runs in one original module. If an active transition is at \(p=Y_s\) with \(s\in(-R,R)\), the fixed focus \(F=X_a\) lies on one side (either side may be chosen if it equals \(p\)). Both tested probes in the opposite direction of the signed Y rail lie on the other side. Their distances to \(F\) are the common \(d(F,p)\) plus their ordered arclength distances to \(p\), with difference exactly \(\ell\). The corresponding hyperbolic difference is \(\ell-S_a(R,\ell)\), contradicting (1) because replacing two entries by their targets changes the difference by at most \(2\epsilon\). If no such transition is strictly inside \((-R,R)\), a single closed module segment of the ordered Y route contains \(Y_{[-R,R]}\). Transitions at \(\pm R\) or multiple edges identifying the same site cause no exception.

Let \(M\) be such a module. Along the actual X rail starting at \(O\in M\), suppose \(X_3\notin M\). The route then exits \(M\) at an attachment point \(p\) before reaching \(X_3\), and \(X_4\) lies on that same side of \(p\) (geodesicity prevents returning through \(p\)). For \(Y_{t_0}\in M\), both \(d(X_3,Y_{t_0})\) and \(d(X_4,Y_{t_0})\) are the length to \(p\) along X plus the same length from \(p\) to \(Y_{t_0}\). Hence their difference is exactly 1, contradicting (2). Apply the argument on the opposite half-rail and use convexity of \(M\). Condition (2) at fixed \(t_0>0\) has a strictly positive margin, since \(\partial_a h(a,t_0)<1\) for each finite \(a>0\); differentiate \(\cosh h=\cosh a\cosh t_0\) and use \(\sinh^2h-\sinh^2a\cosh^2t_0=\sinh^2t_0>0\).

## 2. Quantitative consequence for the logarithmic grids

For \(u=e^{-2t}\), \(k=\tanh a\), and \(d=\sqrt{(1-u)^2+4k^2u}\),
\[
 1-h_t(a,t)=\frac{4k^2u}{d(d+1-u)} \ \ge\ k^2 e^{-2t}\qquad(t\ge0),
\]
since \(d\le1+u\le2\) and \(d+1-u\le2\). Thus
\[
 S_a(R,\ell)\ge \tfrac12 k^2(1-e^{-2\ell})e^{-2R}.
 \tag{3}
\]
Consider the signed logarithmic grids of R173 with \(B=\log n\), and exact axial distances realized by a tree of the modules above. Exact axial distances supply the two genuine rails in that metric. One may also first take complete price-preserving CAT(0) enlargements of the individual finite modules, restrict each to the closed convex hull of its finite original sites **including all actual point attachments**, and then perform the same point-wedge construction. This preserves the distances and every full price within each individual input module, and does not increase the module diameters: adding geodesic segments to any set of diameter D does not increase diameter, since applying convexity of distance successively on the two segments bounds the distance by the largest of the four endpoint distances; iterate and close. R173 gives the actual mixed error bound \(E_n=7\epsilon_n+108/n^2\) throughout the original cap, without appending any new tails. Take \(\epsilon_n\le n^{-2}\), \(\ell=1\) and \(R=\log n-4\). For all large \(n\) these are legal probes with \(R\ge1,\ R+1\le B\). For \(a=1\), \(\tanh1>3/4\) and \(1-e^{-2}>6/7\) give
\[
 S_1(R,1)>\frac{27}{112}\frac{e^8}{n^2}>\frac{230}{n^2}\ge2E_n ,
\]
using \(e^2>7\). Condition (2) at \(t_0=1\) also holds for large \(n\). Therefore one original (or its individually enlarged version) module must contain \(Y_{[-\log n+4,\log n-4]}\) and \(X_{[-3,3]}\) jointly. In particular its diameter is at least \(2\log n-8\). Thus even finite priced modules of uniformly bounded diameter, with all true attachment sites counted, cannot assemble a cofinal grid by any number of point gluings. The displayed long subsegment statement refers to their geodesic hull modules when the original finite lists do not themselves contain intervals; the hull diameter equals that of the original finite module. The conclusion uses only an assignment of actual old pieces and attachments, not a bound on an arbitrary unused ambient enlargement. It does not assert preservation of a separately prescribed cross-module tensor character.

If merely \(\epsilon_n\to0\), the same argument still forces an unbounded common original module span: choose \(R_n\to\infty\) with \(R_n+1\le\log n\) and \(2E_n<\tfrac12\tanh^2(1)(1-e^{-2})e^{-2R_n}\). For example use \(R_n=\min(\log n-1,\frac14\log(1/E_n))\) for all sufficiently large \(n\). In the exact setting any bounded nonempty interior Y transition violates an appropriate strict secant test, not just a transition close to a known decimal endpoint.

## 3. A necessary aperture for proposed non-point seams

Suppose an actual metric split with overlap \(S\) gives cross distances by the infimum through \(S\), with \(D=\operatorname{diam}S\). Assume \(p=Y_s\in S\) is a true Y-rail crossing between the focus and the farther probe pair, with \(s\le R\) after orienting the outward direction. No price existence for this general split is assumed. For \(t\in[R,R+\ell]\) the candidate route through \(p\) costs
\[
 A(t)=d(F,p)+(t-s).
\]
Replacing \(p\) in this route by any \(q\in S\) changes each of its two legs by at most \(D\), so the achieved distance satisfies \(0\le A(t)-d(F,Y_t)\le2D\). Because these two errors at different endpoints each lie in \([0,2D]\), their difference is bounded by \(2D\), not \(4D\). Therefore
\[
 2D\ \ge\ S_a(R,\ell)-2\epsilon .
\]
In the exact case if the whole ray remains beyond the crossing and \(s\ge0\), compare \(t=s\) to \(t\to\infty\) instead to obtain the necessary aperture
\[
 2D\ \ge\ h(a,s)-s-\log\cosh a>0 .
\]
The right hand side decays exponentially only for large \(s\), so shrinking the overlap cannot make an active central seam viable by itself. The inequalities are purely metric and do not grant any segment-gluing theorem. They identify what an alternative module route must supply: a genuine multi-site gate of non-vanishing aperture across each chosen central separator, or a common module already spanning the tested portions.

## 4. Bounded individual algebraic format cannot be hidden by growing the module tree

The diameter premise is not needed for another exclusion. Suppose that whenever an original module contains both an actual compact Y subrail and a fixed focus, its distance row on that subrail satisfies a nonzero polynomial relation in (arclength, distance) with total degree bounded by a **common** \(D\). On any fixed \([-R,R]\) with suitable outer probes, sufficiently small mixed error first forces a single module containing \(Y_{[-R,R]}\) and \(X_{[-3,3]}\). In particular its row from \(X_1\) along any positive compact subinterval of \((0,R)\) has degree at most \(D\). The R173 finite-diagnostic obstruction then gives a uniform positive error at finitely many interior phases. This survives arbitrarily many modules, even of unbounded diameter, and applies to changing dense grids by convex interpolation or simple metric Lipschitz transport. The bounded format here is imposed on the genuine arclength row inside each module, not merely on some unregistered coordinates.

For instance, any Euclidean book, with arbitrarily many pages, has the relevant bound \(D\le4\). Its actual Y geodesic between two points is straight in one page or straight after unfolding its two endpoint pages into opposite half-planes, so visits at most two pages (if both endpoints lie on the spine the whole segment lies there). In each visited page, distance squared to a fixed focus is quadratic in the affine Y arclength: use the ordinary height difference for a same-page focus and the height sum for a different-page focus. The product of at most two equations \(y^2-q(t)\) gives the bound. This is a uniform approximation observation and a general bounded-format extension, not a replacement for R76's stronger exact seven-site obstruction in its particular book or Hilbert blocks.
