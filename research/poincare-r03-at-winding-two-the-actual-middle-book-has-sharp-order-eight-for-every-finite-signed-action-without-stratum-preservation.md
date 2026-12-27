# At winding two the actual middle book has sharp order eight for every finite signed action without stratum preservation

**R615 — intrinsic strengthening of the genuine winding-two finite-action bound.** Retain the actual two-port middle book at \(r=\rho\gamma+2\tau\) with the actual primitive meridian and thus odd \(\rho\). Any supplied faithful smooth finite group \(K\) of possibly orientation-reversing diffeomorphisms has order at most eight, **without assuming that it preserves any interior stratum**. The genuine positive dihedral action attains this bound. This is a bound for simultaneous finite actions; the genuine negative winding-two involution still exists. No assertion about extending any action across old outer banks or about all possible group types is made.

## 1. Canonical tree lifts of an actual finite action

Use \(P,B=\langle z\rangle,G=\pi_1(M_r),g_i,c_i\), the two actual port subgroups and the signed actual annulus phases \(k_{ij}\) of [the intrinsic bare-book phase theorem](poincare-r03-the-actual-two-port-middle-books-have-an-intrinsic-signed-annular-phase-and-an-exact-unmarked-homeomorphism-classification.md), §§1–2. Let \(\mathcal T\) be the Bass–Serre tree of the genuine four-edge book. Its two vertex types have stabilizers conjugate to \(P\) or \(B\). The actual \(P\) fixes just its own reference vertex \(v_P\), since every adjacent edge has cyclic stabilizer while \(P\) is nonabelian. The actual \(B\) fixes just its own reference vertex \(v_B\) here: its generator \(z\) does not lie in any of the incident index-two edge stabilizers \(\langle z^2\rangle\). Consequently either type of vertex is uniquely determined by its stabilizer. These two types cannot be mistaken for one another, one being nonabelian and the other cyclic. In particular \(N_G(B)=B\). Also \(G\) has trivial center: a central element normalizes \(P\), thus fixes \(v_P\) and lies in \(P\); centralizing the whole free rank-three \(P\) forces it to be trivial.

Every representative \(\alpha\in\operatorname{Aut}(G)\) of the outer automorphism induced by an actual \(h\in K\) acts on \(\mathcal T\), sending each vertex to the vertex defined by the image of its stabilizer. To verify this is an actual tree symmetry, the page class is intrinsic from the two genuine port classes, and the binding class is intrinsic as the centralizer of a recovered cuff. Thus this rule at least gives a vertex bijection (apply the same rule to \(\alpha^{-1}\)). Align the actual two port subgroups by an inner adjustment of \(\alpha\), writing \(\alpha=\operatorname{Inn}(a_0)\alpha_0\); the aligned \(\alpha_0\) fixes \(P\) and permutes the two port groups according to the actual port permutation. The phase proof gives
\[
                 \alpha_0(z)=u z^\delta u^{-1},\qquad
                 \alpha_0(g_i)=p_i g_{\sigma(i)} z^{l_i}u^{-1},
                 \qquad p_i\in P .
\]
Here \(\sigma\) is the intrinsic cuff permutation and \(\delta\) is the actual ambient sign times the square orientation sign of \(\sigma\). The reference edge \(e_i\) of type \(i\) goes from \(v_P\) to \(g_i v_B\). Under the vertex rule for \(\alpha_0\) its new endpoints are \(v_P\) and \(p_i g_{\sigma(i)}v_B\), using the two exact equations. These are the endpoints of the true edge \(p_i e_{\sigma(i)}\). The same applies to every translate and hence to all actual edges, since the inner adjustment is a genuine ordinary tree translation. The inverse rule also respects edges. This proves the claimed authentic tree action and that it sends each edge type by \(\sigma\). No tree action of an arbitrary algebraic group outside this induced automorphism class is needed. Composition is automatic from uniqueness of the vertex specified by its stabilizer. An inner automorphism by \(x\in G\) has exactly the ordinary deck tree action of \(x\).

Form the exact pullback extension
\[
 \widehat K=\{(h,\alpha):h\in K,\ \alpha\in\operatorname{Aut}(G),\
                              [\alpha]=h_*\in\operatorname{Out}(G)\}.
\]
This construction does not require \(K\to\operatorname{Out}(G)\) to be faithful. Its projection is onto \(K\) with kernel the inner automorphisms of \(G\), canonically \(G\) since the center is trivial. The previous paragraph gives its honest action on \(\mathcal T\). The stabilizer \(\widehat K_B\) of \(v_B\) maps onto \(K\): any lift sends \(v_B\) to a vertex of binding type, and some ordinary deck element returns it to \(v_B\), since \(G\) is transitive on that type. Its kernel is precisely the genuine stabilizer \(B\) of \(v_B\) under the inner deck action. We identify this kernel with \(B=\langle z\rangle\). In particular no simultaneous interior stratum invariance is being imposed on \(K\) in order to obtain this surjection.

## 2. The actual binding-star phase of a quarter lift

The incident binding edges at \(v_B\) are
\[
                   E_{i,m}=z^m g_i^{-1} e_i,\qquad
                     i\in\{1,2,3,4\},\quad m\bmod2 .
\]
The two distinct phases for each actual type are the two genuine cosets of its edge subgroup in \(B\). Multiplication by the kernel element \(z^e\) adds \(e\) to every incident phase. For a lift \((h,\alpha)\in\widehat K_B\), use the aligned \(\alpha=\operatorname{Inn}(a_0)\alpha_0\) of §1. Since \(\alpha\) stabilizes the binding group and \(\alpha_0(B)=uBu^{-1}\), the product \(a_0u\) normalizes \(B\), hence is \(z^L\) for an integer \(L\). In particular conjugation by this lift sends \(z\) to \(z^\delta\) in the actual kernel. The page endpoint of \(E_{i,m}\) is \(z^m g_i^{-1}v_P\), whose actual image is
\[
 \alpha(z^m g_i^{-1})a_0v_P
     =z^{\delta m}a_0 u z^{-l_i}g_{\sigma(i)}^{-1}p_i^{-1}v_P
     =z^{\delta m+L-l_i}g_{\sigma(i)}^{-1}v_P.
\]
Since the binding endpoint is fixed and the two endpoints determine the edge, this is the signed star action \(E_{i,m}\mapsto E_{\sigma(i),\,\delta m+L-l_i}\).

If \(h=T\) is positive with \(\sigma=(1234)\), then \(\delta=1\). The actual phase equation of the bare-book theorem gives
\[
                l_i-l_{i+1}+k_{i,i+1}\equiv k_{i+1,i+2}\pmod2 .
\]
Thus \(l_i+k_{i,i+1}\) is constant modulo two, and \(\sum_i l_i\equiv-\sum_i k_{i,i+1}\equiv\rho\equiv1\pmod2\); the four copies of the constant disappear. If \(T\) has order four, its chosen stabilizer lift \(\widehat T\) has \(\widehat T^4=z^e\) for some integer \(e\) in the actual kernel. Four applications of the actual star formula add \(4L-\sum_i l_i\equiv1\bmod2\). Hence \(e\) is odd. This is a binding-coset parity, not an assumption that \(T\) acts on an actual binding torus by a translation.

## 3. Excluding a full sixteen-element action

By [the intrinsic signed bound](poincare-r03-every-actual-finite-signed-middle-book-action-injects-into-dihedral-eight-times-two-and-a-negative-binding-action-requires-winding-one-or-two.md), \(K\) injects into \(D_8\times C_2\); its order divides sixteen. If it has sixteen elements, this image is the whole group. It contains a genuine positive quarter \(T\) of order four and a genuine negative involution \(C\) fixing all four labels, commuting in \(K\). Lift both to \(\widehat K_B\). The positive quarter has sign \(\delta=1\) on the kernel, while \(C\) has sign \(\delta=-1\) because its square permutation is the identity and its ambient sign negative. Thus \(\widehat T\) commutes with \(z\) and \(\widehat C\) inverts it. The quotient commutation gives
\[
                    \widehat C\,\widehat T\,\widehat C^{-1}
                                      = z^k\widehat T
\]
with an actual integer \(k\). Raise to the fourth power and use \(\widehat T^4=z^e\). The left side gives \(z^{-e}\) and the right side \(z^{4k+e}\); the actual kernel is infinite cyclic, so \(-e=4k+e\). This makes \(e\) even, contrary to the genuine odd binding phase in §2. Hence no order sixteen occurs. The [genuine positive \(D_8\) realization](poincare-r03-the-actual-nonannular-middle-book-realizes-the-full-dihedral-eight-bound-by-a-port-swapping-quarter-rotation.md) supplies the sharp order eight. The argument did not assume invariance of the interior page, binding or any attaching annulus under the supplied maps. \(\square\)
