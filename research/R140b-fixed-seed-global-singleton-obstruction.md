# R140: a fixed cyclic-doubling seed excludes a fourth singleton

## Statement and scope

Use the hyperbolic center triangle from [R138b](R138b-angle-compatible-book-triangle.md) with sides $(a,b,c)=t(2,3,4)$ opposite $(A,B,C)$, its side-and-angle–matched Euclidean book centers in three different pages, and $t$ a closure root in $(1.08510262535,1.08510262536)$. For either outgoing tangent cycle $A\to B\to C\to A$ or its reverse, there is **no** fourth singleton in another book page whose distance and longitudinal direction data to the three centers are shared by a single hyperbolic point. This is true for all horizontal positions and all nonnegative book heights, including the spine and a compactification of infinity. Consequently a sequence of increasingly small regular cyclic doublings about this calibrated seed cannot be completed by a fourth-page singleton, even one whose position depends on the splitting scale or escapes to infinity.

This is an obstruction for a fixed calibrated limit, in fact stable near it. It is not an exclusion of all cyclic seeds, other doubling limits, finite doubles outside this neighborhood, or all four-page seven-point book configurations. It does not rule out a different book embedding of the same six hyperbolic labels, and needs no spectral hypothesis in the negative direction.

## Exact necessary rows and the signed interpretation

Put $(x_i,h_i)$ for the three book centers, with $h_i>0$. The fourth-page singleton has wing coordinates $(x,h)$, $h\ge0$, and exact distances
$$
U_i=\sqrt{(x-x_i)^2+(h+h_i)^2}.
$$
For an arrow $i\to j$, the two relevant page unfoldings have the same local direction convention at $i$: other pages develop to the lower half-plane. Equivalently reverse the vertical coordinate of both vectors. Define
$$
 L_i=d(i,j),\quad
 e_i=(x_j-x_i,h_i+h_j),\quad a_i=(x-x_i,h+h_i),\quad
 E_i=\frac{e_i\cdot a_i}{L_iU_i}.
$$
The first variation in the cyclic outgoing split direction identifies $E_i$ with the hyperbolic angle cosine between $i\to j$ and $i\to D$. Choosing the opposite splitting orientation changes both first derivatives by minus the same factor and adds no extra case. By the hyperbolic cosine law a necessary condition is
$$
 \frac{\cosh L_i\cosh U_i-\cosh U_j}{\sinh L_i\sinh U_i}=E_i\quad (i=A,B,C).
$$
There is no assumption here that the three singleton distances can first be calibrated in $\mathbb H^2$. In fact the rows are weaker than exact signed compatibility: write $P_i$ for the hyperboloid vectors of the hyperbolic centers, $v_i$ for the unit tangent toward the successor, $n_i$ for either orthogonal unit tangent, and $S_i=\det(e_i,a_i)/(L_i U_i)$. Full signed and metric compatibility is equivalent to the existence of $\sigma_i\in\{\pm1\}$ such that the three vectors
$$
 \cosh(U_i)P_i+\sinh(U_i)(E_i v_i+\sigma_i S_i n_i)
$$
all coincide. These are simply the two possible reflected directions about $v_i$ at given cosine, not independent choices of a hyperbolic point. A zero $S_i$ duplicates the two options. The checker already rejects the weaker cosine equations, so no sign branch or distance-only existence assumption is required.

## Exact finite and exterior checks

Heights and abscissas come from R138b's explicit half-angle formulas: with semiperimeter offsets $s_i=s-\ell_i$, $R_i=1-\operatorname{sinhc}(s_j)\operatorname{sinhc}(s_k)/[\operatorname{sinhc}(s_i+s_j)\operatorname{sinhc}(s_i+s_k)]$, put $h_i=s_i\sqrt{R_jR_k/R_i}$. Then $g_i=\sqrt{\ell_i^2-(h_j+h_k)^2}$ and $(x_A,x_B,x_C)=(0,g_c,g_b)$. The checker verifies the closure residual $g_a+g_b-g_c$ has opposite signs at the displayed bracket and propagates the whole closed bracket. Here $(\ell_A,\ell_B,\ell_C)=(a,b,c)$. Directed lengths $L_i$ are $(c,a,b)$ forward, $(b,c,a)$ reverse.

**Inner square.** On the closed square $[-5,5]\times[0,5]$ use the equivalent residual
$$
 F_i=\cosh L_i\cosh U_i-\cosh U_j-\operatorname{sinhc}(L_i)\operatorname{sinhc}(U_i)(e_i\cdot a_i).
$$
Enclose $F$ directly, then, if needed, via $F_i(p)\in F_i(p_0)+\sum_m D_m F_i(\text{box})(p_m-p_{0m})$ at its midpoint $p_0$. The derivative uses $D_m U_i=a_{im}/U_i$, $D_m(e_i\cdot a_i)=e_{im}$, and $(\operatorname{sinhc})'(u)=(\cosh u-\operatorname{sinhc}u)/u$. A cell is discarded only if one row excludes zero. There are 874 forward and 473 reverse rejecting leaves, each with absolute separation of at least one row $>.001496$ and $>.005555$, respectively.

**Entire exterior.** Set $R=\sqrt{x^2+h^2}\ge5,\ r=1/R$, and compactify directions with
$$
 v=\left(\frac{\pm(1-p^2)}{1+p^2},\frac{2p}{1+p^2}\right),\quad
 0\le p\le1,\quad 0\le r\le1/5.
$$
Write $P_i=(x_i,-h_i)$, $k_i=|v-rP_i|$, and $\delta_i=(r|P_i|^2-2v\cdot P_i)/(1+k_i)$. For $r>0$, $U_i=R k_i$ and $U_i-R=\delta_i$ exactly. Let $\alpha_i=\exp(-2k_i/r)$, continuously extended by $0$ at $r=0$. Rationally normalizing the cosh/sinh ratio yields the exterior residual $L_i$ times the cosine difference, namely
$$
 T_i=
 \frac{\cosh L_i(1+\alpha_i)-\exp(\delta_j-\delta_i)(1+\alpha_j)}
 {\operatorname{sinhc}(L_i)(1-\alpha_i)}
 -\frac{e_i\cdot(v-rP_i)}{k_i}.
$$
All denominators are positive even at $r=0$. For a closure root the code uses $1-r|P_i|\le k_i\le1+r|P_i|$ as an interval refinement (the lower bound stays positive) and $|\delta_j-\delta_i|\le L_i$, from Euclidean reverse triangle and $|P_i-P_j|\le L_i$. Range bounds for $\alpha_i$ come from monotonicity on the entire box; if $U_i\ge30$, the allowed enclosure $[0,\exp(-60)]$ is only used in the relevant lower/upper direction. No unbounded exponential is evaluated. Four adaptive covers, all wholly rigorous, give:

| Cycle | sign of $x$ | rejecting leaves | clearance lower bound |
|---|---:|---:|---:|
| forward | + | 741 | .000001499 |
| forward | − | 32 | .0454078 |
| reverse | + | 163 | .00265515 |
| reverse | − | 46 | .02337307 |

The inner square and exterior cover the entire closed upper half-plane. The exact runner uses scaled-integer intervals with directed rounding and positive Taylor terms for $\cosh,\operatorname{sinhc}$ and $\exp$. The series remainder bounds after the indicated cutoffs are twice the first omitted term: over the implemented ranges the subsequent term ratios are less than $1/2$. For $\exp$, inputs exceeding 5 are first halved and the enclosing interval subsequently squared to recover the original input. Asserted lower bounds are compared as integers, not as printed decimal approximations. The bisection budget and unresolved-cell test throw rather than accepting incomplete coverage.

## Why this applies uniformly to small regular splits

The inner row normalized to cosine difference and the outer row divided by $L_i$ are the same functions on the overlap. They are continuous in nearby calibrated anchor coordinates, heights, and directed lengths; the compactified outer formula makes this true also at $r=0$. All the denominators remain separated from zero on those compact charts. Strict separation of the vector from zero therefore persists in a neighborhood of the calibrated seed, uniformly for the singleton variables.

For a direct sequential argument, suppose there were exact matching seventh labels along a sequence of regular splits tending to this seed. Book distance from each center to the fourth-page point is uniformly bounded below by the corresponding center height. Hyperbolic distances from each center to its candidate singleton differ from the matching book distances by $o(1)$, uniformly in the singleton: compare to one nearby split mark and use the reverse triangle inequality in each geometry. Thus they too have a uniform positive lower bound. The first difference of singleton distances along each split, divided by split distance, converges to the outgoing angle cosine (with the common orientation sign) uniformly in the singleton. In the book this is Euclidean after each actual two-page unfolding; in $\mathbb H^2$ the Hessian of distance away from distance $d_0>0$ has norm bounded by $\coth d_0$. Alternatively integrate the first variations along the short geodesic between the two labels; the regular displacement assumption ensures their normalized tangents approach the cyclic outgoing direction. No centered or one-sided gauge is required.

Finally the hyperbolic cosine-law expression is uniformly Lipschitz in the two singleton radii and center length in this argument: the radii are bounded below, the center length lies in a compact interval away from zero, and the radius difference is bounded by the center length (or by a slightly larger bound along the connecting perturbation). Write it using $\exp(U_j-U_i)$ and $\exp(-2U_i),\exp(-2U_j)$ as above to see bounded derivatives without subtracting unbounded coshes. Therefore replacing the drifting hyperbolic and book distances by the exact seed formulas introduces $o(1)$ also for diverging singletons. Together these give approximate zeros of the mutually compatible cosine rows. By compactness on the inner/outer charts they would have a common zero, contrary to the certified strict separation.

Run <code>node experiments/r140-fixed-seed-global-singleton-q54.mjs</code> from the repository root.



## Localization of the original closure bracket

The separate exact checker <code>node experiments/r140-all-original-spine-roots-localized-q54.mjs</code> propagates all 128 initial closed intervals covering $[1,1.25]$. It discards a box only when the entire interval for $g_a+g_b-g_c$ has strict sign. Both halves of each split are retained; all eight terminal unresolved boxes lie in the narrow bracket used above. The 12,266 visits and 6,189 strict rejections reproduce the whole cover. Therefore the obstruction applies to every original closure root for this prescribed 2:3:4 family and horizontal order, not just to a root chosen in the narrow bracket. The argument still does not cover other side ratios or other marked placements.
