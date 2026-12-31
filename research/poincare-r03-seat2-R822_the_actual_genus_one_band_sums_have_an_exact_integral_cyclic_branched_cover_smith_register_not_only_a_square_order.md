# The actual genus-one band sums have an exact integral cyclic branched-cover Smith register, not only a square order

R822. This is an auxiliary marked-cover calculation with an independent exact-integer replay. Supply the genuine genus-one band-sum knot K in the actual oriented integral homology sphere Q of the public R817 theorem
[atg_r817_the_actual_genus_one_two_seam_surface_has_a_universal_integral_seifert_matrix_and_a_literal_band_sum_family_with_square_Alexander_determinants.md](atg_r817_the_actual_genus_one_two_seam_surface_has_a_universal_integral_seifert_matrix_and_a_literal_band_sum_family_with_square_Alexander_determinants.md).
Its actual Seifert surface is the real F cut on the chosen connecting arc, and its inherited genus-one symplectic basis has actual integral Seifert matrix
\[
                 V=\begin{pmatrix}2p&q+1\\q&0\end{pmatrix},
                 \qquad p,q\in{\mathbb Z}.
\]
The proof applies to any actual oriented knot and actual Seifert matrix of this form in an actual IHS, regardless of whether its source is the known sphere or the actual band was chosen by the R817 point push. We do not infer which p values occur at fixed q beyond the original theorem.

**Theorem.** Let \(\Sigma_n(Q,K)\), \(n\ge 2\), denote the genuine n-fold CYCLIC branched cover of that actual knot in its actual IHS. Write
\[
       D=\left|(q+1)^n-q^n\right|,\qquad d=|2q+1|,
       \qquad
       g=\begin{cases}
           D & n \text{ odd},\\
           (D/d)\gcd(d,p) & n\text{ even}.
         \end{cases}
\]
With order-one summands omitted, the full integral first homology is
\[
              H_1(\Sigma_n(Q,K);\mathbb Z)
                    \cong \mathbb Z/g\ \oplus\ \mathbb Z/(D^2/g).
\]
Here \(g\mid D^2/g\), so these are the true Smith invariant factors as abelian groups, not merely a product or a rational order calculation. In fact one has an explicit two-generator integral presentation below.

Consequences: the two Alexander-unit rows q=0,−1 have zero first homology at every n. For all other q and n≥3 the group is noncyclic; for n=2 its order is d² and it is cyclic iff \(\gcd(d,p)=1\). For q=1 the actual degree-three group is \(\mathbb Z/7\oplus\mathbb Z/7\) independently of p; the degree-two group is \(\mathbb Z/9\) if 3∤p and \((\mathbb Z/3)^2\) otherwise. The n=2 cyclic criterion is only necessary for a lens-space target, not sufficient. A trivial group here means H₁=0, NOT trivial π₁ or recognition.

## 1. The actual IHS cyclic cover and the integer Alexander matrix

Let E_K be the actual knot exterior in the actual IHS Q. The meridian character on its abelianization has H₁(E_K)=Z with the actual meridian μ as generator (ordinary MV with the true knot tube). The infinite cyclic cover \(\widetilde E_K\) is the genuine cover for this character, with deck operator t. Its Alexander module \(A_K=H_1(\widetilde E_K;\mathbb Z)\) has the square presentation \(tV-V^T\) over \(\Lambda=\mathbb Z[t,t^{-1}]\), up to the harmless simultaneous row/column and inverse-deck conventions, as follows directly in the actual IHS. Cut the actual connected Seifert surface, keeping its two genuine face inclusions into the complement of its product neighborhood. Integral linking duality in the actual homology sphere identifies H₁ of that cut complement with the integral linking dual of H₁ of the surface; thus it is free rank two. The two actual inclusion matrices are V and \(V^T\) in the corresponding linking dual bases because the two normal push-offs exchange the arguments of the integral linking pairing. The cyclic cover is the genuine infinite stack joining these actual successive surface faces. Its ordinary cyclic Mayer–Vietoris map in degree one is their deck-weighted difference, and the degree-zero next map is \(t-1\) on \(\Lambda\), which is injective because both surface and its cut complement are connected. Therefore the stated matrix presents the full integral Alexander module, not just the torsion-order ideal. For the convention taking V as row rather than column source matrix the transpose presentation gives the same abelian invariant factors below: on the finite cyclic group ring the permutation matrix for t transposes to its inverse, and reversing the cyclic basis \(j\mapsto-j\) is an integral permutation that conjugates between these conventions. In particular it suffices to take the indicated column-relations presentation. The same argument was used for the actual R817 cut and does not assert a simply connected ambient sphere.

For completeness, the group-ring specialization computes the actual branched-cover homology in this IHS without silently assuming the ambient known sphere. The actual n-fold unbranched exterior cover E_n is the quotient of the infinite cyclic cover by \(t^n\); the real meridian slope of its connected preimage torus is the lift of μ^n. Choose a cellular chain structure, so the chain complex of \(\widetilde E_K\) is free over \(\Lambda\). The exact sequence of chain complexes using multiplication by \(t^n-1\) has quotient the chain complex of E_n. In homology it gives the actual exact sequence
\[
     0\longrightarrow A_K/(t^n-1)A_K
       \longrightarrow H_1(E_n;\mathbb Z)
       \longrightarrow H_0(\widetilde E_K;\mathbb Z)=\mathbb Z
       \longrightarrow 0 .
\]
The last connecting map sends the actual closed lift of μ^n to ±1: lift that loop one further time to the infinite cover, from a vertex v to \(t^n v\), so its boundary chain is \((t^n-1)v\). Thus this actual slope splits the sequence. The genuine branched cover is obtained by filling the actual connected boundary torus along that μ^n lift (the local cyclic branch chart on the knot tube). Its homology kills exactly that slope subgroup. Consequently its full H₁ is \(A_K/(t^n-1)A_K\). This is the chain-level extension to an actual IHS of the classical computation in R. H. Fox, *Free Differential Calculus III. Subgroups*, Annals of Math. 64 (1956) 407–419, §6, formula (6.1), printed p.416, verified at https://webhomes.maths.ed.ac.uk/~v1ranick/papers/fox3.pdf#page=11. Fox states §6 for a knot in the three-sphere; the preceding direct chain and linking argument justifies use here for an actual knot in an actual IHS. No irregular 3-sheeted branch presentation occurs in this computation.

## 2. Direct integral two-generator reduction

Put \(R=\mathbb Z[t]/(t^n-1)\), a free abelian group with its genuine finite cyclic deck basis. Set
\[
       F=(q+1)t-q,\quad G=qt-(q+1),\quad A=2p(t-1).
\]
The matrix \(tV-V^T\) over R gives the two-generator R-module M presented by
\[
                        Fx=0,\quad Ax+Gy=0 .
\]
Both multiplication maps F and G on R are injective: tensor with C and use the decomposition over the n-th roots of unity; neither linear factor vanishes on those roots, since the absolute values of the consecutive integers q,q+1 differ, with the possible zero coefficient cases immediate. Since R itself is torsion-free over Z, injectivity over C proves the integral maps injective.

The x-subgroup of M is exactly R/(F): if an R-linear combination of the two displayed relations has y-coordinate zero, the coefficient of the second relation must be zero by multiplication-by-G injectivity. The quotient by the x-subgroup is exactly R/(G). Each of these as an abelian group is cyclic of order D. In R/(F), the relation implies \((q+1)^n=q^n\) since \(t^n=1\); similarly in R/(G). The integer D is therefore killed in both. Since \(\gcd(q,D)=\gcd(q+1,D)=1\) (for the D=1 case the modules are already zero), q and q+1 are units modulo D. Thus modulo those relations t is \(q/(q+1)\) or its inverse respectively. Substituting this ratio in \(\mathbb Z/D\) defines an inverse to the map induced by integer constants, giving the exact cyclic groups and the stated constant generators. This treats q=0 or −1 without any evaluation in a zero ring.

In particular M is generated as an abelian group by x and y, with total group order D². For D>1 write the signed integer \(D_0=(q+1)^n-q^n\) and
\[
       S=\sum_{j=0}^{n-1}(qt)^{n-1-j}(q+1)^j\in R.
\]
The elementary difference-of-powers identity gives \(GS=-D_0\) in R. Multiplying the second relation yields \(D_0y=SAx\). On the cyclic x-subgroup the deck t is \(r=q/(q+1)\) modulo D, so the latter relation is exactly \(D_0y=Kx\) with \(K=S(r)A(r)\) modulo D. Together with \(D_0x=0\) this is an integral two-generator presentation: it surjects onto M, and its determinant has absolute value D², the exact order of M proved above. Hence there cannot be a hidden further relation or free factor.

## 3. Exact gcd of the extension coefficient and the Smith form

Evaluate the expression for K as a rational expression, whose denominators involving q+1 are units modulo D. Write \(E_0=(q+1)^n+q^n\). The finite geometric sum gives
\[
 \begin{aligned}
       G(r)&=-\frac{2q+1}{q+1},\\
       S(r)&=\frac{D_0 E_0}{(2q+1)(q+1)^{n-1}},\\
       A(r)&=-\frac{2p}{q+1}.
 \end{aligned}
\]
The calculation uses \((qr)^n-(q+1)^n=(q^{2n}-(q+1)^{2n})/(q+1)^n\). The nonzero signed integer 2q+1 requires the following parity treatment, rather than indiscriminate rational reduction modulo D.

If n is odd, modulo \(d=|2q+1|\) the two integers q+1 and −q agree, and \(D_0\equiv-2q^n\); d is odd and \(\gcd(q,d)=1\). Hence \(\gcd(D,d)=1\). The denominator 2q+1 is also a unit modulo D in this case, so \(K=0\) modulo D. Thus \(\gcd(D,K)=D\).

If n is even, \(2q+1\mid D_0\). Cancel this integer divisor FIRST in the rational expression, leaving
\[
          K=-\frac{2p\, (D_0/(2q+1))\, E_0}{(q+1)^n}
                        \pmod D .
\]
Here \(E_0\equiv 2q^n\pmod d\), a unit modulo d, and both 2 and q+1 are units modulo d (also q+1 is a unit modulo D). Therefore
\[
              \gcd(D,K)=\frac Dd\gcd(d,p).
\]
This is unaffected by signed D₀ or the representative of K. For the actual two-generator relation matrix with diagonal entries D₀ and off-diagonal ±K, the first integer Smith invariant factor is the gcd of the entries, and the second is D² divided by it. This proves the displayed formula. The first factor divides D, hence divides the second.

Finally for q not 0 or −1, replace q by −q−1 in checking absolute magnitudes if needed, reducing to q≥1. For odd n≥3 one has D>1. For even n≥4,
\[
       D/d=\sum_{s=0}^{n/2-1}(q+1)^{2(n/2-1-s)}q^{2s}>1,
\]
so g>1 regardless of p. For n=2, D=d, g=\(\gcd(d,p)\), giving the sharp conditional cyclicity criterion. For q=0 or −1, D=1 for every n, so the actual group is zero by §2.

## 4. Independent exact-integer replay (check only, not proof)

The independent direct reduction above is analytic. Additionally a new V8 BigInt Smith implementation independently reduced the full \(2n\times 2n\) presentation in the cyclic basis (each occurrence of t sends j→j+1 modulo n). It uses ordinary integral Euclidean row/column reductions and enforces pivot divisibility of the remaining submatrix before advancing, without substituting the proposed two-generator presentation. The exact support bytes are:
- [poincare-r03-r822-seat2-band-cyclic-smith-independent.js](poincare-r03-r822-seat2-band-cyclic-smith-independent.js)
- [poincare-r03-r822-seat2-band-cyclic-smith-independent-raw.json](poincare-r03-r822-seat2-band-cyclic-smith-independent-raw.json)
Run the exact JS text as the body of Function(source)() in the code isolate. For n=2,...,9, p=−3,...,3, q=−5,...,5, all 616 literal ordered cases agreed exactly, with zero mismatches and the three example rows recorded. This uses a direct full-matrix algorithm, not a comparison of the predicted orders alone. Finite arithmetic certifies neither arbitrary p,q realization nor geometric cover matching.

Use this only when the actual knot and inherited Seifert basis and actual CYCLIC degree/branch data have been supplied. The covers are over the actual Q; there is no claim they are ordinary doubles of known S³, that a cyclic group or H₁ zero gives simple connectivity, or that these band choices furnish the fixed-exterior classical-double pencil required elsewhere.
