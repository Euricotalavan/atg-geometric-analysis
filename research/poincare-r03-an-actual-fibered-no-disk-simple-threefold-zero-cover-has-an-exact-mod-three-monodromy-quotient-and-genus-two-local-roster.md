# An actual fibered no-disk simple-threefold zero cover has an exact mod-three monodromy quotient and genus-two local roster

R745 genuine supplement to the arbitrary-linking ordinary-zero-cover square theorem
research/poincare-r03-every-actual-fibered-simple-threefold-ihs-branch-has-a-no-disk-ordinary-zero-cover-with-an-exact-fourth-root-square-and-genus-two-linking-roster.md @18:59:43.006969Z13410B.
Supply an ACTUAL simple connected irregular threefold branched cover of a fibered classical knot K of genus g, source Q an oriented integral homology sphere. Let L=2ℓ, k=|ℓ| odd and nonzero by the actual Cappell–Shaneson parity. Retain the genuine ordinary zero filling cover Y→X from that note with real connected cyclic degree-three fiber covering Σ_Y→Σ_X, and true closed monodromies T,A with T c T⁻¹=c⁻¹ on the actual upper cyclic deck group. The upper fill is NOT generally Q surgery along a single knot. No R disk or 3-unit assumption.

Write monic ordinary integral characteristic polynomials C_X(t)=det(tI−A), C_Y(t)=det(tI−T) on true fiber H1. Then the parity character of the actual ordinary fiber cover yields an exact mod-three identity, expressed in the polynomial domain with actual division,
                        C_Y(t) = C_X(t)^2 C_X(−t) / (t²−1)^2     mod 3,
or equivalently, for the genuine anti characteristic factor P(t²)=C_Y(t)/C_X(t),
                        P(t²) = C_X(t) C_X(−t) / (t²−1)^2     mod 3.
These are actual polynomial identities after reduction, not rational-function invariants of unrelated modules. In particular the multiplicity of t=−1 in C_X mod3 is exactly two plus the multiplicity of s=1 in P(s) mod3. This recovers the earlier linking-unit double-root criterion in this fibered zero-cover lane with no disk. It also classifies the full mod-three fiber characteristic polynomials in BOTH arithmetic genus-two linking rows.

## 1. Actual chain filtration

Use the actual connected compact closed orientable fibers and their genuine cyclic threefold covering. Make a finite CW structure on the lower fiber and lift it to the upper one, naming a lift of each cell. The actual lower fiber monodromy has a cellular approximation within its homotopy class. Lift this approximation through the actual upper homotopy; the upper map is homotopic to the true monodromy and satisfies the same deck conjugation, since homotopy lifting preserves its deck-equivariant relation. Thus the finite upper cellular chain complex C_* over F3 consists degreewise of free F3[C3] modules on the actual lower cells. Its induced monodromy is semilinear with respect to c→c⁻¹, and its augmentation is exactly the lower cellular map. The induced maps on ordinary homology are the actual fiber monodromies modulo three.

Write u=c−1, so F3[C3]=F3[u]/(u³). The actual chain differential is F3[C3]-linear, and the actual monodromy preserves the invariant filtration C_*⊃u C_*⊃u² C_*⊃0. On the quotient u^j C_*/u^{j+1} C_* the differential is exactly the lower one after naming the same true cells: every chain coefficient acts by its augmentation modulo u. Also the semilinear twist sends u to c⁻¹−1=−c⁻¹u, hence sends u^j to (−1)^j u^j modulo u^{j+1}. Consequently the actual induced map on that graded chain quotient is (−1)^j times the lower chain monodromy. Thus j=0,2 give ordinary A and j=1 gives its sign twist on H1; H0 and H2 of the lower connected oriented closed fiber each have ordinary action 1 and sign-twisted action −1. This uses no semisimplicity in characteristic three.

For completeness, for a finite chain complex with an endomorphism, the product ∏ det(tI−f|H_i)^{(−1)^i} is multiplicative under short exact sequences of complexes with commuting maps. Indeed their actual long homology exact sequence consists of finite dimensional spaces, and in each term decompose by its incoming image and outgoing quotient, using invariant exact subspaces; determinants in adjacent terms cancel. Equivalently compute the same alternating ratio on chain groups by their cycles and boundaries. Taking the two short exact filtration comparisons with the above actual graded maps proves
                  (t−1)^2 / C_Y(t)
                  = [(t−1)^2/C_X(t)]² [(t+1)^2/C_X(−t)]
over F3(t). Here det(tI+A)=C_X(−t) since dimension 2g is even. Both actual closed oriented fibers have H0=H2=F3 with monodromy1, so the numerator on the left is exact. Rearranging gives the stated genuine polynomial identity, and cancellation of the monic nonzero C_X gives the anti factor version. The degree denominator matches 2(3g−2), as needed.

At t=1, C_X(1)=±1 never vanishes. The multiplicity of t=1 in P(t²) is therefore the multiplicity of t=−1 in C_X minus two. Since characteristic three is odd, the map t↦s=t² is unramified near t=1 and preserves multiplicity. The same equality holds at t=−1. The actual value |P(1)|=k, hence 3∤L iff the root t=−1 has precisely multiplicity two; if 3|L its multiplicity exceeds two. Reciprocity of the exact characteristic P implies multiplicity at s=1 is even, giving even excess.

## 2. Full genuine genus-two necessary roster, no unit assumption

For g=2 use the preceding exact no-disk fourth-root result: F(s)=k+d(s+s⁻¹−2), d=±1, F(−1) has absolute odd square q², and its sign is −d. Hence the entire necessary roster without the 3-unit assumption is:
  (I) d=+1, k=3, q=1, P(s)=s²+s+1;
  (II) d=−1, k=q²−4, q positive odd≥3, P(s)=s²−(k+2)s+1.
Indeed d=+1 requires 0<k<4 and k odd, with k=1 impossible square; d=−1 gives q²=k+4≥5. The monic P relation follows from F=s⁻¹P up to the actual leading sign. This gives the exact two actual anti characteristic choices at genus two; no realization for either is asserted.

In case (I), or case (II) with 3∤q, k≡0 mod3 and P(s)=(s−1)² mod3. The multiplicity equality just proved forces C_X(t)=(t+1)^4 mod3, since its integral degree is four and it is monic. In particular C_X(1)≡1 mod3 forces its actual sign at1 positive (C_X(1)=±1). Thus the normalized classical Alexander top coefficient of K is +1. The exact formula gives C_Y(t)=(t+1)^6(t−1)^2 mod3, as also follows from multiplying by (t²−1)² and cancelling in the domain; note the orientation H1 is rank eight as G=4. In case (I) the integral anti char factor P(t²)=t⁴+t²+1 has only primitive cube/sixth roots, and semisimple rational T on this sector since the roots are distinct; this does not make the actual whole fiber map periodic.

In case (II) with 3|q, k≡2 mod3 and P(s)=(s+1)² mod3. C_X has t=−1 multiplicity two and C_X(1) nonzero. The equation at t=i in F9 shows that C_X(i)C_X(−i)=0 since P(−1)=0 and the denominator does not vanish there. The characteristic C_X has coefficients in F3; the conjugate of i is −i, so both roots occur, and both along with the double root −1 exhaust degree four. Thus
                  C_X(t)=(t+1)²(t²+1), 
                  C_Y(t)=(t+1)²(t²+1)^3  mod3.
Also C_X(1)≡2 mod3 forces actual C_X(1)=−1, and normalized Alexander coefficient top is −1. Writing Δ_K(t)=−(t²+t⁻²)+a(t+t⁻¹)+b, Δ_K(1)=1 gives b=3−2a; the mod3 polynomial forces a≡1 mod3. In particular Δ_K(i)=5−2a is an odd multiple of three, and Δ_K(−1)=1−4a is a multiple of three. The no-disk fibered genus-two 3-unit row therefore has the exact monodromy polynomials above and |L|=2(q²−4)≥10. This is stronger arithmetic necessary data than the linking-unit root count by itself.

For this 3-unit row the genuine integral anti char factor also splits
                  P(t²)=(t²−q t+1)(t²+q t+1).
This follows from q²=k+4; each factor is reciprocal and they are coprime, giving true rational T-invariant subspaces of dimension two by polynomial projection. It does not give a topological splitting of the actual fiber or cap banks.

All hypotheses require the actual compact fiber covering and its actual monodromy; this note supplies neither arbitrary fiberedness, small contact count nor recognition of Q. No inference from actual no-disk ordinary zero filling back to an upper knot polynomial without the genuine disk guard. Independent hostile whole requested.