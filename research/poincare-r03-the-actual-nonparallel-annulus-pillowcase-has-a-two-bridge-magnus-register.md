# The actual nonparallel-annulus pillowcase has a two-bridge Magnus register

Keep the genuine genus-two nonparallel annulus chart \((H,J,E,S)\) and the actual signed pillowcase word of [the root-free interior atlas](poincare-r03-every-actual-nonmeridional-interior-rim-of-a-nonparallel-annulus-chart-is-root-free-at-distance-two.md). In each of the two pants rows of the pillowcase, assign the point with first coordinate \(0\) to the actual \(r_1\)-cuff and the point with first coordinate \(1/2\) to the actual \(r_2\)-cuff. The two rows themselves are the true pants on either side of the real meridian \(e=\partial E\). Write \((p,n)\), \(n>0\), for a primitive slope of an actual interior nonperipheral curve other than \(e\). If \(k,t\) are the unchanged actual bank basis and \(m\ne0\) is the genuine winding, the least nonzero homogeneous Magnus term of its bank word, read up to sign, has the following exact entries.

* For \(n\) odd and \(p\) odd the curve is nonseparating on the old level, its term has degree one and is \(\pm2mX\).
* For \(n\) odd and \(p\) even the curve is separating on the old level, its term has degree two and is \(\pm m(YX-XY)\).
* For \(n\) even the curve is nonseparating on the old level but has zero bank homology. There is a genuine two-component two-bridge link auxiliary determined by this marked pillowcase. Write \(l\) for its linking number in any fixed orientation. If \(l\ne0\), the first term has degree three and is
\[
             \pm m^2 l(2XYX-X^2Y-YX^2).
\]
If \(l=0\), the Magnus terms through degree three all vanish, with no exact further degree asserted. The linking integer is read up to sign by the finite genuine sign-area formula in §2. In particular \(n\equiv2\bmod4\) forces the degree-three case even though the whole old bank homology vanishes.

The auxiliary is constructed from two actual trivial tangles with the supplied marks. It is not a replacement for \(H\), an identification of the original knot or a statement about the latter's ambient group.

## 1. Actual slope signs and an actual two-tangle comparison

Write the four points as \((x,y)\) with \(x,y\in\{0,1/2\}\) in the actual pillowcase parametrization. The two lifts of a primitive \((p,n)\)-curve are lines at opposite offsets of \(nx-py\) modulo one. Its quotient therefore separates the two points where that expression is zero from the two where it is \(1/2\). When \(n\) is even the partition is into rows, when \(p\) is even and \(n\) is odd it is into columns, and when both are odd it is into the two diagonals. On restoring the old \(r_i\)-collars, the column partition keeps each real pair of matched cuff copies on the same side and the curve remains separating; both other partitions cross the matching and yield an original nonseparating curve. This uses the genuine old cuff pairs, not a relabeling of them according to the new slope.

Use the actual two cyclic generators of the capped pants before their substitution into the bank, writing them as \(a,b\). Fix their orientations so that their actual bank images are \(k^m,t k^m t^{-1}\). With the above labelling, the fixed signs of the two pants can be taken as \(s,-s\), \(s\in\{1,-1\}\). To verify this relative sign without choosing a picture of the torus, use the real vertical \((0,1)\)-curve: its two strip signs \(\varepsilon_0,\varepsilon_1\) agree in the pillowcase, whereas it is separating on the old level and so must have zero \(H\)-homology. The two same-direction \(k^m\) images force \(s_1=-s_0\). This is the only sign normalization used below.

Now take one actual trivial two-string tangle in a ball with its dividing disk rim marked by the real \(e\) on the four-punctured sphere. Take another actual trivial two-string tangle in a second ball, and identify its four named marked points by a homeomorphism of the four-punctured sphere so that its dividing disk rim becomes the actual slope \((p,n)\). Such a marking exists: any separating two-pair divide of that sphere can be matched to the standard divider by maps of the two twice-punctured disks with the indicated ends. Glue the balls by the resulting oriented gluing of their boundary spheres, giving the standard \(S^3\) with an actual two-bridge link. The two arc pairings agree exactly in the row partition, so this auxiliary is two-component exactly when \(n\) is even. The meridians of its two first-tangle arcs are \(a,b\) with the chosen orientations.

The actual complement of each trivial tangle is a genus-two handlebody. Cutting its genuine divider disk leaves two solid tori with the actual meridians of those two arc removals as core generators. From the four-holed interface, the map to its group kills exactly the normal closure of the divider curve: on cutting and capping the divider the two pants become annuli, whose generators are exactly those meridians, and the separating disk gives their free product. Consequently van Kampen identifies the auxiliary link group, with its actual first-tangle meridian generators, as
\[
                         F(a,b)/\langle\!\langle \omega\rangle\!\rangle ,
       \qquad
           \omega=\prod_{i=0}^{n-1} a^{A_i}b^{B_i},
\]
where \(\omega\) is the actual old pillowcase word **before** substitution into \(H\). In the notation of the atlas \(A_i=s\varepsilon_{2i}\), \(B_i=-s\varepsilon_{2i+1}\). It is legitimate to choose the actual straight-lift phase \(u=0\), in which
\[
 \varepsilon_j=
 \begin{cases}
             +1,& jp\bmod 2n<n,\\
             -1,& jp\bmod 2n\ge n .
 \end{cases}
\]
Choose \(2n x_0\) strictly between zero and one for that phase; none of the real arcs goes through a branch point. The comparison uses the same actual cuff-to-pant accesses already fixed in \(H\).

## 2. The finite lower-degree register and its actual link interpretation

Let \(N_2=F(a,b)/\Gamma_3F(a,b)\), with the central commutator \(c=[a,b]=aba^{-1}b^{-1}\). If \(n\) is even, \(p\) is odd and each parity of the sign sequence visits its full parity coset modulo \(2n\). Each half interval then has the same number of positive and negative residues in that parity, hence \(\sum A_i=\sum B_i=0\). In \(N_2\) the word is \(c^E\), where the exactly signed exponent, in our word convention, is
\[
                     E=\sum_{i=0}^{n-1} B_i\sum_{j=0}^{i} A_j .
\]
Indeed moving a \(b^B\) past a following \(a^A\) inserts \(c^{-AB}\); using the zero total sums gives the displayed form. In particular \(E\equiv\sum_{i=0}^{n-1}(i+1)=n/2\bmod2\) when \(n\) is even.

The cyclic commutator subgroup of the auxiliary's class-two quotient has defining relation \(c^{\pm l}=1\), with no further relation on \(c\). This can be checked by the ordinary marked Wirtinger presentation in class two. Choose one meridian on each component. Successive arc generators are that component's meridian times a central power of \(c\), from the conjugation rule at each undercrossing. A self-component crossing changes no exponent, since the two arc generators project to the same meridian and differ only by a central element. An undercrossing by the other component changes the exponent by its oriented sign, with a single global reversal on one component according to the commutator convention. Eliminating each successive arc generator leaves just the two closing equations; each sum of the mixed undercrossing signs along one component is the oriented linking number (the signed planar intersections of the two projected components cancel, so their over and under sums agree). Therefore the closing equations give precisely \(c^{\pm l}=1\), including no relation if \(l=0\). This direct presentation also shows there is no hidden relation on the two abelian meridian coordinates. Comparing with the actual two-tangle presentation and its two same marked meridians proves \(|E|=|l|\). For example \(p=3,n=8\) gives respectively \(A_i/s=(1,1,-1,1,-1,-1,1,-1)\) and \(B_i/s=(-1,1,1,-1,1,-1,-1,1)\), and the exact sum is zero.

Finally use the [integral Magnus embedding recalled by Labute, physical PDF p. 1](https://www.math.mcgill.ca/labute/papers/RTF1-rel.pdf#page=1), with \(k\mapsto1+X,\ t\mapsto1+Y\), and substitute the actual \(U=k^m,V=t k^m t^{-1}\) for \(a,b\). Their degree-one terms agree, while
\[
                  V-U=m(YX-XY)+\text{terms of degree at least three}.
\]
The first term of \([U,V]-1\) is \(m^2(2XYX-X^2Y-YX^2)\) in degree three: interchange the order of \(UV\) and \(VU\) and retain the first commutator of \(mX\) with \(m(YX-XY)\). The image of every word of \(\Gamma_3F(a,b)\) begins in degree at least four, since all commutators of \(U,V\) start in degree three. Thus for \(n\) even the actual bank word begins through degree three as \(1+Em^2(2XYX-X^2Y-YX^2)\). This proves the cubic test and the claimed scope when \(E=0\).

When \(n\) is odd and \(p\) odd, the two parity cosets visit the two opposite counts in the positive half interval, so \(\sum A_i=\sum B_i=\pm1\). The true bank abelianization is then \(\pm2m[k]\). When \(n\) is odd and \(p\) even, both index parities visit the same coprime orbit in one residue parity class, hence \(\sum A_i=-\sum B_i=\pm1\). Modulo abstract commutators the word is \(a^{\pm1}b^{\mp1}\); those commutators start only in degree three after the actual substitution. So the surviving degree-two term is \(\pm m(YX-XY)\). The terms stated are unchanged up to sign by reversing or conjugating the actual old rim.