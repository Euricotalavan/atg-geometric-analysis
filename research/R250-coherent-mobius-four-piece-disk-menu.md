# A smaller actual cut-disk menu in the coherent two-hit case

Use the actual coherent two-hit transfer and properly embedded exterior Möbius band from [the spot-join and handle-addition note](R249-exterior-two-hit-spot-join-and-handle-addition.md). In particular \(\Sigma\) has genus \(g>2\), \(M\) has trivial fundamental group, the original splitting is assumed strongly irreducible, and the two original separating-torus sides have actual three-piece decomposition \(A_C,B_C,W\) with \(W\) an actual solid torus. The old cuff pair \(d\) winds three in \(W\). Write \(\omega\subset\operatorname{int} C\) for the single simple spot-joined curve from the coherent case; it is diskbusting in the true \(B_C\). The proper Möbius band \(F\subset A_C\) has this same boundary, which is nontrivial in \(A_C\) by actual injectivity of \(C\). This note gives a new necessary disk **in a further cut piece**. It does not assert that this disk caps back to an old meridian or gives weak reduction.

## 1. Four actual pieces and two kinds of triple-curve loci

Let \(V=N(F)\) be a sufficiently small proper regular neighbourhood of the actual Möbius band in \(A_C\), chosen disjoint from the old annular interface \(T_A\) with \(W\). This is a solid torus. Its vertical boundary annulus meets \(C\) along a neighbourhood of \(\omega\), and its remaining frontier is one properly embedded annulus \(K\); both annuli have core winding two in \(V\), since each is parallel to the boundary of the Möbius band in the orientable interval bundle. The frontier annulus is incompressible in \(A_C\): its core maps to the nontrivial boundary class of \(F\) (or its inverse). Let \(U=\overline{A_C-V}\). It is connected because the frontier \(K\) is connected, has one actual neighbouring side outside \(V\), and the connected \(A_C\) has no complementary component disjoint from that frontier. Cutting a handlebody along such an incompressible annulus yields handlebodies by [Schultens, Lemma 2, printed p.355](https://www.math.ucdavis.edu/~jcs/pubs/addtun.pdf#page=3). Euler characteristic gives \(\chi(U)=\chi(A_C)\), since both \(\chi(V)\) and \(\chi(K)\) are zero; hence \(U\) has genus \(g-1\ge2\). This is an actual cut, not a formal root amalgam substituted for a piece.

The four embedded pieces \(U,B_C,W,V\) have pairwise interfaces:
- \(U\) with \(B_C\): the actual \(C\) with a narrow open annulus about \(\omega\) removed;
- \(U\) with \(W\) and \(B_C\) with \(W\): the two original annuli \(T_A,T_B\);
- \(U\) with \(V\): the frontier annulus \(K\);
- \(B_C\) with \(V\): the annulus about \(\omega\) on \(C\).

The \(C\)-subsurfaces are \(\pi_1\)-injective in both pieces: they inject into \(C\) (the removed core is essential), then into the original handlebody on each side, and the same inclusion factors through the corresponding cut piece. All annulus interfaces inject by their actual nontrivial core images in the two incident pieces. All interfaces are compact, and disconnected \(C\)-interfaces cause no problem. There are no quadruple intersections, because the Möbius neighbourhood is disjoint from \(T_A\) and lies away from the two old cuffs. The old two triple curves are incident to \(U,B_C,W\); the new two parallel-to-\(\omega\) triple curves are incident to \(U,B_C,V\). In particular each shared face is an actual surface, not a homotopy substitute.

## 2. Quantitative consequence of the published generalized disk-condition

Use [Coffey–Rubinstein, *3–manifolds built from injective handlebodies*, published author PDF, §2.1 pp.3216–3219 and Cor.3.3](https://msp.org/agt/2017/17-6/agt-v17-n6-p01-s.pdf#page=7). The generalized version at p.3219 explicitly permits four or more embedded pieces, requires pairwise subsurface interfaces, triple curves, no quadruple curves, and the reciprocal disk inequality \(\sum 1/n_i\le\tfrac12\) for the three pieces incident at each triple curve. Here a piece's disk bound is for its entire set of triple curves. The source gives the generalized incompressible frontier conclusion; in this configuration one may take \(U,W\) as the adjacent pair and \(B_C,V\) lie in the other connected side, as in that proof. A Haken consequence contradicts the trivial ambient fundamental group. No positive curvature or distance conclusion is inferred merely from a violated inequality.

On \(W\) the disk bound is \(6\), since each of its two parallel seam curves winds three. On \(V\) it is \(4\), from the two winding-two seams. These two pieces are solid tori, and no genus-at-least-two primitive-dual claim is applied to either one. The piece \(B_C\) has genus \(g-1\ge2\). Each of its two core types \(d,\omega\) is diskbusting: \(d\) by actual \(C\)-injectivity, and \(\omega\) by the spot-join transfer criterion. A diskbusting curve in such a handlebody cannot meet a meridian once: a geometric dual produces an essential separating meridian cutting off its solid-torus summand and disjoint from the curve. Thus every \(B_C\) meridian meets each core at least twice, so its entire triple set gives disk bound at least \(8\).

Write \(n_U,n_B\) for the exact minimum intersections of meridians with the four seam curves of \(U,B_C\), respectively. Each is even, since simultaneous minimum against these disjoint parallel pairs gives
\[
       n_I=2\min_{D\subset I}\bigl(i(\partial D,d)+i(\partial D,\omega)\bigr).
\]
The expression remains true if the core types happen to be isotopic: the four actual parallel representatives each contribute their geometric minimum. In particular \(n_B\ge8\). If \(n_U\ge8\), the reciprocal estimates at the original and new loci are respectively
\[
       1/8+1/8+1/6<1/2,\qquad
       1/8+1/8+1/4=1/2 .
\]
This is impossible in \(M\). Consequently some actual \(U\)-meridian has
\[
                     i(\partial D,d)+i(\partial D,\omega)\le3 .
\]
If \(n_U=6\) and \(n_B\ge12\), the corresponding sums are \(1/6+1/12+1/6<1/2\) and \(1/6+1/12+1/4=1/2\), again impossible. Thus in the \(n_U=6\) branch an actual \(B_C\)-meridian has combined core intersection at most five. These bounds pertain to the stated actual cut pieces. A disk of \(U\) with nonzero frontier intersections does not automatically return to an old \(A_C\)-disk, and nothing here cancels its contacts or supplies a weak reducing pair.

**Subsequent scope refinement.** For the literal boundary-banded coherent Möbius construction considered here, the [exact common dual result](R264-coherent-mobius-common-dual-cut-bound-four.md) proves \(n_U=4\). Thus the conditional \(n_U=6\) branch is vacuous for this construction. The generalized inequality/spot transfer itself remains valid under its stated assumptions, but no further original-disk bound follows from that branch here.
