# The genuine zero-framed nonorientable half-cap has a reduced determinant

Let \(J\) be a knot in an oriented integral homology sphere \(Y\), with actual exterior \(E\), meridian \(\lambda\), zero longitude \(\ell\). Let \(F\) be an actual connected nonorientable spanning surface with one boundary and crosscap number \(h\), whose actual surface framing is the true \(\ell\). Take the physical interval-bundle neighborhood \(W\) and actual outside \(N\), and the two actual half-handles of the \(\ell\)-filling. Write \(W^\ast\) for the capped twisted interval bundle, \(X=N[J^+]\) for the real opposite half-cap, and \(\Sigma=\partial X\) for its orientation-double boundary, with deck involution \(\tau\) on the \(W^\ast\) side.

The integral linking vector of \(J^+\) in \(H_1(N)\) has positive odd divisibility \(g\). Put \(L=H_1(\Sigma;\mathbb Z)\), \(K=\ker(L\to H_1(X;\mathbb Z))\), \(K^\mathrm{sat}\) its saturation, and
\[
                           U=K^\mathrm{sat}\cap \tau K^\mathrm{sat}.
\]
Then \(h\) is even, \(K^\mathrm{sat}/K\cong\mathbb Z/g\), and \(U\) is a primitive rank-one anti-invariant lattice whose generator maps to a generator of the torsion of \(H_1(X)\). The even symmetric form \(B(k,l)=\omega_\Sigma(k,\tau l)\) on \(K^\mathrm{sat}\) descends to an integral even symmetric form \(\overline B\) on \(K^\mathrm{sat}/U\), and
\[
                        |\Delta_E(-1)|=g^2|\det\overline B|.
\tag{1}
\]
This uses neither a primitive outside attaching vector nor a particular checkerboard chart. It identifies integral data of the actual longitude filling and does not claim boundary injection, a foliation, or any meridional recognition.

## 1. Physical half-cap, odd \(g\), and the old lattice

The genuine latitude of the vertical rim of \(W\) and its outside parallel \(J^+\) is \(\ell\); splitting the actual \(\ell\) tube into annular half-handles gives the marked \(W^\ast,X\) exactly as in the [nonzero-framed half-cap construction](poincare-r03-genuine-nonorientable-half-cap-integral-cover-determinant.md), §1. Let \(c_1,\ldots,c_h\) be the actual crosscap generators of \(H_1(W)\). The old \(\lambda\)-evaluation on each one, put into the interior of \(W\), is the ordinary linking with \(J\), and equals the linking with \(J^+\) (the normal collar moving \(J\) to \(J^+\) misses these interior loops). That integral evaluation is odd on each crosscap: mod two ordinary linking with \(J\) is intersection with \(F\), and a push of a loop in \(F\) records exactly its local normal-line orientation transitions. Equivalently the mod-two restriction to the true interval bundle is \(w_1(F)\). The vector has odd nonzero coordinates, so its gcd \(g\) is positive and odd. Its sum is zero: \([J]_W=2(c_1+\cdots+c_h)\) and the true outside parallel has linking zero with \(J\). Thus \(h\) is even. The same IHS-pair linking identification gives \(H_1(N)\cong H^1(W)\), and the one actual 2-handle yields \(G=H_1(X)=\mathbb Z^{h-1}\oplus\mathbb Z/g,\ H_2(X)=0\) as in the same real construction.

Write \(\Gamma=\partial W=\partial N\), \(L_0=H_1(\Gamma;\mathbb Z)\), and \(s=[J^+]\) on this boundary. The actual \(f_N(s)=g a'\) with \(a'\) primitive. Because \(g>0\), the actual simple rim \(s\) is nonseparating. The [old integral lattice calculation](poincare-r03-genuine-nonorientable-half-cap-exact-kernel-saturation.md), §1, uses just \(f_N(s)\ne0\) and so applies here: \(K_N,K_W\) are the integral complementary Lagrangians in \(L_0\); choose the unique \(u\in K_W\) with \(f_N(u)=a'\). The integral orthogonal compression lattice is \(L=s^\perp/\langle s\rangle\), \(i:L\to G\) the genuine \(f_N\)-quotient. The actual linking computation gives \(\omega_0(u,s)=0\) at this zero framing, so \(\bar u\in L\) is defined and maps to \([a']\), the torsion generator. Thus all \(\mathbb Z/g\) torsion is in \(i(L)\), and its preimage is precisely \(K^\mathrm{sat}\). Also \(G/i(L)\) has order \(g\) by \(H_1(X,\Sigma)\cong H^2(X)\). This does not assume that \(i\) is onto.

## 2. Exact free coefficient and the anti-invariant primitive line

Let \(Z=E(\ell)\). Its integral character \(\chi\) is the old \(\lambda\)-evaluation. On the capped interval bundle \(W^\ast\), the image is exactly \(g\mathbb Z\): its homology is the old crosscap lattice modulo the actual cap relation \(2\sum c_i\), and the evaluating vector in §1 has gcd \(g\) and kills that relation. Modulo two, its restriction to \(W^\ast\) is the actual orientation character, and the restriction to \(X\) is zero, since exterior loops in \(N\) miss \(F\). Thus the actual two-sheeted cover of \(Z\) is two copies of \(X\) joined by the true \(\Sigma\times I\), with end maps differing by \(\tau\).

On the other hand this is the actual cyclic \(E_2\) cover filled on the lift of \(\ell\), which bounds a lift of a Seifert surface. Its first homology remains \(\mathbb Z[\lambda^2]\oplus A/(t+1)A\), by the actual cyclic cover computation in the [integral determinant note](poincare-r03-genuine-nonorientable-half-cap-integral-cover-determinant.md), §2. Its torsion order is \(|\Delta_E(-1)|\), and its free character \(\chi'\) is primitive, given by half of the lifted old \(\chi\). The \(\chi'\)-images of the two copies of \(H_1(X)\) coincide, since the actual deck map preserves \(\chi'\); they generate \(\mathbb Z\) by the connected-seam Mayer–Vietoris sequence. The restriction to each copy is therefore onto. On \(\Sigma\) the image is exactly \(g\mathbb Z\): the lift of \(W^\ast\) is its orientation cover \(\Sigma\times I\); it restricts \(\chi\) to the even subgroup of its old image \(g\mathbb Z\), and dividing by two gives \(g\mathbb Z\) because \(g\) is odd.

For any \(x\in s^\perp\), represent its class by an actual boundary 1-cycle off the \(s\) collar before capping and then push slightly into \(W\) off the knot. Its old evaluation is the linking of \(f_W(x)\) with the exterior class \(g a'=f_N(s)\). As in the exact physical linking comparison for the old lattice, this equals \(\pm g\omega_0(u,x)\), with the one choice of oriented boundary sign. Restricting to \(\Sigma\) and dividing the actual character by two gives
\[
                   \chi' i(\bar x)=\pm\frac{g}{2}\,\omega_\Sigma(\bar u,\bar x).
\tag{2}
\]
Because the left-hand image is exactly \(g\mathbb Z\), the integral symplectic unimodularity of \(L\) shows \(\bar u=2r\) with \(r\) primitive in \(L\).

Indeed \(U=\mathbb Zr\). The quotient \(L/(K+\tau K)\) has rank one: it is the finite-index subgroup quotient in the cover Mayer–Vietoris sequence as in the nonzero-slope computation, while the cover's \(b_1\) is one. Thus \(K^\mathrm{sat}\cap\tau K^\mathrm{sat}\) has rank one, the two summands being isotropic of half rank. It is primitive as an intersection of primitive lattices. The character (2) annihilates both lattices (it annihilates torsion and is \(\tau\)-invariant), so \(r\) lies in both by the Lagrangian property. By primitivity it generates their intersection. Also \(\tau r=-r\): \(\tau\) is anti-symplectic and \(\chi'i\) is \(\tau\)-invariant in (2). Finally \(2i(r)=[a']\) and \(i(r)\) is torsion; since \(g\) is odd this gives a torsion generator. These computations were in the actual compressed lattice, not in a chosen rational complement.

## 3. The torsion gluing and the reduced form

Put \(I=i(L)\), and denote by \(A_0\) the quotient of \(I\oplus I\) by the actual cover Mayer–Vietoris boundary-map image. It is \(L/(K+\tau K)\), and embeds with index \(g^2\) into the actual cover \(H_1\), since \(G/I\) has order \(g\) on each side. Its image under the primitive \(\chi'\) is \(g\mathbb Z\), by the preceding calculation on \(I\) (both copies have that image). For rank-one finitely generated abelian groups this gives
\[
               |\operatorname{Tor}H_1(\widetilde Z)|=g\,|\operatorname{Tor}A_0|:
\]
the total index is the free image index \(g\) times the torsion index \(g\), by the exact sequences to the primitive free quotient.

The index of \(K+\tau K\) in \(K^\mathrm{sat}+\tau K^\mathrm{sat}\) is exactly \(g\). Indeed the latter quotient is the direct sum of \(K^\mathrm{sat}/K\) and \(\tau K^\mathrm{sat}/\tau K\), each cyclic of order \(g\), modulo the diagonal-with-opposite-sign image of the actual common lattice \(U\). That image has order \(g\) because its generator \(r\) maps to a torsion generator under \(K^\mathrm{sat}/K\cong\operatorname{Tor}i(L)\). Thus
\[
 |\operatorname{Tor}A_0|=g\,
       |\operatorname{Tor}(L/(K^\mathrm{sat}+\tau K^\mathrm{sat}))|.
\]
Both saturated lattices contain \(U\), and their sum lies in \(U^\perp\). In the integral unimodular symplectic lattice \(U^\perp/U\), their projected images are complementary rational Lagrangians, each with integral basis from its quotient by \(U\). The symplectic pairing on the full-index sum has determinant \(\det(\overline B)^2\) by the same off-diagonal block calculation. Since \(L/U^\perp\cong \mathbb Z\), the last torsion order is the full index in \(U^\perp/U\), namely \(|\det\overline B|\). Here \(\overline B\) is well-defined because \(U\) is in both isotropic lattices, and it inherits even diagonal from the paired intersections of the true free deck involution. Combining these equalities gives (1), with empty determinant \(1\) if \(h=2\).