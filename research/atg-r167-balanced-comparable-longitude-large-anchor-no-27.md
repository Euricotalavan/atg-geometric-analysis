# R167: regular comparable-longitude large-anchor balanced sector excludes 27

This is an exact asymptotic obstruction, not a global assertion about eight hyperbolic points. It rules out any sequence of exact normalized thin-scale coefficient solutions in the balanced \(2+2+2+2\) chart with \(a\to\infty\) and six distinct limiting folded longitude ratios \(x_i/a\) strictly between \(-1\) and \(1\). It permits both zero limiting spine-side depth at an anchor and zero limiting exterior depth. The argument does not need the Fermi signs.

## Limit reduction

Choose a double anchor page avoiding the single omitted edge. Write the two Euclidean anchor marks \(A_\pm=(\pm a,0)\); the other six are folded to \((x_i,b Y_i)\) from three open double pages, with spine \(y=b(\ell+\nu x)\) where \(\ell>a|\nu|\). Their normalized depths are \(h_i=Y_i-\ell-\nu x_i>0\). The hyperbolic \(A_\pm\) are on a common axis at \(\pm a\), and all twelve anchor feeds from the six other marks use their literal two-point unfolded distances. The leading Fermi coordinates are \(t_i^H=x_i+b^2u_i+O(b^4)\), \(v_i^H=bw_i+O(b^3)\), with
\[
 S(x)=\operatorname{sinhc}(x),\quad
 \alpha_i^2=\frac{S(x_i-a)S(x_i+a)}{S(2a)},\quad
 w_i=\sigma_i\alpha_iY_i,\qquad
 u_i=\tfrac12Y_i^2\bigl[(a+x_i)^{-1}-\alpha_i^2\coth(a+x_i)\bigr].
\]
For \(g=x_i-x_j\), the squared hyperbolic minus unfolded Euclidean discrepancy divided by \(b^2\) at zero is
\[
 \Delta_{ij}=2g(u_i-u_j)+g\coth g(w_i^2+w_j^2)-2w_iw_j/S(g)-(Y_i-Y_j)^2.
\]
Retained exterior rows have \(\Delta_{ij}=0\) within a page, \(\Delta_{ij}=4h_ih_j\) across pages.

Normalize \(\max_iY_i=1\) by homogeneity; this is legitimate for \(a\) large since all bracketed longitudes and positive depths force \(Y_i>0\). Suppose \(x_i/a\to \xi_i\in(-1,1)\) with all six \(\xi_i\) distinct, and order their labels accordingly. The \(Y_i\) have subsequential limits; use the same notation for their limits. Also \(\ell\) and \(a\nu\) are bounded since \(Y_i\ge \ell(1-|x_i/a|)\), and they have limits \(L,V\) with \(L\ge|V|\). From the exact identity
\[
 a\alpha_i^2=\frac{1}{1-(x_i/a)^2}
 \frac{\cosh(2a)-\cosh(2x_i)}{\sinh(2a)}
\]
we obtain \(a w_i^2\to Y_i^2/(1-\xi_i^2)\) and \(a u_i\to-\xi_iY_i^2/[2(1-\xi_i^2)]\). For \(i>j\), \(g/a\to \xi_i-\xi_j>0\), so the signed product term tends to zero and
\[
 \Delta_{ij}\ \longrightarrow\
 2Y_iY_j-\frac{1+\xi_j}{1+\xi_i}Y_i^2
          -\frac{1-\xi_i}{1-\xi_j}Y_j^2.
\tag{1}
\]
If a retained cross connects a zero limiting \(Y\) to a positive \(Y\), (1) is strictly negative, inconsistent with \(4h_ih_j\ge0\). The retained cross graph (complete three-partite with parts of size two, minus at most one edge) is connected; hence all \(Y_i>0\) because their maximum is one.

Introduce purely positive projective coordinates and nonnegative weights
\[
 P_i=(1+\xi_i)/Y_i,\quad Q_i=(1-\xi_i)/Y_i,\quad
 c=(L+V)/2,\quad d=(L-V)/2,\quad
 z_i=1-cP_i-dQ_i\ge0.
\]
Here \(z_i\) is the limiting depth divided by \(Y_i\); \(P_i/Q_i\) increases with \(\xi_i\). Equation (1) divided by \(Y_iY_j\) gives
\[
 \frac{P_j}{P_i}+\frac{Q_i}{Q_j}
 =\begin{cases}
 2,&\text{retained within-page }ij,\\
 2-4z_i z_j,&\text{retained cross }ij,
 \end{cases}\qquad i>j.
\tag{2}
\]
If \(c=d=0\), any retained cross is already impossible since all \(z_i=1\). We assume below that at least one weight is positive.

## One intact double: at most one higher or lower fully fed mark

Call a different-page mark **fully fed** to a double when both relevant cross rows are retained. Fix a retained within double \(j<k\), and abbreviate \(p=P_k,q=Q_k\). Its within equation gives
\[
 \frac{P_k-P_j}{Q_k-Q_j}=\frac{P_k}{Q_j};
\]
the division is legitimate because \(Q_j=Q_k\) would imply \(P_j=P_k\), forbidden by distinct ratios.

If \(i>k\) is fully fed, subtract its two cross equations, then use either row again. This gives
\[
 Q_i=q(1-A z_i),\quad P_i=\frac{p}{1+B z_i},\quad
 A=2(c p+dQ_j+z_k)>0,\quad B=4(c p+dQ_j)-A .
\]
Both factors in the denominators or positive coordinates are strictly positive. In particular \(z_i=0\) would repeat \(P_k,Q_k\), contrary to the ordering. So it is a positive zero, in the interval \(1+Bz>0,\ 1-Az>0\), of
\[
 f(z)=1-dq+(dqA-1)z-\frac{cp}{1+Bz},\qquad f(0)=z_k\ge0 .
\]
The function is strictly concave if \(cpB\ne0\), hence has at most one positive zero (one earlier zero between zero and a larger zero would violate strict concavity). If it is affine, it still has at most one positive zero unless identically zero. In the latter case \(z_k=0\). If \(c>0\), the affine case requires \(B=0\), but then \(z_k=0\) gives \(B=2(cp+dQ_j)>0\). If \(c=0\), then \(dq=1\) and identically zero would require \(A=1\), i.e. \(Q_j=q/2\), impossible in the within equation since it would force \(P_j=0\). Thus the higher mark, if present, has one uniquely determined \(P_i,Q_i\); a second repeats its longitude ratio. Reversing the order and swapping \(P,Q\) and their weights proves the same bound for lower marks.

## No intermediate fully fed mark

Again fix a retained double \(j<k\). Put \(p=P_k\), \(q=Q_j\), and \(e=Q_k/Q_j-1\). The within row gives
\[
 P_j=p(1-e),\quad Q_k=q(1+e),\quad -1<e<1,\quad e\ne0.
\]
Reversing order and swapping \(P,Q\) sends \(e\) to \(-e\), so take \(e>0\). Suppose \(j<i<k\) is fully fed. Ignoring the nonnegative depth terms in (2), write \(P_i=p(1-r)\) and obtain the Euclidean ratio lens
\[
 \frac{q(1+e)}{1+r}\ \le\ Q_i\ \le\
 \frac{q(1+e-2r)}{1-r}.
\tag{3}
\]
Both denominators are positive by the two unweighted inequalities themselves. The lens width is \(2qr(e-r)/(1-r^2)\), so \(0\le r\le e\). Either endpoint \(r=0,e\) forces equality in the lens and repeats the longitude ratio of \(k,j\), respectively. Thus \(0<r<e\), both \(P_i<P_k,Q_i<Q_k\), and \(P_j<P_k,Q_j<Q_k\).

Scale all six projective coordinates of these three marks by \(1/[cp+dq(1+e)]\), using the unchanged weights \(c,d\), and continue to use \(p,q,r,e\) for the resulting parameters. The scaling factor is at least one and finite, and it sets \(z_k=0\). The other two new depths remain positive because their \(P,Q\) are separately smaller than those at \(k\). Each projective feed sum in (2) is invariant under this scaling, whereas its depth product decreases. Hence both cross equalities can be relaxed to the inequalities “feed ratio sum plus \(4z_i z_j\) is at most \(2\)” at the scaled points. Proving these weak inequalities impossible suffices.

Put \(p_*=cp\), \(q_*=dq\), so \(p_*+(1+e)q_*=1\) and
\[
 z_j=e(1-eq_*),\quad K=1-2eq_*=p_*+(1-e)q_*>0,\quad
 1-4q_*z_j=K^2 .
\]
The feed from \(j\) to \(i\) strengthens the upper bound on \(Q_i\) in (3) by subtracting \(4q z_j z_i\). With \(z_i=1-cP_i-dQ_i\), this forces
\[
 z_i\ge \frac{r\,[p_*+q_*(1-e)/(1-r)]}{K^2}.
\tag{4}
\]
Indeed substituting the strengthened upper bound in \(1-cP_i-dQ_i\) yields the same numerator before division by \(1-4q_*z_j>0\). This upper-bound loss exceeds the entire width of the lens (3): after substituting (4) and cancelling positive factors, suffices to show
\[
 2e(1-eq_*)[p_*(1-r)+q_*(1-e)](1+r)>(e-r)K^2 .
\]
The left side is at least \(e(1+K)K(1-r^2)\), since \(K\ge p_*\), and this strictly exceeds \((e-r)K^2\) by \(K>0\) and \(e(1-r^2)\ge e-r>0\). This contradicts (3). No intermediate fully fed mark exists.

## Consequence and exact scope

Every intact double among the exterior pages can have at most two fully fed exterior marks (at most one lower, no intermediate, and at most one higher). But the exterior has four other marks for that double, and under at most one omission at least three are fully fed. At least two of the three doubles have their own within row retained. This contradicts the limit equations, proving the obstruction.

In particular neither 27 nor 28 can result from this regular large-anchor sector of the **normalized leading model**. The proof permits all nonnegative limiting depths. It uses strictly distinct normalized \(\xi_i\) lying in \((-1,1)\), hence does not constrain repeated-ratio clusters, endpoint boundary layers, or finite moderate anchors. It does not rule out a different literal finite eight-point geometry.


## Literal finite extension: \(b=o(a)\)

The same obstruction is valid for **actual finite** balanced configurations along a sequence \(a\to\infty\), provided the maximum folded altitude \(b>0\) above the anchor chord has \(b/a\to0\) and \(x_i/a\to\xi_i\) are six distinct interior ratios. The distance comparisons below are direct and uniform; this no longer assumes that the normalized leading equations were solved, nor a lower bound on \(b\).

All six exterior marks are folded against the anchor page along the common spine. An actually vertical spine is impossible for bracketed \(x_i\): both anchors have to be on one side, which puts the entire other half-plane outside the bracket. Orient the transverse coordinate toward the folded exterior half-plane and normalize each altitude to \(bY_i\) with \(\max_iY_i=1\); bracketed \(x_i\) and the anchor-page side put all folded \(Y_i\) strictly positive. For an actual cross edge the squared reflection correction is \(4b^2 h_i h_j/(1+b^2\nu^2)\) because physical signed spine distance is \(b h_i/\sqrt{1+b^2\nu^2}\). The already proved bound on \(a\nu\) and \(b/a\to0\) make the denominator tend to one, so the exact scaled cross terms have the required limiting normalization. Write \(s=b^2\), \(q_\pm=a\mp x_i>0\) and
\[
 F_\pm=\log\cosh\sqrt{q_\pm^2+sY_i^2}-\log\cosh q_\pm .
\]
The exact derivative with respect to \(s\) at \(0\le u\le s\) is \(Y_i^2\tanh\sqrt{q_\pm^2+uY_i^2}/(2\sqrt{q_\pm^2+uY_i^2})\). Since \(q_\pm/a\) are bounded below and \(s/a^2\to0\), uniformly over those integration intervals
\[
 F_\pm=\frac{s}{a}\frac{Y_i^2}{2(1\mp\xi_i)}+o(s/a)
\tag{5}
\]
where \(Y_i\) on the right can equally be replaced by its subsequential limit. This formula remains valid if \(s/a\) tends to \(0\) faster than exponentially.

Use the signed Fermi coordinates \((t_i^H,v_i^H)\) of the actual point and put \(L_i^H=\log\cosh v_i^H\). Both anchor feeds are exactly
\[
 F_\pm=L_i^H+\log\cosh(t_i^H\mp a)-\log\cosh(x_i\mp a).
\]
Let \(H_a(z)=\log\cosh(a+z)-\log\cosh(a-z)\). Its derivative \(\tanh(a+z)+\tanh(a-z)\) is strictly positive for all real \(z\) and tends to \(2\) uniformly when \(|z|\le(1-\delta)a\) for any fixed \(\delta>0\). Subtracting the feed equations gives \(H_a(t_i^H)-H_a(x_i)=F_--F_+=O(s/a)=o(a)\). Since \(x_i/a\) is bounded away from the endpoints, first bracket \(t_i^H\) in an interior interval \([x_i-\delta a,x_i+\delta a]\) using this monotonicity, then apply the mean-value theorem there. Similarly the derivative of \(\log\cosh\) along \(a+x_i\) through \(a+t_i^H\) tends uniformly to \(1\). Consequently
\[
 t_i^H-x_i=\tfrac12(F_--F_+)+o(s/a),\qquad
 L_i^H=\tfrac12(F_-+F_+)+o(s/a).
\tag{6}
\]
In particular \(L_i^H=O(s/a)\) and \(L_i^H\ge0\), even if \(L_i^H\) need not tend to zero.

For \(i>j\), \(g=x_i-x_j\sim a(\xi_i-\xi_j)\) is positive and the actual Fermi longitudinal gap is \(g+O(s/a)\). The exact hyperboloid formula reads
\[
 \log\cosh d_H(i,j)=
 \log\cosh(t_i^H-t_j^H)+L_i^H+L_j^H+
 \log\left(1-\frac{\tanh v_i^H\,\tanh v_j^H}{\cosh(t_i^H-t_j^H)}\right).
\]
The final correction is \(o(s/a)\): \(|\tanh v_i^H\tanh v_j^H|\le2\sqrt{L_i^H L_j^H}=O(s/a)\) and the reciprocal cosh decays exponentially. Thus the argument does not lose precision relative to arbitrarily small \(s\). The resulting log-cosh gap relative to \(g\) is \(O(s/a)=o(a)\), which brackets \(d_H\) in \([g/2,3g/2]\); the derivative of \(\log\cosh\) is \(1+o(1)\) throughout this positive bracket. (5) and (6) yield
\[
 d_H(i,j)-g
 = F_{i,-}+F_{j,+}+o(s/a)
 =\frac{s}{2a}\left[\frac{Y_i^2}{1+\xi_i}+\frac{Y_j^2}{1-\xi_j}\right]+o(s/a).
\]
Since \(d_H+g\sim2a(\xi_i-\xi_j)\), this recovers exactly the discrepancy limit (1) after subtracting the Euclidean height term and dividing by \(s\). All subsequent projective, depth and retained-row arguments apply verbatim. Thus **no such literal finite 27-wire sequence exists in the regular comparable-longitude sector with \(b=o(a)\)**. This is still a sector restriction, not a statement about arbitrary finite or large-scale geometry.
