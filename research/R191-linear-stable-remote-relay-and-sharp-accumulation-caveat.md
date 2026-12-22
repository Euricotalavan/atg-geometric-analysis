# Linear stable remote relay in CAT(0), and the exact accumulation caveat

Let \(q,r,x,y\) be actual points of one CAT(0) metric, with
\[
 s=d(q,r)>0,\qquad a=d(q,x)\ge s,\qquad b=d(q,y),\qquad
 E=d(x,r)+s-a,\qquad e=s+b-d(r,y).
\]
Thus \(E,e\ge0\). Here \(E\) is the defect of the old route through its tested \(r\), and \(e\) the defect of its local continuation through q. Then the actual remote defect satisfies
\[
             0\le a+b-d(x,y)
                   \le 2(b/s)E+2(1+b/s)e .                 \tag{1}
\]
In particular for a fresh local arm \(b\le\Lambda s\), deterioration is linear in the actual two input defects with constants independent of the old prefix-to-last-arm ratio \(a/s\). No auxiliary point or approximate tangent angle is inserted. This is a **single-relay metric estimate**, not an independent relative price theorem or a global accumulation principle.

## Exact sides and correct diagonals

If \(b=0\) the conclusion is immediate. If \(E>s\), the triangle inequality bounds the remote defect by \(2b\le 2(b/s)E\). Thus assume \(b>0\) and \(E\le s\). Apply [Reshetnyak's majorization theorem](https://doi.org/10.1007/BF02199105) to the actual closed four-geodesic path in cyclic order \(q\to r\to x\to y\to q\). Write \(Q,R,X,Y\) for the corresponding model points in its convex Euclidean majorizer. A boundary subarc mapping onto an actual geodesic has exactly the actual chord length: its Euclidean chord is at most its Euclidean arclength, which equals the actual arclength, which equals the actual distance, which is at most the Euclidean chord by the 1-Lipschitz map. In particular the four **consecutive** distances in this ordering are exact, including \(|X-Y|=d(x,y)\), the desired output. The diagonals only majorize in the other direction:
\[
   A:=|Q-X|\ge a,\qquad |R-Y|\ge d(r,y)=s+b-e.
\]
Also \(A\le |Q-R|+|R-X|=a+E\). These are the only comparison directions needed. The usual geodesic-polygon form includes degenerate majorizers, or the identities follow by the same chord argument for their boundary tracing.

Translate \(Q=0\), write \(R=su\), \(X=Aw\), \(Y=bv\) with actual Euclidean unit vectors. The old boundary edge gives
\[
 sA\|u-w\|^2=d(r,x)^2-(A-s)^2
    \le (a-s+E)^2-(a-s)^2
    =2(a-s)E+E^2.
\]
Hence \(\|u-w\|^2\le 2E/s\), because \(2(a-s)+E\le 2a\) and \(A\ge a\). The \(R,Y\) diagonal comparison gives
\[
 sb\|u+v\|^2=(s+b)^2-|R-Y|^2
                              \le 2(s+b)e .
\]
Finally, since the target \(X,Y\) row is an **exact boundary side**,
\[
\begin{split}
 a+b-d(x,y)
 &\le A+b-|Aw-bv|\\
 &=\frac{Ab\|w+v\|^2}{A+b+|Aw-bv|}
 \le \tfrac b2\|w+v\|^2\\
 &\le b\|w-u\|^2+b\|u+v\|^2
 \le 2(b/s)E+2(1+b/s)e.
\end{split}
\]
The denominator in the displayed inequality is at least \(2A\) by the Euclidean triangle inequality. No lower bound on a model diagonal has been transferred to its actual diagonal. The only such lower datum is the already established local wire \(d(r,y)\), used in the forward comparison to force a near-opposite model vector. This avoids the loss \(a/s\) in applying mere Busemann convexity to a tiny last parent arm. Some dependence on the fresh-arm ratio is necessary without a restriction on \(b/s\): in the Euclidean plane take \(q=0\), \(r=s e_1\), \(x=a e_1\) with \(a,b>0\) fixed, and \(y=b(-\cos\theta,\sin\theta)\), \(0<\theta<\pi\) fixed. Then \(E=0\), \(e\to0\) as \(s\to0\), but \(a+b-|x-y|>0\) is fixed.

## Exact failure of a naive many-relay summation

Even in a single actual Euclidean plane, vanishing **sum** of consecutive local triple deficits does not guarantee macroscopic geodesicity. Fix \(0<\alpha<\pi\), put \(h=\alpha/N\), and take the \(N+1\) successive unit-circle points at angles \(0,h,\ldots,Nh\). Every adjacent edge has length \(2\sin(h/2)\); every two-edge chord has length \(2\sin h\). Their local triple defect is exactly
\[
        4\sin(h/2)-2\sin h
            =4\sin(h/2)(1-\cos(h/2))\le h^3/4 .
\]
The total over all interior vertices tends to zero. Nonetheless the true polygonal length tends to \(\alpha\), while the actual endpoint chord has length \(2\sin(\alpha/2)<\alpha\). All those local inequalities are in one actual intrinsic CAT(0) metric; no separate price selection is needed to see the failure. In iterating (1) the old input \(E\) is a genuine *remote* triangle defect, not simply the next consecutive triple defect. A stable global routing/shape hypothesis is therefore still necessary for macro chaining of small curved-seam estimates.
