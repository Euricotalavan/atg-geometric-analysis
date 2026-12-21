# R146d: arbitrarily many axial X magnitudes with both Y tails

**Theorem.** Fix a field admitted by the planar pricing and one-site segment-copy inputs used in R144/R145. For every $N$ and any prescribed first radius $a_1>0$, there exist $a_1<a_2<\cdots<a_N$ and finite $T$ such that one compatible spectral price realizes all exact hyperbolic distances on
$$
 \{O\}\ \cup\ \{X_{\pm a_j}:1\le j\le N\}\ \cup\ \{Y_t:|t|\ge T\}.
$$
In contrast to the arbitrary-radii horizon theorem, this includes the center and **all** X–X axial wires, but permits choosing large gaps in the X list. No claim is made for the omitted compact Y interval, for an arbitrary prescribed radius list, or for cofinal approximation of the full cross. A separately chosen starter allows arbitrarily fine finite X meshes, proved in §4.

## 1. Two sufficient checks for attaching the zero contact

Use the actual horizon recursion in [R146c](R146c-arbitrary-finite-radius-lists-at-the-optical-horizon.md). Its $j$-th eventual graph has $p_j(t)=(t+O(1),\varepsilon_j w[Y_j^0+o(1)])$, $Y_j^0>0$, $w=e^{-t}$, with monotone convex slope in the appropriate signed orientation. Its tangent slope is $O(e^{-t})$. Let $p_0$ be an additional real, zero-radius optical contact for this same bank with inward norm-sum normal $N_0$. If
$$
  \varepsilon_j(p_0)_y>0,\qquad (N_0)_x>0,
  \tag{1}
$$
then $p_0$ and every sufficiently late contact mutually support one common convex controller. Indeed $N_0\cdot(p_j(t)-p_0)\to+\infty$, while the tail tangents evaluated at the fixed $x=(p_0)_x$ tend to height zero, so they strictly contain $p_0$ on the inward side. All tail-tail supports already hold. Use precisely the closed convex hull of $p_0$ and a sufficiently late remaining tail. The hull lies wholly on its strict signed side of the common horizontal line at each finite abscissa: any finite $x$ lies to the left of a sufficiently late tangent contact, and that actual tangent still lies strictly on its signed side there (its height has sign $\varepsilon_j$, its derivative the opposite sign). This provides a strict separating tangent for any candidate point of height zero. Therefore controllers of alternating signs are disjoint in each common bank.

## 2. Exact axial zero construction and a radius rule

Assume the old zero path is $O\to q_1\to\cdots\to q_j\to F_a$ for the current largest radius $a=a_j$, with $F_a=(-c_a,0)$, $c_a=\log\cosh a$. The placed old terminal is in the physical current bank, the old total distance is $a$, and the last unit direction $e$ from its last old contact to its terminal has $-e_x=c\in(0,1)$. Set
$$
 \gamma=\operatorname{artanh}c,\qquad \gamma<a .
 \tag{2}
$$
At t=0 every new hyperbolic target's incidence at $Y_0$ is vertical, and the already chosen actual old contacts are followed in order. Their tangents reflect each old incoming ray along the same genuine old axial path, so after $q_j$ the new route really has direction $e$ toward $F_a$. This statement is about the actual zero path, not an approximation by a virtual unfolded mouth.

Take $b>a$, $\delta=b-a$, $s=(c_b-c_a)/\delta$. By strict increase of $\tanh$, $s>\tanh a>c$. Let $L_0$ be the prefix length through $q_j$, $L_a=a-L_0>0$, and put
$$
 P(s)=\frac{1-s^2}{2(1-sc)}\in(0,1).
$$
For $F_b=(-c_b,0)$, the exact zero ellipse has $\rho=L_a+\delta P(s)$ along $e$ and remaining arm $\delta(1-P(s))>0$. The real next zero contact is $p_0=q_j+\rho e$, beyond the actual old $F_a$. Its height $ (p_0)_y=\delta P(s)e_y$ has the sign of the incoming last arm, which is the sign $\varepsilon_{j+1}$ of the corresponding eventual horizon curve (the first zero arm in the opposite plane is downward, then each successive zero reflection flips the sign along the physical prefix). Its inward norm-sum normal $N_0=q_j-F_b+(b-L_0)e$ has horizontal component
$$
  (N_0)_x=\delta(s-c)>0.
$$
Thus (1) holds. This calibrates the new zero path and keeps all earlier X terminals on the increasing actual axial segment, once the new zero+tail controller is selected.

The new incoming axial direction from $p_0$ to $F_b$ is
$$
 e'=-\frac{s(1,0)+P(s)e}{1-P(s)}.
$$
In particular its vertical component has the opposite strict sign, and its leftward horizontal component satisfies
$$
 -e'_x=\frac{2s-c(1+s^2)}{1+s^2-2sc}
       =\tanh(2\operatorname{artanh}s-\gamma).
$$
Its new $\gamma'=2\operatorname{artanh}s-\gamma>0$. We can choose $b$ sufficiently large so $\gamma'<b$, reestablishing (2). Indeed $1-s=[\log(1+e^{-2a})-\log(1+e^{-2b})]/(b-a)\sim\log(1+e^{-2a})/(b-a)$, so $2\operatorname{artanh}s=O(\log b)$ for fixed $a$. This is an actual choice rule; the next radius may be strictly increased beyond any specified bound. For a completely explicit sufficient sequence one may take $b=3a+4$. Indeed for $\delta=b-a\ge1$,
$$
 1-s\ge\frac1\delta\int_a^b e^{-2r}\,dr>\frac{e^{-2a}}{3\delta}
$$
because $1-\tanh r\ge e^{-2r}$. Hence $2\operatorname{artanh}s<2a+\log(6\delta)$. For $\delta=2a+4$, $a+4>\log(12a+24)$ (strict at $a=0$ and its excess is increasing). It follows that $2\operatorname{artanh}s<b$, and then $\gamma'<b$.

For the first bank use its exact ordinary contact at $t=0$. With $q_1=(0,(a_1^2-c_{a_1}^2)/(2a_1))$, it gives $\gamma_1=2\operatorname{artanh}(c_{a_1}/a_1)$. Since $c_{a_1}/a_1$ is the average of the strictly concave function $\tanh$ on $[0,a_1]$, it is strictly below $\tanh(a_1/2)$. Thus (2) starts for every $a_1>0$. The first bank's known whole curve (or zero plus a late restriction) supplies its supports.

## 3. Actual pricing and signs

At each stage use the new zero point and a sufficiently late portion of the actual horizon graph as its closed controller, with the earlier controllers left fixed. The incidence and reflection of an arbitrarily large physical $Y_t$ use the actual old graph tails (all finite parameter shifts eventually lie beyond the cutoffs). Their supporting lines still support their respective zero points, so adding the old zero points has not changed those genuine first entries. At $t=0$ the old supports exclude earlier first hits, and the exact reflected zero order above is valid. For each bank the exact contact supports in its true chart certify the local pure-to-pure detour in a selected adjacent pair. They therefore give true assembled long geodesics for all old zero and retained late mixed wires. The strict alternating half-plane separation from §1 invokes [the R145b separated-chain pricing theorem](R145b-recursive-priced-planar-banks-and-separated-seams.md) with the same Euclidean $J$ over the fixed field. Appending each new compatible bank preserves the **entire** earlier selected price, so this is simultaneous, not a collection of unrelated prescribed profiles.

After choosing all finitely many radii, let $T$ dominate all their mixed tail cutoffs. The $Y$-ray belongs to the actual starting plane. At $O$ the actual ray to $X_{a_N}$ has a positive vertical initial segment in that plane; its true angle to positive Y is $\pi/2$. For any finite Y window containing the required radii and endpoint $Y_R$, CAT(0) first variation and convexity make $O$ nearest to $X_{a_N}$ on the entire $[O,Y_R]$. Use the R81b one-site copy over this real segment (retain every needed finite old price); the midpoint of the two outer X marks is $O$, and the canonical hull correspondence fixes the full Y segment and transports the old X fractions. Their true signed diameter has all exact X radial/axial rows. The reflection of this diameter exchanging its halves fixes $Y_R$ on the respective canonical hulls, so $d(Y_R,\cdot)$ is even and convex along the diameter, with minimum at $O$. Copy $Y_R$ over that actual X diameter and transport Y fractions along the copied segment. This restores both signs to all required Y-tail profiles without any need for the missing interior mixed rows. Finally take growing finite windows at one fixed admitted field, and take the fixed-field physical price limit and completion as in R144j. All asserted signed distances are retained.

## 4. Arbitrarily fine X meshes, still only sufficiently far Y

The radius-selection rule also permits fine X meshes; the growing Y cutoff is the remaining caveat. Let the axial deficit be $d_a=a-\gamma_a>0$, and define
$$
 \Delta(a,b)=a+b-2\operatorname{artanh}
       \!\left(\frac{c_b-c_a}{b-a}\right).
$$
It is strictly positive for $0\le a<b$ and tends to zero as $b\downarrow a$: the argument of $\operatorname{artanh}$ is the mean of the strictly concave function $\tanh$ on $[a,b]$, hence is strictly less than $\tanh((a+b)/2)$. The exact axial recurrence gives $d_b=\Delta(a,b)-d_a$.

Fix a desired X window $[0,R]$ and gap $h>0$. The minimum of $\Delta(a,a+h)$ over $a\in[0,R]$ is strictly positive by continuity and compactness. For $R>0$ choose a new starter $0<a_1<\min(h,R)$ so small that twice its strictly positive $d_{a_1}=\eta$ is below that minimum; the starter formula above gives $d_{a_1}\to0$. At each $a\le R$ select $b\in(a,a+h)$ with $\Delta(a,b)=2\eta$ by IVT. The new deficit is again $\eta$, hence the zero+tail bank construction remains admissible. Uniform continuity of $\Delta$ at the diagonal on the compact box $0\le a\le R,\ a\le b\le a+h$ bounds these positive gaps away from zero for this fixed $\eta$. Thus finitely many steps reach or cross $R$, all gaps $<h$. If the last radius overshoots $R$, retain it only as an auxiliary outer endpoint and restrict to the labeled mesh inside the window. This gives an arbitrarily fine X radius mesh on every fixed finite X window, with one compatible exact spectral price for its center, signed X axis, and Y beyond some mesh-dependent bilateral cutoff.

The old patterns are reselected when refining the desired mesh. There is no uniform Y cutoff across shrinking $h$, no guarantee that any prescribed bounded Y values are among the verified mixed wires, and no conclusion that this alone is a cofinal approximation to the complete cross. In particular refinement of **only** the X labels and simultaneous movement of Y farther away do not meet the fixed-field finite approximation hypothesis for the whole cross.

**Further partial consequence.** One can choose an unbounded increasing radius sequence recursively, leaving old controllers fixed, with a separate cutoff $T_j$ for each radius. The positive price system on the increasing union is compatible. A cofinal pair of sign-copy steps on finite old menus, with outer $a_N$ and $Y_{R_N}$ tending to infinity, produces one compatible price keeping both signed axes and the scheduled exact mixed wires for $X_{\pm a_j}$ and $|t|\ge T_j$ (all fixed placements have transport bounds). This does not assert a uniform cutoff for infinitely many X radii, any exact value of their missing mixed wires, or density of the selected radii. The proved arbitrary-$N$ target with a common cutoff is the finite theorem above.

Both the separated choice and the fine-grid IVT recurrence, axial order, sign copies and nested-price argument were independently checked. No bound on the Y cutoff as the X mesh refines is asserted.
