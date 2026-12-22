# A single off-spine feed excludes the regular small-scale exterior pattern

Consider literal Euclidean-book configurations and curvature \(-1\) hyperbolic points, with matching distances on a specified finite set of labels. Fix a small scale \(\varepsilon\to0\). All coordinates below refer to the planar unfolding against the page of a mark \(P\). After division by \(\varepsilon\), assume that \(P\) has a bounded limit strictly off the limiting spine, and that a finite set of exterior marks in other pages has pairwise distinct limits on this spine. Assume all \(P\)-to-exterior and all exterior-to-exterior wires match exactly. The exterior physical depths \(H_i\) are \(O(\varepsilon^2)\), and at least two labels in different exterior pages have \(H_i/\varepsilon^2\) bounded below by positive constants.

Under these assumptions, neither of the following exterior occupancies is possible:

* Some exterior page contains two distinct labels and there are at least two exterior labels outside that page.
* At least four exterior pages each contain a singleton (in particular, an all-singleton exterior pattern of size at least four).

For the \(3+2+2+1\) one-omission slate with the omitted edge within the triple page, this theorem uses only one guarded off-spine label of the triple page plus the five exterior labels. It makes no assumption about the omitted width, the position or separation of its other endpoint, or any other mark of the triple page. It therefore applies even when the omitted siblings coalesce in the scaled limit. It does not cover a collapsing exterior longitudinal pair, an off-spine reference itself tending to the spine in the scaled limit, or the absence of a guarded exterior depth product.

## One guarded feed fixes the transverse error

Use any two distinct exterior marks \(A,B\) as local anchors. Take their current folded chord as the horizontal axis. In rescaled book coordinates \(v_i=(x_i,y_i)\), put \(A=0\) and \(B=(d,0)\), where \(d\) is bounded away from zero. In the rescaled hyperbolic logarithm chart at \(A\) directed toward \(B\), write \(V_i=(X_i,Y_i)\). Its \(B\)-coordinate is \((d+O(\varepsilon^2),0)\): the two anchors' book squared distance differs from their folded squared distance by zero or \(4H_AH_B=O(\varepsilon^4)\), and their normalized separation is positive. All these logarithm coordinates are bounded, by the exact feeds to \(A\).

The local squared-distance expansion in curvature \(-1\) is
\[
 d_H(\exp_A(\varepsilon V_i),\exp_A(\varepsilon V_j))^2
   =\varepsilon^2 |V_i-V_j|^2+
       \frac{\varepsilon^4}{3}\det(V_i,V_j)^2+O(\varepsilon^6).
\]
The error is uniform for bounded vectors, including coinciding vectors, by expansion of the hyperbolic cosine law in the squared lengths. All feeds to \(A,B\) are exact, and their book squared lengths differ from the folded ones by at most \(O(\varepsilon^4)\). This includes the direct feeds to \(P\), which have zero such difference. Consequently, for every label considered,
\[
 |V_i|^2-|v_i|^2=O(\varepsilon^2),\qquad
 |V_i-(d,0)|^2-|v_i-(d,0)|^2=O(\varepsilon^2).
\]
The \(O(\varepsilon^2)\) change from the actual normalized H anchor coordinate to \((d,0)\) has been absorbed into the second bound. Subtracting gives \(X_i-x_i=O(\varepsilon^2)\).

The chord tends to the limiting spine, so \(y_P\) is bounded away from zero. Reflect the H logarithm chart to give \(P\) the book transverse sign. The bound on squared norms then yields \(Y_P-y_P=O(\varepsilon^2)\). For each exterior \(i\) compare the exact squared \(P\)-feed after dividing by \(\varepsilon^2\). Subtracting the two squared norms controls everything except the coordinate product; the longitudinal product is already correct to \(O(\varepsilon^2)\) and the transverse product differs by \(y_P(Y_i-y_i)+O(\varepsilon^2)\). Therefore
\[
 Y_i-y_i=O(\varepsilon^2).
\]
This step never divides by the exterior ordinates, which tend to zero. No assumption on their transverse H signs is needed.

## The exterior equations reduce to an impossible one-dimensional system

For two exterior points the normalized book ordinates and H ordinates tend to zero. Thus the difference of their squared transverse gaps is \(o(\varepsilon^2)\), because the gap errors are \(O(\varepsilon^2)\); the curvature term is \(o(\varepsilon^4)\) in physical squares as well. Put \(\beta_i=(X_i-x_i)/\varepsilon^2\), and pass to limits of the bounded \(\beta_i\), \(H_i/\varepsilon^2\), and \(x_i\). Denote those limits by \(b_i,d_i,x_i\), respectively. The exact retained exterior equations give
\[
 (x_i-x_j)(b_i-b_j)=
   \begin{cases}
     0,&i,j\text{ in the same page},\\
     2d_i d_j,&i,j\text{ in different pages}.
   \end{cases}
\tag{1}
\]
All \(x_i\) are distinct. Hence \(b_i\) is constant within each page. If any \(d_i=0\), its exact cross equations force this constant to be the same in every other page, contradicting the stipulated positive cross product. Thus all \(d_i>0\).

Now suppose a page contains \(A_1,A_2\) and has two outside labels \(j,k\). For each outside label \(j\), the common \(b\)-value within \(A_1,A_2\) and the cross equations force
\[
 \frac{d_{A_1}}{d_{A_2}}
       =\frac{x_{A_1}-x_j}{x_{A_2}-x_j}.
\]
Both numerator and denominator differences are nonzero, and so are the canceled interpage differences of \(b\). The fraction is injective in \(x_j\) for \(x_j\ne x_{A_2}\) because \(x_{A_1}\ne x_{A_2}\). It gives contradictory values at \(x_j\ne x_k\).

For four singleton labels in different exterior pages, choose their increasing order in \(x\). Equation (1) implies that \(b\) increases in the same order. For any \(x_i<x_j<x_k\), expansion of the two sums of positive increments gives
\[
 (x_k-x_i)(b_k-b_i)>
 (x_j-x_i)(b_j-b_i)+(x_k-x_j)(b_k-b_j).
\]
Using (1), this yields \(d_i d_k>d_i d_j+d_j d_k\), hence \(d_j<\min(d_i,d_k)\). Applying this to the first and the last three of four labels demands respectively \(d_2<d_3\) and \(d_3<d_2\), impossible.

The obstruction is local and asymptotic. It uses only one off-spine reference, exact feeds to the exterior, distinct limiting exterior longitudes, and the scale and positivity of the depth product. It is not an unrestricted capacity bound.