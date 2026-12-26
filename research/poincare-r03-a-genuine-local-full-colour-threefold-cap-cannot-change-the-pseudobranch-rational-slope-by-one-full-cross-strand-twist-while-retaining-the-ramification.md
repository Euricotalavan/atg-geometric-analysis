# A genuine local full-colour threefold cap cannot change the pseudobranch rational slope by one full cross-strand twist while retaining the ramification

**R579 — stronger local slope obstruction, allowing the actual pseudobranch tangle stabilizer.** Supply exactly the genuine two-trivial-arc, distinct-transposition simple threefold ball covering \(E\to N\) of [the three-map Hurwitz register](poincare-r03-the-actual-local-four-point-threefold-cover-has-a-three-map-hurwitz-register-and-a-cross-strand-pseudobranch-twist-obstruction.md). Let \(r_0,p_0\) be the true ordinary rational-tangle meridian slopes for, respectively, the two actual ramified arcs \(R\) and two actual pseudobranch arcs \(P\) of \(E\), viewed on their separate four-marked spheres (the slope is equivalently in the ordinary double-branch torus of the indicated two trivial arcs). They have the same partition of the four labels, but they are slopes on distinct marked spheres.

Supply an essential curve \(c\) on the actual \(P\)-only four-point sphere with \(\Delta(c,p_0)=1\) in its genuine double-cover torus slope coordinates, equivalently its minimum geometric intersection with the true four-point meridian curve is two. This is an actual simple cross-strand twist direction, and its partition is different from the old pseudobranch arc-pair partition. Suppose a pure actual liftable downstairs boundary homeomorphism has its \(R\)-only lift preserving \(r_0\), and the **new \(P\)-only rational tangle slope** equals \(T_c^k(p_0)\), where \(T_c\) is a genuine full Dehn twist on that four-point sphere and \(k\in\mathbb Z\). Then
\[
                              |k|\in\{0,2\}.
\]
In particular \(k=1\) and \(k=-1\) are impossible even when one allows the full pure pseudobranch tangle-slope stabilizer, rather than requiring the whole \(P\)-only mapping class to equal the twist. The two nonzero values here are only candidates in this necessary theorem. No assertion about arbitrary nonadjacent crossing directions, arbitrary ambient knot crossing changes, nonpure replacements, or a global move sequence is made.

## 1. Genuine loop and slope markings

Use the three based maps \(\mu,\lambda,\nu:U\to V\) of the preceding register, where \(U=\mathbb P^1-\{0,1/3,1/2,2/3,1,\infty\}\) and \(V=\mathbb P^1-\{0,1,\infty\}\). Thus \(\mu_*\) identifies \(\pi_1(U)\) with the genuine pure liftable subgroup, \(\lambda_*\) is its actual ramified-only lift, and \(\nu_*\) its actual pseudobranch-only lift. Adopt loop products which traverse the first factor and then the second. Use the inverse-endpoint point-pushing convention to identify these loop groups with mapping classes acting on slopes on the left, so the identifications are homomorphisms with this loop-product convention. A generator given by a peripheral positive loop is a full pure twist, with a simultaneous consistent choice of twist sign. Reversing this convention changes signs, not the absolute-value conclusion.

Relabel the old actual downstairs arc pair as the labels \(0\) and the moving fourth point, keeping the other pair labeled \(1,\infty\). The actual downstairs separating disk between the two trivial arcs has a boundary twist lifting to the actual three disjoint disk twists: the boundary monodromy is trivial because each side contains the two ends of one and the same local transposition. Its three preimage disks are genuine disks by the ordinary covering of this disk, disjoint from the branch set. Hence the downstairs primitive full twist is liftable, and its lifted map extends over the actual branched ball retaining both families of arcs. It fixes \(r_0,p_0\). The actual parameter loop for this primitive downstairs peripheral twist is a nonzero primitive peripheral loop at the unique degree-one puncture of \(\mu\) over label \(0\), namely \(b=0\). This follows by lifting the actual peripheral annulus, as in the three-map register. Use its positive orientation as the chosen peripheral generator. The actual \(\lambda_*,\nu_*\) images are respectively degree-one and degree-three powers of their primitive peripheral twists. Each must be about its respective actual old tangle meridian, as a nonzero full twist fixes only its own essential slope. (Equivalently the boundary lifts preserve the actual double-branched solid-torus meridians.)

We may transport the actual markings along a parameter path to a real basepoint \(b_*\in(0,1/3)\), for example \(b_*=1/6\), so that the preceding actual peripheral class at \(b=0\) becomes its usual based positive meridian accessed along this interval. Indeed choose the access path determining that given peripheral conjugacy class, and meet the real interval in a small punctured disk about \(b=0\). This gives a change of basepoint conjugating that class to the desired one; extend along the interval to \(b_*\). The genuine continuation of the three marked coverings transports all slopes in this change of basepoint. In particular the transported \(r_0,p_0\) are exactly the slopes fixed by the standard loops about \(0\) in their respective normalized four-point parameter surfaces. We make this choice once for the proof, carrying the supplied \(c\) along the same marking. No assumption that its initial abstract label alone identified its slope has been made.

On the \(P\)-surface use \(x,y\) for the free group generators given by positive loops about \(0,1\) accessed along the intervals from the real basepoint \(\nu(b_*)\in(0,1)\), respectively; in mapping-class terms these are the corresponding primitive full twists. Thus \(x\) generates the full pure stabilizer of \(p_0\). The curve fixed by \(y\) intersects \(p_0\) twice on the four-point sphere, once on the double-branch torus in slope determinant coordinates, since the two point-pushing arcs to labels \(0,1\) have a single common endpoint and otherwise are disjoint. The four-point torus slope identification, including the pure level-two group and its peripheral stabilizers, is the same one used in [Farb–Margalit, *A Primer on Mapping Class Groups*, Proposition 2.6–2.7, printed pp.55–56](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=73) and in the preceding Hurwitz theorem. In this genuine torus coordinate, the full sphere twist \(x\) acts by a double integral shear about \(p_0\). Thus among slopes of determinant one from \(p_0\), those with the endpoint-pair partition of the \(y\)-curve form the single orbit of that curve under \(x^n\), \(n\in\mathbb Z\): in a basis with \(p_0=(1,0)\) and the \(y\)-curve \((0,1)\), they are the primitive unoriented vectors \((2n,1)\) after possibly reversing the shear sign. The other determinant-one slopes have the other nonold partition. If necessary exchange the labels \(1,\infty\) of the other original arc and repeat the same normalization and transport. This makes the partition of the supplied \(c\) that of the \(y\)-curve, without changing the old arc-pair labels \(\{0,\text{moving}\}\). Both distinct crossing pairings are therefore covered by the argument, and \(c\) is the curve for the primitive twist
\[
                              y_n=x^n y x^{-n}
\]
in the resulting loop convention.

Let \(X,Y\) be the analogous primitive positive peripheral generators in the \(R\)-surface at its real basepoint \(\lambda(b_*)\). The actual \(R\)-stabilizer is \(\langle X\rangle\). For the actual parameter class \(g\in\pi_1(U,b_*)\) of the proposed boundary replacement, our hypotheses on the two slopes give precisely
\[
             \lambda_*(g)\in\langle X\rangle,\qquad
             \nu_*(g)=x^n y^k x^{m-n}\quad\text{for some }m\in\mathbb Z .
 \tag{1}
\]
The second equality uses the full right stabilizer of \(p_0\): equality of \(\nu_*(g)(p_0)\) and \(y_n^k(p_0)\) is equivalent to \(\nu_*(g)=y_n^k x^m\). The possible simultaneous twist-sign convention only replaces \(k\) by \(-k\). We will use the necessary consequence of the first equality that the winding number about label \(1\) in the \(R\)-group abelianization is zero.

## 2. Actual index-four covering monodromy and the residual-word calculation

For the genuine unbranched degree-four map
\[
                       \nu(b)=\frac{b^3(2-3b)}{(1-2b)^3},
\]
the actual starting sheet \(A=b_*\) belongs to the threefold \(x\)-orbit at \(b=0\). Indeed \(\nu\) maps the real interval \((0,1/3)\) monotonically onto \((0,1)\), since it has no critical point over this interval, and the endpoint values and local multiplicities are \(0\) of degree three and \(1\) of degree one. Thus the \(y\)-peripheral monodromy fixes \(A\): the actual \(y\)-loop there lifts around the degree-one puncture \(b=1/3\). The other \(y\)-orbit has order three (the puncture \(b=1\)). Label the \(x\)-orbit \(A,B,C\) in its actual cyclic order \(A\to B\to C\to A\), and the fourth sheet \(D\). The actual permutation for \(y\) must be \((B D C)\), not \((B C D)\): the peripheral product \(xy\) is the inverse of the positive peripheral about \(\infty\) and has one orbit of length three and one fixed sheet by the actual puncture degrees; traversing \(x\) then \(y=(B C D)\) would instead give two transpositions. Hence in this actual convention
\[
             x=(A B C),\qquad y=(B D C),\qquad
             xy \text{ fixes } B .
 \tag{2}
\]
The fixed sheet of \(xy\) corresponds to the degree-one \(\nu\)-puncture over \(\infty\), namely \(b=\infty\).

The actual peripheral class at \(b=0\) in \(\pi_1(U,b_*)\) maps to \(x^3\) under \(\nu_*\) and to \(X\) under \(\lambda_*\). Conjugating \(g\) by a power of this genuine element preserves the first condition of (1), and changes \(n\) by a multiple of three without changing \(k,m\). We can therefore reduce to \(n=0,1,2\).

For a word on the right side of (1) to belong to the actual image of \(\nu_*\), its based lift according to (2) must close at \(A\). We now compute the additional required zero \(Y\)-coordinate of its actual \(\lambda_*\) image. Every peripheral loop used below is a genuine lift about one of the six punctures; its \(\lambda\)-degree is one, and its label agrees with the corresponding \(\nu\)-label by the exact table in the three-map register. A positive peripheral loop about \(1\) has \(Y\)-coordinate \(+1\); a positive loop about \(\infty\) has \(Y\)-coordinate \(-1\); a loop about \(0\) has \(Y\)-coordinate zero. These statements hold after any access-path conjugation.

* If \(n=0\), the word is \(y^k x^m\). Since \(y\) fixes \(A\), closure requires \(m=0\bmod3\). Its lifted factors are the peripheral loop about \(b=1/3\) to power \(k\) and the loop about \(b=0\) to power \(m/3\). Thus the actual \(\lambda_*\) image has \(Y\)-coordinate \(k\). This forces \(k=0\).

* If \(n=1\) or \(n=2\) and \(k=0\bmod3\), closure requires \(m=0\bmod3\). The factors
\[
          (x^n y^3 x^{-n})^{k/3}(x^3)^{m/3}
\]
lift to based peripheral powers about \(b=1\) (the threefold \(y\)-orbit) and \(b=0\), respectively. The actual \(Y\)-coordinate is \(k/3\), so again \(k=0\).

* If \(n=1\) and \(k\ne0\bmod3\), starting at \(A\) the initial \(x\) reaches \(B\); only \(y^{-1}\) among the two nontrivial residues sends \(B\) to the remaining \(x\)-orbit rather than to \(D\). Closure therefore requires \(k=3a-1\) and \(m=3d-1\) for integers \(a,d\). The exact factorization of the loop is
\[
 x y^k x^{m-1}
       = (x y^3 x^{-1})^a
         (x y^{-1}x^{-2})(x^3)^d .
\]
The middle word is \(x(xy)^{-1}x^{-1}\), the actual positive \(\infty\)-peripheral conjugated along the \(x\)-path to the fixed sheet \(B\) of \(xy\). Hence it is the positive primitive peripheral of \(b=\infty\) with a genuine access path. The three \(\lambda_*\) factors have respective \(Y\)-coordinates \(a,-1,0\). Zero total gives \(a=1\), and so the only allowed nonzero candidate is \(k=2\).

* If \(n=2\) and \(k\ne0\bmod3\), the initial \(x^2\) reaches \(C\); only \(y\) among the nontrivial residues sends \(C\) to the other sheet in the \(x\)-orbit. Closure requires \(k=3a+1\) and \(m=3d+1\). Then
\[
 x^2 y^k x^{m-2}
       = (x^2 y^3 x^{-2})^a
         (x^2 y x^{-1})(x^3)^d .
\]
The middle word is \(x(xy)x^{-1}\), the **negative** primitive \(\infty\)-peripheral on the same fixed sheet \(B\). Here the \(\lambda_*\) coordinates about \(1\) are \(a,+1,0\). Thus \(a=-1\), with the sole allowed nonzero candidate \(k=-2\).

This yields the exact necessary residue table \(k=0\) for \(n=0\bmod3\), \(k\in\{0,2\}\) for \(n=1\bmod3\), and \(k\in\{0,-2\}\) for \(n=2\bmod3\) in the chosen loop convention and labels. In particular \(|k|=1\) is impossible for either genuine crossing pairing, even after allowing arbitrary \(m\) in the actual \(P\)-meridian stabilizer. The abelianized \(\lambda_*\) test was used only as a necessary condition for ramification retention; the table has not asserted nonabelian word equality or actual occurrence of its two nonzero candidates. \(\square\)
