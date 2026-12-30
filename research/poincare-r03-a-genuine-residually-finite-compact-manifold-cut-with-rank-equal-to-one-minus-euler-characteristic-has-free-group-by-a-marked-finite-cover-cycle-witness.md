# Exact residually finite cut-rank and free-group dichotomy

R767 Seat5 portable elementary finite-cover theorem, then real application to the earlier actual ramification cuts. This uses no virtual specialness, no uniform finite quotient search and no closed simply-connected recognition.

Let C be a compact connected orientable 3-manifold with nonempty boundary, and let Γ=π₁(C) be residually finite. Put G=1−χ(C), assumed nonnegative. Then
                      rk(Γ)≥G,
and **if rk(Γ)=G, Γ is free of rank G**. In particular for any actual integral homology handlebody cut in the earlier notes which embeds its fundamental group in the actual hyperbolic two-axis exterior group, nonfreeness forces rank≥G+1, not merely a nonfree group with the same rank as its homology.

Proof. Since H₃(C;Q)=0,
                  b₁(C;Q)=1−χ(C)+b₂(C;Q)≥G,
so its group rank (minimum size of a generating set) is at least G. The zero-rank equality case is immediate. In the equality case otherwise choose a generating roster of exactly G elements, giving an epimorphism F_G→Γ of a free group with that rank. Suppose its kernel N is nontrivial.

The ordinary graph covering of the G-petal rose corresponding to N is the labeled Cayley graph of Γ for the chosen roster (allow multiple generator labels, loops, or parallel edges). Its fundamental group is N, under honest graph-covering basepoint identifications. By classical Nielsen–Schreier, N is a nontrivial free group, possibly of infinite rank, so there is an element r∈N nonzero in N_ab. The based loop spelling r gives a nonzero integral cellular 1-cycle in this actual graph: a graph has no 2-cells, so a nonzero homology class is exactly a nonzero edge chain. The chain is finitely supported.

Residual finiteness of Γ gives a finite quotient Γ→F separating all distinct finitely many vertices involved in the loop (for each distinct pair use a finite quotient separating their nonidentity difference; take the product of this finite list and its actual image). Let Γ₀ be its kernel of finite index d, and H≤F_G the full inverse of Γ₀ under F_G→Γ. The actual finite labeled graph cover of the rose corresponding to H has precisely the vertices of F. The quotient from the first graph preserves each generator label and separates all vertices of the finite cycle support, so distinct oriented edges of that support remain distinct (an oriented positive-label edge is determined by its initial vertex and label). Therefore the image of this genuine finite integral cycle is still a nonzero chain, hence a nonzero homology class in the finite graph. In particular the old element r∈N⊂H represents a nonzero element of H_ab=H₁(H;Z), a free abelian group. It remains nonzero over Q.

But H→Γ₀ is surjective with kernel N, and sends that nonzero relation to zero. Thus its induced rational abelianization map is surjective with nonzero kernel. By the true finite-index Schreier formula,
             rk(H)=1+d(G−1),
and consequently
             b₁(Γ₀;Q)≤d(G−1).                                    (A)
On the other hand, the actual subgroup Γ₀ corresponds to the connected finite degree-d ordinary covering C₀→C. This is a compact connected 3-manifold with nonempty boundary; χ(C₀)=dχ(C) and H₃(C₀;Q)=0. Hence
             b₁(Γ₀;Q)=b₁(C₀;Q)=1+d(G−1)+b₂(C₀;Q)
                         ≥1+d(G−1),                             (B)
contradicting (A). Thus N was trivial, as required. This proof needs no asphericity of C and works by an actual finite cover counted from a real generating roster; it does not infer freeness from a bounded finite-target test. The separating finite quotient may be arbitrarily large.

## Genuine applications to the actual cuts

In the actual fixed-min D cut of @05:40:30, C has H₁(C)=Z^{b−1}, H₂(C)=0, so G=b−1. In the actual weighted h-invariant norm-minimizer cut @05:57:35, C has H₁(C)=Z^{n+1},H₂(C)=0, so G=n+1. In both cases the real S is π₁-injective, and the actual connected cut HNN description injects Γ=π₁(C) into π₁(X), as proved in the earlier cut and cyclic-kernel notes. If X is supplied genuinely hyperbolic, π₁(X) is a finitely generated linear group in characteristic zero (the actual hyperbolic isometry group has its faithful linear hyperboloid representation). It is residually finite by the classical Mal'cev theorem for finitely generated characteristic-zero matrix groups. Its subgroup Γ is therefore residually finite as well. This is an actual finite-ordinary-cover property of C, not an assumption that the lower quotient group is RF through the branching.

Therefore in the disk branch, if the rank equals b−1, C has free group, and the actual handlebody quotient theorem @05:40:30 recognizes the original Q as S³. A hypothetical nonstandard source under these actual hyperbolic disk-minimum hypotheses forces the strict rank excess
                         rk π₁(C) ≥ b.
In the weighted branch, a rank equal to n+1 would yield the actual free-group recognition theorem @05:57:35: hg(Q)≤2a, where a is the actual quotient genus. For a≤1 and supplied SC Q, a hypothetical nonstandard source necessarily forces
                         rk π₁(C) ≥ n+2.
In the concrete conditional |L|=2,r=x_E'(ℓ_R)=3,b_min≥8 branch, the exact weighted norm theorem gives n=4 and a=1, so its actual cut is a genus-five homology handlebody but requires at least six group generators if Q is nonstandard.

This is a genuine strict rank necessity on a specific actual cut; it neither supplies an upper bound on rank from an abstract presentation nor a global bound on b,n,r. The main result also explains a concrete finite-cover witness: for a hypothetical exact G-generator presentation that is not free, the genuine finite cycle construction would violate the Euler lower bound. It complements the earlier closed-incompressible-surface forcing @06:01:11, without assuming that absence of low-complexity finite quotients suffices.

Independent hostile whole requested, especially the finite-cover Schreier graph chain surviving vertex separation and the exact positive index Euler comparison.
