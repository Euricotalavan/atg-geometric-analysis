# Actual L=2 symmetric Alexander module: a genuine peripheral line and torsion-free 2-divisible residual

R768 Seat5. Supply the same actual regular IHS W, oriented pair R₁,R₂ with genuine pair linking l=±1 (old signed |L|=2), actual exterior X of these two axes, true downstairs R spanning disk, and actual symmetric cyclic character ξ=(1,1). Use the true mod-two branch-transfer @06:30:02, actual finite cyclic integral rank @06:33:19, and genuine Seifert matrix determinant theorem @06:38:05. Let A=H₁(X∞;Z) be the actual integral Λ=Z[t,t⁻¹] module. In the previous genuine Seifert presentation det P(t)=±t^g(t−1)F(t), with F symmetric integral, F(1)=1, F≡1 mod2. Then there is an actual Λ splitting
                      A = Z c ⊕ B,
with the following exact features.
- c is a real lifted peripheral class, generates the invariant line, and t acts trivially on it.
- A and B are torsion-free as ABELIAN groups. B has finite rational rank equal to the Laurent span of F, an even number. Both t−1 and multiplication by 2 are automorphisms of B; in particular B is a genuine Z[1/2]-module. F(t) annihilates B.
- B=0 exactly when F=1; otherwise B is not finitely generated as an abelian group. In the latter case the genuine symmetric kernel group ker ξ has non-finitely-generated abelianization (hence is itself not finitely generated), a stronger distinction than just nonfiberedness.
- For each n≥1 the actual finite cyclic torsion group T_n is isomorphic to B/(t^n−1)B (not just of the same order). More generally dim_Fp(B/pB)=the Laurent span of F mod p for each prime p, with the convention that a nonzero monomial has span zero. All F mod p are nonzero since F(1)=1; when F mod p has span zero, multiplication by p is also an automorphism of B.

No inference that B=0 implies the kernel group is finitely generated, nor a free-group claim.

## 1. Integral torsion-freeness from the actual square presentation

Use the genuine square P(t)=tV−Vᵀ presentation of the previous theorem. For every prime p its determinant is nonzero over the Laurent polynomial PID Fp[t,t⁻¹], because it is a unit times (t−1)F mod p and F(1)=1. Thus this square matrix over the mod-p Laurent integral domain is injective (apply its adjugate). Suppose a class [x]∈A is killed by p. With the literal presentation this means p x=P(t)y for some integer Laurent column y. Reduce mod p; injectivity forces y=p z with z an integer Laurent column. Cancel p in the free integral Laurent module to obtain x=Pz. Therefore [x]=0. Every nonzero finite additive order would give a nonzero prime-order element after multiplication by a suitable integer. Hence A is torsion-free over Z. This argument does not assume A finitely generated over Z (it is finitely presented over Λ).

Over Q[t,t⁻¹] the same determinant is nonzero with Laurent span 1+span F. The Smith diagonal invariant factors over that field give an ordinary Q-vector-space dimension exactly equal to the sum of their Laurent spans. As their product is det P up to a Laurent unit this equals 1+span F. Consequently A has this finite rational rank.

## 2. Genuine actual peripheral lift and splitting

The true two-axis exterior X in the IHS W has H₁=Z μ₁⊕Z μ₂; its genuine first preferred longitude λ₁ represents l μ₂. The actual peripheral slope s=λ₁−l μ₁ on the first boundary torus has ξ(s)=0. Lift that genuine loop to X∞. It defines an element c after orienting by l or −l so that its projection generates ker(ξ:H₁(X)→Z), namely the primitive μ₂−μ₁. (Changing this orientation changes no conclusion.) Conjugation by the based actual meridian μ₁ represents the deck action t or its inverse, and it commutes with s in the genuine peripheral torus group. Thus t c=c on A. This uses a literal torus lift; an abstract rational eigenvector would not give the integral primitive splitting.

The ordinary cyclic-cover exact sequence for n=1 yields A/(t−1)A≅ker ξ on H₁(X), with this map defined by actual projection. Compose it with the identification of the primitive kernel generator with 1∈Z; call the resulting Λ-linear map e:A→Z (t acts trivially on Z). By construction e(c)=1. Thus the actual invariant c gives a Λ-linear splitting A=Z c⊕B where B=ker e; also B=(t−1)A=(t−1)B. In particular t−1 is onto B. Because B is torsion-free and has finite rational rank by §1, an onto endomorphism of B becomes an onto (therefore injective) linear operator on B⊗Q; its kernel on B is zero. Hence t−1 is an automorphism of B.

The adjugate of P gives (t−1)F(t) annihilating A (ignore its Laurent unit). Since t−1 is injective on B, F(t) annihilates B. The rational rank of B equals rank_Q A−1=span F. Since F is symmetric, this is even. This also proves c generates the full integral invariant submodule: the other summand has no nonzero t−1 kernel.

## 3. Divisibility and finite quotients

The actual mod-two branch transfer gave A/2A≅Λ₂/(t−1) as a one-dimensional F₂ vector space, and the primitive c maps to its nonzero class by the actual augmentation e mod2. (Equivalently use the direct-sum splitting.) Therefore B/2B=0. Multiplication by 2 is thus onto; torsion-freeness makes it injective, so B has a unique compatible division by every power of 2 and is a Z[1/2]-module. If it had finite generation as an abelian group and B≠0, it would be a nonzero free finitely generated abelian group by torsion-freeness and would have B/2B≠0, contradiction. If F=1 then F annihilates B forces B=0. Conversely if B=0 then its rational rank is zero so F has span zero, and symmetry and F(1)=1 force F=1.

For any prime p, reduce the genuine P presentation and use the nonzero determinant over the field Laurent PID; this gives dim_Fp A/pA = 1+span(F mod p). The actual integral splitting reduces to (Z/p)c⊕(B/pB), hence the dimension claim for B. If that span vanishes, multiplication by p is onto and torsion-freeness makes it an automorphism.

For n≥1 the ordinary true cyclic-cover exact sequence gives H₁(X_n;Z)≅Z ⊕ A/(t^n−1)A as abelian groups. Under the actual splitting the latter quotient is Z c⊕ B/(t^n−1)B. The previous exact finite cyclic rank theorem says H₁(X_n) has rank two, finite odd torsion. Thus the B quotient has rank zero and is finite (the entire finite-cover group is finitely generated), so T_n is precisely this quotient. Its order is the exact resultant from the previous note; the present stronger statement identifies the actual module quotient. The genuine lifted h involution acts by −1 on A as previously proved, and acts likewise on this torsion subgroup by naturality of the cyclic-cover exact sequence.

These are actual marked axis Alexander-module conclusions. Only in the F≠1 case does the quotient group B certify that the true symmetric kernel is not finitely generated; F=1 gives A=Z but does not imply the kernel free or finite generation. No arbitrary source forcing, low norm or recognition claimed. Independent WHOLE requested.
