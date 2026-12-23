# Actual filling nullhomologous loops have linearly large width in every fixed regular chart

Put the unit regular \(4g\)-gon metric on the actual genus-\(g\ge2\) closed level in one supplied geometric polygon marking. Every actual filling class \(w\) with zero integral homology satisfies
\[
                      \frac{\ell(w)}{\sigma}
                        \ \ge\ \frac{8g}{\pi}\cos^2\!\left(\frac{\pi}{4g}\right).
\]
Consequently on **every such fixed chart** of an actual integral homology sphere Heegaard splitting of original distance at least three, the same linear lower bound holds for the actual shortest nontrivial common-kernel length and the entire actual normal-generation cutoff relative to that metric's ordinary systole. This does not bound the infimum over arbitrary metrics, force a chosen polygon marking or apply merely from simple connectivity.

## 1. Omitting one literal generator leaves an actual essential witness

In a geometric polygon basis \(x_1,y_1,\ldots,x_g,y_g\), realize the marked generators in the usual actual once-holed torus blocks \(T_i\) connected by a central planar level, with genuine \(x_i,y_i\) crossing once inside \(T_i\). The stems of each pair share one physical path from the common based level point through the central planar part into \(T_i\), ending at the crossing of \(x_i,y_i\); paths for other blocks do not enter \(\operatorname{int}T_i\). One may see the exact marking by taking such a tree of stems and the two intersecting loops in each block: cutting on this actual graph gives the standard polygon with the paired sides in block-commutator order (the stem edges are paired tree edges and disappear upon contraction). Conversely the given actual labelled geometric polygon attaches by those same side pairs, which identifies the marked generators simultaneously with this block model, up to common change of basepoint. This is a topological use of the given geometric marking and would not follow for an arbitrary abstract generator list.

If a word omits \(y_i^{\pm1}\), its marked path inside \(T_i\) uses only the \(x_i\)-loop and its one access stem, if the block is used at all. There is an actual parallel copy of \(x_i\) disjoint from this path: take the thin annular push on the opposite side of \(x_i\) from the final access branch; the actual stem meets \(x_i\) only at its endpoint. This parallel copy is essential and nonseparating in the unchanged level. It also misses all other block letters and their true stems. Thus such a word is nonfilling. The same proof with \(x_i,y_i\) exchanged shows that **every** geometric polygon word representing a filling class uses all \(2g\) literal letters up to sign. A class with zero integral homology has zero exponent sums in this actual basis, so each of the \(2g\) letters must occur at least twice. In particular all its cyclically reduced polygon words have length at least \(4g\).

## 2. All actual polygon chords have one uniform stretch bound

Set \(a=\pi/(4g)\) and \(D_a=(\pi/2)\sec^2 a\). The [actual polar chord bound](poincare-r03-a-true-unit-regular-polygon-chart-has-normal-width-at-most-four-only-for-a-standard-splitting.md) gives a real detour of length at most \(D_a d\) for every chord \(0<d<\cot a\): the exact polar expression is
\[
 d\,\sec^2a\;\frac{\arcsin(d\tan a)}{d\tan a},
\]
and the ratio in it is at most \(\pi/2\) for \(0<d\tan a\le1\), by convexity of \(\arcsin\) between its endpoints. If \(d\ge\cot a\), the shorter perimeter arc costs at most \(2g\), so costs at most \(2g\tan a\) times the true chord. The latter factor is at most \(D_a\), since
\[
                    2g\sin a\cos a
                      =\frac{\pi}{2a}\sin a\cos a\le\frac\pi2.
\]
A zero chord may simply be deleted. This covers all paired actual side configurations, including a long chord and an arc with both ends on one side.

Approximate a shortest representative by an actual curve avoiding the cone and with finitely many transverse side crossings, preserving its marked free class and adding arbitrarily small length. In each true polygon passage replace its path by the bounded-stretch boundary detour rel its exact side addresses. The two edge copies still glue at the actual crossing point, so the resulting graph loop represents the same actual surface class. On the genuine unit-edge bouquet its cyclically reduced word length is at most its graph path length, by lifting to the tree. Hence Section 1 gives \(4g\le D_a(\ell(w)+\varepsilon)\) for arbitrarily small \(\varepsilon>0\). Letting the slack go to zero proves the stated lower bound, since [the actual regular chart calibration](poincare-r03-an-actual-unit-regular-surface-polygon-has-systole-one-and-standard-normal-width-at-most-four.md) gives \(\sigma=1\) on that very metric.

In an actual integral homology sphere the combined level homology map to the original banks is injective, so every genuine common-kernel element is integrally nullhomologous. At original distance at least three each nontrivial such class fills by [the actual relative Loop argument](poincare-r03-the-actual-dual-skeleton-of-a-filling-kernel-loop-cannot-be-a-tree.md), because a disjoint true essential witness would give two original disk rims within distance two. The class estimate therefore bounds not just the width of a supplied packet but every nontrivial \(K\)-class in this fixed chart. No short-class existence in a non-polygon metric follows.
