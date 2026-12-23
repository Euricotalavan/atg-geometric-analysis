# Four marked residual theta prefix orbits after genuine whole-parent cusp transport

Use the actual four-port twelve-hit theta–theta exterior, under the nonunit condition on its four original meridians. The [previous 919](poincare-r03-twelve-hit-theta-all-233-remaining-final-restorations-excluded.md) and [additional 85](poincare-r03-twelve-hit-theta-eighty-five-additional-prefixes-excluded-with-marked-axis-certificates.md) exclude 1004 labeled original third prefixes of the [1123-row selector](poincare-r03-twelve-hit-theta-two-cusp-stages-give-an-exact-marked-third-slope-selector.md). Of the other 119, 15 have literally the same marked three restorations in a different order, already excluded. Another 84 carry by genuine marked exterior isometries to one of the already excluded prefixes. The remaining **20 labeled prefixes lie in four orbits under the specified actual isometries**, with sizes \(6,6,5,3\) inside the finite selector. Representatives, all with first original mark \(xy^2\) at \(U\), are
\[
\begin{array}{c|c|c}
\text{remaining orbit}&\text{second restoration}&\text{third restoration}\\\hline
1&V:(-3,2)&W:(1,1)\\
2&W:(-3,1)&W':(-3,2)\\
3&W:(-2,1)&V:(-1,3)\\
4&W:(-2,1)&V:(-3,4).
\end{array}
\]
The fourth slope is carried simultaneously by the same actual isometry. None of these four remaining one-cusp partial fillings is classified here, and the statement does not assert their unmarked exteriors are distinct.

## 1. Genuine deck alignments and signed changes of basis

Use the [faithful Eisenstein model](poincare-r03-twelve-hit-theta-chart-is-an-actual-eisenstein-congruence-exterior-with-three-short-filling-norms.md) \(\Gamma=\Gamma_1((I))\), with \(\omega^2+\omega+1=0,\ \pi=2+\omega,\ I=2\pi\). The [previous normalizer proof](poincare-r03-twelve-hit-theta-exterior-has-three-true-short-restoration-normal-forms.md) gives the actual isometries \(W_2,W_\pi,W_I\), multiplication by \(\omega\), and complex conjugation. They are used on the entire four-port exterior, not in one chosen torus at a time.

In the genuine \(U,V,W,W'\) cusp centers \(\infty,0,1/2,1/\pi\), use the exact upper comparisons \(P_U=1,\ P_V=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right),\ P_W=L_2,\ P_{W'}=L_\pi\), where \(L_j=\left(\begin{smallmatrix}1&0\\j&1\end{smallmatrix}\right)\). The actual ordered translations are
\[
 U:(1,\omega),\quad V:(-I,\omega I),\quad
 W:(-1-2\omega,1-\omega),\quad W':(2,-2\omega).
\]
In particular \(V,W,W'\) are the signed bases \((u,-v),(q,-p),(r,s)\), while \(U\) still uses \((x,y)\). For a normalizer matrix \(M\), act on the first column of \(P_j\), conjugating the entries first for the anti-holomorphic case. The [exact replay](poincare-r03-twelve-hit-theta-four-residual-actual-orbits-exact-normalizer-replay.md) finds a nonzero Eisenstein integer \(k\), a primitive column \(v\), and an actual determinant-one congruence element \(g\) with that transformed column equal to \(kv\) and \(gP_{j'}e_1=v\) for the indicated destination \(j'\). It does so by completing \(v\) to \(V_0\in\mathrm{SL}_2(\mathcal O)\) and checking \(g=V_0T_tP_{j'}^{-1}\) for an upper translation \(T_t\). Both diagonals are congruent to the same sign and the lower-left entry vanishes modulo \(I\), which is genuine membership in the projective congruence deck group. Thus after deck alignment the upper triangular comparison has first diagonal \(k\) and determinant \(\det M\). Its multiplier on upper translations is exactly \(k^2/\det M\), after complex conjugation of the old translation in the reversing case.

The table gives destination and the ordered coefficient images of the two old directional vectors. The images are columns: for coefficients \((m,n)\), take \(m\) times the first pair plus \(n\) times the second:
\[
\begin{array}{c|c|c|c|c}
 &U&V&W&W'\\\hline
 W_2&
 W':(1,0),(0,-1)&W:(0,1),(1,0)&V:(0,1),(1,0)&U:(1,0),(0,-1)\\
 W_\pi&
 W:(-1,1),(0,-1)&W':(0,1),(-1,1)&U:(0,1),(-1,0)&V:(-1,0),(0,-1)\\
 W_I&
 V:(-1,0),(0,1)&U:(-1,0),(0,1)&W':(-1,1),(0,1)&W:(-1,1),(0,1)\\
 z\mapsto\omega z&
 U:(0,1),(-1,-1)&V:(-1,1),(-1,0)&W:(-1,1),(-1,0)&W':(-1,1),(-1,0)\\
 z\mapsto\bar z&
 U:(1,0),(-1,-1)&V:(0,1),(1,0)&W:(-1,0),(-1,1)&W':(-1,1),(0,1)
\end{array}
\]
The recomputed basis maps are integral unimodular. Compare the three basis test vectors \((1,0),(0,1),(1,1)\) to verify that each exactly preserves the original norm form: \(m^2+n^2-mn\) at \(U\) and \(m^2+n^2+mn\) at the signed other three ports. Thus primitivity and the true no-unit condition are preserved on all ports. The deck factors are only used to calculate the already genuine exterior isometries, not to modify the four peripheral identifications separately.

## 2. Exact actual slope transport and four residual orbits

Represent a three-restoration prefix by a four-port tuple with one empty entry. Record each unoriented slope up to simultaneous sign only; normalize by positive second coordinate, or positive first if the second is zero. Associate to the earlier excluded 1004 labeled rows their literal tuples. Reordering disjoint real torus fillings leaves the same partially restored manifold and the same last marking; checking equality of these tuples alone gives the 15 extra labeled exclusions. Now apply the five above actual tables as a finite action on the tuples. The action is finite because it preserves the fixed rational positive-definite norm of each nonempty entry and only permutes four ports. For each of 84 additional labeled exclusions the verifier outputs the precise word of actual isometries taking its entire three-marked tuple to one in the old excluded set. Extending across those filled true tori transports the last boundary pair by that same isometry, so a simply connected completion in the new prefix would give one in the old excluded prefix. No distance or short-slope assumption on a newly transported last slope is required for this use of the old exclusion.

The exact comparison is against the two verified input sets and against all 1123 original selector rows, not against a rounded cusp symmetry. The remaining orbit intersections have \(6,6,5,3\) rows and the four orbits of actual three-port tuples generated by the displayed maps each have 24 elements. The verifier gives a physical transport word connecting each remaining labeled row to its representative; the inverse word carries the true last meridian back. Thus a simply connected original outcome in this scoped chart must be a true marked last filling of one of the four displayed partial restorations. This leaves precisely that finite set of **partial** geometries, not a classification of their one-cusp fillings.
