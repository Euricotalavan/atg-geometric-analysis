# Normalized actual threefold covers of the known sphere can force unbounded ramified-disk pseudobranch contacts

**R574 — a genuine contact obstruction, not just bridge complexity.** In the actual normalized simple degree-three family of [odd-\(r\) regular-closure examples](poincare-r03-normalized-simple-threefold-covers-of-the-known-sphere-can-have-regular-closures-with-unbounded-mod-five-homology.md), specialize to \(r=4n+1\), \(n\ge1\). Write \(B_r\) for the disk-bounding actual ramified preimage in the known irregular sphere \(Q_r\), \(J_r\) for its actual unramified pseudobranch knot, and \(M_r\) for the genuine degree-six regular closure. Every actual embedded spanning disk \(D\) for \(B_r\), made transverse to \(J_r\), has an even number \(a\) of actual contacts satisfying
\[
             a\ge4,\qquad a\ge\frac n3-\frac12=\frac{r-7}{12}.
\]
In particular the **minimum** possible number of contacts tends to infinity in this actual family, despite the Hilden–Montesinos–Thickstun disk normalization. The result concerns the actual supplied covering diagrams (and their simultaneous isotopies), not the possibility of replacing them by different normalized coverings of the same source. Both the original irregular recipient and its downstairs manifold in these examples are the independently known \(S^3\).

## 1. The actual inertia word in the hyperbolic base

Use the actual oriented Seifert base of \(M_r\) with cone orders \(5,\ldots,5\), marked in their cyclic order on the real equator. Its reflection is the genuine base reflection of the order-two deck involution in the normalized construction. Give this marked base an orbifold metric by doubling a convex regular hyperbolic \(r\)-gon of interior angles \(\pi/5\), identifying the marked cone points with the vertices in order, and the true equator with its doubled boundary. Such an \(r\)-gon exists since the angle sum \(r\pi/5<(r-2)\pi\); see [Davis, *The Geometry and Topology of Coxeter Groups*, §6.5, printed pp.85–87/physical pp.101–103](https://sites.math.washington.edu/~billey/classes/reflection.groups/references/DavisEntireBook.pdf#page=103). More particularly [the genuine polygon reflection theorem, his Theorem 6.4.3, printed pp.83–84/physical pp.99–100](https://sites.math.washington.edu/~billey/classes/reflection.groups/references/DavisEntireBook.pdf#page=99), supplies the actual reflection tessellation of \(\mathbb H^2\) by this Coxeter polygon. Its orientation-preserving subgroup \(\Gamma\) is the orbifold fundamental group of the actual doubled base.

Label successive positively oriented polygon sides \(e_1,\ldots,e_r\) and their geometric reflections \(s_1,\ldots,s_r\). Put \(a_i=s_is_{i+1}\) with cyclic indices; composition acts on points right-to-left. The actual orientation-preserving group has presentation
\[
      \Gamma=\langle a_1,\ldots,a_r\mid a_i^5=1,\ a_1\cdots a_r=1\rangle .
\]
For an explicit group check, take \(b_i=s_1s_i\), \(b_1=1\). Schreier rewriting of the reflection presentation gives precisely the adjacent relations \((b_i^{-1}b_{i+1})^5=1\), since the relations conjugated by \(s_1\) are their inverse conjugates, and \(b_{r+1}=1\); the squared reflection relations contribute no further relations. Substituting \(a_i=b_i^{-1}b_{i+1}\) gives the displayed presentation. Equivalently these are the usual ordered cone generators of the doubled polygon. The genuine Seifert projection gives an actual group quotient \(\pi_1M_r\to\Gamma\), killing its real regular fibre. It also computes projected paths through an exceptional fibre in their disk uniformizing charts: the actual local base map on a local section of the solid torus is \(z\mapsto z^5\).

We now compute the actual inertia loop in that quotient, rather than substituting an abstract loop near the cone centres. Let \(F_1\) be the original conjugation-fixed circle in \(M_r\). In the real product \(P_r\times S^1\) it consists of the equatorial arcs at phases \(v=0,1/2\). In the \(i\)-th genuine attached solid torus its pieces are the two real diameters \(z\in[-1,1]\) at core phases \(\varphi=0,1/2\). With the real gluing matrices of the odd-\(r\) construction, their boundary coordinates are
\[
 (u,v)=(5\theta\pm6\varphi,\ \pm\theta+\varphi)\pmod1 ,
 \qquad \theta=0,1/2 .
\]
Thus each diameter joins the two opposite equatorial endpoints \(u=0,1/2\), **switching** \(v=0\) and \(v=1/2\). For odd \(r\) the resulting curve is one circle going twice around the actual equator, in the same direction on each circuit. Orient it positively in that direction. At each exceptional fibre the actual diameter passes straight through \(z=0\) in its local disk section, not back along the same ray. The order-five projection takes its opposite real rays to opposite real rays of the underlying equator. This describes the actual projected orbifold path through the centre, including its local chart lift. Under the indicated marked doubled hyperbolic metric the equator lifts locally to the mirrors of the polygon, and this diameter continues straight along that mirror: in an equivariant order-five chart the real line is the fixed line of a lifted reflection, and these fixed lines are precisely geodesics in the hyperbolic uniformization. No crossing path around a cone or arbitrary choice of cone power is being substituted.

Start on \(e_1\) going positively around the polygon. At its next vertex the positive outgoing ray of \(e_2\) makes a left turn \(4\pi/5\) from straight continuation. The isometry \(a_1=s_1s_2\) rotates by \(2\pi/5\) (since reflection in the incoming supporting line followed on the right by reflection in the outgoing supporting line has angle \(-8\pi/5\equiv2\pi/5\)). Accordingly \(a_1^3\) takes that positive outgoing ray to the straight forward ray: \(4\pi/5+6\pi/5=2\pi\). The real local continuation through the cone therefore takes the next side to \(a_1^3 e_2\), not a backtracking ray. Iterate this same calculation in the successively transported polygon. One complete circuit of the equator lifts from the starting point on \(e_1\) to the corresponding point on \(u e_1\), with
\[
                              u=a_1^3a_2^3\cdots a_r^3.
\]
That element preserves the directed mirror and translates along it by the sum of the positive side lengths. The second circuit continues from the translated polygon. Hence the actual \(F_1\) represents the class of \(u^2\) in \(\Gamma\), up to the simultaneous inverse convention for orienting the paths. The actual other inertia loops \(F_2,F_3\) are the two order-three deck translates of \(F_1\); their orientations are the transported orientation, and the actual deck translation is in the Seifert fibre direction. It acts identically on the base. All three oriented loops consequently have exactly the same projected conjugacy class. The real transposition \(\tau\) takes \(F_2\) to \(F_3\), preserves their equator orientation because its base reflection fixes the equator pointwise, and their images in \(Q_r=M_r/\langle\tau\rangle\) are the genuinely degree-one lifts of the same actual \(B_r\) with consistent orientation.

## 2. A finite-word test on an actual quotient of the base group

Write \(G=C_5*C_5=\langle x,y\mid x^5=y^5=1\rangle\). In the actual marked \(r=4n+1\) base presentation, assign the generators of each consecutive block of four by
\[
                  (a_{4j+1},a_{4j+2},a_{4j+3},a_{4j+4})
                       \longmapsto (x,y,x^{-1},xy^{-1}x^{-1})
                  \quad (0\le j<n)
\]
and send \(a_r\) to \(1\). All these images obey their order-dividing-five relation. Each block product is one, so the actual presentation defines a homomorphism onto \(G\). In this map the cubed block product is
\[
              x^3y^3x^{-3}(xy^{-3}x^{-1})
                   =x^3y^3x^{-2}y^{-3}x^{-1}
                   =xwx^{-1},\qquad
             w=x^2y^3x^{-2}y^{-3}.
\]
Thus \(u\mapsto xw^nx^{-1}\) and the actual three oriented inertia loops all map to conjugates of \(w^{2n}\) in the composite actual group quotient \(\pi_1 M_r\to\Gamma\to G\).

For a reduced syllable word in \(G\) define
\[
 q(g)=\#\bigl((x^2,y^3)\text{ successive syllables in }g\bigr)
      -\#\bigl((y^{-3},x^{-2})\text{ successive syllables in }g\bigr).
\]
This uses ordinary free-product normal form with single nonzero syllables in each cyclic factor, and no cyclic wrap at the ends. Then \(q(g^{-1})=-q(g)\). Its multiplication defect is at most \(d=6\):
write two reduced factors as \(U A\) and \(A^{-1}V\), with \(A\) the maximal canceled terminal word, so contributions of \(A\) and \(A^{-1}\) cancel exactly; deleting the two adjacent junction contributions changes the total by at most two. If remaining \(U,V\) concatenate without a syllable merge, at most one new adjacent pair is introduced. If their last and first syllables belong to the same factor, maximality of the canceled word ensures their product is a single nonidentity syllable. Merging changes at most the two adjacency contributions within \(U,V\) at that position to at most two new contributions; each has absolute value at most one. This gives
\[
                         |q(gh)-q(g)-q(h)|\le6
\]
in every case, including empty words. Consequently conjugation changes \(q(g)\) by at most \(2d\), since the contributions of the conjugator and its inverse cancel. For a product of \(k\) commutators its absolute value is at most \(4dk\): a single commutator has absolute value at most \(3d\), by the inverse rule and three multiplication defects; combining \(k\) such terms costs at most \(k-1\) further defects (and the empty product has value zero).

The word \(w\) is cyclically reduced, and \(q(w^m)=m\) for every positive \(m\). Indeed it has exactly one positive adjacent pair per four syllables, no negative one, and the concatenation junction from \(y^{-3}\) to \(x^2\) is neither pair. Further, \(w^m\) cannot be conjugate to its inverse: the cyclic count obtained by also counting the end-to-start pair is \(m\) on this reduced cyclic word and \(-m\) on its inverse, and all cyclic permutations preserve that cyclic count. The free-product cyclically reduced conjugacy criterion for words of length at least two would require one cyclic permutation, impossible. This elementary finite-word test uses neither a metric recognition of \(M_r\) nor an assumption that the lifted spanning surface minimizes genus.

## 3. Apply the register to every actual spanning disk

Take any actual disk \(D\) with boundary \(B_r\) and interior transverse to \(J_r\), and lift it along the genuine quotient \(M_r\to Q_r\), which branches over \(J_r\), not \(B_r\). As in the [actual signed disk-annulus lift theorem, §1](poincare-r03-an-actual-simple-threefold-cover-with-hyperbolic-regular-closure-forces-at-least-four-pseudobranch-disk-contacts.md#1-the-real-signed-annulus-from-a-two-contact-disk), its two boundary components are exactly \(F_2,F_3\) of degree one. The boundary monodromy is trivial, so the contact count \(a\) is even. At \(a=0\) the lift is two disks, contradicting the just-proved nonidentity image of each boundary. At \(a>0\) the lift is connected, orientable, and has Euler characteristic \(2-a\), hence genus \(g=(a-2)/2\). Orient the actual \(D\) so that the two induced lifted boundary orientations agree with the chosen positive marks on \(F_2,F_3\). Both induced orientations map with degree \(+1\) onto the same oriented \(B_r\); they therefore give the same oriented conjugacy class in the base calculation, not opposite choices.

Include this true embedded lifted surface into \(M_r\), compose its induced group map with the quotient in §2, and take its two induced oriented boundary elements \(c_1,c_2\) based by paths in the surface. Each image is a conjugate of \(w^{2n}\) in \(G\). In the surface group their product is a product of \(g\) commutators or the inverse of such a product, by the standard oriented genus-\(g\) two-boundary presentation (choose the corresponding base paths). Therefore the elementary test gives
\[
          4n-5d
          \ \le\ q(c_1c_2)
          \ \le\ |q(c_1c_2)|
          \ \le\ 4dg .
\]
For the first inequality, each boundary differs in test value from \(2n\) by at most \(2d\), and their multiplication costs at most \(d\); the last is the actual surface relation. Taking \(d=6\) gives \(g\ge n/6-5/4\), hence
\[
                          a=2g+2\ge n/3-1/2 .
\]
If \(a=2\), the lift would be an actual annulus, making its two induced oriented boundary images conjugate to each other's inverses. This is impossible by the cyclic-word test for \(w^{2n}\), proving \(a\ge4\) throughout this subfamily. All arguments apply to every actual transverse spanning disk, so none can evade these bounds by choosing a different spanning disk within the supplied normalized cover. Together with the independently established existence of a genuine spanning disk for each \(B_r\), this proves the asserted unbounded minimum contact number. It imposes no bound or classification on all alternative coverings of \(Q_r\) (which is always the known sphere). \(\square\)
