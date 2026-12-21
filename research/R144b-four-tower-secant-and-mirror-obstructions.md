# R144: secant monotonicity and page-order obstructions around four collinear towers

All statements below are intrinsic metric geometry of a literal Euclidean book, with no assertion about general spectral realizations or arbitrary seven-point configurations.

## Secant invariant for a mirrored pair; robust tower obstruction

Let $t_1<t_2<t_3<t_4$ be coordinates of four hyperbolic marks on a geodesic. The configuration contains a distinct off-line mark. In any book realization, those four tower labels must be two positive-height marks in each of two open pages, with the first two in one page and last two in the other. In fact the tower labels lie on one true book geodesic by ordered triangle equalities; it traverses at most two pages. Three tower labels in the same closed half-page would share a true two-dimensional flat with the off-line mark, impossible by strict hyperbolic chord comparison. This also excludes a tower on the spine. No off-line mark can occupy either tower page or the spine, since it would lie in the actual two-page tower unfolding with a collinear triple.

Write the tower's folded coordinates, centered at its physical spine crossing $t_0\in(t_2,t_3)$, as $(m(t-t_0),w|t-t_0|)$, $m^2+w^2=1,w>0$. A station of local book coordinates $(U,H)$, $H>0$, on another page has
$$
 W(t):=d(t,\text{station})^2-t^2
 =U^2+H^2+t_0^2+2mU t_0 -2(t_0+mU)t+2wH|t-t_0|.
$$
Therefore the two affine secants through the known data points on $(t_1,t_2)$ and $(t_3,t_4)$ MUST intersect at $t_0$; their slope jump is $4wH>0$. These secants depend on the target station alone, not on a page choice. In particular a shared tower realization requires the same intersection for all off-line marks.

For a hyperbolic Fermi mirror pair $(s,\pm v)$, $v>0$, the two stations share the target tower function
$$
 W(t)=\operatorname{arcosh}(\cosh v\cosh(t-s))^2-t^2 .
$$
If $R=\operatorname{arcosh}(\cosh v\cosh(t-s))>0$, then
$$
 W''(t)=2\sinh^2 v\frac{R\cosh R-\sinh R}{\sinh^3 R}>0.
$$
Thus each affine secant $L_\pm$ extrapolates below $W$ in the gap $(t_2,t_3)$. From the exact book geometry, each mirror is at distance $\sqrt{t_0^2+L_\pm(t_0)}$ to the spine crossing itself. The mirror-to-mirror target is $2v$, so a necessary inequality is $t_0^2+L_\pm(t_0)\ge v^2$. If $t_0=s$, the strict convexity inequality gives $t_0^2+L_\pm(t_0)<t_0^2+W(t_0)=v^2$, a contradiction. In particular FOUR symmetric tower marks $s\pm a,s\pm b$ ($0<a<b$) and their perpendicular mirror pair never fit in any literal book, independent of the number of pages and tower tilt: using the coordinate $t-s$ (which changes $W$ only by an affine term), the secants have opposite nonzero slopes and intersect at the foot. The strict secant barrier persists on an open neighborhood of such spacings and $v>0$, by continuity of the secants and their gap intersection. The deficit also persists for nearby distance tables when the four tower marks remain collinear and the two other marks cease to be mirrors. Compute the two secants separately for each other mark. If the intersections disagree there is already no placement. Otherwise each squared crossing radius is the continuous secant value plus the square of its intersection parameter. A negative radius square is impossible; the sum of the square roots, using zero at a negative value when taking the continuous bound, remains strictly smaller than the observed distance between the two marks. The asymmetric R143g tower is not being excluded.

## Perpendicular symmetric towers exclude eight in any number of available pages

Now assume the four symmetric tower stations are $\pm a,\pm b$ and their physical spine crossing is at $t_0=0$ with perpendicular tower ($m=0,w=1$). Consider ANY single off-line station with Fermi foot $s$ and signed nonzero altitude $v$. The mean of the two affine slopes for $W(t)$ must be zero in the book fit. For fixed $|v|$ this mean is a strictly decreasing function of $s$: the derivative in $s$ of $W'(t)$ is $-(\operatorname{arcosh}(\cosh v\cosh(t-s))^2)''<0$, and the two slopes are interval averages of $W'$. Its value at $s=0$ is zero by evenness. Hence every off-line mark lies on the perpendicular hyperbolic geodesic through the tower center. For each such mark its book crossing distance is strictly less than its hyperbolic radius $|v|$, by the same secant strict convexity at $t_0=s=0$. Two marks on opposite signed sides of that perpendicular line would therefore have too-short book distance via the crossing. All actual additional marks consequently lie on the same hyperbolic ray. Orient it so $v>0$.

For this vertical tower, the book station height is
$$
 H(v)=\frac{R_b(v)^2-R_a(v)^2-(b^2-a^2)}{2(b-a)},\qquad
 R_j(v)=\operatorname{arcosh}(\cosh j\cosh v).
$$
This height strictly increases in $v>0$: the derivative of $R_j(v)^2$ is $2\tanh v\,R_j(v)\coth R_j(v)$, and $R\coth R$ is strictly increasing for $R>0$ by $\sinh R\cosh R>R$. Thus the station heights strictly increase along their hyperbolic ray order. As all stations are on one hyperbolic line, in the book they themselves lie on one genuine geodesic. Four such stations would have to occupy two open pages with a $2+2$ split and no spine mark, by the same strict chord argument above, using an off-station-line tower mark. In the true two-page station unfolding, squared distances along this geodesic recover arclength $|v-v'|$. Its signed height is an affine function of $v$. The first two stations would share a sign and have increasing magnitudes of height; the affine slope therefore points away from zero and cannot cross at the later page switch. This is a contradiction. Hence the old four towers permit at most three further stations. If there are three, precisely the smallest-radius one must occupy the earlier open page alone, and the two later marks share the other page; this is necessary only, not existence.

## Two mirror pairs force a common hyperbolic foot in an oblique tower realization

Assume $m\ne0$ and consider a hyperbolic mirror pair $(s,\pm v)$ off the tower line. Its identical four $W$ values determine slope coordinates $mU_i$ and $wH_i$ uniquely, so both mirrors have identical book coordinates. They must occupy distinct pages (distance $2v\ne0$); their book distance is then $2H_i$, giving $H_i=v$.

Now suppose there are two DISTINCT mirror pairs $(s_1,\pm v_1)$, $(s_2,\pm v_2)$, with all four labels distinct. In H, each same-sign distance is strictly shorter than each opposite-sign distance, by the Fermi cosine law. Among the four book wires between the two pairs, the strict shorter value occurs exactly when the marks share a page, because their wing coordinates within each pair are identical and the heights positive. Thus the two pairs must use the same two physical pages with signs correspondingly aligned: no shared page would yield no shorter wire, and only one shared page one shorter wire. In the book, the squared long-minus-short difference is $4v_1v_2$. In the hyperbolic plane it is
$$
 \varphi(K+S)-\varphi(K-S),\quad
 \varphi(z)=\operatorname{arcosh}(z)^2,\quad
 K=\cosh v_1\cosh v_2\cosh(s_1-s_2),\quad S=\sinh v_1\sinh v_2>0.
$$
The difference strictly decreases in $K$, because $\varphi'(z)=2R/\sinh R$ for $R=\operatorname{arcosh}z$ strictly decreases, with its right limit at $z=1$. At $s_1=s_2$ the H gap is exactly $4v_1v_2$, so equality forces $s_1=s_2$. Their same-sign H distance $|v_1-v_2|$ now forces the two wing horizontal coordinates equal, by their same-page book wire. Consequently any such two pairs must be on a common perpendicular H line and on a vertical two-page book geodesic; different feet are impossible. 


### At most one mirror pair when the original tower is oblique

The common-foot possibility in the preceding calculation is also incompatible with the four original tower marks. The new four mirror labels have distinct positive $v_1,v_2$ and form a symmetric perpendicular tower with physical crossing at the common foot. If none of the original tower labels is that foot, all four original labels are off the new tower line, contradicting the preceding bound of three. If one original label is the common foot, the distance equality to either opposite mirror pair puts that label at the same physical spine crossing, contradicting its strictly positive height in the original four-mark tower. Hence the original oblique tower supports at most one complete Fermi mirror pair.

## An unsigned hyperbolic wire gate for adorning a mirror page

Retain an oblique four-tower realization and one off-axis mirror pair $(s,\pm v)$, so its two book coordinates agree at $(U,v)$ in distinct wing pages. A new mark on the positive mirror page with book height $H>0$ has squared difference of its wires to $P_-$ and $P_+$ equal to $4vH>0$. The hyperbolic wire difference for a target Fermi mark $(t,u)$ has the sign of $u$, so $u>0$. By the same strictly concave function $\varphi$, its squared wire difference is at most $4v u$, strictly less if $t\ne s$. Therefore $H\le u$, strict for genuinely off-perpendicular targets. This is an extra necessary H constraint even after book incidence tests; it does not supply all six new wires.

These are analytic comparisons with independent cross-checks, not Lean results.
