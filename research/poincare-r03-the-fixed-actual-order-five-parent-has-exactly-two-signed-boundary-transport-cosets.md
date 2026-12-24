# The fixed actual order-five parent has exactly two signed boundary transport cosets

Use the [actual fixed order-five parent \(P_5\)](poincare-r03-the-noncyclic-four-sector-residue-has-one-fixed-actual-annular-genus-two-parent.md), with its true annulus \(E\) and cut four-holed sphere \(S\). Let \(J=\pi_1(P_5)\) and \(K=\pi_1(\partial P_5)<J\), using a basepoint on the old vertical boundary of the once-punctured torus product. Denote the two boundary strips of the restored annular handle by \(L_0,L_1\), labeled by their lower feet. There is an actual spanning transport \(y\) from the first to the second lower rim through their old attaching annulus, closed by true \(S\) access paths, such that
\[
 \{K g K:g\in J\setminus K,\ K\cap g K g^{-1}\ne1\}
              =\{K y K,\ K y^{-1}K\}.
\]
The two double cosets are distinct. In each case the whole intersection is the infinite cyclic group of the corresponding actual \(E\)-lift, conjugated by the indicated boundary mark. The positive and negative transport exchange the two directed strip labels. This computes exactly the exceptional boundary conjugacies for this fixed parent; it does not decide which cap fillings occur or upgrade an arbitrary singular homotopy to an embedded annulus.

## 1. Compute the actual old \(S\) cosets in the cut product

Write \(G=\pi_1(F)=\langle x,y\rangle\) in the based punctured-torus marking, with lower core \(x\), basepoint on the old outer boundary, and boundary loop \([x,y]\) up to one shared orientation choice. Cutting on \(x\) gives the actual lower pair of pants with image \(\langle x,yxy^{-1}\rangle\): the second rim is the other true copy of \(x\), accessed using a once-crossing span, with precisely this conjugating convention. Its access loop through the old attaching annulus is \(y\). Choose the upper core \(b=xy^3xy^2\) and upper dual \(v=yxy^2\). These result from the based torus elementary moves \((u,w)\mapsto(uw,w)\) twice, \((u,w)\mapsto(u,wu)\) once, and \((u,w)\mapsto(uw,w)\) once, applied to \((x,y)\). Both elementary moves preserve \([u,w]\) exactly; they are the elementary punctured-torus twist changes with the same boundary basepoint. Thus the upper core is the true slope \((2,5)\), its other rim is \(vbv^{-1}\), and no unrecorded upper basepoint conjugation is inserted. Equivalently choose these two pairs as simultaneous physical cut markings by keeping the common once-punctured-torus boundary fixed. The old \(S\) is its lower and upper cut pants joined along the real vertical boundary annulus. Its image is therefore exactly
\[
                         H=\langle x,yxy^{-1},b,vbv^{-1}\rangle<G .
\]
The \(S\)-injection is also known from the fixed-parent theorem.

Here is a full finite subgroup computation. The based immersion graph has vertices \(0,\ldots,5\), basepoint \(0\), and positive edges
\[
 0\xrightarrow y1\xrightarrow y2\xrightarrow y3\xrightarrow x4
       \xrightarrow y5\xrightarrow y0,\qquad
 0\xrightarrow x0,\quad1\xrightarrow x1.
\]
Include the reverse edge with inverse label in every case. It is an immersion in the \(x,y\) rose. In the spanning tree given by the first five edges of the long circuit, the three based generators are \(x,yxy^{-1},y^3xy^2=x^{-1}b\). Also \(v\) goes from \(0\) to \(3\), and \(b\) reads a loop at \(3\), so \(vbv^{-1}\) is present. These observations prove exactly that the graph carries \(H\), with no abstract change of the physical rim generators.

For reproducibility the ordered off-diagonal fibre product has the following complete list of components. A pair \(ij\) means first vertex \(i\), second vertex \(j\). Follow any edge simultaneously with the same label in the two coordinates.
   
| Component vertices | Positive edges |
| --- | --- |
| \(01,12,23,45,50\) | \(01\xrightarrow x01;\ 45\xrightarrow y50\xrightarrow y01\xrightarrow y12\xrightarrow y23\) |
| \(05,10,21,32,54\) | the coordinate transpose of the previous row |
| \(02,13,14,25,30,40,51\) | \(02\xrightarrow y13\xrightarrow x14\xrightarrow y25\xrightarrow y30\xrightarrow x40\xrightarrow y51\xrightarrow y02\) |
| \(03,04,15,20,31,41,52\) | the coordinate transpose of the previous row |
| \(24,35\) | \(24\xrightarrow y35\) |
| \(42,53\) | the coordinate transpose of the previous row |
| \(34\) and \(43\), two isolated vertices | none |

This table gives two oriented rim-pair registrations at each foot: the \(x\)-loops are based at \(01,10\); the two length-seven cycles read \(b\) based at \(30,03\). All nontrivial simultaneous closed paths off the diagonal are in these four cyclic components. Thus \(H\cap qHq^{-1}\) is either trivial or cyclic for \(q\notin H\), and any nontrivial such intersection is conjugate in \(G\) to one of the actual two foot cyclics. To justify the fibre-product interpretation directly, use the full covering graph of the rose for \(H\) and its ordered pairs, where a pair component records two cosets and its loop group records their stabilizer intersection. Any cyclically reduced nontrivial loop projects into the finite core in each coordinate. Also any reduced path between vertices of the finite core stays in that core, since a path entering an attached covering tree would have to backtrack to return. So passing to the full covers neither creates a new cyclic component nor joins any two of the cyclic components displayed here.

We also need the one-foot power test, not just the double-coset list. The only vertices at which a nonzero power of \(x\) closes are \(0,1\). For \(b\), the single-word transition \(xy^3xy^2\) is defined at \(0,3\) only and fixes both. Thus only \(0,3\) support any nonzero power of \(b\); negative powers give the same closed circuits reversed. Each listed power location is precisely an actual rim at that foot, and contains the full generator. In particular an ambient incident edge at this vertex whose cyclic stabilizer has a nontrivial intersection with \(H\) is already one of the actual boundary incident edge cosets.

## 2. Propagate the exact registers in the genuine annulus tree

The genuine cut at \(E\) gives the Bass–Serre tree \(T\) of \(J\), with vertex group \(G\) and one oriented edge type from the lower to the upper real foot. Its two primitive foot cyclics are nonconjugate even up to inversion; within one vertex, any two **distinct incident ambient edges** have cyclic stabilizers with trivial intersection, by free-group maximal cyclic malnormality. The actual boundary cut with vertex \(S\) and strips \(L_0,L_1\) gives its subtree \(T_K\subset T\), using the locally injective true edge-coset map in the fixed-parent proof. Each boundary edge stabilizer is the full ambient edge stabilizer, and each boundary vertex stabilizer is the actual \(H\) there. There is one boundary orbit of vertices and there are exactly the two named oriented edge orbits.

Take \(g\notin K\). At a common vertex of \(T_K\) and \(gT_K\), write its two representatives as \(k G\) and \(g k'G\) with \(k,k'\in K\). Then \(q=k^{-1}gk'\in G\setminus H\). The two vertex group germs become \(H,qHq^{-1}\) under conjugation by \(k^{-1}\). If the two subtrees shared two different edges at this vertex, their intersection of vertex groups would contain both full ambient edge cyclics. Their intersection is cyclic or trivial by §1, which is impossible for two different true ambient edge stabilizers: both are infinite cyclic and have trivial mutual intersection. Since the subtrees are convex, their overlap consists of at most one edge. It follows that a nontrivial element of \(K\cap g K g^{-1}\) cannot act hyperbolically on \(T\), as its axis would belong to both subtrees.

If such an element is elliptic, its fixed subtree in \(T\) is either one vertex or one edge, by the ambient incident-edge rule. Its fixed set meets each invariant subtree \(T_K\) and \(gT_K\), by projection of a fixed vertex to each subtree. If it fixed only one vertex, the nontrivial cyclic-overlap calculation at that common vertex would make it fix an actual incident ambient edge, contradiction. If it fixes an edge, each invariant subtree contains at least one endpoint. The one-foot power test in §1 at that endpoint includes the full actual incident edge in that invariant subtree; this is the same test on the upper end, using \(b\) instead of \(x\). Thus both subtrees share the same true edge. They share nothing else, so their full subgroup intersection is exactly that edge stabilizer: each group contains it, and a group element belonging to both preserves the common single edge with no inversion.

Finally select at the lower base vertex the boundary edge lifts \(e_0,e_1\) for \(L_0,L_1\). Their full lower stabilizers are \(\langle x\rangle,y\langle x\rangle y^{-1}\), so \(y e_0=e_1\) by the unique ambient edge for a given lower cyclic stabilizer. For an overlap edge between \(T_K\) and \(gT_K\), the corresponding boundary edges before translating cannot belong to the same \(K\)-orbit: transporting the two with elements of \(K\) would reduce \(g\) to an ambient edge stabilizer already in \(K\). The only ordered possibilities are \(L_0\) to \(L_1\) or \(L_1\) to \(L_0\). Translating the edge lifts by \(K\) on each side reduces \(g\) respectively to \(y\) or \(y^{-1}\) modulo the full edge stabilizer, itself contained in \(K\). Those two elements realize both possibilities, and their double cosets cannot coincide since the unique overlap edge has the indicated ordered pair of distinct boundary labels, unchanged by left or right multiplication by \(K\). This is a marked transport computation across the original real annulus, not a relabeling by an arbitrary abstract surface isomorphism.
