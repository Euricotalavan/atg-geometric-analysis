# R145d: a noncollapsed signed singleton branch with three exact wires

Use the [certified R144 finite-anchor seed](R144g-finite-anchor-six-and-conditional-seventh.md): $A,B$ in one book page, centers $P,Q$ in distinct pages, and actual spine given by the perpendicular bisector construction. The candidate $D$ uses a fourth page. We construct a strict analytic partial branch in which the wires to $A,B,P$ and the first-variation row at $P$ all match exactly. Its two rows at $Q$ do **not** match in the certified fixture. The branch can be varied with the three old shape parameters to test those two residuals. This is not yet a seven-site result, and it is not even a full five-mark matching of the centers since $QD$ is missing.

## 1. Signed reduction at the tangent center

Write $p$ for the raw unfolded Euclidean position of $P$, $v_E,v_H$ for its split unit vectors at zero width, and $n\cdot x=h$ for the actual spine in the anchor plane, oriented so the anchors are above it and $p$ below it. The incoming $Q$ seed is still the exact R144 root; $v_E,v_H$ point along the true respective $P\to Q$ directions when those pages are unfolded. Write $R$ for reflection in the spine. Let $J$ be the oriented quarter-turn in each actual plane or tangent plane.

Any prospective fourth-page mark with correct $PD$ and the $P$-first variation has the following common radial and signed angular description. Choose $\rho>0$ and a planar unit vector $e$ pointing from $p$ toward the reflected image of $D$, with $q=n\cdot e>0$. Put
$$
 D^*=p+\rho e,\qquad d_E=R(D^*),\qquad
 D_H=\exp_P(\rho e_H),\qquad
 e_H=(e\cdot v_E)v_H+\sigma(e\cdot Jv_E)Jv_H,\quad \sigma=\pm1 .
$$
Indeed $D^*$ is the actual planar endpoint used in the unfolding from $P$ to each different page. The physical book height is
$$
 h_D=n\cdot D^*-h=\rho q-h_P,
$$
where $h_P=h-n\cdot p>0$. Require $h_D>0$, which puts the raw point $d_E$ strictly on the fourth page's side. These formulas make the $PD$ distance and the $P$-projection coincidence exact without separately prescribing them.

At a R144 anchor-null direction the two anchor cosines at $P$ relative to $v$ are already equal in the two geometries. For a specified anchor there is consequently a signed transverse ratio $\pm1$ from its Euclidean to its hyperbolic component. The two anchor ratios are opposite: otherwise the two anchor rays have the same mutual cosine in both geometries, impossible since strict hyperbolic comparison makes the true angle at the noncollinear $P$ strictly smaller than its Euclidean comparison. More explicitly, if their signed Euclidean transverse components are $s_A,s_B$, then strict comparison enforces $s_As_B<0$, or the Euclidean mutual cosine would not be smaller. Thus the Euclidean null line crosses the open planar anchor segment, whereas the corresponding hyperbolic direction line has the two anchors on one side. All transverse components are nonzero because a null vector cannot be radial to either anchor (strict $\alpha_r>0$ as in R144).

Choose $\sigma$ equal to one of the two anchor ratios, say for anchor $J_0$. Then the $J_0,P,D$ angle is also exactly matched. If $c=\cos\angle_P(J_0,D)$ and $r_{J_0}=d(P,J_0)$, the exact remaining $J_0D$ distance equation is
$$
 G(\rho)=4h_{J_0}(\rho q-h_P),\qquad
 G(\rho)=d_H(J_0,\exp_P(\rho e_H))^2-r_{J_0}^2-\rho^2+2r_{J_0}\rho c.
$$
This uses the **actual** reflected point: the book distance to $J_0$ has squared length $|J_0-D^*|^2+4h_{J_0}h_D$, since it is read from the raw point $d_E$. For a noncollinear hinge, $G$ is strictly convex, $G(0)=G'(0)=0$, and hence $G(h_P/q)>0$. Strict convexity follows from the squared Fermi distance minus the axial square along the geodesic. The radial equation is a one-dimensional root problem starting strictly above zero at the spine. One sufficient criterion ensuring a unique positive crossing is
$$
 4h_{J_0}q>2\{\log(\cosh r_{J_0}-\sinh r_{J_0}c)+r_{J_0}c\}=\lim_{\rho\to\infty}G'(\rho).
$$
To see the limit, expand the hyperbolic cosine law with one moving radius. If that sufficient inequality fails a first crossing can still be certified by a finite interval below the minimum. This is the branch used below; no asymptotic slope assumption is made for the literal witness.

## 2. Literal noncollapsed B-signed branch

Fix the R144 seed $L=2,r_P=3/2,\cos\theta_P=3/5$, both raw comparison signs positive, plus-null reverse at $P$ and minus-null forward at $Q$. Use $\sigma=-1$, the signed ratio of anchor $B$ on this particular seed. Parametrize just the relevant sector by a rational half-angle coordinate $\tau$:
$$
 e=\frac{1-\tau^2}{1+\tau^2}\,n+\frac{2\tau}{1+\tau^2}\,Jn .
$$
For the $BD$ row let $F_B=\cosh r_B\cosh\rho-\sinh r_B\sinh\rho\,c-\cosh|B_E-d_E|$. Exactly $F_B=0$ is the distance equation above. On $\tau\in[.72795,.72807]$, the runner certifies opposite signs $F_B(\tau,1.17370)>0>F_B(\tau,1.17392)$, uniformly, and a strictly negative radial derivative throughout this rectangular box. Thus there is one $\rho(\tau)$ in the radial bracket, analytic by the implicit function theorem.

On this radial branch the $AD$ row is $F_A(\tau)=\cosh|A_E-d_E|-D_H^0$. The exact endpoint enclosures give $F_A(.72795)<-.000124$ and $F_A(.72807)>.000094$, so it too has a zero. The derivative along the B branch exceeds $1.718$ on the box, by exact outward differentiation and elimination of $\rho'=-\partial_\tau F_B/\partial_\rho F_B$. In particular this is a simple root and not a tangential or collapsed solution. Throughout the box,
$$
 .04365<h_D<.04432 .
$$
Both $AD$ and $BD$ hold at the common zero; $PD$ and the first-variation row at $P$ are exact by construction.

The other two R144 singleton rows do not vanish here. Let $d_Q^E=|D^*-q_E|$, with $q_E$ the raw center position of $Q$, and use the R144 splitting directions at $Q$. Then the actual two residuals are
$$
 {\cal B}_Q=\cosh(d_Q^E)+\langle Q_H,D_H\rangle_L,\qquad
 {\cal A}_Q=\operatorname{sinhc}(d_Q^E)\ v_Q^E\cdot(D^*-q_E)-\langle v_Q^H,D_H\rangle_L .
$$
Here $Q$ also sees $D$ by reflecting $D$ in the actual spine (in $Q$'s raw page chart). Thus ${\cal B}_Q=0$ would be exactly the $QD$ distance match, and under it ${\cal A}_Q=0$ would be exactly its required signed first variation. The directed runner encloses ${\cal B}_Q>.01561$ and ${\cal A}_Q>.06223$ over the whole literal box, so the candidate is not an exact seven-site seed. Nor is it the duplicate $D=Q$: in addition to having a different raw book height from $Q$, the Lorentz $QD_H$ distance is strictly positive on the literal box (the raw book wire is about .311 and the displayed cosh defect is below .01574, while $\cosh(.30)-1>.045$). The lower bound on book $QD$ can be checked by the same interval tape.

## 3. Reduced nonuniform seed map

Near the certified data the R144 incoming row solves for $\ell=\ell(L,r_P,\theta_P)$ with nonzero derivative, the B branch solves smoothly for $\rho$, and the A root solves for $\tau$ with nonzero derivative by the preceding checks. Thus all four exact partial singleton constraints extend analytically and keep every strict gate in an open neighborhood in the three nonuniform shape parameters $(L,r_P,\theta_P)$. Equivalently, $\cos\theta_P$ may replace $\theta_P$ on this chart. In particular this is not a variation that only rescales a fixed distance table.

The remaining targeted computation is precisely the zero of the two analytic functions $({\cal B}_Q,{\cal A}_Q)$ of those three surviving shape parameters, while retaining the same signed branch or rebuilding its bracketing where needed and keeping $h_D>0$. If both vanish at a regular rank-two point, the earlier three eliminated rows and R144's finite-companion operator provide the required full seed rank. Near the literal parameters both residuals are strictly positive, so such a root is not asserted. Other signed branches or larger retunings are not excluded.

The [Q54 runner](../experiments/r145-signed-noncollapsed-singleton-partial-q54.mjs) retains the entire R144 root bracket. Its centered mean-value enclosures use directed derivatives in $\tau,\rho$ before testing signs; no sampling or floating acceptance is used.

The nested existence, derivatives and two strict failures were independently checked and replayed. No full five- or seven-site configuration is claimed.
