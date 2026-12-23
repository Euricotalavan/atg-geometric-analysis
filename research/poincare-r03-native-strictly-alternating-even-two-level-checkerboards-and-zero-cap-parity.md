# Strictly alternating even two-level shadows have a zero-framed even-crosscap cap

Let an actual oriented knot \(J\) in the collar of a closed orientable genus-two surface \(S\) in an actual integral homology sphere \(Y\) have a genuine two-depth diagram with one simple over-arc and one simple under-arc. Assume its oriented projected class is zero in \(H_1(S;\mathbb Z)\), and the signs along its over-arc strictly alternate through \(n>0\) crossings, with \(n\) **even**. Use the actual meridian \(\lambda\) and homological longitude \(\ell\) of \(J\). The two true checkerboard surfaces are an orientable Seifert surface of genus \(g\), and a nonorientable surface of even crosscap genus \(h\ge2\), both with the actual \(J\) boundary and with framing \(\ell\). They satisfy \(2g+h=n+4\). The actual longitude cap along the latter separates an orientation-twisted interval bundle from its actual complementary block; its canonical two-sheeted cover is obtained by joining two copies of that block by the orientation-double product. No identification of the complementary block, no claim of fibering, and no exclusion of an original marked filling is made.

## 1. Physical checkerboards and their actual framings

Choose the orientation convention with initial over sign positive. The [signed-height rule, §1](poincare-r03-native-all-hit-signed-height-walk-and-monochrome-shadow-obstruction.md) gives actual integer face heights with left-minus-right one along each edge. The real complementary regions have constant heights on all their rims, because the whole projection is zero in surface homology. The over left heights are \(0,-1,0,-1,\ldots,0\) and the reversed under walk has the same alternating edge heights, although it may use different crossing labels in each sign. At a positive crossing the oriented-smoothing quadrants have heights \(0,-2\); the other two have \(-1,-1\). At a negative crossing the over-left before the crossing is \(-1\); its oriented-smoothing quadrants again have heights \(0,-2\) and the other two \(-1,-1\). These are the actual quadrant equalities of the signed-height rule (at a positive crossing the oriented smoothing uses the extreme quadrants \(b,b-2\) for over-left \(b\), and at a negative one \(b+1,b-1\)).

Color the supplied real regions by height parity. Their small offset interiors at middle height, joined by the actual three-dimensional checkerboard bands in the disjoint real crossing boxes, give the two embedded spanning surfaces. Allow the real region components to have genus or several rims; none is replaced by a disk. Each component in the construction meets the old boundary knot along some graph edge, so each surface is connected because \(J\) has one boundary component. For the even color, height-zero regions are on the physical left of every incident directed edge; orient them as \(S\). Height-minus-two regions are always on its right; orient those against \(S\). Since the supplied components cannot mix heights, these choices match \(J\) on every old boundary arc, and the two even band sides follow its oriented smoothing at each crossing. Each band therefore extends these real region orientations. Thus it is orientable. For the odd color every crossing is the other local checkerboard type: its two selected corners pair two incoming or two outgoing rays. An orientation of the surface would orient its single boundary \(J\) or the reverse, and cutting any oriented band would then give the orientation-preserving local smoothing. Such a smoothing is not those odd corners. Hence the odd surface is nonorientable.

In the [checkerboard incidence rule of Boden–Chrisman–Karimi, Figure 7 and Lemma 2.4](https://arxiv.org/pdf/2107.00426#page=15), the odd color is type II at every crossing. With the arrows of their type-II picture and shaded sectors above and below, the ascending-over strand gives both positive incidence and the positive ordered over/under tangent determinant; changing which is over reverses both. Thus all its signed contributions are twice the ordinary crossing signs up to a single common sign convention. Their sum is zero because the number of positive and negative crossings is the same. For this actual nullhomologous knot the relative collar linking used in the lemma equals ordinary linking in \(Y\): both knot and chosen parallel have interior bounding chains in \(S\times I\), so no top-surface residual cycle in the relative linking definition is needed. The normal push-off that misses the surface is the actual surface framing, since the boundary in-surface ray and the disjoint normal ray differ by the same quarter-turn along the whole rim in its genuine tube. Therefore the odd surface parallel has linking zero and longitudinal coefficient one, giving the literal \(\ell\), not merely a congruence. The even oriented surface gives the same slope by ordinary Seifert framing.

The actual complementary regions of the graph have total Euler characteristic \(\chi(S)-\chi(\text{ribbon})=n-2\), since the connected \(n\)-vertex, \(2n\)-edge ribbon has characteristic \(-n\). Each checkerboard adds its own \(n\) bands, so
\[
                    (1-2g)+(1-h)=(n-2)-2n=-n-2,
                    \qquad 2g+h=n+4.
\]
In particular the asserted parity is also a check from the actual two surfaces, rather than a separately imposed Gauss-word parity.

## 2. The marked zero cap and its mod-two normal class

Cap the odd surface by one meridian disk of the **actual** \(\ell\)-solid torus. The resulting closed nonorientable surface \(F\) is one-sided, because the total space \(Z=E(\ell)\) is oriented. Its mod-two class is nonzero: the true \(\ell\)-filling core crosses its actual cap disk once. Since \(H_1(Z;\mathbb Z)=\mathbb Z\) for an actual homological-longitude filling of an IHS knot, its mod-two dual is the reduction \(\bar\chi\) of the primitive integral class. For the inclusion \(i:F\to Z\), the normal-line class is \(w_1(\nu_F)=i^\ast\bar\chi\): a small normal perturbation of a loop in \(F\) counts exactly the reversals of its normal line, i.e. the self-intersection with the one-sided surface. Orientability of \(Z\) identifies this with \(w_1(TF)\). The integral class \(\chi\) is represented by a circle-valued map, so \(\bar\chi^2=0\), independently of cup-product torsion conventions. Therefore
\[
    0=\langle i^\ast(\bar\chi^2),[F]_{\mathbb F_2}\rangle
      =\langle w_1(TF)^2,[F]_{\mathbb F_2}\rangle=h \pmod 2,
\]
where the last equality is the usual one-sided-core basis calculation on a closed crosscap-\(h\) surface (each crosscap contributes one to the diagonal mod-two intersection form). This gives an independent ambient obstruction to odd genus of the zero-framed cap, and does not invoke geometrization.

Choose a regular interval neighborhood of the genuine odd spanning surface, with \(J\) its middle vertical boundary circle. The old \(J\) tube and old \(\ell\)-filling torus split into their two actual radial half pieces along the two slope-\(\ell\) interface annuli, just as for the [crosscap-three half-cap](poincare-r03-native-N2-actual-crosscap-half-cap-and-primitive-complement.md), §2. On the odd-surface side the filled half extends the bundle over the actual cap disk; the other half attaches the genuine surface-framed 2-handle to the outside \(N\). Thus \(Z=W^\ast\cup X\) along the actual orientation double of \(F\), with \(W^\ast\) the genuine orientation-twisted interval bundle and \(X=N[J]\) the actual other half. The mod-two character restricts to the orientation character on \(W^\ast\) and to zero on \(X\), which misses \(F\). Consequently its genuine two-sheeted cover is two copies of \(X\) joined along the two ends of the actual orientation double times \(I\), with the lifted original gluing. Neither \(H_1(X)\), incompressibility of its boundary, nor the once-holed-torus outside geometry used in the centered Klein chart is asserted or inferred from this higher crosscap construction.

## 3. In a reduced actual diagram the two genera have an exact short roster

Assume in addition there is no genuine empty one-edge monogon and no genuine empty pure opposite-sign bigon (you may ask this of the actual reduced chart, not of its original intersection count). For \(n=4j\) the actual genera are
\[
                         (g,h)=(j+1,2j+2);
\]
for \(n=4j+2\) they are one of
\[
                    (j+1,2j+4),\qquad (j+2,2j+2).
\]
These are necessary numerical alternatives only; no existence of every indicated case is asserted. In particular the real odd zero cap is **not a Klein bottle** when \(n\ge4\) and the diagram is reduced.

Here is the literal face-degree count. At an odd-color corner both germs are incoming or both are outgoing, so the sign of edge traversal in a coherent face flips at each corner. Thus every odd face has even length. At every even-color corner, the adjacent germs are one on each of the two actual depth arcs, so the depth changes there. The depth also changes while traversing either of the two joining edges, and nowhere else within an edge. Returning with the initial depth shows that the parity of the length of an even face is the parity of the number of these two joining edges it contains. Each joining edge has exactly one even side, because left and right heights differ by one. Consequently at most two even faces have odd length.

A two-edge face either uses two opposite pure-depth edges or both joining edges: at either crossing a corner always takes adjacent germs, so one joining edge could not pair a pure edge at both ends. The two joining edges cannot themselves make a bigon in this diagram: the first has both ends at minus crossings and the other has both ends at plus crossings, since the under traversal signs alternate starting negative. Thus every two-edge face is of pure opposite depths, and has opposite crossing signs since its over edge is pure between consecutive over visits. Every such face is a deletable bigon if its supplied complementary component is a singleton disk. The same applies to any one-edge monogon. A three-edge face necessarily has even color and uses one joining edge.

For one color \(\tau\) let \(b_\tau\) count its face rims, \(c_\tau\) count its genuine complementary components, and set \(K_\tau=\sum_{B\text{ of color }\tau}(g_B+|B|-1)\), where \(|B|\) is the number of supplied rims of that component. Thus its total complementary Euler characteristic is \(\chi_\tau=b_\tau-2K_\tau\). If \(t_\tau,s_\tau\) are its respective counts of two-edge and one-edge faces, reduction gives
\[
                            2K_\tau\ge t_\tau+s_\tau .
\]
Indeed a singleton of one of these kinds uses positive genus; a grouped component with \(|B|\ge2\) costs at least \(|B|-1\) and hence its doubled cost bounds the number of its counted rims. This is a statement about the actual colors of the supplied complement because face heights cannot mix there.

Each color uses exactly one side of every original edge, so its face lengths sum to \(2n\). For the odd color \(s_-=0\), and all faces except its two-edge ones have length at least four. Hence \(4b_-\le2n+2t_-\). For the even color let \(r_+\) be its number of three-edge faces. The genuine joining-edge count gives \(s_++r_+\le2\), and
\[
                        4b_+\le 2n+2t_++3s_++r_+.
\]
Combining with the doubled-cost inequalities gives \(\chi_-\le n/2\) and
\[
       4\chi_+\le 2n-2t_+-s_++r_+\le 2n+2.
\]
Since \(n\) is even and \(\chi_+\) is integral, \(\chi_+\le n/2\) as well. The checkerboards themselves have Euler characteristics \(\chi_\pm-n\). Thus
\[
                     g\ge\left\lceil\frac{n+2}{4}\right\rceil,
             \qquad h\ge2\left\lceil\frac{n+2}{4}\right\rceil ,
\]
where \(h\) is even by §2. Together with \(2g+h=n+4\) these are exactly the stated necessary pairs. The count does not use a bound on the length of the reduced twist pattern and does not assume that removing some earlier empty move preserved strict alternation.
