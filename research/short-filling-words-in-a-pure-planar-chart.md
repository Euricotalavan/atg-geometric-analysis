# Short filling words in a pure planar chart

Let $Q$ be a closed oriented irreducible simply connected $3$-manifold, conditionally of Heegaard genus $G\ge3$. Use a pure planar bundle exterior on $b$ tori, one rim per torus, with positive actual meridian degrees after orientation. Write
$$
                  d=G+1,\qquad s=b-d>0 .
$$
Call a component good if it bounds an embedded disk in $Q$. Let $n$ be the number of other components. No joint disks are prescribed. Let $S$ be a set of $s$ components contained together in one ball. Denote the retained labels by $C$, the filled manifold after these page caps by $Y$, the retained knots there by $K'_h$, and the inverse sections by $J_i$.

We first record a descent test with the actual penalty for losing disks, then apply the peripheral word theorem to these inverse sections. The descent test by itself does not require pseudo-Anosov monodromy.

## 1. Good labels which one section must affect together

The closed comparison in the ball is the known sphere and $Y\cong Q$ by the [local cap and two-product bounds](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/exterior-genus-and-unlinks-at-the-local-bound.md). Each section individually is an unknot in the new ball. The new page has $d$ rims and the filling gives a minimal splitting. All retained knots are nonlocal in $Y$, with incompressible exterior tori by [the spine argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md). In particular the new value of $n$ is $d$.

For each $h$ that was good in $C$, set
$$
                      P_h=\pi_1(Y-\operatorname{int}\nu K'_h).
$$
Draw an edge from $i\in S$ to $h$ if $J_i$ is nontrivial in $P_h$. Paths matter only up to conjugacy. **Each originally good $h$ has at least one edge.** Indeed if all $J_i$ died, then all the old filling slopes at the drilled sections would die in $P_h$. Thus the old knot group would map onto $P_h$. The former is cyclic by the old disk and simple connectivity. The latter contains a torus group, a contradiction. This is the individual form of the [old filling quotient](https://github.com/Euricotalavan/atg-geometric-analysis/blob/71fb45381a0b04a2597b36097a92a84fc4bbe0dd/research/coprime-weights-over-every-inverse-meridian-target.md).

Call a section meridional if it is isotopic to an actual retained meridian in the exterior of the retained link, forgetting the other sections. Such a section has at most one edge. Thus if every section has at most one edge, the number $g_C$ of originally good labels in $C$ is at most $s$. In this case $n\ge d-s$, so
$$
                           (2d,d)<(b+n,b)
$$
in lexicographic order. The actual page capping of $S$ realizes the left side in the same source. In particular the test works whenever all retained labels have weight one, by the [meridian assignment using unit contacts](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/sections-with-only-unit-contacts-and-the-number-of-nonlocal-pairs.md).

Consequently in a minimum of $(b+n,b)$ among such same-source charts admitting these competitors, the following hold if $S$ exists.

* $b+n<2d$, so $s<d$ and $g_C\ge d-n>s$.
* Let $u$ be the number of nonmeridional sections. Then $u>0$. Some single nonmeridional section is nontrivial in at least
$$
                      1+\left\lceil\frac{g_C-s}{u}\right\rceil
$$
different groups $P_h$. Indeed the other $s-u$ sections can cover at most $s-u$ good labels. Every ball containing this section must meet each of those retained knots, since a disjoint ball kills its class.
* There is a heavy retained label. For **every** nonmeridional section and every ball containing it some heavy retained knot has at least $G+1$ physical inside intervals by [the contact theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/c3aa6d5b8d3a3d24ff17c03fdbbae246891f1f6d/research/repeated-heavy-contacts-in-every-section-ball.md). The heavy label can vary. For the section in the previous item the same ball meets all the indicated originally good labels as well.

This comparison is for the specified penalty. A minimum requiring all original spectator disks need not admit the $d$-rim chart.

## 2. A prong test for individual assignments

Now assume the original monodromy is pseudo-Anosov and let $p_i$ be the number of prongs at the $i$ puncture. If
$$
                         p_j\ge2\quad(j\in S-\{i\}),                    \tag{1}
$$
then $J_i$ cannot be meridional. In particular if all retained labels are units, at least **two** elements of $S$ must have one prong.

Indeed after the indicated caps the bundle exterior of $K'_C\cup J_i$ still has pseudo-Anosov return. Restoring a puncture with at least two prongs extends the invariant foliations over the point, a regular point for two prongs. The retained and $i$ tori still give the same marked slopes. A meridian isotopy gives an embedded annulus between the $i$ torus and a retained torus, by drilling the end circle of the parallelism. This annulus is essential by incompressibility of the tori and distinctness of its ends. The pseudo-Anosov bundle interior is hyperbolic by the fibered hyperbolization theorem, so there is no such annulus.

Consequently if $S$ has no one-prong element, **each** of its sections has the contact conclusion in §1. If it has exactly one such element, at least that section does. This statement uses no minimum or original disks.

## 3. How many other section points an assignment must cross

One can test this in the same exterior **without** assuming (1). Give its tori the new filling slopes, the page slopes at $S$ and the old meridians at $C$. This is now a link in the homology sphere $Y$. Its total degeneracy intersections are
$$
                   p_j\quad(j\in S),\qquad d_h=\Delta(\mu_h,D_h)
                                      \quad(h\in C).
$$
The suspension exterior itself has not changed. Write $A_1=\{j\in S:p_j=1\}$, and write $\lambda_i^*$ for the preferred longitude of $J_i$ in $Y$. Define
$$
                 e_i=\mathbf1_{\{\Delta(\lambda_i^*,D_i)>0\}},\qquad
                 w_h=\max(0,2-d_h).
$$
Suppose $J_i$ is meridional at $h$. Take any actual meridian annulus from $J_i$ to that torus in the retained exterior. Put it transverse to the other sections, and let $l_i$ count all hits on $J_{A_1-\{i\}}$. Then
$$
                       l_i\ge \max(1,\,2+e_i-w_h),\qquad
             l_i\equiv\sum_{j\in A_1-\{i\}}
                         \operatorname{lk}_Y(J_i,J_j)\pmod2.            \tag{2}
$$

For the first bound by one, if the annulus missed this sublink we could keep exactly those other punctures, filling only the other sections with at least two prongs. The annulus persists in this pseudo-Anosov bundle after drilling $J_i$, contradicting §2. For the second bound, cap the annulus by the meridian disk at $h$. This disk for $J_i$ has just one retained hit, of cost $w_h$. Its other hits of positive cost are precisely the $l_i$ hits of cost one. Apply the [short word estimate, §1](short-degeneracy-contacts-on-actual-disks.md) to this new marked link. Intersection modulo two with the other inverse sections gives the congruence, since their curves miss the small retained tube.

For example if $e_i=1$, $d_h\ge2$ and the linking sum in (2) is even, every assigning annulus crosses these other one-prong sections at least **four** times. Even with no knowledge of $e_i$, an even sum always forces at least two hits. Disjoint disks for some inverse sections in the ambient ball do not imply that an assigning annulus avoids them.

## 4. Reading the test from the old markings

For clarity the data in (2) require no simultaneous annuli. Use $Z$ for the symmetric matrix of old linkings with zero diagonal, and $A=\operatorname{diag}(c)-\operatorname{diag}(m)Z$ as in the [old basis calculation](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). The principal matrix $A_S$ is unimodular. On the $i$ torus choose
$$
             \tau_i=u_i\mu_i+v_i\lambda_i,\qquad m_i u_i+c_i v_i=1.
$$
Then $(\rho_i,\tau_i)$ is an integral oriented basis relative to $(\mu_i,\lambda_i)$, and $\tau_i$ has time one. With $E_i$ the coordinate row in the $S$ columns put
$$
                 R_i=(u_i E_i+v_i Z[i,S]) A_S^{-1}.
$$
The new longitude is $\lambda_i^*=\tau_i-R_i[i]\rho_i$. In fact the class of $\tau_i$ in the exterior of the selected sublink has old row $u_i E_i+v_i Z[i,S]$, while the new meridian rows are $A_S$. Subtracting the self coefficient gives exactly the preferred longitude. The other entries of $R_i$ give the mutual linkings up to choices of signs, sufficient for (2).

Choose the overall sign so $D_i=a_i\rho_i+p_i\tau_i$. Then
$$
                   e_i=0\quad\Longleftrightarrow\quad
                                      a_i+p_i R_i[i]=0 .
$$
In particular $e_i=1$ if the return permutes the $p_i$ prongs nontrivially, since in that case $p_i$ does not divide $a_i$. The formulas distinguish a test of the inverse **preferred** slope from a test just of the page slope. The geometric prerequisite remains an actual saturated local set.
