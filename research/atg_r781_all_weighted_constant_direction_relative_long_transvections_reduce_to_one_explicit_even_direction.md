# All weighted constant-direction relative long transvections reduce to one explicit even direction

This is an exact reduction of the missing long-transvection class, not a proof of whole weighted group generation or of the remaining direction's actual realization. Use the already established exact actual lower words in
research/atg_r781_actual_weighted_four-plus-four_words_realize_all_unramified_relative_transvections_with_a_coprime_mixed_constant_direction.md @13:10:49.738787Z9108B.
Their hypotheses and notation are the true weighted 4+4 anti-invariant Ω=J⊕D J, A=Z[x], D=x+2, P=diag(1,1,1,D). For constant integral v=(a,b,c,d) and f∈A write T(v,f)=P⁻¹τ_v^{J4}(D f)P=τ_{(Da,Db,Dc,d)}^Ω(f/D). These are integral actual-interface isometries. We already have real words for every T(v,f) if d=0 or gcd(a,b,d)=1.

The new statement: IF there are genuine lower words realizing T(v*,f) for every f∈A, where the SINGLE constant vector v*=(0,0,1,2), then there are genuine lower words realizing T(v,f) for EVERY constant integral v and every f∈A. In fact one may replace that hypothesis by availability of the corresponding abstract residual transvections as additional generators: every T(v,f) is a finite product of the previously genuine words and such residual transvections. This is a reduction of the exact relative long-transvection obstacle to one direction with arbitrary polynomial coefficient. Short-root generation and physical finite source marking remain logically separate. No claim that the residual generator is unavailable or available by another method.

## 1. Orthogonal split identity

For any two constant integral v₁,v₂ with standard J₄ pairing zero, their normalized weighted z_i=D P⁻¹v_i have Ω pairing zero as well. The genuine matrix identity on this isotropic span is

         T(v₁+v₂,f)=T(v₁,f)^2 T(v₂,f)^2 T(v₁−v₂,−f).

Indeed the three increments have pairwise-zero products, and expansion of the square of z₁−z₂ shows exactly the desired positive cross terms. This requires no division by 2 and applies to integral transvections even when their common scalar is represented f/D in weighted coordinates. Also T(kv,f)=T(v,k² f), and T(−v,f)=T(v,f). Thus we may assume v primitive and d≥0, while using the identity on possibly nonprimitive intermediate vectors; taking out their integer content cannot increase |d|.

## 2. Strict integer induction when 1<m<d

Write U=(a,b) and m=gcd(a,b,d)>0, assume d>0. If m=1 or d=0 the prior actual theorem already applies. For 1<m<d, seek a decomposition v=v₁+v₂ with v₁=(U₁,C₁,m), v₂=(U−U₁,c−C₁,d−m), using the ordinary A block alternating form ω. The standard pairing condition v₁⊥v is
                 ω(U₁,U)+C₁ d−m c=0,
or equivalently
                 ω(U₁,U/m)+C₁(d/m)=c.
Since gcd(a/m,b/m,d/m)=1, this is an ordinary integer Bezout equation admitting a constant integer solution U₁,C₁. Then v₁⊥v₂ automatically. All THREE directions v₁,v₂,v₁−v₂ have absolute last coordinate strictly less than d: respectively m,d−m,|2m−d|. Induction on d and the exact identity in §1 therefore realize T(v,f) from smaller-d families whenever the single residual hypothesis is allowed. No coprime assumption on any of these new directions is needed because the induction applies to every vector (and nonprimitive vectors may have their content taken out).

## 3. The case m=d>2 reduces to §2 at the same d

Now U=d U' is divisible by d. Choose U₁=(1,0), C₁=−ω(U₁,U'), and let v₁=(U₁,C₁,0); set v₂=v−v₁. The standard pairing v₁⊥v is zero by its exact formula. Thus v₁⊥v₂. The actual T(v₁,f) is covered by last coordinate zero; v₂ has last coordinate d and gcd of its A components with d equal to one (its first A component is d a'−1), so T(v₂,f) is actual by the coprime theorem. The difference v₁−v₂ has last coordinate −d and A part (2−d a',−d b'). Its gcd with d is exactly gcd(2,d). For d odd it is one, hence actual. For d even and d>2 this gcd is 2 strictly less than d; therefore the exact §2 argument with the same positive |d| applies, with its three strictly smaller-d subdirections already handled by induction. Applying the exact §1 identity gives the result in either case. This uses a lexicographic induction in d with the m<d case completed before m=d at a fixed d, not a circular recurrence.

## 4. The sole d=2 exceptional primitive direction

The remaining case m=d=2 has U even. Since v is primitive, c is odd. In standard coordinates v=(2U',c,2). The following actual weighted word is integral after conjugation by P, so it gives genuine conjugation of T:
apply M_{p,e_v}(1), the actual mixed shear of the preceding exact theorem, with p=U' (choose its sign depending on Ω pairing orientation) and e_v the first weighted B basis direction. On z=(D U,D c,2), its A increment is ±2D p, and its weighted first B increment is Ω(z,p)=D ω(U,p)=0 because p is proportional to U. It fixes the last coordinate 2. Choose the sign so the A increment eliminates D U exactly. Thus the normalized vector becomes (0,0,D c,2). Next apply the genuine B diagonal shear whose upper coefficient is D(1−c)/2; this is an integral polynomial coefficient because c odd. It changes the normalized first B coordinate by 2 D(1−c)/2, making it D, keeping the last entry 2. Thus an ACTUAL weighted isometry carries the normalized z to (0,0,D,2), precisely the normalized direction of v*. Pairing preservation means conjugation carries the corresponding T(v,f) to T(v*,f) with the very same f. No unweighted forbidden opposite-root base conjugation has been assumed. Consequently every exceptional primitive direction at d=2 is covered by that single explicit residual family.

This completes the integer induction. It is genuinely finite for any particular v and any polynomial f. The apparently nonunit weighted denominator causes no issue because the actual matrix identity and all base/partial-root formulas are integral.

## 5. Limit

The prior unweighted Kopeiko elementary-generation theorem is not a weighted orbit theorem. This reduction handles relative LONG transvections along constant standard directions; even if the last residual family is realized, one must still implement the required short-root conjugates or give an exact factorization into these long transvections and the already actual mixed moves, and compare the correct relative parabolic. Nothing here claims that additional step or an arbitrary marked cap. Independent hostile WHOLE requested on the strict d induction, the exact no-division split identity, and actual mixed elimination of the exceptional even A block.