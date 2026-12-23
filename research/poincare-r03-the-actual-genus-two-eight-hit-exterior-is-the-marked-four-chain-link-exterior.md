# The actual genus-two eight-hit exterior is the marked four-chain-link exterior

Let \(N\) be the true genus-two saturated toral retained exterior with its real separating rims forming a minimal eight-hit filling pair, and use the phase-zero [simultaneous marked cusp groups](poincare-r03-genus-two-eight-hit-exterior-has-one-marked-four-cusp-presentation.md), §§1–2:
\[
 \pi_1N=\langle x,y,u,v\mid [x,y]=[u,v]=1,\quad xvyu=uyvx\rangle,
 \qquad (q,p)=(uyv,xvu^{-1}),\quad(r,s)=(uyx^{-1},xvy).
\]
Then \(N\) is homeomorphic to the four-chain-link exterior \(M_4\) of \(L8n7\), in the notation of [Martelli–Petronio–Roukema, Figure 2, printed p. 5](https://arxiv.org/pdf/1109.0903#page=5). The homeomorphism carries all four marked torus bases simultaneously as in the table below. In particular the actual restorations of \(N\) correspond to true Dehn fillings of \(M_4\), with no substitution of abstract abelianized ports.

## 1. The eight physical crossings and their four based peripheral pairs

Use the [\(L8n7\) planar diagram in Knot Atlas](https://katlas.org/wiki/L8n7#Link_Presentations), whose quadruples are
\[
(6,1,7,2),(2,5,3,6),(11,13,12,16),(3,11,4,10),
(9,1,10,4),(7,15,8,14),(13,5,14,8),(15,9,16,12).
\]
The four oriented components follow the respective increasing edge blocks \(1,\ldots,4\), \(5,\ldots,8\), \(9,\ldots,12\), \(13,\ldots,16\), cyclically. Use the [published planar diagram convention](https://katlas.org/wiki/Planar_Diagrams) with entering under-edge first and counterclockwise order. One choice of common meridian sign convention gives the following elementary Wirtinger calculation (simultaneous reflection exchanges diagram orientation conventions, with no effect on the unoriented exterior statement). Put meridian labels \(a,b,c,d\) on edges \(1,5,9,13\). After identifying the two halves of each over-strand, the actual edge sets for the eight Wirtinger generators are
\[
\begin{array}{c|cccccccc}
  &a&a'&b&b'&c&c'&d&d'\\\hline
\text{edges}&1,2,4&3&5,6,8&7&9,12&10,11&13,16&14,15.
\end{array}
\]
In the listed crossing order, an incoming under-meridian \(g\) becomes \(w^{-1}g w\) with over-meridian multiplier \(w\) respectively
\[
 a,\ b,\ d^{-1},\ (c')^{-1},\ a^{-1},\
 (d')^{-1},\ b^{-1},\ c^{-1}.
\]
For example the first two under crossings give \(b'=a^{-1}ba,\ a'=b^{-1}ab\); following the \(c,d\) components gives \(c'=a c a^{-1},\ d'=b d b^{-1}\). Following each oriented component through its two under-crossings gives the actual parallel push-off whose multiplier is the product of the two displayed \(w\)'s in that traversal order. There are no self-crossings in any component, so this push-off is the zero self-linking longitude, with the possible orientation choice of its rim. Thus the peripheral pairs, using the same Wirtinger stems, are
\[
(a,\ell_a)=(a,b a c^{-1}a^{-1}),\quad
(b,\ell_b)=(b,a b d^{-1}b^{-1}),\quad
(c,\ell_c)=(c,a^{-1}d^{-1}),\quad
(d,\ell_d)=(d,b^{-1}c^{-1}).
\]
Equivalently, the \(a,b,c,d\) components traverse their under crossings in listed rows \((2,4),(1,6),(5,3),(7,8)\). Eliminating the four primed labels gives exactly the four relations \([a,\ell_a]=[b,\ell_b]=[c,\ell_c]=[d,\ell_d]=1\). Meridian and longitude signs can be fixed using these push-offs; in a standard link slope chart a longitude is the unique unoriented primitive slope of zero own-meridian coefficient in homology. When the entire exterior is compared up to orientation, any simultaneous choice of the link-diagram orientation is harmless. The table in §2 states the explicit based words rather than silently identifying signs.

## 2. Exact two-way substitution and actual filling correspondence

Set
\[
                x=a,\qquad y=b a c^{-1},\qquad
                u=b^{-1},\qquad v=d b^{-1}a^{-1}.
\]
Then \(yx^{-1}=\ell_a\) and \(v^{-1}u=\ell_b\) before imposing the relations. Thus the first two link commutators are precisely \([x,y]=[u,v]=1\), after which also \(uv^{-1}=\ell_b\). In these variables \(d=v x u^{-1}\), \(\ell_d=u x^{-1}u y\). With the first two commutators, \([d,\ell_d]=1\) is exactly
\[
   v u y=u x^{-1}u y v x u^{-1}
             \quad\Longleftrightarrow\quad x v y u=u y v x.
\]
The inverse generator substitutions are
\[
         a=x,\qquad b=u^{-1},\qquad
         c=x^{-1}r^{-1}x,\qquad d=v p v^{-1}.
\]
Indeed the first inverse expression for \(c\) is \(y^{-1}u^{-1}x\), which equals the displayed expression by the definition of \(r\); the one for \(d\) uses \([u,v]\). The remaining \(\ell_c=a^{-1}d^{-1}\) equals \(x^{-1}rs^{-1}x\), using \([x,y]\); since \(rs=u y v y\) and \(sr=x v y u y x^{-1}=u y v y\), this last commutator follows from the others. Thus the substitutions are inverse isomorphisms, with the genuine peripheral markings in \(\pi_1N\)
\[
\begin{array}{c|c|c|c}
 \text{cyclic link component order}
 &\text{actual port}&\text{meridian}&\text{longitude}\\\hline
 a&U&x&yx^{-1}\\
 b&V&u^{-1}&uv^{-1}\\
 d&W&p&qp^{-1}\\
 c&W'&r^{-1}&rs^{-1}
\end{array}
\]
where the last two pairs use conjugation by \(v\) and \(x^{-1}\), respectively, on **both** entries. For the \(d\)-longitude check, the true relation gives \(v y u x^{-1}v^{-1}=x^{-1}u y\), so \(v q p^{-1}v^{-1}=u x^{-1}u y=\ell_d\). In this table the cyclic order follows the actual adjacency of components in the eight-crossing diagram (their two mixed crossings occur exactly for \(a,b\), \(b,d\), \(d,c\), \(c,a\)), not merely a chosen permutation of homology rows.

Both true compact manifolds are irreducible, boundary-irreducible, and aspherical, as they are compact cores of their complete finite-volume hyperbolic interiors. For \(N\) this is the [actual retained eight-hit hyperbolization](poincare-r03-actual-sphere-eight-hit-hyperbolic-link-exterior-has-strong-retained-and-stabilized-original-levels.md), §2, and for \(M_4\) see the [two-octahedron construction of Martelli–Petronio–Roukema, printed p. 13](https://arxiv.org/pdf/1109.0903#page=13). Each is sufficiently large for Waldhausen: take an oriented Seifert surface of a component of \(L8n7\), remove its transverse intersections with the other components, and minimize relative genus in the same nonzero relative class. Or use the general compact-core argument: a nonzero map to \(\mathbb Z\) that is nonzero on a boundary torus is dual to a nonzero proper oriented surface; incompressible representatives follow by compression, and irreducibility removes sphere components. The boundary homology of the total relative class is nonzero on that torus, so some component has nonzero relative class and cannot be boundary-parallel. Thus [Waldhausen, Corollary 6.5, printed p. 80](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=26) realizes the **peripheral-preserving** isomorphism by a homeomorphism of the actual marked exteriors. In particular the whole original filled manifold really is the filling along the images of its named original slopes. No claim that the homeomorphism preserves the original Heegaard level, or that an arbitrary prescribed filling is \(S^3\), is involved.

In the above oriented peripheral convention, the actual indicated slopes in the order \(U,V,W,W'\),
\[
    x^\alpha y^\beta,\quad u^\kappa v^\lambda,\quad
    q^\gamma p^\delta,\quad r^\mu s^\nu ,
\]
therefore have \((\text{meridian coefficient},\text{longitude coefficient})\) equal to
\[
    (\alpha+\beta,\beta),\quad
    (-\kappa-\lambda,-\lambda),\quad
    (\gamma+\delta,\gamma),\quad
    (-\mu-\nu,-\nu)
\]
in those genuine pairs, up to overall sign of a slope and any stated link orientation convention. The table, not any future unproved matching of catalogue orientations, is the operative marked homeomorphism.
