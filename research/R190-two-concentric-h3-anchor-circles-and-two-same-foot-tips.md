# Two concentric anchor circles and two same-normal H³ tips in one relative price

Fix one field in the admitted finite-field scope of the R185 relative product-fibre theorem and a genuinely compatibly priced old \(P=\mathbb H^2\times_2 H\) with its already given full pure price, and with at least three orthogonal factor directions. Use curvature \(-1\) in the old base and its actual slice \(\mathbb H^2\times\{0\}\). Choose any base point o, any radius \(r_0>0\) and height \(T_0>0\). For two sufficiently close **distinct** fixed positive radii \(r_1,r_2\) near \(r_0\), and two distinct sufficiently close positive heights \(T_1,T_2\) near \(T_0\), there is one relative compatible extension retaining the entire old P and realizing the exact H³ distance menu on:

* the two **whole** old concentric base circles \(d_{\mathbb H^2}(o,b)=r_1,r_2\);
* two genuinely new points, representing the two same-sign normal offsets \(T_1,T_2\) over the one common foot o in the curvature-\(-1\) target H³ Fermi geometry.

All their old/old, old-circle-to-tip, and tip-pair distances are simultaneous. Both tips are in one actual registered fresh pure page, and neither belongs to old P. In particular one can take five noncoplanar target marks by choosing three noncollinear old anchors and the two tips, or arbitrary many old circle anchors. The old center exists natively but its distances to the fresh tips are **not** claimed to be \(T_i\). No third tip or arbitrary old base-to-tip profile is asserted.

## 1. One native complete fibre seam gives the exact radial model

Choose a unit Hilbert axis \(e_0\) and rewrite the genuine old product as
\[
              (\,\mathbb H^2\times_2 e_0^\perp\,)\times_2\mathbb R e_0 .
\]
Apply the audited [R185 relative full Euclidean-factor-fibre gluing](R185-relative-product-fibre-star-and-all-mixed-metric-rows.md) to one fresh registered copy of this **same actual source product**, with literal shared line \(\{(o,0)\}\times\mathbb R e_0\). It retains the entire old input price and the fresh inherited pure price. Its intrinsic metric is the product of the point wedge of the two actual transverse bases with this same axial real factor. An old base anchor \((b,0)\) has base distance \(r=d(o,b)\) from the shared fibre. A fresh physical mark at \((o,z e_0+h u)\), where \(u\) is a unit vector perpendicular to \(e_0\) and \(h>0\), therefore has **exact** mixed distance
\[
                          \sqrt{(r+h)^2+z^2}
 \tag{1}
\]
to that old anchor. This is one actual relative price of the whole book, not a separate choice per ring, phase or tip.

The true hyperbolic target cross distance is
\[
       D(r,T)=\operatorname{arcosh}(\cosh r\cosh T).
\]
For fixed radii \(r_1\ne r_2\) set
\[
 h(T)=\frac{[D(r_2,T)^2-r_2^2]-[D(r_1,T)^2-r_1^2]}
                  {2(r_2-r_1)},\qquad
 z(T)=\sqrt{D(r_1,T)^2-(r_1+h(T))^2}.
 \tag{2}
\]
The squared equality in (1) is then **exact** at both radii, if the parameters have the stated real positive signs.

## 2. A strict speed margin for the two physical tip coordinates

The real divided difference in (2) extends smoothly through equal radii: use the integral of the \(r\)-derivative of its smooth numerator over the interval, with a fixed unit interpolation parameter. At \(r_1=r_2=r>0\), put \(D=D(r,T)\), \(k=D_r\), \(\lambda=\sinh T/\sinh D\). The exact values are
\[
       h=Dk-r>0,\qquad z=D\lambda>0,\qquad k^2+\lambda^2=1.
\]
Indeed \(k\tanh D=\tanh r\), and \(D\coth D>r\coth r\) since \(D>r>0\) and \(s\coth s\) increases strictly. Positivity persists on an actual nearby compact parameter box. In particular the square root in (2) is the smooth positive branch there, including the \(T\) derivatives.

At equal radii, differentiation at fixed r gives
\[
 D_T=\frac{\cosh r\,\sinh T}{\sinh D},\qquad
 \frac{k_T}{\lambda}=-\frac{\sinh r}{\sinh^2 D},\qquad
 1-D_T^2=\frac{\sinh^2 r}{\sinh^2 D}.
\]
For the middle identity, \(k_T=k(\tanh T-D_T\coth D)=-k\tanh T/\sinh^2D\). Since \((k,\lambda)\) is a unit vector, the exact squared speed of the pair \((h,z)=(Dk-r,D\lambda)\) is
\[
 |(h,z)'(T)|^2
 =D_T^2+D^2 \frac{k_T^2}{\lambda^2}
 =1-\frac{\sinh^2 r}{\sinh^2 D}\!
                \left(1-\frac{D^2}{\sinh^2 D}\right)<1 .
 \tag{3}
\]
This is strict for \(r,T>0\). Choose a compact T interval about \(T_0\) and fix distinct \(r_1,r_2\) sufficiently close to \(r_0\) so that the actual pair in (2) still has speed uniformly strictly below one there, and \(h,z>0\). By shrinking the T interval further, every two \(T_1<T_2\) in it satisfy \(T_2-T_1<h(T_1)+h(T_2)\).

## 3. The two tips are one genuine pure pair

Keep both proposed fresh tips in that **one** already matched pure fresh product. Let their factor coordinates be \(z(T_i)e_0+h(T_i)u_i\), with \(u_1,u_2\) actual unit vectors in one real two-plane perpendicular to \(e_0\). Varying their angle continuously from zero to \(\pi\) realizes all tip-pair distances between
\[
 \sqrt{(z(T_2)-z(T_1))^2+(h(T_2)-h(T_1))^2}
 \quad\hbox{and}\quad
 \sqrt{(z(T_2)-z(T_1))^2+(h(T_2)+h(T_1))^2}.
\]
The former is strictly less than \(T_2-T_1\) by integrating the uniform genuine speed bound; the latter is greater by the preceding choice. Thus one true angle gives exactly the target same-normal distance \(T_2-T_1\). The azimuth is irrelevant to (1), so both exact circle data are unchanged. Each tip has strictly positive fibre distance \(h(T_i)\), hence no unintended identification with an old native point occurs in the true product-fibre book. No independently prescribed fresh price or arbitrary gluing is used; all placements, including the continuous native old circles, already exist in the one registered relative host.

**Review status.** Independent mathematical review passed, including the actual registered fibre antecedent, strict speed deficit and original-price preservation; not Lean-formalized.
