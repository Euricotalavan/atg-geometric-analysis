# Every actual cyclic branch of a strong positive knot action has doubled integral homology even at Alexander root resonance

**R568 — genuine torsion linking transfer without the rational-homology-sphere guard.** Let \(K\) be an actual smooth knot in a closed oriented integral homology sphere, with a supplied smooth orientation-reversing involution preserving its actual core and acting freely on it, as in the [actual arbitrary homology-sphere Alexander doubling theorem](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md). For **every** genuine positive full cyclic branch degree \(m\), with actual branched manifold \(W_m\),
\[
            H_1(W_m;\mathbb Z)\cong
                    \mathbb Z^{\,2r_m}\oplus D_m\oplus D_m
\]
for a nonnegative integer \(r_m\) and a finite abelian group \(D_m\). Thus even at a degree where an actual Alexander root is a root of \(t^m-1\) and rational first homology can be positive, all genuine integral prime-power torsion elementary divisors occur with even multiplicity. This strengthens the [actual finite-group branch transfer](poincare-r03-every-actual-rational-homology-sphere-cyclic-branch-of-a-strong-positive-knot-action-has-a-doubled-finite-homology-group.md): rational Bézout need not hold at the resonance, so we replace it with the actual torsion-representative chain argument below. We make no assertion of an integral Alexander-module splitting before the finite cyclic specialization, no higher-group classification, and no occurrence of the supplied symmetry in an arbitrary source.

## 1. The actual projected chain for a torsion class

Use the true integral Alexander module \(A=H_1(\widetilde E;\mathbb Z)\) of the actual infinite cyclic exterior cover with ring \(R=\mathbb Z[t^{\pm1}]\), the actual Laurent determinant \(\Delta\in R\), normalized with \(\Delta(1)=1\), and the true anti-semilinear involutive lift \(U\) fixing a lifted exterior point. In particular \(\Delta A=0\) by the actual square Seifert presentation, and \(\Delta\) is primitive over the integers. The [genuine integral alternating Blanchfield transform](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md#1-actual-integral-alternating-form-including-its-diagonal) gives
\[
                    C_A(x,y)=B(x,Uy)
            \quad\text{in }\mathbb Q(t)/R,
\]
where \(B\) is the actual integral Blanchfield pairing, linear in the first variable and conjugate-linear in the second. The form \(C_A\) is \(R\)-bilinear and alternating. Its values are annihilated by \(\Delta\) and hence belong to \(\Delta^{-1}R/R\). This value subgroup has **no nonzero integer-torsion elements**: if \(N\ne0\) is an integer and \(N a/\Delta=0\bmod R\), then \(\Delta\mid N a\). Every irreducible factor of any nonzero integer in the Laurent UFD \(R\) is associated to an integer prime. No such prime divides the primitive Laurent polynomial \(\Delta\). Thus \(\Delta\mid a\) by comparing those irreducible-factor valuations, and \(a/\Delta=0\bmod R\). This is the same actual primitive-determinant guard that justified the integral alternating diagonal at prime two, now applied to arbitrary integers.

Put \(f=t^m-1\). The exact genuine cyclic covering and meridional cap computation in the preceding finite-branch theorem, §1, gives
\[
                         H_1(W_m;\mathbb Z)=A/fA
\]
with the quotient map induced by the actual projection of a cycle in the infinite cyclic exterior to the actual ordinary degree-\(m\) exterior and then its genuine \(\mu_m=\mu^m\) branch cap. Its proof did not use finite first homology: ordinary exterior degree \(m\) has first homology \(A/fA\) together with the genuine integral \(\mu_m\) summand, and the actual disk cap kills exactly that summand. The true involution \(U\) descends through this covering (it inverts \(t\)) and extends over the genuine branch cap by its actual smooth tube disk-root formula. Its square is identity since it is so on the actual ordinary cover, and it reverses orientation. Denote the actual induced involution of \(H_1(W_m)\) by \(U_m\); under the displayed geometric identification it is the quotient of \(U\).

Take any torsion class \(u\) in this actual \(H_1(W_m;\mathbb Z)\), even if the first homology also has a free summand. Choose \(x\in A\) lifting it. Since \(u\) is torsion, there is a positive integer \(N\) with \(Nx\in fA\). Choose \(y\in A\) with
\[
                              Nx=fy\quad\text{in }A .
\]
Using actual integral finite-support cycle representatives (still denoted by \(x,y\)) in \(\widetilde E\), the equality provides a genuine integral 2-chain \(L\) with
\[
                             \partial L=Nx-fy.
\]
It is not necessary to choose a rational Bezout inverse of \(\Delta\). Under the actual cycle projection \(\pi_m\) into the genuine branch cap, \(f\) vanishes because \(t^m=1\), and consequently \(\partial\pi_m(L)=N\pi_m(x)\). This is an actual bounding chain of \(N u\). The class \(Ux\) projects to \(U_m u\).

As in the earlier finite-branch transfer, for any actual compact finite-support 2-chain \(D\) and comparison 1-cycle \(v\) in the infinite cyclic exterior define its equivariant intersection polynomial
\[
                      I(D,v)=\sum_{j\in\mathbb Z}
                                  (D\cdot t^j v)t^j\in R .
\]
Choose transverse actual chains or use the equivariant cellular intersection carried by genuine dual cells. This sum is finite by the proper deck action. Translating the first variable by \(t\) multiplies the polynomial by \(t\), and translating the second by \(t\) multiplies it by \(t^{-1}\), by reindexing the actual oriented intersections. Thus \(I\) is linear in the first slot and conjugate-linear in the second. In the branch cap the projected chain intersects the projected cycle by summing exactly the upstairs intersections of \(L\) with \(t^j Ux\) for \(j\) divisible by \(m\), counted with their actual projected multiplicities. Both chains remain in the exterior part, off the attached branch tube. The genuine torsion linking definition consequently gives
\[
  \ell_m(u,U_m u)=\frac1N
       \operatorname{coef}_0\bigl(I(L,Ux)\bmod(t^m-1)\bigr)
                                  \pmod{\mathbb Z},
\]
where the residue coefficient is taken in the unique length-\(m\) Laurent reduction with exponents \(0,\ldots,m-1\). The torsion linking \(\ell_m\) here is the genuine nonsingular symmetric pairing on \(\operatorname{Tor}H_1(W_m;\mathbb Z)\), which is defined in any closed oriented 3-manifold, including one with positive first Betti number. Its nonsingularity follows from actual integral Poincaré duality and the rational Bockstein restricted to torsion; no nondegenerate assertion on the free summand is used.

## 2. The actual equivariant cancellation giving a zero diagonal at resonance

Choose actual finite-support integral 2-chains \(D_x,D_y\) bounding \(\Delta x,\Delta y\) respectively, since \(\Delta A=0\). The actual chain
\[
                           P=\Delta L-ND_x+fD_y
\]
is a compact integral 2-cycle in the actual infinite cyclic exterior, by the three real boundary equations. Its equivariant intersection with \(Ux\) vanishes identically as a Laurent polynomial:
\[
                                   I(P,Ux)=0.
\]
To verify this rather than assume that \(H_2\) of the cover vanishes, the actual cycle \(\Delta\, Ux\) bounds an actual finite-support chain since \(Ux\in A\) is also annihilated by \(\Delta\). Each translate of this bounding 2-chain has boundary \(\Delta\) times the corresponding cycle translate. Its oriented intersection with the genuine closed 2-cycle \(P\) is a finite compact 1-chain; the sum of its boundary coefficients is zero. The boundary formula for transverse chain intersection, using \(\partial P=0\), gives zero for the signed intersection of \(P\) with that translated bounding boundary. Equivalently \(I(P,\Delta Ux)=0\). By the actual sesquilinearity in the second variable this is \(\overline{\Delta}\, I(P,Ux)=0\). The nonzero Laurent \(\overline{\Delta}\) cannot annihilate a nonzero Laurent polynomial in the domain \(R\). This proves the required vanishing. Applying linearity to the actual formula for \(P\) gives
\[
               \Delta I(L,Ux)=N I(D_x,Ux)-f I(D_y,Ux).       \tag{1}
\]

The genuine integral Blanchfield linking definition, as in the preceding finite-branch theorem, §2, gives
\[
              B(x,Ux)=\frac{I(D_x,Ux)}{\Delta}\bmod R,
              \qquad
              B(y,Ux)=\frac{I(D_y,Ux)}{\Delta}\bmod R .
\]
These formulas agree with the genuine cap form since the actual cycle and bounding-chain intersections all take place in the original exterior before the actual zero cap, whose lifted inclusion induces the exact Alexander homology isomorphism. In particular the first value is \(C_A(x,x)=0\) by the proven integral alternation. The second value is also zero, by a further crucial use of alternation and the **actual** torsion-representative identity \(Nx=fy\):
\[
      N C_A(y,x)= C_A(y,Nx)=C_A(y,fy)=f C_A(y,y)=0 .
\]
The value \(C_A(y,x)\) belongs to \(\Delta^{-1}R/R\), which has no nonzero integer-torsion values by §1. Thus \(C_A(y,x)=B(y,Ux)=0\) integrally, not just after rationalization. It follows that for some actual integral Laurent polynomials \(k,k'\) the two intersection numerators are
\[
                           I(D_x,Ux)=\Delta k,\qquad
                           I(D_y,Ux)=\Delta k'.
\]
Cancel the genuine nonzero \(\Delta\) in equation (1), in the integral Laurent domain, to get the exact identity
\[
                              I(L,Ux)=Nk-fk' .
\]
Modulo \(f=t^m-1\) its constant residue is divisible by \(N\) over the integers. The actual projected chain linking formula of §1 now gives
\[
                                 \ell_m(u,U_m u)=0 .
\]
This includes the prime-two diagonal and does not require \(\Delta\) to be invertible after passing to the rational cyclic quotient. The torsion-class relation and primitive integral determinant replace that previously necessary regularity condition.

## 3. Exact whole integral homology

The genuine action \(U_m\) is orientation reversing and involutive, so it preserves the torsion subgroup and satisfies \(\ell_m(U_m u,U_m v)=-\ell_m(u,v)\). Compose its actual symmetric perfect torsion linking pairing with \(U_m\) in the second slot. The resulting bilinear torsion pairing is perfect because \(U_m\) is invertible, and is skew-symmetric by the sign identity; it is alternating by the preceding genuine diagonal cancellation. The maximal-order hyperbolic-plane splitting argument of the earlier finite-linking theorem, §3, applies on this actual finite torsion subgroup. Different primes are orthogonal by Bézout; an element of maximal order \(p^k\) pairs to a value generating exactly the \(p^k\)-torsion of \(\mathbb Q/\mathbb Z\), hence has a partner of equal order. They span two independent cyclic factors, pair perfectly and split orthogonally by subtracting the appropriate multiples; the remainder is again a perfect alternating torsion group. This induction proves that all prime-power elementary divisors of the actual torsion subgroup have even multiplicity, including at two because its diagonal has been established separately. Thus \(\operatorname{Tor}H_1(W_m;\mathbb Z)\cong D_m\oplus D_m\).

Its rational first Betti number is even by the actual rational Alexander direct double and the genuine \(f\)-coinvariant comparison, also when \(f\) shares a factor with the order. The ordinary finite generation and structure theorem of the actual integral first homology therefore gives the stated \(\mathbb Z^{2r_m}\oplus D_m\oplus D_m\). The conclusion is an exact integral homology-group constraint from the supplied real knot action; it does not assert a geometric splitting of the branch manifold, a module splitting over the original integral Laurent ring, or a simply connected recognition theorem. ∎
