# An actual planar nonintegral torus-knot arithmetic row is already a genuine sphere filling

Supply the [actual nonprimitive coherent planar annular cut](poincare-r03-an-actual-nonprimitive-coherent-planar-cut-has-a-marked-fibre-genus-and-a-strict-finite-filling-screen.md), with its true \(p\) spanning crossings, smaller physical block \(k\ge2\), actual successor \(r\), actual lens slope \(f\), and an actual primitive degree-one slope \(\xi\) of distance \(v=\Delta(f,\xi)\ge2\). This includes the actual irreducible handlebody-plus-2-handle model, its genuine injected sole boundary torus, and its marked consecutive-block relator, not merely a candidate abstract group.

Then the following elementary integer condition is **sufficient** for the actual \(\xi\)-filling to be the known sphere:
\[
 \boxed{\quad p=vkb+\delta,\qquad b\ge2,\quad \gcd(k,b)=1,\quad \delta\in\{1,-1\}.\quad}
\]
Together with the [actual nonintegral necessary sphere screen](poincare-r03-a-genuine-nonintegral-planar-sphere-filling-forces-its-marked-track-size-to-be-a-torus-knot-order.md), this is an exact test for an \(SU(2)\)-cyclic filling at each supplied actual degree-one slope of distance at least two. The actual exterior in the passing case admits a genuine Seifert structure over a disk with cone orders \(k,b\), and the actual \(\xi\)-core in the known sphere is a torus knot of those orders. Neither a nonwrap hypothesis nor a further Alexander or Casson test is needed for sufficiency. In fact the sufficiency proof below works also at \(v=1\) when this displayed arithmetic happens to hold, but the converse at distance one is not asserted here.

## 1. The actual relator becomes a torus-knot amalgam

The genuine two-track basis of the old annular handlebody is \(x,f\). The actual attaching relation passes through \(p\) positive \(x\)'s and adds one \(f\) exactly at the marked positions
\[
                     A=r^{-1}\{0,\ldots,k-1\}\subset\mathbb Z/p .
\]
This is the literal cyclic relation from the marked planar fibre theorem, obtained from the actual coherent two physical blocks and genuine successor. Its primitive degree map has \(\phi(x)=k,\ \phi(f)=-p\). The true degree-one section equation from that same theorem gives \(r\equiv\pm vk^2\pmod p\). By \(vkb\equiv-\delta\), cancellation of units yields
\[
                            k r^{-1}\equiv\pm b\pmod p .
\]
To compute the cyclic relator one may take the plus sign without losing the absolute original degree of \(x\): changing the sign of the inverse successor replaces \(A\) by \(-A\), reversing the cyclic sequence of gaps between the occurrences of \(f\). In the cyclic relator grouped into words \(x^d f\) this reversal is induced by applying the free automorphism \(x\mapsto x^{-1}, f\mapsto f^{-1}\), then inverting the relator and cyclically rotating the initial \(f\) to the end. This is only an explicit algebraic change to the genuine presentation; no claim is made that the peripheral curves are unchanged pointwise. The absolute homological degree of the resulting \(x\) is still \(k\).

Thus write the positive representative \(q\in(0,p)\) with \(kq\equiv b\), and write \(kq=b+tp\). Here \(1\le t\le k-1\): the bounds follow from \(0<q<p,\ 0<b<p\), and \(t=0\) would imply \(k\mid b\). Moreover \(t\) is a unit modulo \(k\) since \(p\equiv\delta\pmod k\) and \(t\delta\equiv-b\). Put \(c=t^{-1}\pmod k\) with \(1\le c\le k-1\). For \(m=0,\ldots,k-1\), let \(\ell_m\) be the representative of \(cm\) in \(\{0,\ldots,k-1\}\); set \(\ell_k=0\).

The actual marked \(k\) occurrences in increasing cyclic position, starting at zero, have addresses
\[
                  A_m=\frac{mp+b\ell_m}{k}\quad (0\le m<k),
                  \qquad A_k=p .
\]
Indeed for \(0\le l<k\), writing \(lt=kn+m\) with \(0\le m<k\) gives \(lq\equiv(mp+lb)/k\pmod p\). These fractions are actual integers in \([0,p)\), ordered in increasing \(m\): \(p>(k-1)b\) follows from \(p=vkb\pm1,\ b\ge2\), so the perturbation \(lb\) cannot move an address past the next multiple of \(p\) even at the endpoint. Their consecutive cyclic gaps are therefore
\[
 d_m=A_{m+1}-A_m=\frac{p+b(\ell_{m+1}-\ell_m)}k
      =D-b+b e_m,\quad D=(p+bc)/k ,
\]
where \(e_m=1-[\lfloor(m+1)c/k\rfloor-\lfloor mc/k\rfloor]\) and \(D-b=(p-b(k-c))/k\) is a positive integer. Thus the actual \(p\)-track relator, up to cyclic starting point, is \(\prod_m x^{d_m}f\).

Make the genuine free basis change \(w=x^{D-b}f\) in the old free group and use the auxiliary symbol \(X=x^b\). The actual relator is
\[
 R(X,w)=\prod_{m=0}^{k-1} X^{e_m} w,\qquad
 e_m=\left\lceil\frac{(m+1)(k-c)}{k}\right\rceil-
                \left\lceil\frac{m(k-c)}{k}\right\rceil .
\]
This word is primitive in the auxiliary free group on \(X,w\). Here is an elementary geometric proof of the needed Christoffel property, independent of a primitive-word classification. On a once-punctured torus obtained from a square torus with a small disk about the grid vertex removed, take a straight primitive curve of vector \((k-c,k)\) shifted generically in the horizontal coordinate by \(1-\varepsilon\), where \(0<\varepsilon<1/k\). Choose the deleted disk small enough to be disjoint from that curve. As the curve passes between successive horizontal grid crossings, its vertical-grid crossing count is exactly the indicated ceiling difference, because \(\lfloor m(k-c)/k+1-\varepsilon\rfloor=\lceil m(k-c)/k\rceil\). Reading the two oriented side-pair generators therefore gives the cyclic word \(R\) (up to cyclic conjugacy). The actual auxiliary curve is simple and nonseparating since \(\gcd(k-c,k)=\gcd(c,k)=1\). A second primitive slope intersecting it once provides a free basis, by the once-punctured torus's cut into a disk along that pair. This proves primitivity of the word, not a geometric identification between that auxiliary torus and the old actual boundary.

Consequently \(\langle X,w\mid R(X,w)\rangle\) is infinite cyclic. In it \(X\) maps to a generator's \(k\)-th power up to sign: its abelianization is the primitive relation \((k-c)[X]+k[w]=0\). Orient its generator \(y\) accordingly. Introducing \(X=x^b\) and eliminating the primitive relator gives the actual group
\[
 \pi_1(S)=\langle x,w\mid R(x^b,w)\rangle
       \ \cong\ \langle x\rangle*_{x^b=y^k}\langle y\rangle .
\]
This is an actual Tietze/amalgam computation: one may first introduce \(X\), impose \(X=x^b\), then eliminate \(R\) in the auxiliary primitive basis. Both maps from the identified infinite cyclic subgroup are injective. The element \(z=x^b=y^k\) is central and has infinite order (its degree in the actual \(H_1(S)=\mathbb Z\) is \(\pm kb\)). The quotient by its subgroup is \(C_b*C_k\), with trivial centre by the free-product normal form. Hence the entire centre is precisely \(\langle z\rangle\).

## 2. The actual central fibre and the true \(\xi\)-fill

This is where the supplied topology matters. The actual \(S\) is compact, orientable, irreducible, has \(H_1(S)=\mathbb Z\) infinite and a genuine injected sole torus boundary. Apply [Waldhausen, *Gruppen mit Zentrum und 3-dimensionale Mannigfaltigkeiten*, Satz 4.1, printed pp.512–513](https://www.sciencedirect.com/science/article/pii/0040938367900080/pdf#page=9), which expressly gives a Seifert manifold with orientable base under these actual hypotheses and nontrivial centre. The source also gives Lemma 3.2(3), printed p.512, identifying the centre with the genuine boundary fibre except for the solid torus and torus-times-interval, both excluded here by our nonabelian group. Thus in this actual Seifert structure the boundary regular fibre \(h\) is a primitive peripheral slope and represents \(z^{\pm1}\), with absolute degree \(kb\). This is a pre-Poincaré theorem for the known irreducible bounded manifold with infinite homology; there is no closed-manifold recognition from trivial group.

The genuine base is orientable with a single boundary circle. Its orbifold group is the quotient by the regular fibre, \(C_b*C_k\). An orientable base of genus \(u\) with one boundary and cone orders \(m_i\) has orbifold group \(F_{2u}*(*_i C_{m_i})\), by its actual cut into the cone disks and punctured base. Since the actual quotient has finite abelianization, \(u=0\). Its maximal nontrivial finite subgroups up to conjugacy are exactly the two cyclic factors of orders \(k,b\); this elementary free-product fact follows from the Bass–Serre tree normal form (a finite subgroup fixes a vertex and distinct factors give distinct orbits, with trivial edge stabilizers). Comparing to the base group's own free product shows there are exactly two genuine cones of those orders.

In the actual degree-one basis \((\mu,\lambda)\) of this boundary, take \(\mu=\xi\) oriented to have degree \(+1\), and the true primitive kernel \(\lambda\) oriented so \(f=p\mu+v\lambda\); choose the sign of \(h\) to have positive degree. Then \(h=kb\mu+s\lambda\) for an integer \(s\). The actual lens slope \(f\) is not the fibre because \(p=vkb\pm1\ne kb\) (including any optional \(v=1\) case). Attaching it extends the genuine Seifert structure with an additional core of order \(\Delta(f,h)\). If this positive integer were at least two, the actual filled lens group would surject onto the triangle group of orders \(k,b,\Delta(f,h)\), which is not cyclic. For completeness its usual reflection triangle of angles \(\pi/k,\pi/b,\pi/\Delta(f,h)\) lies in the corresponding spherical, Euclidean or hyperbolic plane; adjacent mirror products are the rotations about its three different vertices. The rotations of orders \(k,b\) cannot commute (at least one order exceeds two since these orders are coprime), giving a nonabelian triangle-group image. This contradicts the genuine cyclic lens group. Hence \(\Delta(f,h)=1\), exactly as in the ordinary Seifert filling model.

The real determinant now says \(|ps-vkb|=1\). Since \(vkb=p-\delta\), this is \(|p(s-1)+\delta|=1\); \(p\ge5\) forces \(s=1\). Hence the actual \(\xi\) is a regular-fibre-distance-one filling. The extended actual fibration has base sphere with the two remaining genuine cones of orders \(k,b\). A simple base circle separating them exhibits this actual filled manifold as two genuine fibred solid tori glued along their common torus, a genus-one lens model. Its integral first homology is zero by the supplied actual degree-one slope, so these solid-torus meridians intersect once. The elementary genus-one gluing (or cancellation of the real meridian disks) identifies the filled manifold as the known standard sphere. Finally the actual regular filling core \(\xi\) lies on that genuine genus-one torus after choosing its base circle through the core point, with winding \(k,b\). Thus it is the asserted actual torus knot in the now-known sphere.

This proves sufficiency for the literal marked chart and literal supplied slope. At distance at least two the necessary theorem gives exactly the same integer condition, with the smaller actual block pinned by the genuine dual marking; neither result supplies an arbitrary missing chart nor asserts any placement of the old restoring core.