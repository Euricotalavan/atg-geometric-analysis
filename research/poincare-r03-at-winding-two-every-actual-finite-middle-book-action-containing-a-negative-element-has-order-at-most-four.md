# At winding two every actual finite middle-book action containing a negative element has order at most four

**R616 — sharp mixed-sign bound without interior stratum preservation.** Retain the actual winding-two marked nonannular middle book \(M=U(r)\), with \(r=\rho\gamma+2\tau\) and \(\rho\) odd. Suppose a faithful finite smooth action \(K\) on the actual \(M\) contains an orientation-reversing element. Then
\[
                                    |K|\le4 .
\]
If equality holds, the group is necessarily Klein four. This bound is sharp by [the actual mixed-sign Klein-four construction](poincare-r03-the-actual-winding-two-middle-book-realizes-a-mixed-sign-klein-four-action.md). Purely positive actions are not covered by this smaller bound: the actual positive dihedral-eight model still attains order eight. No assumption of invariance of the internal book strata, of individual preservation of the ports, or of extension across the outside banks is made. The geometric lower construction is a separate genuine stratum-preserving action.

This is an additional finite-group consequence of the [intrinsic sharp eight theorem](poincare-r03-at-winding-two-the-actual-middle-book-has-sharp-order-eight-for-every-finite-signed-action-without-stratum-preservation.md), with its binding-vertex extension; we use its actual star formula and the intrinsic phase equations, rather than postulate a common binding-torus action.

## 1. Intrinsic lifted phases of the given actual action

Recall the genuine group extension of the preceding intrinsic theorem:
\[
          1\longrightarrow B=\langle z\rangle
                    \longrightarrow \widehat K_B
                    \longrightarrow K
                    \longrightarrow 1 .
\]
Here the kernel is the actual infinite cyclic binding-vertex stabilizer in the genuine Bass--Serre tree, identified with the inner-automorphism kernel using the trivial center. The group \(\widehat K_B\) is the binding-vertex stabilizer of the actual pullback extension from the given homeomorphism action on \(\operatorname{Out}(\pi_1M)\). Its projection is onto \(K\), because the actual vertex type is intrinsically recovered from the page-cuff centralizers and every lift can be returned to the reference binding vertex by an ordinary inner deck translation. This does not assume that the original action preserves the geometric binding submanifold.

The actual four binding edge types have two phases each, denoted \(E_{i,m}\) with \(m\bmod2\). The kernel element \(z^e\) acts by the uniform phase addition \(e\). For any stabilizer lift \(\widehat h\) of a given \(h\in K\), the intrinsic theorem supplies the exact formula
\[
 \widehat h: E_{i,m}\longmapsto E_{\sigma(i),\,\delta m+L-l_i}
              \qquad(\bmod 2),\qquad
 \widehat h z\widehat h^{-1}=z^\delta ,
\]
where \(L,l_i\) are some integers, \(\sigma\) is its intrinsic cuff permutation in \(D_8\), and \(\delta=s\,o(\sigma)\) is its sign on the binding kernel. Here \(s\) is the actual ambient orientation sign and \(o(\sigma)\) is the cyclic ordering sign on the four labels. Use the actual consecutive port passage data \(k_i=k_{i,i+1}\) from [the intrinsic signed annular phase theorem](poincare-r03-the-actual-two-port-middle-books-have-an-intrinsic-signed-annular-phase-and-an-exact-unmarked-homeomorphism-classification.md), with indices cyclic. It proves
\[
     l_i-l_{i+1}+\delta k_i
                   \equiv k_{\sigma(i),\sigma(i+1)}\pmod2,\qquad
                         \sum_i k_i\equiv-\rho\equiv1\pmod2 .
\]
These are the real two-coset binding phases carried by the actual two-port subgroups. In particular the sign \(\delta\) can be dropped only in the displayed congruence modulo two; its genuine integer sign remains essential in the extension.

Three consequences follow immediately.

* If \(\sigma=(1234)\) and \(h\) has order four, the congruences imply \(l_i+k_i\) is constant modulo two. Hence \(\sum_i l_i\) is odd. Four applications of the star formula add \(4L-\sum_i l_i\) modulo two, an odd shift, irrespective of \(\delta\) since \(\delta\equiv1\pmod2\). Therefore \(\widehat h^4=z^e\) for an **odd** integer \(e\). A negative such quarter is impossible: \(o=+1\), \(s=-1\), so its lift inverts \(z\); yet it necessarily commutes with its own fourth power \(z^e\), which would force \(e=0\). The inverse quarter is also excluded when negative by taking its inverse.
* If \(\sigma=(13)(24)\) and \(h\) is a positive involution, the congruences read \(l_i-l_{i+1}+k_i\equiv k_{i+2}\). Adding two successive equations gives \(l_i+l_{i+2}\equiv k_i+k_{i+1}+k_{i+2}+k_{i+3}\equiv1\). Thus two applications of the star formula (here \(\delta=+1\)) shift the phases by \(2L-l_i-l_{i+2}\), odd. Its chosen lift satisfies \(\widehat h^2=z^e\) with odd \(e\).
* If \(h=C\) is negative with \(\sigma={\rm id}\), then \(\delta=-1\), and the congruences give \(l_i-l_{i+1}\equiv0\), so all \(l_i\) have the same parity. Its star permutation is just a uniform phase shift, since \(-m=m\bmod2\). By multiplying its stabilizer lift by \(z\) if required, take a lift \(\widehat C\) whose star action fixes every edge. It still inverts \(z\), a true integer sign.

These statements use the genuine intrinsic tree action, including actual edge type and phase, and are independent of any affine model for a hypothetical signed action.

## 2. Exclude all order-eight groups containing a negative element

By the earlier intrinsic sharp theorem \(|K|\le8\), and the intrinsic signed injection \(K\hookrightarrow D_8\times C_2\) means its order divides sixteen. Suppose for contradiction \(|K|=8\) and there is a negative element. The positive subgroup \(K^+\) has order four, and embeds into \(D_8\) by the faithful intrinsic positive projection. Every subgroup of order four in the square dihedral group contains its central opposite-label half-turn \(P=(13)(24)\): either it contains a genuine quarter rotation and hence its square, or it has two distinct reflections and their nonidentity rotation product, which in an order-four group without quarters must be \(P\). Thus the actual \(K^+\) contains a genuine positive involution \(h_P\) with this permutation.

First suppose the permutation-only projection \(K\to D_8\) has a nontrivial kernel. The signed injection forces it to be the single order-two negative cuff-kernel \(C\), and this element is central in \(K\), since its signed image is \(({\rm id},-1)\). Take the above actual lift \(\widehat C\) acting trivially on the binding star and any actual lift \(\widehat P\) of \(h_P\), with \(\widehat P^2=z^e\), \(e\) odd. Their quotient commutation gives a genuine integer \(k\) such that
\[
                           \widehat C\widehat P\widehat C^{-1}
                                    =z^k\widehat P .
\]
The left star permutation equals that of \(\widehat P\) because the chosen \(\widehat C\) fixes all its edges. Consequently the genuine kernel translation \(z^k\) fixes all phases, so \(k\) is even. But \(\widehat C\) inverts \(z\), while \(\widehat P\) centralizes \(z\). Squaring the displayed equality gives \(z^{-e}=z^{2k+e}\), hence \(k=-e\) odd, contradiction. This also proves the more general local group restriction that a negative cuff-kernel element cannot coexist with that positive opposite-label half-turn in any actual finite action.

Now suppose the permutation-only projection is injective. Since the group has order eight, it is an isomorphism to \(D_8\), and the ambient orientation is a nontrivial character of this group. It takes the genuine quarter \(T\) to the positive sign, since a negative quarter was excluded in §1. Any generating reflection \(R\) must therefore be negative (otherwise the character would be trivial); equivalently all reflections are negative. Their signs on the genuine binding kernel are then both positive:
\[
            \delta(T)= (+1)(+1)=1,\qquad
            \delta(R)=(-1)(-1)=1 .
\]
Choose their genuine stabilizer lifts, with \(\widehat T^4=z^e\) for an odd integer \(e\). The actual quotient relation \(RTR^{-1}=T^{-1}\) yields a genuine integer \(k\) with
\[
                          \widehat R\widehat T\widehat R^{-1}
                                    =z^k\widehat T^{-1}.
\]
Both lifts centralize \(z\). Raising to the fourth power gives \(z^e=z^{4k-e}\), hence \(e=2k\), again contrary to the genuine odd phase.

Both cases exhaust an order-eight signed action, so an actual one containing a negative element has order at most four. If an actual mixed group of order four were cyclic, its order-four generator would be negative (an orientation-nontrivial character of \(C_4\) takes its generators to \(-1\)). By the signed injection, an order-four element must project to an order-four square rotation, since a pair consisting of an element of order at most two and an orientation sign has order at most two. But negative quarters were excluded. Hence each actual mixed order-four group is Klein four. The genuine geometric construction cited above attains this by a simultaneous smooth signed action of the real middle book, with no outside-bank assertion. \(\square\)
