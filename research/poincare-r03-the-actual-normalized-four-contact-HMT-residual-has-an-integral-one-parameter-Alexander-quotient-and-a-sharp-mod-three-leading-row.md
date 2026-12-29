# The actual normalized four-contact HMT residual has an integral one-parameter Alexander quotient and a sharp mod-three leading row

R743 scoped arithmetic/geometric consequence. Supply an actual normalized simple irregular threefold HMT knot presentation of the designated oriented simply connected source Q, with actual ramification unknot R, singleton J, actual embedded disk D for R and L=lk(R,J)=±2, and actual opposite twist companion J_opp and equal zero-surgery companion J′ in the SAME original Q, all as in the pinned preceding genuine theorems. Suppose the actual disk hit count n is at most four. We do not infer four contacts from arbitrary Q. In the contact-first hyperbolic class @17:49:16.655967Z17917B and the actual two-contact veto @17:54:13.232786Z11477B, the first surviving row is n=4. The result here gives its exact Alexander quotient possibilities, not a topological recognition of all that row.

## 1. True genus control and integral one-parameter quotient

The actual oriented punctured disk f:D∖ν(R,J)→classical knot exterior has n honest meridional rims and one longitude-containing rim. Its relative lower class is primitive, and the genuine singular Thurston norm bound (Gabai), as used in the preceding exact genus argument, gives n≥2g(K). Equivalently, −χ=n−1≥2g(K)−1 for the actual primitive lower class. Thus g(K)≤2. The actual equal-zero surgery theorem @16:56:39.542027Z11460B gives the exact companion genus g(J′)=3g(K)−2, with its stated irreducible/nonstandard source and marked meridional filling guards. A classical unknot K cannot be the branch of a connected irregular threefold cover (its group is Z, whose meridian transposition cannot generate a transitive action), hence g(K)≥1.

Write all Alexander polynomials in the symmetric integral Laurent normalization Δ_C(t)=Δ_C(t⁻¹), Δ_C(1)=1. The actual divisibility and fourth-root equality in
research/poincare-r03-the-actual-two-HMT-ramification-twist-companions-have-isometric-fourth-cyclic-anti-invariant-linking-forms-and-opposite-signed-Alexander-values.md @17:28:41.503986Z11636B
give an integral symmetric Laurent F(s), F(1)=1, and positive odd integer q such that

Δ_J′(t)=Δ_K(t)F(t²), F(−1)=q².

These are conclusions for the actual same-original-Q companion, not conditions on an arbitrary pair of knot polynomials. The same normalized actual mod-three theorem @17:05:01.724640Z7198B says
Δ̄_J′(t)(t²−1)² ≍ Δ̄_K(t)²Δ̄_K(−t),
where ≍ permits a Laurent unit; the exact −1 root of Δ̄_K is of multiplicity two. We use the unit normalization below.

The symmetric Laurent degree d_K of Δ_K is at least one, because |Δ_K(−1)|=3|Δ_J(−1)| is divisible by three and Δ_K(1)=1. By genuine knot genus bounds, d_K≤g(K). The highest exponent of a product of two nonzero Laurent polynomials over Z is the sum of their highest exponents, with no leading cancellation. If d_F is the symmetric Laurent degree of F, then d_K+2d_F=d_{J′}≤3g(K)−2.

For g(K)=1 this forces d_K=1, d_F=0, F=1 and q=1.

For g(K)=2, d_{J′}≤4, d_K≥1, hence 2d_F≤3 and d_F≤1. Consequently in BOTH genera the quotient has the exact form
 F(s)=1+d(s+s⁻¹−2), with d∈Z.
 Evaluating at −1 gives 1−4d=q² and therefore d=(1−q²)/4.
 Put A=(q+1)/2 and B=(q−1)/2 (consecutive nonnegative integers, A−B=1). This yields the actual factorization
 F(t²)=(At−Bt⁻¹)(At⁻¹−Bt)
       = 1−AB(t−t⁻¹)².
For q=1 the expression is literally 1. For q≥3, both A,B positive, it is a genuine reciprocal factor pair in Z[t^{±1}]. All nonunit roots have t²=B/A or A/B, real positive and rational. This requires no interpolation or sign convention beyond the already proved actual normalized fourth-root square.

## 2. The exact mod-three row

Write Δ_K(t)=a(t²+t⁻²)+b(t+t⁻¹)+1−2a−2b with integers a,b (a=0 when symmetric degree one). Its signed determinant is δ_K=1−4b, hence b≡1 (mod 3). In F3 write u=t+t⁻¹. Then
 Δ̄_K(t)=a u²+u+1−4a−2 = a u²+u−1−a
        =(u−1)(a u+1+a),
since 4≡1 modulo3. The actual point t=−1 has u=1 and u−1=(t+1)²/t in F3 (because 2≡−1), of multiplicity two. The genuine exact multiplicity two from @17:05:01 now forces 2a+1≠0 in F3. Thus a≡0 or 2.

Cancel the nonzero Δ̄_K factor in the actual mod-three product. Since t²−1 squared differs by the unit t² from u²−4=u²−1 in F3, and F(t²) is symmetric, the Laurent unit in the resulting quotient must be a constant: nonzero symmetric Laurent polynomials can differ by t^k only when k=0. Evaluation at t=1 must be interpreted AFTER the displayed cancellation of u²−1, not by dividing a zero value. We have
 Δ̄_K(t)Δ̄_K(−t)/(u²−1)
 = −(a u+1+a)(−a u+1+a)
 = a²u²−(1+a)².
For a=0 this equals −1, and for a=2 it equals u². Because F(1)=1 and u(1)=2, the unique constant unit gives
 (a≡0): F(t²)≡1;
 (a≡2): F(t²)≡u².
But s=t² has s+s⁻¹−2=(t−t⁻¹)²=u²−4=u²−1 in F3. Therefore d≡0 in the first row and d≡1 in the second. The exact equation 1−4d=q² gives
 a≡0 ⇔ 3∤q, and a≡2 ⇔ 3|q.
In particular the second row requires q≥3 and d≤−2; it cannot have identical companion Alexander polynomial. Moreover Δ̄_K(i)=−1 for a=0 and zero for a=2, with roots at i and −i interpreted in F9. In the a=2 row the factorization 2u(u−1) shows the latter roots each simple (u'=1−t⁻²=2 at either point). The symmetric quotient F(t²)=u² mod3 has each of these roots twice, so Δ̄_J′ has each three times. This is an actual mod-three multiplicity assertion, not equality of complex root multiplicities over characteristic zero.

## 3. Consequence for the first normalized hyperbolic residual

At the actual contact-first hyperbolic four-hit row, g(K)=1 or2. In genus one F=1, q=1 and b≡1. In genus two the above exact quotient and mod-three leading row hold. If g(K)=2 and a≡2, then the mod-three span is the full four for Δ_K and full eight for Δ_J′, and the genuine real reciprocal factor pair occurs with q a positive odd multiple of three. If a≡0, the two mod-three spans are both two and q prime to three, even though actual genus remains two and four respectively. No converse realization and no genus-two branch recognition is asserted. The separate Seat1 actual hyperbolic axis/fibered-cone obstruction @17:56:05.075663Z15815B can exclude the fibered genus-two equality n=2g=4 under its own actual nonfg-axis assumptions; this note does not reprove it or assume fiberedness. The unresolved row is therefore genuinely not a finite coefficient list, since these arithmetic conditions alone do not bound a,b,q.

Independent whole verification requested. No arbitrary geometric contact upper bound, no claim that rank-two Alexander data gives sphere recognition.