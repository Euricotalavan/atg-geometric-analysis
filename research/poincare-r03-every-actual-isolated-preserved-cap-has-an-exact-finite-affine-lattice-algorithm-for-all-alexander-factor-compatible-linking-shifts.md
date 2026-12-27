# Every actual isolated preserved cap has an exact finite affine-lattice algorithm for all Alexander-factor-compatible linking shifts

**R652 — general arithmetic characterization, not realization.** Retain one actual isolated clean nested preserved cap with no closed normalized pairs. Fix its actual rooted region tree, actual one-hot companion placement, actual initial singleton signs \(\delta_j\in\{+1,-1\}\) and original actual lower knot \(K\). The true integer shifts \(s=(s_1,\ldots,s_k)\) are those of the actual global linking frame; here we characterize all hypothetical integer lists that pass this precise necessary **local Alexander determinant divisor** test for the fixed placement and signs. The original fixed \(\Delta_K(t)\) is an integral Laurent polynomial with \(\Delta_K(1)=\pm1\).

Then the set of lists passing that test is exactly a finite, constructively enumerable union of affine sublattice cosets in \(\mathbb Z^k\). Individual cosets may be infinite or have unconstrained directions; this result does **not** assert only finitely many integer shifts in the general nonpermutation placement. It does not assert realization by any actual disk, sufficiency for the true upper homology or whole Alexander-module inclusion, or that any specified placement occurs. Additional supplied finite congruences on integer shifts can be imposed in the same exact finite algorithm.

## 1. The actual polynomial and its independent derivative normalization

Let \(\Lambda=\mathbb Z[t,t^{-1}]\), \(P\) the fixed actual parent matrix, \(B\) the actual companion matrix, \(S=(I-P)^{-1}\) the actual integral subtree matrix, \(M=SB\), and
\[
 C_j=t^{-s_j}(1-t^{\delta_j}),\qquad C=\operatorname{diag}(C_j).
\]
The actual local Laurent matrix of the ordinary bank is \(\operatorname{diag}(1-t^{\delta_j})M-\operatorname{diag}(t^{s_j})\). Multiply its row \(j\) by the Laurent unit \(-t^{-s_j}\), giving \(I-CSB\). The determinant identity \(\det(I-UV)=\det(I-VU)\) followed by determinant-one multiplication by \(I-P\) identifies its normalized determinant precisely as
\[
                         F_s(t)=\det(I-P-BC(t)).
\tag{1}
\]
It has \(F_s(1)=1\) because \(C(1)=0\) and \(\det(I-P)=1\) for the rooted acyclic parent tree. Its derivative is independent of the shift list. Namely \(C'_j(1)=-\delta_j\), including the negative actual sign, and Jacobi's determinant derivative at the invertible \(I-P\) gives
\[
 \begin{split}
 F_s'(1)&=\det(I-P)\operatorname{tr}\bigl((I-P)^{-1}
                              (-B C'(1))\bigr)\\
        &=\operatorname{tr}(S B\operatorname{diag}(\delta_j))
          =\sum_{j=1}^{k}M_{jj}\delta_j=:r .
 \end{split}
\tag{2}
\]
In particular \(r\) depends on the actual tree, companion and signs, not on any of the unknown shifts.

By the actual ordinary Alexander factor computation, the necessary determinant condition is \(F_s\mid\Delta_K\) integrally up to a Laurent unit. The ring \(\Lambda\) is a UFD and \(\Delta_K(1)=\pm1\), so its divisor associate classes are finite and every divisor evaluates at one to \(+1\) or \(-1\). For each one choose its sign so \(f(1)=1\). Its unique Laurent representative with both (1)'s value and (2)'s derivative is
\[
                           f_*=t^{\,r-f'(1)} f .
\tag{3}
\]
The independence of the representative follows because multiplication by \(t^h\) changes its derivative at one by exactly \(h\); this also proves uniqueness. Thus the complete determinant test is equality \(F_s=f_*\) to one of a finite exact list of prescribed Laurent polynomials. This step does not require \(\Delta_K\) monic, reciprocal in a particular normalization, or irreducible. No unbounded search over the modifying Laurent unit is needed.

## 2. An exact finite list of signed translated interval terms

Use the true directed graph with a parent edge from every nonroot vertex to its actual parent, and one companion edge from every vertex to its actual companion region. Keep distinct typed parallel edges and genuine companion self-loops. Every diagonal/identity choice contributes one, every parent edge contributes \(-1\), and companion edge from \(j\) contributes \(-C_j\) in its column of (1). The standard full permutation expansion of this actual matrix is a sum over all typed vertex-disjoint directed cycle packings, including the empty packing. Each nontrivial chosen directed cycle must have at least one companion edge, because the actual parent edges alone are acyclic. Here a one-edge genuine companion loop counts as a cycle. The permutation sign on a length-\(d'\) cycle is \((-1)^{d'-1}\); the edge signs contribute \((-1)^{d'}\). Hence a packing \(\mathcal P\) of \(h(\mathcal P)\) cycles has total weight
\[
                        (-1)^{h(\mathcal P)}
                               \prod_{j\in J(\mathcal P)}C_j ,
\tag{4}
\]
where \(J(\mathcal P)\) is the set of its actual companion-edge source vertices. Each source appears at most once since the cycles are vertex-disjoint. This explicitly handles actual parallel edges by keeping the typed term choices separate, not cancelling them before expansion.

Since \(\delta_j\) is exactly \(+1\) or \(-1\),
\[
    C_j=\delta_j\,t^{-s_j+(\delta_j-1)/2}(1-t).
\]
Accordingly (1) is precisely a **finite** signed sum
\[
                  F_s(t)=\sum_{\mathcal P}
                       \sigma_{\mathcal P}\,
                       t^{E_{\mathcal P}(s)}(1-t)^{d_{\mathcal P}},
\tag{5}
\]
where
\[
 \begin{split}
  d_{\mathcal P}&=|J(\mathcal P)|,\\
  \sigma_{\mathcal P}&=(-1)^{h(\mathcal P)}
                             \prod_{j\in J(\mathcal P)}\delta_j,\\
  E_{\mathcal P}(s)&=-\sum_{j\in J(\mathcal P)}s_j+
                      \sum_{j\in J(\mathcal P)}(\delta_j-1)/2 .
 \end{split}
\]
The empty packing has \(d=0,E=0,\sigma=1\). Thus each \(E_{\mathcal P}\) is a known integral affine-linear function of the shift list, and all widths and signs are known constants from the actual tree. This formula rederives the actual cycle-packing coefficients, using only the actual geometric parent/companion matrix. It does not replace true shift values by independent weights.

For any one fixed normalized target \(f_*=\sum_q f_q t^q\) from (3), with nonzero integral coefficients indexed by its finite support, move these target terms to the left of (5), adding one term of coefficient \(-f_q\), width zero, and constant exponent \(q\) for every such \(q\). We obtain the exact equation
\[
                 \sum_{a\in{\cal T}}
                    c_a t^{E_a(s)}(1-t)^{d_a}=0 ,
\tag{6}
\]
where the index set \({\cal T}\) is finite, \(c_a\ne0\) are fixed integers, \(d_a\ge0\) fixed integers, and \(E_a:\mathbb Z^k\to\mathbb Z\) fixed integral affine maps. The actual determinant test for this target is exactly (6). No terms have been dropped if two happen to have equal affine exponents.

## 3. Portable finite interval-cluster solution theorem

For a finite equation of form (6), define the nonnegative integer
\[
                            B_{\cal T}=\sum_{a\in{\cal T}} d_a .
\]
There is a finite enumeration of affine lattice cosets giving its **exact** integer solution set. We give the full constructive proof, including unanchored cancellation components; it is not a numerical cutoff on the unknown shifts.

For any actual solution \(s\), the \(a\)-term of (6) is supported on the entire integer interval
\[
                     I_a(s)=[E_a(s),E_a(s)+d_a]\cap\mathbb Z .
\tag{7}
\]
Indeed all binomial coefficients of \((1-t)^{d_a}\) are nonzero over \(\mathbb Z\), and \(c_a\ne0\). This includes a constant monomial as a singleton integer interval. Form the finite undirected graph on \(\mathcal T\) by joining two indices precisely when their two actual intervals intersect. Distinct graph components have no support point in common. Consequently, if the sum in (6) is zero, then the sum of the terms belonging to **each** such component is separately the zero Laurent polynomial; no coefficient from a different component can cancel one here.

For any intersecting intervals \(I_a,I_b\),
\[
                  -d_b\ \le\ E_b-E_a\ \le\ d_a
\]
with the same conclusion after interchanging them. For any two vertices in one component choose a simple graph path between them. Adding these bounds along the path bounds the magnitude of their start-exponent difference by the sum of the widths of the path vertices, at most \(B_{\cal T}\). The finiteness and the use of a simple path ensure no width is counted unboundedly. A component of singleton monomials has width bound zero, as required.

We therefore execute the following finite enumeration, which also gives all solutions with overlapping or nested cancellation patterns:
1. Enumerate every partition of the finite set \({\cal T}\) into nonempty blocks \({\cal B}\). For each block choose one deterministic reference index \(a_{\cal B}\). Enumerate every tuple of integers \(u_a\in[-B_{\cal T},B_{\cal T}]\) on that block with \(u_{a_{\cal B}}=0\).
2. Retain such block-offset choices only when, for every block, the full exact finite Laurent polynomial equality
\[
                 \sum_{a\in{\cal B}}c_a t^{u_a}(1-t)^{d_a}=0
\tag{8}
\]
holds. This is ordinary coefficient comparison on a finite known exponent interval, not an evaluation in a finite field or a finite Taylor jet.
3. For every retained partition and offset tuple, introduce one integral translation variable \(z_{\cal B}\) per block and solve the finite system of exact affine-linear integer equations
\[
                      E_a(s)=z_{\cal B}+u_a,
                              \qquad a\in{\cal B}.
\tag{9}
\]
A target-support monomial, or the empty packing term, has constant \(E_a\) and automatically pins this common translation if it belongs to the block. A block without such a constant label may have an unbounded translation; (9) retains it, rather than choosing a supposedly representative bounded shift.

Soundness of the enumeration is direct: for any integer solution of (9), the sum of the actual terms in that block equals \(t^{z_{\cal B}}\) times the zero Laurent polynomial (8). Summing proves (6). The enumeration does not impose any interblock separation inequalities; they are not necessary for this soundness, even if distinct blocks happen to overlap in a reconstructed solution.

Conversely, given an integer solution of (6), choose the actual interval-overlap connected components from (7) as the enumerated partition. Set \(z_{\cal B}=E_{a_{\cal B}}(s)\) and \(u_a=E_a(s)-z_{\cal B}\). These offsets are among the bounded enumeration by the simple-path argument, and satisfy (8) because all terms in the component cancel independently. The actual integers satisfy (9). Thus every solution occurs in the enumeration, with no unverified assertion about a normal form of the geometric shifts.

Each finite system (9) is an ordinary integral linear system in \(s\) and the finitely many translations. Integer Smith normal reduction (or integral row/cokernel solving) either proves it empty or gives its entire solution set as one translate of the integer kernel lattice. Projecting this solution set onto the \(s\)-coordinates yields exactly one translate of a finitely generated subgroup of \(\mathbb Z^k\), whose generators can be taken as the projections of a kernel basis and reduced to an integer lattice basis. Some generators can project to zero; this does not obstruct exactness. Hence the projected set is an affine lattice coset (possibly a singleton or full rank) and its generators are computable by finite integer arithmetic. The enumeration contains finitely many such systems, so their union gives precisely the desired finite union of affine cosets. No finiteness of their individual elements is claimed.

The same argument includes any independently prescribed finite congruences \(s_i\equiv r_i\pmod{q_i}\) by adding their exact linear equations with auxiliary integer variables to (9). A finite union of permitted congruence tuples simply repeats this finite enumeration for each tuple. This imposes such arithmetic constraints but does not prove a geometrically realized assignment of the shifts.

## 4. Apply the portable solution to the fixed actual cap

The actual equation (6) is precisely of the proven portable type. Run §3 for each finite normalized target from (3) and take the union. Every actual shift list whose genuine local factor divides the original fixed knot polynomial satisfies one exact equality (6), hence appears. Every list in that resulting finite union gives the true determinant identity (1) with a normalized divisor of \(\Delta_K\), so satisfies exactly this arithmetic test. The signs, parent relations and companion assignments are still those of the underlying supplied genuine chart. Any optional further factor filter (such as \(|f_*(-1)|=1\) under the independently proved same-presentation sign-torsion guard) may be applied to the finite target list before enumeration. Such a filter is not an assumption or consequence of the general algorithm by itself.

This gives, in principle, a decision procedure for an individual integer list and a finite affine-coset representation of **all** lists that pass the determinant test. If all returned projected cosets are zero-rank, this particular chart has only finitely many arithmetic possibilities; if a returned nonempty coset has positive rank, the arithmetic condition admits infinitely many. Either observation concerns the polynomial constraint only. The actual geometry may impose additional group, full invariant-factor, linking, or projection conditions; this theorem by itself does not decide geometric occurrences or force the source to be a known sphere.

**Exact antecedents.** Actual ordinary local linking shifts, genuine geometric Laurent matrix and divisor inclusion: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-a-marked-local-alexander-module-whose-determinant-divides-the-original-lower-knot-polynomial.md` (@19:58:50.109950Z). Actual parent, subtree and companion placement matrix: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-an-integral-unimodular-signed-subtree-companion-matrix.md` (@19:18:51.890020Z). Actual typed cycle-packing register with signed companion edges: `poincare-r03-the-actual-isolated-preserved-cap-tree-has-an-exact-signed-cycle-packing-determinant-and-star-placement-roster.md` (@19:29:47.900531Z). The normalized derivative and complete finite affine-coset enumeration are proved independently above; the modern geometric occurrence problem is deliberately not included in the arithmetic conclusion.
