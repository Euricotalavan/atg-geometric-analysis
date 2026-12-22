# Full selector union width is a coupled guard beyond normal wires

Use the actual full-index relative selection, rather than an arbitrary CAT(0) placement satisfying its normal wires. For two registered pure pages \(B_1,B_2\) with the actual shared finite controller \(S\), the selected physical width in [Chessa v4, Lemma 25](https://hexagonmath.org/pdf/2612.02196v4#page=20) and the relative old-port variant is
\[
 W(B_1\cup B_2)=W(B_1)+W(B_2)-W(S).
\]
The two copies of any non-controller coordinate count as separate abstract page slots before quotient. Width is defined after legitimate price-continuity coalescence; the displayed identity is part of the full selector, not inferred from a list of wires.

## 1. Subrosters and near overlap

For every \(A_i\subseteq B_i\) containing S, the selected widths satisfy
\[
 W(A_1\cup A_2)=W(A_1)+W(A_2)-W(S).                    \tag{1}
\]
The upper is intersecting submodularity. For the lower add the missing \(B_1\) and then \(B_2\) sites; diminishing increments bound their total addition to the union by \(W(B_1)-W(A_1)+W(B_2)-W(A_2)\). Insert the equality for the whole roster. Thus with this **fixed finite S**, the equality survives a cofinal enlargement of the pure pages in one selected price, retaining all actual old/fresh pure prices.

For individual pure marks \(p_i\) define their inherited marginal widths \(\delta_i=W(S\cup\{p_i\})-W(S)\). By (1), joint width is \(W(S)+\delta_1+\delta_2\). Moving the second extra diagonal slot to the first site costs at most \(d(p_1,p_2)\) at the physical scale, and coalesces the width to \(W(S)+\delta_1\). Reverse the slots as well to get
\[
 d_{\rm selected}(p_1,p_2)\ge \max(\delta_1,\delta_2). \tag{2}
\]
In particular a metrically identified extra native corresponding mark is free over S in each registered pure page. More generally, moving a list of pure \(A_2\setminus S\) slots to any matching old \(A_1\) positions costs at most the sum of their paired distances; (1) therefore bounds that sum below by \(W(A_2)-W(S)\). This does not assert that a metric shortcut between otherwise disjoint images forces any such near overlap.

## 2. An explicit exposed-tag marginal directly from width

Let the pure registered source be an actual orthogonally isotropic \(B\times_2H\), as in R187. Suppose unit e uniquely exposes the factor tag \(u_i\) of one label \((b_i,u_i)\in S\). Write \(u_j=w_j+t_je\), translate the common scalar origin so \(0\le t_j\le r=t_i\), and put \(g_j=r-t_j>0\) for \(j\ne i\), \(w_j\perp e\). For a native point \(p=(b,u_i)\) at \(L=d_B(b,b_i)\), set \(\delta(p)=W(S\cup\{p\})-W(S)\).

Choose a real n-dimensional \(E_n\subset H\) containing e and perpendicular to all \(w_j\), and a symmetric \(1/2\)-net \(N_n\) of its unit sphere, with at most \(2\cdot5^n\) points by the elementary packing bound; write \(h_n(G)=\max_{v\in N_n}v\cdot G\ge\|G\|/2\). Rotate each input by sending e to \(v\in N_n\) and fixing the perpendicular labels. All old full prices are invariant under these actual orthogonal motions, so every rotated copy \(S_v\) together with its extra native point \(p_v=(b,w_i+rv)\) has the same marginal \(\delta(p)\). Let \(Q_j=\{(b_j,w_j+t_jv):v\in N_n\}\), \(Q=\bigcup_jQ_j\), and \(P=\{p_v:v\in N_n\}\). Adding the extra p points one at a time to Q costs at most \(|N_n|\delta(p)\), by diminishing increments from the actual corresponding \(S_v\).

Each actual base pair together with the full \(E_n\) factor forms an isometric slab. Its original widths are exact Euclidean by a price-preserving extension of its base segment at both ends to a full line using R185 relative flat-fibre grafting. Consequently
\[
 W(Q_i\cup P)=W(Q_i)+L,\qquad
 W(Q_i\cup Q_j)-W(Q_i)
   =I_{j,n}:=\sqrt{2\pi}\,\mathbb E(\ell_j g-g_jh_n(G))_+,
\]
where \(\ell_j=\sqrt{d_B(b_i,b_j)^2+\|w_i-w_j\|^2}\), \(g\) a standard scalar Gaussian and \(G\) an independent standard \(E_n\)-Gaussian. For the first formula the two clouds have identical factor polytope and differ by a pure Euclidean segment of length L; their convex hull is that Minkowski sum. Both identities concern the given native widths; they do not assume the optimizer's geometry. Submodularity yields
\[
 \delta(p)\ \ge\ \frac{(L-\sum_{j\ne i}I_{j,n})_+}{|N_n|}
 \quad\text{for every }n.                                   \tag{3}
\]
Indeed \(W(Q_i)+L\le W(Q\cup P)\le W(Q_i)+\sum_{j\ne i}I_{j,n}+|N_n|\delta(p)\). The old slab-length constants \(\ell_j\) do not depend on n. If \(\ell_j=0\) the increment is zero. Otherwise the same elementary Gaussian tail comparison as R188 gives
\[
 I_{j,n}\le\ell_j\big[e^{-(\log2/2-1/4)n}
                       +e^{-g_j^2n/(16\ell_j^2)}\big].
\]
For completeness, \(\Pr(\|G\|<\sqrt{n/2})\le e^{-(\log2/2-1/4)n}\) by the Gaussian negative-exponential moment; on the other event use \(h_n(G)\ge\sqrt n/(2\sqrt2)\) and integrate \(g_+\) above the corresponding scalar threshold. Hence (3) is a strictly positive explicit old marginal whenever \(L>0\). It also gives a uniform bound for all b at a prescribed positive minimum distance from \(b_i\), with no compactness hypothesis. At a slightly perturbed tag \(u\), ordinary slot transport changes the marginal by at most \(\|u-u_i\|\). Equations (2)–(3) therefore exclude not just exact wrong-base overlap at a unique exposed native tag, but also sufficiently close corresponding marks at nearby tags in a true full-index selected price.

The argument in §2 only rotates actual **native** source points, not arbitrary external free copies; this avoids any implicit equivariant optimizer assumption.

## 3. Scope of the earlier product-seam collapse controls

The earlier affine and intrinsic product-factor collapse placements satisfy the specified adjacent supported normal wire data, all full registered **pure** prices and actual shared labels. They were not claimed to certify the full **selected joint union width** (1). In particular if an enlarged product seam identifies the tag \(u_i\) at an arbitrary wrong native base \(b\ne b_i\), (1) and (3) specifically forbid that placement for a true full-index selector. The distinction applies even to the countermodel preserving the entire factor normal fan. Thus those controls rule out an inference from the local wire data alone, not the possibility of leveraging the complete selector.

These width inequalities do not turn a shorter geodesic into an extra shared point. A CAT(0) enlargement can create a mixed shortcut without the two convex pages intersecting outside their controller. A global lower needs an additional quantitative/geometric argument or an explicit further tensor constraint.
