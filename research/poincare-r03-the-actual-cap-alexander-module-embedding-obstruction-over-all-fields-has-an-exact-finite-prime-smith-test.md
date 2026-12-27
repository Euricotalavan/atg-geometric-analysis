# The actual cap Alexander module embedding obstruction over all fields has an exact finite-prime Smith test

**R652 — exact arithmetic test for abstract module compatibility, distinct from actual marked inclusion.** Retain a fixed actual lower knot \(K\) with a genuine integral Alexander presentation \(G(t)\) (for example its actual Seifert matrix presentation). Its determinant is the original \(\Delta_K\) up to Laurent unit and has value \(\pm1\) at one. Let \(A(t)\) be the block diagonal matrix of a fixed finite list of actual local Alexander cap matrices \(A_i(t)\) with fixed integral shifts, each determinant having value \(\pm1\) at one. Write \(\Lambda=\mathbb Z[t,t^{-1}]\). The intended list is either one actual isolated preserved cap, or several with genuine pairwise disjoint compact relative lower neighborhoods as in the actual simultaneous torsion injection theorem. Thus a necessary **true marked inclusion** condition is that for every field \(L\),
\[
             \operatorname{coker}_{L[t^{\pm1}]}A
                 \lhook\joinrel\longrightarrow
             \operatorname{coker}_{L[t^{\pm1}]}G
\tag{1}
\]
as Laurent modules. We give an exact finite computation deciding whether **some abstract injective Laurent-module map** exists in every field. It does not decide whether any such map is the genuine marked inclusion, or whether an integral \(\Lambda\)-module injection exists. The actual geometry supplies those additional requirements.

The procedure checks one rational Smith calculation, then a finite explicit set of ordinary primes determined by that calculation and its rational change matrices. Every other prime characteristic automatically meets the abstract compatibility test if the rational one succeeds. An arbitrary field extension beyond its prime field never changes this abstract criterion for the two given matrices. In the supplied **all-star** row, where local cyclic modules are \(\Lambda/(F_i)\), the entire finite-prime test can be made uniformly over all integer shift lists with each of the finite factor choices, even if the general nonpermutation shift solution set is infinite.

## 1. Exact invariant-factor test over a field

Let \(L\) be any field and \(R=L[t,t^{-1}]\), a PID. Since both integral determinants have value \(\pm1\) at one, neither can become the zero polynomial over any field. Thus both matrix cokernels in (1) are finitely generated torsion \(R\)-modules. Compute their Smith normal forms, padding either presentation with identity blocks if needed so both have the same number \(h\) of diagonal positions. Unit factors are placed **first** in these diagonal lists. Write the resulting nonzero diagonal invariant factors in divisibility order
\[
          d_1\mid d_2\mid\cdots\mid d_h,\qquad
          e_1\mid e_2\mid\cdots\mid e_h.
\tag{2}
\]
Include padded units as actual zero cyclic module summands. Then the exact abstract criterion for (1) in this field is
\[
                        d_j\mid e_j\text{ in }R
                         \quad\text{for every }j.
\tag{3}
\]
For a proof of necessity, take an irreducible \(\pi\in R\) and any \(a\ge1\). For a torsion \(R\)-module \(M\) let \(M_{\pi}\) be its \(\pi\)-primary submodule and \(M_{\pi}[\pi]\) its subspace killed by \(\pi\). The dimension over the residue field \(R/(\pi)\) of
\[
                (\pi^{a-1}M_{\pi})\cap M_{\pi}[\pi]
\]
is exactly the number of primary cyclic summands whose exponent of \(\pi\) is at least \(a\). Indeed on \(R/(\pi^b)\) the last nonzero \(\pi\)-layer has dimension one and lies in \(\pi^{a-1}M_{\pi}\) precisely when \(b\ge a\). An injective module map restricts to an injection of these subspaces, because it maps primary elements to primary elements, commutes with powers of \(\pi\), and preserves the kernel of \(\pi\) on its domain. Thus the local count at every \(a\) is at most the global count.

The \(\pi\)-valuations of the lists (2) are nondecreasing, including zeros for units or factors prime to \(\pi\). If for some common index \(j\) the local valuation were larger than the global at that index, take \(a=\nu_\pi(d_j)>\nu_\pi(e_j)\). The local list would have at least \(h-j+1\) factors with valuation at least \(a\), whereas the global list could have at most \(h-j\), contradicting the count. Hence \(\nu_\pi(d_j)\le\nu_\pi(e_j)\) for all \(\pi,j\), exactly (3). This is why the lists are aligned at their largest ends by placing padded units at the beginning, rather than pairing arbitrarily.

Conversely if (3) holds, write \(e_j=d_j q_j\) in \(R\). Then the map \(R/(d_j)\to R/(e_j)\) multiplying a class by \(q_j\) is well defined and injective: \(q_j x\in(e_j)=(d_jq_j)\) implies \(x\in(d_j)\) since \(R\) is a domain and \(q_j\ne0\). Taking all these maps together and transporting them through the actual coefficient Smith presentations gives an abstract injection. This proves exactness of (3); it does not choose a geometric slit cuff map.

## 2. Field extensions neither create nor remove this possibility

If \(L_0\subset L\) is any field extension, compute the Smith forms over \(L_0[t^{\pm1}]\). Their actual two-sided invertible row/column changes remain invertible over \(L[t^{\pm1}]\). Their diagonal nonzero invariant factors stay nonzero and their divisibility order remains valid. Thus they are still invariant-factor presentations over the extension, even when an individual irreducible factor splits. Divisibility \(d\mid e\) for two nonzero Laurent polynomials over \(L_0\) is reflected by a field extension: multiply by powers of \(t\) and use ordinary polynomial division (normalizing the divisor to have nonzero constant and leading coefficient), whose remainder is defined over \(L_0\) and remains the same under extension. Zero remainder over the extension is exactly zero remainder over the original field. The converse preservation is immediate.

By (3), therefore, the abstract injection possibility over \(L_0\) is **equivalent** to that over any extension \(L\). This is a statement about existence of suitable Laurent module maps, not about an arbitrary chosen map over one field. In particular over all characteristic-zero fields it suffices and is necessary to check \(\mathbb Q\), and over characteristic \(p\) it suffices and is necessary to check the prime field \(\mathbb F_p\). No irreducible factorization over infinitely many extension fields is required.

## 3. Finite explicit exceptional-prime set from the rational test

Pad the fixed integral matrices as above, then compute their Smith forms over \(\mathbb Q[t^{\pm1}]\), retaining actual matrices realizing them:
\[
 \begin{split}
 U_A A V_A &=\operatorname{diag}(d_1,\ldots,d_h),\\
 U_G G V_G &=\operatorname{diag}(e_1,\ldots,e_h).
 \end{split}
\tag{4}
\]
Here the four change matrices are invertible over \(\mathbb Q[t^{\pm1}]\), and retain their Laurent-polynomial inverses as well. All coefficients in (4) are exact rationals, including the coefficients of any rational Laurent units used in the normalizations; no complex numerical rank test is needed.

If the rational factor pairing (3) fails, the all-field condition fails already over \(\mathbb Q\), so stop. If it succeeds, take the exact Laurent polynomials \(q_j=e_j/d_j\) over \(\mathbb Q\). Choose a positive integer \(B\) divisible by every denominator in the finitely many rational coefficients of:
* \(U_A,V_A,U_G,V_G\) and each of their inverse matrices;
* all \(d_j,e_j\) and the actual quotients \(q_j\).
One may take their common denominator product; if all coefficients are integers take \(B=1\). This accounts in particular for inverse rational unit factors and all denominator choices in the actual Smith operations. It is a calculable integer from the retained rational computation, not an unspecified bound depending on future prime-field behavior.

The exact identities (4), their inverse identities, and \(e_j=d_jq_j\) all hold over \(\mathbb Z[1/B][t^{\pm1}]\), since this ring contains all their coefficients. For any ordinary prime \(p\nmid B\), reduce these **same genuine algebraic identities** modulo \(p\). All four change matrices are still invertible (their retained inverses reduce and multiply to the identity). Their diagonal entries cannot become the zero polynomial: the determinants of the original integral matrices have value \(\pm1\) at one and hence are nonzero after every prime reduction; the invertible identities (4) would contradict that if any diagonal entry vanished. The exact relations \(e_j=d_jq_j\) still hold in the reduced ring. Consequently the same diagonal multiplication construction from §1 gives an abstract injection over \(\mathbb F_p[t^{\pm1}]\) for every \(p\nmid B\), even without rechecking the divisibility ordering of the reduced diagonals. The nonzero determinant ensures every multiplier needed is nonzero.

For the finitely many primes dividing \(B\), compute the genuine coefficient matrices \(A,G\) directly over \(\mathbb F_p[t^{\pm1}]\) and apply the exact PID factor test (3) with their own actual Smith forms. No substitution of a bad reduction of the rational change matrices is made. Together with §§1–2 this proves a finite decision algorithm: the abstract injection exists in **every** field if and only if the rational check and all these finitely many exceptional-prime checks succeed. The bound need not be minimal; the exact criterion is not affected by overincluding primes dividing \(B\).

For any fixed list of the actual prescribed integer shifts, the local matrices \(A\) are integral Laurent matrices, and the actual local calculations and simultaneous-cut theorem justify the necessary compatibility (1). The finite test is valid whether or not a local matrix is cyclic; it concerns only the two explicit algebraic torsion modules. It does not infer an integral module embedding from its field reductions, or geometry from existence of some abstract maps.

## 4. Uniform factor-level test for all-star cap lists

Suppose now every selected genuine isolated cap is in its actual star placement row, so the already proved exact integral module computation identifies
\[
                           D_i=\Lambda/(F_i).
\]
It holds for supplied star permutations and nonpermutation returns, independently of a unit-factor guard. All the \(F_i\)'s are normalized actual integral divisor factors of the single fixed \(\Delta_K\). Fix each actual tree, actual companion assignment, actual sign list and the finite number of selected caps. For each cap the derivative normalization in the general shift algorithm gives a **finite** list of possible normalized \(F_i\)'s, one per integral divisor associate class. If actual compact lower neighborhoods of all these caps are simultaneously disjoint, the product of the selected factors must divide the original \(\Delta_K\) as well. This is an additional necessary filter on that finite tuple list, not an assumed ability to separate any given cap images.

For a fixed tuple \((F_1,\ldots,F_m)\) take the local presentation \(A=\operatorname{diag}(F_1,\ldots,F_m)\) in the procedure above. By the actual integral cyclic star proof this is a presentation of the true direct sum of local Laurent torsion modules, not a replacement of the ordinary free parts of their homologies. Its reductions give the exact local coefficient modules. In particular the abstract all-field compatibility of this tuple depends only on these finitely chosen factors and the fixed actual global matrix \(G\), and not on which integer shift list realizes the determinant identities. Apply §§1–3 separately to every finite tuple; all tuples failing the rational test can be removed immediately. The remaining tuple calculations return finitely many explicit denominator-prime sets. Their union is a uniform finite exceptional-prime roster sufficient for the abstract tests of **all** these factor tuples. This remains true even if a general nonpermutation chart has unbounded affine families of integer shifts yielding a given factor.

Thus the general finite affine-lattice determinant-shift algorithm may, in this supplied all-star setting, discard exactly the tuples failing this stronger linear-module condition over some field, without enumerating those unbounded shift families or infinitely many finite fields. The remaining tuples pass the abstract existence-of-injection test in every field. They do not automatically satisfy the actual simultaneous marked inclusions, integral embeddings, finite cyclic branched-cover integral subgroup conditions, or geometric realization. All of those retain their independent genuine hypotheses.

**Exact antecedents.** Actual local integral and coefficient Alexander presentation, and true marked maps: `poincare-r03-the-actual-isolated-clean-nested-preserved-cap-has-a-marked-local-alexander-module-whose-determinant-divides-the-original-lower-knot-polynomial.md` (@19:58:50.109950Z), `poincare-r03-the-actual-isolated-preserved-cap-alexander-torsion-injects-integrally-in-every-field-and-in-rational-homology-sphere-cyclic-degrees.md` (@20:04:21.136423Z). The optional actual simultaneous case uses `poincare-r03-simultaneously-disjoint-actual-isolated-preserved-caps-have-an-injective-direct-sum-alexander-and-cyclic-torsion-budget.md` (@20:20:26.598501Z). The uniform actual star-factor application uses `poincare-r03-every-actual-star-preserved-cap-alexander-module-is-cyclic-with-an-exact-two-generator-return-reduction.md` (@20:18:41.563889Z) and the finite normalized target list of `poincare-r03-every-actual-isolated-preserved-cap-has-an-exact-finite-affine-lattice-algorithm-for-all-alexander-factor-compatible-linking-shifts.md` (@20:24:35.514708Z). The finite-prime abstract test itself is proved by the explicit PID argument and exact retained rational matrices above.
