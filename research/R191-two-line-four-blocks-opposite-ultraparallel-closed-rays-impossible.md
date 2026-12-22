# Opposite ultraparallel rays cannot support two exact four-point blocks

**Theorem.** In the [intrinsic two-collinear-four-block chart](R191-two-collinear-four-blocks-intrinsic-bilinear-book-chart.md), suppose the two true H² target lines are ultraparallel. Orient their arclengths correspondingly by parallel transport along their common perpendicular. The two whole marked blocks cannot lie on two opposite closed rays from their respective perpendicular feet. Together with the [intersecting, asymptotic, and same-ray cases](R191-two-line-four-blocks-intersecting-target-axes-impossible.md), every remaining two-line fit must have ultraparallel axes and at least one marked span strictly straddling its perpendicular foot. This does not address straddling placements.

## 1. What the native virtual cut requires

Keep signed arclength origins arbitrary and increasing page orders along each block. The actual A bookmarks have increasing positions \(a<b<c<d\); their virtual A spine cut is a single \(t_0\in(b,c)\). For each one of the four named B sites \(u\), put \(F_u(t)=D(t,u)^2-t^2\), with \(D\) the true H² cross distance. The left secant of \(F_u\) through \(a,b\) and the right secant through \(c,d\) must have *the same extrapolated value at \(t_0\)*. Indeed, at fixed B the native squared cross distance minus \(t^2\) is affine on either side of this cut and continuous at the cut. Its affine pieces agree with the relevant true rows at both endpoints of each A page.

Consider the linear functional \(\mathcal L(F)\) defined as the left secant evaluated at \(t_0\) minus the right secant evaluated there. It annihilates all affine functions. For \(C^2\) functions on \([a,d]\),
\[
\mathcal L(F)=\int_a^d K(t)F''(t)\,dt,\qquad K(t)=\mathcal L((\,\cdot-t)_+).
\]
This follows by integrating \(F''\) twice against \((s-t)_+\) at \(s=a,b,c,d\) and cancelling the affine terms. On \([b,c]\) the kernel is \(K(t)=t-t_0\): the left secant in the hinge is zero and the right is \(t_0-t\). On \([a,b]\) and \([c,d]\) it is affine joining the neighboring gap value to zero at \(a,d\), respectively. Hence \(K\) is strictly negative on \((a,t_0)\) and strictly positive on \((t_0,d)\). It is the same kernel for every B site.

## 2. An exact log-concavity in the cosine variable

Set \(G(D)=(D\cosh D-\sinh D)/\sinh^3D\) and \(H(C)=\log G(\operatorname{arcosh}C)\), \(C>1\). In addition to \(H'(C)<0\), we will use
\[
                  H''(C)+H'(C)/C<0. \tag{1}
\]
The first sign is equivalent to \(G'<0\), verified by differentiating: the numerator of \(G'\) has the sign of \(3\sinh D\cosh D-D(3+2\sinh^2D)\), whose negative has derivative \(4\sinh D(D\cosh D-\sinh D)>0\) and starts at zero.

For (1), set \(z=\tanh D\in(0,1)\), \(x=\operatorname{artanh}z\), and differentiate exactly to obtain \(E=-CH'(C)=3/z^2-x/(x-z)\). Its z-derivative is
\[
              E_z=-6/z^3+\frac{z/(1-z^2)-x}{(x-z)^2}.
\]
It is strictly positive. In fact divide the equivalent inequality \(z^3[z/(1-z^2)-x]>6(x-z)^2\) by \(z^6\) and expand in \(w=z^2\). Its left coefficient of \(w^n\) is \((2n+2)/(2n+3)\), while its right coefficient is
\[
          6\sum_{i=0}^n\frac{1}{(2i+3)(2(n-i)+3)}
            =\frac{6}{n+3}\sum_{i=0}^n\frac1{2i+3}.
\]
To compare coefficients, let \(R_n=(n+1)(n+3)/(3(2n+3))\). The inequality needed is \(R_n\ge\sum_{i=0}^n(2i+3)^{-1}\). It is an equality at \(n=0\), and
\(R_n-R_{n-1}-1/(2n+3)=2n(n-1)/[3(2n+3)(2n+1)]\) for \(n\ge1\), strictly positive for \(n\ge2\). Thus the series inequality is strict for every \(0<w<1\). Since \(dz/dC>0\), this proves \(E_C>0\), equivalent to (1).

## 3. Strict ratio order contradicts the shared cut

Orient both coordinates away from their feet on the respective opposite rays. This can reverse either initial page order, which only exchanges the left and right pairs on that block; redo \(a<b<c<d\) in these coordinates. The native condition of §1 remains unchanged. Now \(t,u\ge0\) and the true cosine of their distance is
\[
       C=A\cosh t\cosh u+\sinh t\sinh u,\qquad A=\cosh\Delta>1
\]
for true perpendicular separation \(\Delta>0\). Direct differentiation gives \(C C_{tu}-C_tC_u=A\), and both \(C_t,C_u\ge0\). Thus by (1),
\[
 \partial_{tu}\log G(D)
   =\frac{A}{C}H'(C)+C_tC_u\bigl(H''(C)+H'(C)/C\bigr)<0. \tag{2}
\]
By the hyperbolic Fermi second derivative, or differentiating this cosine expression with \(C_{tt}=C\),
\[
         F_u''(t)=2\sinh^2\Delta\,\cosh^2 u\,G(D(t,u)).
\]
In particular the native condition at each B site becomes \(\int_a^d K(t)G(D(t,u))\,dt=0\), after cancelling its strictly positive factor depending only on \(u\).

Choose any two distinct B parameters \(u_1<u_2\). By (2) the ratio \(R(t)=G(D(t,u_2))/G(D(t,u_1))\) is strictly decreasing for \(t\ge0\), including the possible closed-ray boundary by integration over every positive-width parameter interval. If the first B site satisfies the cut equality, the integral for the second is
\[
     \int_a^d K(t)G(D(t,u_1))\bigl(R(t)-R(t_0)\bigr)\,dt<0 .
\]
Here the sign on both nonempty intervals \((a,t_0)\) and \((t_0,d)\) is strict, since \(K\) changes from negative to positive and \(R\) is strictly decreasing. This contradicts the second B site's cut equality, proving the theorem. No slopes, symmetric roster, or minimum gaps beyond distinct named sites are assumed.
