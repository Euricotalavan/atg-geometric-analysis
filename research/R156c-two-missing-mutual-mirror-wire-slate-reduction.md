# R156c: exact signed reduction for the two missing mutual-mirror-wire slates

This reduction concerns only the following two eight-label slates. Four hyperbolic stations lie on a line, and there are two reflected orbits \((b_j,\pm r_j)\), \(j=1,2\), in Fermi coordinates about that line. In the book the stations form one marked geodesic; the two old orbits are exchanged by a book isometry fixing that geodesic and swapping two distinct non-station pages. The members of an orbit have identical spine coordinate \(x_j\) and positive height \(r_j\) in these two pages. The height must be \(r_j\): the within-orbit distance \(2r_j\) is required. Keep all six station wires and all sixteen station-to-orbit wires. In addition, keep both within-orbit wires and either both same-sign cross-orbit wires (S) or both opposite-sign cross-orbit wires (O). The other cross-orbit pair is not prescribed. This is a 26-wire problem, different from [R155b](R155b-global-negative-mirror-cap.md), which keeps all six mutual mirror wires. No impossibility of the whole new slate is claimed here.

## The stations must cross the spine, two on either side

The four stations occur in edgewise order along one geodesic in the book since their hyperbolic line distances are saturated. A Euclidean book geodesic lies in one page or unfolds across two pages. If three stations were contained in the closure of any one page, unfold that page against the page of a positive Fermi-radius mark. In the resulting plane the three stations are collinear. On a Euclidean line the off-axis squared-distance profile minus the squared station parameter is affine; the hyperbolic profile
\[
 F_r(s)=\operatorname{acosh}(\cosh r\cosh s)^2,\qquad G_r(s)=F_r(s)-s^2-r^2
\]
has \(G_r''>0\) everywhere for \(r>0\), so it cannot agree at three distinct stations. In particular no station can be on the spine, and precisely two are in each of two station pages. After spine reflection if needed take the crossing as \(t=0\), \(t_1<t_2<0<t_3<t_4\), with physical spine coordinate \(ct\) and height \(w|t|\), where \(c=\sqrt{1-w^2}\), \(w>0\). The \(w=1\) case is excluded below. The orbit pages here are stipulated to be the other two pages; more general permutation representations are not asserted to obey this architecture.

## Shape-only gate, and one uniquely calibrated foot for each radius

For one orbit of radius \(r\) and foot \(b\), write
\[
 Q(t)=F_r(t-b)-t^2-r^2=G_r(t-b)+b^2-2bt.
\]
The four station-to-orbit distances agree precisely when
\[
 Q(t_i)=x^2-2cx\,t_i+2wr|t_i|\quad(i=1,\dots,4).
\]
Let \(m_L,m_R\) be the slopes of the secants of \(Q\) through the left and right station pairs, and \(I_L,I_R\) their intercepts. Necessarily \(I_L=I_R\). For a fixed radius and fixed four stations this condition determines at most one foot \(b\), and the criterion for its existence depends only on the four stations, not on the radius.

More explicitly, let \(W_L(t)\) equal \((-t_2)(t-t_1)/(t_2-t_1)\) on \([t_1,t_2]\), equal \(-t\) on \([t_2,0]\), and vanish elsewhere. Let \(W_R(t)\) equal \(t\) on \([0,t_3]\), equal \(t_3(t_4-t)/(t_4-t_3)\) on \([t_3,t_4]\), and vanish elsewhere. Taylor's integral formula at the inner station on each side gives
\[
 Q(0)-I_L=\int W_L(t)G_r''(t-b)\,dt,\qquad
 Q(0)-I_R=\int W_R(t)G_r''(t-b)\,dt.
\]
For example, on the left this is the sum of
\((-t_2)(Q'(t_2)-m_L)\) and \(\int_{t_2}^{0}(-t)Q''(t)\,dt\), with \(Q'(t_2)-m_L=\int_{t_1}^{t_2}(t-t_1)Q''(t)/(t_2-t_1)\,dt\). The right identity follows in the same way from \(t_3(m_R-Q'(t_3))\).

Here \(G_r''(s)\) is strictly log-concave on \(\mathbb R\). To see this, put \(d=\operatorname{acosh}(\cosh r\cosh s)\) and \(L(d)=1/(d\coth d-1)-3/\sinh^2d\). The already-proved R154 scalar inequality gives strictly decreasing \(L\), with \(L(0+)=6/5\) by the Taylor series at zero. The differentiation in that proof gives
\[
 (\log G_r'')'(s)=\tanh s\,[L(d)-2].
\]
It strictly decreases for positive \(s\) (the positive factor \(\tanh s\) increases, the negative factor decreases), and hence on the entire line by oddness, with value zero at zero. Consequently \(\partial_b\log G_r''(t-b)\) is strictly increasing in \(t\). The ratio of the left mass to the right mass strictly decreases in \(b\), since all positive-weight left points are below all positive-weight right points. Each mass is positive. The exact curvature formula and its tail are
\[
 G_r''(s)=2(\cosh^2r-1)\frac{d\cosh d-\sinh d}{\sinh^3d}
 \sim 8\tanh^2 r\,|s|\,e^{-2|s|}.
\]
The tail quotient converges uniformly with \(t\) in the fixed compact station interval. Thus define
\[
 \mathcal R_\pm=\frac{\int W_L(t)e^{\pm2t}\,dt}{\int W_R(t)e^{\pm2t}\,dt}.
\]
The left/right mass ratio tends to \(\mathcal R_-\) as \(b\to-\infty\), and \(\mathcal R_+\) as \(b\to+\infty\). A finite foot exists for any (equivalently every) \(r>0\) precisely when \(\mathcal R_+<1<\mathcal R_-\). Either endpoint equality fails to give a finite foot. When the gate holds, \(b(r)\) is a single analytic branch by strict negativity of the ratio derivative and the analytic implicit function theorem.

After this calibration there is no remaining one-orbit freedom:
\[
 w(r)=\frac{m_R-m_L}{4r},\qquad
 c(r)=\sqrt{1-w(r)^2},\qquad
 x(r)=-\frac{m_R+m_L}{4c(r)}.
\]
The difference of slopes is positive by strict convexity of \(Q\), and is less than \(4\log\cosh r\) by the strict finite secant bounds for \(G_r\), whose limiting slopes are \(\pm2\log\cosh r\). Thus \(0<w(r)<(\log\cosh r)/r<1\), excluding \(w=1\) even before computing \(x\). The remaining necessary and sufficient one-orbit scalar is \(I_L=x(r)^2\). For two radii the independently calibrated \(w(r_1),w(r_2)\) must agree; the two intercept equations, this matching equation, and the single appropriate mutual-wire equation below are necessary and sufficient in the stated architecture.

## Framing and asymmetry exclusions

1. Each physical foot lies in one open same-sign station interval \((t_1,t_2)\) or \((t_3,t_4)\). The sidewise defect \(Q(t)-x^2+2cx\,t-2wr|t|\) is strictly convex on each side: it is negative between its two exact roots and positive outside them, in particular at zero. At \(t=b\) the hyperbolic distance is \(r\), while the book squared distance minus \(r^2\) equals \((b-cx)^2+w^2x^2+2wr|b|\), strictly positive for \(b\ne0\). For \(b=0\) this gives nonpositive defect at zero as well, also impossible. The defect at the foot is therefore negative and the foot is trapped in one of the stated intervals.
2. The radii must be distinct. For equal \(r\) but unequal feet, subtract the station equations and cancel the common \(2wr|t|\). \(G_r(t-b_2)-G_r(t-b_1)\) would then be affine on the four station arguments. Its second derivative has exactly one zero (the midpoint of the feet): \(G_r''\) is even and strictly decreases in \(|s|\), by its strict log-concavity. Four intersections with an affine function would give at least two distinct second-derivative zeros by Rolle, impossible. Equal radii and feet give duplicate orbit labels and are excluded. Equivalently, the unique calibrated-foot result already disallows unequal feet at fixed radius.
3. Mirror-symmetric stations \(\{-v,-u,u,v\}\), \(0<u<v\), do not allow even one orbit. The two intercept kernels are reflections of each other; the unique calibrated foot is \(b=0\), already ruled out by item 1. An independent short proof is that for \(b>0\), \([F_r(s+b)-F_r(s-b)]/s\) strictly decreases in \(s>0\), since its numerator vanishes at zero and has negative second derivative \(F_r''(s+b)-F_r''(s-b)\). The wire contrast divided by \(s\) is constant at \(s=u,v\). For \(b=0\), it forces \(x=0\), and \(G_r(s)/s=2wr\) cannot hold at both \(u,v\).
4. The retained cross-orbit pair is exactly the corresponding strict equation
\[
 \begin{array}{ll}
 {\rm S}: & (x_2-x_1)^2+(r_2-r_1)^2
 =\operatorname{acosh}\!\big(\cosh r_1\cosh r_2\cosh(b_2-b_1)-\sinh r_1\sinh r_2\big)^2,\\
 {\rm O}: & (x_2-x_1)^2+(r_2+r_1)^2
 =\operatorname{acosh}\!\big(\cosh r_1\cosh r_2\cosh(b_2-b_1)+\sinh r_1\sinh r_2\big)^2 .
 \end{array}
\]
Reflection makes the second wire of the specified sign type automatic. Equal feet force equal spine coordinates from either equation, hence automatically the other sign type and so the excluded R155 case. Unequal feet imply in either option \(|x_2-x_1|>|b_2-b_1|\). Indeed the Fermi metric \(dr^2+\cosh^2r\,db^2\) strictly expands the Euclidean coordinate-plane length of the connecting geodesic when the longitudinal displacement is nonzero. One can check strictness directly by conservation of \(\cosh^2r\,\dot b\) along a hyperbolic geodesic: nonzero longitudinal displacement makes it nonzero, and \(r\ne0\) on an open end interval since the endpoints have positive absolute heights. This works also when opposite-sign geodesics cross \(r=0\). Dropping one pair therefore truly requires asymmetric axial stations, distinct radii, different hyperbolic feet, and an expanded physical spine separation.

Independently of mirror-wire closure, four stations matching a **single** orbit are possible; the trapped-foot criterion is not a one-orbit impossibility. Fix \(r>0\), \(0<w<\log\cosh r/r\). Start with \(b=x=0\). The defect on either absolute ray is \(G_r(s)-2wr s\), strictly negative at some small fixed \(s>0\) by \(G_r'(0)=0\), and eventually positive by its limiting slope. Keep \(x=0\) and take \(b>0\) sufficiently small. The defect at zero becomes strictly positive, the negative signs at the chosen two off-zero tests persist by continuity, and the far signs remain positive. IVT gives two strict roots on each sign, with actual equal distances of both reflected orbit members. This is a six-site existence control, not a shared two-orbit witness.

The new remaining question is whether the two radii and nonequally placed feet can satisfy both intercept equations and match \(w\), before imposing S or O. This proof neither closes that system nor excludes other 26-wire schedules or nonreflective eight-site configurations.