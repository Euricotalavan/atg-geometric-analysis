# Exact full signed two-radius orthogonal crosses in every finite hyperbolic dimension

For every finite \(d\ge2\), let \(d\) orthogonal geodesics pass through \(O\) in curvature −1 \(\mathbb H^d\). The \(4d+1\) points consisting of \(O\) and the marks of signed radii \(\pm1,\pm2\) on every axis admit all their distances in one compatible rescaled price. Over each admitted finite field we construct one full relative price at the same physical scale; R181 field transfer gives metric existence over the other fields. In dimension three this is all 78 wires, including all three negative outer marks. It is not a full-space embedding or a result about three radial levels.

## 1. The actual chart and elementary cap configuration

Let
\[
 h(v,w)=\operatorname{arcosh}(\cosh v\cosh w),\quad L=h(1,1),\quad
 J=h(2,1),\quad H=h(2,2),\quad c=(L^2-2)/2,\quad
 g(v,w)=\sqrt{v^2+w^2+2cvw}.
\]
Start with one genuinely priced chart \(P=\mathbb R^d\times_2 T_{2d}\), where \(T_{2d}\) is the star of \(2d\) half-lines. This chart is available from the R186 affine-factor relative theorem (glue full Euclidean \(\mathbb R^d\times\mathbb R\) copies at the full \(\mathbb R^d\) fibre and retain one appropriate half-line from each). The provisional mark \(p_a(v)\), on signed axis \(a=(i,\pm)\), lies at Euclidean coordinate \(\pm v\sqrt{1-c}\,e_i\) and tree depth \(v\sqrt c\) on its own branch. Preserve all core marks \(O,p_a(1)\) and keep the entire old chart for the attachment. Core distances are correct: \(1\) to the center, \(2\) for opposite same-axis units, and \(g(1,1)=L\) between different axes. For two distinct axes the full unextended provisional radial profile is \(g(v,w)\), independent of the signs.

Let \(E_a\) be the actual Euclidean \((d+1)\)-flat consisting of the Euclidean factor times the complete line between branch \(a\) and the opposite branch on the same axis. Set
\[
 t=\frac{1-(J-2)^2}{2(J-2-c)},\quad \lambda=2-t,\quad
 u_1=-\frac{t+c}{g(t,1)},\quad m=L/2.
\]
The exact identity \(\lambda+g(t,1)=J\) follows by squaring \(g(t,1)=t+J-2>0\). The rational certificate below verifies \(1<t<2\) and \(-1<u_1<-m<0\).

For a common parameter \(s\in[u_1,-m]\), attach one fresh Euclidean page over each actual old segment \(C_a=[p_a(t),p_a(2)]\) using the inherited \(E_a\) as its genuine common folded flat. The R181 dimensional Euclidean convex-attachment rule applies successively: the whole previous priced host, including every earlier fresh page and all of \(P\), is retained, while the adjoining page and its mixed distances to \(E_a\) have the exact Euclidean detour through the actual \(C_a\). No equality of independent page prices is imposed. In its fresh page place \(W_a\) of displacement length \(\lambda\) at \(p_a(t)\), with axial projection \(-\lambda s\) towards \(p_a(2)\), and perpendicular norm \(\lambda\sqrt{1-s^2}>0\). Thus its distance to station \(p_a(t+x)\), \(0\le x\le\lambda\), is
\[
 f_s(x)=\sqrt{\lambda^2+2\lambda sx+x^2}.
\]
The same parameter and physical scale are used for every page, regardless of the attachment order.

## 2. Why the total distance is the double-seam detour, not just an upper bound

We first record the positive-final-arm local transfer. Suppose a new page is relatively attached along a subset \(C\) of a registered genuine flat \(E\) as above; a previously present point \(V\) may be outside \(E\). Let \(p\in C\) minimize \(d_{\rm old}(V,p)+d_{\rm page}(p,W)\). Assume the actual old geodesic \(V\to p\) contains a positive final segment in \(E\). Pick \(q\) on this segment strictly before \(p\), with \(q\ne V\) if possible. Old triangle inequality implies that \(p\) also minimizes \(d_E(q,p')+d_{\rm page}(p',W)\) on \(C\): add the fixed \(d_{\rm old}(V,q)\) to both sides and use equality for \(p\). The exact relative \(E\)-to-page metric then makes \(q\to p\to W\) a geodesic. Its initial direction at \(q\) extends the old geodesic, so \(V\to q\to p\to W\) is a genuine local geodesic and hence a geodesic in the CAT(0) enlargement. If \(V\) itself belongs to \(E\), the exact relative metric directly supplies the same conclusion. In particular this argument preserves the true route (including intermediate subsegments), not just the number.

For two signed marks on different axes \(a,b\), consider \(W_a\) attached earlier than \(W_b\). For each old \(q=p_b(t+y)\) the path from station \(p_a(t+x)\) to \(q\) in \(P\) is a product geodesic with a positive initial subsegment in \(E_a\) and a positive final subsegment in \(E_b\). Indeed in the tree factor it travels inward along branch \(a\), through the tree origin, then outward on branch \(b\). Both endpoint depths are positive and the Euclidean factor coordinates follow an affine line. The first application of the transfer shows that \(d(W_a,q)\) is \(\min_x[f_s(x)+g(t+x,t+y)]\). One attaining geodesic uses the displayed old path and hence has positive final segment in \(E_b\). Those distances and those paths survive every later relative extension. Applying the transfer again when attaching \(W_b\), at a station minimizing the outer minimum, proves
\[
 d(W_a,W_b)=\min_{0\le x,y\le\lambda}
       [f_s(x)+g(t+x,t+y)+f_s(y)] .
\]
Compactness of the two closed intervals gives all minima. This argument never needs \(E_a=E_b\), Euclideanity of the whole old host, or a nonflat controller.

## 3. Old and same-axis wires

For a transverse old unit mark, the same transfer at one seam applies. The derivative of its old distance to \(p_a(t+x)\) at \(x=0\) is \((t+c)/g(t,1)=-u_1\), and \(f_s'(0)=s\). Their sum is convex with derivative \(s-u_1\ge0\), so the exact distance is \(g(t,1)+\lambda=J\).

For center \(O\), the old same-sign unit, and the old opposite unit, their true axial distances to \(p_a(t+x)\) increase with slope \(1\). These sites belong to \(E_a\). The same clamp, now with derivative \(1+s>0\), gives \(2,1,3\), respectively, and the actual geodesic from \(O\) to \(W_a\) passes through the old same-sign unit. For opposite outer marks on a single axis, concatenate these two geodesics at \(O\); the two germs are the actual old opposite germs, so the resulting path is CAT(0) geodesic with length \(4\). Relative extensions preserve all old core distances.

## 4. Choose one exact parameter for every outer transverse wire

Both \(f_s(x)\) and \(g(v,w)\) are Euclidean norms of affine/linear maps and hence convex. The double-seam function is invariant under \(x\leftrightarrow y\); averaging any point with its swap cannot increase it. Consequently every transverse pair of outer marks has the common value
\[
 D(s)=\min_{0\le x\le\lambda}\big[(t+x)L+2f_s(x)\big].
\]
It is continuous in \(s\) by compactness. At \(s=-m\), the derivative at \(0\) is \(L+2s=0\), so convexity gives \(D(-m)=tL+2\lambda>H\). At \(s=u_1\), use the single feasible test \(x=1/8\) to get
\[
 D(u_1)\le (t+1/8)L+2 f_{u_1}(1/8)<3.33729<H.
\]
The certificate \(\texttt{../experiments/check-r186-full-orthogonal-two-radius-signed-cross.mjs}\) derives rigorous brackets for \(L,J,H\) using 16-term rational cosh truncation with bounding geometric tail, and checks \(\lambda>1/8\), the sorting of \(s\) endpoints, \(tL+2\lambda\in(3.347,3.349)\), and the latter test in \((3.33727,3.33729)\). Equivalently the upper endpoint inequality is the R81 strict \(q<1\). It is not necessary to certify any optimizing station numerically. By IVT one \(s_*\in(u_1,-m)\) gives \(D(s_*)=H\) for every different-axis outer pair.

The dimensions of the individual relative flat passages are \(d+1\), and the computation and guards are independent of \(d\). For \(d=3\), the counts are 21 core wires; 42 between core and outer marks (24 transverse J and 18 axial); and 15 outer–outer wires (12 transverse H and 3 opposite wires of value 4). This completes all 78 wires in one actual common price.
