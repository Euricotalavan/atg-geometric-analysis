# The actual contact vector of a closed incompressible surface bounds both banks of a level multicurve

**R571 — a componentwise actual contact budget.** Let \(Y=H_-\cup_\Sigma H_+\) be a supplied closed orientable irreducible \(3\)-manifold with an actual genus-at-least-two Heegaard level and a nonempty actual disjoint essential multicurve \(L=\gamma_1\sqcup\cdots\sqcup\gamma_r\subset\Sigma\). Let \(S\) be a supplied connected orientable embedded closed incompressible surface of genus \(s\ge1\). Among transverse representatives isotopic to \(S\) with the actual \(L\) held fixed for counting, choose any **coordinatewise undominated realized** contact vector \(n_j=|S\cap\gamma_j|\): no representative has counts at most these in all components and strictly smaller in one. A minimum of the total (or of any positive weighted total) supplies such a vector. No simultaneous attainment of the separate componentwise minima is assumed. Set
\[
 L_0(0)=1,\qquad L_0(n)=2+2\log_2 n\quad(n\ge1),\qquad
 B_i=\max_j\bigl(d_{\mathcal C(\Sigma)}(\gamma_j,\mathcal D(H_i))-L_0(n_j)\bigr)
 \quad(i=-,+).
\]
Then either \(\min(B_-,B_+)\le0\) or
\[
                               B_-+B_+\le2s.
\]
In particular when both bank budgets are positive, every pair of actual cuffs \(a,b\), which may be different, satisfies
\[
   d(\gamma_a,\mathcal D(H_-))+d(\gamma_b,\mathcal D(H_+))
                       \le 2s+L_0(n_a)+L_0(n_b).
\]
The same theorem applies after any genuine simultaneous level-unit filling of a supplied disjoint level multicurve, provided the actual resulting closed recipient is irreducible, using the actual full collection of filled cores and the original bank-cuff distances. These are true level framings, not arbitrary preferred slopes. No incompressible-surface existence or irreducibility of arbitrary fillings is asserted.

## 1. The normal position retains every actual count

Make the actual representative transverse to \(\Sigma\), retaining its given transverse intersections with \(L\), and minimize the number of intersection circles with \(\Sigma\) among all such representatives having the chosen vector. This is possible because at each transverse intersection with a cuff the tangent plane of \(S\) cannot equal the actual level plane; elsewhere use a small generic perturbation that introduces no new cuff hits. If a circle were inessential on \(\Sigma\), choose an innermost one there, bounding an actual disk \(D\) whose interior misses \(S\). It bounds an actual disk \(E\) on \(S\) by incompressibility. The resulting genuine embedded sphere bounds a ball by the supplied irreducibility. The remainder of the connected \(S\) lies outside that ball, for otherwise its entire fundamental group would map trivially to \(Y\). Slide \(E\) across the ball to a slight parallel of \(D\) entirely off \(\Sigma\), smoothing its rim towards the side entered by the collar of the remaining \(S\). This is exactly the actual innermost-ball move of the [one-curve minimum-contact theorem, §1](poincare-r03-an-actual-low-genus-incompressible-surface-must-meet-a-far-level-curve-exponentially-often.md). Since all the actual \(\gamma_j\) lie in \(\Sigma\), this one move introduces no endpoint intersections with **any** of them. The vector of terminal counts is coordinatewise at most the original, hence equal by its specified undominated property. The fewer intersection circles then contradict the choice of representative. Thus every actual circle of \(S\cap\Sigma\) is essential on \(\Sigma\).

For any one such circle \(b\), its geometric intersections with \(\gamma_j\) are at most \(n_j\), by the actually observed transverse representatives: all of its intersections with that particular cuff are among the recorded intersections of \(S\) with that cuff. By [Hempel, Lemma 2.1, physical p.8](https://arxiv.org/pdf/math/9712220#page=8) for positive intersection, and by disjointness otherwise,
\[
                               d(b,\gamma_j)\le L_0(n_j)
                         \qquad\text{for every }j.
\]

## 2. The genuine bank disks or two essential pieces

If an actual seam circle is inessential on \(S\), choose an innermost one there. Its true disk on \(S\) lies in one actual bank \(i\) and has an essential rim in \(\Sigma\). For that bank the bound just proved gives \(d(\gamma_j,\mathcal D(H_i))\le L_0(n_j)\) for every actual \(j\) at once, hence \(B_i\le0\).

Otherwise the intersection circles are essential on both surfaces. There is at least one such circle, since an injected closed surface group of positive genus does not inject into a handlebody's free group. The true cut pieces are incompressible in their banks by the surface-cut injections and the injection of \(S\) in \(Y\); every piece has nonempty boundary and nonpositive Euler characteristic. There is a connected non-boundary-parallel piece \(R_i\) in each bank: if all pieces on that side were parallel into the actual full level, their relative-boundary product homotopies would factor the entire inclusion of \(S\) through the other actual handlebody, violating injection. This only uses homotopies of the pieces, not disjoint simultaneous parallelisms. For any genuine rim \(b_i\) of the connected essential \(R_i\), [Scharlemann, Proposition 2.5, printed pp.328–329](https://msp.org/pjm/2006/228-2/pjm-v228-n2-p07-s.pdf#page=5) gives
\[
                      d(b_i,\mathcal D(H_i))\le1-\chi(R_i).
\]
The bound on \(d(b_i,\gamma_j)\) holds for every \(j\) simultaneously. Thus \(B_i\le1-\chi(R_i)\), even if the indices of the maxima differ on the two banks. Summing and using that all other actual pieces have nonpositive Euler characteristic yields
\[
                B_-+B_+\le2-\chi(R_-)-\chi(R_+)
                         \le2-\chi(S)=2s.
\]

For the cap application, drill the actual original multicurve and take primitive \(s_j=\mu_j+q_j\ell_j\), where \(\ell_j\) is the true level parallel on the \(j\)th port. The actual deleted annular product and local cut-and-reglue identity of [the marked simultaneous level-unit theorem, proof](poincare-r03-survival-in-a-genuine-simultaneous-level-unit-cap-forces-the-maximum-two-bank-disk-budget.md) reglued separately in the disjoint annuli gives exactly the level gluing by the product of the signed rim twists. The local identity itself does not require that theorem's joint disk-busting assumption. The actual two bank handlebodies and each cuff class persist, so all respective distances still have the same values. In each true solid torus the level parallel intersects the actual filling disk once and is therefore joined by a real annulus to that genuine filling core. These annuli are in disjoint actual solid tori, so the entire core multicurve is isotopic to the resulting level multicurve at once. Transporting \(S\) and its relative count register by that ambient isotopy gives exactly the stated simultaneous level-unit application. \(\square\)