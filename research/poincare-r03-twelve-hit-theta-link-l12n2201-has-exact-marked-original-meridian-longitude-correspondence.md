# The actual twelve-hit theta L12n2201 exterior has all four original peripheral markings

Use the genuine four-cusp theta–theta exterior and [true \(U,V,W,W'\) bases](poincare-r03-genus-two-twelve-hit-separating-filling-pairs-have-two-actual-four-cusp-charts.md), §2. Its [bare triangulation identifies the exterior of \(L12n2201\)](poincare-r03-twelve-hit-theta-exterior-is-the-exact-tetrahedral-census-link-l12n2201.md). The following genuine meridian–longitude pairs of the actual link, in its diagram component order \(a,b,c,d\) defined below, simultaneously match the four true original torus groups:
\[
\begin{array}{c|c|c|c}
\text{link component}&\text{marked port}&\text{meridian}&\text{longitude}\\\hline
a&U&x&yx^{-1}\\
b&V&u&vu^{-1}\\
c&W&p^{-1}&q^{-1}p^{-2}\\
d&W'&s^{-1}&r^{-1}s^{-1}
\end{array}
\]
The two final rows each use one common peripheral conjugator. The exact basis signs refer to the same PD convention below; the homeomorphism is allowed to reverse the global orientation. In particular for actual original slopes \(x^\alpha y^\beta,\,u^\kappa v^\lambda,\,q^\gamma p^\delta,\,r^\mu s^\nu\), the diagram's simultaneous coefficient pairs are
\[
        (\alpha+\beta,\beta),\quad(\kappa+\lambda,\lambda),\quad
        (2\gamma-\delta,-\gamma),\quad(\mu-\nu,-\mu).
\]
No canonical census basis, separate cusp reflections, or unspecified numerical conversion is used.

## 1. Actual link diagram and based longitude data

The [official SnapPy HT entry \(L12n2201\)](https://github.com/3-manifolds/snappy_manifolds/blob/23178e3b85d7584616b90a620e8470c421e09a22/manifold_src/original_manifold_sources/HT_links.csv#L65583) stores the signed alphabetical code
\[
                   \texttt{ldccccdeGacjBKLfIH.000111111000}.
\]
Use [Spherogram's signed DT conversion](https://github.com/3-manifolds/Spherogram/blob/master/spherogram_src/codecs/DT.py), in particular the DTvertex, flip, PD_tuple and DTcodec definitions. The prefix gives twelve crossings, four components, and six traversal labels per component. In the following traversal, edge \(i\) leaves visit \(i\), with six-term cyclic blocks \(1,\ldots,6\), \(7,\ldots,12\), \(13,\ldots,18\), \(19,\ldots,24\). For replay, a letter on the \(k\)-th crossing gives the even partner \(2|\text{letter index}|\) to the odd label \(2k-1\); uppercase means the even partner is over. Initially place the incoming edge of the earlier visit at slot 0, its outgoing edge at slot 2, and those of the later visit at slots 1 and 3; each flip bit exchanges slots 0 and 2. Start the cyclic quadruple at the incoming under edge, as in the physical [PD convention](https://katlas.org/wiki/Planar_Diagrams). The tuples obtained are
\[
\begin{gathered}
(7,1,8,6),(9,3,10,2),(4,13,5,14),(1,7,2,12),(5,9,6,8),(19,10,20,11),\\
(18,3,13,4),(14,22,15,21),(16,24,17,23),(11,24,12,19),(20,18,21,17),(22,16,23,15).
\end{gathered}
\]
The four real components are the four successive six-visit blocks. Their actual meridian labels on edges, in one common convention, are
\[
\begin{array}{c|ccc}
 &\text{unprimed}&\text{single prime}&\text{double prime}\\\hline
a&6,1&2,3,4&5\\
b&12,7&8,9&10,11\\
c&17,18&13,14&15,16\\
d&23,24,19&20&21,22
\end{array}
\]
At an under crossing the arriving \(z\) becomes \(w^{-1}zw\), with \(w\) positive when the oriented over path goes from the second to fourth listed edge, and inverse otherwise. The twelve multipliers in tuple order are
\[
a^{-1},(a')^{-1},c',b^{-1},(b')^{-1},b'',a',(d'')^{-1},d^{-1},d,c^{-1},(c'')^{-1}.
\]
The actual under-crossing row orders in the based component traversals are \((4,3,5),(1,2,10),(7,8,9),(6,11,12)\). Thus following the true parallel push-off gives the following **based** longitudes, with zero self-linking because all crossings are between distinct components:
\[
 \ell_a=b^{-1}c'(b')^{-1},\quad \ell_b=a^{-1}(a')^{-1}d,\quad
 \ell_c=a'(d'')^{-1}d^{-1},\quad \ell_d=b''c^{-1}(c'')^{-1}.
\]
The Wirtinger relations eliminate the eight other labels: \(a'=b a b^{-1},\ b'=a b a^{-1},\ c'=(a')^{-1}c a',\ a''=(c')^{-1}a'c',\ b''=a'b'(a')^{-1},\ d'=(b'')^{-1}d b'',\ d''=c d'c^{-1},\ c''=d''c'(d'')^{-1}\). The remaining conditions are exactly the four full meridian–longitude commutations.

## 2. Exact two-way reduction with the simultaneous original markings

In the link group set \(x=a,\ u=b,\ y=\ell_a a,\ v=\ell_b b\), and write
\[
 G=u x u^{-1},\quad J=x u x^{-1},\quad C=u y u x^{-1},\quad D=x v x u^{-1}.
\]
Then \(a'=G,\ b'=J,\ c'=C,\ c=G C G^{-1},\ d=G D G^{-1}\). These equalities before the last two meridian relations follow from \(y=\ell_a a,\ v=\ell_b b\) and are reversible. The first two true meridian relations are exactly \([x,y]=[u,v]=1\). Work in this free product of two torus groups until imposing the remaining relations. Write \(K=xy,\ H=uv\); set
\[
 q=u y H K v,\quad p=C^{-1},\quad r=u y H y,\quad s=D^{-1},\quad
 L=xvKHy u,\quad R=u y HKv x .
\]
The simultaneous \(G^{-1}\) conjugation sends \(c,d\) to \(C,D\), respectively. In the same basing the two true longitudes become
\[
 G^{-1}\ell_cG=C q^{-1}C,\qquad G^{-1}\ell_dG=D r^{-1}.
\]
For exact replay put \(D_*=G^{-1}d''G=C J^{-1}D J C^{-1}\). Then the left sides are \(G D_*^{-1}D^{-1}\) and
\[
              J C^{-1}\bigl(D_*G^{-1}C G D_*^{-1}\bigr)^{-1}.
\]
Reducing adjacent same-factor syllables using only the two torus commutations gives respectively
\[
 C v^{-1}K^{-1}v^{-1}x^{-1}
       \quad\text{and}\quad D y^{-1}H^{-1}y^{-1}u^{-1},
\]
which are precisely \(C q^{-1}C\) and \(D r^{-1}\). In particular the two remaining actual link relations, written as \(W^{-1}g W g^{-1}\) with \(g=C,D\), give \(L R^{-1}\) and \(R L^{-1}\), respectively, in that free product. For the first, the ordered syllables are \(x,v,K,H,y,u,x^{-1},v^{-1},K^{-1},H^{-1},y^{-1},u^{-1}\); the second uses the reverse exchange \(R L^{-1}\). This is exactly the genuine theta relator from the actual marked twelve-hit chart. Conversely the same formulas for \(a,b,c,d\) and the eight eliminated labels give the inverse isomorphism. The last two longitudes in the table follow by the true peripheral commutations after this one relation is imposed.

Both true exteriors are irreducible and boundary-irreducible, since their interiors are the same complete hyperbolic exterior by the exact census identification. They are sufficiently large: a nonzero integral \(H^1\) class restricting nontrivially to boundary (for instance one detecting \(x\)) admits an actual proper oriented representative in dual relative homology, compressible until incompressible, discarding spheres and retaining an essential component as its boundary homology is nonzero. [Waldhausen, Corollary 6.5, printed p. 80](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=26) realizes the verified peripheral-preserving group isomorphism by a homeomorphism of the actual compact cores. This carries every prescribed original filling to the four marked link fillings displayed above; none requires a separately chosen conjugacy for an individual slope. It does not by itself classify the possible simultaneous closed restorations.