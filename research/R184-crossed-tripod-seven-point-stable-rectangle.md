# Quantitative propagation from the seven crossed-tripod axis labels

This strengthens the known qualitative seven-point CAT(0) rigidity and its existing cofinal obstruction. It gives an explicit finite reconstruction modulus and, combined with the R183 explicit stencil, a numerical error floor on the seven labels alone. It is not a no-go for arbitrary spectral or non-tree architectures.

Let O and the six unit tips \(X_i,Y_j\), \(i,j=1,2,3\), have their crossed-tripod distances to within e in a complete CAT(0) space: all center distances 1, distinct within-factor tip distances 2, cross distances \(\sqrt2\). Assume \(0\le e\le26^{-2}\). A canonical geodesic interpolation of these same seven labels realizes the entire product of the truncated radius-\(1/12\) tripods to absolute error at most \(24e^{1/8}\). At e=0 this gives an actual local isometric product, without using a new spectral hypothesis.

## 1. Distance control on actual axis segments

For any two selected X arms and two selected Y arms, use signed coordinates in [-1,1]. Let \(X(r)\) be the \((1+r)/2\) fraction on the actual segment between the X tips, and \(Y(s)\) the corresponding Y fraction. These are local to the selected rectangle. Their two true midpoints are each within \(2\sqrt e\) of O: squared convexity bounds the squared distance by \((1+e)^2-(2-e)^2/4\le4e\). Pure axis squared distance errors relative to \(|r-r'|^2\) and \(|s-s'|^2\) are at most \(5e\).

For mixed axis points \(X(r),Y(s)\), apply squared convexity twice, from the four cross-tip distances:
\[
 d(X(r),Y(s))^2 \le (\sqrt2+e)^2
        -u(1-u)(2-e)^2-v(1-v)(2-e)^2\le r^2+s^2+6e,
 \quad u=(1+r)/2,\ v=(1+s)/2.
\]
For the lower bound use the X-midpoint \(X(0)\) between \(X(r)\) and \(X(-r)\). Its distance to \(Y(s)\) is at least \(|s|(1-e/2)-4\sqrt e\), giving squared lower bound \(s^2-e-8\sqrt e\). Together with the mixed upper bound for \(X(-r),Y(s)\) and squared convexity this yields
\[
 d(X(r),Y(s))^2\ge r^2+s^2-10e-16\sqrt e.
\]
Thus every pair of either-axis reference points has absolute squared error at most \(\eta:=26\sqrt e\le1\). This argument does not infer small actual angles from nearly antipodal long tip distances.

## 2. A controlled interpolation and its outward witness

For a signed coordinate \(p=(r_p,s_p)\) with \(|r_p|,|s_p|\le1/4\), denote its interpolated metric point by \(P=\mathrm{mid}[X(2r_p),Y(2s_p)]\). Use capital A and B for these two references. By squared convexity, for any reference point Z on either axis, the upper squared error of \(d(P,Z)\) is at most \((5/4)\eta\) relative to \(|p-z|^2\). At A or B the absolute squared error is at most \(\eta/4\) by the exact midpoint distances. For an arbitrary Z on A's axis, choose the endpoint W on the opposite side of A from Z. The true A-fraction on [Z,W] has coefficient of Z at least \(1/4\), because |A|'s axis coordinate is at most 1/2 and |W−Z|≤2 in axis coordinates. Compare squared convexity at A with the Euclidean identity at the same fraction. Using the lower squared estimate at A, the upper at W and the edge squared error, gives the lower bound at Z with error at most
\[
 4(\eta/4+(5/4)\eta+\eta/4)=7\eta .
\]
Use B for the other axis. Thus every interpolated point to every axis reference has absolute squared error ≤\(7\eta\). Applying squared convexity to one interpolated point from the other yields the upper squared error \( (29/4)\eta\) between any two interpolated points in the radius-\(1/4\) box.

To get the lower, let q lie in the radius-\(1/12\) box, write \(a'=(2r_q,0), b'=(0,2s_q)\), and use the outward coordinate witness \(w=2a'-q=(3r_q,-s_q)\) in the radius-\(1/4\) box. Denote the actual reference points by A′,B′ and interpolants by Q,W. On the reference model the four positions \(b',q,a',w\) lie in order with equal leg lengths \(\rho=|q-a'|\); the collapsed case \(\rho=0\) is allowed. The labelled axis estimates give
\[
 d(B',W)^2\ge 9\rho^2-7\eta,\qquad
 d(B',Q)^2\le \rho^2+\eta/4 .
\]
If \(\rho^2>5\eta/2>0\), subtracting the square roots and using \(\sqrt{a-b}\ge\sqrt a-b/\sqrt a\) and \(\sqrt{a+b}\le \sqrt a+b/(2\sqrt a)\) gives
\[
 d(Q,W)\ge 2\rho-(7/3+1/8)\eta/\rho .
\]
Consequently \(d(Q,W)^2\ge4\rho^2-10\eta\). If \(\rho^2\le5\eta/2\) that lower bound is trivial; at \(\eta=0\) it follows directly, including \(\rho=0\). Squared convexity at the actual midpoint \(m\) of [Q,W] and the reference A′ now gives \(d(A',m)^2\le7\eta\). This is the only extra construction needed for a two-interior-point lower estimate.

For P interpolated at any p in the radius-\(1/12\) box, \(d(P,A')\le3\), from the prior axis estimate \(\eta\le1\) and bounded coordinate geometry. Hence
\[
 d(P,m)^2\ge |p-a'|^2-7\eta-6\sqrt{7\eta}.
\]
Rearrange squared convexity at the midpoint \(m\) and substitute the upper estimate for \(d(P,W)^2\) and lower one for \(d(Q,W)^2\). The Euclidean midpoint identity at \(a'\) yields
\[
 d(P,Q)^2\ge |p-q|^2
       - (105/4)\eta-12\sqrt{7\eta}
 \ \ge |p-q|^2-60\sqrt{\eta}.
\]
Together with the upper estimate this gives absolute distance error ≤\(\sqrt{60}\eta^{1/4}\) (use \(|\sqrt a-\sqrt b|\le \sqrt{|a-b|}\)).

## 3. One actual definition across all quadrants and the seven-point floor

Define an axis point for an arm and radius t by the actual t-fraction on [O,tip], not by the choice of opposite arm. Define any product point \((r,s)\) as the midpoint of the two corresponding global axis points at radii \(2r,2s\). Zero radius always means O. For each selected rectangle a global axis point is within \(2\sqrt e\) of its local signed-axis version by CAT(0) joint convexity along segments sharing the same tip and with initial points O and the true local midpoint. The global midpoint version is therefore within \(2\sqrt e\) of its local version. Any pair of product points uses at most two arms in each factor, and so the relevant pair lies in one such rectangle computation. Its actual distance error is at most
\[
 \sqrt{60}\,26^{1/4}e^{1/8}+4\sqrt e\le24e^{1/8}.
\]
Only CAT(0) metric operations on the original seven placements have been used.

The explicit R183 stencil uses product radii at most 2 and forbids uniform table error \(\epsilon=\theta^2/600\), \(\theta=1/80000000\), in Euclidean page trees. Scale that stencil by \(1/24\), putting it in this radius-\(1/12\) box with floor \(\epsilon/24\); the class is closed under global rescaling. If the seven labels are approximated in any such intrinsic tree whose pages cover its metric space, the interpolants are actual points of the same space and can be assigned to their containing pages. Seven-label error at most
\[
 e_*=(\epsilon/576)^8
\]
would then give error at most \(24e_*^{1/8}=\epsilon/24\) on the scaled stencil, contradiction. This is a tiny conservative positive floor on exactly seven marks; it is not the abstract existence-only conclusion of the previously known compactness proof. The covering assumption matters: the interpolants must belong to actual metric pages in the modeled space, not solely to an unpriced or uncontrolled external extension.
