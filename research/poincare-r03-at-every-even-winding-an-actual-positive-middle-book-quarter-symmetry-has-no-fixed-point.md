# At every even winding an actual positive middle-book quarter symmetry has no fixed point

**R616 — intrinsic actual fixed-point obstruction, without interior stratum preservation.** Retain the actual nonannular two-port middle book \(M=U(r)\) with \(r=\rho\gamma+d\tau\), \(d>0\) even and \(\gcd(\rho,d)=1\). Suppose a genuine smooth orientation-preserving diffeomorphism \(T\) of finite order has intrinsic typed-cuff permutation a quarter rotation of the actual square (either \((1234)\) or its inverse). Then \(T\) has genuine order four and has **no fixed point anywhere in \(M\)**. This applies without assuming that \(T\) preserves the internal page, binding or interface annuli. It does not assert that the entire order-four action is free: its square is the nonidentity port-preserving positive half-turn, and can have fixed points. No statement at odd windings or about extension across either actual outside handlebody is made.

## 1. The actual induced finite tree action at even winding

The [intrinsic positive action theorem](poincare-r03-every-actual-finite-positive-action-on-the-nonannular-middle-book-injects-into-dihedral-eight-and-has-the-same-port-preserving-fixed-register.md), applied to the genuinely supplied finite cyclic action, is faithful on the four cuff labels. Thus \(T\) has exact order four. Replace \(T\) by \(T^{-1}\) if necessary so that its permutation is \((1234)\); their fixed points are the same. The intrinsic permutation also shows that it exchanges the two true port components.

Use the actual group notation \(G=\pi_1(M)\), page \(P=\pi_1(S_{0,4})\) (the open four-cusp sphere group), cyclic binding \(B=\langle z\rangle\), and actual four stable access words \(g_i,c_i\) of [the signed annular phase theorem](poincare-r03-the-actual-two-port-middle-books-have-an-intrinsic-signed-annular-phase-and-an-exact-unmarked-homeomorphism-classification.md). Its genuine bipartite Bass--Serre tree \(\mathcal T\) has the page and binding stabilizer types, with actual incident edge image \(\langle z^d\rangle\) in \(B\). Because \(d>1\), the entire \(B\) fixes its reference vertex \(v_B\) alone: its generator \(z\) lies in none of the incident proper edge subgroups. Likewise \(P\) fixes just its reference \(v_P\), since its nonabelian group cannot fix a cyclic edge. This gives uniqueness of any such vertex from its stabilizer, \(N_G(B)=B\), and the earlier \(N_G(P)=P\). In particular \(G\) is centerless (a central element lies in \(P\) and centralizes the nonabelian free \(P\)).

For any representative \(\alpha\in{\rm Aut}(G)\) of the actual outer action of \(T\), the conjugacy classes of the two page and binding vertex stabilizer types are intrinsically preserved: the page is recovered from the two true port subgroups, the binding is the centralizer of any recovered cuff. Sending each vertex to the vertex of its image stabilizer defines a vertex bijection. Just as in [the intrinsic winding-two tree action proof, §1](poincare-r03-at-winding-two-the-actual-middle-book-has-sharp-order-eight-for-every-finite-signed-action-without-stratum-preservation.md), this is a genuine tree map for **any** \(d>1\): align the true port and page subgroups by an inner adjustment, writing \(\alpha={\rm Inn}(a_0)\alpha_0\) with \(\alpha_0(P)=P\). The actual phase theorem gives
\[
               \alpha_0(z)=u z^\delta u^{-1},\qquad
               \alpha_0(g_i)=p_i g_{\sigma(i)}z^{l_i}u^{-1},
                        \quad p_i\in P .
\]
The sheet signs here are \(\delta=s\,o(\sigma)=+1\), since our actual ambient map and its cyclic ordering permutation are positive. For the true edge \(e_i\) from \(v_P\) to \(g_i v_B\), the image endpoints under the aligned rule are \(v_P,p_i g_{\sigma(i)}v_B\), precisely the actual edge \(p_i e_{\sigma(i)}\). Its translates and the inverse map show that all actual edges are carried to genuine edges. The preliminary inner adjustment is an actual tree translation. Uniqueness of vertices proves composition compatibility, without assuming any invariant geometric page or binding.

Suppose \(T\) fixes an actual point \(x\). Base its actual induced fundamental-group automorphism at \(x\), and transport that basepoint to the reference marking by a chosen path. The resulting representative \(\alpha\) satisfies \(\alpha^4=1\) **as an automorphism**, because the based map \(T^4\) is exactly identity. Its order is four, as its intrinsic outer cuff permutation is order four. Consequently it induces a finite cyclic action on the actual tree \(\mathcal T\) by the previous paragraph. A finite group of automorphisms of a tree preserves the finite subtree spanned by an orbit and fixes its center, a vertex or an edge. The vertex types here are preserved, so in the latter case the two endpoints are also fixed. Hence \(\alpha\) fixes an actual page or binding vertex. By conjugating \(\alpha\) in \({\rm Aut}(G)\) by an inner deck automorphism, arrange that it fixes the respective reference vertex. This preserves the order-four equation and its intrinsic permutation and signs.

## 2. A fixed binding vertex is incompatible with its order-four phase

Suppose first \(\alpha(v_B)=v_B\). In its aligned form above \(a_0u\in N_G(B)=B\), say \(a_0u=z^L\). The calculation of the incident edge endpoints in the previous intrinsic tree proof applies unchanged with phases modulo the true \(d\), and gives
\[
              E_{i,m}=z^m g_i^{-1}e_i
                  \longmapsto E_{i+1,\,m+L-l_i}
                       \qquad (m\bmod d).
\]
Indeed its page endpoint \(z^m g_i^{-1}v_P\) maps to \(z^{m+L-l_i}g_{i+1}^{-1}v_P\); the binding endpoint is fixed. The genuine consecutive marked passages \(k_i=k_{i,i+1}\) around the actual annular ring satisfy \(K_0=\sum_i k_i\equiv-\rho\pmod d\), and the true port phase congruences of the phase theorem give
\[
                l_i-l_{i+1}+k_i\equiv k_{i+1}\pmod d .
\]
Thus \(l_i+k_i\equiv c\pmod d\) for a common integer residue \(c\). Apply the actual edge formula four times: its total phase addition is
\[
                     4L-\sum_i l_i
                         \equiv 4(L-c)+K_0
                         \equiv 4(L-c)-\rho\pmod d.
\]
Since \(\alpha^4=1\), this phase addition must vanish on every actual incident binding edge. But \(d\) is even and \(\rho\) odd, so the displayed integer is odd and cannot be divisible by \(d\). This excludes a fixed binding vertex. The calculation uses the genuine lifted annular phase, not a conjectural affine action on the physical binding torus.

## 3. A fixed page vertex is incompatible with a finite negative surface lift

Suppose instead that \(\alpha(v_P)=v_P\). Its restriction \(\beta=\alpha|_P\) is an automorphism of the marked free page group. Its fourth power is identity. Its outer page class has order four because it genuinely permutes the four distinct primitive peripheral conjugacy classes cyclically. The [intrinsic signed phase theorem, §2](poincare-r03-the-actual-two-port-middle-books-have-an-intrinsic-signed-annular-phase-and-an-exact-unmarked-homeomorphism-classification.md) determines also the oriented cusp sign: this actual ambient map is positive but exchanges the two boundary ports, whose outward orientations restrict to opposite common page orientations. Thus it sends each oriented page cuff to a conjugate of the **inverse** of its image oriented cuff. This applies to the present representative preserving \(P\), because it differs from the aligned port-preserving or port-exchanging representative by an inner element normalizing \(P\), hence inner in \(P\). In particular \(\beta\) is the peripheral-preserving, orientation-reversing outer class of the genuine four-punctured sphere.

For exact realization use Kerckhoff, *The Nielsen realization problem*, Annals of Mathematics 117 (1983), 235–265, [§IV general Fuchsian case printed pp.255–256, physical pp.21–22](https://people.math.harvard.edu/~ctm/home/text/others/kerckhoff/nielsen/nielsen.pdf#page=21) and [Theorems 5 and 7, printed pp.257–258, physical pp.23–24](https://people.math.harvard.edu/~ctm/home/text/others/kerckhoff/nielsen/nielsen.pdf#page=23). These passages explicitly include the general Fuchsian surface with cusps and orientation-reversing diffeomorphisms; allowable automorphisms preserve parabolic types. Here \(P\) is the fundamental group of the oriented four-cusp hyperbolic sphere, with actual peripheral cyclic classes exactly its four oriented puncture classes, and the powers of \(\beta\) permute those cyclic classes. Hence the induced finite outer action \(C_4\to{\rm Out}(P)\) is allowable and faithful (permutation order four). The theorem realizes it by isometries of a marked finite-area hyperbolic four-cusp sphere.

More precisely the genuine group of all lifts of that realized order-four surface action to its universal hyperbolic plane fits the exact extension
\[
                  1\longrightarrow P
                     \longrightarrow \widetilde C
                     \longrightarrow C_4
                     \longrightarrow 1 .
\]
The proof of Kerckhoff's Theorem 7, or the elementary centerless extension argument in the same paragraph, identifies this extension with the pullback of \({\rm Aut}(P)\to{\rm Out}(P)\) over the specified outer action. To check this directly, a lift induces by conjugation an automorphism of the marked deck group \(P\). Its kernel in the lift group is trivial: an element inducing the identity commutes with the non-elementary Fuchsian deck group and so is identity on the hyperbolic plane (it fixes the endpoints of each hyperbolic deck element, with at least three distinct such endpoints). Every lift projects to the correct outer automorphism; conversely any automorphism over the same realized outer class differs from one such lift's conjugation action by an inner automorphism of \(P\), realized by an actual deck element. Thus the specific automorphism \(\beta\) of order four corresponds to a genuine isometry lift \(\widetilde\beta\) of order four, not just an outer mapping class with possibly infinite-order lifts.

The isometry of the marked punctured sphere is orientation-reversing: such a surface isometry preserves the coherent peripheral orientation exactly when it preserves the oriented surface, and \(\beta\) reverses all the actual oriented peripheral cuffs as just proved. Its lift to the oriented universal hyperbolic plane is likewise negative because the deck group is positive. But a finite order orientation-reversing hyperbolic-plane isometry fixes a point (for example the center of a bounded finite orbit), and at that point its derivative is a negative orthogonal map of a real two-plane, hence a reflection of order two. The square of a negative isometry with that derivative fixes the point with identity derivative, so is the identity by geodesic continuation. Thus there is no negative isometry of the hyperbolic plane of order four. This contradicts \(\widetilde\beta\).

Neither vertex type can therefore occur for the hypothetical fixed-point representative \(\alpha\), so the original \(T\) has no fixed point. The result concerns the actual positive quarter alone, not freedom of all its powers or any ambient closed filling. \(\square\)
