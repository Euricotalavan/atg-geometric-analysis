# R142: a certified thin-sliver obstruction on the measured forward branch

## Scope

This checks a particular branch of the **tangent-limit singleton equations** from R141, not every seven-point book placement. Let $x=s-a$, $y=s-b$, and $z=s-c$ be the physical semiperimeter defects of the three centers, with $x,y>0$, $z\to0^+$, side lengths $BC=y+z$, $CA=x+z$, $AB=c=x+y$, book spine order $A,C,B$, and tangent cycle $A\to B\to C\to A$. The fourth singleton uses the distinct fourth page. In this check the station of its hyperbolic representative has limiting coordinate $T\in(0,x)$ on the $AB$ geodesic; all four stationary positions stay separated. This is the branch observed in the bounded R141 diagnostics.

The directed interval tape [standalone interval replayer](../experiments/r142-leading-sliver-branch-contraction-q54.mjs) proves that the first four **scaled leading rows** have a unique regular common zero in the specified box. The fifth leading row is strictly negative throughout that box. Consequently, for all sufficiently small positive $z$, the full tangent-seed equations cannot have a zero in a neighborhood of this branch. No numerical upper bound on $z$ is claimed. This does not exclude other sliver gauges, stations, side shapes, or an unrestricted joint double-pair-splitting degeneration where the tangent approximation is not known at the required order.

## 1. Hyperbolic Fermi gauge

Along the true $AB$ geodesic set the stations $t_A=0,t_B=c,t_C=x$ at $z=0$. Use Fermi coordinates $(t,\eta)\mapsto(\cosh\eta\cosh t,\cosh\eta\sinh t,\sinh\eta)$ in the unit hyperboloid. The actual station and transverse coordinate of $C$ are
$$
 t_C=x+z\sigma_C+O(z^2),\quad
 \eta_C=\sqrt z\,v_C+O(z^{3/2}),\quad
 v_C^2=\frac{4}{\coth x+\coth y},\quad
 \sigma_C=\frac{\coth y-\coth x}{\coth x+\coth y}.
$$
Take $v_C>0$ and $v_A=v_B=\sigma_A=\sigma_B=0$. For example expand the exact equalities $\cosh \eta_C\cosh t_C=\cosh(x+z)$ and $\cosh\eta_C\cosh(c-t_C)=\cosh(y+z)$ to obtain $1=\sigma_C+\tfrac12v_C^2\coth x=-\sigma_C+\tfrac12v_C^2\coth y$. The hyperbolic singleton can be described exactly by station $T$ and transverse coordinate $\sqrt z\,v$, with $(T,v)$ variables; allowing $T$ to move with $z$ is part of the branch.

For two different stationary stations with signed difference $d$ and scaled transverse heights $a,b$, introduce
$$
 U(d,a,b)=|d|\big[(a^2+b^2)\coth|d|-2ab/\sinh|d|\big],
 \qquad
 V(d,a,b)=\frac{b-a\cosh|d|}{\sinh|d|}.
$$
The squared hyperbolic distance has first coefficient $U(d,a,b)$, plus $2d$ times the relative first station drift. The initial unit transverse component at the first point is $\sqrt z\,V(d,a,b)+O(z^{3/2})$ and the longitudinal component is $\operatorname{sgn}(d)(1-z V^2/2)+O(z^2)$. Both follow directly from the hyperboloid scalar product; for the latter, take the inner product of the terminal hyperboloid vector with the initial unit Fermi normal, and divide by the hyperbolic sine of the true distance.

## 2. Exact leading angle defects

For $i\to j$ let $l=t_j-t_i$, $u=T-t_i$, $\epsilon_i=\operatorname{sgn}(lu)$. Write $D_i=U(u,v_i,v)$, $D_j=U(u-l,v_j,v)$, $E_{ij}=U(l,v_i,v_j)$. The outgoing cosine in the hyperbolic model is
$$
 \epsilon_i\left[1-\frac z2\bigl(V(l,v_i,v_j)-\epsilon_iV(u,v_i,v)\bigr)^2\right]+O(z^2).
$$
With actual hyperbolic singleton distances $d_i$ and center distance $L_{ij}$, use $\Delta_i=d_j^2-d_i^2-L_{ij}^2+2L_{ij}d_i\cos\angle_i(j,D)$ as in R141. Its leading coefficient is
$$
 K_i=\lim_{z\to0}\frac{\Delta_i}{z}
   =D_j+(l/u-1)D_i+(u/l-1)E_{ij}
     -lu\bigl(V(l,v_i,v_j)-\epsilon_iV(u,v_i,v)\bigr)^2. \tag{1}
$$
To check signs, the multiplier of $D_i$ comes from $\epsilon_i L_{ij}/d_i-1$ at $z=0$, which is $l/u-1$, and similarly for $E_{ij}$. The station-drift terms cancel identically because the collinear hinge has $\Delta_i=0$ identically in its three axial stations. Formula (1) remains valid for opposite station directions using the displayed $\epsilon_i$.

For the book, use $\operatorname{sinhc}(t)=\sinh(t)/t$ and set
$$
 A=1-\frac{\operatorname{sinhc}(y)}{\operatorname{sinhc}(x)\operatorname{sinhc}(c)},\quad
 B=1-\frac{\operatorname{sinhc}(x)}{\operatorname{sinhc}(y)\operatorname{sinhc}(c)},\quad
 W=\coth x-1/x+\coth y-1/y.
$$
The pure-book heights satisfy $h_i=\sqrt z\,H_i+O(z^{3/2})$, with
$$
 H_A=x\sqrt{BW/A},\quad H_B=y\sqrt{AW/B},\quad H_C=\sqrt{AB/W}.
$$
Indeed the R138b third height defect is $R_C=zW+O(z^2)$, while the other two tend to $A,B$. The physical book closure divided by $z$ has limit
$$
 F_0=2-\frac{(H_B+H_C)^2}{2y}-\frac{(H_A+H_C)^2}{2x}+\frac{(H_A+H_B)^2}{2c}.
$$
The first order station drifts $\chi_A,\chi_B,\chi_C$ of the book are $0,-(H_A+H_B)^2/(2c),1-(H_A+H_C)^2/(2x)$.

The R141 angle-height functions $\Delta_i/(4h_j)$, after division by $\sqrt z$, tend to $f_i=K_i/(4H_j)$. Select $h=f_A$ as the candidate scaled singleton book height. The two additional angle rows are $f_B-h,f_C-h$. Requiring them is a genuine row condition, not an assumption about which unsigned angles have the same transverse sign.

## 3. Exact leading distance rows

Let the scaled squared-distance residual for center $i$ mean true hyperbolic squared distance minus the corresponding book squared distance. Before eliminating the book singleton station, its coefficient is $G_i+2(T-t_i)r$, where $r$ is the first shift of the hyperbolic singleton station relative to that of the book and
$$
 G_i=U(T-t_i,v_i,v)+2(T-t_i)(\chi_i-\sigma_i)-(h+H_i)^2 .
$$
As in R141, eliminate the book station by setting the B-minus-A row to zero. Since $(T-c)-T=-c$, one obtains $r=(G_B-G_A)/(2c)$. The two remaining leading rows, A and C-minus-A respectively, are
$$
 R_A=G_A+\frac{T}{c}(G_B-G_A),\qquad
 R_C=G_C-G_A-\frac{x}{c}(G_B-G_A). \tag{2}
$$
No unknown first-order station drift survives.

## 4. Exact box certificate and open-small conclusion

Use the center $(3.12600383904092,.953680193211694,2.968086879962958,.460927351852046)$ in $(x,y,T,v)$, with rational infinity-radius $5\cdot10^{-8}$. The four rows $F=(F_0,f_B-h,f_C-h,R_A)$ have one unique zero in the box. In detail the tape uses a fixed rational matrix $K$, directed interval differentiation, and checks
$$
 \|I-KDF\|_\infty<.01,\qquad
 \|KF(\mathrm{mid})\|_\infty<.99\cdot 5\cdot10^{-8}.
$$
The computed outward values are below .007232 and $6.50\cdot10^{-15}$, respectively. Thus $p\mapsto p-KF(p)$ is a contraction carrying the whole box strictly inside itself. The same norm proves $DF$ and $K$ invertible. The omitted row $R_C$ lies inside $(-.052463,-.052432)$ throughout the box and $h>.102$, so this is not a failed positive-height constraint. The tape uses exact integer assertions; floating conversion is used only to print intervals. Taylor bounds for hyperbolic sine/cosine are outward global on their certified input interval, and the automated derivative uses their exact derivatives.

The normalized finite tangent rows are real-analytic near $z=0$ in this stationary chart. Specifically $t_C$ is analytic from $\tanh t_C=(\cosh c-\cosh(y+z)/\cosh(x+z))/\sinh c$, and $\eta_C/\sqrt z$ is analytic by the inverse Taylor series of $\cosh$ in the squared variable, using its strictly positive leading coefficient. Each actual center/singleton distance is analytic in $z$, as the Lorentz products are even functions of $\sqrt z$ and stationary distances are separated from zero. The book heights divided by $\sqrt z$ are analytic by the third defect expansion and positive radicands. Thus the closure, the underlying $\Delta_i$, and the final squared-distance rows are analytic and vanish at $z=0$ before division, so their normalized rows extend analytically with the leading values computed above. Only the **tangent** equations are being extended here, not finite satellite errors.

By the implicit function theorem, the four-row zero continues as a unique nearby four-row branch for all sufficiently small $z\ge0$. The fifth normalized row stays negative there by continuity. Equivalently, the leading box's strict fifth-row margin already forbids exact common zeros in a smaller neighborhood for sufficiently small positive $z$. This is a principled local obstruction to the measured decreasing-residual R141 branch; it is not a numerical fit or an exclusion of every possible curvature degeneration.
