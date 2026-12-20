# R32 — A simply connected marked diagram requiring three narrow B slides

**Result.** For the single marked genus-two input below and the R30 fixed-A model, the exact minimum depth to a displayed primitive B boundary is three. The computer checks depth at most two; one explicit embedded tape supplies the upper bound. No family-wide or unrestricted minimum is inferred.

## Input and actual topology
The left punctured-torus slopes are (2,1),(7,3), the right slopes (−3,1),(−10,3). Their respective determinants are −1,+1, allowing the four cap pins to be glued in opposite oriented orders, as in R28/R29. Fix the two A meridians at x=1/2 in the respective tori. The resulting β words are a²B³ and a⁷B¹⁰, where B=b⁻¹. Their exponent columns have determinant +1, so the two independent disjoint curves form a B cut system. The group is trivial: a²=b³ and a⁷=b¹⁰ imply a=a⁷(a²)⁻³=b¹⁰(b³)⁻³=b, then a²=a³. This uses neither sphere recognition nor the desired slide.

## Lower bound by exact finite replay
Run `node experiments/check_r32_depth_three.mjs`. Rotations are generated from the slopes as in R29, not supplied as an answer. The initial chart has 22 edges and 20 faces. The same signed ribbon update as R31 generates 28 directed first tapes and 1,512 directed two-step tapes. Every visited state passes paired-spot order reversal, edge and crossing involutions, reconstruction of exactly two B routes, connectivity of the four capped spots, and spherical Euler characteristic. Since each update is the narrow slide in an actual current disk face, the connected capped charts remain cellular; no face-class representatives are omitted in these visited charts. The counts are tapes, not unique diagrams.

All resulting words, including both original words and both slots at each visited state, belong to ten cyclic/inverse classes. Eight are two-block words a^(−p)b^q with (p,q) in {(2,3),(3,4),(5,7),(7,10),(9,13),(11,16),(12,17),(16,23)}. Killing any such word admits a quotient onto the noncyclic free product C_p*C_q. The two mixed words are:

- a⁻⁵b⁻³a⁻⁵b¹⁰a⁻²b¹⁰, appearing in 24 depth-two slots;
- a⁻⁷b³a⁻⁷b⁷a²b⁷, appearing in 40 depth-two slots.

Map a to a reflection s and b to a rotation r. The first becomes r²³, the second r¹¹. Thus the respective quotients map onto nonabelian dihedral groups of orders 46 and 22. Killing a primitive word of a rank-two free group would yield an infinite cyclic group, excluding all of these words. The replay independently verifies finite noncommuting permutation witnesses for the mixed words and cross-checks with Whitehead descent. It does not depend on an untested prediction of the Word/PL correspondence.

## Three actual slides
One certificate uses source foot 0 each time, with targets 21,17,13, on the successive rederived disk faces [0,21], [0,45,17,20], [0,55,13,16]. The three minus operations give cyclic words a⁵B⁷, a³B⁴, aB respectively, and raise the total raw edge counts 22→27→32→37. The final word is primitive by Nielsen, without moving the actual β across an A curve to get that shorter drawing.

The left torus strip 1/2≤x≤3/2 gives explicit band paths. Its source is the east-oriented y=x/2. The three successive old target banks, oriented west, lie on y=3x/7+j/7 for j=1,2,3, respectively. Their heights at x=1 are 4/7, 5/7, 6/7. Use vertical narrow bands centered at x=1, with successive horizontal half-widths .01, .005, .0025 and parallel-source offsets .001, .0005, .00025. At each slide, cut the target and source copy across the short intervals at that width and reconnect the two corresponding ends. Earlier connectors lie outside the next narrower band; earlier copies have been cut away across the earlier wider opening, so the central corridor extends to the next bank. Everything occurs away from the α lines and the cap. Each step copies the source's five α pins without cancelling raw pins. This coordinate certificate realizes the three local chart updates.

The conclusion rules out a uniform depth-two shortcut in the specified model; it does not give an unbounded family of minimal depths or exclude other kinds of moves.
