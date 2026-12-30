# Every actual opposite-weight unit-zero Hopf rank restoration with dominant nonunit cap and non-Hopf other pair recognizes the source

Supply the ACTUAL unit-zero-cap three-singleton post-reciprocal model of @21:11:17.130300Z9118B with actual rank target, actual irreducible cap-core exterior and simply connected source Q. The two nonrestored strand weights have opposite signs. Normalize by true sign reversal of character, mirroring the actual link if needed, and interchanging names:
  L=1, c=-T, a=uA=T+vB>0, b=-vB<0;
  A,B,u,v positive, T>=3, gcd(a,b)=1.
Here L=lk(a,b) is the actual Hopf pair producing the rank target, which is necessarily a genuine lens (the actual nontrivial cyclic genus-one target). As already proved, unless recognized by the real cyclic distance gate, its restoration distance P is1. Assume dominant true old meridian distance A>=2, actual other linking |l_b|!=1, where l_b=lk(b,C), and both real Seifert section indices U,W nonzero. (The already proved actual fiber cap cases are recognized separately.) Under these hypotheses Q is the known S3. This is a supplied opposite-weight special case, not the remaining A1, pair-Hopf |l_b|1, or minority-restored Hopf rank cases. No arbitrary forcing.

## 1. Actual necessary finite reduction

Use the exact full alternate Torres degree gate

[poincare-r03-seat3-R799-every-actual-unit-zero-cap-rank-model-has-a-full-alternate-torres-degree-gate-at-each-nonunit-opposite-pair-linking.md](poincare-r03-seat3-R799-every-actual-unit-zero-cap-rank-model-has-a-full-alternate-torres-degree-gate-at-each-nonunit-opposite-pair-linking.md) @21:45:29.548261Z5393B.

Its true l_b nonunit linking hypothesis (including zero) gives vB<=u+2 from actual alternating Delta span. The genuine marked cap formulas are
    p_a=A-TU, p_b=B-TW,
    l_a=1-uU, l_b=1+vW,
    |A W+B U-T U W|=1,
    |-T p_C+l_a uA-l_b vB|=1.                 (1)
The last uses the actual old C cap P1. The middle equation gives T<=A+B+1 since U,W nonzero integers. Combining uA=T+vB<=A+B+u+3 and B<=u+2 gives
                (u-1)(A-2)<=7.               (2)
For A>=3,u>=2 this forces A<=9,u<=8,B<=10. For A2,v>=2,u>=2, T=2u-vB<=B+3 implies u<=B+5, and B<=(u+2)/2 hence u<=12,B<=7.

If A2,v1,u>=2, put d=B-u, T=u-d. Then -5<=d<=2 from the same bounds. gcd(2u,B)=1 implies B,T odd. The target determinant in (1) reads |2W+U(B-TW)|=1. W<0 is impossible since |U|>=1 implies B+T|W|<=2|W|+1, hence B+(T-2)|W|<=1 contrary to B>=1,T>=3. W=1 is impossible since 2+U(B-T)=2+2dU is even. Thus W>=2, and the equation implies
       T W-B <= 2 W+1,
       (T-2)W <= B+1=T+2d+1<=T+5.
Hence T<=9, u=T+d<=11, B=T+2d<=13. No unbounded A2,v1 row.

Finally u1 implies s=vB<=3, A=T+s. From |W(A-TU)+B U|=1 with W nonzero, |A-TU|<=B|U|+1. If U<=-1, then A+(T-B)|U|<=1, impossible because T>=3>=B and A>=4. If U1, then |W s+B|=1 implies B1 and vW=-2 (vW=0 impossible); this would give |l_b|=1, contrary to the supplied hypothesis. Thus U>=2. Then T(U-1)<=s+B U+1 (even if T(U-1)-s<0), so (T-B)U<=T+s+1. Since T>=B, this forces T<=2B+s+1<=10. Therefore A<=13, B<=3, vB<=3. This completes ALL A>=2, including u1 and v1 returns to the finite register.

## 2. Exact independent A/B finite register (necessary rows only)

For fixed bounded A,B,u,v,T, the sign d0=AW+BU-TUW is +/-1. Thus
             (T U-A)(T W-B)=AB-T d0.               (3)
The RHS cannot be zero: gcd(a,b)=1 and a+b sign relation give gcd(A,T)=gcd(B,T)=1, so AB=T impossible for T>=3. Enumerate its signed divisors for the first factor, recover U,W, require nonzero, gcd(A,U)=gcd(B,W)=1 (actual primitive cap conditions because T coprime A,B), |l_b|!=1, and the last exact equation in (1). This is program A. Independent program B instead enumerates a,b magnitudes (a<=72 from the four finite cases), divisors A,B, then bounds |U|<=floor((A+AB+T)/T) by (3) and solves the original signed linear determinant equation for W, tests actual modular C cap. Both complete and do not assume any realized link for the output rows.

Exact literal artifacts:
 [poincare-r03-r799-seat3-hopf-dominant-torres-complete-A.js](poincare-r03-r799-seat3-hopf-dominant-torres-complete-A.js) @21:47:23.502136Z852B
 [poincare-r03-r799-seat3-hopf-dominant-torres-complete-B.js](poincare-r03-r799-seat3-hopf-dominant-torres-complete-B.js) @21:47:25.373129Z970B
 [poincare-r03-r799-seat3-hopf-dominant-torres-complete-raw.json](poincare-r03-r799-seat3-hopf-dominant-torres-complete-raw.json) @21:47:27.283876Z1208B
Fresh author Function(src)() on each gives exactly the same JSON.stringify as the literal raw file, in row order (A,B,u,v,T,U,W,l_a,l_b,p_C,p_a,p_b) and length 39. Counts by T: 3 has 18, 4 has 13, 5 has 3, 7 has 3, 8 has 1, 10 has 1. All rows with T>7 are exactly
  (11,3,1,1,8,2,1,-1,2,-2,-5,-5),
  (13,3,1,1,10,2,1,-1,2,-2,-7,-7).
No T6, T9 or greater than10. These are necessary arithmetic states under genuine guards only.

## 3. Actual genus recognition for T<=7

The true Hopf partial target is a genuine lens of order T. For standard Casson--Walker normalization (half Walker), the signed rational surgery formula on the actual restoration J in Q gives the absolute bound
              P |Delta_J''(1)| <= (T-1)(T-2)/6.      (4)
Indeed Q has Casson zero by the irreducible SU2 count; the actual lens and the signed comparison unknot lens each have absolute Casson--Walker at most (T-1)(T-2)/(24T) by Cauchy--Schwarz on their actual Dedekind sums, and the surgery change is P/(2T) times Delta''. This is the already verified actual moment argument

[poincare-r03-seat3-R797-the-actual-outer-restored-one-zero-lens-residual-has-a-torus-slope-congruence-and-casson-moment-veto-excluding-unit-nonfiber-cap-denominator.md](poincare-r03-seat3-R797-the-actual-outer-restored-one-zero-lens-residual-has-a-torus-slope-congruence-and-casson-moment-veto-excluding-unit-nonfiber-cap-denominator.md) CURRENT @21:09:54.858544Z6003B §2 (its moment proof independent of torus polynomial, which was used only in subsequent substitution).

For an actual positive-genus rank chain the normalized symmetric alternating polynomial has nonzero top and next-to-top coefficients +1,-1 (actual irreducible exterior, fibered KHI theorem and genuine adjacent next-to-top KHI nonvanishing of Baldwin--Sivek as in the previous actual torsion rigidity @21:18:49). Exponents at positive degrees alternate, so pairing descending successive nonzero positive exponents gives each difference of squares nonnegative, and if there is a remaining unpaired term it has positive coefficient. Thus if g>=2 then
 Delta''(1)=2 sum_{j>0} c_j j^2 >= 2(g^2-(g-1)^2)=4g-2>=6.
For T<=7 (4) gives Delta''<=5, contradiction. Hence actual genus<=1, recognized by the existing actual instanton genus-zero/once-holed-torus source theorem. No knot type inferred from polynomial alone.

## 4. Genuine alternate Hopf pair target for the T8 and T10 rows

In each of the two remaining exact states the actual a,C sublink obtained by restoring the b meridian is a literal negative Hopf link (l_a=-1), with true old coefficients p_a/A=(3-T)/(T+3), p_C=-2. Do those two actual old surgeries, forgetting b (which becomes an actual knot in the resulting manifold). Its genuine thick-torus Hopf exterior gives a genus-one filling of homology order
               |(-2)(3-T)-(T+3)|=|T-9|=1.
Therefore the alternate Y_b is the actual known S3 by the classical genus-one solid-torus gluing theorem, not H1-based recognition of arbitrary manifold. Doing the remaining old b cap recovers Q by actual surgery on its physical remaining knot in Y_b. The old b cap distance from its genuine meridian is B=3, since the two other surgeries did not touch its tube. If this remaining knot is an actual unknot, genus-one recognition is immediate from H1(Q)=0. If nontrivial, its exterior in KNOWN S3 is irreducible by Schoenflies and the two actual cyclic fillings (S3 and simply connected Q) at distance3 force Seifert by primary Culler--Gordon--Luecke--Shalen (1987), p237 cyclic surgery theorem, previously audited. The elementary actual Seifert-filling SC recognition as already proved in @21:04:36 §1 (ordinary extendible cap gives base orbifold with at most two exceptional points, fiber cap yields genuine lens components via vertical sphere cuts) recognizes Q as S3. This actual alternate knot need not be an unknot or have any prescribed genus.

Thus this entire dominant-A>=2, other-pair |l_b|!=1, opposite-weight Hopf rank branch is recognized. The degree gate is independent of this finite register; no forcing of A>=2, link non-Hopf, rank target or arbitrary braid index. Independent hostile WHOLE and fresh A/B literal requested. No public writes.
