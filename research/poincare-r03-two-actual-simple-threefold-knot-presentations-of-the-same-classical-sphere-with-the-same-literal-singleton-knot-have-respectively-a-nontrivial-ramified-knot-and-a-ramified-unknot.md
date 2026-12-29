# Two actual simple-threefold knot presentations of the same classical sphere with the same literal singleton knot have respectively a nontrivial ramified knot and a ramified unknot

**R717 constructive genuine known-sphere control.** There are two actual connected simple-threefold classical KNOT presentations of the SAME literal known \(Q\cong S^3\) with the SAME actual oriented singleton knot \(J\subset Q\). For the first, the genuine ramified knot is isotopic to this nontrivial \(J\) and their absolute linking is 6; for the second, the genuine ramified knot is an unknot and its absolute linking with that same J is 2. The two genuinely different presentations are obtained by changing the actual free \(C_3\) action on one fixed companion double \(W\to Q\) while keeping its reflection \(\tau\) and quotient fixed. Both quotients downstairs are actual known spheres and both branch sets downstairs are actual knots. We prove the unknot by a genuine two-crossing bridge diagram in the actual quotient balls, including the exact finite four-intersection calculation upstairs on the pillowcase cover.

This is a constructive example of a useful **stationary literal singleton knot** normalization, rather than a nontrivial element of the literal stationary-J boundary kernel (which is impossible in the supplied positive-genus setting of @04:51:24). It does NOT show that a given arbitrary IHS companion admits such actions, or that a given arbitrary positive-genus bridge pair admits a factorization, or that a hypothetical nonstandard source has a ramified unknot with small unsigned singleton intersections. All actual source identifications here are explicit known-ball constructions.

## 1. One fixed actual lens companion and two free cyclic actions

Use the oriented unit sphere in \(\mathbf C^2\) with its standard boundary orientation, and put
\[
 \gamma(z,w)=(e^{2\pi i/3}z,e^{2\pi i/3}w),\qquad
 \tau(z,w)=(\bar z,\bar w).
\]
The actual free scalar \(C_3=\langle\gamma\rangle\) quotient is the genuine lens space \(W=L(3,1)\) (given by this explicit quotient; no finite-group space recognition). The real involution \(\tau\) normalizes \(\langle\gamma\rangle\) by inversion and therefore descends to a genuine orientation-preserving involution of this SAME W. From now on keep the actual double quotient
\[
                     r:W\longrightarrow Q=W/\langle\tau\rangle
\tag{1}
\]
and its actual branch locus fixed.

For each \(q'\in\{1,4\}\) use the actual diagonal map
\[
 g_{q'}(z,w)=(e^{2\pi i/9}z,e^{2\pi i q'/9}w).
\]
It has order nine, and all its nontrivial powers act freely on the known sphere, since q' is coprime to nine and each point has at least one nonzero coordinate. Moreover \(g_{q'}^3=\gamma\) for BOTH choices, as \(q'\equiv1\bmod3\). Thus it descends to a genuine free order-three action on the fixed lens space W. Freeness on W follows directly: if a nontrivial coset power fixes some lens point, an actual \(g_{q'}^i\) with \(i=1,2\) on its representative equals \(\gamma^j=g_{q'}^{3j}\) there, giving a nontrivial power with actual fixed point upstairs, impossible. It is inverted by the same fixed \(\tau\). Hence \(\langle g_{q'},\tau\rangle\) on W is the genuine order-six dihedral group \(S_3\) with free index-two cyclic subgroup. Nontrivial stabilizers can only be reflection groups of order two, since two distinct reflections fixing the same point would imply a nontrivial cyclic fixed point. The quotient \(Y_{q'}=W/\langle g_{q'}\rangle\) is the actual diagonal lens \(L(9,q')\) of the stated sphere quotient, and its remaining reflection is again complex conjugation. The two actual degree-three maps
\[
       p_{q'}:Q\longrightarrow Y_{q'}/\langle\tau\rangle
\tag{2}
\]
are thus genuine simple-threefold branched covers, with the same fixed upper source Q. Smooth local normal disk models at a true reflection fixed point are the ordinary order-two rotation in its normal disk; thus these are simple branch loci, not abstract monodromies lacking local completion.

We verify that all lower and upper sphere claims are actual known-ball identifications. For any odd \(n\) and \(r_0\) coprime to n, the diagonal lens \(L(n,r_0)\) is the union of the true quotient two solid tori given by \(|z|\ge|w|\) and \(|w|\ge|z|\). For the former use longitude \(u=n\arg z\bmod2\pi\) and disk coordinate \(v=w e^{-i r_0\arg z}\); these are actual well-defined product coordinates (choosing an n-th root for \(z\) gives exactly equivalent lens points). For the latter use the interchanged coordinates with an inverse of \(r_0\) modulo n. Complex conjugation acts on either solid torus as \((u,v)\mapsto(-u,\bar v)\). Identify the actual disk factor with a rectangle \([-1,1]\times I\) under reflection in its first coordinate by a symmetric disk chart. The quotient is the double branched annulus-to-disk quotient in \((u,[-1,1])\), crossed with I. Its two real fixed product arcs are genuine trivial proper arcs, and its quotient is a genuine known ball. This is the usual explicit annulus involution \((u,x)\mapsto(-u,-x)\) with two fixed points and one disk quotient, not a recognition of an arbitrary involution. Consequently the double quotient of either lens is the actual union of two known balls glued along their true common pillowcase sphere, hence known \(S^3\) by the ordinary ball boundary extension. Apply with \(n=3,r_0=1\) to (1), and with \(n=9,r_0=q'\) to (2). One may use any orientation-consistent marked identification of each lower known sphere with the classical sphere.

## 2. Literal singleton knot and indicated ramified knots

Write \(C_0\) for the image in W of the actual oriented real unit circle
\[
              \ell(t)=(\cos t,\sin t)\subset S^3 .
\]
The fixed set of the actual lens involution is exactly \(C_0\): its inverse image upstairs is the union of the fixed circles of the order-two maps \(\gamma^j\tau\), which are distinct actual real-plane circles. Conjugation by \(\gamma\) adds twice the index j and is transitive because n=3 is odd. Distinct such fixed circles are disjoint because a product of two distinct reflections is a nontrivial actual free rotation. They project to one embedded circle, and each actual circle maps with degree one onto it. The same argument with n=9 applies to the actual lower \(\tau\) involutions on \(Y_{q'}\); hence the branch downstairs in both (2) is one knot.

The fixed \(J=r(C_0)\subset Q\) is a literal embedded knot, independent of \(q'\). It is nontrivial: its genuine connected double branched cover is the explicit \(W=L(3,1)\) with fundamental group \(C_3\), whereas the double branched cover of the classical unknot is the known sphere. This uses genuine known-sphere double covering of the unknot and the actual lens construction, not a converse classification of arbitrary knot doubles. (It is the familiar two-bridge determinant-three knot, but no identification as trefoil is needed.)

For each \(q'\), let \(C_1=g_{q'}C_0\) and \(C_2=g_{q'}^{-1}C_0\). The three genuine reflection axes are these circles, disjoint and transitively permuted by the free cyclic subgroup. The fixed \(\tau\) reflection interchanges \(C_1,C_2\) and fixes \(C_0\) pointwise. Thus \(r\) maps \(C_1\) and \(C_2\) each homeomorphically onto one true knot \(R_{q'}\subset Q\). Local inertia of the full S3 quotient and of its order-two intermediate subgroup shows exactly that \(R_{q'}\) is the moving ramified locus of \(p_{q'}\), and \(J\) its singleton locus: at C0 the order-two inertia is already the companion quotient group, making the induced upper-to-lower local degree one, whereas at C1 or C2 it is disjoint from that companion stabilizer, giving upper-to-lower local degree two. This also proves that the actual R,J axes are knots in both presentations, not separate local pieces.

Give C0 its real-circle orientation and transport it by \(g_{q'}\) to C1,C2. The fixed \(\tau\) interchanges those orientations consistently since \(\tau g_{q'}\tau=g_{q'}^{-1}\) and \(\tau\) fixes the real circle pointwise. Thus their images orient the literal R knot, and C0 orients the same J in both presentations. Absolute linking below is independent of reversing the common conventions.

For \(q'=1\) the circle \(C_1\) is a scalar phase rotation of C0, through angle \(2\pi/9\). Scalar phases \(\theta\) and \(\theta+\pi/3\) give the same underlying phase circle in W, since the real circle is invariant under \(-1\) and \(\gamma\) rotates by \(2\pi/3\). Thus its image equals the one at scalar phase \(-\pi/9\). Vary that phase through \((-\,\pi/6,0)\) to a small negative angle. These actual embedded phase circles in W are disjoint from their \(\tau\)-images (equality would require \(2\theta\in(\pi/3)\mathbf Z\)) and individually project injectively via r. In genuine small normal coordinates near the actual real fixed circle C0, a small nonzero scalar phase gives a normal push-off along the nonzero normal field \(i(\cos t,\sin t)\), which is carried consistently through the actual quotient. Its image in the local degree-two normal ramification chart of r is an ordinary nearby parallel of J. It is therefore isotopic in Q to J. The actual phase family just constructed shows \(R_1\) isotopic to this nontrivial J.

## 3. Exact oriented linking calculation

The fixed lens W is a rational homology sphere. Let \(L_{q'}=\operatorname{lk}_W(C_0,C_1)\) in the just indicated orientations. In the genuine unbranched scalar cover \(\pi:S^3\to W\), a chosen \(\ell\) maps degree one to C0 and the full actual inverse of C1 is the three circles \(g_{q'}\gamma^k\ell,\ k=0,1,2\), with consistent transported orientations. The true rational covering linking relation gives
\[
 L_{q'}=\sum_{k=0}^2
        \operatorname{lk}_{S^3}(\ell,g_{q'}\gamma^k\ell).
\tag{3}
\]
For example, choose a rational bounding 2-chain of C1 in W, transfer the chain by the unbranched cover (with all actual lifts), and intersect the true chosen degree-one lift of C0; local signs are preserved and the intersection is the original lower rational intersection. This proves (3) without multiplying by a spurious factor three.

Each of the three actual circles on the right is an oriented unit great circle in a real 2-plane. Its plane is obtained from the real coordinate plane by separate phase angles
\[
  \alpha_k=2\pi(1+3k)/9,\qquad
  \beta_k=2\pi q'(1+3k)/9\pmod{2\pi},
\]
as \(q'\equiv1\bmod3\). The two indicated 2-planes are complementary because neither sine is zero. The sign of the linking of their oriented unit circles is, up to one common global orientation convention, the sign of \(\sin\alpha_k\sin\beta_k\). To check: in the standard ordered real coordinates an oriented basis pair for the first is the real z and real w directions, the second their phase rotations; determinant of their combined ordered basis is \(-\sin\alpha_k\sin\beta_k\). An actual linear isomorphism taking two complementary oriented planes to standard transverse coordinate planes, normalized on S³, identifies the circles with the genuine coordinate Hopf pair, whose linking magnitude is one and sign changes with ambient orientation. Thus the formula uses the actual orientations rather than an unproved diagrammatic winding.

For \(q'=1\) all three sine products are positive, so \(|L_1|=3\). For \(q'=4\) the three signs are \(+,-,-\), for \(1+3k=1,4,7\) respectively. Thus \(|L_4|=1\). Finally the genuine double branched map \(r:W\to Q\) over J sends an actual meridian about C0 to twice the actual meridian about J. Both complements are rational-homology-circle exteriors, by elementary rational duality in the closed rational homology spheres \(W,Q\); the meridian generates rational H1 and the linking coordinate gives it value one. Since \(C_1\to R_{q'}\) is degree one, the real pushforward of that class yields the exact linking equality
\[
               \operatorname{lk}_Q(R_{q'},J)=2L_{q'}
\]
with coherent orientations. Therefore the two absolute linking values are 6 and 2, as claimed. No unsigned spanning-disk intersection bound for R follows merely from this signed calculation; the unknot proof is independent below.

## 4. The actual ramified knot for \(q'=4\) has a two-crossing classical diagram

We now work in the actual fixed lens \(W=L(3,1)\), with its two explicit solid tori of §1 and their actual reflection quotients, the two genuinely known balls giving the known sphere Q. Use on their true common boundary torus the normalized coordinates
\[
                  u=3\arg z/(2\pi)\pmod1,\qquad
                  s=(\arg w-\arg z)/(2\pi)\pmod1.
\]
The reflection is \((u,s)\mapsto(-u,-s)\), with known pillowcase quotient the genuine splitting sphere in Q. In the first solid torus a meridian disk has fixed u; in the second a genuine meridian fiber has fixed \(u'=u+3s\pmod1\), since \(u'=3\arg w/(2\pi)\). The actual circle \(C_1=g_4 C_0\) meets that torus in four points with its z,w sign choices. In the coordinates just specified these are
\[
 A=(2,2),\ B=(2,5),\ C=(5,5),\ D=(5,2)
                  \quad \text{in units of }1/6 .
\tag{4}
\]
Indeed its two phases are \(2\pi/9,8\pi/9\), giving \(u=1/3,s=1/3\) when both real coordinates are positive, then the sign changes add half-integers exactly as (4). Their actual \(\tau\)-images are four further distinct points; none of these is on a cone corner of the pillowcase. So the four displayed classes are genuine distinct points of the actual R knot on the splitting sphere.

Inside the first actual lens solid torus \(C_1\) follows two true diameters of different meridian disks, at \(u=2/6,5/6\) respectively. This follows directly from its true real-circle parameter: the sign of z is constant on each of the two proper arcs in that torus, and the disk coordinate \(v=w e^{-i\arg z}\) varies along a straight diameter at fixed u as \(\sin t\) ranges from one endpoint to the other. The first diameter endpoints are A,B; the second C,D. Their meridian fibers are disjoint, and their two reflected fibers form two more distinct fibers (u=4/6,1/6). Thus in the first actual quotient ball the two R arcs have embedded disjoint true bridge disks, namely the images of the half meridian disks bounded by either chosen diameter and either semicircle of its boundary. These fibers avoid the J arcs, which occur on the quotient fixed-coordinate fibers \(u=0,1/2\).

In the second solid torus precisely the same calculation uses the sign of w and \(u'=2/6,5/6\), the actual two diameter endpoints A,C and B,D. Their reflected fibers also distinct; the other disk coordinate is \(z e^{-i\arg w}\). The two R arcs in the second quotient ball have genuine disjoint bridge disks with either meridian semicircle as shadow. This exhibits an actual bridge diagram from the literal axis curves; we have not inferred trivial proper arcs from mere pairing data.

Here are explicit choices of the four true boundary shadows in the actual torus, still in units 1/6. A row \((a,v)\) means the actual semicircle path \(a+t v\pmod6,\ 0\le t\le1\). Its two reflected paths are included to compute intersections before taking the genuine pillowcase quotient.
\[
\begin{array}{c|c|c}
 &a&v\\\hline
 Z_0&(2,2)&(0,-3)\\
 Z_1&(5,5)&(0,3)\\
 Z_2&(-2,-2)&(0,3)\\
 Z_3&(-5,-5)&(0,-3)\\\hline
 W_0&(2,2)&(-9,3)\\
 W_1&(2,5)&(9,-3)\\
 W_2&(-2,-2)&(9,-3)\\
 W_3&(-2,-5)&(-9,3)
\end{array}
\tag{5}
\]
The first two and the next first two are the chosen real original semicircles, and the other rows their actual reflection images. In the W rows the meridian slope is exactly \(d u=-3\,d s\), with half a disk boundary turn; the endpoint A→C or B→D matches (4) modulo6. Each projected bank shadow is embedded and the two shadows in that bank disjoint, by the actual distinct-fiber disk argument. The only endpoint identifications between different banks are the genuine four R knot points. No other endpoint can lie inside a shadow: within each bank its entire family including endpoints is disjoint, and every endpoint belongs to its appropriate true shadow.

For completeness the exact interior-intersection matrix of the Z rows with W rows on the torus is
\[
 \begin{pmatrix}
 0&0&0&1\\
 0&0&1&0\\
 0&1&0&0\\
 1&0&0&0
 \end{pmatrix}.
\tag{6}
\]
It is checked by solving \(a_x+6k=b_x+t v_x\) for integers k and \(0<t<1\) on each W row and testing whether \(b_y+t v_y\) lies strictly between the two Z interval endpoints shifted by \(6l\). The sole successful tests, with W time parameter, actual intersection modulo6 and integer shifts, are
\[
\begin{array}{c|c|c|c|c}
 (Z_i,W_j)&t&(x,y)\ \mathrm{mod}\ 6&k&l\\\hline
 (0,3)&2/9&(2,5/3)&-1&-1\\
 (1,2)&7/9&(5,5/3)&0&-2\\
 (2,1)&2/9&(4,13/3)&1&1\\
 (3,0)&7/9&(1,13/3)&0&2
\end{array}
\tag{7}
\]
For a quick full check of the zero cases, the candidate W heights (before translation) for rows Z0 and Z1 are respectively
\[
\begin{array}{c|cccc}
 &W_0&W_1&W_2&W_3\\\hline
 Z_0&4&3&-10/3&-7/3,\ -13/3\\
 Z_1&3&4&-7/3,\ -13/3&-10/3
\end{array}
\]
and Z2,Z3 are the reflected tests. Testing the Z0 open interval \((-1,2)+6l\) and Z1 interval \((5,8)+6l\) yields exactly the first two successes in (7) and their two reflections. This is a finite exact rational calculation; no appeal to a floating crossing plot. The four transverse intersection points are distinct and not fixed points of \(\tau\). They form exactly pairs \((0,3)\leftrightarrow(2,1)\) and \((1,2)\leftrightarrow(3,0)\) under the actual involution. Thus on the actual quotient pillowcase the indicated four total shadows have exactly TWO interior transverse crossings.

Pushing each of the four genuine proper diameter arcs to thin parallel pushoffs of its chosen actual shadow via its true bridge disk yields an ordinary knot diagram on the genuine sphere with the two different banks recorded by the two heights. The pair cycle A-B-D-C-A is connected, as already shown by the literal R axis. Ordinary short rounding at the four distinct endpoint marks gives exactly these two crossings, no additional crossings: each endpoint has its two actual short approach arcs, no other shadow passes through that point, and all crossings of interiors are the transverse points in (7). These diagrams can be made by actual bridge disk isotopes; no claim about a projected shadow chosen in an unrelated hypothetical splitting.

A classical connected knot diagram with at most two crossings is an unknot, an elementary fact here quickly justified: if there are two crossings and their labels occur interleaved along the oriented single diagram circle, cutting at one crossing and separating the resulting two small end pairs produces two closed plane curves with exactly one transverse intersection, impossible by mod-two intersection of sphere curves. Otherwise the cyclic crossing word has an adjacent repeated label. Its intervening arc is a simple loop with no other crossings before returning to the same vertex. The remaining diagram arc is connected and meets that simple loop only at the vertex, so the other side of that loop is a genuine empty monogon. A Reidemeister-I disk move removes it; a one-crossing diagram similarly reduces to no crossings. Hence the actual R_4 represented by this true two-crossing diagram is isotopic to the known unknot in Q. In particular it bounds a genuine embedded disk in Q. This does not say that disk has only two unsigned intersections with J.

We have therefore exhibited two genuine simple-threefold connected KNOT presentations with the SAME literal Q and same literal J, but one actual nontrivial R and one actual disk-bounding R; in addition their actual mutual linking magnitudes are different, respectively 6 and 2. This is an actual constructive stationary-singleton comparison via the fixed double and different free cyclic actions. It does not assert that the ordinary boundary compatible stationary-J kernel is nontrivial (it is not in the stated positive-genus scope), or that these presentations use the same old bridge display, or that one can make the same modification on an arbitrary supplied IHS source. QED.

**Status:** exact author constructive control, pending independent hostile review especially genuine lens quotient ball and literal axis identifications, orientation/covering linking degree, and exact rational pillowcase crossing count. Classical known sphere only, no arbitrary forcing.