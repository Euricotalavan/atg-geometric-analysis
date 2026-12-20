# R17 — An unchanged Heegaard matrix can hide arbitrarily many intersections

**Status.** An explicit genus-two negative control proved below using classical surface topology. It is not a new proof of the Poincaré theorem; the geometric input is not formalized in Lean.

**Claim.** There are genus-two Heegaard diagrams with the same signed matrix \(I_2\) as the standard diagram of \(S^3\), but with all four displayed geometric intersection numbers arbitrarily large. Consequently the signed matrix alone cannot tell whether the displayed systems contain a destabilizing pair. The claim does not concern pairs available after changing disk systems.

## Construction

Write the oriented surface as \(F_1\cup_s F_2\), two once-holed tori joined at their common boundary \(s\). In \(F_j\) take the standard oriented pair \(a_j,b_j\) meeting once positively. Cross-side pairs are disjoint. The two \(a\)-curves and the two \(b\)-curves separately form cut systems, defining the standard genus-two diagram of \(S^3\).

Choose a \((1,1)\)-slope \(d_j\) in each \(F_j\) and band-sum the two slopes to obtain a single curve \(d\) across \(s\). Here is an explicit local model for the band choice. Use \(\mathbb R^2/\mathbb Z^2\), with the two axes \(y=0,x=0\) for \(a_j,b_j\), the slope \(y=x+1/3\bmod 1\), and the disk removed at \((1/2,1/4)\) with radius \(1/100\) for the hole. The vertical segment from \((1/2,1/4)\) to \((1/2,5/6)\), truncated at the disk, hits the slope only at the far endpoint and avoids the axes. Glue the tori so the two chosen boundary points agree. The resulting joining arc crosses \(s\) once. Use a sufficiently thin band along this arc, disjoint from the four original curves; its two edges cross \(s\) once each. Thus \(d\) has representatives crossing \(s\) twice and each of \(a_j,b_j\) once.

All those counts are minimal. For each original curve the absolute signed pairing with \([d]\) is one because the band sum gives the two slope classes up to orientation. For \(s\), the splitting
\[
H_1(F_1\cup_s F_2;\mathbb Z)=H_1(F_1;\mathbb Z)\oplus H_1(F_2;\mathbb Z)
\]
follows from Mayer–Vietoris: each boundary class maps to zero, and \(H_0(s)\) maps injectively to the sum of the two \(H_0\)'s. The projections of \([d]\) to the two summands are both nonzero. A simple curve disjoint from \(s\) lies on one side and cannot have that homology class. Since a separating curve has even geometric intersection with any closed curve, \(i(d,s)=2\).

## Two twists

For a single twist the intersection inequality in [Farb–Margalit, *A Primer on Mapping Class Groups*, Proposition 3.4, p. 71](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=88) reads
\[
\left|i(T_v^n(x),y)-|n|\,i(v,x)i(v,y)\right|\le i(x,y).
\]
Let \(c=T_d(s)\), again separating. For each \(x=a_j,b_j\), apply the inequality with \(v=d,n=1,x_{\rm input}=s,y=x\). The error term is \(i(s,x)=0\), so \(i(c,x)=2\).

Now twist the entire right-hand disk system to \(b_j^{(n)}=T_c^n(b_j)\); because a homeomorphism sends a cut system to a cut system, this still defines a Heegaard diagram. Since \([c]=0\), the twist transvection acts trivially on surface homology, and the signed matrix stays \(I_2\). The same inequality, with twist axis \(c\), gives
\[
4|n|-\delta_{ij}\le i(a_i,b_j^{(n)})\le4|n|+\delta_{ij}.
\]
At \(n=0\) the standard diagram has two single-intersection displayed pairs; at every \(n\ne0\) all four displayed pairs meet at least three times. This is a change in geometric intersection numbers of isotopy classes, not just a drawing with extra bigons.

## Scope and next test

Abelianizing the usual Heegaard presentation gives \(H_1(M_n;\mathbb Z)=0\), since the relation matrix is \(I_2\). We have not identified \(\pi_1(M_n)\) or shown that the twisted manifolds are \(S^3\). Nor does the construction rule out handle slides or destabilization with a different cut system. It separates two inputs to a proposed ATG observable: signed algebraic data vs. geometric incidence of the displayed curves. A relevant next control is to force the twisting curve to bound a disk on one side, preserving the ambient manifold, and ask what remains detectable when the full signed matrix **and** the three-manifold are held fixed.
