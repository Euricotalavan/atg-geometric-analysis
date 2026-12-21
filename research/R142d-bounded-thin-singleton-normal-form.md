# R142. The bounded thin singleton normal form

This note reduces the selected thin boundary of R141 to exact leading equations. It concerns **singleton calibration before splitting** the three centers. It does not assert a seventh mark, does not cover an escaping singleton, and does not interchange the old triangle degeneracy with a finite companion size.

## 1. Center family and gauges

Use physical semiperimeter defects $X,Y,Z>0$, with side lengths $(a,b,c)=(Y+Z,X+Z,X+Y)$; take $Z=\delta^2\downarrow0$ with $X,Y$ confined to a compact positive set. Put $c_*=X+Y$, stations $t_A=0,t_C=X,t_B=c_*$, and write $\kappa(u)=\sinh(u)/u$, $f=\log\kappa$. Set
$$
 A_*=1-\frac{\kappa(Y)}{\kappa(X)\kappa(c_*)},\quad
 B_*=1-\frac{\kappa(X)}{\kappa(Y)\kappa(c_*)},\quad
 P_*=f'(X)+f'(Y)>0 .
$$
The old angle matching gives $R_C=ZP_*+O(Z^2)$ while $R_A\to A_*,R_B\to B_*$. Thus the actual heights are $h_i=\delta H_i+O(\delta^3)$, where
$$
H_A=X\sqrt{B_*P_*/A_*},\qquad
H_B=Y\sqrt{A_*P_*/B_*},\qquad
H_C=\sqrt{A_*B_*/P_*}.
$$
The quotients $h_i/\delta$ are analytic in $X,Y,Z$ near $Z=0$, because the only vanishing factor $R_C$ has the positive analytic quotient $R_C/Z$. Fix the book gauge by placing the center abscissas at $0,g_{AB},g_{AC}$ in labels $A,B,C$, as in the R139 order. Their expansions are $x_i=t_i+Z p_i+O(Z^2)$, with
$$
p_A=0,\quad p_B=-\frac{(H_A+H_B)^2}{2c_*},\quad
p_C=1-\frac{(H_A+H_C)^2}{2X}.
$$
The literal horizontal closure divided by $Z$ is analytic. Its limit is
$$
C_0=2-\frac{(H_B+H_C)^2}{2Y}
       -\frac{(H_A+H_C)^2}{2X}
       +\frac{(H_A+H_B)^2}{2c_*}.
$$
With $u=X/\sinh X,\ v_0=Y/\sinh Y,\ w=c_*/\sinh c_*$ and $D=XY P_*/c_*=uv_0/w-1>0$, direct algebra gives
$$
2DA_*B_* C_0
 =\big[(u+v_0)^2-(1+w)^2\big]
  \big[(1-w)^2-(u-v_0)^2\big].
$$
The second bracket is positive since $w<\min(u,v_0)<1$. The positive scale boundary is thus $u+v_0-1-w=0$. The [R142 center-closure proof](R142-thin-boundary-closure.md) shows that for every $Y>0$ this has exactly one positive simple root $X=X_0(Y)$, and extends it to an exact analytic branch $X=X(Y,Z)$ of the actual divided closure. No arbitrary approximate horizontal coordinates are used.

In the hyperbolic Fermi gauge take $A,B$ on the reference geodesic with stations $0,c_*$, and $C$ on its positive normal side. The center Fermi coordinates have expansions $(t_i+Z u_i+O(Z^2),\delta a_i+O(\delta^3))$, where
$$
u_A=u_B=a_A=a_B=0,\qquad
u_C=\frac{\coth Y-\coth X}{\coth X+\coth Y},\qquad
a_C=\sqrt{\frac4{\coth X+\coth Y}}>0 .
$$
For instance in the hyperboloid take $A=(1,0,0)$, $B=(\cosh c_*,\sinh c_*,0)$ and $C_0=\cosh b,\ C_1=(\cosh c_*\cosh b-\cosh a)/\sinh c_*,\ C_2=\sqrt{C_0^2-C_1^2-1}$. At $Z=0$ the radicand of $C_2$ vanishes and its $Z$-derivative is $4\sinh X\sinh Y/\sinh c_*>0$, giving the analytic signed square-root branch. Its normal coordinate is $\operatorname{arsinh}C_2$ and its axial coordinate is $\operatorname{artanh}(C_1/C_0)$, yielding the formulas.

## 2. Why a bounded exact calibration has this scale

Let a sequence of singleton candidates have bounded physical book coordinates $(X_U,H)$, with all three center distances exact, along the center family above. After passing to limits, the three true hyperbolic centers lie on one geodesic at the three distinct stations. Their exact distance data to the limiting singleton coincide with a Euclidean comparison to three collinear points on the book spine. Strict hyperbolic chord comparison forces the limiting singleton onto the same hyperbolic line. Its exact squared distance difference to $A,B$ then forces the same axial coordinate on both sides, and the limiting book height is zero. This argument applies to every convergent subsequence.

Write the singleton's true Fermi point $(T,w_H)$, where $w_H\to0$, and let $J(s)=s\coth s$ with $J(0)=1$. For each center the exact hyperboloid distance expansion is
$$
d_{\mathbb H}(P,A_i)^2=(T-t_i)^2+J(T-t_i)w_H^2
                       +O(\delta|w_H|+\delta^2+w_H^4),
$$
uniformly for bounded $T$ and compact positive $X,Y$. The book square is
$$
d_{\rm book}(U,A_i)^2=(X_U-t_i)^2+H^2+O(\delta H+\delta^2).
$$
The estimates follow from analyticity of $(\operatorname{arcosh}z)^2$ even at the diagonal, and the mixed altitude term has size $O(\delta|w_H|)$. Take the combination with weights $Y/c_*,X/c_*,-1$ on $A,B,C$. This eliminates $H^2$, and the quadratic terms in either axial coordinate give the same constant. The coefficient of $w_H^2$ is strictly positive by the strict convexity of $J$, uniformly on the compact range. Hence, after absorbing $w_H^4$,
$$
w_H^2\le O(\delta|w_H|+\delta H+\delta^2).
$$
The $A,B$ difference (both hyperbolic center altitudes zero) gives
$|X_U-T|\le O(w_H^2+\delta H+\delta^2)$. Any one absolute center row then gives $H^2\le O(w_H^2+\delta H+\delta^2)$. Combining yields
$$
w_H,H=O(\delta),\qquad X_U-T=O(\delta^2).
$$
Thus the normalized variables below are forced bounded in this regime rather than posited from a fit.

## 3. Leading distance and angular equations

Use $P=(T,\delta v)$ and $U=(T+Z\xi,\delta q)$, with $q>0$. For $s_i=T-t_i$ define $S(s)=s/\sinh s$ with $S(0)=1$. Dividing the three center squared-distance differences by $Z$ gives the analytic leading equations
$$
D_i=2s_i(\xi+u_i-p_i)+(q+H_i)^2
    -J(s_i)(v^2+a_i^2)+2S(s_i)v a_i=0 .
$$
This follows by expanding the exact Fermi cosine
$\cosh(\Delta t)\cosh(\delta a_i)\cosh(\delta v)-\sinh(\delta a_i)\sinh(\delta v)$.
Both even functions $J,S$ include zero axial gap without singularity. The first nontrivial book corrections are its axial changes $p_i,\xi$ and its genuine cross-page vertical sum $q+H_i$.

**Distance sign convention (R142b check).** The singleton station shift is book minus hyperbolic, $\xi=(X_U-T)/Z$, and $s_i=T-t_i$ is signed. The book-minus-hyperbolic longitudinal term is $2s_i(\xi-p_i+u_i)$. In the opposite convention let $G_i$ denote hyperbolic minus book at $\xi=0$:
$$
G_i=J(s_i)(v^2+a_i^2)-2S(s_i)va_i+2s_i(p_i-u_i)-(q+H_i)^2.
$$
The full hyperbolic-minus-book row is $G_i-2s_i\xi$. As $s_B-s_A=-c_*$, row B minus row A is $G_B-G_A+2c_*\xi$, so $\xi=(G_A-G_B)/(2c_*)$. Substitution leaves the two exact residuals used by the R142b checker:
$$
G_A+\frac{T}{c_*}(G_B-G_A),
\qquad
G_C-G_A-\frac{X}{c_*}(G_B-G_A).
$$

For an outgoing edge $i\to j$, let $L=|t_j-t_i|$, $s=\operatorname{sgn}(t_j-t_i)(T-t_i)$ and
$$
a_{ij}(T)=\frac{a_i\sinh(t_j-T)+a_j\sinh(T-t_i)}{\sinh(t_j-t_i)},\qquad
K(L,s)=J(L-s)-J(s)+LJ'(s)>0 .
$$
The angular row $\Delta_i(P)-4h_j H=0$ divided by $Z$ has limit
$$
[v-a_{ij}(T)]^2 K(L,s)-4H_jq=0 .
$$
To check this exactly, the unit spacelike normal $N_{ij}$ to the Lorentz plane of the actual edge is analytic in $\delta$, with third coordinate $1+O(\delta^2)$. Its first two linear coefficients are determined by orthogonality to the two centers; the resulting signed normal coordinate of $P$ is $\delta[v-a_{ij}(T)]+O(\delta^3)$, uniformly. The signed perpendicular distance is the inverse hyperbolic sine of this normal coordinate. The actual foot coordinate differs from $s$ by $O(\delta^2)$ (project to this Lorentz plane, normalize the projected timelike vector, and use its outgoing tangent coordinate). At signed perpendicular distance $\eta$, squared distance to a geodesic parameter $t$ is $\operatorname{arcosh}(\cosh\eta\cosh(t-s_{\rm live}))^2=(t-s_{\rm live})^2+\eta^2 J(t-s_{\rm live})+O(\eta^4)$, with the same uniform differentiability in $t$. Its affine-subtracted tangent remainder is the displayed formula. Positivity is the strict tangent remainder of $J$, whose second derivative is positive even through zero. All these divided expressions extend analytically in $Z$: after the analytic signed normal and center square-root branches, the squared expressions are even in $\delta$, and the constant terms cancel identically.

In particular $q$ cannot tend to zero along a bounded exact angular calibration: a zero limiting $q$ forces $v=a_{ij}(T)$ on all three extended edges. The edge $AB$ gives $v=0$; the edges $AC,BC$ would force respectively $T=0,T=c_*$ since $a_C>0$. Thus any bounded matched singleton has positive normalized height in the limit. This remains true at a coincident *axial* station; the next linear reduction excludes those coincidences from its domain.

## 4. Leading sign branches at separated stations

Suppose $T$ is separated from all three stations $t_i$. Put $d=t_j-t_i$ **signed**, $s_i=T-t_i$. In the local orthonormal Fermi basis, the signed slope with respect to the positive axial direction of the hyperbolic outgoing vector is $\delta(a_j-a_i\cosh d)/\sinh d+O(\delta^3)$. This follows by pairing its unit hyperboloid tangent with the local normal, and dividing by the leading axial sign. The book slope is $-\delta(H_i+H_j)/d+O(\delta^3)$; use analogous formulas to the singleton. The cosine between two directions with axial signs $s,s'$ and scaled signed slopes $k,k'$ is $ss'[1-\delta^2(k-k')^2/2]+O(\delta^4)$. Equality of the outgoing angle thus requires one of the eight sign choices $\varepsilon_i=\pm1$ and the **linear** system
$$
q+\varepsilon_i S(s_i)v=C_i,\qquad
C_i=-H_i+\frac{s_i(H_i+H_j)}d+
 \varepsilon_i s_i\left[a_i\coth s_i+
               \frac{a_j-a_i\cosh d}{\sinh d}\right].
$$
When the three leading center-distance rows are satisfied this is equivalent, up to the finite sign choice, to the leading angular-remainder equations. This equivalence follows either from the two cosine expansions or the exact unfolded cosine identity with the center rows subtracted. It does not impose equality of signed transverse angles between the geometries.

The two-column coefficient matrix always has rank two: $S(s)>0$ strictly decreases in $|s|$, and three distinct axial stations cannot all be equidistant from $T$. Hence each sign branch solves $q,v$ from a nonparallel pair of rows, with a third scalar check and the strict condition $q>0$. Eliminate $\xi$ by any distance row with nonzero $s_i$. Using $X=X_0(Y)$ from center closure, the remaining system is exactly **three scalar residuals in $(Y,T)$**: one linear angular consistency and two distance residuals. At an axial collision use the analytic remainder system instead, not the divided slope notation.

## 5. Exact finite continuation of the separated sign branches

The eight sign sectors can be used for analytic residuals at **positive** $Z$, not just at leading order. In either geometry use a local orthonormal axial and transverse frame and define the actual small slope angle $\omega_{ij}$ as $\arctan$ of transverse component divided by signed axial component of the direction, and similarly $\omega_{iU}$. All these axial components stay away from zero in the separated sector. In the book this ratio is the negative sum of the relevant two heights divided by the signed station difference; in the hyperboloid it is $\langle p_j,e_{\eta,i}\rangle/\langle p_j,e_{t,i}\rangle$ for the local unit Fermi axes (use the singleton vector in its place). Reflection of all normal coordinates with $\delta\mapsto-\delta$ makes the angles odd analytic in $\delta$. The signs of the leading axial components agree in both geometries. Exact equality of the outgoing cosines is therefore equivalent to one of the eight equations
$$
(\omega_{iU}^{\rm book}-\omega_{ij}^{\rm book})/\delta
=\varepsilon_i(\omega_{iU}^{\mathbb H}-\omega_{ij}^{\mathbb H})/\delta
$$
at each vertex. Here $\cos a=\cos b$ with both reduced angles near zero means $a=b$ or $a=-b$; no additional period occurs. The quotients are analytic in $Z$, and at zero these are the linear branches above up to nonzero row scalings. This regularity holds even if the small angles vanish at leading order; one need not differentiate their squares.

At a separated base solution of the selected rows, their rank-two coefficient matrix solves $q,v$ analytically from two rows. At $Z=0$ they have no dependence on $\xi$. Hence one divided distance row, whose leading $\xi$-derivative is $2s_i\ne0$, then eliminates $\xi$ analytically. The third angular consistency and two remaining distances give three exact analytic rows in $(Y,T,Z)$ after the true center closure $X=X(Y,Z)$. Positivity and separation remain strict locally. This is a finite local reduction for testing positive $Z$, not a positive solution.

## Evidence and unresolved scope

One rigorous next test is a strictly rejected or matched compact sector in the normalized variables, not a small unscaled residual. Exact exclusion of the leading system on such a compact sector rules out exact small-$Z$ calibration there by continuity. Even a complete leading zero does not construct a finite positive-$Z$ singleton: the full residuals and their continuation would still have to be addressed. In fact, a nonsingular square derivative of the full analytic zero system with $Z$ as an unknown can certify an **isolated boundary zero**, not a positive-$Z$ branch. The [separate R142 directed checker](R142b-forward-thin-sliver-obstruction.md) has a regular root of one measured *subsystem* with a strictly failing omitted row; that is a local boundary exclusion, not a theorem about every sliver or about all seven-point books.
