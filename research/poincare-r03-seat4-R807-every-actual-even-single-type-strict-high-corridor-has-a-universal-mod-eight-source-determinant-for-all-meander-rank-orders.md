# Every actual even single-type strict high corridor has a universal mod-eight source determinant for all meander rank orders

Supply the actual four-key even-family single-type geometry, with true strict Ferrers phase and actual far-rim outermost special edge, but **arbitrary real actual meander/rank pattern** (not necessarily cyclic). Then up to the harmless global sign of presentation row/column order, its true integral source abelianization determinant satisfies
                   det ≡ ±(9−m) mod 8.
Hence an actual simply connected source in this supplied slice necessarily has m≡0 or2 mod8. This is a genuinely uniform new restriction on all even single-type rank patterns, proven by the real skew/outermost identities and integer matrix arithmetic, not an inference from finite enumeration or arbitrary rank realization. No claim that these two congruence classes suffice, that noncyclic patterns cannot be units, or that arbitrary minimum forces the supplied geometry.

## 1. Actual residual matrix, only mod8 calculation

Use the exact previous actual even-family true group abelianization and three unit direct eliminations (all four keys). Let x_i (i=0,...,m−1) be true high positive generators with the genuine omitted x_{m−1}=0, r_i,t_j their actual p/n ranks; write s_i=(-1)^r_i, e_j=(-1)^t_j, S=Σ_i s_i x_i, prefix A_t=Σ_{r_i<t} s_i x_i. In the true unique phase, ordinary O0 incidence is B_ij=[r_i<t_j]=1−C_ij. Let N=m−2, even, and use variable order x1,...,x_N,x0. The actual remaining inactive rows (j=1,...,N) after direct elimination are
 x_j+x_{j+1}−2e_j x0+6e_j S+4e_j A_{t_j}=0,
with x_{N+1}=0, and the final high active row is
 x0−2e_{m−1} x0+(6e_{m−1}+2)S+4e_{m−1} A_{t_{m−1}}=0.
These are just the prior true H=x0−3S formula with actual last 2S correction moved to left. No added omitted N0 equation.

In this variable order the inactive block in x1,...,x_N is
                 M=M0+6 e s^T+4D,
where M0 diagonal1/superdiagonal1 (last superdiagonal absent), e=(e_j)_{1..N}, s=(s_i)_{1..N}, D_{ji}=e_j s_i B_ij. Its x0 column entries are e_j(−2+6s0+4s0 B_0j), all divisible4. The last row in the other columns has coefficients (6e_last+2)s_i+4e_last s_i B_i,last, also all divisible4. Its x0 coefficient is
   q=1−2e_last+(6e_last+2)s0+4e_last s0 B_0,last.
The actual far-rim theorem proves B_0,last=0 (unique ordinary terminal pair contact lies in C). Hence q≡−1 mod8 regardless of signs (if e_last=+1 then −1+8s0; if −1 then 3−4s0). Expanding the full determinant along its last row/last column, every term involving both the nonfinal x0 column and a nonfinal last-row entry contains a factor16 and vanishes modulo8. Thus determinant ≡−det M mod8 in the chosen legitimate basis.

Since M0 triangular det1 with inverse (M0^-1)_{ij}=(-1)^{j−i} for i≤j and0 otherwise, set v=M0^-1 e, D'=M0^-1 D. Then
 det M=det(I+6 v s^T+4 D') ≡ 1+6 s^T v+4 tr(D') mod8.
Proof: rank-one determinant is exactly 1+6s^Tv; terms in the determinant involving one 4D' entry and any 6vs^T entry have factor24, and terms with at least two 4D' entries factor16. Only linear trace of the 4D' perturbation contributes. Set
 T=Σ_{1≤i≤j≤N} (-1)^{r_i+t_j+j−i},     L=Σ_{1≤i≤j≤N} B_ij.
Then s^Tv=T, tr(D')≡L mod2, so det M≡1+6T+4L mod8.

## 2. Genuine meander parity identity for arbitrary m even

The previous actual skew equations (true central/outer crosscut signed intersections) give, modulo2 and any i<j,
 B_ij+B_ji=1+p_ij+n_ij,
 B_{i+1,j}+B_{j+1,i}=1+p_{i+1,j+1}+n_ij,
with cyclic indices and p_ij=[r_i<r_j], n_ij=[t_i<t_j]. The far-rim theorem additionally gives
 B_0j=p_{0,j+1}, B_{j+1,m−1}=n_{j,m−1} (0≤j≤m−2),
 and B_0,m−1=0.
No assumptions on arbitrary possible permutations; these are already proved actual crosscut parity. Add the second skew equation at i,j and the first at i,j+1, for 0≤i<j≤m−2:
 B_{i+1,j}+B_{i,j+1}
        =p_{i+1,j+1}+p_{i,j+1}+n_{i,j}+n_{i,j+1}   modulo2.

Sum this actual identity over ALL such pairs with j−i ≡1 or2 modulo4. Every upper triangular interior B_{u,v}, 1≤u≤v≤N, occurs exactly once on the left: as B_{i+1,j} when v−u≡0,1 mod4, and as B_{i,j+1} when v−u≡2,3 mod4. Any other left terms lie on boundary u=0 or v=m−1. Replace those by the exact far-rim equations above, with B_0,m−1=0. Hence L equals a sum of actual rank comparisons p,n. Count their coefficients mod2:
- For p_{a,b}, 1≤a<b≤m−1, the two interior contributions are when b−a≡1,2 (from p_{i+1,j+1}) and b−a≡2,3 (from p_{i,j+1}); their XOR is exactly b−a odd. For a=0, only second contribution b≡2,3 and boundary B_0,j+1=p_0,j+2 contributes b≡3,0; their XOR is b even (b≥1). Boundary j+1=m−1 gives B_0,last=0 and contributes no fictitious b=m. Thus the p-comparison coefficients agree exactly with those of Σ_{i even,1≤i≤N} r_i, upon expanding each r_i=Σ_{k≠i}[r_k<r_i] and using p_ki=1+p_ik for k>i. The expansion of this rank sum has constant Σ_{i even}(m−1−i)≡N/2 mod2, because m−1 odd. Consequently the summed p comparisons equal that rank sum plus N/2.
- For n_{a,b}, 0≤a<b≤m−2, interior contributions are b−a≡1,2 (from n_{i,j}) and b−a≡2,3 (from n_{i,j+1}); XOR is b−a odd. At b=m−1 only second contribution remains (d=b−a≡2,3), and boundary B_{i,m−1}=n_{i−1,m−1} with j=m−2,i>0 contributes d≡3,0. Their XOR is b−a even, equivalently a odd since m−1 odd. Again there is no special boundary term when i=0. These coefficients equal exactly those of Σ_{j odd,1≤j≤N} t_j after expanding as actual rank comparisons. Its constant Σ_{j odd}(m−1−j) is even. Combining proves
 L ≡ Σ_{i even,1≤i≤N} r_i + Σ_{j odd,1≤j≤N} t_j + N/2  (mod2).
This is valid with the two actual noninterlacing skew identities and genuine outermost relations at ALL m even. It does not require actual cyclic rank, or any extra reversal.

## 3. Finish congruence

Let J=N(N+1)/2 and E=Σ_{1≤i≤j≤N}(r_i+t_j+j−i) (mod2), the parity of the number of negative terms in T. Then T≡J−2E mod4. Since N even, r_i appears in E N−i+1 times, hence its coefficient is1 exactly for i even. t_j appears j times, coefficient1 for odd j. The remaining term Σ_{i≤j}(j−i) modulo2 counts pairs of opposite index parity, exactly (N/2)^2≡N/2 modulo2. Therefore the displayed true meander parity identity says E≡L. It follows
 det M ≡ 1+6J−12E+4L ≡1+6J (mod8).
Writing N=2k gives 6J=6k(2k+1)≡2k=N mod8; hence det M≡m−1. Original actual determinant ≡1−m=9−m mod8 up to presentation sign. Its absolute value being1 implies 9−m≡±1 mod8, i.e. m≡0 or2 mod8. This uniformly excludes all even m≡4,6 mod8, including arbitrary actual noncyclic ranks at such lengths. Other m remain; this is not a Poincaré proof.

Exact dependencies: true actual even integral Laplacian CURRENT research/poincare-r03-seat4-R806-actual-even-single-type-high-corridors-have-a-universal-directed-laplacian-integral-reduction-after-three-unit-direct-eliminations.md @01:05:24.714955Z9707B (dual actual group rows), actual signed skew equations research/poincare-r03-seat4-R803-actual-uniform-crossing-two-corridor-paths-have-linear-same-type-block-orders-and-skew-central-outer-matrix-equations.md @23:45:23.046054Z13180B, actual strict and far rim research/poincare-r03-seat4-R806-actual-single-type-high-corridors-have-an-outermost-special-meander-edge-and-the-unique-strict-ferrers-phase-by-real-far-rim-intersection.md @00:57:11.373984Z8681B. The identity is entirely analytic over the true supplied ranks. No old/new numerical roster is required; independent WHOLE requested.
