# R29 — Exact one-slide test for bands avoiding a fixed A system

## What the test decides

Fix a genus-two Heegaard diagram with complete A and B meridian systems, with A boundaries α and B boundaries β. Consider a slide of one B disk over the other using an embedded band whose core avoids α and otherwise misses β except at its feet. There is a finite, exact test for whether some such slide has a primitive output in π₁(A). It is not a test for arbitrary slide sequences, bands crossing α, or sphericity.

Cut along α. On the four-holed sphere, retain the actual components obtained by cutting along β, their oriented β banks, and the raw cyclic crossing words at each bank's foot. Include both banks of a closed β component when applicable. For each pair of banks of distinct β curves in the same component, connect the two feet by a simple PL path in its interior. Such a path exists in a connected surface component; one can simplify a triangulated path while keeping its endpoints. A small band neighborhood then realizes the slide. Conversely every permitted core has both feet on a pair of these cofacial banks. Moving a foot along its open segment leaves its crossing-word phase unchanged.

Take a basepoint in the A cut ball and choose stems to the two feet in that ball. The joining path transports these based phases without inserting a word: all paths between the same endpoints in the ball are homotopic rel endpoints there. This does not assert that distinct routes are isotopic in the cut *surface*. The regular-neighborhood pair of pants determines the signs: its two old parallel boundaries occupy the banks opposite the attachments. They induce the same orientation signs for matching banks and opposite signs otherwise. The new boundary consequently reads the product with the corresponding relative sign, up to conjugacy, cyclic rotation, or inversion. Test this cyclic word for primitivity; for example, Whitehead descent on cyclically reduced length terminates at length 1 exactly in the primitive case. Neither just the face ID nor an arbitrary representative of the conjugacy class may replace the anchored phase.

For an actual output B-meridian boundary that is primitive in π₁(A), the handlebody primitive-loop theorem gives an A disk meeting it once. This need not be either of the two fixed A disks. See the primitive-loop equivalence in [Cho–Koda–Lee, §3](https://arxiv.org/abs/1812.10241) and [Gordon's handle-addition results](https://doi.org/10.1016/0166-8641(87)90093-9).

## Trivial group, no one-slide solution

Build a pair of punctured tori as in R28. Left slopes (2,1),(5,2) and right slopes (−3,1),(−7,2) give determinants −1,+1 and reverse cyclic pin gluing. The corresponding B words, based near the neck, are a²B³ and a⁵B⁷, with B=b⁻¹. The determinant of their exponent columns is 1, so β is a cut system by the independence argument of R28. In the resulting presentation a²=b³ and a⁵=b⁷ imply a=a⁵(a²)⁻²=b⁷(b³)⁻²=b, hence a=b=1 without sphere recognition.

Cut at x=1/2 on each torus. For a slope with absolute longitudinal coefficient m and meridional coefficient k, the ordered crossing parameters are (2j+1)/(2m), with transverse coordinate k(2j+1)/(2m) modulo 1. Continuing around each β identifies the successive oriented edges. At each spot sort the transverse coordinates, with opposite orders at the paired spots, then walk the rotation after crossing each twin. This yields 4 vertices, 17 edges, and 15 disk faces after capping the spots: the connected rotation graph has Euler characteristic 4−17+15=2, consistent with the spherical surface obtained by capping the four-holed sphere. Equivalently the disk faces were independently counted by cutting the capped torus parallelograms and matching the neck pieces.

The 14 different-colour bank pairs yield these cyclic words up to orientation:

| Relative sign | Count | Word |
| --- | ---: | --- |
| Subtract | 12 | a³B⁴ |
| Add | 2 | a⁷B¹⁰ |

Neither word is primitive: killing a^pB^q with p,q≥2 gives a quotient onto the noncyclic C_p*C_q. But the successive actual subtraction slides in the alternating neck configuration (R21) have words a³B⁴ and then aB. The bands can be kept in the narrow neck collar disjoint from α. Thus one slide of the specified type is impossible, while two suffice. This is not a lower bound for moves of a different type.

## Positive controls outside sphere or seam hypotheses

In the order-four group diagram of R28 with its original A markings, take the cross-strip band at left x=1/4, before either left meridian crossing and entirely away from the right meridian. Its actual based phases and opposite banks give cyclic aB³, which is primitive. Neither input word is primitive, and the ambient manifold does not have trivial H₁.

The gate can also succeed where the fixed A seam scan fails. In R20, take its actual subtractive band in a narrow α-free neck collar. Enclose it and its attachment feet in a small disk disjoint from α. Isotope the far A-disk meridian from the R25 construction off that disk; an embedded curve can be isotoped off an embedded disk, without changing intersection numbers of isotopy classes. Choose the twist supported away from the disk. The identical band remains legal in the image diagram and its output is the twist image of the old primitive boundary. A meridian twist of A acts trivially on π₁(A), while the R25 intersection estimate still rules out every qualifying fixed-system seam. This control uses the existing far-meridian construction, not a numerical search for that curve.

## Replay and limits

Run `node experiments/check_r29_cofacial_bands.mjs` for the rotation-and-phase replay of the specified 17-edge diagram. It does not implement a general parser, Whitehead's algorithm, or a PL formalization. The existence of an effective band in general, or of a uniformly bounded sequence, has not been proved.
