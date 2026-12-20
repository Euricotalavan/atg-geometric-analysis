# R36 — A transverse crossing budget for a single band

For the marked signed-slope family (D_m) of R34, let an ordinary B slide use one embedded PL band between the original B curves. Its core can now cross the fixed A meridian boundaries transversely, but otherwise avoids the B curves except at its feet. Let r count these core crossings, without geometrically modifying the input. If the new B boundary is primitive, then r≥max(2,2m−4) for every m≥2. For an additive band the stronger bound r≥2m holds. These are lower bounds, not existence of a band at the bound.

## Transport is part of the based word

Root the original B words at the actual two band feet. Their cyclic classes are S=a²B³ and T=a^(2m+1)B^(3m+1), with B=b⁻¹. Choose paths from a common basepoint to each foot through the cut A ball. Along the band core, the sequence of signed crosses of A gives a raw word t of length r; the paths in the cut ball add no letters. The regular-neighborhood pair of pants gives a cyclic product of the form x t y^ε t⁻¹, where x,y are the actual rooted phases of S,T (after interchanging their roles if needed), and ε=+1 or −1 is the relative band sign. A conjugacy or inversion does not change the conclusion. Individual arbitrary rooted phases and arbitrary words t need not be geometrically realizable; using that larger set only makes a nonexistence proof stronger.

## Run bound from the transport word

Each cyclic original word has two changes of signed letter, hence at most two changes in any rooted version. For r≥1 the two transports contribute at most 2(r−1) internal changes, and there are at most four joins. Thus the raw cyclic product has at most 6+2r changes. At r=0 the same bound holds with just two joins. Free or cyclic reduction cannot increase the number of changes.

In the subtractive case the absolute exponent column is (2m−1,3m−2), and in the additive case (2m+3,3m+4). For a primitive cyclic word with these exponents the smaller count is the number of isolated minority letters, so the cyclic run count is twice that number by the Osborne–Zieschang description (see R35). The necessary inequalities give r≥2m−4 and r≥2m respectively. This already rules out r=1 for m≥3.

## The borderline parameter m=2

For a subtractive band with exactly one α hit, the transport is one of a,a⁻¹,B,B⁻¹. The script `node experiments/check_r36_one_crossing_words.mjs` tests all 5×12×4=240 rooted word choices modulo cyclic reduction. The exponent column is (3,4), and the signed Christoffel class that could be primitive has cyclic length 7 and representative aBaBaBB. All 28 length-seven candidates are instead in the cyclic/inverse class of a³B⁴, which is nonprimitive by the free-product quotient C₃*C₄. The other lengths are 11,13,15,17,19. The additive sign is already excluded by r≥2m. The fixed-system r=0 case is R34. This proves the claimed bound without having to assert that any of the arbitrary phases in the finite script are legal band feet.

The obstruction concerns one slide of the original family. It says neither that a band can be found at the lower bound nor that a sequence allowing crossing bands has the same minimum as the fixed-system sequences.
