# R172: no exact same-page seventh over the one-guarded dominant-double roster

This note takes the exact necessary leading roster of the one-guarded-p dominant-double hierarchy as input, not a finite existence claim for that roster. All of its actual p-to-exterior and exterior mutual wires are exact. In the physical folded chord of the dominant exterior double A, divide coordinates by \(\varepsilon\) and put the currently anchored sites at \(0,L_\varepsilon\to L>0\). Write \(s\to0\) for the maximum depth in these rescaled units, with \(\varepsilon^2=o(s)\), and suppose the roster conclusion holds:

* \(\ell_s(x)/s\to\ell_0(x)=-1+(1-k)x/L\) for the rescaled spine line, with \(0<k<1\).
* The three outsiders F,I,S have distinct longitudinal limits, outside \(0,L\). Their depth divided by \(\varepsilon^2\) in the rescaled lengths tends to \(d_i^*=-w(x_i)/2>0\), where \(w(x)=c x(x-L)\), \(c=v_p/6<0\), and the guarded off-spine p has rescaled limiting ordinate \(v_p\).
* Their raw rescaled y ordinates divided by s tend to \(\ell_i=\ell_0(x_i)\), and their limiting H-minus-folded transverse displacements divided by \(\varepsilon^2\) equal \(w(x_i)\). The unique flipped outsider F has \(\ell_F=0\), while \(\ell_I,\ell_S\ne0\).

Now add a further label T in p's same page, with exact distances to p and all five exterior labels. Suppose its folded scaled location remains bounded and its rescaled ordinate \(y_T\to0\) (it is not a second guarded off-spine label). Then its limiting longitude must be \(0\) or \(L\), and \(y_T/s\to\ell_0(x_T)\); its physical page depth is \(o(\varepsilon s)\). In particular there is no new T with a separated, nonaxial limiting longitude. The final section also excludes the endpoint coalescences, using the roster's two unflipped outsiders. A T that stays guarded off the spine is already excluded by the two-reference intermediate sibling obstruction. This does not treat a label whose p wire is omitted.

## Exact expansions and the third-site direct comparisons

Use the rescaled H logarithm chart at the anchored A endpoint and write Δ for its coordinates minus ordinary scaled folded coordinates, on the appropriate raw-vs-reflected branch. For every outsider i the exact double feeds or the roster formula give
\[
 \Delta X_i=2\,s\,m_0\,\varepsilon^2 d_i^*+o(s\varepsilon^2),
 \qquad \Delta Y_i=\varepsilon^2 w_i+o(\varepsilon^2),
 \qquad m_0=\ell_0' .
\]
For the first equation the physical reflection shifts rescaled longitude by twice normal depth times the slope \(s(m_0+o(1))\); the H curvature correction to that reflected coordinate is \(O(\varepsilon^2s^2)=o(s\varepsilon^2)\) by the axial-factor expansion. The formula holds for the flipped site too because changing the transverse sign does not alter its reconstructed longitude. The notation \(w_i=w(x_i)\) uses limiting x.

For T both A feeds are the *ordinary raw* coordinates (no reflection). The direct signed reconstruction through A therefore gives \(\Delta X_T=O(\varepsilon^2 y_T^2)\) and its H ordinate is either \(y_T+O(\varepsilon^2|y_T|)\) or \(-y_T+O(\varepsilon^2|y_T|)\). The exact direct p–T wire gives \(\Delta Y_T/\varepsilon^2\to w_T=w(x_T)\). This follows as in the cubic-above proof: p has guarded nonzero rescaled v; use the exact norm of T to the first A endpoint, \(\Delta X_T=o(\varepsilon^2)\), the p curvature correction, and compare the actual p–T square at order \(\varepsilon^4\) physical squared. All terms involving its vanishing rescaled y_T in the curvature coefficient go to zero. This does not assume a lower bound on T's coordinate sizes or fix its H sign in advance.

All T-to-outsider wires are direct ordinary folded wires, since T is in p's page. The rescaled H squared gap differs from its Euclidean logarithm square by \(O(\varepsilon^2(y_T^2+s^2))\) by the axial quadratic factor (the H ordinate of T is \(O(|y_T|)\), which is exact even at zero). Expand the coordinate differences. If \(|y_T|/s\) were unbounded, divide each exact squared residual by \(\varepsilon^2 |y_T|\): all longitudinal, higher transverse and curvature terms tend to zero, leaving \(2\operatorname{sign}(y_T)(w_T-w_i)=0\). The genuine quadratic w cannot take a common value at all three distinct outside longitudes, contradiction. Thus \(y_T=O(s)\). Pass to \(t=\lim y_T/s\). The rescaled squared comparison divided by \(s\varepsilon^2\) now gives
\[
 -4 m_0 (x_T-x_i)d_i^*+2(t-\ell_i)(w_T-w_i)=0 .
\]
The curvature term is \(O(\varepsilon^2 s^2)\), the quadratic displacement term \(O(\varepsilon^4)\), both negligible at this normalization. Substitute \(d_i^*=-w_i/2\) and the affine formula for \(\ell_0\) to obtain the three exact limiting rows
\[
 (t-\ell_i)w_T+(\ell_0(x_T)-t) w_i=0 .
\tag{1}
\]

If \(x_T\notin\{0,L\}\), then \(w_T\ne0\), so the unflipped raw branch of T cannot have its required nonzero limiting \(\Delta Y_T/\varepsilon^2\). The flipped choice gives \(y_T=-\varepsilon^2 w_T/2+o(\varepsilon^2)\) and hence \(t=0\). Apply (1) at F, where \(\ell_F=0,w_F\ne0\): it forces \(\ell_0(x_T)=0\). Then apply (1) at I, where \(\ell_I\ne0\): it forces \(w_T=0\), contradiction. Thus \(w_T=0\) and \(x_T\) is one of the two anchored endpoint longitudes. Equation (1) at any outsider, with \(w_i\ne0\), now gives \(t=\ell_0(x_T)\). The latter is −1 or −k, both nonzero, so T uses the unflipped sign. Its actual p-page depth is the signed ordinate deficit from the physical spine; dividing that rescaled deficit by s gives zero. This is precisely physical depth \(o(\varepsilon s)\).



## The two unflipped outsider wires rule out the endpoint cases

The roster also gives \(s/\varepsilon\to\rho>0\). Let \(t=x_T\in\{0,L\}\). The preceding result gives \(y_T/s\to\ell_0(t)\), and T is unflipped in the actual two-anchor chart. The two outsiders \(j=I,S\) are unflipped as well, with actual reflected inputs \(R_j=(r_j,u_j)\) satisfying \(u_j/s\to\ell_0(x_j)\). In the plane containing p, T and the raw folded outsiders, T is on the p side of the spine. Thus T and \(R_j\) are on the same side, whereas T and the raw outsider are on opposite sides. If \(h_T\) denotes T's true depth in **rescaled lengths**, the ordinary raw squared T–j target exceeds the ordinary squared distance between the two anchored inputs \(T,R_j\) by exactly \(4h_T d_j\), from reflection through the spine.

Use the actual anchored two-feed determinant expansion for these two unflipped inputs. The squared H distance divided by \(\varepsilon^2\), minus the ordinary squared distance between \(T,R_j\), is
\[
 \frac{\varepsilon^2}{3}\det(T,R_j)
      \det(T-(L_\varepsilon,0),R_j-(L_\varepsilon,0))
       +O(\varepsilon^4)(y_T^2+u_j^2).
\tag{2}
\]
This is the relative anchored comparison from the one-p roster, valid for arbitrary bounded signed raw ordinates. Each determinant divided by s tends to its value on the two points of the affine line \(\ell_0\), and their product divided by \(s^2\) tends to \(k(t-x_j)^2\): the two intercepts at 0 and L are −1 and −k. The error in (2) is \(o(\varepsilon^4)\) since \(y_T,u_j=O(s)\) and \(s/\varepsilon\to\rho\). By the exact T–j wire and \(d_j/\varepsilon^2\to d_j^*=-c\,x_j(x_j-L)/2>0\), it follows that
\[
 \frac{h_T}{\varepsilon^2}\longrightarrow
 \frac{k\rho^2(t-x_j)^2}{12 d_j^*},\qquad j=I,S .
\tag{3}
\]
The two purported limits are distinct. Up to the shared nonzero constant, the longitude ratio \((t-x)^2/[x(x-L)]\) is \(x/(x-L)\) at t=0 and \((x-L)/x\) at t=L. Each is injective on the entire allowed real set excluding its pole, and \(x_I\ne x_S\), neither equal to 0 or L. This contradicts (3). Thus no such T exists even at the two forced endpoint locations. Since the two guarded-reference theorem excludes any subsequence where T has positive limiting rescaled depth, the roster cannot acquire an exact same-page seventh label of bounded rescaled position in any of these branches. No inference is made about completely different exterior rosters or a missing p–T wire.
