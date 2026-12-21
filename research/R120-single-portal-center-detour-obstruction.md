# R120 — A detoured center wire still does not suffice with one planar portal

## Statement and scope

Fix r=1/4. The desired six points are O, the four unit marks on two perpendicular hyperbolic axes, and the radius-r mark at angle pi/4. Consider this architecture: the four old marks are attached by point tails to signed axis caps in one Euclidean plane; a new cap Z=(x,y) in that plane's folded chart is connected to each old cap, including O, by the same detour function
  d_K(Z,F)=min_{p in K} (|Z-p|+|p-F|)
for one convex K. A point tail of length r-rho is attached to Z, where rho=d_K(Z,O) and 0<=rho<=r. The location O need NOT belong to K. This architecture cannot give all fifteen target distances. This is not a nonexistence claim for other architectures or spectral realizations.

One may take the old four Euclidean caps to be (±t,0),(0,±u) with t,u>0, corresponding tails 1-t,1-u. Even if individual signed caps and a planar angle with cosine c are initially allowed, an opposite pair along each axis has a straight common Euclidean line through O because its distance must be 2. If |c|=1, one opposite cross pair then has distance 2, impossible. Otherwise 2-s-t+sqrt(s²+t²-2cst) is strictly decreasing in either positive cap. If c>0, comparison with the +Y gate forces t_X+<t_X-, whereas comparison with the -Y gate forces the reverse. If c<0 the roles swap. Thus c=0, and equality of the four cross wires then forces equal cap lengths within each axis. A zero cap gives an old cross distance of 2 and is impossible.

Write L=acosh(cosh(1)²), k=2-L, and H_±=acosh(cosh(1)cosh(r)∓sinh(1)sinh(r)/sqrt(2)). Set a=H_+-1-r, b=H_--1-r, d=b-a, A=a(2rho+a)/2, B=b(2rho+b)/2 and G=rho+(a+b)/2. The old cross requires (t-k)(u-k)=k²/2; hence t,u are in [M,1], M=k+k²/[2(1-k)], and by convexity of t+u(t) and tu=k(t+u)-k²/2 we have 1/t+1/u>=S=1+1/M.

## Signed tangent estimate with a center defect

Let v=|Z|<=rho by the Euclidean triangle inequality, and E=(rho²-v²)/2. For each capped target D_i at F_i, let Q_i=(D_i²-|Z-F_i|²)/2>=0. Then Q_O=E, and
  Q_X+=t(rho+a+x)+A+E,  Q_Y-=u(rho+b-y)+B+E,
and likewise swapping roles/signs.

Assume 0<x<t and 0<y<u; the uniform bounds below establish these conditions. If Q_Y->0, its detour minimizer lies on a nondegenerate ellipse with foci Z,B0=(0,-u). The supporting tangent line has K on the inward side, and the two foci strictly on the opposite side because the direct distance is less than the ellipse level. Use signed normal distances d_P positive on this opposite side. Reflection of Z in the support gives Q_Y-=2d_Z d_B0, by stationarity on the full line and the ordinary reflected segment equality. For every F, Q_F>=2d_Z d_F: if d_F<=0 this follows simply from Q_F>=0; if d_F>0, reflecting Z gives an all-controller lower since |Z-p|>=|Z'-p| for p in the inward halfplane. In particular 2d_Z d_O<=E, also when O is exterior.

Put alpha=u/(u+y), lambda=alpha x/t, and write P=alpha Z+(1-alpha)B0=lambda F_X+ +(1-lambda)O. The affine normal coordinates give
  2 d_Z d_X+ >= [2alpha d_Z²+(1-alpha)Q_Y--(1-lambda)E]/lambda.
Therefore, with a weak inequality sufficient,
  Q_X+ >= (t y/(u x)) Q_Y- -(1/lambda-1) E.
When Q_Y-=0 the same weak inequality follows immediately because lambda is in (0,1) and E>=0. Substitute the displayed Q expansions, multiply by x/t, and cancel E terms to get v²+E >= y(rho+b+B/u)-x(rho+a+A/t). Swap axes and sum. The resulting necessary condition is
  rho²+v² >= d[(x+y)+G(x/t+y/u)].

## Uniform defeat of the center defect

First D_X+>=|Z-F_X+|>=t-x implies x>=-rho-a, and similarly y>=-rho-a. Since q=-r-a>.15198, both coordinates are already positive; rho>=v>=sqrt(2)(-rho-a) gives rho>=rho0=-a/(1+1/sqrt(2)). Also E<=(r²-2q²)/2. On [rho0,r], exact arithmetic verifies A+E<0 and B+E<0 uniformly using this upper bound, yielding from Q_i>=0
  x,y>=m=m0(rho)-E,    m0(rho)=-(1+a)rho-a-a²/2,
and x,y<=rho+b<M. The same checks give m>.16353 and m0<.18038; in particular the assumed coordinate regime for the signed tangent proof now holds.

Since x²+y²=v² and x,y>=m>0, v²>=2m² and x+y>=m+sqrt(v²-m²). Also x/t+y/u>=mS. Substituting v²=rho²-2E, the necessary condition entails F(rho,E)<=0, where
  F(rho,E)=d[m+sqrt(rho²-2E-m²)+GmS]-2rho²+2E.
At fixed rho, Phi(E)=rho²-2E-2(m0-E)² decreases while 0<m<.2. Thus feasibility implies Phi(0)>=0; its increasing dependence on rho at zero and its negative value at .246 force rho>.246. The first endpoint of failure as E grows is E*=m0-m*, with m*=(1-sqrt(1-4m0+2rho²))/2. The exact endpoint interval yields m*>.1689 and m*<.1742, so positivity of m is maintained throughout [0,E*].

On that defect interval, F is concave in E. Indeed its derivative is
  2-d[1+GS+(1-m)/sqrt(rho²-2E-m²)],
which decreases because m decreases, 1-m grows and the denominator decreases. It suffices to bound F0(rho)=F(rho,0) and F1(rho)=F(rho,E*).

Let c=1+a>0. On the feasible rho interval m0<=rho/sqrt(2), the derivative of m0+sqrt(rho²-m0²) is at most sqrt(2), since m0'=-c. Also (Gm0)'<=m0<=r/sqrt(2). Thus F0'< d(sqrt(2)+Sr/sqrt(2))-4rho0<0. The other endpoint is
  F1=d m*(2+GS)-rho²-2m*².
Here m*'=-(c+rho)/sqrt(1-4m0+2rho²)<0, d(2+GS)-4m*>0 and 2rho-dSm*>0 on [.246,.25] by exact interval signs. Therefore F1'<0 too. At r=.25, outward arithmetic yields F0(r)>.0002169 and F1(r)>.0002178; by monotonicity and concavity, every feasible F(rho,E)>0. This contradicts the derived necessary condition and proves the claim.

All quantitative signs are replayed by the [standalone directed interval checker](../experiments/check-r120-center-detour-obstruction.mjs). The proof uses the center's detour target through the SAME K, never a separate shortcut or an assumption O belongs to the controller. Convex closure may be taken if minima were initially formulated as infima, since all Euclidean detour expressions are continuous and coercive.
