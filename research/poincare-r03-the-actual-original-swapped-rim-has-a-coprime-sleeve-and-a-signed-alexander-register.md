# The actual original swapped rim has a coprime sleeve and a signed Alexander register

Keep the genuine swapped-rim diagram of the [original-side zero surgery](poincare-r03-the-actual-original-swapped-rim-zero-detects-its-external-solid-torus-and-keeps-three-seams-in-the-nonunit-cyclic-branch.md). Write \(Y=H\cup_\Sigma P(3,2)\) for the actual original integral homology sphere, \(Z=P(3,2)[\gamma]\) for its real outside two-handle addition, and \(U_c\) for its actual solid-torus companion. Let \(a\) be the actual common sleeve core on the compressed old torus, \(w\ge1\) its absolute winding in \(U_c\), and \(v\ge0\) the absolute value of its image in \(H_1(Z;\mathbb Z)=\mathbb Z\). Then
\[
                              \gcd(w,v)=1.
\]
In particular \(v\ne0\) for a nonunit chart, even without assuming that the torus of \(Z\) compresses or that the original is cyclic. Let \(d_i\) be the two actual absolute capped-page determinants from the [same cap-side pieces](poincare-r03-the-actual-swapped-rim-link-has-a-signed-alexander-winding-line.md#1-build-the-marked-integral-presentation). The normalized Alexander polynomial of the true \(\gamma\) in the **original** \(Y\) is
\[
 \Delta_{\gamma\subset Y}(T)=1+C(T+T^{-1}-2),
 \qquad |C|=wv\,d_0d_1.
\]
This is not a claim about the sign of the different opposite coefficient or that any of the \(d_i\) is nonzero.

## 1. Saturation at the actual old level and the true sleeve torsion

Use a sleeve core \(a\) on the genuine old \(\Sigma\), off the \(\gamma\) collar. The true outside plate disk made from the old two meridian disks and the [chord rectangle](poincare-r03-the-actual-swapped-rim-zero-surgery-has-a-marked-irreducible-three-torus-cycle.md#1-keep-the-genuine-caps-and-build-the-true-meridian-of-the-opposite-piece) supplies a curve on the same compressed old torus meeting \(a\) algebraically once. Only this boundary curve is used here, not an assertion that it bounds a disk in the original outside \(Z\). Thus \(a\) is primitive on the compressed torus. On the original level \(\gamma\) is nonseparating (it meets a named plate disk once), and capping the two actual cut curves identifies the new torus homology with \([\gamma]^\perp/\mathbb Z[\gamma]\). To see this, cut the surface open on \(\gamma\); inclusion has image \([\gamma]^\perp\) (equivalently extend \([\gamma]\) by one transverse handle and a basis on the remaining handle), and capping its two boundary curves kills precisely their common longitudinal generator up to sign. Therefore \(\mathbb Z[\gamma]+\mathbb Z[a]\) is a saturated rank-two subgroup of \(H_1(\Sigma;\mathbb Z)\): first \([\gamma]^\perp\) is saturated as the kernel of an integral pairing and then the quotient class of \(a\) is primitive. In particular the image of \(a\) in \(H_1(\Sigma)/\mathbb Z[\gamma]\) is primitive.

The actual Mayer–Vietoris isomorphism for the original integral homology sphere is
\[
        H_1(\Sigma)\ \cong\ H_1(H)\oplus H_1(P(3,2)).
\]
In it \([\gamma]_H=0\) because the same actual \(F_*\) lies in \(H\). The vector on the other side is primitive, so quotienting by \([\gamma]\) identifies the preceding lattice with \(H_1(H)\oplus H_1(Z)\). The \(H\)-component of \(a\) is \(w\) times the signed image of the actual \(U_c\) core, because the sleeve slope is the genuine winding-\(w\) slope in \(U_c\). Its other component is, by definition, \(\pm v\) times the \(Z\) generator. Any common prime divisor of \(w,v\) would divide the primitive image of \(a\) in that integral direct sum. This proves coprimality, including the \(v=0\) case.

The two actual annuli identify the same oriented fibre class in \(U_c\) and in \(Z\), after orienting the common sleeve slope. The signs can be chosen simultaneously: both sleeve loops run as parallel copies on the old compressed torus on the \(Z\)-side and as parallel copies on the actual companion boundary on the \(U_c\)-side (oriented by its one common slope); the two chosen families correspond by the actual embedded annular collars. Equivalently their homology classes already agree in the original old \(\Sigma\) up to a multiple of \([\gamma]\), and their signs in the companion agree with these directions. In the case \(v=0\) its sign on the \(Z\)-side is immaterial. Consequently the true two-vertex two-annulus Mayer–Vietoris presentation for \(W_Z=U_c\cup_{L_b,L_d}Z\) is
\[
 H_1(W_Z)\cong
 \mathbb Z[t]\oplus
   \langle x,z\mid w x=\pm v z\rangle_{\rm ab}\cong\mathbb Z^2,
\]
where \(\mathbb Z[t]\) denotes the graph's integer generator, and \(x,z\) are actual vertex homology generators. The splitting exists because the graph group in degree one is free; no particular section of the original torus is identified with \(t\). The common \(a\) in the vertex quotient is \(w x\), of absolute content \(wv\) for \(v>0\), and zero for \(v=0\) (then \(w=1\)). Indeed for coprime \(w,v>0\) the quotient maps isomorphically to \(\mathbb Z\) by sending \(x,z\) to \(v,\pm w\). In each actual output torus \(O_i=M_i\cap W_Z\), take a basis made of the true annular core and a transverse loop. The latter crosses each actual joining annulus once, so goes once around the underlying double-annulus graph. The actual integral torus inclusion matrix into \(H_1(W_Z)\) consequently has absolute determinant \(wv\) for either \(O_i\), including \(v=0\). All these are integral homology calculations on the given marked graph and do not require injective seam groups.

## 2. The original preferred zero gives a square Laurent system

On the actual original zero, the closed graph has three vertices \(M_0,M_1,W_Z\), all with free rank-two first homology, and the same three actual torus seams. The genuine \(\gamma\)-meridional character on it is the graph character: the same zero-tube centre crosses the actual capped \(F_*\) disk once, while all three actual vertex groups have degree zero. This can be read by collapsing the product collars of the three separating faces of the cut into the edges of the real cycle, or using oriented intersection with the capped \(F_*\); the generator is the actual inverse core, not an arbitrarily chosen basis of first homology.

Put \(\Lambda=\mathbb Z[T,T^{-1}]\) and choose sheet accesses so that only the true \(T_*=M_0\cap M_1\) edge advances by \(T\). Let \(A_i\) be the actual \(T_*\)-to-\(M_i\) homology matrices in a common edge basis, \(B_i: H_1(O_i)\to H_1(M_i)\), and \(C_i:H_1(O_i)\to H_1(W_Z)\) in the same true \(O_i\) basis. Thus \(|\det A_i|=|\det B_i|=d_i\) by the real boundary cup-product identity on \(M_i\), and \(|\det C_i|=wv\) by §1. The \(H_0\) incidence in the actual cyclic cover has no kernel over \(\Lambda\), since after collapsing its two zero-shift edges the remaining map is \(T-1\). Hence its degree-one Mayer–Vietoris square presentation is
\[
 D(T)=\det
 \begin{pmatrix}
 T A_0&B_0&0\\
 -A_1&0&B_1\\
 0&-C_0&-C_1
 \end{pmatrix}
\]
for the order of \(H_1\) of the actual cover. Evaluating at \(T=1\) presents the vertex quotient of the ordinary Mayer–Vietoris sequence, whose next quotient is the graph's \(\mathbb Z\). The actual preferred zero has \(H_1=\mathbb Z\), and its real inverse core maps to the graph generator; hence the vertex quotient is zero and \(D(1)=\pm1\). Use its common orientation sign to make \(D(1)=1\).

The degree is at most two. Its extreme coefficients have absolute value \(wv d_0d_1\): for the constant term the common edge uses all \(M_1\) rows, the \(O_0\) edge uses all \(M_0\) rows and the \(O_1\) edge supplies the last two; the quadratic term uses the opposite blocks. The cap longitude of a genuine knot zero surgery lifts as the boundary of its true page, so this square presentation is also an Alexander module presentation for the actual knot in the original. Use the Alexander reciprocity for an oriented knot in an integral homology sphere. If both extreme coefficients are nonzero, they agree including sign after centering (evaluation at \(1\) is \(1\), excluding antisymmetry). If they vanish the normalized polynomial is \(1\). Multiplying by \(T^{-1}\) gives the stated form and magnitude. In particular no normalized value was imported from the opposite reciprocal line, and this calculation alone gives no recognition of any filling or any strong splitting.
