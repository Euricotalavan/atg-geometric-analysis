# Two fixed actual Torelli motions give an additive distance law at all bilateral restoration stages

Let \(M=A\cup_\Sigma B\) be a fixed actual genus-\(g\ge2\) Heegaard splitting of distance \(d_0\ge2\), with a supplied full core presentation in each bank. Write \(G=\{1,\ldots,g\}\), and denote by \(A_I,B_J\) the true banks with precisely the indexed tubes restored at their actual old meridians. In particular \(A_G=A,\ B_G=B\). There are **two fixed actual homeomorphisms** \(f_A,f_B\) of the respective filled banks, Torelli on the old level and inducing the identity on both based filled bank groups, with positive stable curve-graph lengths \(\tau_A,\tau_B\), such that
\[
\begin{split}
 &d_\Sigma\bigl(\mathcal D(f_A^m(A_I)),\mathcal D(f_B^n(B_J))\bigr)\\
 &\hspace{14mm}=\mathbf 1_{I\ne G}|m|\tau_A+
                 \mathbf 1_{J\ne G}|n|\tau_B+O(1)
                       \qquad ((I,J)\ne(G,G)).
\end{split}
\]
The error is independent of both signed integers \(m,n\) and all subsets \(I,J\). At \((G,G)\) the actual splitting and the distance \(d_0\) are unchanged. The maps may be chosen to retain any previously prescribed bounded finite-target assignments, in addition to their actual oriented core words and integral peripheral homology.

In particular, along \(m=n\to+\infty\), all proper actual exteriors are hyperbolic. In any order of individual genuine meridian restorations, there are exactly two potentially unbounded distance drops: when the last remaining tube in the \(A\)-bank is restored the drop is \(m\tau_A+O(1)\), and when the last in the \(B\)-bank is restored the drop is \(n\tau_B+O(1)\). At every other step the drop is uniformly bounded. The order of the two bank-terminal steps need not be fixed.

## 1. Two independent motions with separated endpoint neighborhoods

In each actual filled bank take the separating meridian rim \(e_A\) or \(e_B\) furnished by [the elementary simultaneous diskbusting criterion](poincare-r03-one-actual-separating-meridian-diskbusts-every-proper-restored-core-bank.md). It diskbusts all the actual proper compressionbodies on its own side. It also diskbusts the entire opposite filled handlebody, because the original splitting has distance at least two. These two genuine old disk rims are distinct for the same reason.

For the \(A\)-motion consider the finite union of the closed projective limit sets of the proper \(A_I\) and the whole opposite \(B\); take the reciprocal set for the \(B\)-motion. These are the old actual positive levels and spotless compressionbodies. Published Masur–Schleimer Theorem 10.1 and the [measured annular collar exclusion, §1](poincare-r03-one-actual-torelli-motion-drives-a-fixed-full-core-drill-to-linearly-growing-distance.md#1-a-real-collar-exclusion-not-automatic-continuity-of-annular-projection) imply that the first union misses \([e_A]\) and the second misses \([e_B]\). Choose disjoint projective open neighborhoods of these two points, missing their respective unions. On each bank separately use [the true two-separating-disk construction, §2](poincare-r03-one-actual-torelli-motion-drives-a-fixed-full-core-drill-to-linearly-growing-distance.md#2-build-one-actual-filling-pair-of-separating-b-meridians): move a real second filling meridian toward the first by its disk twist, then take large opposite signed twists on the actual two-cylinder model. Both projective endpoints of the resulting one motion on that bank lie in its chosen neighborhood and outside the indicated disk limits. The two motions have four distinct curve-graph endpoints. Indeed the pseudo-Anosov endpoints are uniquely ergodic, so a shared support across the two banks would give the same projective point in the two disjoint neighborhoods.

Realize each motion by the genuine separating disk twists in its own filled bank, based off their collars. Split no old gluing and carry no tube from one bank to the other: the two motions independently move the actual embedded tubes and their true meridians in the same fixed \(M\). Restoring a marked subset commutes with this actual ambient transport, giving the pieces displayed in the statement. Each boundary action is Torelli and the two filled based group actions are the identity. The [two-bank markings calculation, §2](poincare-r03-one-fixed-strong-splitting-has-actual-bilateral-drills-deep-at-every-proper-restoration.md#2-exact-unchanged-markings) applies to these maps; for a finite target bound take a fixed common positive power killing their permutations of all such marked boundary assignments. The endpoints stay put, and each \(\tau\) is multiplied by the actual power taken.

## 2. The two moving junctions give additive, not merely coarse-multiplicative, growth

Work in \(X=\mathcal C^1(\Sigma)\) with the usual graph metric and a fixed vertex \(o\). Put \(x=f_A^m o\), \(y=f_B^n o\), \(D_A(m)=d(o,x)\), \(D_B(n)=d(o,y)\). A hyperbolicity constant \(\delta\) is chosen for the Gromov-product inequality. Since the four bank endpoints are distinct, there is one bound \(K_0\) on \((x\mid y)_o\) for all \(m,n\): an unbounded sequence of products would force both absolute exponents to tend to infinity, with fixed signs on a subsequence, and the two associated boundary points to agree. This does not require properness of \(X\). Consequently
\[
                 d(x,y)=D_A(m)+D_B(n)+O(1).
\]
The [single-orbit near-additivity, §3](poincare-r03-one-actual-torelli-motion-drives-a-fixed-full-core-drill-to-linearly-growing-distance.md#3-exact-slope-and-actual-marked-restorations) gives \(D_A(m)=|m|\tau_A+O(1)\) and \(D_B(n)=|n|\tau_B+O(1)\), including negative integers by symmetry of the displacement.

Suppose both \(I,J\) are proper. For every \(a_0\in\mathcal D(A_I)\), \(b_0\in\mathcal D(B_J)\), put \(a=f_A^m a_0\), \(b=f_B^n b_0\). The following identities retain the actual moving directions:
\[
\begin{aligned}
 (f_A^{-m}y\mid f_A^{-m}o)_o&=(y\mid o)_x
                              =D_A(m)-(x\mid y)_o,\\
 (f_B^{-n}x\mid f_B^{-n}o)_o&=(x\mid o)_y
                              =D_B(n)-(x\mid y)_o .
\end{aligned}
\]
As \(|m|\to\infty\) with fixed sign, the first right hand side tends to infinity uniformly over **all** \(n\). Thus \(f_A^{-m}y\) tends to the corresponding backward endpoint, uniformly in the boundary sense expressed by these products. That endpoint is not an accumulation point of any proper \(A_I\) disk set, by the projective exclusion and Klarreich's boundary identification as used in the cited §3. The hyperbolic product inequality therefore bounds \((a_0\mid f_A^{-m}y)_o=(a\mid y)_x\) uniformly for \(|m|\) sufficiently large and every \(n\). Otherwise an unbounded sequence with \(|m|\to\infty\) forces disks to accumulate at that endpoint. The finitely many bounded \(m\) also cause no problem: \(a\in\mathcal D(A)\) because the real \(f_A\) extends the filled \(A\), and the two \(B\)-endpoints avoid that **whole** disk limit. Hence \((a\mid y)_o\) is bounded uniformly, and changing the base from \(o\) to \(x\) costs at most the bounded \(D_A(m)\). The mirrored argument proves a uniform bound on \((x\mid b)_y\). Taking maxima gives a single \(K\) for both estimates and every subset.

For \(L=d(x,y)>2K+\delta\), the first estimate gives
\[
 d(a,y)\ge d(a,x)+L-2K,\qquad (a\mid x)_y\ge L-K .
\]
Since \((x\mid b)_y\le K\), the product inequality implies \((a\mid b)_y\le K+\delta\). Hence
\[
                 d(a,b)\ \ge\ d(o,a_0)+L+d(o,b_0)-4K-2\delta .
\]
If \(L\le2K+\delta\), the weaker lower bound \(d(a,b)\ge L-(2K+\delta)\) suffices for the disk-set distance. A fixed actual comparison disk on each side supplies the upper bound \(L+O(1)\) by the triangle inequality; there are just finitely many old sets. Their distance is therefore \(L+O(1)\), proving the sum formula when both sides are proper. If \(I=G\), the actual group of \(A\)-motions preserves its full disk set; apply the one-motion two-endpoint estimate to \(\mathcal D(A)\) and \(\mathcal D(B_J)\), using exactly the already chosen \(f_B\). If \(J=G\), do the mirror argument. If both banks are full, the disk sets are the old ones.

For large \(\min(|m|,|n|)\) the proper actual exteriors have distance at least three and only toral boundary, so [the distance-three compressionbody criterion](poincare-r03-actual-distance-three-compressionbody-drills-have-a-uniform-short-meridian-filling-tree.md) gives their hyperbolicity, not an assertion about the full restoration. Along any restoration order the true disk sets only enlarge on the side being filled. The only steps changing an indicator in the formula are the two bank-terminal ones; subtraction, with the same uniform error, yields the stated distance-drop law.