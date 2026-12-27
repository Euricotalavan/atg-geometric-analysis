# A genuine cyclic prime branched disk fibre with one branch cycle has an exact mod-prime monodromy polynomial

**R621 — actual cyclic branched fibre register, independent of the source.** Supply a connected genuine regular degree-\(p\) cyclic cover \(F\to D^2\), \(p\) prime, of an oriented disk branched with full order \(p\) at \(b\ge1\) interior marked points. Suppose an actual orientation-preserving homeomorphism of \(F\) commutes with the genuine cyclic deck group and descends to an orientation-preserving disk homeomorphism whose permutation on the \(b\) real branch points is a single cycle. Let \(B\) be its true induced integral \(H_1(F)\) matrix. Then
\[
 \det(XI-B)\bmod p
      =\left(\frac{X^b-1}{X-1}\right)^{p-1}
                      \quad\text{in }\mathbb F_p[X].
\]
This is a genuine mod-\(p\) characteristic polynomial, not a claim that the homological matrix is semisimple. It does not assume the cover is embedded in a known sphere, nor an orientability hypothesis on pseudo-Anosov invariant foliations.

## 1. The actual branched fibre module

Remove disjoint true small normal disks about the \(b\) branch points in the lower disk, with inverse image the corresponding genuine puncture disks upstairs. Write \(D^*\) and \(F^*\) for these ordinary connected covers, with their real oriented puncture meridians. The covering character into \(C_p\) sends each actual positive meridian to a nonidentity element (full local branching). The actual disk monodromy permutes these circles with their positive orientations. Its genuine commuting lift preserves the character (any basepoint adjustment only conjugates a deck-group element, and the cyclic group is abelian), so transitivity of the permutation forces all the positively oriented puncture meridians to have the same nonidentity deck image. Choose that actual image as a generator \(t\) of \(C_p\).

Set \(R=\mathbb F_p[C_p]\) and \(s=t-1\). Then \(R\cong\mathbb F_p[s]/(s^p)\). The real \(b\)-punctured disk has a bouquet-of-\(b\)-circles spine with the oriented puncture meridians as its generating loops, using genuine access paths from a chosen basepoint. Its actual ordinary covering lifts this cellular spine, with one \(R\)-orbit of vertices and \(b\) orbits of edges. In the chosen lifted edge basis the boundary of each oriented lifted edge is \(s\) times the chosen vertex (each lower loop has true deck image \(t\)). Therefore
\[
          H_1(F^*;\mathbb F_p)
          \cong \{(r_1,\ldots,r_b)\in R^b:
                                 s\textstyle\sum_i r_i=0\}.
\]
This is the actual lifted homology, not a presentation by unrecovered relations.

To recover \(F\), cap each true upper puncture rim with its genuine branched disk. Each actual removed downstairs puncture had exactly one upper boundary circle, covering its rim with degree \(p\). The lifted meridian loop around it based at the chosen spine travels through the \(p\) cyclic translates of its edge; closing the genuine access paths gives the ordinary chain \((1+t+\cdots+t^{p-1})e_i=s^{p-1}e_i\) in the \(i\)-th edge, where \(e_i\) is its standard basis vector. A different lifted initial point only multiplies this vector by a power of \(t\), which leaves \(s^{p-1}\) unchanged. Actual cap attachment kills exactly the span of these \(b\) loop classes in first homology, by ordinary homology for attaching disks (the local branch charts determine the rim degree). Thus as a module for the true deck action the ordinary fibre homology is
\[
 {\cal A}=H_1(F;\mathbb F_p)
   \cong
   \{r\in R^b:\sum_i r_i\in s^{p-1}R\}/s^{p-1}R^b
   \cong
   \{w\in R'^b:\sum_i w_i=0\},\quad
      R'=\mathbb F_p[s]/(s^{p-1}).
\]
The final module is freely generated over \(R'\) by the vectors \(e_i-e_b\) for \(1\le i<b\); this holds also when \(b=1\), giving the zero module.

## 2. The genuine permutation action on every augmentation subquotient

There is a natural way to see the monodromy on the quotient \({\cal A}/s{\cal A}\), without identifying the lifted homeomorphism with any chosen word in braid generators. The genuine ordinary punctured covering map \(F^*\to D^*\) sends \(H_1(F^*;\mathbb F_p)\) to the ordinary puncture homology \(H_1(D^*;\mathbb F_p)=\mathbb F_p^b\), sending each upper meridian class killed by its actual cap to \(p\) times the corresponding lower meridian, hence zero. Thus its homology map factors through the capped fibre \({\cal A}\), equivariantly for the genuine monodromy of the branched pair. In the above actual cellular spine it is the coordinatewise augmentation \(s\mapsto0\), with image precisely the sum-zero subspace
\[
                       U=\{x\in\mathbb F_p^b:\sum_i x_i=0\}
\]
and kernel \(s{\cal A}\), by the exact free \(R'\)-module calculation. This also proves the asserted equivariance without requiring the chosen small puncture disks and access arcs to be invariant pointwise: the same natural maps can be taken on the two genuinely punctured surfaces before retracting to their chosen spines, and adding the small collars does not alter homology.

The exact permutation of the positive lower puncture classes is a \(b\)-cycle. Its action on \(\mathbb F_p^b\) has characteristic polynomial \(X^b-1\), and the one-dimensional quotient by \(U\) has the identity action, by the invariant sum-of-coordinates functional. The induced polynomial on \(U\) is therefore exactly \((X^b-1)/(X-1)\), regardless of whether \(p\) divides \(b\).

The actual upper monodromy commutes with the deck action, so preserves the filtration
\[
          {\cal A}\supset s{\cal A}\supset\cdots
               \supset s^{p-2}{\cal A}\supset s^{p-1}{\cal A}=0.
\]
Multiplication by \(s^j\) gives an equivariant isomorphism
\({\cal A}/s{\cal A}\cong s^j{\cal A}/s^{j+1}{\cal A}\) for each \(0\le j\le p-2\) by the actual freeness over \(R'\). Thus all \(p-1\) successive quotient polynomials equal the verified permutation polynomial on \(U\). The characteristic polynomial on the actual full fibre homology is their product. Finally reduction of integral homology to \(\mathbb F_p\) identifies the integral monodromy matrix modulo \(p\) with this actual action, since the connected surface has free integral \(H_1\). This proves the exact claimed polynomial. \(\square\)
