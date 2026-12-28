# Every actual connected marked bridge-shadow Gauss chart with at least eight designated crossings has more than three times its bridge number crossings

**R671 — exact connected half-budget equality veto by a locked length-three path or separated actual triangles.** Retain the genuine marked bridge-shadow data of the general actual rank theorem @05:36:50.766371Z and the component-radical theorem @05:45:03.329514Z: one literal lower knot in the known sphere, a genuine \(b\)-bridge sphere and two actual disjoint same-bank shadow systems, the true alternating cyclic order of their \(n=2b\) shadows, at least one ordinary crossing on every consecutive shadow pair, and a connected full ordinary Gauss interlacement graph. Assume \(n\ge8\). Let \(c\) be the actual crossing count and \(k=c-n\) the extra count relative to the true \(n\) designated crossings.

Then
\[
                            \boxed{\quad k\ge b+1,\qquad c\ge 3b+1.\quad}     \tag{1}
\]
For example a genuine connected branch of such a five-bridge chart has \(c\ge16\) by this entirely analytic actual lower-shadow restriction. The theorem applies at any actual finite crossing count and requires no upper sheet coloring, no signed Lagrangian rank, neither simple connectivity nor a ramified disk, no slit-graph bridgelessness, and no computational enumeration. It makes no assertion that the connected branch must occur or that a hypothetical source can be represented by a bounded-bridge chart.

## 1. Exact equality forces only paths of length one or three

The general component-radical theorem @05:45:03.329514Z proves \(k\ge n/2=b\). Suppose contrariwise \(k=b\).

Use the actual designated cyclic graph \(D\) and the actual binary extra-neighbor array \(A\in M_{n,k}(\mathbb F_2)\) with Gram matrix \(G=AA^{\mathsf T}\) as in those two predecessors. If \(D\) is the full \(n\)-cycle, each actual designated row has even weight: its true total degree in the full ordinary graph is even, and its actual designated degree is two. Equivalently each diagonal entry of \(G\) is zero. Consequently their actual span \(W\subset\mathbb F_2^k\) lies in the even-coordinate-sum hyperplane. This has codimension one since \(k=b>0\), and \(\operatorname{rank}G\le \dim W\le k-1\). The cyclic banded-Gram recurrence of @05:36:50.766371Z for the actual full \(n\)-cycle gives \(\operatorname{rank}G\ge n-4\) for \(n\ge6\). Thus here \(k\ge n-3>n/2=b\) for all \(n\ge8\), contradiction. This parity argument includes the equality \(n=8\), which the rank bound \(n-4\) alone would not veto.

Otherwise \(D\) consists of proper paths and isolated vertices. Its genuine component-radical bound @05:45:03.329514Z states
\[
                        k\ge R-r_{\ge3}+i.
\tag{2}
\]
Here \(R\) is the number of designated cycle edges present, \(i\) the number of isolated designated vertices, and \(r_{\ge3}\) the number of genuine paths of length at least three edges. The right side contributed one per isolate, one per length-one path, two per length-two path, and \(\ell-1\) per path of length \(\ell\ge3\). Each component contribution is at least half of its number of vertices, with equality only for a path of length one or length three. More explicitly, twice the contribution minus its vertex count is one for an isolate, zero for a length-one path, one for length two, zero for length three, and \(\ell-3>0\) for every longer path. Because there are \(n\) designated vertices altogether and \(k=n/2\), (2) forces equality in every component. Hence there are no isolated vertices and all components are actual paths of precisely length one or length three.

Let \(r_1,r_3\) count those two true path types. Their total number of vertices is \(n=2r_1+4r_3\), so \(k=r_1+2r_3\). The actual ordinary Gauss parity gives \(G\) block diagonal on the components of \(D\). Its previous basic block-rank bounds from @05:36:50.766371Z are one per length-one path and two per length-three path. Consequently
\[
                     \operatorname{rank}G\ge r_1+2r_3=k .
\]
The factorization through the \(k\) ordinary extra coordinates gives the reverse inequality, so \(G\) has rank \(k\), the actual row space \(W\) of \(A\) is the whole \(\mathbb F_2^k\), and every component block attains its separate lower rank bound.

We record an exact consequence used below. For any actual component \(C\), let \(V_C\) be the span of its actual \(A\)-rows in the standard dot space. Distinct \(V_C\)'s are orthogonal by the full Gram block diagonal property. Their sum is \(W=\mathbb F_2^k\). If a vector in \(V_C\) were orthogonal to \(V_C\), it would also be orthogonal to all other components, hence orthogonal to the whole \(W\) and zero. Thus the restricted form on \(V_C\) is nondegenerate. Its rank equals the rank of that component's \(G\)-block because the row generator map onto \(V_C\) is surjective, by the same exact pullback dimension argument as in @05:36:50.766371Z. Therefore \(V_C\) has dimension one for all the actual one-edge paths and dimension two for all the actual three-edge paths. This is a conclusion about the genuine rows in the true extra-crossing coordinate space; it would not follow merely from a minimum possible formal Gram completion without the established complete rank equality.

## 2. A genuine three-edge path at this equality is locked by its actual endpoint and interior rows

Suppose there is an actual three-edge path \(C\), order its four designated vertices linearly \(j,j+1,j+2,j+3\) along their actual path in the genuine cyclic shadow indexing. Write their actual row vectors \(u_0,u_1,u_2,u_3\in\mathbb F_2^k\). The actual Gram constraints of @05:36:50.766371Z specify:
- the endpoint rows \(u_0,u_3\) have square one and are mutually orthogonal (distance three along this proper path);
- the interior rows have square zero;
- \(u_1\cdot u_3=1\) and \(u_2\cdot u_0=1\), because those are exactly the genuine distance-two pairs sharing one designated neighbor.

The two endpoint rows are independent since they are orthogonal of norm one in the binary form. Hence they are a basis of the already proved two-dimensional \(V_C\), with dot matrix the two-dimensional identity. Write \(u_1=\alpha u_0+\beta u_3\). Its dot pairing with \(u_3\) gives \(\beta=1\). Its square gives \(\alpha+\beta=0\) because all scalars lie in \(\mathbb F_2\). Thus \(\alpha=1\), and the same calculation for \(u_2\) with its dot pairing with \(u_0\) gives
\[
                         u_1=u_2=u_0+u_3 .
\tag{3}
\]
This equality holds in the actual row-coordinate space, not just modulo a radical: the genuine component row space is nondegenerate of dimension two by §1.

At any actual extra crossing which has a designated neighbor in this \(C\), call its two endpoint row coordinate values \((a,b)\in\mathbb F_2^2\). By (3) its local designated neighbor mask on this path is exactly \((a,a+b,a+b,b)\). Nonzero possibilities are precisely
\[
                            (1,1,1,0),\qquad (0,1,1,1),\qquad (1,0,0,1).
\tag{4}
\]
A single genuine extra visit contributes a short-interval membership of size at most two, and if size two its two designated indices are joined adjacent vertices in \(D\), by the exact actual three-slot membership theorem §1 of @05:36:50.766371Z. Each visit is consequently contained within at most one designated graph component. The first two masks in (4) have three entries, so cannot arise from one visit. The last mask consists of the two path endpoints at distance three, not joined adjacent, so also cannot arise from one visit. As the two true visit memberships are disjoint by the genuine shortest-choice designation, every extra with any neighbor in this \(C\) has **both actual visits** in its short-interval union \(I_C\).

This union is a genuine connected closed proper arc of the actual parameter circle: actual short intervals for consecutive designated labels overlap exactly when the common genuine shadow's two designated visits are reversed, the actual \(D\)-edge, and distinct component unions are completely disjoint even at endpoints (all such endpoints are distinct actual parameters). Within a component they overlap successively along its true path. The same argument was proved explicitly in @05:42:11.548459Z §3 for a length-two path, and applies here without change of its actual interval geometry. Properness here follows since this designated component has four vertices while \(n\ge8\). All constituent designated intervals lie in this one arc, each designated label of \(C\) having both visits in it. Every other designated crossing has both outside. Every actual extra label not touching \(C\) also has both visits outside: any actual visit within \(I_C\) lies strictly inside one of its marked short intervals (it is not a designated endpoint) and gives genuine nonzero membership, which cannot disappear by parity cancellation because the two visit memberships are disjoint.

Thus every actual designated label in this \(C\), and every genuine extra label touching \(C\), has both visits in that one actual arc; every other label has both visits outside it. No ordinary chord between these two actual label sets can interlace, by the genuine cyclic order. The actual full graph would be disconnected because there are designated vertices outside \(C\). This contradiction rules out every three-edge path in the equality case.

## 3. One-edge component rank equality forces separated actual triangles

The remaining equality case has only true one-edge designated path components, exactly \(r_1=k=n/2\) of them. By §1 each has one-dimensional actual row span, and its two endpoint rows both have square one. Therefore the two genuine endpoint rows in each pair are equal and nonzero. From each such component take that same true row once, and form the square \(k\times k\) binary matrix \(B\), with components indexing rows and all actual distinct extra-crossing labels indexing its columns. The actual cross-component Gram entries vanish, and each selected row has square one. Hence
\[
                              BB^{\mathsf T}=I_k.
\]
The matrix is square, so \(B\) is invertible and also \(B^{\mathsf T}B=I_k\). Consequently every column has odd weight. On the other hand each actual extra has just two genuine visits, each contributing membership to at most one true \(D\)-component, so its actual column in \(B\) has weight at most two. Therefore every column has weight exactly one. Invertibility then implies that no two of these unit columns are equal. Thus \(B\) is a permutation matrix: there is literally one assigned extra crossing per designated path, and each actual assigned extra touches only that pair of designated vertices. Since its two true rows are equal, it interlaces both designated labels of the pair. No existence of a new freely selected column or a loss of actual crossing multiplicity is used.

It follows that within the full actual ordinary interlacement graph each assigned extra \(y_C\) and its actual pair \(C=\{x_C,x'_C\}\) form a triangle; each of the designated vertices has exactly the two true neighbors in that triangle, since there are no other designated edges and \(B\) is a permutation. An apparent remaining possibility is that some of the assigned genuine extra crossings from different triangle groups also interlace each other. Rule this out by the full actual Gauss common-neighbor parity, rather than by an assumption on the positions of membership-zero visits.

Take any distinct components \(C,C'\) and their assigned extras \(y_C,y_{C'}\). The chosen actual designated vertex \(x_C\) is not adjacent to \(y_{C'}\). Its entire actual neighbor set is \(\{x'_C,y_C\}\). The label \(x'_C\) is also not adjacent to \(y_{C'}\) because the latter has exactly the two designated neighbors in \(C'\). Hence if the two assigned extras interlaced, the genuine noninterlacing pair \(x_C,y_{C'}\) would have precisely one common neighbor, namely \(y_C\). But the actual sphere parity from @05:36:50.766371Z demands an even number of common neighbors for every noninterlacing pair (proved by the genuine two disjoint parameter return curves' mod-two intersections). This is impossible. Thus no actual extra-extra edges join different triangle groups.

There are exactly \(k=n/2\ge4\) such genuine triangles, and all ordinary labels belong to them. The full actual interlacement graph would be disconnected. This last contradiction eliminates the length-one-only equality as well. Therefore \(k>n/2=b\), and since \(k\) is an integer, (1) follows.

The conclusion assumes the given actual connected ordinary Gauss graph and at least one actual crossing of each adjacent shadow pair. It does not infer that arbitrary small crossing diagrams are connected, that chart stabilization is automatic in the absence of these guards, or that arbitrary sources have a presentation of this size. \(\square\)
