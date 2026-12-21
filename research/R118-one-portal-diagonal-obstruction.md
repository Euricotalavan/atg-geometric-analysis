# A single planar portal cannot add the quarter-radius diagonal to a point-tailed unit cross

**Scope.** The four old gates lie on two straight Euclidean diameters through \(O\). Independent point tails complete their four radii to one. The diagonal point reaches its total radius \(r\) via a folded point \(Z\) in that Euclidean plane of norm \(v\le r\), and a final point tail of length \(r-v\). The center-to-folded-point wire is direct: in particular it is enough that the single convex controller \(K\) contains \(O\). All folded-to-old-core distances have the planar detour form \(\min_{p\in K}(|Z-p|+|p-F|)\). This architecture cannot reproduce all 15 distances at \(r=1/4\), nor for all sufficiently small positive \(r\). The claim is not a nonexistence theorem for spectral points in general.

## The four old gates

In this architecture the old exact cross already forces the two diameters to be orthogonal and each opposite pair of gates to have equal radii. To see this, for old gate lengths \(s,t\) and cosine \(c\) of their angle, their total distance is \(2-s-t+\sqrt{s^2+t^2-2cst}\). A zero cap, or collinear axes (\(|c|=1\)), would give an old mixed distance of \(2\), impossible since \(L=\operatorname{arcosh}(\cosh^2 1)<2\). Otherwise the displayed function strictly decreases with either cap and decreases with \(c\). If \(c>0\), comparing the two X caps at fixed \(Y_+\) forces the positive X cap to be shorter; comparison at \(Y_-\) forces the reverse. The case \(c<0\) is the same with signs exchanged. Thus \(c=0\), and equal caps on each diameter follow by strict monotonicity. Denote them by \(t,u>0\), each at most one.

Put \(k=2-L\). The old equation \(t+u-\sqrt{t^2+u^2}=k\) gives \(tu=k(t+u)-k^2/2\). Therefore \(t,u\ge m_0=k+k^2/(2(1-k))\). As a function of \(t\in[m_0,1]\), \(t+u=t+k+k^2/(2(t-k))\) is convex with equal endpoint values \(1+m_0\); thus \(t+u\le1+m_0\). Since \(z/(kz-k^2/2)\) decreases,
\[
  1/t+1/u\ge S_0:=1+1/m_0.
\]

## Inequalities forced by two crossing chords

For each signed gate \(F_i\) with target core distance \(D_i\), define the nonnegative squared excess \(Q_i=(D_i^2-|Z-F_i|^2)/2\). Assume for the moment \(Z=(x,y)\) with \(0<x<t\) and \(0<y<u\).

If \(Q_{Y_-}>0\), the minimizing contact gives an outward supporting line of its focal ellipse, with the whole controller on the inward side. The foci \(Z\) and \(B=(0,-u)\) are strictly exterior. Let \(d_Z,d_B\) be their positive signed heights. Reflection in this line attains the elliptical detour at the contact, so \(Q_{Y_-}=2d_Zd_B\). The chord \([Z,B]\) meets \([O,(t,0)]\) at
\[
 P=\alpha Z+(1-\alpha)B=\lambda(t,0),\qquad
 \alpha=u/(u+y),\quad \lambda=\alpha x/t.
\]
The height of \(O\) is nonpositive. This is immediate when \(O\in K\); if only the center wire is direct, \(K\) meets \([O,Z]\) and the same sign follows because the support excludes \(Z\). Thus \(d_{X_+}\ge(\alpha d_Z+(1-\alpha)d_B)/\lambda>0\). Reflection provides a lower bound on the \(X_+\) detour through the same half-plane, giving
\[
 Q_{X_+}\ge2d_Zd_{X_+}\ge\frac{ty}{ux}Q_{Y_-}.
\]
If \(Q_{Y_-}=0\) the weak inequality holds from \(Q_{X_+}\ge0\) without choosing any active support. Swap the axes to get \(Q_{Y_+}\ge \frac{ux}{ty}Q_{X_-}\), covering zero excess in that wire too.

## Contradiction at \(r=1/4\)

Write \(H_\pm\) for the two hyperbolic diagonal distances at radius \(r\), and set
\[
 a=H_+-1-r,\quad b=H_--1-r,\quad d=b-a,\quad
 A=a(2v+a)/2,\quad B=b(2v+b)/2,\quad G=v+(a+b)/2.
\]
The core targets on a gate of radius \(t\) are \(t+v+a\) and \(t+v+b\). The triangle lower bound on a plus wire first gives \(2v+a\ge0\) and \(x,y\ge-v-a\). At \(r=1/4\), \(-r-a>0\), so both coordinates are positive and \(v\ge v_0=-a/(1+1/\sqrt2)\). Throughout \(v\in[v_0,r]\), \(A,B<0,\ G>0,\ 1+a>0,\ 1+b>0\). Expanding squared excess and using \(t,u\le1\) gives
\[
 m(v)=-v-a-A\le x,y\le M(v)=v+b+B.
\]
Here \(m\) decreases and \(M\) increases; \(m(r)>0\) and \(M(r)<m_0\), so the crossing hypotheses \(0<x<t,\ 0<y<u\) hold automatically.

After expanding and summing the two weak excess inequalities, using \(B-A=dG\) and \(x^2+y^2=v^2\), one obtains
\[
 2v^2\ge d\bigl[x+y+G(x/t+y/u)\bigr].
\]
These constraints require \(m(v)\le v/\sqrt2\), and such \(v\) form a terminal interval. On that interval the right side is at least \(d[m+\sqrt{v^2-m^2}+Gm S_0]\). Define \(F(v)\) as this lower bound minus \(2v^2\). The derivative of \(m+\sqrt{v^2-m^2}\) is at most \(\sqrt2\) because \(m'<0\) and \(m/\sqrt{v^2-m^2}\le1\); also \((Gm)'=m+(Gm')\le r/\sqrt2\). The [directed Q54 replay](../experiments/check-r118-one-portal-diagonal-obstruction.mjs) verifies all the parameter signs, together with
\[
 F'(v)\le d(\sqrt2+S_0r/\sqrt2)-4v_0<-.30637431,\qquad
 F(r)>.00021694.
\]
It follows that \(F(v)>0\) at every feasible \(v\), contradicting the necessary inequality.

## Small radii and remaining scope

For small \(r\), let \(C=\coth 1\) and \(s=1/\sqrt2\). The hyperbolic law expands as
\[
 H_\pm=1\mp sr+\tfrac14 C r^2\mp s(1/12-C^2/4)r^3+O(r^4).
\]
Then \(v_0/r\to1\), \(G(v_0)>0\) for all sufficiently small \(r>0\), and the same derivative bound is \(-2r+O(r^2)<0\). At \(v=r\), \(m(r)=sr+(1-C)r^2/4+O(r^3)\). Expanding the exact formula for \(F\) yields
\[
 F(r)=\left[\frac{CS_0}{4}+\frac16-\frac{C^2}{2}-\frac{(1-C)^2}{8}\right]r^4+O(r^5);
\]
the bracket is greater than \(.0783\) by the same directed check. The other required signs follow from these expansions: \(m(r)>0\), \(M(r)<m_0\), and \(A,B<0\) since \(2v_0+a,2v_0+b>0\). This proves the small-radius claim with an unquantified threshold.

The obstruction covers unequal initial cap lengths, arbitrary folded angle, and positive or zero diagonal tail. It does not cover multiple genuine portal selections, a center-to-cap wire which itself takes a longer detour, or a nonflat old core. In particular the [14-of-15 construction](R118-fourteen-of-fifteen-diagonal-distances.md) and a hypothetical general six-site spectral realization are not excluded as statements of their own scope.
