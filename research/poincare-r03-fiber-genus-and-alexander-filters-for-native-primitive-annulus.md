# Fibre-genus and Alexander filters for the genuine primitive annulus

Suppose the original closed orientable integral homology sphere has an actual retained genus-one \(A\) scar with an opposite proper-power curve \(\lambda\) of \(A\)-winding one. Use its genuine opposite companion as in [the primitive retained annulus](R388-primitive-retained-annulus-controls-trefoil-surgery.md). Write \(U\) for the actual cut \(A\) solid torus, \(V\) for the actual companion solid torus, \(k\ge2\) for the contact winding in \(V\), and \(C=U\cup V\) for the actual solid torus obtained by their longitudinal-on-\(U\) annular joining. Let
\[
 W=\overline{M\setminus U},\qquad E=\overline{M\setminus C}.
\]
Thus \(W\) is the genuine opposite handle addition with all \(g-1\) retained discs, and both \(E,W\) are actual knot exteriors in the original integral homology sphere. The true frontier annulus of \(V\) in \(B\) exhibits \(W=E\cup_f V\), attaching the actual annulus of core slope \(f\) on \(\partial E\) to the primitive boundary slope of winding \(k\) in \(V\). The primary comparison is about this fixed honest retained scar, not an arbitrary algebraic root or a forced fibering.

Orient \(f\) and the core generator \(b\) of \(V\) compatibly, write \(\eta:H_1(E)\cong\mathbb Z\) and \(d=\eta(f)>0\). Mayer–Vietoris and \(H_1(W)=\mathbb Z\) give \(\gcd(d,k)=1\); in particular \(d\ne0\). Normalize \(\chi:H_1(W)\cong\mathbb Z\) by \(\chi|_E=k\eta,\ \chi(b)=d\). The class of \(f\) is infinite in \(\pi_1 E\) by \(d\ne0\), so the actual annular van Kampen is an injective amalgam
\[
                      \pi_1 W = \pi_1 E*_{\langle f\rangle=\langle b^k\rangle}\langle b\rangle.
\]

## 1. Exact fibre genus and an original genus-one descent

The kernel of \(\chi\) acts on the actual annular tree. Edge and \(V\)-vertex stabilizers in the kernel are trivial, and its \(E\)-vertex groups are \(k\) copies of \(\ker\eta\). The quotient vertices are indexed by residues mod \(k\) and mod \(d\), and edges by residues mod \(kd\); endpoints are their two residues. Hence the quotient graph is the complete bipartite graph \(K_{k,d}\), exactly, by the Chinese remainder theorem, and
\[
       \ker\chi=\Bigl(*_{i=1}^k\ker\eta\Bigr)*F_{(k-1)(d-1)}.                 \tag{1}
\]
In particular if \(W\) is a genuine fibre bundle with connected fibre of genus \(h\), the free factors \(\ker\eta\) are finitely generated. The actual \(E\) is irreducible in this case: a sphere in its interior must separate since it separates in the irreducible \(W\), and the side of the sphere containing the connected torus \(\partial E\) in \(E\) lies on the \(W\) side containing \(\partial W\) (the attached \(V\) and its residual boundary are on that side). That side cannot be the ball bounded by the sphere in \(W\). The other side is entirely in \(E\), hence is the ball. The irreducibility of \(W\) here is the standard irreducibility of an orientable bundle with connected non-spherical fibre and torus boundary.

By Stallings' fibering theorem, \(E\) fibres with connected orientable fibre of genus \(e\), with one boundary since \(H_1(\partial E)\to H_1(E)\) surjects. If \(\ker\eta=1\), the same conclusion follows simply by compressing the actual boundary torus of the irreducible \(E\), yielding a solid torus; this avoids any exceptional-group wording of fibering. The fibre of \(W\) likewise has one boundary. Taking free ranks in (1) gives the classical cable fibre-genus equality in this marked setting:
\[
                           h=k e+\frac{(k-1)(d-1)}2 .
\]
In particular **if \(h<k\), \(E\) is a solid torus and the original \(M=C\cup E\) has genus at most one**. If its group is trivial it is \(S^3\) by the genus-one meridian gluing calculation. This includes the genuine once-punctured-torus bundle case \(h=1\), for every \(k\ge2\), without identifying an arbitrary simply connected filling or assuming Poincaré. For a general \(W\) this does not force fibering, or bound its fibre genus.

## 2. Exact Alexander filter without any fibering hypothesis

Use the actual covers with groups \(\ker\chi,\ker\eta\), and rational Laurent coefficient rings for module orders. In the graph of spaces of the first cyclic cover the lifted annuli are contractible, the \(V\) vertices are contractible, and there are the above \(k\) lifts of the infinite cyclic \(E\)-cover. Mayer–Vietoris gives a deck-equivariant exact sequence
\[
 0\longrightarrow
 \mathbb Q[t^{\pm1}]\otimes_{\mathbb Q[s^{\pm1}],\,s\mapsto t^k}
          H_1(E_\eta;\mathbb Q)
 \longrightarrow H_1(W_\chi;\mathbb Q)
 \longrightarrow H_1(K_{k,d};\mathbb Q)\longrightarrow 0 .
\]
Indeed the graph map on \(H_0\) is ordinary incidence and its kernel is exactly the graph \(H_1\). The induced first term accounts for the deck action rotating the \(k\) actual \(E\) vertices, with \(t^k\) acting by the original \(\eta\)-deck shift on a preferred vertex. The last term, as a \(\mathbb Q\)-space, is the tensor of the two augmentation-zero spaces of the \(k\) and \(d\) cyclic vertex sets, since the edge-coordinate array has zero row and column sums. The deck shift rotates both factors by one. Its eigenvalues are therefore \(\zeta_k^i\zeta_d^j\) with \(1\le i<k,1\le j<d\), distinct by coprimality. The characteristic polynomial is precisely the torus cable factor; thus, using the usual Alexander normalization \(\Delta(1)=1\), one obtains the classical satellite polynomial formula by an actual marked-cover calculation:
\[
                 \Delta_W(t)\doteq
                 \Delta_E(t^k)
                 \frac{(t^{kd}-1)(t-1)}{(t^k-1)(t^d-1)} .                  \tag{2}
\]
The displayed factor is \(1\) if \(d=1\). Here \(\doteq\) allows a Laurent-unit shift and orientation reversal. The usual integrality and reciprocity apply because these are genuine knots in an integral homology sphere, not arbitrary presentations; one can use their Seifert-matrix normalization. Their nonconstant breadths are even, since reciprocal endpoint pairing of an odd breadth would force even value at \(1\).

Thus if the breadth of \(\Delta_W\) is less than \(2k\), then \(\Delta_E=1\) and \(\Delta_W\) is exactly the displayed torus cable factor. In particular a breadth-two Alexander polynomial other than \(t^2-t+1\) up to Laurent units, including **every breadth-two nonmonic example**, rules out any such primitive proper-power contact. At breadth two, \(d=1\) gives no nonzero breadth under that assumption; otherwise \((k-1)(d-1)=2\), so \(\{k,d\}=\{2,3\}\), which gives the stated factor. More generally a nonconstant \(\Delta_W\) leaves only finitely many numerical pairs \((k,d)\): for \(d>1\), \((k-1)(d-1)\) cannot exceed its breadth; for \(d=1\), periodic substitution forces \(2k\) not to exceed its breadth. This is a filter, not a converse: one cannot infer real topology or a simple power class merely by factoring a polynomial.


## 3. The next fibre-genus range has a recognized true companion

If \(W\) fibres and \(h<2k+(k-1)(d-1)/2\) (in particular \(h<2k\)), the exact equality gives \(e\le1\). The disk-fibre case above is a genus-one decomposition of the original \(M\). In the new case \(e=1\), the actual once-punctured-torus bundle \(E\) is a trefoil or figure-eight exterior up to orientation, without needing to assume its original filling is \(S^3\).

Here is the unmarked compact-bundle recognition. The monodromy matrix \(Q\in\mathrm{SL}_2(\mathbb Z)\) satisfies \(|\det(Q-I)|=1\) by \(H_1(E)=\mathbb Z\), so its trace \(T\) is 1 or 3. Every integral matrix of a fixed one of these traces and determinant one has the same \(\mathrm{GL}_2(\mathbb Z)\)-conjugacy class. Indeed identify \(\mathbb Q^2\) with \(K=\mathbb Q(\alpha)\), \(\alpha^2-T\alpha+1=0\), so \(Q\) acts by multiplication by \(\alpha\); this uses irreducibility of the displayed polynomial over \(\mathbb Q\). The lattice image is a fractional ideal of \(\mathbb Z[\alpha]\). For \(T=1\) the ring is the Eisenstein integer ring with a basis \((1,\alpha)\); for \(T=3\) it is the golden-ratio integer ring with basis \((1,\alpha-1)\). Both are norm-Euclidean: round the two coordinates to obtain errors \(|x|,|y|\le1/2\), and the absolute norm error is bounded by \(|x|^2+|xy|+|y|^2\le3/4<1\) in either basis. Thus the fractional ideal is principal, and its basis generator and its multiple by \(\alpha\) give the single companion matrix. The ordinary homeotopy group of the once-holed torus acts faithfully as \(\mathrm{GL}_2(\mathbb Z)\) on homology, and unmarked bundles are classified by these conjugacy classes ([Culler–Jaco–Rubinstein, §§1.2–1.3](https://marc-culler.info/static/home/papers/TorusBundles.pdf#page=3)); boundary twists are not a hidden parameter when the boundary is unparametrized. [Baker–Petersen, Remark 2.1 and Lemma 2.8](https://www.math.fsu.edu/~aluffi/archive/paper442.pdf#page=6) give the genuine trefoil and figure-eight models with traces \(1,3\), respectively.

The original \(M=C\cup E\) is by construction one actual torus filling of this very \(E\). If \(\pi_1M=1\), two-bridge Property P ([Ohtsuki, Corollary 5.3](https://doi.org/10.2969/jmsj/04610051)) says this filling is meridional in the recognized knot exterior, and hence genuinely \(S^3\). This last step identifies a known reference knot exterior first; it invokes no recognition of arbitrary simply connected manifolds. There is no analogous conclusion asserted from an ordinary genus-one surface without fibering of \(E\).
