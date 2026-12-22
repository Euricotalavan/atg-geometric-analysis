# R02: a genuine relative systolic model of the simultaneous-conjugacy residual

For all sufficiently large values of a parameter below, construct a compact hyperbolic genus-one surface \(P_*\) with two actual geodesic boundary components, a geodesic \(c\) with precisely the simultaneous-conjugacy six-crossing ribbon, and the corresponding literal marked restrictions \(\alpha_P,\beta_P:\pi_1(P_*)\to F_2\). Then \(c\) is itself shortest among the nontrivial conjugacy classes in \(K_P=\ker(\alpha_P,\beta_P)\) on the complete compact surface \(P_*\). This is a **relative geometric control**: it does not construct a strongly irreducible original Heegaard splitting, an onto closed-surface map, a shortest curve among classes using the outside \(C\), or a counterexample to Poincaré.

## 1. Literal hyperbolic faces and the two annular collars

Normalize the signed visit word and four actual length-index face circuits as in [the residual orbit](R241-simultaneous-conjugacy-residual-is-one-marked-orbit.md) and [the carrier](R232-hexagon-conjugacy-prototype-carrier-and-genus-two-replacement.md). The central hexagon uses the odd edges. Every quad uses two opposite odd edges and two even edges; its opposite even sides belong to distinct triangular cuffs. The face identifications are made with the original orientation-reversing boundary-edge matching.

Choose \(x\in(1/4,1/3)\), and set \(q=\arccos x\). The central regular hyperbolic hexagon has angle \(\pi-q\) and edge length \(h>0\), where
\[
 \cosh^2(h/2)=\frac{3}{2(1+x)},\qquad
 \tanh^2(h/2)=\frac{1-2x}{3}.
\]
These are the right triangle formulas after bisecting a centered regular hexagon. Each of the three quads is the following genuine hyperboloid rectangle with side lengths \(h,t,h,t\). Use four hyperboloid points \((\sqrt{1+H^2+T^2},\pm H,\pm T)\), ordered cyclically, with \(H=\sinh(h/2)\), \(T=\sinh(t/2)\). The lengths of its sides are \(h,t,h,t\). The hyperbolic cosine law with diagonal satisfying \(\cosh d=1+2H^2+2T^2\) shows that the cosine of each corner angle is
\[
       \tanh(h/2)\tanh(t/2).
\]
Choose \(\tanh(t/2)=x/\tanh(h/2)\), which uniquely gives finite \(t>0\) because \(0<x<1/3\). All quad corners are \(q\). Thus coincident odd edges match by their literal length \(h\) and the gluing gives the actual polygonal ribbon carrier \(P\). It is smooth away from outer corners: at each of its six boundary vertices the surviving sector angles are \(\pi-q,q,q\), totaling \(\pi+q\). Its two disjoint triangular cuffs each consist of three even edges of length \(t\).

Each collar that completes one of these cuffs is an actual compact hyperbolic annulus. Define \(s,r_0>0\) by
\[
 \cosh(s/2)=\cosh(t/2)\cos(q/2)>1,\qquad
 \cosh r_0=\frac{\sinh(t/2)}{\sinh(s/2)}>1 .
\]
Indeed \(\cosh^2(t/2)\cos^2(q/2)=(1-2x)/(2(1-3x))>1\) exactly when \(x>1/4\). In the hyperbolic cylinder about a geodesic of length \(3s\), use Fermi coordinates \((r,\ell\bmod 3s)\). Take the three consecutive geodesic edges between \((r_0,js)\) and \((r_0,(j+1)s)\) for \(j\bmod3\). In the universal hyperboloid the parametrization is \((\cosh r\cosh\ell,\cosh r\sinh\ell,\sinh r)\); it gives \(\sinh(t/2)=\cosh r_0\sinh(s/2)\), so every edge has length \(t\). Each edge lies strictly on the \(r>0\) side and is strictly monotone in \(\ell\) (the geodesic conserves \(\cosh^2r\,\ell'\)). Thus these are a simple periodic polygonal graph, bounding an actual annulus with the axis. Adjacent edges are mirror reflections across the intervening Fermi radial line. For one edge its symmetrical midpoint has radius \(r_{\min}\) with
\[
 \cosh r_{\min}=\frac{\cosh r_0\cosh(s/2)}{\cosh(t/2)}
\]
by normalized hyperboloid addition. Conserved horizontal momentum gives the cosine of the tangent deviation from the positive longitudinal direction at an endpoint as \(\cosh r_{\min}/\cosh r_0=\cos(q/2)\). Consequently each boundary sector on the axis side of this annulus is \(\pi-q\).

Glue one such annulus to each literal triangular cuff by its marked edges. Every vertex now has total angle \(2\pi\). The gluing is locally isometric across every open edge, smooth at vertices by the \(2\pi\) star, and the resulting \(P_*\) has exactly two geodesic boundary circles, each length \(3s\). The opposite half-edges of the original labelled circuit form angle \(q+(\pi-q)=\pi\), so \(c\) is an actual closed geodesic in \(P_*\), with all six crossings transverse and no further self-identifications. Its length is \(L=6(h+t)\). If desired \(P_*\) embeds with its marked collars in a closed hyperbolic surface by gluing an arbitrary positive-genus hyperbolic exterior with the two prescribed boundary lengths, produced by pants gluing. This last embedding asserts no group compatibility with a closed Heegaard splitting.

## 2. Exact relative marking and the six-letter kernel word

Collapse the actual central hexagonal disk. The free rose has generators \(R=e_2,S=e_4,T=e_6\), with \(e_8=R^{-1},e_{10}=S^{-1},e_{12}=T^{-1}\) from the three true quad boundaries. For precise voltage registration, assign each positive visit its literal label
\[
 (a,b),(c,d),(e,f),(c^{-1},b^{-1}),(e^{-1},d^{-1}),(a^{-1},f^{-1})
\]
in order and each negative visit the identity as lift-offset. Impose the exact prototype \(e=cac^{-1},\ d=f^{-1}bf\), with \(a,c\) and \(b,f\) separate free bases. An edge from offsets \(u,v\) has voltage \(u^{-1}v\), and transport vertices along the actual hexagonal boundary from the vertex of \(+1\); its voltage is trivial. This gives literal homomorphisms on the actual topological group \(\pi_1(P_*)\):
\[
      R\longmapsto(a^{-1},b^{-1}),\quad
      S\longmapsto(c,b),\quad
      T\longmapsto(a^{-1},b^{-1}f^{-1}b).
\]
The negative mates have their inverse images. In particular \(c=RST R^{-1}S^{-1}T^{-1}\in K_P\) by direct multiplication, with nontrivial free cyclic word.

Actual reduced cyclic word length at most seven in this rose gives only that nontrivial coinverse class in the kernel. Indeed the two abelianized coordinates force the signed total of each of \(R,S,T\) to vanish: first use the independent second-factor \(f\)-coordinate to see that \(T\) has total zero; then the first factor gives both other totals zero. Each two-letter subgroup already injects in one trigger factor (first for \(R,S\) or \(S,T\), second for \(R,T\)), by noncommutation of the named images in a free group. Thus any such nonempty kernel word must have length six, with each letter once in each sign. The two \(S\)-visits must split the remaining four visits into two pairs, each with an \(R,T\) of opposite signs: otherwise the independent \(c\)-letters cannot cancel in the first factor. Likewise the two \(T\)-visits split the \(R,S\) visits into two pairs of equal sign, by cancellation of the independent \(f\)-letters in the second factor with \(R=b^{-1}\), \(S=b\), \(T=b^{-1}f^{-1}b\). A zero-length interval would immediately backtrack, and having two visits of the same letter in one interval of length two would also backtrack. Hence the \(S\)- and \(T\)-visit pairs both occupy antipodal positions; so do the \(R\)-visits. Starting at \(R\), the two orders of \(S,T\) give respectively \(RST R^{-1}S^{-1}T^{-1}\) and \(RT^{-1}S^{-1}R^{-1}TS\), which are inverses up to rotation. Every other nontrivial cyclic kernel class thus has rose length at least eight.

## 3. A globally valid relative metric rose lower bound

Extend each quad by its two adjoining collar strips. More explicitly, cut each of the two Fermi annuli by the three \(r\)-segments over the polygon vertices. The six resulting strips each adjoin one of the six even sides. Each enlarged quad \(Q'\) is a topological disk (one original disk plus two disks along its distinct opposite exterior sides). Its two gates consist of a length-\(h\) odd side together with the two Fermi normal segments at its endpoints. The gates on any one \(Q'\) are disjoint arcs; the union of all gates is carried by the central hexagon plus six normal spokes, a compact contractible set. Adjacent enlarged quads meet only within this central set (possibly along a spoke). The two remaining sides of each \(Q'\) are actual geodesic-boundary segments of \(P_*\).

A shortest path in \(Q'\) from one gate to the other has length \(\ge t-2(h+r_0)\). For any such path, develop the simply connected \(Q'\) into \(\mathbf H^2\) and compare its endpoints to the two endpoints of the same literal \(t\)-edge. The latter have hyperbolic distance \(t\); within each gate the distance to the designated vertex is at most \(h+r_0\). Local development preserves path length; global injectivity is not needed for this lower bound.

For \(t>2(h+r_0)\), put \(\lambda=t-2(h+r_0)\). On each enlarged quad use \(p\mapsto\min\{\lambda,d_{Q'}(p,G_0)\}\) to map to one rose edge of length \(\lambda\) whose interval endpoints are identified at the rose vertex. Its initial gate maps to \(0\), its opposite gate to \(\lambda\), and the rest of the central set maps to the same rose vertex. The maps are 1-Lipschitz for the intrinsic local pieces and piecewise length metrics. They glue to a 1-Lipschitz map on the entire \(P_*\): split any rectifiable path at the central gates, apply the path-length inequality to each component in an enlarged quad and use the constant map on the remaining central set. Equivalently \(P_*\) is the metric gluing of these actual compact disks and the central set with their intrinsic lengths, checked in the local smooth collar and corner charts. The induced map on \(\pi_1\) is the indicated marking: collapsing the contractible central set yields three disks attached at their two disjoint gates collapsed to the common vertex; each contributes one circle up to deformation, and the map winds once across each of them. The classes of the chosen \(t\)-edges \(e_2,e_4,e_6\) explicitly map to the respective positive round trips.

As \(x\uparrow1/3\), one has \(t\to\infty\); \(h\) is bounded, and \(r_0\) is bounded since
\[
 \cosh^2r_0=\frac{\cosh^2(t/2)-1}{\cosh^2(t/2)\cos^2(q/2)-1}
       \longrightarrow \frac{1}{\cos^2(\tfrac12\arccos(1/3))}.
\]
Consequently for all sufficiently large \(t\),
\[
            8\lambda=8(t-2(h+r_0))>6(t+h)=L .
\]
The 1-Lipschitz actual rose metric lower bound gives length at least \(8\lambda\) for every nontrivial class of \(K_P\) other than the class of \(c\) and its inverse. For those two, the actual closed geodesic \(c\) minimizes length in its free homotopy class by its lift to the hyperbolic axis (or the closed-surface embedding with essential boundaries). Hence this family really realizes the relative \(K_P\)-systole, not merely the combinatorial or geometric shape.

In particular any exclusion of this residual using its native carrier alone must use a condition beyond the relative length minimality and marked ribbon just verified; ambient strong irreducibility, onto registration and competing routes through the genuine exterior are not supplied here.
