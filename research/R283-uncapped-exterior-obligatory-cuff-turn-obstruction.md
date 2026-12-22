# The original winding-three filling forces a nonperipheral marked turn in an actual exterior side

Use the [actual triangular-cuff torus decomposition](R234-hexagon-conjugacy-actual-exterior-torus-and-two-hit-disk.md), §§1–3. Thus \(M=E\cup W\), \(W\) is the genuine solid torus with circumference slope of winding three, and \(E=A_C\cup_C B_C\) is the actual exterior, where the positive-genus, two-cuff surface \(C\) injects on both sides. This argument stays in the **original uncapped exterior**. It does not use the alternate cuff filling or assume torsion-freeness of capped groups.

Canonically register \(K=\pi_1 C\) in both actual exterior free groups. With the two true spans in the actual annuli and their common \(C\)-base path, let \(a\in\pi_1A_C\), \(b\in\pi_1B_C\) be the first transverse span loop and the inverse second transverse span loop. Use the cuff markings \(d_0,d_1\in K\) and orientations below. Then trivial \(\pi_1 M\) forces
\[
 \bigl(K\cap aKa^{-1}\bigr)\supsetneq\langle d_0\rangle
   \quad\text{or}\quad
 \bigl(K\cap bKb^{-1}\bigr)\supsetneq\langle d_1\rangle .
\tag{1}
\]
On the side with strict containment, the actual marked traverse supports an essential annulus **map** with both boundary loops nonperipheral in \(C\); the crossing path is unchanged. No embedded annulus preserving this crossing path is asserted, nor a reduction of the original Heegaard splitting.

## 1. Required incidences from the actual torus

In \(E\) take the same two true cuff basepoints \(p_0,p_1\) and one path \(\eta\) in \(C\) from the first to the second, as in the [actual triangle quotient](R276-actual-winding-three-triangle-quotient-and-cuff-homology.md). The loop \(d_0\) is the first cuff at its basepoint, \(d_1\) the oriented second cuff transported by \(\eta\). Orient both like parallel fibres of the separating torus. If \(\rho_A,\rho_B\) are the genuine spanning annulus arcs in the exterior, then
\[
 a=\rho_A\eta^{-1},\qquad b=(\rho_B\eta^{-1})^{-1},\qquad
 a d_1a^{-1}=d_0,\qquad b d_0b^{-1}=d_1 .
\tag{2}
\]
The two distinct cuff classes are not conjugate in \(K\), even up to inverse: the first is one letter in a standard free surface basis, the other the cyclically reduced product of the inverse first peripheral and the handle commutators, with length \(4\,\mathrm{genus}(C)+1\) in this basis. In particular \(a,b\notin K\). Set \(t=ab\); it is the actual other torus basis curve and commutes with \(d_0\) by (2). The actual meridian relation is, after choosing orientation, \(\mu=d_0^j t^3\) for some integer \(j\). The winding and true boundary identifications give this exact relation, not just its abelianization. Thus
\[
           \pi_1 M=(\pi_1A_C*_{K}\pi_1B_C)/
                        \langle\!\langle d_0^j(ab)^3\rangle\!\rangle .
\tag{3}
\]

## 2. No double-coset reversal under equality of the required incidence

Suppose for the moment that both overlaps in (1) are exactly their indicated cyclic subgroups. Write \(x=a\) or \(b\), and \(c_+,c_-\) for its initial coefficient pair so \(x c_- x^{-1}=c_+\): the ordered pair is \((d_0,d_1)\) for \(a\), \((d_1,d_0)\) for \(b\). Then \(KxK\ne Kx^{-1}K\). Otherwise write \(x^{-1}=k_1 x k_2\), \(k_i\in K\), and \(w=x k_1\notin K\). One has \(w^2=k_2^{-1}k_1\in K\), hence
\[
                  w^2\in K\cap wKw^{-1}
                         =K\cap xKx^{-1}=\langle c_+\rangle.
\]
The free exterior factor is torsion-free, so \(w^2\ne1\). Since \(w\) commutes with that nonzero power of \(c_+\), it commutes with \(c_+\) in the free group: the centralizer of a nontrivial element is cyclic, and contains both \(w\) and \(c_+\). This argument allows \(c_+\) to be a proper power in the exterior factor. Consequently \(c_+=w^{-1}c_+w=k_1^{-1}c_- k_1\); injectivity of \(K\) makes the two distinct cuffs conjugate in \(K\), impossible.

## 3. Actual phases in the relative six-valent picture

Under the same equality assumptions both exterior factors embed in (3). Use the relative disk picture from [the capped-exterior cube lemma](R280-actual-capped-exterior-marked-turn-small-cancellation.md), §2, now with original \(K\) and true relator \(\mu\). Explicitly a vertex-factor word allegedly killed by (3) gives a punctured disk in the graph of spaces of the amalgam, one interior hole per conjugate of \(\mu^{\pm1}\), with exterior boundary wholly in that vertex space. Minimize the number of punctures, using the actual middle edge space as a transverse level. Each puncture has six edge-space crossings, with the single factor \(d_0^j\) put **at the beginning of the first positive A-corner**. The positive A-corners are \(d_0^ja,a,a\) and the B-corners \(b,b,b\). The negative puncture carries the actual inverse cyclic words, so its exceptional A-corner is \(a^{-1}d_0^{-j}\). All crossings have the fixed common edge-space basepoint. Remove circles enclosing no punctures using edge injection, as in that lemma. In an innermost nonempty six-valent component, every bounded face has no other components inside it; Euler forces some bounded monogon or digon, without any assumption on the exterior boundary word.

A monogon is impossible since a corner letter is in the double coset \(Ka^{\pm1}K\) or \(Kb^{\pm1}K\) and neither transverse label lies in \(K\). A same-sign digon is impossible by §2, even if one A-corner contains the exceptional cuff prefix or suffix, since those extra powers lie in \(K\).

For an opposite-sign digon, start at its positive corner. On side A the retract of its face boundary has word
\[
 d_0^u a\, k\, a^{-1}d_0^{-v}\,\ell=1,
 \qquad u,v\in\{0,j\},\quad k,\ell\in K.
\]
The actual middle edge path carrying \(k\) goes from the end of the positive \(a\)-corner to the beginning of the negative \(a^{-1}\)-corner. The equality of overlap gives \(a k a^{-1}\in\langle d_0\rangle\), so \(k\in\langle d_1\rangle\) by (2). On side B the same calculation is \(b k b^{-1}\ell=1\), yielding \(k\in\langle d_0\rangle\) at the edge path from the end of \(b\) to the beginning of \(b^{-1}\). The two punctures are distinct, since every occurrence of one factor on a single puncture has the same sign.

Here this potentially *nontrivial* edge bridge still cancels the two relator holes. Indeed at each crossing before a positive A-corner (equivalently after a positive B-corner), the full based cyclic relator equals \(\mu\) in the original amalgam: the registration prefix is of the form \(d_0^j t^i\) (or the identity at the initial crossing), and both \(t\) and \(d_0\) commute with \(\mu\). At each crossing after a positive A-corner (before B) the registration prefix has an extra \(a\) on the right, and the cyclic reading is \(a^{-1}\mu a\). The corresponding negative readings are exactly the inverses, by the inverse word parametrization on the other puncture. Therefore the selected A-bridge lies in \(\langle d_1\rangle\), which centralizes \(a^{-1}\mu a\), and the selected B-bridge lies in \(\langle d_0\rangle\), which centralizes \(\mu\). The same assertions hold whether the exceptional prefix was crossed or not.

Band the two holes along that graph arc. The new boundary word, in the original amalgam before attaching the relator, is \(\mu_*\,k\,\mu_*^{-1}\,k^{-1}\) up to orientation and conjugacy, with the just-registered \(\mu_*=\mu\) or \(a^{-1}\mu a\). It is trivial by the commuting calculation. Fill the resulting hole in the graph of spaces, deleting exactly those two original punctures. This is a valid homotopy even if \(k\) is a nonzero cuff power, and contradicts minimality. No bounded low face is possible, so there are no punctures. Ordinary amalgam normal form now proves the claimed factor injections. This contradicts trivial \(\pi_1 M\), proving (1).

## 4. A genuinely nonperipheral matched annulus map

For the side satisfying strict containment, choose \(z\in K\cap xKx^{-1}\) outside \(\langle c_+\rangle\). Peripheral cuff classes are primitive **in \(K\)**, irrespective of their divisibility in the actual handlebody. For all sufficiently large positive integers \(n\), the loops
\[
 w_n=c_+^n z,\qquad
 x^{-1}w_n x=c_-^n(x^{-1}z x)
\]
are both nonperipheral in \(K\). Here is the exact free-group check. Choose the standard surface free basis with the named \(c_+\) (or \(c_-\)) as the one peripheral generator \(p\); the other cuff is a word with one \(p^{\pm1}\) followed up to cyclic shift and orientation by the other basis letters forming the nonempty commutator product. For fixed \(u\notin\langle p\rangle\), write its free word as \(p^\alpha v p^\beta\) with \(v\) starting and ending in other letters. For \(n\) large, \(p^n u\) cyclically reduces to \(p^{n+\alpha+\beta}v\). This word contains other letters and a cyclic run of consecutive \(p\)'s of length at least two. It is neither conjugate to a power of \(p\), nor to a power of the other cuff, whose cyclic word has no run of two such letters. Apply this independently at the two cuff bases. The two boundary loops of the claimed annulus map are these nontrivial, infinite-order conjugates and its path between marked points is the actual \(x\), since the conjugacy equality is precisely with that element in the actual factor. It is essential as a map of pairs into \((H,C)\): a homotopy into \(C\) could only multiply the marked path by \(K\) at its ends, while \(x\notin K\). This is a registered map only; the corresponding embedded-annulus and disk consequences require genuinely further input.
