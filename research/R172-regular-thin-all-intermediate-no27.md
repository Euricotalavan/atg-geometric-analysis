# R172: a regular thin five-site exterior is impossible with two exact off-spine siblings

**Theorem.** Let p,q be two distinct labels in one open page of a literal Euclidean book. Let five exterior labels occupy three other open pages with occupancies 2+2+1, with all exterior mutual distances and all ten p,q-to-exterior wires matching a curvature −1 hyperbolic table. No constraint is imposed on the p–q wire. Suppose the configuration has a physical scale \(\varepsilon\to0\), with bounded rescaled folded coordinates, the five exterior marks tending to five distinct longitudes on a limiting spine, and both p and q at physical page depth bounded below by a positive constant times \(\varepsilon\). Suppose every exterior physical depth is \(o(\varepsilon)\). This sequence is impossible, even if p and q coalesce relative to the scale \(\varepsilon\).

For the 27-wire \(3+2+2+1\) slate with the omitted own sibling wire, the third triple-page label never enters the proof. Remaining cases include coalescing exterior longitudinal locations, exterior depth at a genuinely linear scale, or one of p,q losing its off-spine depth guard. The theorem concerns only literal metrics.

The critical-cubic proof rules out any subsequence with exterior maximum \(O(\varepsilon^3)\), even using p alone. Pass to an intermediate subsequence and write \(d_i=H_i/\varepsilon\), \(s=\max d_i\to0\), with \(\varepsilon^2=o(s)\). Throughout, exact exterior anchor chords, normal heights, and H signed feed branches are those of the earlier one-off-spine and intermediate-double lemmas. We supply the new hierarchy and single-dominant arguments here.

## Dominance across pages and within one double

After another subsequence all \(d_i/s\) have limits. If two different exterior pages have positive limits, use the elementary longitudinal equations (also the independent Möbius argument). In any exterior exact double chord a,b, folded ordinates and H rescaled ordinates are \(O(s)\), exact exterior feeds give longitudinal corrections \(O(s^2)\), and the single p feed gives transverse differences \(O(s^2+\varepsilon^2)=o(s)\). For the longitudinal corrections divided by \(s^2\), with limits \(\beta_i\), the exact rows are
\[
 2(x_i-x_j)(\beta_i-\beta_j)
  =4D_iD_j\mathbf1_{\rm different\ exterior\ pages},\qquad
 D_i=\lim d_i/s.
\]
Here the polar curvature correction is \(o(s^2)\) in rescaled squared units by the axial quadratic factor; the transverse norm squares agree at this order. A zero D_i forces all \(\beta\)'s equal, contradicting the guarded product; hence all D_i>0. For any exterior double a,b, \(\beta_a=\beta_b\). At each outside mark j their two cross rows give \(D_a/D_b=(x_a-x_j)/(x_b-x_j)\), which cannot hold for two distinct outside longitudes. This proof works equally for two exterior doubles without a singleton. The earlier intermediate-dominant-double proof rules out two positive limiting depths in one double with the others negligible, using the C¹ difference of the two off-spine feeds. That proof uses only the two exterior doubles, not the singleton. Thus there is just one dominant label in the full five-site table after selecting limits.

We record two consequences of the exact shallow-anchor formulas in the intermediate-double proof. They will be used with different anchor choices.

**A dominant mark in an anchor double makes every negligible outside depth cubic.** If one anchors at an exterior double a,b whose first depth \(d_a\asymp r\) dominates, whose mate has \(d_b=o(r)\), and other labels under study have \(d_j=o(r)\), where \(r\to0,\ \varepsilon^2=o(r)\), then all these outside depths satisfy \(d_j=O(\varepsilon^2)\). In the scaled chord x-coordinate the spine line \(\ell/r\) tends to a nonzero affine multiple of \(x-L\), hence \(|\ell(x_j)|\gtrsim r\) by exterior longitude distinctness. Exact anchor feeds give bounded transverse \(Z_j=O(r)\) and
\[
 \Delta X_j=2m d_j+O(\varepsilon^2 Z_j^2),\qquad
 Z_j^2-y_j^2=-4\ell(x_j)d_j+O(\varepsilon^2 Z_j^2+\Delta X_j^2),
\]
with \(m=O(r)\), in rescaled H log coordinates \((X_j,Z_j)\) and raw folded \((x_j,y_j)\). The guarded p direct feed, using its exact same-branch two-anchor Lorentz reconstruction, gives \(\Delta Z_j=O(r d_j+\varepsilon^2)\); this also follows from the explicit C¹ formula (3) of the companion proof at p. Therefore
\[
 r d_j\lesssim r(r d_j+\varepsilon^2)+\varepsilon^2r^2+(r d_j+\varepsilon^2r^2)^2 .
\]
After division by r, the terms involving \(r d_j\) and \(r d_j^2\) are absorbed for small r; the rest is \(O(\varepsilon^2)\). This proves the cubic bound. This argument only uses the outside labels under study, so can be applied within the four-label double subtable without making any assumption about the singleton.

**A cubic anchor double plus one dominant label sets a simple root/heading test.** Suppose both anchor depths \(d_a,d_b=O(\varepsilon^2)\). In its chord coordinates put
\[
 \ell_c(x)=\lim\ell_\varepsilon(x)/\varepsilon^2,\quad
 w(x)=v_*x(x-L)/6,\quad \eta(x)=2\ell_c(x)+w(x),
\]
where v_*<0 is the limit of the off-spine scaled ordinate of p; take subsequences as necessary. For a dominant exterior i with \(d_i/s\to D_i>0\), the exact p wire, followed by its radial equation divided by \(s\varepsilon^2\), gives
\(\Delta Z_i/\varepsilon^2\to w(x_i)\) and \(\eta(x_i)=0\), exactly as in the intermediate-double proof. For a cubic exterior j, the corresponding formula gives \(\Delta Z_j/\varepsilon^2\to w(x_j)\); its limiting cubic depth \(c_j=d_j/\varepsilon^2\) obeys the critical site factor
\[
 \eta(x_j)\,[2c_j+w(x_j)]=0 .
\tag{1}
\]
For a dominant i and any outside j with \(d_j=o(s)\), whether or not cubic, the ε²s-normalized leading H-minus-folded squared distance (in the rescaled metric) is \(2D_i[\eta(x_i)-\eta(x_j)]\). To see this directly, the exact p formula gives \(\Delta Z_j/\varepsilon^2\to w(x_j)\) for all outside marks because \(d_j=O(s)\); the anchor identity gives \((\Delta X_i-\Delta X_j)/(\varepsilon^2s)\to2m_c D_i\), \(m_c=\ell_c'\). In the vertical squared difference \((y_i-y_j)/s\to D_i\), so its limiting contribution is \(2D_i(w_i-w_j)\). The curvature error is \(O(\varepsilon^2s^2)=o(\varepsilon^2s)\). In particular an exact same-page i,j row forces \(\eta(x_j)=0\); an exact cross to a cubic j instead gives
\[
 \eta(x_j)=-2c_j.
\tag{2}
\]

If there is any cubic label outside the anchor double, the two siblings force \(\eta'(x_i)=0\) at the dominant root. To verify, their H transfer signs relative to their two-anchor reconstruction are the same: an opposite sign for q at a guarded ordinate gives a rescaled squared p/q-type wire discrepancy of size \(s\) to i, instead of the \(O(\varepsilon^2)\) errors permitted by the cubic anchor. The q exact row at i then gives the same limiting ordinate v_* as p. On the segment between their raw rescaled positions, the C¹ formula (3) of the intermediate-double proof gives for the cubic j
\(\partial_u F_j=O(\varepsilon^4)\), \(\partial_v F_j/\varepsilon^2\to2w(x_j)\ne0\).
Thus exact difference of the two j-feeds gives \(|\Delta v/\Delta u|=O(\varepsilon^2)\); \(\Delta u\ne0\) because otherwise monotonicity of the j-feed forces coincident siblings. For i, the same derivative formula gives
\(\partial_u F_i/(\varepsilon^2s)\to-2D_i\eta'(x_i)\), \(\partial_v F_i/\varepsilon^2\to2w(x_i)\).
Integrate along the same p–q segment. Since \(\Delta v/(s\Delta u)\to0\), this proves \(\eta'(x_i)=0\). All estimates are for the actual signed H chart and relative differences of exact feeds, so no gap lower bound is needed. A second distinct root of \(\eta\) would now contradict its genuine quadratic leading coefficient \(v_*/6\ne0\).

## Exhaust the location of the single dominant mark

**It is in a double.** Anchor first with that double. Its other mark is \(o(s)\), so the first consequence above makes every site outside that double cubic. Reanchor with the other (cubic) double. The dominant mark's within-page mate, outside the new anchor page, has depth \(o(s)\) and an exact same-page wire, so the second consequence gives a second distinct root of \(\eta\). The remaining singleton is cubic and outside the anchor double, so the sibling heading test gives \(\eta'=0\) at the dominant root. Contradiction.

**It is the singleton S.** First show that all four marks of the two doubles are cubic. Were their maximum scaled depth \(\tau\) greater than the cubic scale along a subsequence, with \(\varepsilon^2=o(\tau)\) and \(\tau=o(s)\), apply the initial dominance arguments to the exact four-label double subtable with p,q. Dominance at scale \(\tau\) cannot lie in two pages (Möbius) or be two sites in one double (the two-dominant C¹ lemma). Thus exactly one double-subtable mark has positive limiting depth at scale \(\tau\). Its double anchored at scale \(r=\tau\) makes the other double cubic by the first consequence. Reanchor at that cubic double and restore S. For S and the shallow leader, the anchored estimates give rescaled longitudinal differences \(O(\varepsilon^2s)\), rescaled normal differences \(O(\varepsilon^2)\), and raw and H normal coordinates \(O(s)\). Their rescaled squared H-minus-folded discrepancy is therefore \(O(\varepsilon^2s)\), including curvature \(O(\varepsilon^2s^2)\). But these two labels are in different pages, so the exact squared book correction has size \(4 d_S d_{\rm leader}\asymp s\tau\gg\varepsilon^2s\). Contradiction. It follows that the four marks are all cubic.

Anchor at one cubic double. For each label j of the other double, the exact cross from S gives (2). If both \(c_j>0\), (1) then forces \(2c_j+w(x_j)=0\); together with (2) this implies \(\ell_c(x_j)=0\) at two distinct longitudes, hence \(\ell_c\equiv0\). But \(\eta(x_S)=0\) at the dominant S and \(w(x_S)\ne0\), contradiction. Therefore some cubic j has \(c_j=0\); by (2) its longitude is a second root of \(\eta\). The cubic j feed also imposes the heading conclusion \(\eta'(x_S)=0\), again impossible with a second distinct root.

The two possible locations of a single dominant label are exhausted. Together with the earlier dominance and critical cases this establishes the theorem.
