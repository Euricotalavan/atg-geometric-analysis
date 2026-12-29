# Exact two-minimum movie for the actual characteristic-knot extension (R749, Seat 6)

This is a direct strengthening of the **construction**, not a new existence assertion for a characteristic knot of bounded genus or unknot type. Let the odd integer N and the genuine dihedral coloring rho of the actual classical lower knot K be supplied. Let the coloring extend in the sense of Kjuchukova–Orr (the marked ordinary linking-form criterion, prior theorem). Let Q_d be its actual irregular degree-d branched cover, for any divisor d>1 of N. In particular d=3 is the actual original Q if N is divisible by 3 and the color reduces to the given threefold color.

There is a genuine smooth orientable ribbon surface F extending that same marked coloring, with precisely two minima, no maxima, and genus

    g(F) = s - 1 + 2m,

where s = genus(S) for ANY supplied actual Seifert surface S carrying a primitive, zero-framed mod-N characteristic knot beta for rho, and m = genus(M) for any actual classical Seifert surface M of beta. In particular take m=g(beta). The actual irregular d-fold cover of B4 branched over F has a decomposition consisting of a single known 0-handle and (d-1)(1+2g(F))/2 actual 2-handles, no positive-index other handles. Thus it is simply connected without applying general stabilization or complement-group tubing. For d=3 there are 1+2g(F) handles. The construction does NOT assert the exact infinite dihedral complement group T_N.

If d=3, Q is simply connected, s=1 and beta is an actual classical unknot, the original Q is S3. No statement follows merely from a matrix admitting a primitive null vector. In the genuinely unknot case there is one actual integrally framed knot surgery, and the noncircular classical Property P theorem gives the recognition.

## 1. Literal depth model and genus

Primary: Kjuchukova–Orr, *Extending Quotients of Knot Groups Over Surfaces in B4*, arXiv:2604.00460v1, https://arxiv.org/html/2604.00460v1, §6.1 Lemma 6.2, Corollary 6.4, §6.2.2 eq.(40), and §6.2.4 Theorem 6.6 / Corollary 6.7. Read exact displayed construction and extension assertion. Lemma 6.2 uses at most four actual local trivial-torus stabilizations of an initial Seifert surface; the actual primitive modified curve represents the SAME marked color, and is zero-framed. These stabilizations need not preserve the classical knot type of the characteristic curve or bound its genus.

For a supplied zero-framed beta, choose its actual regular annulus N(beta) in the interior of S. Its two rims b+, b− are genuine framed parallels. Since beta represents a primitive nonzero class, it is nonseparating. Thus P=S minus int N(beta) is one connected orientable genus s−1 surface with exactly three boundary components K,b+,b−.

The cited authors' equation (40) realizes the actual F in an S3×[0,1] collar of B4 as:
* P at depth 1/8;
* K×[0,1/8], b+×[1/8,1/4], b−×[1/8,3/4];
* the actual framed parallel copies M+ at depth 1/4 and M− at depth 3/4 of a Seifert surface M of beta.

This is the boundary surface of their embedded Seifert solid after removing the initial S. The zero framing identifies the annular rim parallels with the boundary parallels of M via a genuine product neighborhood. In particular M+ misses b− at its level. The cited theorem says the original exact rho extends on the exterior of this genuine F; we are not replacing that marked extension by a different unverified coloring.

No part of the subsequent argument assumes the interior of M misses S or beta's other possible geometric data in a common S3. Distinct depths separate the horizontal pieces; the only collar contacts are the prescribed rims in the embedded displayed model.

Gluing along circles does not change Euler characteristic. The contribution of P is −(2s−2)−1=1−2s; each M has 1−2m. Thus χ(F)=3−2s−4m=1−2g(F), as stated.

## 2. Making this precise extension ribbon with two minima

Orient Morse time outward, equivalently decreasing depth. First take a small actual product slab about each of the three horizontal levels, with pairwise disjoint slabs; the vertical annuli outside the slabs remain literal. Their compact portions not incident to the corresponding horizontal piece are disjoint from it and have positive clearance. For M+ the other b− collar has this clearance by the actual parallel product above. Take smaller perturbations within these clearances.

On each copy M, take an ordinary Morse function on the abstract genus-m orientable surface with one minimum, 2m index-1 points and no maxima, increasing outwards to a constant boundary value, using the standard disk with 2m bands. On P, take a relative Morse function increasing outwards from the two incoming b rims to K, with no interior extrema. Such a function is explicit: join the two incoming annular collars by one band, then add 2(s−1) bands in the usual pairs giving the genus s−1 and one outgoing rim. Each saddle attaches a genuine surface band. The total saddle count on P is 2s−1. The Morse functions can be constant near a boundary after using a monotone boundary collar, and can be scaled into arbitrarily short depth intervals.

Replace each horizontal surface piece by its actual graph at the corresponding slight depth offsets, using its given embedding into that S3 slice. This is an isotopy of that surface piece (the projection to its original embedded piece is injective throughout), not a new immersion. Match the rim offsets by extending or shortening the actual vertical collar segments, preserving monotonicity, clearances and their original matching. Smooth each seam with the same increasing-outward local collar coordinate. This supplies an ambient isotopy rel the outer boundary by the isotopy extension theorem; the isotopy can also be chosen fixed on a small outer K collar. Local corner smoothing and a small critical-value perturbation make a genuine Morse movie. There are exactly two minima, 4m+2s−1 saddles, and no maxima. This equals 1+2g(F) as required by the Euler count. The marked extension is carried by the ambient isotopy rel K.

## 3. Actual irregular branch-cover handles

A genuine smooth ribbon movie beginning with two disks has an exterior handle presentation with two meridional generators and one relation per saddle. Equivalently take a sorted movie by moving minima below saddles (the two minima can be independently placed lower in a fixed standard radial movie; standard handle ordering for a ribbon movie). See the usual ribbon complement handle description; it gives that the two actual bottom meridians generate the exterior group. Restrict the already surjective extension rho to these meridians. It sends them to two actual reflections a,b generating D_N, so their product in the rotation group has order N. They reduce to two generating reflections of every D_d considered. No arbitrary absolute color assignments to the bottom disks are chosen.

The genuine irregular d-fold inverse of the lower two trivial disk system is built from d true 4-balls (the degree-d local trivial bank before the two branch minima) with one 1-handle for each transposed sheet pair at each minimum. There are (d−1)/2 per reflection. The union of the two actual matching graphs on d sheet vertices is connected because a,b generate the transitive irregular action, and has d−1 edges counted with multiplicity. Hence this graph is exactly a tree. The local smooth simple-branch handle model cancels the tree 0/1-handle pairs: the resulting connected inverse is a genuine B4. This is an actual tree handle cancellation, not a homological assertion.

At each saddle there are (d−1)/2 genuine 2-handles on the transposed sheet pairs; each fixed sheet is an unchanged bank. This is the parallel disjoint local simple-cover model, also for the degree-d irregular action with multiple disjoint swaps. There are no maxima and hence no 3-handles. The radial ordinary sheets give the full inverse after adjoining the collar of its actual boundary. The entire filling is the stated 2-handlebody with its original boundary Q_d. As a B4 with only 2-handles it is simply connected.

One may alternatively sort the minima geometrically as follows. The deeper M− surface is built from its one small disk and its 2m bands in its thin slab; then the shallower M+ begins with its one minimum. To put this M+ minimum before those first 2m saddles, move its tiny birth disk through a thin actual path in the other levels missing the other ribbon component. A compact path can be chosen in its complement, and its swept tube can be arbitrarily narrow. Alternatively use ordinary reorder of the two minimum handles in the standard abstract handle decomposition; no exchanging dependent saddles is needed. This merely identifies the lower 0/1 subhandlebody by standard handle ordering, and preserves the actual boundary cover.

## 4. Genuine genus-zero specialization

If s=1 and beta is an actual unknot, take the actual spanning disk M in the known S3. Then g(F)=0 and the constructed ribbon disk has precisely two minima and one saddle. Its actual degree-three irregular filling has a single 0-handle and one 2-handle. The attaching circle is therefore a classical knot C in the genuine boundary S3. Since the original Q is an integral homology sphere, its surgery framing is +1 or −1, by the exact one-component surgery presentation. If that circle is nontrivial, the classical Property P theorem (Kronheimer–Mrowka, arXiv:math/0312322, Theorem 1) gives a nontrivial SO(3) representation of the fundamental group of the corresponding ±1 filling; the negative case follows by mirroring. This contradicts the supplied pi1(Q)=1, without invoking the Poincare conjecture. Hence C is an unknot, and this actual surgery gives S3.

## Scope

The genus formula and actual 2-handle decomposition hold for the chosen characteristic-knot construction, not for every extension surface. They do not identify a genus-one S or actual unknot beta for arbitrary Q. The algebraic primitive isotropic condition alone does not specify the embedding type of beta. In particular an arbitrarily large genus of beta may appear even when S has genus one. Nor does the movie guarantee the exact group T_N; a separate tubing construction can impose it but changes genus. This explicit route is useful because it preserves the actual prescribed characteristic knot, gives an exact genus cost rather than an uncontrolled number of tubing operations, and isolates a genuinely geometric unknot target for source recognition.
