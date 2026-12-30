# Actual dihedral core filling lowers regular homology by the self-linking denominator

R762 Seat5. Supply the genuine dihedral embedded core C in an actual closed hyperbolic regular S_3 completion W, from the exact local short differing-color-axis surgery
poincare-r03-two-actual-different-color-nearby-hyperbolic-axis-lifts-produce-a-short-dihedral-core-with-genuine-same-source-rational-tangle-fillings.md @03:25:13.243066Z13134B.
Thus the original Q is an actual integral homology sphere, the classical branch is a knot, C is preserved by S_3, C3 freely rotates its core, the three transpositions reverse it, and the actual tube admits all primitive slopes with the stipulated (F)+(K) residue conditions preserving Q and the lower knot. No assertion the original W is homology-minimal or that such a C exists in every presentation; this conclusion is conditional on the actual local core. The new source-preserving completions can all be chosen genuinely hyperbolic by ordinary geodesic drilling and long filling.

Let T=H_1(W;Z), finite odd, and let x=[C]∈T have order t (t=1 if x=0). Let b_T be the genuine torsion linking form. Write e for the order of b_T(x,x) in Q/Z (e=1 if zero). Then there are infinitely many genuinely hyperbolic actual regular completions W_s of new connected simple-threefold classical knot presentations of the SAME original Q with
                           |H_1(W_s;Z)| = |T|/e.
In particular, if W was chosen with minimum |H_1(W;Z)| among actual closed hyperbolic regular completions of its own source Q, every such actual C must have isotropic self-linking b_T(x,x)=0. This is an arithmetic geometric obstruction, not a general volume-descent statement or spherical recognition.

## 1. Actual congruences in a useful peripheral basis

The genuine order-three boundary translation v_0/3 of the actual invariant solid torus in the preceding local proof has nonzero longitudinal coordinate modulo 3. Choose the actual directed meridian μ_C and an actual directed primitive longitude λ_C such that v_0 mod3 lies in the line of λ_C: start with any longitude, whose coefficient in v_0 is ±1 mod3, and add the requisite integral multiple of μ_C. This is an honest framing choice on the actual torus, not assertion λ_C is a rational preferred longitude of a possibly torsion core. Then for the primitive slope s=a μ_C+b λ_C, the allowed sufficient conditions (F)+(K) of the earlier source-preserving local theorem read
                    a is odd, b is even, a is not divisible by 3,
                    gcd(a,b)=1.
Indeed modulo 3 the free-C3 condition is a≠0, and modulo 2 retaining the actual old lower two-arc endpoint pairing is s≡μ_C. No other new condition on b is imposed. Every such slope gives the literal same-Q classical KNOT presentation by the actual ball quotient construction.

## 2. Genuine rational exterior homology and slope order formula

Set E=W minus int N(C), the actual ordinary knot exterior. W is a rational homology sphere with finite odd T, so ordinary excision gives
       0→Z[μ_C]→H_1(E;Z)→T→0,
and H_1(E;Z) is finitely generated rank one. Let φ:H_1(E;Z)→Z be the primitive positive generator of its free quotient, chosen so φ(μ_C)>0. This meridian value is precisely t, the order of [C] in H_1(W). Here is the actual argument to avoid assuming a false splitting of the earlier extension for a non-nullhomologous knot. The pair (W,N(C)) gives the map H_2(W,N(C);Z)→H_1(N(C);Z)=Z with image the kernel of core generator → [C] in H_1(W), namely tZ. Excision identifies the relative group with H_2(E,∂E;Z). By oriented duality this is H^1(E;Z)=Z with primitive generator φ. Its actual boundary curve class on ∂E has coordinates, up to the simultaneous orientation choice,
                       −φ(λ_C) μ_C + φ(μ_C) λ_C
(as seen by evaluation and oriented boundary intersection). The image into H_1(N(C)) is exactly its longitude coefficient times core generator. Thus the image ideal is φ(μ_C)Z and equals tZ; the chosen positive value is t.

Put q=φ(λ_C)∈Z (can be signed or zero). If T_E denotes the actual torsion subgroup of H_1(E), its order is |T|/t: quotienting the rank-one group by μ_C of free coordinate t gives an ordinary finite quotient of order t |T_E|=|T|, since a nonzero free-coordinate cyclic relator intersects the torsion subgroup trivially. The same reasoning for the actual filling slope s with free coordinate at+bq≠0 gives the exact ordinary formula
                     |H_1(W_s;Z)| = |T_E| |at+bq|
                                    = |T| |at+bq|/t.
This is not a surgery formula presupposing the meridian generates the full integral free quotient or that C is nullhomologous.

Furthermore f=q/t modulo integers, up to the harmless global linking sign convention, equals b_T(x,x). To see this directly take the actual dual primitive relative integral 2-cycle for φ just used; its actual boundary has longitude multiplicity t. Extend its torus boundary by a 2-chain inside the true tube to obtain an actual integral chain with boundary t times C. Algebraically intersect this chain with a longitude push-off of C disjoint from the tube, using the actual relative dual class; the intersection number is q up to the same orientation sign. This is exactly the usual rational torsion linking definition after division by t. Changing the longitude by one meridian changes q by t and the pairing residue is unchanged. Hence if g=gcd(t,q)>0, with gcd(t,0)=t, the order e of this true linking residue is t/g.

## 3. Exact unbounded primitive allowed minimization

Set T0=t/g and Q0=q/g (integer; T0 positive odd and gcd(T0,Q0)=1). Solve the genuine integral Bezout equation
                         T0 a + 2Q0 u = 1.
It is solvable because T0 is odd and coprime to Q0. Every solution has a odd (reduce mod2) and gcd(a,2u)=1. Put b=2u, so the knot pairing guard holds and the slope is primitive. General solutions are
                   a=a_0+2Q0 n,  u=u_0−T0 n,  n∈Z.
If Q0 is not divisible by3, choosing n outside one residue class makes a nonzero mod3, and there remain infinitely many such integers. If Q0 is divisible by3, then the equation itself forces a nonzero mod3 (T0 is necessarily coprime to 3), again for every n. The degenerate Q0=0 case has T0=1, hence a=1 and arbitrary even b. In all cases the infinite resulting primitive slopes are distinct up to sign (the equation has fixed RHS one), go to infinity in the genuine flat cusp lattice, satisfy BOTH exact source and knot guards of section 1, and have |at+bq|=g. By section 2 the actual filled homology orders are |T|g/t=|T|/e.

This E has a genuine complete finite-volume hyperbolic interior by the classical actual geodesic drilling argument (Agol/Kerckhoff already proved @03:17:29.900470Z6519B, applied to the single embedded closed geodesic C). The original pre-PC hyperbolic Dehn surgery theorem says all sufficiently long distinct primitive slopes on this actual one-cusped parent produce genuine closed hyperbolic fillings. Hence the infinite above family can be restricted to actual hyperbolic W_s. In each, the actual finite S3 action extends by the true local marked action theorem, retaining original Q and known lower S³ with a single knot. This is a genuinely available comparison inside the class of hyperbolic regular completions itself, no arbitrary closed atoroidal geometrization or modern cyclic surgery gate needed in this step. A homology-minimum within the actual hyperbolic same-Q family therefore forces e=1 for every supplied dihedral C.

## 4. Strong consequence for the true three-primary regime

Let Y=W/C3, the actual classical double branched cover of K, and B=H_1(Y;Z). The earlier exact
poincare-r03-every-actual-simple-threefold-knot-cover-with-integral-homology-sphere-source-has-trivial-cyclic-action-on-regular-homology-and-a-sharp-three-primary-linking-register.md @16:52:33.217280Z7821B
gives an actual injective pushforward i:T→B with quotient C3, transfer tr:B→T and identity i tr=3 on B, C3 action trivial on T, 3-primary T either trivial or cyclic Z/3^r, B_3 cyclic of order3^{r+1} when r≥2; for r=1 the possibilities cyclic Z/9 or Z/3⊕Z/3 (with isotropic image line). These are actual group/cover/linking statements, not generic inferred representation structure.

The actual quotient geodesic Cbar=C/C3 is a connected embedded knot in Y, and C is its one connected inverse mapping degree three. Let y=[Cbar]∈B. Its image in the actual ordinary quotient character B→C3 is nonzero because the real lift around Cbar cycles the three points of its single degree-three lift. The ordinary oriented transfer gives tr(y)=x exactly (sum of the true lifted arcs, joined into the connected C), and i(x)=3y. In particular if B_3 is cyclic of order3^{r+1}, then the actual y_3 must be a generator (kernel of B_3→C3 is the unique index3 subgroup), and i(x_3)=3y_3 generates i(T_3). Thus x_3 generates T_3. For r≥1 the genuine nonsingular symmetric linking form on the cyclic T_3 assigns a generator a value of exact denominator 3^r when self-paired: pairing with the generator must have order3^r by perfection and all others are its multiples. Hence the 3-primary part of b_T(x,x) has order 3^r (other prime primary summands pair trivially with this one and cannot cancel that denominator).

It follows from the real surgery construction of section 3 that if this actual short dihedral C occurs and B_3 is cyclic with r≥1, the same Q has a genuine hyperbolic regular presentation W_s in which the ENTIRE three-primary subgroup of H_1(W_s) is zero: |H_1(W_s)|=|T|/e and v_3(e)=r=v_3(|T|). This is a genuine strict decrease of regular homology, not merely a divisibility necessary for an abstract filled matrix. At a hyperbolic homology-minimal same-Q W, occurrence of such actual C therefore implies EITHER T_3=0 OR the exceptional r=1, B_3≅(Z/3)^2 case (where the present argument does not force x_3 nonzero). It says nothing about whether any such C actually occurs in a chosen minimal chart. The argument does not assume an independent ability to realize arbitrary torsion generators as geometric short dihedral curves.

## 5. Scope

This is a homology-minimization method using genuine same-Q hyperbolic competitors, not the volume-minimal comparison: a volume-minimal W need not minimize H_1(W). One can independently choose an actual hyperbolic homology-minimum since H_1 orders are positive integers. Applying the two different minima simultaneously without a separate lexicographic argument is not justified. No general assertion the 3-primary vanishes or determinant equals three for arbitrary source; the conclusion requires the genuine local D3 core and the specified cyclic-primary case. Independent hostile whole review requested.
