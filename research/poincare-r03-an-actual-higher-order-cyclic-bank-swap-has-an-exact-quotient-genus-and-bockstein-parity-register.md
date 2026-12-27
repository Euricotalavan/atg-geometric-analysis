# An actual higher-order cyclic bank swap has an exact quotient genus and Bockstein parity register

**R609 — finite cyclic bank-exchanging extension.** Supply an actual genus-\(g\ge2\) Heegaard splitting \(Q=A\cup_S B\) of the closed oriented irreducible simply connected \(Q\), and a genuine orientation-reversing boundary mapping class \(x\) of finite even order \(2m\) (\(m\ge1\)) which interchanges the two actual meridian disk sets. There is a genuine positive cyclic action of order \(2m\) on the original marked split manifold realizing these boundary classes, with the odd powers exchanging the banks and the even powers preserving them. In the hypothetical nonstandard row (\(Q\) not the independently known sphere), this action is free. Then
\[
 m\mid(g-1),\qquad
 h=1+(g-1)/m\ge3,\qquad
 \frac{g-1}{m}\equiv m\pmod2.
\]
Here \(h\) is the actual genus of the Heegaard splitting of the ordinary quotient by the bank-preserving subgroup of order \(m\). The full ordinary quotient has actual fundamental group \(C_{2m}\) and a genuine one-sided surface of nonorientable genus \(h+1\) with handlebody complement after a neighborhood is removed. In particular:

* If \(m\) is odd, then \(g\) is even, \(h\) is even and at least four, and \(m\le(g-1)/3\).
* If \(m\) is even, then \(g\) is odd, \(h\) is odd and at least three, and \(2m\mid(g-1)\).

This extends the order-two bank-swap parity to all supplied finite cyclic swapping classes. It is not an occurrence theorem for such a symmetry or a statement about orientation-reversing actions on the whole three-manifold.

## 1. Actual common action with two induced bank components

Use the genuine orientation of \(S=\partial A\), opposite to the induced orientation of \(\partial B\). By the full Nielsen realization theorem of [Kerckhoff, Theorem 5, p. 235](https://people.math.harvard.edu/~ctm/home/text/others/kerckhoff/nielsen/nielsen.pdf#page=2), which explicitly includes orientation reversals on the surface, obtain one genuine cyclic isometry group \(F=\langle s\rangle\) of order \(2m\) on the same actual \(S\), representing \(\langle x\rangle\). Let \(H=\langle s^2\rangle\), of order \(m\), be the positive index-two subgroup. Its genuine mapping classes preserve both actual bank disk sets. For \(m>1\) use the construction of [the simultaneous finite common-bank action theorem](poincare-r03-every-actual-finite-bank-preserving-heegaard-subgroup-over-a-nonstandard-simply-connected-source-is-free-and-has-no-elementary-abelian-rank-two-subgroup.md), §1, on the actual bank \(A\) alone, with the *restriction of this same* boundary isometric action to \(H\). Thus the HOP invariant simple-family, actual reflected-rim replacement, scar/ball and tube orbit model extend \(H\) with its exact given boundary action, positively and with the same true \(A\) marking. For \(m=1\) use its trivial action. Write \(A_0\) for this actual marked handlebody model and \(\varphi\) for its action of \(H\).

Now use the actual induced space \(F\times_H A_0\) with two components, the copies indexed by the cosets \(H,sH\). The equivalence is \((ak,z)\sim(a,\varphi(k)z)\) for \(k\in H\), as in the actual induced finite-orbit construction. It has the genuine left \(F\)-action \([a,z]\mapsto[ba,z]\) for \(b\in F\). On its actual boundary define the map
\[
                [a,z]\longmapsto a(z)\in S,\qquad z\in\partial A_0=S,
\]
where \(a(z)\) is the provided isometric action on the common surface. This is well defined because \(\varphi(k)|_S=k\); it is a homeomorphism on each of the two boundary components. Identify these two boundaries by equality of this actual specified value in \(S\). The resulting genuine closed manifold retains the original \(Q\) marking: the copy \([1,A_0]\) identifies with the original \(A\) rel \(S\), and the copy \([s,A_0]\) identifies with the original \(B\) by an actual bank homeomorphism extending \(s\) on \(\partial A_0=S\). The latter ordinary extension exists by the real disk-set exchange, exactly the actual complete disk/cut-ball construction of [the order-two swap theorem](poincare-r03-an-actual-bank-swapping-heegaard-involution-over-a-nonstandard-simply-connected-source-forces-even-genus.md), §1. It is positive between the three-dimensionally oriented banks because \(s\) reverses the single common-surface orientation but preserves the comparison of their opposite induced boundary orientations. The specified equality of the two boundary values restores precisely the old shared \(S\), not an arbitrary changed gluing.

The actual \(F\)-action descends across this seam since its boundary map is exactly the stated \(F\)-equivariant map to \(S\). Give both induced copies the orientation of \(A_0\). All left-action maps between them are positive, being copy identifications or members of the positive \(H\) action. In the common smooth collar the odd powers reverse the normal direction and reverse surface orientation, while the even powers preserve both. With the product collars in the original \(H\) construction this supplies a genuine smooth positive finite action on a model of the original closed oriented \(Q\), with the required bank swap marking. Its order is exactly \(2m\) by its faithful action on \(S\).

If a nonidentity element has a fixed point then its own genuine positive nonfree cyclic action on the irreducible simply connected \(Q\) gives the known sphere by Boileau–Porti's 1998 Corollary 1 as before (no incompressible tori, so the actual nonfree source is geometric). Consequently in the hypothetical nonstandard row this constructed action is free. The actual quotient \(Q/H\) therefore has a genuine oriented genus-\(h\) Heegaard splitting: in \(A_0\) each cut-ball and disk-tube stabilizer is trivial, by the fixed-center extension construction, so its quotient and its corresponding other bank quotient are true handlebodies. The shared actual oriented surface is \(S/H\). The free degree-\(m\) surface cover gives \(2-2g=m(2-2h)\), hence \(m\mid(g-1)\) and \(h=1+(g-1)/m\). If \(m>1\), the strict quotient-genus bound of the [actual cyclic Goeritz theorem, §3](poincare-r03-every-actual-finite-cyclic-subgroup-of-a-nonstandard-simply-connected-heegaard-goeritz-group-is-free-with-a-strict-genus-divisor.md) applies to this very action (the actual quotient irreducibility and genus-two finite-group recognition argument there uses precisely the same free cut-ball/tube chart), giving \(h\ge3\). If \(m=1\), \(h=g\), which is at least three in the nonstandard row: an actual simply connected splitting of genus two has the genuine hyperelliptic fixed-point action and is recognized by that same pre-Poincaré theorem; genus one or zero is the ordinary known low-genus sphere comparison.

## 2. Exact one-sided quotient marking and integral parity

The remaining quotient by \(F/H\cong C_2\) on \(Q/H\) is a genuine free positive involution swapping the two actual quotient banks, with orientation reversal on their shared \(S/H\). Its full quotient \(\overline Q=Q/F\) is connected, closed and orientable, with \(\pi_1(\overline Q)=C_{2m}\) since the actual \(Q\) is its ordinary simply connected covering. The actual image \(N\) of \(S/H\) is a genuine one-sided embedded nonorientable closed connected surface. The normal interval collar is the twisted interval bundle by the bank swap; its complement after taking this neighborhood is the actual collared handlebody image of either one of the two swapped quotient banks. Its nonorientable genus is
\[
                   k=2-\tfrac12(2-2h)=h+1.
\]
Let \(w\in H^1(\overline Q;\mathbb F_2)\) be the nonzero class of the ordinary twofold covering \(Q/H\to Q/F\). The literal old marked complement of \(N\) has two inverse components, the two quotient bank interiors, and every actual transverse crossing exchanges them. Therefore \(N\) is the mod-two Poincaré dual of \(w\). On \(N\) this actual twofold cover is its orientation cover because its old covering surface \(S/H\) is orientable and the remaining actual generator reverses it. Thus \(w|_N=w_1(N)\), precisely as in [the order-two swap theorem, §2](poincare-r03-an-actual-bank-swapping-heegaard-involution-over-a-nonstandard-simply-connected-source-forces-even-genus.md).

Integral Poincaré duality and \(\pi_1(\overline Q)=C_{2m}\) give \(H^1(\overline Q;\mathbb Z)=0\), \(H^2(\overline Q;\mathbb Z)\cong C_{2m}\), and the \(\mathbb F_2\) cohomology in degrees one and two both has dimension one. The integral Bockstein for \(0\to\mathbb Z\xrightarrow{2}\mathbb Z\to\mathbb F_2\to0\) sends \(w\) to the unique nonzero two-torsion class in \(H^2(\overline Q;\mathbb Z)\), by injectivity and exactness at the subsequent multiplication-by-two map. In any cyclic generator coordinates this class is \(m\in\mathbb Z/(2m)\). Its mod-two reduction is zero precisely when it belongs to \(2C_{2m}\), i.e. when \(m\) is even. The mod-two reduction of that integral degree-one Bockstein equals \(w^2\), by the elementary ordered-triangle cocycle calculation in the order-two swap theorem. Thus \(w^2\ne0\) precisely when \(m\) is odd. Since degrees one and two are one-dimensional, Poincaré duality yields
\[
 \langle w^3,[\overline Q]_2\rangle=m\bmod2.
\]
On the other hand the actual dual surface and restriction give the same evaluation as
\[
 \langle(w|_N)^2,[N]_2\rangle
      =\langle w_1(N)^2,[N]_2\rangle
      =k\bmod2
      =(g-1)/m \bmod2 .
\]
The penultimate equality is the usual explicit nonorientable surface crosscap basis computation, and the last uses \(k=h+1=2+(g-1)/m\). This proves the marked parity relation.

If \(m\) is odd, \((g-1)/m\) is odd, \(g\) is even and \(h\) is even. Since \(h\ge3\), now actually \(h\ge4\), so \((g-1)/m\ge3\). If \(m\) is even, \((g-1)/m\) is even, so \(2m\) divides \(g-1\), \(g\) is odd and \(h\) is odd. This is a genuine necessary order/genus register in the hypothetical nonstandard case. It supplies no new symmetry of any arbitrary splitting. \(\square\)
