# Actual regular IHS simple-threefold completion has a complete constant-coefficient equivariant cohomology register: branch prime two versus free deck prime three

R764 Seat6. Supply an actual tame closed connected oriented regular simple-threefold completion W which is an integral homology sphere, its genuine orientation-preserving S3 action, free C3 subgroup and transposition subgroup H. Let B=W/S3=known S3 and Q=W/H be the supplied actual irregular source; Q integral homology sphere as stipulated in the usual setting. This computation applies to the actual Borel spaces W_S3, W_H, W_C3, not arbitrary ordinary quotients obtained by identifying branched fibers. No hyperbolic metric needed. It extends the exact ordinary/Borel localization defect @04:12:56.098582Z14231B. It is a decisive baseline limitation: the full constant-coefficient equivariant rings below are the same for every supplied such IHS completion, including standard-source calibrations.

## 1. Actual local geometry, finite-dimensional versus Borel cochains

For A=S3 or H, the true branch orbit in B_A=W/A is one circle with stabilizer C2. Its true tubular Borel model deformation retracts to S^1 x BC2 (normal D² halfturn, identity along the genuine fixed core), whereas the actual ordinary quotient tube retracts to S¹. The complement and interface are free quotients, so Borel projection there is a homotopy equivalence. By the genuine mapping-fiber/Mayer–Vietoris comparison of the earlier note,

  Cone[C*(B_A;R)->C*(W_A;R)] ~= Cone[C*(S¹;R)->C*(S¹ x BC2;R)].

In particular the constant-coefficient comparison is a quasi-isomorphism when 2 is invertible. For every R the restriction W_A -> tube Borel model in cohomology is an isomorphism in degree n>=4: the actual ordinary exterior and boundary torus in the Mayer–Vietoris sequence have dimension <=3 and <=2 respectively. We use this isomorphism as a *multiplicative* restriction (ordinary cup products). For A=C3, the true action is free on W, hence W_C3 -> W/C3 is a homotopy equivalence for ALL coefficients. There is no branch-localized defect at prime three.

## 2. Constant odd-prime rings and exact free-deck transgression

Use the actual Borel fibration W -> W_A -> BA, with ordinary Serre cohomology spectral sequence (equivalently the group resolution/cochain double complex of this action). W has cohomology of S³, and the genuine orientation-preserving action on its H³ fundamental generator is trivial. Hence E2 has precisely rows q=0,3 with group cohomology of A and only possible differential d4 from row3 to row0.

For C3 and F3 coefficients, the standard two-periodic cyclic resolution and Bockstein give
  H*(BC3;F3)=Λ(u)⊗F3[v], |u|=1, |v|=2, v=βu.
The actual free quotient W/C3 is a closed 3-manifold, so its cohomology vanishes above degree 3. Therefore d4(ω) must be nonzero on a fiber fundamental generator ω in E2^{0,3} (otherwise the class v² in degree4 survives), and after scaling generator ω it equals v². Multiplicativity yields d4(xω)=(-1)^|x| x v², which is injective on the upper row since multiplication by v² is injective. Thus the actual free quotient, and W_C3, have ring exactly
  H*(W_C3;F3)=Λ(u)⊗F3[v]/(v²).
There is no multiplicative ambiguity: all cohomology is on the bottom row, edge map is surjective and kernel the polynomial ideal (v²). This is an actual nonzero free-deck transgression, not a branch defect.

For S3 use the normal C3 subgroup and the quotient C2, whose order is invertible over F3. Group cohomology is the C2-invariant cohomology of BC3: conjugation acts by inversion of C3, so u->-u, v=βu->-v. Exact averaging (or the group-extension spectral sequence) gives
  H*(BS3;F3)=Λ(uv)⊗F3[v²], generator degrees 3,4.
Restriction to C3 carries these classes to the same indicated generators. Naturality of the actual Borel spectral sequences forces d4(ω) to be the nonzero v²-class in this invariant ring. Consequently H*(W_S3;F3)=Λ(uv) with generator degree3. This agrees with the actual ordinary lower quotient S³, because the true C2 branch comparison is a quasi-isomorphism at this prime. The transposition Borel quotient W_H has only degrees 0,3 over F3, since C2 averaging eliminates all positive base rows. In every odd prime p other than 3, or rational coefficients, both C2 and C3 (and S3) averaging similarly yields the ordinary S³-type ring in degrees 0,3.

## 3. Actual mod-two Borel rings including their physical boundary restriction

For H=C2, H*(BH;F2)=F2[t], |t|=1. There is an actual H-fixed point on W, so the Borel projection W_H->BH admits an actual section induced by that fixed point. Hence its base pullback is injective; the only possible differential d4(ω) must be zero. For S3, the decomposition C3 normal with odd order implies H*(BS3;F2)=F2[t] via projection to C2. Restriction from S3 to its actual subgroup H is an isomorphism on base cohomology and identity on the fiber row. Naturality with H therefore forces d4=0 here as well.

The spectral sequence collapses additively. Choose a degree-three class Ω with fiber restriction the fundamental mod-two generator. Its existence is the edge surjection E∞^{0,3}=F2. The cohomology of W_A for A=H or S3 is a free F2[t]-module on 1,Ω: in each total degree n the classes t^n and, for n>=3, t^(n−3)Ω lie in the two distinct surviving filtration pieces and give a basis. The cup-product relation can be determined using the genuine tube, not just the associated graded ring. Here
  H*(S¹ x BC2;F2)=F2[t]⊗Λ(z), |z|=1.
The base t restricts to t because the actual stabilizer is the transposition. In degree three, Ω restricts to a t³ + b t² z for a,b in F2. If b=0, in degree four the two independent t^4,tΩ would have dependent images, contradicting the actual degree-four restriction isomorphism of §1. Therefore b=1. Replace Ω by Ω+a t³, still restricting to the fiber generator. Its actual tube restriction is now t²z. Its square vanishes on the tube, and the degree-six restriction isomorphism proves Ω²=0 in W_A. Thus the complete ring is

  H*(W_A;F2)=F2[t]⊗Λ(Ω), |Ω|=3,
  t|tube=t, Ω|tube=t²z.

Moreover restriction W_S3 -> W_H is a cohomology isomorphism in the appropriate pullback direction: the subgroup map W_H -> W_S3 induces isomorphism on both spectral-sequence rows, hence on their total graded filtered objects. The base mod-two cohomology alone does not distinguish the two actual actions.

This gives actual dimensions 1 in degrees 0,1,2 and 2 in every degree >=3. The degree-one/mod-two defect is fixed-axis isotropy, not an ordinary H1 obstruction in B_A. The free C3 quotient at prime two, by odd-order averaging, has the mod-two cohomology ring of S³. No relation to an actual peripheral cap word is determined by these constant rings.

## 4. Integral degree-three index and complete ring

For cyclic C3, H^4(BC3;Z)=Z/3 and the reduction to H^4(BC3;F3) is its nonzero polynomial degree-four class (direct periodic resolution or coefficient sequence). Thus the integral transgression on W_C3 sends the integral fundamental generator to a generator of Z/3, by the mod-three computation. Its kernel is 3Z, also the familiar actual degree-three covering pullback on fundamental cohomology.

For S3, positive-degree integral group cohomology is annihilated by 6 (restriction/transfer to the trivial subgroup). Its 2- and 3-primary parts are determined by the same extension/transfer calculation: the C2 2-primary group cohomology contributes one Z/2 in degree4 and zero in degree3; for the 3-primary part, invariants of C3 under inversion give one Z/3 in degree4 (square of the degree-two generator), zero in degree3. More explicitly localize coefficients to Z_(2) or Z_(3), and use exact averaging at the complementary odd/order-two subgroup; then the periodic resolutions give these claims. Thus H³(BS3;Z)=0 and H^4(BS3;Z)=Z/6 with the two stated restrictions. The actual fixed-point section for H forces the restriction of d4(ω) to H to vanish; restriction to C3 is a generator of the order-three summand. Hence the integral transgression has exact order3 and kernel 3Z. Accordingly H³(W_S3;Z)=Z (only surviving filtration piece in total degree3 is 3Z), and restriction to the true fiber W has image 3Z. For W_H the section instead yields d4=0, H³(W_H;Z)=Z with fiber edge image all Z.

The genuine ordinary quotient map W->B_A has topological oriented degree |A|, including genuine tame branching of codimension two. Its pullback factors through the Borel comparison. Since the fiber restriction images just computed are 3Z for A=S3 and Z for H, the ordinary quotient comparison
  H³(B_A;Z)=Z -> H³(W_A;Z)=Z
is multiplication by 2 up to orientation sign in both cases. This exactly realizes the branch-supported Z/2 defect in top degree, whereas the degree-three covering W->W/C3 pullback is multiplication by3 without branch defect.

For completeness the full integral ring for A=H,S3 is
  H*(W_A;Z)=Z[a,w]/(2a,w²), graded-commutative, |a|=2, |w|=3.
Indeed H²=Z/2 from base (cyclic periodic resolutions and the same primary argument), H¹=0, H³=Z as above. Choose a pulled-back base generator a with actual tube restriction the nonzero H²(BC2;Z). Choose generator w of H³(W_A;Z). The true localization cone has H³=Z/2, and its long exact sequence has surjective arrow H³(W_A)->H³(Cone), since H^4(B_A)=0. This is exactly restriction to the reduced tube H³-class (the cone equivalence was natural with respect to the tube restriction). Therefore w restricts to z a, the generator in H³(S¹ x BC2;Z) where z is the integral H¹(S¹) generator. All higher-degree restrictions are isomorphisms, so powers a^m (m>=2) and a^m w (m>=1) give the nonzero cyclic Z/2 groups in degrees 2m and 2m+3. The restriction of w² is (za)²=0; injectivity in degree6 gives w²=0. This proves the presentation, including the integral multiplicative relation. At A=C3 the ordinary quotient has H^0=H³=Z, H²=Z/3, H¹=0 and all higher degrees zero; this follows also from the actual fundamental-group abelianization (W IHS -> cyclic extension) and ordinary closed orientable Poincare duality.

## 5. Scope: sharp separation of the two primes, not source recognition

The actual branch order two creates nontrivial derived-versus-ordinary localization defect, including an integral index-two effect on fundamental cohomology and fixed mod-two Borel ring. The actual FREE deck order three instead produces a genuine mod-three transgression and order-three ordinary H1 of W/C3, with no branch defect at three. Conflating these two mechanisms (or ordinary quotient cochains and Borel cochains at characteristic two) is false. All formulas depend on the true IHS W, free C3 action and real fixed circle, and are independent of whether the actual Q=S³. In particular these complete constant-coefficient diagrams alone cannot force the conjectured recognition. Nonabelian coefficient localizations as in the separate finite-witness theorem are needed to see perfect geometric kernels, but they too cannot be asserted to descend through an arbitrary branch meridian or recognize a simply connected Q.

Classical inputs: actual local disk-power branch cover, cellular/Mayer–Vietoris mapping cones, ordinary Borel fibration Serre spectral sequence, elementary cyclic resolution, cohomological restriction/transfer and exact averaging. No result of synthetic arithmetic theory is applied.
