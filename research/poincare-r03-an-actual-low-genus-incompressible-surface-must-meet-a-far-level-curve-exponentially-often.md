# An actual low-genus incompressible surface must meet a far level curve exponentially often

**R570/R571 — genuine geometric intersection cost.** Let \(Y=H_-\cup_\Sigma H_+\) be a supplied closed orientable irreducible \(3\)-manifold with an actual Heegaard level of genus at least two. Let \(K=\gamma\) be an actual essential level curve, \(d_\pm=d(\gamma,\mathcal D(H_\pm))\), and \(D=\min(d_-,d_+)\). Let \(S\subset Y\) be an actual connected closed orientable incompressible surface of genus \(s\ge1\). Write \(n=i_Y(S,K)\) for the least number of intersections among transverse representatives of \(S\) isotopic to the supplied \(S\), keeping the actual knot \(K\) fixed. Set
\[
          L(0)=1,\qquad L(n)=2+2\log_2 n\quad(n\ge1).
\]
Then at least one of the following holds:
\[
                     D\ \le\ L(n),\qquad
                 d_-+d_+\ \le\ 2s+2L(n).                  \tag{1}
\]
In particular if \(D\ge2\) and \(d_-+d_+>2s+2\), then \(n>0\) and
\[
 n\ \ge\
 2^{\,\min\{(D-2)/2,\ (d_-+d_+-2s-4)/4\}}.                \tag{2}
\]
The same statements apply to a genuine irreducible reciprocal cap of a supplied level knot, measuring \(n\) against the actual new core and using the actual old two disk distances. In this application \(S\) need not miss the core. No existence of such an incompressible surface, or irreducibility of an arbitrary cap, is inferred.

## 1. A normal position retaining the true minimum intersection

Take \(S\) transverse to \(K\) achieving \(n\), and make it transverse to \(\Sigma\) while retaining these intersections with \(K\). At a transverse intersection with \(K\), the tangent plane of \(S\) cannot equal that of the level containing \(K\); a generic perturbation away from such points therefore does the second job without changing their count. Among such representatives achieving \(n\), choose one with the fewest circles of \(S\cap\Sigma\).

There is no circle of intersection inessential in \(\Sigma\). Otherwise choose an innermost one on \(\Sigma\), bounding a disk \(\delta\) whose interior misses \(S\). It bounds a disk \(E\) on \(S\) by the actual injection \(\pi_1S\to\pi_1Y\). The two disks form an embedded sphere after smoothing. It bounds a genuine ball by irreducibility. The connected remainder of \(S\) lies outside the ball: its interior misses this sphere, and if it lay inside, the whole \(S\) would have trivial image in \(\pi_1Y\). Slide \(E\) across the ball to a slightly pushed copy of \(\delta\) on the side of \(\Sigma\) containing the collar of \(S\setminus E\) adjacent to the rim. This is a true isotopy of the embedded \(S\). The copy and its smoothed rim can be taken off \(\Sigma\), since the interior of \(\delta\) misses \(S\), and no other part of \(S\) need change except in the thin rim collar. In particular this isotopy does not introduce any intersections with \(K\subset\Sigma\); it removes the selected circle and any intersection circles on \(E\). The endpoint still achieves \(n\), since it cannot have fewer intersections than the genuine minimum. This contradicts the second minimization. Thus every remaining circle is essential on the actual level.

## 2. The two cases

For every actual intersection circle \(b\) on \(\Sigma\), \(i_\Sigma(b,\gamma)\le n\) by using the observed curves there. If the geometric intersection is zero their curve-graph distance is at most one; otherwise [Hempel, *3-manifolds as viewed from the curve complex*, Lemma 2.1, arXiv physical p. 8](https://arxiv.org/pdf/math/9712220#page=8) gives \(d(b,\gamma)\le2+2\log_2 i_\Sigma(b,\gamma)\). In either case \(d(b,\gamma)\le L(n)\).

If any intersection circle is inessential on \(S\), choose an innermost one there. The actual disk it bounds on \(S\) has interior disjoint from \(\Sigma\); its rim is essential on \(\Sigma\) by §1. Hence this is a genuine meridian disk in one actual bank, and \(D\le L(n)\).

Otherwise all intersection circles are essential on both \(S\) and \(\Sigma\). There must be an intersection since \(S\) cannot inject into a handlebody's free group. Each actual cut piece is incompressible in its bank by the surface-cut injections into \(\pi_1S\) and the actual injection in \(Y\). Each has nonempty boundary and nonpositive Euler characteristic. There is an actual non-boundary-parallel piece \(R_-\) on one side and \(R_+\) on the other: if all pieces on a side were parallel into the actual level, homotope them there rel boundary, and the whole \(S\) would have its inclusion factoring through the opposite handlebody. This would contradict injection, as in [the genuine one-reciprocal survival budget](poincare-r03-survival-in-even-one-actual-reciprocal-cap-forces-the-two-bank-genus-budget.md). For a genuine rim \(b_i\) on each \(R_i\), [Scharlemann Proposition 2.5, printed pp. 328–329](https://msp.org/pjm/2006/228-2/pjm-v228-n2-p07-s.pdf#page=5) applies to this connected essential piece (it is neither a disk nor a boundary-parallel annulus). It gives \(d(b_i,\mathcal D(H_i))\le1-\chi(R_i)\). The two inequalities therefore add to
\[
d_-+d_+\ \le\ 2L(n)+2-\chi(R_-)-\chi(R_+)
          \ \le\ 2L(n)+2-\chi(S)=2L(n)+2s .
\]
This proves (1). Under the stated inequalities \(n=0\) satisfies neither alternative, and solving the two positive-\(n\) alternatives for \(\log_2 n\) gives (2).

For the reciprocal application use the true level parallel \(\lambda_\Sigma\), not an arbitrary longitude. On the actual drilled level product, the cap \(\mu+q\lambda_\Sigma\) replaces the old gluing by an annular \(q\)-twist (up to the orientation sign) on \(\gamma\); this is the actual local calculation in [Feller–Sisto–Viaggi, §2.3](https://arxiv.org/pdf/2304.05990#page=5). The two banks are unchanged, and the twist fixes the indicated level-curve class, so the two distances of that curve in the new level are exactly the supplied old \(d_\pm\). The genuine filled core is isotopic to that level curve: its true capped meridian meets \(\lambda_\Sigma\) once, so the boundary parallel of slope \(\lambda_\Sigma\) runs once along the core through an annulus in the actual solid torus, and is the cuff of the new annular level. Thus the minimum measured against the actual core is the same \(n\) just used. For a separating knot in an actual integral homology sphere \(\lambda_\Sigma\) is the preferred longitude as usual. Along a fixed-genus far sequence, whenever such surfaces of uniformly bounded genus are supplied in irreducible recipients, the bound forces their minimum intersections with the actual core to grow at least exponentially in the smaller marked disk distance. ∎