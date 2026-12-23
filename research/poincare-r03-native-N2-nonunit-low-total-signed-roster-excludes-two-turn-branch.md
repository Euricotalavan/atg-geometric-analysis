# The actual nonunit N2 low-total signed roster has no two-turn candidate

Keep the genuine signed both-onto \(N2\) reference and the [explicit nonunit Walker roster](poincare-r03-native-N2-nonunit-reference-walker-roster-is-explicit.md), §§1–3, now using the [absolute orientation of the actual median cap](poincare-r03-native-N2-nonunit-surface-cap-has-an-exact-oriented-walker-value.md), §§1–2. Assume \(|D_0|=|pt-1|>1\) and that the actual signed total \(S=x+y\) of the two actual surface-framed surgeries satisfies \(0<|S|\le2\). If the original marked filling has trivial group and \(|w|=|k|\ge2\), there is no candidate with both \(x,y\ne0\). More exactly, only two singleton numerical candidates survive the necessary Casson equation, described in §2, up to swapping the labels and simultaneous orientation reversal. This is an arithmetic statement for **low signed total**, not a forcing of that total, a realization of the candidates, or a new topological recognition of them.

## 1. Factor the true determinant and compute the signed roster

Write \(\eta=D_0g\) and \(A=p+t-2\ne0\) as in the actual signed framing. Reverse the overall manifold orientation, if necessary, so \(\eta=1\). Under this reversal each surgery coefficient \(x,y,w,r\) changes sign in its genuine oriented meridian–longitude basis, as does the rational linking \(g\). The oriented component choices can still be made coherently. The unoriented meridian-coordinates ratios \(p,t\) and hence \(D_0,A\) are unchanged: they are slope coordinates in the same two median vectors, not a choice of positive torus basis. Equivalently the same invariant integer \(n=\eta S\) is used before and after the reversal; below \(n=S\). The signed right-hand side \(M_S=-2D_* C_S^\sigma\) of the [true divisor equation](poincare-r03-native-N2-signed-divisors-finite-both-onto-and-total-zero-recognition.md), §2, changes sign together with \(u=2w-r\), so this normalization preserves the test.

Put \(D=D_0\), \(\epsilon=D_* =D(1+fS)=\pm1\). At \(\eta=1\) the exact determinant is \(D-\epsilon=A S\), or
\[
                         (p-S)(t-S)=(S-1)^2+\epsilon.
\]
For \(S\in\{1,-1,2,-2\}\) the right side is respectively \(0+\epsilon,\ 4+\epsilon,\ 1+\epsilon,\ 9+\epsilon\). Enumerating the signed integer factors yields the complete finite roster below, apart from the one zero right side \(S=2,\epsilon=-1\). In that case either \(p=2\) or \(t=2\), with the other any integer except \(0,1\) by \(|D|>1\). This is a genuine unbounded **numerical** family accounted for separately; no statement that such references occur is needed.

For the Walker integer write \(\chi=\operatorname{sign}p+\operatorname{sign}t\), \(d_s=\operatorname{sign}D\). Substitute the **actual** signed inputs
\[
\begin{split}
 C_0&=-\frac{(A+2)(1+1/D)-3\chi}{24},\\
 C_f&=-\frac{A-3\operatorname{sign}A-10/A}{24},\qquad
 f=-A/D,\qquad C=\epsilon/D
\end{split}
\]
in the boxed transfer of the explicit roster, §3. Using \(s(1,S)=\operatorname{sign}(S)(|S|-1)(|S|-2)/(12|S|)\), simplification gives
\[
\begin{split}
 -12 M_S=24\epsilon C_S^\sigma
  ={}&-(A+2)(\epsilon+1)+3D\chi \\
     &+S\left(D+\epsilon-10-2A-3|A|(1+d_s)\right)
        +3\operatorname{sign}(S)(d_s-\epsilon).
\end{split}
\]
For example, before the simplification the terms \(-2D/S+2\epsilon/S=-2A\) cancel the \(+2A\) from \(-2Df\), and \(D(C-1)=-AS\) gives the \(S(A^2-3|A|-10)\) contribution from \(C_f\). Then \(D=\epsilon+AS\) cancels \(SA^2\) against the lens term, yielding the displayed expression. For the infinite \(p=2\) family (or swapping \(p,t\)), substitute \(D=2t-1,\ A=t,\ S=2,\epsilon=-1\). If \(t\ge2\), then \((\chi,d_s)=(2,1)\); if \(t\le-1\), then \((\chi,d_s)=(0,-1)\). Both evaluations give \(-12M_S=-24\), hence \(M_S=2\) on the entire infinite family.

The remaining rows are, up to interchanging \(p,t\), as follows. They can be replayed with the [exact integer factor and divisor check](poincare-r03-native-N2-nonunit-low-total-signed-roster-excludes-two-turn-branch-check.js).

| \(S\) | \(\epsilon\) | \((p,t)\) | \(M_S\) |
|---:|---:|:---|---:|
| 1 | 1 | \((2,2)\) | 1 |
| −1 | −1 | \((-4,-2)\) | 1 |
| −1 | 1 | \((-6,-2)\) | 1 |
| 2 | 1 | \((3,4)\) | 2 |
| −2 | −1 | \((-10,-3)\) | 8 |
| −2 | −1 | \((-6,-4)\) | 6 |
| −2 | −1 | \((-1,6)\) | −4 |
| −2 | 1 | \((-12,-3)\) | 8 |
| −2 | 1 | \((-7,-4)\) | 6 |
| −2 | 1 | \((-1,8)\) | −4 |

## 2. The original signed divisor equation

If the original group is trivial, then the actual integer equation is
\[
                 u(S-4xy)=M_S,\qquad
                 u=2w-r,\quad |u|\ge3,\quad u\text{ odd}.
\]
For \(S=1,-1,2\), including the entire infinite family, \(|M_S|=|S|\) and \(|S-4xy|\ge|S|\), contradicting \(|u|\ge3\). For \(S=-2\), if both \(x,y\ne0\), either \(x=y=-1\), giving \(|S-4xy|=6\), or one is positive and the other is at most \(-3\), giving \(|S-4xy|\ge10\). Then \(|M_S|\ge18\), contrary to the roster's maximum \(8\). Thus any numerical candidate has \(xy=0\). It then has \(u=M_S/(-2)\); of \(M_S\in\{-4,6,8\}\) only \(6\) gives an odd \(u\) of magnitude at least three, namely \(u=-3\). Since the genuine \(r\) is \(+1\) or \(-1\), \(w=(u+r)/2\) and \(|w|\ge2\) force \(r=-1,\ w=-2\) in this orientation normalization. The only numerical possibilities are therefore \((p,t)=(-6,-4)\) or \((-7,-4)\) in either order, \((x,y)=(-2,0)\) or \((0,-2)\), and the signed slopes just specified. This uses only necessary invariants and does not assert either reference or candidate is realized. No conclusion for \(|S|>2\) is inferred.
