# R40 — Fibonacci bounds for unrestricted ordinary slides

Let D_m be the signed-slope diagrams of R34, with original B boundary words x=a²B³ and y=a^(2m+1)B^(3m+1) in the rank-two free group of the A handlebody. Ordinary B slides may cross the A meridians arbitrarily. Bands must still be genuine ordinary one-copy slides; no stabilizations or other changes of splitting are included. Write F_0=0 and F_1=F_2=1.

**Theorem.** If d ordinary B slides expose a primitive meridian, then F_(d+1)≥m. If the primitive has abelianization ±[x], the stronger necessary bound is F_(d+1)≥2m+1. This gives a logarithmic lower bound growing with m. The actual m-slide upper path is in R34; equality with the lower bound persists for m=2,3,4, but is not established in general.

## Conjugate-factor counts

Put P=2m+1 and Q=3m+1. Work in the quotient C_P*C_Q with a^P=B^Q=1. Rewrite its factor generators as C=a² and D=B³, possible because P is odd and Q is prime to 3. The old words map to CD and 1. A slide replaces one word by a product of one conjugate of an oriented copy of each current word. If they have expressions using k_1,k_2 conjugates of CD or its inverse, the new pair is therefore expressible with counts (k_1,k_1+k_2) or (k_1+k_2,k_2). This bounds raw expression length, without minimizing conjugators or assuming they can be realized. From (1,0), the sorted counts after d steps are componentwise at most (F_(d+1),F_d).

Track the same expressions before passing to the quotient, counting conjugates of x and forgetting conjugates of y for this purpose. Write u=[x]=(2,3) and v=[y]=(2m+1,3m+1); their determinant is −1. A current word with vector c u+e v has signed x count c in this expanded expression, so |c|≤F_(d+1) as well.

## An alternating word needs a singleton region

Suppose an alternating cyclic word in C and D equals a product of n conjugates of (CD)^±. Use the equality to map a disk with n holes to the two cyclic presentation complexes joined by an interval, with that outer word or its inverse and the n signed inner CD words. To construct the map, draw arcs from the outside to the holes, use the conjugators on the arcs and fill a disk after cutting along them. Make the map PL with its boundary syllable paths fixed. The level of the bridge coordinate away from vertex values is a union of properly embedded arcs and circles. Each component of the cut surface maps to one factor after retracting its half-bridge; the cut arcs are constant there. The oriented exponents from the original boundary syllables in one such region must sum to zero in that cyclic factor.

Place one marked point in every outer syllable. Group the points by component of the cut surface. Each block has one colour, C or D. The partition is noncrossing: two interleaving pairs in distinct components could be joined by proper arcs in those components; capping the inner holes would give disjoint chords with alternating endpoints in a disk. An alternating monochromatic noncrossing partition has a singleton. Indeed, otherwise take two pins in one block whose directed outer gap contains the fewest intervening pins among all same-block pairs. It contains a pin of the opposite colour. All the mates of that middle pin must lie inside the gap or they would interleave with the two endpoints. Two such mates in the same block then give a strictly shorter gap. Therefore there is a factor region containing exactly one outer syllable. That syllable's absolute distance from zero modulo the order of its factor is at most n, because it is balanced by at most n inner contributions, each ±1.

## The lower bound for any primitive output

Set w=aB and p=w²B, a Nielsen basis. In the generators C,D the three syllables used by positive words in p,w are
$$
 a=C^{m+1},\qquad B=D^{-m},\qquad B^2=D^{m+1}.
$$
They all have residue distance at least m. Every positive word in p,w is fully alternating cyclically after expansion: each positive block starts in the C factor and ends in the D factor.

Suppose F_(d+1)<m. Orient a purported primitive with e>0 if e≠0. In the basis (p,w) its exponent counts are (c+me,e), both positive since |c|≤F_(d+1)<m. Coprime positive counts admit a positive primitive representative: run Euclid by subtraction and invert the steps by positive Nielsen substitutions; the equal-count base case is (1,1), represented by pw. The oriented primitive class is unique by its exponent vector in rank two (see R37). If e=0, primitivity instead forces c=±1 and the representative is p or its inverse. Thus every outer syllable of the representative, up to inversion, has residue distance at least m. The singleton argument with n≤F_(d+1)<m is a contradiction. This proves the general bound.

The quotient threshold m cannot be improved uniformly over positive primitive outputs by requiring more conjugates in the quotient alone: q(w)=C^(m+1)D^(−m) has conjugate-factor length exactly m. Its two outer syllables force the lower count by the singleton argument. Replace each of the m occurrences of D⁻¹ by C, one at a time. Each replacement changes the word by a conjugate of (CD)⁻¹, and the result is C^P=1. Telescoping proves the upper count. This is an upper bound for factor expressions, not a sequence of embedded slides.

## The exact quotient norm of the restored short primitive

The primitive of vector +[x] is p, whose image is
$$
 C^{m+1}D^{-m}C^{m+1}D^{m+1}.
$$
Suppose it has an expression using n≤2m conjugates of (CD)^±. Their signed count is 1 modulo Q, by abelianizing in the D factor. Since the count lies between −2m and 2m, it is exactly 1, hence n is odd and n≤2m−1. If the two outer C syllables were in different regions, each would require at least m inner C contributions. If the two D syllables were in different regions, their required inner counts would sum to at least m+(m+1). Both are impossible in this range. Thus both pairs are joined in their respective distinct regions, contradicting the alternating order on the outer boundary. This proves n≥2m+1.

For the matching quotient upper bound replace all 2m+1 occurrences of D^± in the displayed expression by C^∓. An elementary replacement changes the word by a conjugate of CD or its inverse (DC is a cyclic conjugate of CD). The remaining power is C^P=1. Telescoping gives the factor count 2m+1, so the quotient norm is exactly that number. The inverse has the same norm. The slide expansion then implies F_(d+1)≥2m+1 for the restored exponent vector.

Both lower-bound arguments were checked independently through the planar factor-region construction and the count recurrence. The quotient norm upper bounds do not supply real bands, and no Lean formalization of the planar argument is claimed.
