# Six hyperbolic points in a priced Euclidean book

*Working draft v0.1 · 21 December 2026 · Mathematical manuscript (Markdown source)*

**Abstract.** How much of the hyperbolic plane can be reproduced by three flat half-planes glued along their boundary? We exhibit six noncollinear hyperbolic points whose fifteen distances are reproduced exactly by this space. Seven are impossible. In fact, an unmodified book with $m$ pages accommodates at most $2m$ noncollinear hyperbolic points. The six-point example lies in a three-page book with one compatible tensor price, so its fifteen distances can also be read as wire prices on one finite spectral point, with a common scale. The six-point metric does not embed in a real Hilbert space.

## 1. The metric question

A Euclidean book $\mathcal B_m$ is formed from $m$ Euclidean upper half-planes by identifying their horizontal boundary lines pointwise. Write $(x,h)_i$ for the point at horizontal coordinate $x$ and height $h$ on page $i$. The common boundary is the *spine*. If $h=0$, the page index is immaterial. In one page the squared distance is $(x-x')^2+(h-h')^2$; in two different pages it is $(x-x')^2+(h+h')^2$. The second formula follows by unfolding those pages across their spine. A route through any third page cannot be shorter: between its first and last spine crossings the horizontal spine segment is itself shortest.

**Theorem.** A finite noncollinear subset of the curvature $-1$ hyperbolic plane $\mathbb H^2$ can embed isometrically in $\mathcal B_m$, $m\ge2$, only if it has at most $2m$ points. For $m=3$, the bound is attained by a metric that does not embed in any real Hilbert space. Over any fixed finite prime field for which the marked-book construction in §4 is obtained, all fifteen distances in this example are wire prices for the same compatible pricing system.

The metric part of the theorem is independent of the tensor formalism. The extremal count is for the book itself: adding a fold, attaching another metric space, or considering arbitrary spectral metrics changes the question.

## 2. Building the six points

Take two perpendicular hyperbolic geodesics through an unmarked point. On the first, mark $T_{-2},T_{-1},T_1,T_2$ at the indicated signed distances. On the second, mark $S_{d_0}$ and $S_e$ on one ray, where $d_0=1/10$ and $e\in(1/2,1)$ will be chosen. The hyperbolic right triangle formula gives
$$
  d_{\mathbb H}(S_d,T_{\pm j})=H_j(d)
  :=\operatorname{arcosh}(\cosh d\,\cosh j),\qquad j=1,2.
$$

In the book put $T_1,T_2$ at heights $1,2$ on page B and $T_{-1},T_{-2}$ at heights $1,2$ on page C, all at $x=0$. The first two pages reproduce the four marks on a line: heights subtract within a page and add between pages. Both station marks go on page A.

<pre>
 B/C unfolded:                 A, drawn separately:
         T₂  •                   h
         T₁  •                   ↑
 spine  ─────O─────         Sₑ • │       • S₀.₁
        T₋₁  •              ─────O────────────── spine
        T₋₂  •                   0
</pre>

*Figure 1. Both panels use the same spine coordinate. The four vertical marks are on one line when B and C are unfolded. The two stations lie on opposite horizontal sides of the spine origin, but both above the spine on page A. The figure is schematic.*

A station at $(x,h)_A$ has squared distance $x^2+(h+j)^2$ to either tower mark of height $j$. After subtracting $j^2$, only its squared norm and its height remain. Thus with $W_j(d)=H_j(d)^2-j^2$ the two heights of the tower give two linear equations:
$$
 x^2+h^2+2h=W_1(d),\qquad x^2+h^2+4h=W_2(d).
$$
Their solution fixes
$$
 h(d)=\frac{W_2(d)-W_1(d)}2,\qquad
 \chi(d)^2=W_1(d)-2h(d)-h(d)^2 .
$$
Where the right sides permit a point above the spine, place $S_{d_0}$ at $x=+\chi(d_0)$ and $S_e$ at $x=-\chi(e)$, taking positive square roots. The six tower-to-tower and eight station-to-tower distances are now fixed. Only the distance between the two stations remains. Its squared error is
$$
 R(e)=\bigl(\chi(d_0)+\chi(e)\bigr)^2
       +\bigl(h(e)-h(d_0)\bigr)^2-(e-d_0)^2.
$$

The following bounds, all strict, are certified by the [outward-integer checker](https://github.com/Euricotalavan/atg-geometric-analysis/blob/15d323958dd93acc8baff0756a85a21f1d8367e6/experiments/atg-r134-six-direct-three-page-book-q54.mjs):
$$
\begin{array}{c|cc}
 &h&\chi^2\\ \hline
 d_0 &>.0038&>.0054\\
 e\in[1/2,1]&>.08&>.11
\end{array}
\qquad R(1/2)>.04,\quad R(1)<-.09.
$$
The entire $e$-interval is covered by 64 closed interval boxes. Thus the positive square-root branch is well defined throughout; the opposite endpoint signs are not merely signs at floating-point samples. The intermediate value theorem gives $e\in(1/2,1)$ with $R(e)=0$. This supplies the fifteenth distance, with two points strictly above the spine on each page.

The same six-point metric cannot be placed in a Hilbert space. Equality in the triangle inequality for the four tower marks would put them on one line at signed coordinates $-2,-1,1,2$. Since a station is equidistant from $T_1$ and $T_{-1}$, it lies in the perpendicular bisector at the midpoint. The squared distance to a tower mark of height $j$, minus $j^2$, would then be independent of $j$. But in our example $W_2(d_0)-W_1(d_0)=2h(d_0)>0$.

## 3. Why a seventh point cannot fit

First consider a hyperbolic unit-speed line $\gamma$ and a point $P$ off it. Put $H(t)=d_{\mathbb H}(P,\gamma(t))$. The right triangle formula reads $\cosh H(t)=C\cosh(t-u)$ for some $C>1$ and $u\in\mathbb R$. Differentiating gives
$$
 1-H'(t)^2=\frac{C^2-1}{\sinh^2 H(t)},\qquad
 H''(t)=(1-H'(t)^2)\coth H(t).
$$
It follows that
$$
 (H(t)^2-t^2)''=2(1-H'(t)^2)\bigl(H(t)\coth H(t)-1\bigr)>0.
$$
The last factor is positive because $v\cosh v-\sinh v$ is zero at $0$ and has derivative $v\sinh v>0$ for $v>0$. In a Euclidean comparison triangle the corresponding squared distance minus $t^2$ is affine along the base. It agrees at the endpoints, so the strict convexity makes the hyperbolic distance to every strict division point of the base smaller than the Euclidean comparison distance.

**Planar lemma.** If five or more distinct hyperbolic points have a Euclidean planar isometric image, then the points are collinear.

*Proof.* Three collinear images force equality in the hyperbolic triangle inequality, hence the same ordered hyperbolic triple. An off-line fourth point would violate the strict comparison just proved at the middle mark, where the Euclidean data demand equality.

Now suppose no three images are collinear. Among any five images, pick four in convex position. If the convex hull has at least four vertices, use hull vertices. Otherwise the hull is a triangle, and the line through its two interior points leaves two hull vertices on one side. Those two vertices remain extreme in the chosen four-point hull; the two interior points are the endpoints of an exposed side, so all four are extreme.

Write $A,B,C,D$ for the cyclically ordered four images and $Q$ for the crossing of $AC$ and $BD$. On the hyperbolic diagonal corresponding to $AC$, mark $Q'$ at the same fraction along the segment. The two opposite vertices are off this hyperbolic diagonal, since their distances to $A,C$ do not give triangle equality in any order. Strict comparison gives $d_{\mathbb H}(B,Q')<|B-Q|$ and $d_{\mathbb H}(D,Q')<|D-Q|$, using the letters also for the corresponding hyperbolic marks. Therefore the hyperbolic $B,D$ distance is strictly less than $|B-Q|+|D-Q|=|B-D|$, a contradiction. $\square$

<pre>
       B                  Compare Q with Q′ at the same
      /│\                 fraction along diagonal AC.
     A─Q─C                Strictly shorter BQ′ and DQ′
      \│/                 contradict the fixed BD distance.
       D
</pre>

*Figure 2. In a Euclidean convex quadrilateral both diagonals cross; in the hyperbolic argument only $Q'$ on $AC$ is needed.*

Now embed at least $2m+1$ hyperbolic marks in the book. Assign each spine mark to just one page for counting. The two most populated pages have at least five marks between them; otherwise the second largest count is at most two and the total is at most $4+2(m-2)=2m$. These pages unfold to a plane, and their marks are collinear by the lemma. The more populated page contains at least three of them. Their images are collinear within that page by triangle equality. Unfold any other page with this populated page: an off-line hyperbolic mark on that page would again contradict strict comparison with the three fixed collinear marks. Hence the whole hyperbolic set is collinear. This proves the upper bound, including the case of marks on the spine. Section 2 attains it for $m=3$.

## 4. One price on all three pages

A binary tensor wire places a shared two-valued index at two sites. A physical spectral price on a finite set of sites has the form $c\log_2 F$, with $c>0$ and $F$ a tensor spectral point: restrictions cannot increase $F$, direct sums add its values, and tensor products multiply them. A family of prices is compatible if adjoining unused sites does not alter a price. To read the six-point example as wire prices, we need one compatible family on the book, not three unrelated prices on its unfolded planes.

We take as input the [marked three-page price construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/730a7694548e3574c86dcfc979eb034f6df95195/research/R68-three-page-spectral-realization.md). In its stated finite prime-field setting it gives one price on spine marks $A_0,B_0$ and their midpoint $O$, and on three tips $C_i$. Their wire distances are $d(A_0,B_0)=d(C_i,C_j)=2$ for $i\ne j$, and $d(A_0,C_i)=d(B_0,C_i)=\sqrt2$. The geodesic spectral enlargement theorem of [OpenAI, *Euclidean geometry in the asymptotic spectrum of tensors*, Theorem 4.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=22) places this entire marked price in a complete CAT(0) space with the same prices on the marked sites.

For each pair of tips the quadrilateral $A_0,C_i,B_0,C_j$ therefore has a Euclidean comparison quadrilateral with the same side lengths, both diagonals at least $2$, and convex hull rigidity if both diagonals agree. This is the CAT(0) quadrilateral comparison with rigidity ([Buckley, Falk and Wraith, §3](https://doi.org/10.1017/S0017089509004984)). The Euclidean sum of the squared diagonals is at most the sum of the four squared sides, $8$; thus both diagonals equal $2$. The rigidity statement gives an actual convex square. The three squares share the appropriate half-triangles along the spine because their geodesics are unique: on a common triangle, the segments from a tip to each point of the common base agree in both squares. In their union, any pair of sites lies in one of those squares. In particular the union contains an isometric neighborhood of $O$ in the three-page book.

Let $P$ be the single price on the spectral enlargement. For a finite placement $x$ in the full book and $T\ne0$, set
$$
 P_\star(T;x)=\lim_{\lambda\downarrow0}\frac{P(T;\lambda x)}{\lambda},
$$
where the scaling is about $O$ and $\lambda x$ is inside the actual local book for all sufficiently small positive $\lambda$. Joint geodesic convexity of $P$ (the same preprint, Corollary 3.4) and zero price at the collapsed placement make the quotient nondecreasing in $\lambda$. Moving a finite number of legs from $O$ with wires gives an upper bound independent of $\lambda$; the quotient is nonnegative. The one-sided limit exists for every finite placement and tensor, without choosing a subsequence or a new price for an individual page. Set $P_\star(0)=-\infty$.

For a finite site set $S$ of positive diameter, take $\delta_\lambda$ to be the price of a common binary label on $\lambda S$. Its limit after division by $\lambda$ is finite and strictly positive: restricting that label to a diameter pair gives $\delta_\lambda/\lambda\ge\operatorname{diam}(S)$. Normalize on each $\lambda S$ by its $\delta_\lambda$, so that $F_{\lambda S}=2^{P/\delta_\lambda}$ is a spectral point. The pointwise limit, equal to zero on the zero tensor, satisfies the same restriction, normalization, sum and product rules. Grouping coincident slots and adjoining unused sites pass through the same placement formula. A pair wire costs its actual book distance, since it costs $\lambda d(x_i,x_j)$ in the small local book. Consequently the six sites of §2 have the claimed common spectral point and scale. The limiting price need not agree with the original marked price on arbitrary tensors.

## Reproduction and scope

The proof uses ordinary hyperbolic and CAT(0) geometry, the cited spectral results, and one computer-assisted scalar sign check. From the repository root run <code>node experiments/atg-r134-six-direct-three-page-book-q54.mjs</code>. Its fixed-point integer arithmetic bounds $\cosh$ using a positive Taylor series with a bound on the omitted tail, encloses $\operatorname{arcosh}$ by monotone inversion, and checks the positive radicands and the two strict signs. Displayed decimals are not the certificate. No Lean verification of this theorem or PDF build is claimed.

Frozen supporting project notes: [the local book and one tangent price](https://github.com/Euricotalavan/atg-geometric-analysis/blob/600787431b9cbfcb7d9c20dff7de393bcfd0bae6/research/R132-compatible-three-page-price-tangent.md), [the six-point construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/5c53d30648726aa48ca6456a7351432859b43ef8/research/R134-six-hyperbolic-marks-direct-priced-book.md), and [the sharp bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e0f86931e5c0ee5c72db7c045528a2b76fa388a2/research/R134b-sharp-three-page-book-bound.md). The upper bound does not settle sharpness for more than three pages.
