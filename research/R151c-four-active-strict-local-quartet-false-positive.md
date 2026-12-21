# R151: all six exact local quartets can fail to glue in the generic four-active regime

**Theorem.** There is a real-analytic family of eight-site literal four-page book tables, with two positive-height sites per page, such that for every sufficiently small nonzero parameter: (1) the squared-distance matrix has rank seven and its one kernel line uses every page pair; (2) all six unfolded two-page quartets have strict interior-point incidence and individually are exact H² distance tables; (3) the full eight-site table is not realizable in H². Thus even exact local four-point compatibility, on top of strict incidence and all-four-active algebra, does not resolve global four-double existence. This is a metric test, not a spectral construction.

## 1. A finite-radius collinear Schur gate

Write a=log 2. Keep the two heights in every page fixed at a,2a and set their x coordinates to ε(A_i+K_i h/a) in page i. The variables A_i,K_i vary near finite constants, and ε tends to zero. In one two-page unfolding, let t=a n with n in (−2,−1,1,2), positive on page i. Its cosh matrix is C(ε)=C_0+ε² E+O(ε⁴), where

    C_0 = ccᵀ−ssᵀ,   c_i=cosh t_i,  s_i=sinh t_i,
    E_ij = [sinh(t_i−t_j)/(2(t_i−t_j))] (q_i−q_j)²,

and q_i denote the unscaled transverse coordinates. Diagonal entries of E vanish. This follows by Taylor expansion of cosh sqrt((t_i−t_j)²+ε²(q_i−q_j)²), analytic also in the varying A,K. On W=ker(cᵀ,sᵀ) the E form is unchanged when a common affine function of t is added to all q: the difference of entries is a multiple of (v_i−v_j)sinh(t_i−t_j) for some vector v, and pairing against W kills each term after sinh(t_i−t_j)=s_i c_j−c_i s_j.

Subtract the negative page's line and then the common affine half-line terms. The transverse coordinates can thus be replaced on W by (b sign(n)+k|n|)/2 where b=A_i−A_j, k=K_i+K_j. In the even and odd basis

    e=(cosh a,−cosh 2a,−cosh 2a,cosh a),
    o=(sinh a,−sinh 2a,sinh 2a,−sinh a)

of W, the matrix of 4a E is exactly

    [ (765/512)b²−(2805/256)k²            −(63/16)bk             ]
    [        −(63/16)bk           −(1485/512)b²+(405/256)k²     ].

Reusable verification: put c1=cosh a,c2=cosh 2a,s1=sinh a,s2=sinh 2a and L_j=sinh(ja)/j. Before substituting a=log 2, the even diagonal coefficients are 4(c1²L4+c2²L2−2c1c2L3), −2c1c2(L1+L3); the odd ones are 4(2s1s2L3−s1²L4−s2²L2), 2s1s2(L3−L1); the mixed coefficient is −4sinh(a)L3. They are obtained by summing the six off-diagonal pairs at n=−2,−1,1,2. The determinant equals

    −(765·1485)/512² · (b²−(34/25)k²)(b²−(50/17)k²).

For k≠0, there are four simple signed virtual contact ratios R=−b/k: ±p,±q with p=√(34/25), q=√(50/17), q/p=25/17. Their magnitudes lie strictly in (1,2). The even diagonal is strictly negative at all four roots, by direct substitution or comparison with b²/k²≤50/17, hence the form is negative semidefinite rank one at any chosen root.

To turn the leading gate into exact local compatibility, fix the decomposition into W and its two-dimensional Euclidean orthogonal complement. The restriction of C_0 to the complement is nonsingular with inertia (1,1). The Schur complement of C(ε) on W is ε² E|_W+O(ε⁴) because the off-diagonal block is O(ε²). Its determinant divided by ε⁴ is real-analytic through zero, with the displayed determinant as limiting form up to a fixed positive factor. Thus its zero set near a chosen nonzero root, together with ε≠0, is a genuine H² quartet: the complement still has inertia (1,1), the Schur block is exactly rank one with its nonzero eigenvalue negative, and the full C has rank three with inertia (1 positive, 2 negative). A factorization in signature (+,−,−) then represents unit hyperboloid points. Every entry is at least one, so all vectors lie on the same sheet; their hyperbolic distances are exactly the given wires.

## 2. Simultaneous simple choice of six roots

Order pairs as 12,13,14,23,24,34 and choose signed contact values

    (−q,−p,+q,−p,+p,+q).

Fix A_1=0,A_2=1. For prescribed signs and roots R_ij, write w_ij=(A_j−A_i)/R_ij. The first-order contact equations are w_ij=K_i+K_j. They have the unique solution

    A=(0,1,21/4,25/4),
    p K=(−21/25,4/25,−441/100,509/100).

Indeed, writing d_j=A_{j+1}−A_j with d_1=1, the matching identities w12+w34=w13+w24=w14+w23 reduce in order to (d3−d1)(1/q−1/p)=0 and −2d1/q+d2(1/p−1/q)=0. Thus d3=1 and d2=2p/(q−p)=17/4, and the K values follow uniquely from their pair sums. The corresponding homogeneous differential with d1 fixed is zero only when all six variations in A_3,A_4,K are zero.

Each limiting normalized Schur determinant has, at this configuration, gradient a nonzero scalar times the gradient of A_j−A_i−R_ij(K_i+K_j); this is its simple signed contact root with K_i+K_j≠0. The six-row Jacobian in these six variables is therefore nonsingular. The analytic implicit function theorem gives a simultaneous solution of the six normalized determinant equations, keeping A_1,A_2 fixed, for ε near zero. It depends analytically on ε². The negative rank-one signs persist for each pair. The actual signed contact ratio (A_j−A_i)/(K_i+K_j) stays strictly in one of (1,2) or (−2,−1), so each pair has strict interior-point incidence (the supporting line of one segment cuts the open opposite segment).

## 3. Full support and global failure

The nonhorizontal virtual intercepts are ε A_i. Their lifted quadratic coordinates are −2a²+ε²(A_i²−2K_i²), from the two heights a,2a and physical slope εK_i/a. After the nonsingular affine rescalings at ε≠0 the four virtual lifted points are (A_i,A_i²−2K_i²). At ε=0 in parameter space, their oriented doubled triangle areas in index order 123,124,134,234 are (−21/2,−21/2,+21/2,+21/2): the four normalized second coordinates are (−441/425,409/425,−441/425,409/425), by direct substitution of A, pK and p²=34/25. They remain nonzero nearby. Thus their affine span is two-dimensional, the physical augmented lift has rank seven, and the kernel of D= Lᵀ B L must involve all four page pairs: omitting one would give a dependence among three of these noncollinear lifted points.

For an immediately testable global gate, fix the page-1 anchor distance at its actual value L(ε)=√(a²+ε²K_1(ε)²) in the equal-height family. Use Lorentz coordinates diag(+,-,-), put c=cosh L,s=sinh L, and for any other mark j set

    u_j=cosh d(1_low,j),
    x_j=(c u_j−cosh d(1_high,j))/s,
    H_j²=u_j²−x_j²−1.

A joint H² realization requires H_j²≥0 and the residuals

    F_jk = u_j u_k−x_j x_k−cosh d(j,k)

to factor as a single signed rank-one table F_jk=(σ_j H_j)(σ_k H_k), σ_j∈{−1,+1}. This is also sufficient with the already fixed two anchors: the prescribed Lorentz vectors are future unit vectors and have exactly the desired products. Where all heights are nonzero, absolute equalities |F_jk|=H_jH_k plus the sign product +1 on every triangle suffice. Local exact anchor-plus-one-page only checks the blocks for each page and does not imply these cross-page residuals.

At ε=0 the low points in pages 2 and 3 both have anchor distances 2a,3a, hence both have (u,x)=(cosh 2a,−sinh 2a) and H=0, while their book distance is 2a. Their residual is 1−cosh 2a<0, nonzero. By continuity, the squared absolute equality F_jk²=H_j² H_k² already fails for these two marks at all sufficiently small nonzero ε, independent of signs. This proves global nonrealizability without a compactness argument. One can also see the failure by global inertia: at ε=0, put c₀=(cosh a,cosh 2a), s₀=(sinh a,sinh 2a). The within-page cosh block is c₀c₀ᵀ−s₀s₀ᵀ, the between-page block c₀c₀ᵀ+s₀s₀ᵀ. On the two-dimensional page-uniform space the induced block is 4c₀c₀ᵀ+2s₀s₀ᵀ, strictly positive because c₀,s₀ are independent. This two-positive-direction restriction persists under sufficiently small perturbation, whereas any H² cosh matrix has positive index one. The construction is a book-only counterexample to inferring global realizability from exact local quartets, not an H² eight-site embedding or an exclusion of unrelated all-four-active layouts.


## Robustness beyond the equal-height seed

At any fixed sufficiently small nonzero ε the six-row Jacobian in the normalized determinant system remains nonsingular. Allow the eight positive endpoint heights to vary independently in a neighborhood (preserving their order within each page), keeping the longitudinal expression x=ε(A_i+K_i h/a) and the same A_1,A_2 gauges. At fixed ε the Schur complement formulas are analytic in those heights and the six A,K variables; the chosen complement blocks stay nonsingular. The implicit function theorem therefore solves all six exact local equations analytically for these independent height perturbations. Inertia, strict incidences, nonzero lift triple areas and the strict anchored residual failure all persist by continuity. Thus repeated heights are convenient for the exact calculation but not a restriction on such false positives. This is openness in the selected eight height inputs while solving six constraints, not openness in the ambient space of all metric tables.
