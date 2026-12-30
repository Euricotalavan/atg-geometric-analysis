# Every actual paired IHS has a same-source universal Rokhlin-only graph Alexander module normalization with regular torsion zero

R775 supplement to the exact Rokhlin-zero full-pencil theorem @10:07:32.695316Z17697B and canonical actual paired repair @10:05:24.969431Z20867B. For ANY actual oriented IHS Q, starting with its true paired zero-Hopf chart, there exists another actual same-source paired chart whose **integral common infinite cyclic graph Alexander module** is one of just two fixed modules, according to the actual Rokhlin invariant μ(Q)∈Z/2. For μ=0 the module is zero and all finite cyclic levels have H₁=Z. For μ=1 there is a fixed explicit 16×16 presentation over Z[t,t⁻¹] given below, independent of Q, with normalized polynomial
       F(x) = 1−102u+1159u²−3390u³+2865u⁴−944u⁵+108u⁶,
       u=x(4−x),  x=2+t+t⁻¹.
In either case F(4)=1, so the actual b₁=1 regular graph tower has zero finite regular torsion A and the genuine same-Q signed disk-bearing knot merger has determinant3, regular IHS. The actual new μ=1 polynomial has degree12 in x; it is not monic, so no graph fiber occurs at any finite cyclic level for this chosen chart. This is a normalization of one actual chart, not an invariant of all charts or a characterization of the source. It need not preserve the old branch link or graph geometry.

## 1. Actual signature normalization and fixed E8 effective block

Keep the actual red sublink physically paired. Its effective blue form G=B−LᵀR⁻¹L is even unimodular; σ(G)/8 mod2 is μ(Q), from the actual even trace. As explicitly proved in @10:07:32.695316Z17697B using the pre-PC Akbulut–Kirby 1980 true quartic/K3 0+2+4 decomposition, one can change σ(G) by any multiple of 16 by adding split BLUE even-framed known-S³ surgery links of signature ±16; this preserves actual Q. For μ=0 that theorem already achieves G=B=H^r after actual blue basis slides and physical repair. So assume μ=1. Adjust σ(G) to +8. If necessary add a genuine split blue zero-Hopf pair to ensure positive and negative ranks. The classical indefinite even unimodular classification (Milnor 1958 Th1–2, Serre 1973 ChV as cited in the preceding exact theorem) gives the effective integral congruence
       G ≅ E⊕H^k,
where E is the usual positive E8 Cartan matrix, and H=[[0,1],[1,0]]. In the chosen E row order its diagonal is 2, off-diagonal −1 exactly on the pairs {1,2},{2,3},{3,4},{4,5},{5,6},{6,7},{3,8} and their reverses, otherwise zero. This is the fixed standard E8 Gram matrix, integral determinant1, positive definite. Actual blue basis slides implement this true unimodular congruence, not a change of source based merely on congruence.

Now apply the canonical API18 arithmetic doubling ONLY to this one fixed E block, leaving the other H blocks unchanged. Add four genuine split blue zero-Hopfs to supply D=H^4. Choose the following FIXED integral unimodular 8×8 U (rows shown):
1, 1, 0, 0, 1, 2, 1, 0
0, 1, 0, 0, 1, 2, 1, 0
-1, -2, -1, -1, -1, -1, 1, -2
-1, -2, -1, 0, -1, -2, -1, -2
0, 0, -1, -2, 0, 3, 4, -2
0, 0, -1, -2, 1, 3, 4, -2
0, 0, -1, -2, 2, 6, 8, -1
0, 0, -1, -2, 2, 6, 8, 0
It has det U=−1. Put D₁=UᵀDU. Direct multiplication gives D₁≡−E⁻¹ mod3, equivalently E D₁ ≡ −I mod3. Put Z=(2D₁−E⁻¹)/3 integral symmetric, P=[[I,−Z],[0,I]], H_*=[[0,I],[I,0]] (I size8), G_*=Pᵀ diag(E,D₁)P. The canonical repair's actual shear and blue basis slides are applied to just the indicated 8+8 components, leaving the other effective H^k part as an exact separate block. At the end apply the physical repair to the WHOLE blue sublink, making its genuine physical prescribed split Hopf pairs have matrix
       B_out=H_*⊕H^k.
The true effective form remains G_*⊕H^k. This is permitted by the real crossing repair and simultaneous paired spine dictionary independently proved in the canonical API18 theorem. Every operation keeps the actual oriented surgery source; the extra even K3 links are the known-sphere split stabilizations proved in the previous note.

## 2. Exact integral Laurent module and fixed polynomial

In the actual two-color graph Laurent presentation, eliminate the invertible red block R_out by integral Laurent shear operations. Precisely its determinant and coker reduce to
       B_out−x L_outᵀ R_out⁻¹L_out =(1−x)B_out+x G_eff,   x=2+t+t⁻¹.
The H^k part is the constant unimodular H^k, so contributes the zero module. Thus the common infinite cyclic H₁ is the cokernel over Z[t,t⁻¹] of the fixed size16 pencil
       (1−x)H_*+x G_*.
Even the entire module, with its actual primitive Y graph translation, is now independent of the source Q among μ=1. Its W translation is t³ as in the actual tower theorem. Applying the integral congruence P⁻ᵀ(−)P⁻¹ gives the explicitly equivalent pencil
       A(x)=[[xE, (1−x)I],[(1−x)I, xD₁+2(1−x)Z]].
This formula is exact over the Laurent ring; no inverse of x is required for the module identification. Its determinant can first be calculated for symbolic x≠0 by eliminating xE, then the resulting equality is a polynomial identity. Since det E=1, the determinant becomes
       det(x² D₁+2x(1−x)Z−(1−x)²E⁻¹).
Substituting Z and multiplying inside by E rewrites this as det(−I+u C)=det(I−u C), with u=x(4−x) and the integral matrix C=(I+ED₁)/3. Here n=8 is even. The normalizing determinant at x=0 is +1. The exact fixed C is
0, 0, 0, 0, 0, 0, 0, 0
2, 4, 0, -2, 4, 10, 9, 1
-2, -4, -3, -4, -1, 2, 7, -6
-1, -2, 5, 11, -9, -29, -36, 5
0, 0, 0, 0, 0, 0, 0, 0
2, 4, -1, -4, 6, 16, 16, 0
-1, -2, -11, -20, 14, 48, 66, -12
2, 4, 4, 5, 1, -3, -8, 8
Consequently det(I−u C) is the fixed polynomial in the claim. For reproducibility, the successive traces tr(C^j), j=1,...,8, are
       102, 8086, 716724, 64068494, 5731427302,
       512756823868, 45873618194086, 4104070554966398.
The elementary integral Newton identities with c₀=1, c_k=−(Σ_{j=1}^k c_{k−j} tr(C^j))/k give
       (c₀,...,c₈)=(1,−102,1159,−3390,2865,−944,108,0,0).
All these small fixed matrix identities were checked by exact integer arithmetic, including det U and det E, and independent replay is requested. No finite search over prospective surgery diagrams is used. In particular F(0)=F(4)=1, F(1)=F(3)=det(I−3C)=det(−ED₁)=1. This respects the actual IHS determinant and gives the actual regular torsion zero. The degree in x is 12 with leading coefficient 108, so the actual positive-fiber monicity restriction @09:18:44.540641Z9524B excludes graph fibering, including sphere; the same is true at any finite cyclic level since its literal common infinite cover is the same and a fiber's group would have integral H₁ of free finite rank with actual graph translation monic characteristic polynomial. This is not a claim that no other chart of that source can fiber.

Both μ cases therefore admit a same-source standard paired chart with a fixed graph Alexander module, known a priori from μ. In particular the homology of every actual finite cyclic level of these chosen charts is determined by the fixed module: write N=π₁(common infinite graph cover), and the finite level group fits N⋊_{t^m} Z, splitting by a lift of the positive graph generator. Abelianizing gives the free graph summand Z and the coinvariants H₁(N;Z)/(t^m−1). This holds with integral torsion, not only rational ranks. Actual determinant-three signed disk merger then follows from the independently verified canonical API18 source and central-band theorem as in the preceding notes. No inference of arbitrary graph norm zero, arbitrary fibering, simple connectivity, or a lower branch type from this module.

Independent whole requested for signature adjustment to +8, actual block-local doubling followed by global physical repair, and exact integral Laurent matrix replay.
