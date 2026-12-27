# Every actual negative-invariant knot over a simply connected source bounds a marked rational slice disk in a four-manifold with group of order two

**R611 — actual 4-dimensional cobordism, exact integral register and continued old source.** Let \(Q\) be a supplied closed connected oriented simply connected smooth 3-manifold, and \(K\subset Q\) an actual invariant knot of a supplied smooth orientation-reversing involution \(\rho\) whose fixed set consists of exactly two points of \(K\). This is the same actual strongly negative amphichiral pair condition used in [the marked negative quotient and exterior construction](poincare-r03-every-actual-negative-isolated-point-involution-of-a-simply-connected-source-has-infinitely-many-marked-negative-hyperbolic-knot-exteriors.md). The present proof needs only that actual involution and the knot, not hyperbolicity, irreducibility of \(Q\), or recognition of \(Q\).

There is a genuine compact connected oriented smooth four-manifold \(V\) with its actual marked boundary the original \(Q\), and an actual smooth properly embedded disk \(D\subset V\) with boundary the original knot \(K\), for which
\[
\pi_1(V)=C_2,\qquad
H_i(V;\mathbb Z)=
\begin{cases}
\mathbb Z&i=0,\\
\mathbb Z/2&i=1,2,\\
0&i\ge3.
\end{cases}
\]
In particular \(V\) is a genuine \(\mathbb Z[1/2]\)-homology ball. The actual inclusion of the knot exterior into the disk exterior has degree two on integral first homology, with the true meridian represented by twice the generator, rather than giving a meridian-preserving isomorphism. The actual universal double cover \(\widetilde V\) is simply connected, with two actual boundary components (the carried \(Q\) and its reversed oriented copy), integral \(H_2\cong\mathbb Z^2\), \(H_3\cong\mathbb Z\) and other positive homology zero. Its integral intersection form is the hyperbolic form.

The rational slicing construction itself is classical, including Kawauchi's rational-homology-sphere scope in *Rational-slice knots via strongly negative-amphicheiral knots*, Comm. Math. Res. 25 (2009), 177–192, Lemma 2.3 and §4 (the publisher's [opening pages](https://global-sci.com/cmr/article/download/8611/17152/18382) explicitly allow rational-homology-sphere sources and define degrees). Levine, *A note on rationally slice knots*, NYJM 29 (2023), [printed page 1369](https://nyjm.albany.edu/j/2023/29-52p.pdf#page=7), also precisely describes the actual zero-surgery quotient line bundle and reverse two-handle construction for Kawauchi's general source. Below we give the actual marked construction and the integral and fundamental-group calculation for the present simply connected source. This is not a new proof that \(Q=S^3\), a proof of integral sliceness, or a smooth four-dimensional Poincaré claim.

## 1. Genuine ordinary zero-surgery quotient and its line bundle

Use an invariant tubular neighbourhood of the actual knot, and write \(E\) for its compact exterior. Its free negative involution has genuine ordinary quotient \(W=E/\rho\), with actual Klein-bottle boundary. Put \(G=\pi_1(W)\) and \(H=\pi_1(E)\). The upper actual meridian and preferred longitude are \(\mu,\lambda\). As in the marked peripheral calculation of the preceding negative-exterior theorem (its computation of the Klein quotient uses simple connectivity and the actual free negative involution, independently of the additional hyperbolicity condition there), take the actual orientation-double Klein marking
\[
\pi_1(\partial W)=\langle a,b\mid aba^{-1}=b^{-1}\rangle,\qquad
a^2=\mu,\quad b=\lambda
\]
on its actual upper torus subgroup, with simultaneous signs chosen as needed. Here \(a\) reverses the local orientation and \(b\) preserves it. In detail, the actual boundary involution sends \(\mu\) to \(\mu\) (it reverses ambient and knot orientations) and \(\lambda\) to \(-\lambda\) (the longitude is the actual homological kernel). The two primitive eigendirections of the orientation-double peripheral lattice are the actual \(a^2,b\), giving exactly these identifications, not a choice of an arbitrary independent filling slope.

The actual exterior group map has \(H\lhd G\) of index two. We do not assume any peripheral group injectivity in the whole exterior; \(a,b,\mu,\lambda\) now denote their included images using the same marked access. The abelianization \(j_H:H\to\mathbb Z\) is the meridional one, because \(Q\) is an integral homology sphere; conjugation by \(a\) acts as the identity on this abelianization. Every element of \(G\) has a unique coset form \(ha^\epsilon\), \(\epsilon=0,1\), and \(a^2=\mu\) has \(j_H=1\). Consequently
\[
j_G(ha^\epsilon)=2j_H(h)+\epsilon
\]
is an epimorphism. Every abelianized element of \(H\) already comes from a power of \(\mu=a^2\), so \(G_{\rm ab}=\mathbb Z[a]\), with \(j_G(\mu)=2\), \(j_G(b)=0\). Also \(H/\llangle\mu\rrangle_H=\pi_1(Q)=1\) by the true old meridian filling. Since \(\llangle\mu\rrangle_G\subset H\) and contains that whole normal closure in \(H\), it is exactly \(H\). Thus
\[
G/\llangle a^2\rrangle_G=C_2.
\]

Now perform genuine upper zero surgery \(Y=E(\lambda)\), inserting its true solid torus with meridian \(\lambda\) and longitude \(\mu\). The involution extends freely by a particular genuine quotient cap: attach to the Klein boundary of \(W\) the nonorientable disk bundle over \(S^1\) with reflection monodromy in the disk. Its actual Klein boundary has the fibre rim \(b\) and the base generator \(a\). The chart can be attached by the chosen marked Klein boundary homeomorphism; its orientation double is an ordinary solid torus, with actual meridian \(b=\lambda\) and base longitude \(a^2=\mu\). In explicit orientation-double tube coordinates \((s,z)\in(\mathbb R/\mathbb Z)\times D^2\), the free negative involution is \((s,z)\mapsto(s+1/2,\bar z)\). The actual old Klein boundary chart gives the identical covering character, so this gluing lifts to the required marked zero surgery. Thus \(Y\) carries an extension \(\rho_0\) of the true exterior involution, now free even on the inserted core, and its ordinary quotient \(N=Y/\rho_0\) is a genuine closed connected nonorientable 3-manifold, with orientation cover the actual \(Y\). From the actual attaching rim \(b\),
\[
\pi_1(N)=G/\llangle b\rrangle,\qquad H_1(N;\mathbb Z)=\mathbb Z[a].
\]
The old upper meridional longitude of the inserted solid torus (the actual surgery dual core of \(K\)) maps to \(a^2\) in \(\pi_1(N)\), with first-homology value two. This is a genuine carried dual curve.

The closed nonorientable manifold \(N\) has \(H_3(N;\mathbb Z)=0\), \(\chi(N)=0\), and hence \(H_2(N;\mathbb Z)\) is finite. Poincaré duality with the orientation local system gives \(H^3(N;\mathbb Z)=H_0(N;\mathbb Z_{\rm or})=\mathbb Z/2\). The integral universal coefficient sequence, using \(H_3(N;\mathbb Z)=0\), identifies this with \(\operatorname{Ext}(H_2(N;\mathbb Z),\mathbb Z)\). The finite group is therefore exactly \(H_2(N;\mathbb Z)=\mathbb Z/2\).

Take the actual interval bundle \(Z\to N\) associated to the orientation character, i.e.
\[
Z=(Y\times[-1,1])/((y,t)\sim(\rho_0(y),-t)).
\]
This is an ordinary smooth compact oriented four-manifold: the involution is free and reverses the orientations of both factors. Its actual boundary is one copy of \(Y\) (the two boundary levels of the product are exchanged). Its genuine zero section \(N\) is a deformation retract, with the boundary inclusion corresponding to the actual orientation double. In particular \(H_1(Z)=\mathbb Z[a]\), \(H_2(Z)=\mathbb Z/2\), \(H_3(Z)=0\). Choose the overall orientation inducing the prescribed orientation on the actual boundary \(Y\).

## 2. The marked reverse handle and its actual disk

Attach one ordinary smooth 2-handle to this actual \(Y=\partial Z\), along the actual dual core of the zero-surgery solid torus with the true reverse framing. The meridian of that core is the old \(\lambda\), and the actual returning slope is the old \(\mu\); they meet once, so this is an integral surgery handle. Equivalently this is the reverse of the genuine zero-framed trace on the original knot \(K\). Thus its surgered boundary is exactly the old meridionally filled \(E\), namely the original oriented \(Q\); the new belt circle is exactly the old knot marking \(K\). The co-core \(\{0\}\times D^2\) of the attached \(D^2\times D^2\) is consequently the required embedded proper disk \(D\) with boundary \(K\). No comparison of abstract knot types or replacement of \(Q\) by a standard sphere enters.

The actual attachment kills the based conjugacy class represented by the old \(a^2\). Van Kampen gives
\[
\pi_1(V)=G/\llangle b,a^2\rrangle
        =C_2
\]
by the actual original simply connected meridional cap. The genuine relative handle complex for \((V,Z)\) has only one generator, in degree two, with boundary to \(H_1(Z)\) equal to \(\pm2[a]\). Its integral long exact sequence contains
\[
0\longrightarrow \mathbb Z/2=H_2(Z)\longrightarrow H_2(V)
\longrightarrow \mathbb Z\xrightarrow{\ \pm2\ }\mathbb Z
\longrightarrow H_1(V)\longrightarrow0 .
\]
Since multiplication by two is injective, this gives the two actual \(\mathbb Z/2\) groups announced above. In degree three the map \(H_3(Z)\to H_3(V)\) is an isomorphism, and higher homology vanishes. This also proves the rational-ball assertion without any four-dimensional classification.

Removing a small genuine tubular neighbourhood of the co-core disk from the handle just leaves the external annular product collar of its attaching solid torus (\((D^2-\operatorname{int}D^2_{\epsilon})\times D^2\)). Consequently the actual disk exterior retracts to \(Z\). The actual meridian of the co-core is the original dual attaching core, with class \(a^2\) and integral first-homology value two in this exterior; its boundary meridian is exactly the carried old \(\mu\). Thus the inclusion \(H_1(E)\to H_1(V-\operatorname{int}\nu D)\) is genuinely multiplication by two on infinite cyclic groups. This retains the degree-two property in the sense of Kawauchi, rather than falsely claiming a degree-one rational slicing.

## 3. The true universal double cover

Since \(\pi_1(Z)\to\pi_1(V)=C_2\) is precisely its orientation character, the genuine connected preimage of \(Z\) in the universal cover of \(V\) is the actual interval-bundle orientation product \(Y\times[-1,1]\). Its two actual boundary levels carry the two lifted attaching handles, one at each level, related by the real deck map \((y,t)\mapsto(\rho_0(y),-t)\). The lifted handles therefore give a true description of \(\widetilde V\) by adjoining two genuine 2-handles to that product. Each does the original marked reverse surgery on its corresponding level, with the orientation carried by the level and its attaching chart. Both outgoing boundary components are the old \(Q\) in the ordinary unoriented type, and in product coordinates they are one \(Q\) and one \(-Q\). In particular each boundary is an integral homology sphere by the original assumption, not by any conclusion about simply connected closed manifolds.

On the genuine pair of this cover with the product we have relative integral \(H_2=\mathbb Z^2\) (the two handle generators) and other relative groups zero. Each attaching curve generates the integral \(H_1(Y)=\mathbb Z\), so the actual boundary map \(\mathbb Z^2\to\mathbb Z\) is onto, with kernel \(\mathbb Z\). The product has \(H_2=\mathbb Z\), \(H_3=\mathbb Z\), and the long exact sequence gives \(H_2(\widetilde V)=\mathbb Z^2\), \(H_3=\mathbb Z\), \(H_1=0\), \(H_4=0\). It is simply connected by construction, also directly because either one of the two genuine attaching curves normally kills the product group: its actual reverse surgery has group of the original simply connected \(Q\).

For the intersection form, the primitive summand \(H_2(Y)\hookrightarrow H_2(\widetilde V)\) just identified has square zero. Represent its generator by a genuine oriented closed surface on an interior product level (the capped Seifert surface of the original zero surgery), and separate its parallel copy in the product direction. Its primitivity follows because the quotient is the free rank-one kernel of the relative boundary map. The integral intersection form of \(\widetilde V\) is unimodular by Poincaré–Lefschetz duality and its integral homology-sphere boundary components. It is even as well. Indeed the genuine original zero-framed trace from \(Q\) to \(Y\) is spin: the unique spin structure of the oriented integral homology sphere \(Q\) extends over the true zero-framed 2-handle, by the ordinary even-framing spin-extension criterion in the Seifert longitude. Let \(s\) be its induced spin structure on \(Y\). Its restriction to the actual \(E\) is the restriction of the unique spin on \(Q\), since the original trace is a product there. The actual negative involution \(\rho\) preserves that unique spin (with the natural orientation-reversal identification of spin structures), and \(\rho_0\) agrees with it on \(E\). Restriction of spin structures from \(Y\) to \(E\) is injective since \(H^1(Y;\mathbb Z/2)\to H^1(E;\mathbb Z/2)\) is an isomorphism by actual zero-surgery homology. Hence \(\rho_0\) preserves \(s\). Put the actual product spin on \(Y\times[-1,1]\). The reverse trace extends it over the first attached handle, and the actual deck-transported reverse trace extends it over the other as well, using this preservation. Thus \(\widetilde V\) is spin and has even intersection form. In a basis beginning with the primitive isotropic summand the form has matrix \(\left(\begin{smallmatrix}0&1\\1&e\end{smallmatrix}\right)\) after a basis sign change, where unimodularity gives off-diagonal absolute value one and spin gives even \(e\). Subtracting \(e/2\) times the first basis vector from the second gives the hyperbolic matrix \(\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)\).

This describes the actual cobordism and its marked disk and cover; it does not identify the four-manifold with a standard ball, product, or connected sum. In particular neither the rank-two hyperbolic form nor the vanishing rational homology of \(V\) recognizes the original \(Q\). \(\square\)
