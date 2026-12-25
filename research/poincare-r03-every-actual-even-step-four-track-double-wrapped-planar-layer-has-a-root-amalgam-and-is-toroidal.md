# Every actual even-step four-track double-wrapped planar layer has a root amalgam and is toroidal

Supply an actual nonprimitive planar coherent layer of the [actual annular-cut construction](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md) with physical marks
\[
                    j=3q-1,\qquad k=4,\qquad r=3,\qquad q\ge4\text{ even}.
\]
Its actual cut piece is \(S=U[a]\), with auxiliary boundary slope \(f\) as in that construction. Put \(p=q-1\) and \(d=p-2=q-3\). Then the actual group of \(S\) is the square-root amalgam
\[
 \pi_1(S)= B*_{\langle w\rangle=\langle u^2\rangle}\langle u\rangle,
 \qquad
 B=\langle b,x\mid b^2=x^p\rangle,\quad
 h=b^2=x^p,\quad w=bx^{-1}.
\]
The true boundary mark \(f\) reads \(h^{-1}u\) in this precise presentation. Its actual primitive character has free kernel of rank \(3p-5\), and \(S\) fibres with a connected one-boundary fibre of genus \((3p-5)/2\). There is an injective torus map in the actual \(S\) that is not homotopic into its boundary. Moreover \(S\) is not Seifert fibred and contains an embedded, incompressible, non-boundary-parallel torus.

This includes all \(q=4m\) of the [earlier signed Alexander family](poincare-r03-an-infinite-actual-double-wrapped-planar-slope-family-has-marked-free-kernels-and-is-not-seifert.md), and adds \(q\equiv2\bmod4\). It does not claim that these charts occur in an arbitrary splitting, identify an embedded JSJ splitting with the displayed abstract amalgam, or place the old restoring core.

## 1. The actual word and the square-root edge

From \(3q=j+1\), \(q\) is the actual inverse of the successor \(r=3\) modulo \(j\). Its absolute normalized step is \(q\). The smaller reciprocal block is \(q+1\): the two residues of \(4q\) up to sign are \(q+1,2q-2\), with \(q+1<2q-2\), and the normalized reciprocal inverse step is \(3\). Thus both no-wrap left sides are \(3q=j+1\) and fail; the two blocks are not singleton and \(3\not\equiv\pm4\bmod j\), so this is genuinely outside the primitive sector.

With the actual extra block numbered \(0,1,2,3\), its four chronological visits in the [true two-track word](poincare-r03-a-nonsingleton-planar-coherent-ribbon-has-a-genuine-once-dual-disk-exactly-at-two-marked-successor-residues.md#1-the-positive-primitive-word-uses-the-actual-two-track-blocks) are \(0,1,q,2q\) in that order. These are \(0,q,2q,3q\) reduced modulo \(j\) and sorted; all four are distinct and strictly below \(j\). In the actual coherent orientation the band tracks close by \(x\) and \(xf\) on the appropriate actual blocks. Counting the intervals between the four marked visits, with the actual one \(x\) at the start of every visit, gives the true cyclic relator
\[
                   xf\,xf\,x^{q-1}f\,x^q f\,x^{q-2}.
\]
In particular \(q=6\) gives \(j=17\), real visits \(0,1,6,12\), and \(xf\,xf\,x^5f\,x^6f\,x^4\); there is no sign or parity change in the chronologically positive exponents. The actual primitive degree is \(\phi(x)=4,\ \phi(f)=-j\) since their exponent vector in the true relation is \((j,4)\) and \(j\) is odd.

Set \(u=x^p f\), a Nielsen replacement keeping \(x\). The displayed word becomes literally
\[
 x^{-(p-1)}u\,x^{-(p-1)}u^2 x u\,x^{p-1}.
\]
Cyclic conjugation gives \(x^{-(p-1)}u^2 x u^2\). Introduce \(b=u^2x\), so this last relation is exactly equivalent to \(b^2=x^p\) and \(u^2=bx^{-1}=w\): multiplying \(u^2xu^2=x^{p-1}\) on the right by \(x\) is \(b^2=x^p\), and conversely. These operations give inverse Tietze identifications, not merely an equality after abelianization. In \(B\) the element \(h\) is central and infinite, and \(B/\langle h\rangle=C_2*C_p\). The image of \(w\) there is the two alternating nontrivial letters \(\bar b\bar x^{-1}\), so it is infinite by normal form. Hence the two cyclic edge maps inject and the presentation is the indicated amalgam. The original genuine \(f\) is \(x^{-p}u=h^{-1}u\). Directly
\[
       \phi(x)=4,\qquad\phi(b)=2p,\qquad\phi(h)=4p,\qquad
       \phi(u)=d,\qquad\phi(w)=2d.
\]

## 2. The true fibre kernel and a nonperipheral torus

Let \(\mathcal K=\ker\phi\), a normal subgroup of the true group. In the Bass--Serre tree of the displayed amalgam, the quotient cell orbits under \(\mathcal K\) are the cosets of the degree images of the vertex and edge groups in \(\mathbb Z\). Thus there are two \(B\)-vertices, \(d\) \(\langle u\rangle\)-vertices, and \(2d\) edges. The degree images there are \(2\mathbb Z,d\mathbb Z,2d\mathbb Z\), and the incidence maps are reductions modulo \(2,d\); \(d\) is odd so these two residues give the actual complete bipartite quotient graph \(K_{2,d}\). The stabilizers of edge and root vertices are trivial, as their degrees are nonzero on their respective cyclic groups.

On each \(B\)-vertex the stabilizer is the corresponding conjugate of \(\ker\psi\), for \(\psi=\phi|_B/2\). Here \(\psi(h)=2p\). The map \(B\to C_2*C_p=B/\langle h\rangle\) identifies \(\ker\psi\) with the kernel of the onto finite cyclic degree map to \(C_{2p}\). Indeed, a lift of degree a multiple of \(2p\) can be multiplied by a unique power of \(h\) to obtain degree zero. The finite factors \(C_2,C_p\) inject in that cyclic map (their generators have degree \(p,2\) respectively). In the corresponding tree of their free product the kernel acts freely, with \(2p\) edge orbits and \(p+2\) vertex orbits; it is free of rank \(p-1\). The quotient graph for \(\mathcal K\) has first Betti number \(d-1\); with trivial edge groups it gives
\[
       \mathcal K\cong F_{p-1}*F_{p-1}*F_{d-1},
       \qquad \operatorname{rk}\mathcal K=2(p-1)+d-1=3p-5,
\]
with both actual \(B\)-stabilizers embedded as free factors. This includes \(d=1\), when the third factor is trivial.

The genuine handle-addition layer is irreducible with one incompressible boundary torus, by the actual annular-cut construction. Apply [Stallings, original Theorem 2, printed p.95](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/stallfib.pdf#page=1) in its irreducible form to the genuine finitely generated free kernel just computed; no general sphere recognition enters. The [actual two-gap pointed-lens calculation](poincare-r03-the-actual-planar-lens-dual-has-a-marked-two-gap-diagram-and-an-exact-homology-address.md#2-straighten-the-marked-squares-and-read-the-genuine-core-class) gives the degree of any genuine section of \(f\) as \(\pm k^2 r^{-1}\bmod j\). This is a unit because \(k=4\), \(j\) is odd, and \(r=3\) is invertible modulo \(j\). Together with \(\phi(f)=-j\), this makes the actual boundary degree onto. For a bundle this boundary index is the size of the orbit of a fibre boundary component, so here its actual connected orientable fibre has one boundary component and genus \((3p-5)/2\).

Choose \(z\) in the base \(B\)-stabilizer with nonzero abelianized class in that free factor. This class stays nonzero in \(H_1(\mathcal K;\mathbb Z)\). The elements \(z,h\) commute in the true group through \(B\), and their degrees are \(0,4p\). As both have infinite order, the commuting pair generates \(\mathbb Z^2\): a relation \(z^i h^l=1\) first forces \(l=0\) by degree, then \(i=0\). It supplies a torus map in the actual \(S\), by using a nullhomotopy of their commutator. The real boundary subgroup meets \(\mathcal K\) precisely in the loops on the single actual oriented fibre boundary, which have zero class in \(H_1(\mathcal K;\mathbb Z)\). Conjugation in the true group preserves this zero-class property because \(\mathcal K\) is normal. Thus the torus map cannot deform into the actual boundary, even after any choice of access path.

## 3. The actual torus conclusion

The true amalgam has trivial centre. In its tree \(h\) fixes the base \(B\)-vertex and no incident edge: an incident edge stabilizer is a \(B\)-conjugate of \(\langle w\rangle\), while \(\bar h=1\) and \(\bar w\) has infinite order in \(C_2*C_p\). The nontriviality of \(h\) then excludes membership. The fixed subtree of \(h\) is that single vertex, so an element central in the whole group lies in \(B\). Commuting with \(u\) also forces it into the edge group by the amalgam normal form, since \(u\notin\langle u^2\rangle\). But no nonzero power of \(w\) is central in \(B\), as its image is a nontrivial element of the centreless free product \(C_2*C_p\). This proves the claim.

A Seifert fibration with orientable base would have central infinite regular fibre, whose nontriviality follows already from the actual peripheral injection. A nonorientable base is also impossible: in the oriented total space with one boundary its genuine abelian presentation, after eliminating the one boundary section, has free crosscap generators and the separate finite block on \(h\) and the cone sections with relations \(2h=0,\ n_i x_i+\nu_i h=0\). This block has determinant \(2\prod_i n_i>1\), contradicting the actual \(H_1(S)=\mathbb Z\). Hence \(S\) is not Seifert fibred.

Apply the original fibred-manifold trichotomy [Thurston, *Hyperbolic structures on 3-manifolds, II*, Theorem 0.1 physical p.2 and its proof §5 physical p.19](https://arxiv.org/pdf/math/9801045#page=2). Our actual compact fibre has negative Euler characteristic. A complete finite-volume hyperbolic interior would be homotopically atoroidal in the precise sense stated there, contrary to the actual injective nonperipheral torus map above. The supplied actual \(S\) is not Seifert, so the theorem gives an embedded incompressible torus not isotopic to a boundary component. This step does not mark the new embedded torus by the abstract amalgam edge and says nothing about the ambient old filling.
