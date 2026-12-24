# The actual flat order-five ell stage has one marked Seifert JSJ torus

In the same fixed, genuinely marked flat order-five parent \(V\), fill the original inner slope \(\ell\). The previous [marked Klein amalgam theorem](poincare-r03-the-actual-flat-order-five-ell-filling-is-toroidal-with-a-marked-klein-amalgam.md) gives the group and actual outer peripheral classes of \(M_\ell=V(\infty,\ell)\). The actual \(M_\ell\), with its surviving boundary marking, is homeomorphic to the following genuine graph manifold:

* One block \(Q\) is Seifert over a disk with cone orders \(3,4\); on its boundary use the regular fibre \(h\) and the signed section \(x\).
* The other block \(U\) is the orientable total circle bundle over a Möbius band with one interior disk removed. Its fibre \(x\) is reversed by the crosscap path \(q\), and the signed boundary sections are \(h^{-1}\) and \(s=hq^{-2}\).
* The shared actual torus identifies \(x\) and \(h\) with the identically named curves. On the remaining true boundary, the old ordered slope basis \((\mu,\sigma)\) corresponds to \((sx,x^{-1})\) in the chosen multiplicative torus notation.

In particular there is **one** embedded JSJ torus, separating these specified Seifert pieces; the boundary of the internal Klein-bottle neighborhood need not be a second JSJ component. The statement is relative to the old surviving peripheral marking, but does not claim that a specified original interior arc is carried to the JSJ torus.

## 1. Construct the true two blocks and their marked torus

Construct \(Q\) from a product over a disk with two open disks deleted, using the oriented product fibre \(h\) and based sections \(z,y\) on the two inner boundaries. Choose the two actual solid-torus meridians \(z^3h^{-1}\) and \(y^4h^{-1}\). These are primitive, and they produce the specified cone orders and the presentation
\[
                    \pi_1(Q)=\langle z,y\mid z^3=y^4=h\rangle ,
\]
with \(h\) central. The product boundary relation makes \(zy\) (up to orientation) an outer section before the cone fillings. Therefore \(x=zyh^{-1}=zy^{-3}\) is also a genuine primitive section there: it merely changes that section along the full product fibre. The actual group \(\langle x,h\rangle\) injects. Indeed \(h\) has infinite order in the abelianization, while the image of \(x\) in the quotient \(C_3*C_4\) by \(\langle h\rangle\) is cyclically reduced of length two and has infinite order.

For \(U\), let \(P\) denote the punctured Möbius band and take its genuine orientable double \(\widetilde P\). Form \((\widetilde P\times S^1)/((p,z)\sim(j(p),\bar z))\), where \(j\) is its free deck involution. Reversing both the base orientation and the circle orientation makes the total space orientable. The constant \(z=1\) gives a global section. Choose the based crosscap path \(q\) and boundary loops \(h^{-1},s\) in the base with the ordinary relation \(q^2h^{-1}s=1\). The lifts in the section give exactly these elements and \(s=hq^{-2}\), without a hidden fibre power. Thus
\[
       \pi_1(U)=\langle x,q,h\mid qxq^{-1}=x^{-1},\ [h,x]=1\rangle .
\]
Its two actual boundary subgroups are \(\langle x,h\rangle\) and \(\langle x,s\rangle\). Both inject, since \(x\) generates the infinite fibre group and the base boundary loops have infinite order in the actual free base group. The natural subgroup \(\langle x,q\rangle\) comes from the unpunctured Möbius subregion and is the group of its genuine orientable twisted Klein-bottle interval bundle. The circle direction \(x\) continues across the rest of \(U\); there is no change of fibre on the torus facing that Klein-bottle neighborhood.

Glue the actual boundary tori of \(Q\) and \(U\) by the homeomorphism identifying the displayed \(x,h\) classes. Choose opposite boundary orientations for the gluing by orienting the two blocks accordingly. Their groups amalgamate injectively. If this geometrically defined manifold is denoted \(N\), eliminating the two duplicate peripheral generators gives
\[
 \pi_1(N)
    =\langle z,y\mid z^3=y^4\rangle
       *_{\langle x\rangle}
        \langle x,q\mid qxq^{-1}=x^{-1}\rangle,
 \qquad h=y^4,\quad x=zy^{-3}.
\]
Indeed the \(h\)-commutation relation on the \(U\)-side is already true on the \(Q\)-side. This is the exact marked group of \(M_\ell\), and the genuine boundary subgroup of \(N\) is \(\langle x,s\rangle\), not an arbitrary abstract rank-two subgroup.

## 2. Realize the boundary-group identification by an actual homeomorphism

The two model blocks are irreducible. For \(Q\) cut its disk base along a proper arc separating the two cone points; its vertical annulus has infinite-order fibre and the two cut blocks are the real Seifert solid tori. For \(U\) cut the punctured Möbius base along proper arcs to a disk. The real product solid torus pieces and the injective vertical annuli give the same irreducibility argument. Gluing irreducible pieces along an incompressible annulus or torus gives irreducibility by the usual innermost sphere removal. Consequently \(N\) is irreducible with incompressible boundary, by the true amalgam injections; its displayed splitting torus is incompressible. That torus is not boundary parallel: the piece \(U\) on the side containing the actual outer boundary is not a torus product, since its base quotient \(F(q,h)\) is nonabelian. In particular the actual model is sufficiently large. The original \(M_\ell\) is already irreducible and boundary-incompressible by the marked Klein-amalgam theorem.

In its original marking \(\sigma=x\) and \(\mu=x^{-1}q^{-1}h q^{-1}\). Conjugating both by the inverse of \(x^{-1}q^{-1}\) gives
\[
        (\mu,\sigma)\longmapsto (h x q^{-2},x^{-1})=(sx,x^{-1}) .
\]
The two right-hand classes form a unimodular basis of the actual model boundary. Thus the group isomorphism above, after the one allowed simultaneous access conjugation, restricts to the homomorphism of an actual boundary-torus homeomorphism with these markings.

For clarity the isomorphism gives a map of actual pairs. Each irreducible manifold here with nonempty incompressible torus boundary is aspherical: the Sphere Theorem kills \(\pi_2\), and its simply connected universal cover has zero top homology and no higher homology, so is contractible. Realize the isomorphism by a map to the aspherical \(N\). Its boundary map, regarded in \(N\), is homotopic to the chosen torus homeomorphism followed by inclusion because their induced fundamental maps agree up to the same access. The homotopy extension property then makes the boundary restriction literally that homeomorphism. Apply [Waldhausen, Theorem 6.1, printed p. 77 / physical PDF p. 23](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=23) to this map \(M_\ell\to N\): the target is sufficiently large, both manifolds are irreducible and boundary-irreducible, and the map is \(\pi_1\)-injective with its boundary a homeomorphism. Its product exceptional case cannot hold for the one-boundary-component domain. The result is a covering, homotopic relative to the genuine boundary, and its group index is one. This gives an actual homeomorphism with the claimed old slope marking. It uses only bounded Haken topology.

The canonical torus statement now follows from [Hatcher, Theorem 1.9, physical PDF p. 19](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=19). The displayed genuine torus cuts \(N\) into the two Seifert spaces. The earlier marked theorem shows \(M_\ell\) (and hence \(N\)) is neither atoroidal nor Seifert. Thus the one-torus family is minimal and unique up to isotopy. No lower surgery assumption or recognition of a simply connected closed manifold enters.
