# Winding-five signed-two phase: an exact non-spherical triangle of groups

Use the genuine original \((2,5)\) rotation and its actual registered \(S\)-killing in [the rotation and phase note](poincare-r03-rotated-order-two-types-three-divisibility-obstruction.md), §§1, 4–6. Here \(h\) is the actual joint deck-character index. In the invariant case \(r=1\), suppose the actual square exponent is \(e=\pm2\bmod h\) (integrally if \(h=0\)). If \(h=0\) or \(h\ge6\), the actual filled group has a nontrivial quotient, in fact one containing an embedded \(A_5\). This concerns the exact registered horizontal collapse. In particular it applies if there is a genuine reversing old-two, foreign-two meridian whose absolute signed boundary intersection with \(j\) is two, by the same-fibre phase formula of §6 there. It does not assert such a meridian exists, nor treat a zero signed count.

## 1. The exact pre-filling amalgam

Eliminate \(w\) by its genuine unit phase \(X=w^uY\), and use \(Y^2=1\). The remaining quotient presentation is
\[
 \langle X,z,Y\mid [X,z]=1,\quad X^2=z^e,\quad Y^2=1,\quad
                 (XY)^3=1,\quad (zY)^5=1,\quad z^h=1\rangle ,
\]
omitting \(z^h=1\) when \(h=0\). The case \(e=-2\) reduces to \(e=2\) by replacing \(z\) by \(z^{-1}\), since \(z^{-1}Y\) is conjugate to \((zY)^{-1}\) by the real \(Y=Y^{-1}\) in this quotient. For finite \(h\) representing \(e\) by the actual residue two uses only \(z^h=1\). Set \(V=Xz^{-1}\) and \(A=zY\). Then before the final \(z^h\) relation the presentation becomes
\[
 \langle A,V,Y\mid A^5=V^2=(VA)^3=Y^2=1,\quad
                      YVY=A^{-1}VA\rangle .
\]
Indeed \(V^2=1\), \((XY)^3=(VA)^3\), and \([V,AY]=1\) gives the displayed conjugation, with the converse substitutions \(z=AY,\ X=VAY\).

The first three relations on \(A,V\) give the spherical triangle group \(\Delta(5,2,3)=A_5\). Use the exact permutation marking \(A=(12345)\), \(V=(12)(34)\), with right-first composition. Let \(V'=A^{-1}VA=(15)(23)\) and \(R=VV'=(15243)\), of order five. Thus \(D=\langle V,V'\rangle=D_{10}\) (the subscript denotes the group order), the normalizer of its rotation subgroup. The other vertex group on \(V,Y\) is \(D_{20}=\langle V,Y\mid V^2=Y^2=(VY)^{10}=1\rangle\); its matching index-two subgroup is \(\langle V,YVY\rangle\cong D_{10}\). Identify \(V'\) with \(YVY\) and \(R\) with \((VY)^2\). The resulting free amalgam has exactly the previous presentation: the displayed conjugation supplies \((VY)^{10}=1\), and adding the dihedral group adds no further relations. Both edges are genuine group injections. Since \(A\) is not a power of \(R\), it is outside \(D\); \(Y\) is also outside \(D\). In particular \(z=AY\) is reduced and nontrivial in this amalgam, which already proves the case \(h=0\).

## 2. Exact reflection registration and triangle links

Put \(d_*=R^2=(12354)\) and \(r_*=A d_*=(13)(24)\) in \(A_5\). Thus \(r_*\) is an involution commuting with \(V\), and it actually swaps the two cosets \(D,AD\): \(r_*D=AD\) and \(r_*AD=D\), since \(r_*A=d_*^{-1}\). In the \(D_{20}\) vertex let \(s_*=d_*^{-1}Y\). The involution \(Y\) conjugates \(R\) to \(R^{-1}\), so \(s_*^2=1\). Moreover \(d_* Vd_*^{-1}=V'\), as follows from \(r_*V=Vr_*\) and \(r_*=A d_*\). Consequently \(s_*\) commutes with \(V\). One has the exact amalgam identity
\[
                         r_*s_*=(A d_*)(d_*^{-1}Y)=z .
\]

Build the simple triangle of groups with vertices \(A_5,D_{20},C_2\times D_{2h}\). The two reflections generating the last dihedral factor are marked \(r_*,s_*\), and \(V\) denotes its independent central \(C_2\). Its three edge groups are \(D\) along \(A_5\)--\(D_{20}\), \(\langle V,r_*\rangle\) along \(A_5\)--\(C_2\times D_{2h}\), and \(\langle V,s_*\rangle\) along \(D_{20}\)--\(C_2\times D_{2h}\). The face is \(\langle V\rangle\), with all embeddings as written. Each latter edge is a genuine Klein four group, since \(r_*\notin D\) and \(s_*\notin D\) in its respective old vertex, and the reflection factors are independent of \(V\) at the new vertex. Thus the incident edge intersections are exactly the face at all three vertices (for \(h\ge6\) the last two reflection subgroups are distinct). The colimit of this triangle is exactly the previous amalgam with the one new relation \(z^h=(r_*s_*)^h=1\), since all three generators of the last vertex are already named in the edge groups. There is no additional stable letter or implicit filling.

The usual local coset graph at a vertex has vertices the cosets of its two incident edge groups and edges the cosets of the face group. Its girth gives the minimum reduced alternating kernel length, hence the Gersten–Stallings angle is \(2\pi/\mathrm{girth}\). This follows also directly by reading a locally reduced cycle as alternate changes within the two coset types; returning to the same edge gives a product in the face group, which can be absorbed into its final non-face syllable. A shortest alternating kernel word yields the converse closed reduced cycle.

* At \(A_5\), the six \(D\)-cosets identify with its six Sylow-five subgroups (there are \(24/4=6\)). The stabilizer \(D\) of one acts transitively on the other five: its order-five subgroup cannot fix another Sylow-five subgroup, because that subgroup's normalizer has a unique order-five subgroup. Thus \(A_5\) is transitive on unordered pairs of these six cosets; each pair stabilizer has order \(60/15=4\). The shown \(\langle V,r_*\rangle\) is precisely the stabilizer of \(\{D,AD\}\). Its cosets therefore index the unordered pairs with no duplicates. Because the face \(\langle V\rangle\) is the stabilizer of the ordered pair, the coset graph is exactly the subdivision of \(K_6\), girth six and angle \(\pi/3\).
* At \(D_{20}\), there are two \(D\)-cosets and five \(\langle V,s_*\rangle\)-cosets. Each of the latter meets both former ones (its representative and its right multiple by \(s_*\notin D\)); its two incident face edges are distinct. The coset graph is \(K_{2,5}\), girth four and angle \(\pi/2\).
* At \(C_2\times D_{2h}\), quotient the independent face factor \(V\); the coset graph is the alternating reflection cycle of length \(2h\), angle \(\pi/h\). Indeed its edges are the \(2h\) elements in the dihedral factor and its two kinds of valence-two vertices are their reflection cosets; the graph is connected since the reflections generate.

For \(h\ge6\) the angle sum is \(\pi/3+\pi/2+\pi/h\le\pi\), including equality. Apply the [Gersten–Stallings embedding theorem, Theorem 2.1 in Cuno–Lehnert](https://academic.oup.com/tlms/article/2/1/93/1899110): each stated vertex group injects into the colimit. In particular the actual collapsed quotient contains \(A_5\). This uses the precise reflection-labelled quotient rather than assuming a formally assembled polygon is developable.

## 3. Actual low-profile consequence

In an actual simply connected original \((2,5)\) example with a true reversing old-two, foreign-two meridian of absolute signed count two, the already established anti-eigen tests give \(r=1\); the exact signed formula gives \(e=\pm2\). The present theorem forces \(1\le h\le5\). The modulus-two gate excludes even \(h\), because its actual \(e\) is even. The [invariant winding-five modulo-five calculation](poincare-r03-rotated-winding-five-invariant-phase-and-coherent-b2-exclusion.md) excludes \(h=5\). Thus this specific geometric profile requires \(h=1\) or \(3\). This does not dismiss the index-three phase by using the triangle with a spherical angle sum.

## 4. Exact ceiling at index three

At \(h=3\), the same horizontal collapse is actually trivial. Write \(v=V\), \(y=Y\), \(z=AY\). Its exact presentation is
\[
 \langle z,v,y\mid z^3=v^2=y^2=1,\quad vz=zv,\quad
                          (zy)^5=(vzy)^3=1\rangle .
\]
The [finite equational receipt](poincare-r03-winding-five-index-three-collapse-equational-check.js) verifies a fixed 38-equality proof of \(z=z^{-1}=v=y=1\), with no search or assumptions about finite images. Uppercase \(Z\) is \(z^{-1}\). The initial relations include \(ZZ=z,\ zz=Z,\ zZ=Zz=1\) from \(z^3=1\), and \(vZ=Zv\) from \(vz=zv\). Every later equality is either an initial relation, a previously proved equality, or two applications of earlier equalities within the same explicitly listed word, followed by individually checked replacements on its two sides. The final replacements reduce the four generators to the empty word. Thus there is no alternative nontrivial representation of this exact killed-\(S\) quotient at index three. This does not establish that a genuine original exterior with this index exists; it identifies why additional actual horizontal information would be needed to exclude it.
