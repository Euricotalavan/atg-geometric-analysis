# Standalone physical strict signed page-transfer count and noncollision word roster without earlier recognition dependencies

This is a self-contained count lemma for the actual central-free pure three-strand alternating braid word in the true signed page transfer. It deliberately uses only the genuine normalized two-state colored matrices and the true rank torsion span/monicity input stated explicitly below. It does NOT import the old separated-weight recognition theorem, coherent-noncancel recognition, or any of their arithmetic cases. It is a portable replacement proof of the exact strict physical count and necessary finite roster used in the R804 equal-inner-linking classification, not a new general recognition claim.

Supply a genuine pure central-free alternating pseudo-Anosov word U^{m1}L^{n1}...U^{mk}L^{nk}, all exponents positive, U=σ1, L=σ2⁻¹. The three actual physical colors are a,b,−c, with 0<c<min(a,b). These are the actual inner meridian weights of an original strict balanced four-cuff page character with actual outer weight −d_w, d_w=a+b−c. Put S=a+b. The actual normalized two-state matrices for each selected outer color w are U_w=[[-t^w,1],[0,1]], L_w=[[1,0],[1,−t^(−w)]], exactly the physical Fox/page transfer matrices used in the independently checked rank torsion theorem. Its actual torsion polynomial is F=det(I−t^xM), with genuine endpoint coefficients of absolute value one and span(F)≤2S (the actual rank core's genus bound plus the three physical cap degrees yields this input). These are SUPPLIED actual analytic hypotheses; no rank forcing is asserted here.

Then either:
- Both trace extremes do not simultaneously cancel the two explicit units: the actual word has k≤3, and for k=3 its literal six elementary letters are all unit, so it is (UL)^3 and the true span reaches exactly 2S.
- Both trace extremes do cancel. Assume no minimal return-switch gap collision, ensured in particular by a≠2c and b≠2c. Then k≤3; if k=3, its actual word belongs to the exact full 75-state necessary physical roster archived earlier (with all 18 reflection states RETAINED). No k≤2 recognition arithmetic is invoked. None of the 75 has all three pair-linking numbers equal nonzero; precisely nine have all three zero, three length6 and six length10 with the exact extreme register archived below.

## 1. Real physical groups and exact signed table

The negative color V of actual weight −c, whenever selected from its outer position, enters middle; the very next generator always moves it back to an outer. Thus the actual word cyclically groups into its real returns P_w=U_V U_w, Q_w=L_V L_w; switches S_w=U_V L_w,T_w=L_V U_w; and positive-only singles U_w,L_w, with w the literal selected positive color a or b, not an arbitrary independently placed variable. The physical negative-color outer sides are P:left→left, S:left→right, Q:right→right, T:right→left. Consequently #S=#T. Put N_ret=#P+#Q, N_sw=#S+#T, N0=#positive singles, and N_a,N_b actual selected counts of those positive colors. Pure permutation makes total elementary length even, so both N_sw and N0 even. Actual group counts give N_a+N_b=N_ret+N_sw+N0. Each color must be selected at least once, because an entirely stationary outer color would leave only the other two braiding and the actual sphere class reducible.

Write Z=−t^w,V=−t^(−c), e=w−c>0. Literal multiplication of the actual elementary matrices gives the exact group matrices in the order P,L,S,Q,U,T:
   [[ZV,1+V],[0,1]], [[1,0],[1,Z⁻¹]], [[1+V,Z⁻¹],[1,Z⁻¹]],
   [[1,0],[1+V⁻¹,(ZV)⁻¹]], [[Z,1],[0,1]], [[Z,1],[Z,1+V⁻¹]].
In the top (state0) diagonal use exponents e,0,0,0,w,w as baseline, with signs +,+,+,+,−,− respectively. In bottom (state1) diagonal use exponents 0,−w,−w,−e,0,0 as baseline, with signs +,−,−,+,+,+. The TOP relative-loss exponent table, entries (00,01,10,11), is:
 P: 0,{e,w},∅,e
 L: 0,∅,0,w
 S: {0,c},w,0,w
 Q: 0,∅,{0,−c},e
 U: 0,w,∅,w
 T: 0,w,0,{w,e}.
The needed signs relative top baseline are: all listed 00 baseline +; S alternate c negative; P01 e positive,w negative; all other nonempty starts01 (costw) negative; ordinary exits10 cost0 positive, Q negative exit −c has negative sign; intermediate11 costs e positive, w negative. This is verified directly from the six matrices above. Bottom table is exactly the exchange U↔L,P↔Q,S↔T, top↔bottom with exponent negation, hence identical relative sign statements.

Every traced mixed-state excursion starting top, traveling bottom, returning top has strictly positive loss. Its start costs e or w; all interim costs positive. The only negative exit is Q at cost −c. If the excursion started P (negative color left), it must visit a genuine S in bottom state before that Q (negative color right), paying w'>c as a positive interior loss. Therefore net > starting e, even after negative exit. All other starts cost w>c and thus their net positive even with −c exit. The all-bottom alternative to all-top costs strictly positive as well: its difference is the sum of baseline spreads below, with actual positive selected colors and nonzero e. Same reasoning applies from bottom. Same-state alternates cost c>0. Therefore the true maximum W_+ and minimum −W_- of the actual trace are UNIQUE baseline paths, and their coefficients each ±1. Their signs agree because #S=#T and N0 even. Direct baseline sum yields
     Tspan=W_++W_- = e_a N_a+e_b N_b+c(N0+N_sw),
where e_a=a−c,e_b=b−c. This follows group-by-group: each return contributes e_w, each switch contributes w, each positive-only single w, exactly the stated formula. The actual determinant monomial has exponent W_+−W_-: compare each group determinant to top-minus-bottom baseline, switch corrections are ±c and cancel since #S=#T. Its actual sign is + by purity. Thus the shifted trace extremes l=x−W_-, h=x+W_+ pair with explicit unit exponents 0,l+h. If one extreme coincides with one explicit unit, both do; their equal coefficient signs either add to magnitude2 (violates actual F monicity) or both cancel. If no simultaneous endpoint cancellation, span(F)≥Tspan, including the exterior-unit case. No phase or coherence assumption.

## 2. Exact first loss in noncollision canceled case

If switches occur, the same-state alternate at any S on top or T on bottom has cost c and negative sign. For each actual return partner w, there are adjacent mixed excursions of cost e_w on both ends: in a maximal P_w run choose its last P and immediately exit at next L/S (top), or bottom start at preceding L/T of selected color w then exit at first P; the Q version is reflected. These are the actual consecutive return runs of constant color, since a return leaves the physical tuple unchanged, and a preceding/following non-return group must be one of the stated adjacent generators.

Let δ=min(c,all ACTUALLY PRESENT return costs e_w), with δ=c if switches only. Every mixed excursion has loss≥δ. Without negative exit this is immediate from start and intermediate losses. With negative Q exit, a start P_w requires distinct interior S costing w'>c, so net STRICTLY exceeds its start e_w. For another start of cost w, if Q partner is same positive color w, net≥e_w; if it is different w', then the first Q of its run has a preceding U/S selecting that actual middle positive w'. That group is a distinct interior group (cannot be the initial start of different color), adding cost w'>c, hence net>w>c. This gives all cases, and bottom is reflected.

If δ=c and no ACTUALLY PRESENT return cost equals c, all mixed paths cost strictly more (starts e_w>c or w>c and same-color negative exit leaves e_w>c); only same-state switch alternates achieve δ, all negative. If δ=e_w<c, the only mixed paths achieving δ either start P at cost e_w and exit ordinary cost0, or start at cost w and take same-color negative Q exit −c, with no other positive intermediate cost. Their signs all positive (first type two positive changes, second type two negative changes), so no cancellation at the nearest gap. Same-state switch alternates cost larger c. Thus with no minimum tie between c and a returned e_w, a genuine actual next coefficient survives on each end, at loss δ. If they tie, we make NO such assertion.

If no switches, V remains one side; mirror so left if necessary. The word is actual P returns and L positive-only singles. The nearest gaps at both ends are δ=min actual e_w. On top an excursion starts P, lasts least when last P of its run and exits immediately at next L; all such signs positive. On bottom an excursion starts at L and exits at P, even with negative exit it must include the last L before that P, of precisely that P partner's weight by physical color transport. Net cost≥e_w, with equality only at adjacent last L/first P and negative exit, signs both negative. Other changes add positive costs. Thus both next coefficients survive also in this no-switch case. As above all extrema pair with the explicit units, so simultaneous endpoint cancellation entails
          span F ≥ Tspan−2δ.
If the two candidate next endpoints meet, the same inequality is trivial; when distinct they are actual surviving endpoints. No numerical truncation.

## 3. Genuine run inequalities and noncancel count

For any actual color i, let N_i count its selected encounters (outer→middle→outer excursions), and R_i count its switches. Of the cyclic 2k constant-generator runs, let I mark those actually involving i and J those not. No two unmarked runs are successive: an unmarked run leaves i on the untouched outer position, and the next opposite generator necessarily involves it. Each actual return marks at most one run and switch two, so I≤N_i+R_i. Distinct switches use distinct marked-marked boundaries, whose total count is I−J since no unmarked-unmarked boundary. Thus I−J≥R_i and
      2k=I+J≤2N_i+R_i≤3N_i.
For negative V, between successive actual V excursions their touching generator signs agree (its resulting outer side fixes the next entering generator). Generator changes arise only inside an actual switch (one) or at a boundary involving a positive-only single (at most two per single). Therefore
      k≤N0+N_sw/2≤N0+N_sw.
These are true physical permutation/run counts, independent of weight phase.

If endpoints not canceled, then Tspan≤span F≤2S. With these inequalities
      Tspan≥(2/3)k(e_a+e_b)+ck=k(2S−c)/3,
so k≤6S/(2S−c)<4 (strict c<S/2), thus k≤3. If k3 then N_a,N_b≥2 and even N0+N_sw≥4. Consequently
      Tspan−2S=(N_a−2)e_a+(N_b−2)e_b+c(N0+N_sw−4)≥0.
Equality required, so N_a=N_b=2,N0+N_sw=4,Nret=0. Since V must participate, N_sw>0; N_sw4,N0=0 violates k≤N0+N_sw/2. Hence N0=N_sw=2 and six total real elementary letters. Six positive runs force all lengths one. Actual span F=Tspan=2S.

## 4. Genuine canceled noncollision count and necessary length roster

From §2 and actual rank span≤2S,
   (N_a−2)e_a+(N_b−2)e_b+c(N0+N_sw−4)≤2δ.                 (★)
If k≥5 then N_a,N_b≥4,N0+N_sw≥6. If returns present one returned positive w gives its term≥2e_w≥2δ with other positive terms; if none, δ=c and c term≥2δ with others positive. Impossible.

If k4 then N_a,N_b≥3. With switches and N0+N_sw≥6, c term≥2δ alone, impossible. Without switches, if N0≥6 and only one return partner w, each of the k4 runs on V's side has a return, so N_w≥4 and already its term≥2δ. If both returned, e_a+e_b≥2δ and c term positive. Hence all k4 cases require N0+N_sw=4. By k≤N0+N_sw/2 this forces N_sw0,N0=4. But then return-only V has at least four real returns. If both partners, (★) with N_a,N_b≥3 and both e≥δ forces N_a=N_b=3, hence Nret=N_a+N_b−4=2, contradiction. If one partner its N_w≥4 again contradicts since the other term positive. Thus k≤3.

If k3 with switches, N_a,N_b≥2. If N0+N_sw even≥6, c term≥2δ alone; equality would force N_a=N_b=2, impossible by N_a+N_b≥N0+N_sw. Thus N0+N_sw=4, and k≤N0+N_sw/2 gives N0=N_sw=2. If no returns, elementary length6. If both partners returned, (★) gives N_a+N_b≤6, so Nret≤2 and total length≤10. If only one partner w returned, N_w≤4, hence Nret≤4, N_a+N_b≤8 and N_V≤6, total length≤14. If k3 with no switches, V stays one outer side, so all three runs on its generator side have a return, Nret≥3; opposite positive-only runs give even N0≥4. If both partners returned, total positive selected counts≥7, their excess term ≥3δ, impossible. If one partner only, each opposite run must have even length (an odd one changes the middle color, requiring the other actual return partner next); thus N0≥6 and the selected count of the sole returned partner from positive-only runs at least3. With at least3 returns, its total N_w≥6 contradicts (★). Therefore k3 necessarily has switches and the stated necessary length bound.

## 5. Exact finite physical register without an old recognition dependency

For k3 enumerate actual run vector six positive integers sum≤14, actual negative color position among three, pure actual tip permutation, real grouped counts N0=N_sw=2,N_a,N_b≥2. Record all actual selected counts N_i and actual V-return partner counts R_i. From (★), for return partners e_i≥δ, necessarily Σ_{R_i>0}(N_i−2)≤2, with equality requiring every nonreturn positive count=2. This is necessary only. Retain every row satisfying these literal rules; record genuine pair linking vector directly from actual elementary signed crossings, Wplus/Wminus actual coefficient vector from group table, and the previous literal even-centered reflection flag (do not remove any flagged row). The exact old independent enumeration files implement these precise rules:
 poincare-r03-r800-seat3-strict-noncollision-three-block-A.js @22:19:04.578020Z1356B,
 poincare-r03-r800-seat3-strict-noncollision-three-block-B.js @22:19:06.542657Z1214B,
 poincare-r03-r800-seat3-strict-noncollision-three-block-raw.json @22:19:09.106795Z4843B.
Both Function(src)() literal JSON.stringify match author and R804 fresh exact peer replays. All75 rows retained. Inspect actual pair links row[4]: precisely nine all-equal, all literally zero; no equal nonzero. Exact filtered nine literal
 poincare-r03-r804-seat3-strict-noncollision-uniform-zero-raw.json @00:02:25.714966Z577B.
The three length6 rows have Wplus=Wminus=a+b; six length10 rows have Wplus=Wminus=2w+w'−c=(a+b)+(w−c)>a+b, w the returned positive color and w' the other. This is immediate from their literal coefficient vectors on the physical selected colors. Both fresh A/B exact. No assumption any retained word realizes its cap or rank geometry; no prior reflection or Borromean recognition theorem is used in this count lemma.

This proves exactly the standalone counts as stated directly from the true normalized matrices and supplied actual rank span/monicity. It does not need earlier separated-small-weight, coherent noncancel, six-type cap arithmetic or other recognition conclusions. Actual zero/equal-linking classification uses this count with its own independently provided rank and source-marking setup, plus its literal linking or cap argument.
