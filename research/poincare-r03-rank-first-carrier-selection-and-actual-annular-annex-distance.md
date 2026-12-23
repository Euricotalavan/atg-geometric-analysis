# A free-rank-first carrier selector and the actual annular annex

Let an original closed orientable genus-at-least-two Heegaard splitting be strongly irreducible and admit a **proper** connected essential common-kernel carrier. In this note only, first minimize
\[
                       r(P)=\operatorname{rank}\pi_1P=2h+b-1
\]
among such actual proper carriers, and then minimize the actual relative arc-and-curve distance \(d_{\rm AC}\) among the resulting carriers. Here \(P=\Sigma_{h,b}\); distance is in the arc-and-curve complex of that actual \(P\), between its genuine original A/B ordinary meridian boundaries, with movable endpoints on the named cuffs for arc vertices. This is not the ambient Heegaard distance, and is not the selector by \(3h-3+b\) used in several preceding proofs.

If a selected carrier has \(d_{\rm AC}\ge3\), it has no annular complementary face **unless the entire complement is one annulus**. In the actual native inside/exterior recut of a simply connected original \(M\), if \(d_{\rm AC}\ge4\) and the sole-annulus exception does not hold, some higher-genus actual outside frontier compresses, and no actual toral exterior compresses. This changes which carrier is selected; it neither forces such a high-distance carrier nor supplies a weak reduction alone.

## 1. The proper annular annex and its exact distance

Let \(Q_0\) be an actual annular complementary component of \(P\), and suppose there is **at least one other** actual complementary component. Its two genuine boundary occurrences are two different cuffs of \(P\), even if they represent parallel isotopy classes in \(\Sigma\). Add that very annulus to the actual \(P\), rounding its two cuff collars. The new connected \(P^+=P\cup Q_0\) is proper and has genus \(h+1\) and \(b-2\) cuffs; all remaining complementary components and cuffs are unchanged. They are not disks or inessential cuffs. Thus \(P^+\) is essential by the usual surface gluing along its genuine essential cuffs, and
\[
              \chi(P^+)=\chi(P),\qquad
              r(P^+)=r(P),\qquad
              \bigl(3g(P^+)-3+|\partial P^+|\bigr)
                     = (3h-3+b)+1 .
\]
The last equality is why this cannot be invoked as an allowed tie-break among the older complexity minimizers.

Choose one actual original ordinary meridian on each side with its boundary in \(\operatorname{int}P\), using the [genuine carrier criterion](poincare-r03-actual-minimal-common-kernel-carriers-and-adaptive-pinching.md), §1. Keep those very disks and their boundaries, making all rounding changes outside their support. They stay essential in \(\Sigma\). They cannot become peripheral in \(P^+\): each remaining genuine cuff of \(P\) was already nonmeridional on both sides, since it misses an actual opposite meridian in \(P\). Alternatively, the original carried nonidentity common class remains the same nonidentity class in \(\Sigma\) and is still carried. Thus \(P^+\) is a genuine same-rank carrier with both actual ordinary endpoints. The true mid-circle \(z\) of the added annulus is nonseparating in \(P^+\), since cutting its thin neighborhood returns the original connected \(P\) with collars. It is an essential nonperipheral curve disjoint from the two retained meridians. The genuine path consisting of the A rim, \(z\), and the B rim has length at most two in the **new actual** relative complex. Strong irreducibility rules out zero or one. Hence \(d_{\rm AC}(P^+)=2\), contradicting the second selection whenever the selected \(P\) had distance at least three. If \(Q_0\) was the whole complement, this annex would be all of \(\Sigma\), and the argument does not give an allowed proper carrier.

## 2. The exact cut facts under the new selection

The following weaker substitute for the old complexity argument is sufficient for the inside frontier test. Suppose an actual essential proper arc \(u\) of a rank-minimum \(P\) misses a true ordinary rim on each side. Put both rims off the same representative of \(u\), extending the real boundary isotopies into the two disk collars. The two essential rims lie in one connected component after removing a small real open \(u\)-strip: in different components their boundaries would already be disjoint. The component is \(\pi_1\)-injective into \(P\) (reglue the actual proper strip as a band), hence into \(\Sigma\), and all its cuffs are essential: it is not a disk, and any boundary of a nondisk connected bordered surface is nontrivial in its own group. It is not an annulus, since the two opposite essential curves in an annulus would be parallel, giving weak reduction. It is proper, and its two original disk kernels give an actual nontrivial common class. If the arc cut leaves one component, its free rank is \(r(P)-1\); if it leaves two, their ranks sum to \(r(P)\) and the other component is not a disk (or \(u\) was boundary-parallel). In either case the carrier component has strictly smaller free rank, impossible.

For a nonperipheral simple closed curve with the same disjointness witnesses, a separating cut yields two nondisk nonannular components, with ranks summing to \(r(P)+1\); the other rank is at least two, again giving a strictly smaller carrier. A nonseparating closed cut may preserve free rank and is **not** a contradiction to rank-minimality by itself. At \(d_{\rm AC}\ge3\) it is instead impossible by the actual length-two path through that very curve, before cutting. These statements give the required no-shared-arc assertion and the high-distance no-shared-curve assertion. They do not establish that every old use of \(3h-3+b\) is valid under the new selector.

In the genuine reduced relative atlas of this \(P\), irreducibility of \(Y\) and injection of each true lid are the [auxiliary cap-arc arguments, §1](poincare-r03-sutured-carrier-exterior-zero-and-two-hit-compression-gate.md); these use original strong irreducibility and the actual cuff-bearing atlas, not the choice of complexity. In particular a zero-suture compression is impossible. For a two-suture compression, the actual product-disk normalization and outermost surgery of its §2 produce a genuine essential proper top missing an ordinary meridian on each side. The proper-arc argument just proved excludes it at rank minimum (also a length-two path directly excludes it at high distance). For any larger number, the genuine polygon process of [the inside compression theorem, §5](poincare-r03-minimal-carrier-opposite-filling-and-four-hit-arc-distance.md) uses that same no-shared-proper-arc assertion when its chosen disk has zero contacts; its other steps are actual normalized polygons, ordinary disks and their disjoint outermost surgeries. Its two true initial and final product tops give a genuine path of length at most three. The final lower bound in that note is not needed here. Thus for this new selector at \(d_{\rm AC}\ge4\) there is **no** actual inside frontier compression. This is solely a check of the needed steps of that proof, not a retrofit of its other complexity-dependent sections.

## 3. The forced actual outside component at high distance

Use the actual reduced cut atlas: the outside is made of the genuine originally cut handlebodies glued along the unchanged \(Q\) components. Each \(Q\) injects into both original handlebodies by the relative Loop Theorem and strong irreducibility (a kernel disk off \(P\) would miss the genuine opposite rim there), hence into the relevant actual cut vertex. True van Kampen normal form and the innermost-sphere gluing argument give the vertex/face injections into each outside component and its irreducibility. All actual frontier components have positive genus because their true cuff-bearing parts have nonpositive Euler characteristic and glue along circles. The original homology sphere \(H_0\) sequence shows each exterior component \(Z_i\) attaches along exactly one actual \(F_i\), since two such edges would give a kernel in \(H_0(F)\to H_0(Y)\oplus H_0(Z)\). The whole \(F_i\to Y\) injects by §2 and the relative Loop Theorem. If every \(F_i\to Z_i\) were also injective, the actual star group injections would contradict the original simple connectivity. So some genuine \(Z_i\) has an exterior compression.

If an actual toral \(F_i\) compresses in its irreducible single-boundary \(Z_i\), that \(Z_i\) is a genuine solid torus: compress the boundary, cap the resulting sphere on the interior side by its ball, and reverse the single handle. Each actual incident \(Q_r\) then has group injecting into this cyclic group. It has nonempty boundary, is not a disk, and is orientable, so it is an annulus. There is at least one such incident face: the actual outside component is assembled from original cut vertices touching actual complement faces, and its true frontier has the cuff seams. Section 1 rules this out at the selected distance unless the entire complement is the sole annulus. In particular, if the actual high-distance complement is nonannular as a whole, there can be no compressible toral component, while some actual higher-genus outside frontier must compress.

This last statement narrows the true high-distance **rank-first selected** branch. It is not a restriction on arbitrary original carriers, and does not by itself settle the remaining higher exterior or the distance-two selection branch.


## 4. The nonannular Euler budget and the first two carrier ranks

Retain the **rank-first, distance-second** selector and the genuine hypotheses of §3, with \(d_{\rm AC}\ge4\) and not the sole-annulus exception. Denote the original splitting genus by \(g\), and put \(r=r(P)\). In the exact reduced atlas let \(r_A,r_B\) be the actual free ranks of the factor images, and \(s_A,s_B\) the reduced disk counts. The [relative kernel and actual frontier genus equality](poincare-r03-actual-bordered-frontier-incidence-graph-quotient.md), §3, gives
\[
\begin{aligned}
       \kappa&=\sum_i(g(F_i)-1)
        =r_A+r_B-r-1=r-1-s_A-s_B,\\
       \kappa&=\bigl(r_A-h-\lceil b/2\rceil\bigr)
               +\bigl(r_B-h-\lceil b/2\rceil\bigr)+(b\bmod 2).
\end{aligned}
\]
The actual higher-genus compression of §3 forces \(\kappa\ge1\); if \(\kappa=1\), the unique genus-two frontier is the one whose exterior compresses. In particular, when \(b\) is even the two factor ranks cannot both attain their annular minimum \(h+b/2\).

There is also a genuine budget for toral frontiers. Let \(D=-\chi(Q)=2g-r-1\), and let \(D_i\) be \(-\chi\) summed over the actual \(Q\) faces of \(Z_i\). All old \(Q\) faces have negative Euler characteristic by §1, so each \(D_i\ge1\). The reduced atlas has no empty outside component: every \(Z_i\) contains an actual \(Q\) edge with one true cut vertex on each side. Every actual vertex has such a face, which injects a nonabelian surface free group, so each cut handlebody genus \(g_v\ge2\). In particular there are at least two vertices per exterior component, including when there are parallel edges. As the sole true boundary of \(Z_i\) has genus \(g(F_i)\), ordinary orientable three-manifold Euler characteristic and the actual face gluing give
\[
  1-g(F_i)=\sum_{v\in Z_i}(1-g_v)+D_i,\qquad
  D_i\ge\max\{1,\ 2-(g(F_i)-1)\}.
\]
Thus if there are \(t\) toral and \(j\) higher frontier components, then
\[
                  D\ge2t+j,\qquad D+\kappa\ge2(t+j).
\]
Also \(b\le3D\): a connected orientable nonannular, nondisk face with deficit \(d=-\chi\ge1\) has \(b_{\rm face}=d+2-2g_{\rm face}\le3d\). These counts use actual faces, not formal edge multiplicities.

Two consequences give precise boundaries on this selector.

- If a rank-first minimum has \(r=3\) and original \(g\ge3\), its selected distance is **at most three**. Indeed \(P\) is a four-holed sphere or a twice-holed torus; both actual factor ranks are two, by the minimum-rank bound in the cited atlas and because a surjection from the rank-three surface free group with nontrivial kernel cannot have rank-three free image (Hopficity). Then \(\kappa=0\). The sole-annulus exception would instead have \(b=2\), \(h=g-1\), and \(r=2g-1\ge5\); it does not apply.
- At \(r=4\), both actual factor ranks are three by the same lower and upper rank bounds, and \(b\) is odd. Thus for selected distance at least four the exact excess is \(\kappa=1\) and the unique genus-two exterior compresses. More generally whenever \(D=1\) in the nonannular high-distance case, the old complement is literally one pair of pants or one once-holed torus. The original carrier is respectively \(\Sigma_{g-2,3}\) or \(\Sigma_{g-1,1}\), and the actual outside is connected with a higher compressible frontier and no toral components. In particular these are the only rank-four possibilities at original genus three and the stated distance.

This adds neither a width bound that forces a genus drop nor a recognition theorem. In particular the statement concerns the selected carrier, not every carrier of the same free rank or a carrier chosen by the older complexity rule.
