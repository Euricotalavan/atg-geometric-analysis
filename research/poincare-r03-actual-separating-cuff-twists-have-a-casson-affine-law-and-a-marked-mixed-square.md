# Actual separating-cuff twists have a Casson affine law and a marked mixed square

Let \(M=A\cup_\Sigma B\) be an actual oriented integral homology sphere with an actual Heegaard level. Let \(\Gamma=\{K_i\}\sqcup\{J_j\}\) be a collection of pairwise disjoint actual essential level cuffs, where each \(K_i\) is separating on the level. Use the actual signed twisting slopes \(\mu_i+n_i\lambda_i\) and \(\mu_j+m_j\lambda_j\), with their original level framings, so \(n_i,m_j\) are the literal integer denominators in the zero-preferred-framing case. Write \(M_{\mathbf n,\mathbf m}\) for the result.

For any fixed \(\mathbf m\) giving an integral homology sphere \(M_{\mathbf 0,\mathbf m}\), all \(\mathbf n\) are integral-homology outputs, and in the usual Casson normalization
\[
 \lambda(M_{\mathbf n,\mathbf m})
 =\lambda(M_{\mathbf 0,\mathbf m})+
       \sum_i n_i a_2(K_i;M_{\mathbf 0,\mathbf m}).
\]
In particular no coefficient involves two distinct separating variables. If the actual framed linking matrix of the \(J_j\)'s is zero, all \(\mathbf m\) are homology outputs and the coefficient of \(n_i m_j m_k\), \(j\ne k\), is a nonnegative integer square computed from the actual level subsurface and the two original linking covectors. This is the classical triple-linking square in this marked setting, not a new general Casson surgery formula.

## 1. The actual level gives disjoint surfaces and the affine law

Choose a basepoint of \(\Sigma\) off the cuffs. For each \(K_i\) take the side \(S_i\) of its separating circle which does not contain the basepoint. For disjoint separating circles these subsurfaces are nested or disjoint: a circle in the interior of another's chosen side cuts off its own chosen side there. In a true one-sided level collar, push the interiors of the \(S_i\)'s to distinct constant heights, giving each strictly higher height than every strictly contained one. Keep the boundary on the original \(K_i\) by adding the genuine vertical collar along \(K_i\). These are embedded disjoint Seifert surfaces \(\widehat S_i\): where one subsurface contains another, the inside surface and its rim collar stop strictly below the outside sheet, while the outside rim is disjoint from the inside sheet. For unrelated subsurfaces the collars are already disjoint. Their interiors also avoid every other genuine cuff \(J_j\), which is on the original level. Choose the original surgery tubes small enough to respect these disjointnesses. The preferred longitude of each \(K_i\) is its physical level longitude: the spanning collar rotates the original level framing by a constant normal quadrant, not a full twist as one traverses the cuff.

The actual framed linking matrix thus has zero rows and columns on the \(K_i\)'s, including their diagonal framings. The determinant formula for actual marked twist filling then shows that the integral homology condition is independent of \(\mathbf n\). Alternatively, the actual \(K_i\) surfaces still span after any of the other fillings, so on an integral homology output of the \(J_j\)-fillings these are successive \(1/n_i\) surgeries.

After any chosen \(J_j\) fillings, the actual pairwise disjoint \(\widehat S_i\)'s still exist. During surgery on \(K_{i'}\), each cycle and positive push-off on \(\widehat S_i\) for \(i\ne i'\) has zero linking with \(K_{i'}\), witnessed by the true \(\widehat S_{i'}\). Thus every entry of the Seifert matrix of \(K_i\) is unchanged by these fills, by [Lescop, Lemma 9.5, printed p. 1002, PDF p. 24](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=24), which subtracts \((q/p)\operatorname{lk}(J,V)\operatorname{lk}(K,V)\) from the linking of \(J,K\) after \(p/q\) filling on \(V\). Now apply the [Casson \(1/n\)-surgery formula, Theorem 2.2, PDF p. 5](https://arxiv.org/pdf/2003.05527#page=5) in any order, including the zero-exponent base. This proves the displayed affine law in the actual separating exponents.

## 2. The mixed square from the physical Seifert pairing

Suppose the framed \(J_j\) block is exactly zero, that is, both their pairwise linking numbers and their individual original surface framings are zero. Fix \(K_i\) and a basis \(x_1,\ldots,x_{2h}\) of \(H_1(\widehat S_i;\mathbb Z)\), where \(h\) is the genus of this actual Seifert surface. Write \(V_{pq}=\operatorname{lk}(x_p^+,x_q)\), \(J=V-V^{\mathsf T}\), \(S=(V+V^{\mathsf T})/2\), and \(v_j=(\operatorname{lk}(x_p,J_j))_p\). The use of the letter \(J\) for the unimodular skew form is separate from the named knot \(J_j\). Positive push-offs have these same linking covectors, since they can move through the normal collar disjoint from the \(J_j\)'s. All \(J_j\)-fillings are now genuine \(1/m_j\) fillings; any earlier one preserves linking with a remaining \(J_j\), and preserves its zero framing, because the cross linking numbers vanish. Lescop's linking update therefore gives the actual Seifert matrix
\[
                     V(\mathbf m)=V-\sum_j m_j v_jv_j^{\mathsf T}.
\]

For a Seifert matrix of an oriented knot in an integral homology sphere use the normalized Alexander determinant
\(\Delta(t)=\det(t^{1/2}V-t^{-1/2}V^{\mathsf T})\), with \(\Delta(1)=1\). Its \(z^2\) coefficient for \(z=t^{1/2}-t^{-1/2}\) is \(a_2\). Indeed \(\det J=1\) and the matrix inside that determinant equals \(\sqrt{1+z^2/4}\,J+zS\). Put \(P=J^{-1}S\); the trace of \(P\) is zero by skew-symmetry and symmetry. Expansion of the determinant to second order gives
\[
                         a_2=h/4-\tfrac12\operatorname{tr}(P^2).
\]
For the filled matrix replace \(P\) by \(P-\sum_jm_j R_j\), where \(R_j=J^{-1}v_jv_j^{\mathsf T}\). Skew-symmetry gives \(R_j^2=0\), and
\[
   \operatorname{tr}(R_jR_k)
     =(v_j^{\mathsf T}J^{-1}v_k)(v_k^{\mathsf T}J^{-1}v_j)
     =-(v_j^{\mathsf T}J^{-1}v_k)^2 .
\]
Thus
\[
   a_2(K_i;M_{\mathbf 0,\mathbf m})
     =a_2(K_i;M)+
       \sum_jm_j\operatorname{tr}(PR_j)+
       \sum_{j<k}m_jm_k(v_j^{\mathsf T}J^{-1}v_k)^2 .
\]
The linear coefficient is integral as well: with \(w_j=J^{-1}v_j\) it is \(-w_j^{\mathsf T}Vw_j\). By the affine law this proves that the literal coefficient of \(n_i m_jm_k\) is the displayed square, with positive sign for the stated slope and Casson conventions. Up to sign before squaring, \(v_j^{\mathsf T}J^{-1}v_k\) is the familiar triple intersection: choose Seifert surfaces of \(J_j,J_k\) avoiding the other cuffs and restrict their Poincaré-dual intersection cycles to \(\widehat S_i\). Their algebraic intersection there is exactly this pairing. This agrees with [Lescop, Proposition 6.1, PDF p. 15](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=15).

Whenever an actual mixed square is nonzero, the separating-cuff coefficient cannot vanish identically as a polynomial in the remaining exponents. At fixed other exponents where this coefficient is nonzero, at most one value of \(n_i\) can be simply connected, by the Casson vanishing of a simply connected homology sphere. A zero slope or coefficient is not a criterion for simple connectivity.
