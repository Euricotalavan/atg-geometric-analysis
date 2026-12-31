# An actual singular classical square has a unique radical partial-surgery direction for a nonmeridional auxiliary solid-torus replacement

R804. This is a precise obstruction to one proposed way to obtain a rank-minimal surgery knot from a normalized marked classical square. It is neither a claim that the auxiliary piece is a solid torus nor an instanton-rank comparison for an arbitrary degree-one map.

## Actual square and statement

Supply the genuinely marked genus-two classical-bank square with three actual handlebodies \(W_A,W_B,P_A\), the actual other bank \(P_B\), common marked boundary \(F\), and known sphere corners \(W_A\cup W_B,\ P_A\cup W_B,\ W_A\cup P_B\). Write \(Q=P_A\cup P_B\) for the actual integral homology sphere source, and \(M=W_A\cup P_A\) for the genuine auxiliary gluing. The statements here require only those actual bank/sphere and homology data, not the full original branch geometry. In the true complementary meridian homology bases \(H_1(F)=\mathbb Z_a^2\oplus\mathbb Z_b^2\), write
\[
L_{W_A}=\{(a,0)\},\quad L_{W_B}=\{(0,b)\},\quad
L_{P_A}=\{(a,-Aa)\},\quad L_{P_B}=\{(-Bb,b)\}
\]
with symmetric integral seam matrices \(A,B\). These actual graph coordinates follow from the known homology-sphere opposite corner gluings; \(C=I-BA\) is unimodular because the actual \(Q\) is an integral homology sphere. Assume \(A\) is singular.

Choose ANY actual complete meridian disk system \(D_1,D_2\) of \(P_A\), with actual boundary rims \(c_k\). The isomorphism \(L_{P_A}\to\mathbb Z_a^2\) permits changing the lower complementary homology bases by the corresponding contragredient symplectic basis change so that \(c_k=(e_k,-Ae_k)\) in disk-adapted coordinates. This is merely a real change of integral homology coordinates; no new geometrically dual disk system of \(W_B\) is asserted. For \(\{i,j\}=\{1,2\}\) let \(K_i\) be the actual core of the solid torus left after cutting \(P_A\) on \(D_j\), a knot in the actual \(Q\). Let \(K_i^M\) be its corresponding genuinely marked copy in \(M\).

Perform the SINGLE surface-framed surgery on the true \(c_j\) in the known sphere \(W_A\cup P_B\), yielding \(N_j\). There is an actual common compressed torus \(T\), and
\[
N_j=E_M(K_i^M)\cup_T E_Q(K_i).
\]
Consider the particular route to a filling of the actual \(K_i\)-exterior: replace the actual auxiliary bank \(E_M(K_i^M)\) by a genuine solid torus along this actual torus, requiring a continuous replacement map of the auxiliary bank to that solid torus which agrees with the specified boundary homeomorphism. Then:
* If \(A=0\), this route induces only the meridional filling.
* If \(A\) has rank one and \(Ae_j\ne0\) in the chosen actual disk coordinates, it also induces only the meridional filling.
* If \(A\) has rank one and \(Ae_j=0\), there is exactly one possible slope, a nonmeridional signed reciprocal integer coefficient \(\pm1/|a|\), where \(A\) in these disk coordinates is \(\operatorname{diag}(a,0)\) after relabeling \(i=1,j=2\), \(a\ne0\). Such a boundary-compatible degree-one replacement map actually exists. In this case \(N_j\) has infinite first homology, indeed it is genuine zero surgery on the actual single opposite-corner classical knot \(c_j\) in the known sphere.
In particular NO finite-first-homology partial surgery can induce a nonmeridional filling by this map route. The rank-one radical disk direction is unique up to sign on homology, though not necessarily represented by a unique geometric disk.

## 1. Literal partial-surgery assembly and the inverse knot

A surface-framed surgery on \(c_j\) in the actual separating \(F\) has the usual local 2-handle decomposition: cut the new filling ST into the two meridian-disk products on the two sides of the old \(c_j\) annulus. This gives the actual marked \(W_A(c_j)\cup_TP_B(c_j)\); here parentheses denote a genuine 3D 2-handle on the indicated true rim. On either actual gluing with \(P_A\), cutting its actual \(D_j\) yields a solid torus with its two disk scars. Its exterior is precisely the other actual bank with a 2-handle along \(c_j\): moving a thin actual disk neighborhood to that exterior is exactly the 2-handle attachment. Thus
\[
W_A(c_j)=E_M(K_i^M),\qquad P_B(c_j)=E_Q(K_i)
\]
with the real compressed torus and meridian (the remaining rim \(c_i\)). This establishes the claimed decomposition, not just an equality of abstract groups.

If both surface surgeries are performed, the genuine compressed interface is a sphere. The actual remaining surgery solid torus is cut by that sphere along two meridional disk patches; capping each of its two core arcs by the respective standard sphere-cap arcs gives precisely the two genuine surviving ST cores in \(M\) and \(Q\). Consequently the inverse knot associated with \(c_i\) after the two surgeries is \(K_i^M\# K_i\) in the true connected sum \(M\#Q\). It is not automatically \(K_i\) alone, and the opposite framed knot \(c_j\) in the known sphere is a different physical knot.

## 2. Exact boundary slope selection

On the actual compressed torus the primitive homology basis is
\[
\mu=c_i,\qquad \ell=b_i
\]
where \(b_i\) denotes its class in \([c_j]^\perp/\langle[c_j]\rangle\), the homology of the actual nonseparating compression torus, not a new geometric dual disk. Indeed the symplectic pairings of the actual disk-adapted classes give \(b_i\in[c_j]^\perp\) and \(|\mu\cdot\ell|=1\); this verifies their primitive basis on the actual compressed torus. On the auxiliary side the true 2-handle homology sequence yields
\[
H_1(W_A(c_j))=\mathbb Z^2/\langle Ae_j\rangle,\quad
\mu\mapsto -Ae_i,\qquad \ell\mapsto e_i.
\]
These follow directly from the actual inclusion into \(W_A\), which kills the \(a\)-classes, and the actual new rim relation \(c_j\).

A map to the filling solid torus agreeing with its given boundary homeomorphism induces a homomorphism of this group to \(\mathbb Z\) whose composite with the boundary inclusion is a primitive epimorphism with kernel the genuine meridian slope of the filling. If \(A=0\), it kills \(\mu\). If \(A\) has rank one and its column \(Ae_j\ne0\), the other column is rationally proportional to \(Ae_j\), hence \(\mu\)'s image is torsion in the displayed integral quotient, and any map to \(\mathbb Z\) again kills it. A primitive epimorphism on the boundary that kills the primitive \(\mu\) has exactly that kernel. This proves the first two assertions.

If \(A\) has rank one and \(Ae_j=0\), relabel \(i=1,j=2\). By symmetry \(A=\operatorname{diag}(a,0)\), \(a\ne0\). In the actual boundary homology, every such epimorphism has kernel
\[
\alpha=\mu+a\ell.
\]
Indeed \(\mu\mapsto-ae_1,\ell\mapsto e_1\) in the free auxiliary homology, so any admissible coordinate map must send \(e_1\) to \(+1\) or \(-1\) and has that kernel. Conversely sending \(e_1\) to 1 and \(e_2\) to 0 extends the required circle coordinate of any prescribed boundary solid-torus homeomorphism with this kernel: the circle is a \(K(\mathbb Z,1)\), and equality of the boundary homotopy class lets one match the exact coordinate using a genuine collar homotopy. The disk coordinate extends by radially contracting the old prescribed boundary map to the origin within a collar and taking it constantly zero in the remaining interior. The resulting relative map of auxiliary bank to the actual filling ST agrees with the specified boundary homeomorphism; its relative degree is one with compatible orientations by its boundary fundamental class. Glue to the identity on the actual \(K_i\)-exterior to obtain the genuine degree-one closed comparison \(N_j\to Q_\alpha(K_i)\).

To obtain the PREFERRED longitude in the actual \(Q\)-exterior, the true inclusion into \(P_B\) sends \((a,b)\mapsto a+Bb\), so the surviving \(c_k\) map to the columns of \(C=I-BA\). Killing the genuine removed \(c_2\) gives \(H_1(P_B(c_2))=\mathbb Z[\mu]\) with \(\ell\mapsto t\mu\), where
\[
t=(C^{-1}B)_{11}=\frac{B_{11}}{1-aB_{11}}.
\]
Here \(C\) is unimodular, so the actual basis of its columns survives integrally. The true preferred longitude is \(\lambda=\ell-t\mu\) up to coherent orientation, since this is the primitive boundary slope killed by the actual exterior inclusion and \(\mu\) is its actual meridian. Thus the only possible slope is
\[
\alpha=(1+at)\mu+a\lambda
=\frac{1}{1-aB_{11}}\mu+a\lambda.
\]
Since \(1-aB_{11}=\det C=\pm1\), this is exactly a signed reciprocal integer filling coefficient, not an arbitrary rational choice.

Finally \(Ae_2=0\) says the actual \(c_2\) is zero in \(H_1(W_A)\). In its actual known sphere \(W_A\cup P_B\) it therefore bounds an oriented integral surface/2-chain on the actual \(W_A\) side. The genuine surface push-off from \(F\) can be moved slightly into the \(P_B\) collar, disjoint from that surface/2-chain, so its actual integer linking framing is zero. Thus \(N_2\) is classical zero surgery on the genuine \(c_2\) in that known sphere, and \(H_1(N_2)=\mathbb Z\). This directly verifies the zero framing without confusing the preferred longitude in the actual \(Q\)-exterior with an opposite-corner framing. Therefore no partial surgery having finite first homology induces a nonmeridional filling by the stated map route.

Since a rank-one symmetric integral \(A\) has a unique primitive null direction up to sign, that homology direction can be realized by a meridian in an actual complete disk system of \(P_A\) using real disk slides on the handlebody (the elementary unimodular basis changes). One must not infer that the resulting disk pair retains geometric duality to a lower bank. The exact surgery triangle for the true opposite-corner framed knot concerns its actual \(N_j\); the degree-one map above supplies neither an instanton rank equality nor an exact triangle identification of \(N_j\) with the reciprocal filling. This is only a sharp slope/partial-surgery obstruction.
