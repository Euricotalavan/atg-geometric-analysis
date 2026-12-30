# Marked finite evaluation tests alone cannot force rank-one elementary orbits: a Cohn negative calibration

This is a purely algebraic negative control, NOT asserted to be realized by any actual boundary bank, perfect chart, or low-norm two-cuff pencil. It addresses the independent elementary orbit premise in the rank-one reciprocal polynomial model.

Put A=Z[y]. For any NONCONSTANT F∈A of ODD leading coefficient divisible by (y+1)(y+2), take
                    
              C(F)=[ 1+2F       4
                      −F²      1−2F ],
              B(F)=C(F) E₁₂(−4).
                    
Then det B=1, B(−1)=B(−2)=I, and B∉E₂(A). Neither of its two unimodular rows can be elementary-reduced to a unit coordinate row. Thus even exact identity at both actual finite marking values (A-only −2 and irregular −1) does not force the rank-one elementary accessibility of an abstract integral unimodular polynomial matrix. To prescribe identity also at y=2 or any other finite list of integer points, simply choose F divisible by the additional linear factors. No actual geometric realizability is inferred. The requested specific example is F=(y+1)(y+2). The degree of this abstract example is not the actual established small-norm pencil bound; it is a calibration against a GENERIC algebraic interpolation inference, not a counterexample to that geometric result.

## 1. Direct elementary degree obstruction

Write U(f)=E₁₂(f), L(f)=E₂₁(f). A constant determinant-one coordinate exchange conjugates U(f) into L(−f). Every row in the elementary orbit of (1,0) can therefore be written as

                  (1,0) A₀ U(f₁) A₁ ⋯ U(f_k) A_k,
                    
where each A_i∈SL₂(Z) and each f_i is a nonconstant integer polynomial. Constant elementary matrices have been absorbed into the A_i. Choose such a word giving the row with the least possible k. If k=0 the row is constant. Every intermediate A_i (0<i<k) MUST have nonzero lower-left entry: otherwise it is an upper triangular determinant-one integer matrix, hence of the form ±U(c) for an integer c, and the two adjacent nonconstant U factors plus this matrix combine into one U(f_i+c+f_{i+1}) up to a central sign. If the resulting polynomial is constant, absorb it in the neighbors as well. Either way the minimal k decreases, contradiction. Also the first coordinate of the initial constant row (1,0)A₀ is nonzero: if zero, its multiplication by U(f₁) does not change that row at all, and this factor may be removed from the row representation, again contradicting minimality.

Immediately after the first U, the first coordinate is a nonzero constant, and the second has strictly larger degree, with leading coefficient equal to the first coordinate times the integer leading coefficient of f₁. Inductively suppose immediately after one U we have a row (x,z) with deg z>deg x and x nonzero. An intermediate constant matrix with nonzero lower-left entry makes the next first coordinate have degree deg z and be nonzero; the second coordinate has degree at most deg z. Applying the next nonconstant U then makes the new second coordinate have degree strictly larger than its first, and its leading coefficient is the new first's leading coefficient times the integer leading coefficient of that U polynomial. Hence immediately before the final constant matrix A_k the row has a nonzero first polynomial a and a second polynomial b of strictly larger degree, with lc(b) an integer multiple of lc(a). This induction uses no cancellation of equal leading degrees in the critical first coordinate because the old degrees were strictly unequal and the lower-left entry nonzero.

Now suppose the final elementary-orbit row has a positive-degree first polynomial P and a NONZERO CONSTANT second coordinate c. Multiplying (a,b) by the final A_k gives second coordinate a A_{12}+b A_{22}. Since deg b>deg a, this second coordinate cannot be constant unless A_{22}=0. The determinant-one condition then forces A_{12},A_{21}=±1 with opposite signs. Thus a=±c is itself constant, and the leading coefficient of the resulting P is ±lc(b), which is divisible by c by the previous paragraph. We have proved the elementary orbit NECESSARY condition

                  (P,c) elementary-reducible with deg P>0, c∈Z−{0}
                     ⇒ c divides lc(P).

This is a self-contained finite-word degree argument; no general Euclidean algorithm over Z[y] and no external non-elementarity theorem is required.

## 2. Application and primary calibration

C(F) has determinant (1+2F)(1−2F)+4F²=1. Its first row (1+2F,4) has positive degree and leading coefficient 2 lc(F). In the requested example F is monic; more generally take F monic (or of odd leading coefficient). Thus 4 does not divide this leading coefficient, and the direct degree obstruction excludes the row from the elementary orbit, so C(F)∉E₂(A). Consequently B(F)∉E₂(A), because its final E₁₂(−4) is elementary and invertible there. At any root of F the matrix is U(4) U(−4)=I.

For precision the leading coefficient condition is imposed on the chosen F (monic or odd leading coefficient); the example F=(y+1)(y+2) and every finite set extension by monic factors meet it. The claim of non-elementarity is not made for arbitrary even leading coefficient F. If either row of a determinant-one 2×2 matrix could be reduced by elementary operations to a coordinate unit, then after a constant determinant-one exchange/sign operation the first row could be made (1,0), yielding a lower elementary matrix (or use the same argument for its second row). Therefore such a matrix would already belong to E₂. Both rows of our B fail this access test.

The actual classical primary precedent is P. M. Cohn, *On the structure of the GL₂ of a ring*, Publ. Math. IHÉS 30 (1966), 5–53, DOI 10.1007/BF02684355, §8 and the explicit original counterexample C(y)=[[1+2y,4],[-y²,1−2y]], [primary printed scan](https://www.numdam.org/item/PMIHES_1966__30__5_0.pdf). Cohn treats the discretely ordered ring Z[y] by ordered remainder arguments. The proof above directly proves the needed polynomial-substituted example without having to infer non-elementarity under substitution from Cohn's original matrix. Identity at the two actual finite specializations does not imply an abstract elementary word even with this direct determinant-one construction.

This does NOT imply the actual low-norm two-cuff cap polynomial matrices have this higher-degree form, nor that a geometrically different lower mapping class must belong to E₂. In particular actual donor annular geometry, source-family compatibility, and the exact physical disjoint α rim gate remain separate. Independent brief review requested.