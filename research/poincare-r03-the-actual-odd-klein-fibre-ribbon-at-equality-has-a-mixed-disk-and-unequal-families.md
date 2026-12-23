# Equal winding and fibre genus restrict the actual odd Klein–fibre ribbon

In the genuine primitive hyperbolic cusp and fibre of the [native Klein–fibre comparison](poincare-r03-the-actual-primitive-klein-cuff-winding-does-not-exceed-its-fibre-genus.md), suppose \(q=G\) and the two actual negative arc families have odd sizes \(m,n\). If the actual Alexander polynomial is \((t^{2G+1}+1)/(t+1)\) up to an invertible Laurent monomial, then the orientable fibre ribbon complement is a mixed disk and one annulus, and the two families have unequal sizes. In particular the twelve-framed row \((p,q,G)=(7,3,3)\) requires the actual \(1+5\) family sizes, with a mixed disk and both pure boundary circuits on the annulus. At the eight-framed row \((5,2,2)\) the same complement is forced, with sizes \(1+3\), but the row is not excluded. A singleton in the annular complement is not assumed separating.

## 1. Actual complementary regions and closed-curve homology

Keep the actual endpoint orders and arcs of the cited comparison. On the capped oriented fibre write \(a_i,b_j\) for their integral homology classes, oriented from smaller to larger endpoint. The ribbon has three boundary cycles: pure \(A\), pure \(B\), and mixed, with boundary homology classes, up to orientation,
\[
          R_A=a_1-a_2+\cdots+a_m,\quad
          R_B=b_1-b_2+\cdots+b_n,\quad R_A+R_B.
\]
This is the same actual cyclic face walk \(i\mapsto 1+\operatorname{mate}(i)\) in the two blocks. Its core has independent homology generators \(a_i,b_j\) before adding complementary regions. The complementary regions have total Euler characteristic one and three boundary circles. A connected compact orientable region of genus \(h\) with \(b\) boundaries has Euler characteristic \(2-2h-b\), so the only possibilities are three components with total genus one (two disks and one once-holed torus), or two planar components (one disk and one annulus). In the former case attaching the complementary regions kills exactly the boundary span \(\langle R_A,R_B\rangle\) in ribbon homology, since each has just one boundary. In the latter case gluing the actual annulus identifies its two boundary classes with opposite boundary orientations; their sum already equals minus the actual disk boundary from the ribbon's fundamental chain. Therefore the kernel of ribbon homology in the capped fibre is exactly the one disk relation. This also follows from Mayer–Vietoris, keeping the two genuine annulus incidences rather than capping them separately.

Exactly as in the [two-even-family monodromy computation](poincare-r03-the-actual-even-even-klein-fibre-ribbon-cannot-realize-equal-winding-and-fibre-genus.md), the real product after opening the fibre can be parametrized so that the actual cusp tracks are vertical and shift forward by one upon restoration. The real \(P\)-strips and remaining quadrilateral give on the capped fibre homology
\[
        F a_i=a_{i+1}\ (i<m),\qquad F b_j=b_{j+1}\ (j<n),\qquad
        F a_m+F b_n=-a_1-b_1 .
\]
The signs come from the true four endpoints \(1,m+1,2m+1,2m+n+1,1\) as the oriented quadrilateral is followed. No orientation assumption on the complement of the ribbon is needed beyond its being part of the oriented fibre. In particular
\[
       F R_A=-R_A+a_1+F a_m,\qquad F R_B=-R_B+b_1+F b_n .
\]
These identities hold also for a size-one family.

## 2. The forced mixed disk, and the equal-family obstruction

If there are two disks and a once-holed torus, \(R_A=R_B=0\) on the capped fibre, so \(F a_m=-a_1,\ F b_n=-b_1\). The \(a\)-span and \(b\)-span are invariant, each with its displayed alternating relation and no other. For an odd size \(d\), the actual shift with last image negative first has polynomial \(t^d+1\) before the relation; the relation line is the \(-1\) eigenline, so the quotient has polynomial \((t^d+1)/(t+1)\). For each block size \(d>1\), its factor has a primitive \(2d\)-th root. For this to be a root of the supplied polynomial requires \(d\mid m+n+1\). If both \(m,n>1\), this would force \(m\mid n+1\) and \(n\mid m+1\), impossible: the larger odd size is either equal (not dividing its successor) or at least two greater. If one block has size one, the other has odd size \(d\ge3\) and the same implication would require \(d\mid d+2\), also impossible.

If the complement is disk plus annulus and the disk is pure \(A\), then \(R_A=0,R_B\ne0\), so the same monodromy identities give \(F a_m=-a_1,\ F b_n=-b_1,\ F R_B=-R_B\). This forces \(-1\) to be a root, contrary to the Alexander polynomial of any knot in an integral homology sphere (its evaluation at \(-1\) is odd by reduction modulo two). The pure \(B\) case is identical with interchanged labels. Thus only the mixed disk and annulus can remain.

In this remaining case, if \(m=n=d\), put \(c_i=a_i+b_i\) with the actual synchronized slot order. They form an invariant rank-\((d-1)\) rational subspace: the only relation among them is \(c_1-c_2+\cdots+c_d=0\) from the mixed disk, while \(F c_i=c_{i+1}\) for \(i<d\) and \(F c_d=-c_1\) by the quadrilateral. Consequently \((t^d+1)/(t+1)\) divides the actual Alexander polynomial. Here \(d=G\) is odd and at least three. A primitive \(2d\)-th root cannot be a root of \((t^{2d+1}+1)/(t+1)\), since \(d\) does not divide \(2d+1\). This proves the unequal-size restriction. The eight- and twelve-framed conclusions follow from the [actual coherent-chain polynomials](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md) on the very same marked cuff.
