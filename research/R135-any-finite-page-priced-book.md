# R135: simultaneous spectral realization of any finite Euclidean book

Fix a finite prime field and the geometric Euclidean price and extraction inputs of R68. For every fixed integer \(m\ge2\), one scaled spectral point realizes the marked unit \(m\)-page book, including both spine ends and the shared midpoint, and retains all tensor prices on each separate marked page \(R\). Its complete geodesic enlargement and a single radial blowup yield a compatible price on the entire metric book \(\mathbb R\times_2 T_m\). This is a construction for this book, not a rule for gluing arbitrary priced spaces or prescribing preselected full prices on pairs of pages.

Use logarithms to base 2. Put \(S=\{(-1,0),(0,0),(1,0)\}\), \(a=(0,1)\), and \(R=S\cup\{a\}\) in a genuine Euclidean priced plane \(J\). The abstract finite host is \(m\) copies of \(R\) whose \(S\) labels coincide, with upper tips \(C_i\). Evaluate a folded tensor in \(J\) by grouping all upper factors at \(a\), keeping them separately labeled. The spine controller has width \(W(S)=2\).

## Twist identities

For \(n\) lanes take \(G_n=(\mathfrak S_n)^{m-1}\), permuting the lanes at each tip other than \(C_1\) independently and leaving the first tip and spine unchanged. An indexed list of such permutations is retained as a common label on \(S\). For the full list \(G_n\), let \(t_n\) be the folded price minus \(W(S)\log|G_n|\). The R68 identities do not depend on the number of tip factors:

* For equal-price branches with a branch label only on \(S\), Reveal to the whole folded support \(R\) and use its full direct-sum rule. This gives price at least the branch price plus \(W(S)\) times the logarithm of the list size. Concatenate all left translates of an arbitrary indexed list and relabel \((g,\omega)\) by \((g g_\omega,\omega)\) at the spine. The normalized price of any such list is no larger than \(t_n\), even when permutations repeat.
* Two independent full lists combine by the relative coordinate \(h g^{-1}\); keeping that coordinate fixed, undo it on only the second product factors, and apply the same branch inequality. This gives subadditivity of \(t_n\) under products.
* A pure single-page factor splits off at exactly \(n\) times its old price: use each recorded permutation at \(S\) to make its permutation simultaneous across all factors on that page. Such a permutation fixes its tensor power.
* Repeated local maps commute with lane permutations. Block-diagonal lists give superadditivity in \(n\), and sending all factors from the spine through their own page wires gives a linear upper bound. Therefore \(t=\lim_n t_n/n\) exists, is finite, and is monotone, subadditive on products, and additive with arbitrary pure page factors.

These are properties of the upper twist functional, not a claim that it is itself a spectral point.

## Joint product of all tip-pair wires

Put \(\Delta=m-1\) and \(e=\binom m2\). For an integer alphabet size \(D_0\ge2\), let \(T_{D_0}\) be the product of one rank-\(D_0\) wire on every edge of the complete graph on the tips. Separate routing of each edge through \(O\) gives \(t(T_{D_0})\le 2e\log D_0\). For the reverse bound, choose the controlled vectors from the Euclidean plane (the reflection section's Lemma 16.4):
\[
 X_0=\sum_{\xi=1}^{M} e_\xi^{\otimes S}\otimes v_\xi,\qquad
 v_\xi\in\mathbb F_q^{d'},\qquad
 J(X_0)\ge W(S)\log M+(1-\varepsilon)\log d' .
\]
By powers, \(d'\) can be arbitrarily large. Let \(X=X_0^{\otimes\Delta}\), with joint tag \(c=(c_1,\ldots,c_\Delta)\in[M]^\Delta\). Choose a nonzero joint type component \(X_\tau\) of \(X^{\otimes\ell}\) so that the ordinary sum bound gives
\[
 J(X_\tau)\ge \ell J(X)-M^\Delta W(R)\log(\ell+1).
\]
Write \(\mathcal W_\tau\) for its words of type \(\tau\), with \(\tau_c\) occurrences of tag \(c\). In particular \(|\mathcal W_\tau|\le M^{\Delta\ell}\).

Orient every edge once and choose a local ordering of the \(\Delta\) incidences at every tip. For edge \(f:u\to v\), denote its local port numbers by \(j(u,f),j(v,f)\). Let \(b=\lceil\log_{D_0}(2d')\rceil\), \(L=D_0^b\), \(\mathcal M=\mathrm{Mat}_{d'\times d'}(\mathbb F_q)\), and \(D=|\mathcal M|\). At the tail and head of \(f\), the fixed local block maps indexed by matrices \(P,Q\) are
\[
 A(P)=[I,P,0],\quad B(Q)=[Q^{\mathsf T},I,0],\quad
 A(P) B(Q)^{\mathsf T}=P+Q
\]
(pad to \(L\) columns). For each edge and joint tag, the rule
\[
 \sigma_{f,c}(P)=v_{c_{j(u,f)}}v_{c_{j(v,f)}}^{\mathsf T}-P
\]
is a matrix-set bijection. It may depend on both port numbers; using a single uncoupled vertex tag without this edge prescription would not justify the general graph balance.

At each tip allocate \(D^{e-\Delta}\) groups of \(\ell\) blocks to each of the \(D^\Delta\) ordered local matrix tuples. Thus each tip has \(n=b\ell D^e\) lanes. The common indexed choice \(\omega\) is one independent word of type \(\tau\) for each group at each tip, a total of \(mD^e\) words. For each \(\omega\), define the abstract global slots
\[
 (c,(P_f)_{f\in E(K_m)},j),\qquad
 (P_f)\in\mathcal M^e,\quad 1\le j\le\tau_c.
\]
At a tip the slot's ordered local tuple takes \(P_f\) for an outgoing edge and \(\sigma_{f,c}(P_f)\) for an incoming one. Fixing the tag and any one local tuple fixes exactly \(\Delta\) **distinct** incident edge variables, because each incoming \(\sigma_{f,c}\) is bijective. Therefore exactly \(D^{e-\Delta}\tau_c\) slots map to that tag and tuple, matching the physical multiplicity from the independent type words. A bijection for each tip follows. Reindex global slots by tip 1's actual block positions; this is a simultaneous relabeling of the input copies. All other assignments are the \(m-1\) allowed independent block permutations, with lane orders inside a block unchanged.

After the fixed local maps, every directed edge outputs the displayed rank-one pair for its two designated port factors. A vertex's block tensor is precisely \(v_{c_1}\otimes\cdots\otimes v_{c_\Delta}\), regardless of its edge orientation pattern. The maps are fixed by each tip's **physical matrix tuple**, not by \(\omega\). Splitting the common index at \(S\) into its independent word coordinates thus gives \(X_\tau^{\otimes mD^e}\) after folding. Possible repetitions of the same group permutation do not collapse distinct list indices.

List domination gives
\[
 t_n(T_{D_0})\ge mD^e\left[J(X_\tau)-W(S)\log|\mathcal W_\tau|\right].
\]
With \(M,d'\) fixed, divide by \(n\) and send \(\ell\to\infty\). Then send \(d'\to\infty\) along available powers, and finally \(\varepsilon\to0\). Since \((\log d')/b\to\log D_0\), the lower bound is \(m\Delta\log D_0=2e\log D_0\). In particular
\[
 t(T_2^{\otimes k})=2ek\qquad(k\ge1),
\]
because regrouping bases gives \(T_2^{\otimes k}\cong T_{2^k}\).

## Extraction and the actual book

Apply the same finite simultaneous-bounds lemma and page proportionality used in R68 (December 11 geometric reflection section, Lemma 16.3, equation (16.2)). Prescribe every pure-page \(J\) price as both lower and upper, and the single mixed product \(T_2\) as lower with value \(2e\). The upper wires from \(O\) connect all host sites and their product restricts to the full common binary label, providing positivity. Constant-overhead restriction comparisons are certified by the twist identities and the exact power value of \(T_2\), dividing away a fixed finite overhead. Over the fixed finite field the pure-page prescriptions are countably enumerable.

In the resulting finite integrating measure, a.e. spectrum is proportional to \(J\) on each page; the factors coincide because all pages contain \(S\) with positive width 2. Write \(\lambda\) for this common factor, with \(\int\lambda=1\). Triangle inequalities \(C_i\to O\to C_j\) give every raw pair value at most \(2\lambda\), while the sum of all \(e\) values integrates to at least \(2e\). The individual nonnegative deficits therefore vanish a.e. Choose one \(\lambda>0\) point and restore physical units by \(1/\lambda\). This is one full compatible scaled price preserving every pure page and realizing each tip-pair length 2, not only independently optimized pairs.

For each pair \(i,j\), the four side lengths of \(A,C_i,B,C_j\) are \(\sqrt2\), and the two diagonals are 2. The Reshetnyak rigidity argument of R132 forces this pair's convex hull to be the actual flat square. All such squares share each page triangle consistently by intrinsic convex hull uniqueness. Hence their union gives a small \(m\)-page metric book in the one complete CAT(0) priced realization. The single radial blowup from [R132](R132-compatible-three-page-price-tangent.md) yields the complete homogeneous priced book \(\mathbb R\times_2 T_m\), preserving compatibility across the pair planes. The finite extraction does **not** prescribe arbitrary full prices on these pair planes.

Primary proof inputs and the three-page case: [R68](https://github.com/Euricotalavan/atg-geometric-analysis/blob/730a7694548e3574c86dcfc979eb034f6df95195/research/R68-three-page-spectral-realization.md), [OpenAI December 11 geometric reflection section §§16.1–16.4](https://github.com/openai/math/blob/0a7d702/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf#page=101). Only these geometric price tools are used; this is not an arithmetic assertion or an arbitrary gluing theorem.

The [finite four-page replay](../experiments/atg-r135-k4-lane-balancing-smoke.mjs) checks block counts, a sample relative-permutation match and all 1,920 edge-block coefficients for that sample. The general count, limiting price and extraction are proved above, not certified by that script. The grown half-planes and pair planes have compatible induced prices, not separately specified whole-plane prices. No number of hyperbolic marks in a larger book is asserted here.
