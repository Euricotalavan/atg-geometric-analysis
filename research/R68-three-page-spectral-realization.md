# R68: A spectral realization of the marked three-page Euclidean book

**Theorem.** Over any finite prime field \(\mathbb F_q\), there exists one compatible scaled spectral point for the five-site distances in [R58](R58-five-site-test-for-three-page-book.md). We construct it first with the common midpoint marked. This construction does not prescribe in advance the full spectrum on the tripod of tips.

Use base-2 logarithms and the geometric Euclidean tensor price system \(J\) on \(\mathbb R^2\). A rank-two wire then has physical price equal to its length. Let
\[
 S=\{A=(-1,0),O=(0,0),B=(1,0)\},\qquad a=(0,1),\qquad R=S\cup\{a\}.
\]
Our six sites consist of three copies of \(R\) with the sites of \(S\) identified, and with the three copies of \(a\) labeled \(C_i\). Let \(\rho\) fold all three copies of \(a\) to \(a\), grouping the resulting legs at that point. The goal is to retain \(J\) on each separate page, and to find one point for which all three distances \(C_iC_j\) equal \(2\).

**Inputs.** We use the geometric copy bound and full direct-sum rule, finite simultaneous-bounds lemma and page proportionality, and the controlled-vector lemma (OpenAI, [primary source, §§16.1–16.4, pp. 100–105](https://github.com/openai/math/blob/0a7d702/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf), in particular Lemmas 16.3 and 16.4 and equation (16.2)). What follows is a three-page extension of the finite lane argument for this particular set of marks, not a use of an assumed three-page gluing theorem.

## A twist cost that agrees with the given prices on each page

For \(n\ge1\), set \(G_n=(\mathfrak S_n)^2\). A group element permutes the \(n\) lanes at \(C_2\) and \(C_3\) independently in \(U^{\otimes n}\), leaving the lanes at \(C_1,S\) alone. Given a nonempty indexed list \(P=(g_\omega)_{\omega\in\Lambda}\) in \(G_n\), retain its index as a shared coordinate at every site of \(S\), sum the permuted copies, and fold by \(\rho\). Define \(t_{n,P}(U)\) to be the price \(J\) of the result minus \(W(S)\log_2|\Lambda|\), with \(W(S)=2\). Call the cost for the full group list \(t_n(U)\). Indexed repetitions are allowed: different summands still have different shared indices. All tensors in this argument are nonzero unless otherwise specified.

We will use the following partial direct-sum inequality. If every branch has physical price \(c\), recording the branch index only at \(S\) makes the price at least \(c+W(S)\log_2|\Lambda|\). To see this, copy the branch index to the other locations. By the geometric copy bound this costs at most \((W(R)-W(S))\log_2|\Lambda|\). With the index everywhere this is a full direct sum, of physical price \(c+W(R)\log_2|\Lambda|\). The same argument allows additional labels already retained in every branch.

The relevant identities and bounds are as follows.

1. \(t_{n,P}(U)\le t_n(U)\). Concatenate all left translates \(hP\), \(h\in G_n\). Fixed permutations on the folded factors make all those lists equivalent as tensors, so the partial direct-sum inequality applies to \(h\). But relabeling \((h,\omega)\) as \((hg_\omega,\omega)\) at \(S\) writes the concatenation as the full group twist times an independent common label of size \(|\Lambda|\) on \(S\). Subtracting the label costs gives the claimed inequality.
2. \(t_n(UV)\le t_n(U)+t_n(V)\), with products taken sitewise. In the product of the two full twists let their indices be \(g,h\). Relabel by \((r,g)\) with \(r=hg^{-1}\). At a fixed \(r\), apply \(r^{-1}\) only to the \(V\) factors at the upper sites. The remaining \(g\)-list is the full twist of \(UV\); each branch in \(r\) therefore has that same price. Apply the partial direct-sum inequality, and cancel the corresponding two full-list penalties.
3. \(t_n(XU)=nJ(\rho_*X)+t_n(U)\) when \(X\) is supported on one page. Use the retained index at \(S\) to apply on the \(X\) factors the same lane permutation already applied to their page's upper mark. This makes the permutation simultaneous on all factors of \(X^{\otimes n}\), which is invariant under it, so \(X^{\otimes n}\) splits off.
4. Prices are monotone under restriction, since repeated sitewise linear maps commute with the permutations and remain local after folding. Block-diagonal lists give \(t_{n+n'}(U)\ge t_n(U)+t_{n'}(U)\) by item 1: use the permutations preserving two consecutive blocks and split their independent indices at \(S\).

The unit has cost zero. An upper bound linear in \(n\) follows by moving the factors of a copy of \(U\) from \(O\) to all their sites along individual page wires, using items 2–4. Thus \(t(U)=\lim_n t_n(U)/n\) exists by superadditivity in \(n\), is finite, and inherits restriction monotonicity, product subadditivity and exact additivity with a page-supported factor. This is not itself asserted to be a spectral point.

## One mixed product has all three wire costs simultaneously

Let \(T_d\) be the product of a rank-\(d\) wire on each of the three cyclic edges \(i\to i+1\) of the tips. Sending each wire through \(O\) separately gives \(t(T_d)\le6\log_2d\). We prove the reverse inequality for the **whole product**.

Fix \(\epsilon>0\). The controlled-vector lemma supplies
\[
 X_0=\sum_{c=1}^m e_c^{\otimes S}\otimes v_c,\qquad
 v_c\in\mathbb F_q^{d'},\qquad
 J(X_0)\ge W(S)\log_2m+(1-\epsilon)\log_2d'.
\]
Here \(d'\) can be made arbitrarily large by taking powers, grouping each site and combining the common coordinates. Write \(X=X_0\otimes X_0\) using tags \(c=(c_1,c_2)\) of alphabet size \(m^2\) and upper vector \(u_c\otimes v_c:=v_{c_1}\otimes v_{c_2}\). For large \(\ell\), decompose \(X^{\otimes\ell}\) according to joint tag type. There are at most \((\ell+1)^{m^2}\) types. The ordinary sum bound on the folded support \(R\) gives a nonzero type component \(X_\tau\) with
\[
 J(X_\tau)\ge \ell J(X)-m^2W(R)\log_2(\ell+1).
\]
Let \(\mathcal W_\tau\) be the words of type \(\tau\), with multiplicity counts \(\tau_c\).

Set \(b=\lceil\log_d(2d')\rceil\) and \(L=d^b\). Group \(b\) lanes into blocks, so each edge in a block is a rank-\(L\) wire. Let \(\mathcal M=\operatorname{Mat}_{d'\times d'}(\mathbb F_q)\), \(D=|\mathcal M|\). At an outgoing end use the \(d'\times L\) matrix \(A(P)=[I,P,0]\), and at an incoming end use \(B(Q)=[Q^{\mathsf T},I,0]\), padding to \(L\) columns. They send a rank-\(L\) wire to the coefficient matrix \(A(P)B(Q)^{\mathsf T}=P+Q\). For each tag \(c\), the map
\[
 \sigma_c(P)=u_cv_c^{\mathsf T}-P
\]
is a bijection of \(\mathcal M\). With \(Q=\sigma_c(P)\) the output on the edge is exactly \(u_c\otimes v_c\).

**Balancing the three page permutations.** At each page allocate \(D\) groups of \(\ell\) consecutive physical blocks to each ordered local pair \((P_{\mathrm{out}},Q_{\mathrm{in}})\in\mathcal M^2\). Keep the two local matrix maps fixed by that pair. Choose one word in \(\mathcal W_\tau\) independently for each group on each page: the common list index \(\omega\) records all \(3D^3\) words. There are \(n=b\ell D^3\) lanes. For one such \(\omega\), form global slots
\[
 (c,P_1,P_2,P_3,j),\qquad (P_1,P_2,P_3)\in\mathcal M^3,\quad 1\le j\le\tau_c .
\]
At page \(i\), assign this slot to a physical block with tag \(c\) and pair \((P_i,\sigma_c(P_{i-1}))\), where indices are cyclic. Fixing \(c\) and one local pair fixes precisely two different \(P\)'s, since \(\sigma_c\) is bijective. The third \(P\) is free. Exactly \(D\tau_c\) abstract slots are therefore available for that pair and tag. The physical layout has exactly \(D\tau_c\) such blocks as well, from the \(D\) words of type \(\tau\). Choose a matching at each of the three sites. Reindex all the slots by page 1's physical positions, which is just a simultaneous relabeling of the input lanes. These matchings now require only two independent block permutations (at pages 2 and 3), with lane order kept inside each block.

The two ends of every edge block are now matched by \(\sigma_c\), so the outgoing and incoming local halves at a given block have output \(u_c\otimes v_c\). All maps at the upper sites are fixed by the physical block layout, not controlled by the common index. At \(S\) split the common index into its \(3D^3\) word coordinates. After grouping the folded factors by page, local pair and group, the output is \(X_\tau^{\otimes3D^3}\): each output depends precisely on its own word. In particular the list can repeat group elements without identifying their recorded indices.

There are \(|\mathcal W_\tau|^{3D^3}\) list entries, and \(|\mathcal W_\tau|\le m^{2\ell}\). The comparison with the full list and monotonicity give
\[
 t_n(T_d)\ge 3D^3\bigl[J(X_\tau)-W(S)\log_2|\mathcal W_\tau|\bigr].
\]
Divide by \(b\ell D^3\), first let \(\ell\to\infty\) with \(m,d'\) fixed, and obtain \(t(T_d)\ge6(1-\epsilon)\log_2d'/b\). Taking arbitrarily large \(d'\) and then \(\epsilon\downarrow0\) proves \(t(T_d)=6\log_2d\). In particular this holds for **every** power of the single product \(T_2\), because \(T_2^{\otimes k}\) is \(T_{2^k}\) up to basis relabeling.

## Extraction of one price system

On the six sites prescribe the integral of the log spectral value of each nonzero tensor supported on a single page to equal its Euclidean value \(J\). Impose one further lower bound: the integral for \(T_2\) is at least \(6\). The countably many page prescriptions are possible to list over the fixed finite field: enumerate the dimension tuples and all coefficient arrays. The binary wires \(O\) to the other marks have upper prescriptions and their product restricts to the full binary shared-label tensor, so their logarithmic values cannot all vanish at any spectral point. This verifies the positivity requirement in the simultaneous-bounds lemma.

For its comparison requirement, take any products \(L_0,U_0\) of tensors with lower and upper prescriptions, allowing repetitions. For every \(k\), the \(t\)-value of \(L_0^{\otimes k}\) is \(k\) times the sum of the lower prescriptions, by exact page additivity and the established value on powers of \(T_2\). The same holds for \(U_0^{\otimes k}\) with its upper prescriptions. A restriction
\[
 L_0^{\otimes k}\preceq D_{\mathrm{all}}(C)\otimes U_0^{\otimes k}
 \quad\text{for every }k
\]
with fixed \(C\) therefore yields the required comparison by monotonicity and subadditivity of \(t\), dividing by \(k\) and letting \(k\to\infty\). The extra \(t(D_{\mathrm{all}}(C))/k\) tends to zero. The simultaneous-bounds lemma gives a finite nonnegative integrating measure \(\nu\) over the six-party spectrum.

By the page proportionality result (16.2), almost every point in this measure is proportional to \(J\) on each of the three pages. The proportionality factors coincide because all three pages contain \(S\), where \(J\) has positive width \(2\). Write the common factor as \(\lambda\), so \(\int\lambda\,d\nu=1\). At each such point the triangle inequality via \(O\) bounds the raw binary wire value between two tips by \(2\lambda\). By spectral multiplicativity their sum is the log value of \(T_2\). Its integral is at least \(6\), yet it is bounded pointwise by \(6\lambda\), which integrates to \(6\). Each of the three nonnegative wire deficits must therefore vanish almost everywhere. Select one of those spectral points with \(\lambda>0\) and scale its log values by \(1/\lambda\). That single point retains all the page values and gives every tip–tip length exactly \(2\). Dropping \(O\) by restricting to the five marked sites leaves the physical prices unchanged.

**Scope.** This is an existence proof over the stated finite fields, using the cited Euclidean and finite extraction results. It does not compute the induced tip-triple price, retain a prescribed full two-page spectrum, or construct the hyperbolic nine-point metric. It does not claim an alternative to the classical Poincaré proof. The finite balancing argument can be checked independently of the analytic lemmas; no Lean verification of the complete theorem is claimed.

## Finite bookkeeping check

Run `node experiments/check-r68-three-page-slots.mjs` at the repository root. It uses the field with two elements and an explicit varying arrangement of four tags, checks the two lane-block bijections relative to page 1, and verifies 49,152 edge coefficients over 16,384 blocks (32,768 lanes) per page. Replacing the incoming transpose convention with the wrong one causes a coefficient check to fail. This is only a finite check of the matching argument.

**Lean scope.** [`lean/R68CycleIndex.lean`](../lean/R68CycleIndex.lean) proves the finite equivalence between fixing the incoming and outgoing indices at one vertex and choosing the remaining edge index, including its tagged version. [Lean 4.19.0 CI and axiom audit](https://github.com/Euricotalavan/atg-geometric-analysis/actions/runs/50718830618/job/156506126857) passed for both declarations; each uses only `Quot.sound`. This does not formalize the tensor price comparison, limiting arguments, extraction, or the full realization theorem.
