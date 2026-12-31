# Integral homology and actual zero-twist connected-sum decomposition for a product handlebody boundary multitwist

Let F be a genuine compact connected orientable surface of genus \(h\ge0\) with \(r\ge2\) boundary circles \(b_1,\ldots,b_r\). Let \(H=F\times I\) be its product handlebody of genus \(2h+r-1\); its closed boundary contains the genuine \(r\) disjoint vertical annuli with these actual rim cores. Let \(f=\prod_i T_{b_i}^{k_i}\), for integers \(k_i\), be actual oriented Dehn twists supported on those annular strips and fixing both horizontal page faces. Let \(M(k)\) be the actual oriented double gluing of \(H\) to a second oppositely oriented copy by \(f\), with the coherent twist convention below. This concerns only this actual product comparison, not the arbitrary other bank of an original source. The two-boundary physical shear model was proved in public R814 (commit 8b660952c066cd6c8cfc4d30ced71edef531c5c1),
research/poincare-r03-seat3-R816-the-canonical-hyperelliptic-interface-of-an-actual-positive-genus-wrapping-bank-extends-over-mixed-caps-exactly-when-their-relative-twists-agree.md.

For arbitrary \(r\) the same literal independent annular collar transfer works on every genuine strip: start with \(F\times S^1\), split its time circle into two actual intervals, and first attach each cap along the meridian \(t\) of its boundary rim torus \(b_i\times S^1\). Dividing the actual meridional disk into two half-disks makes each cap into a pair of genuine product collars of the original two handlebodies; these glue by identity on the closed product-double boundary. To change the physical cap slope to \(t+k_i b_i\), take the actual torus angular shear supported in one attaching half-annulus, of total integer \(k_i\), fixing the other half-annulus and the rim direction. It sends the old meridian to the new slope and induces exactly the indicated rim twist on the product-handlebody boundary. The \(r\) supports are disjoint so the transfers commute. Thus \(M(k)\) is literally the marked filling of \(F\times S^1\) at those \(r\) slopes; reversing the overall twist convention negates all \(k_i\) and does not change the homology formulas or the unoriented decomposition below.

Let \(b_i\) carry the boundary orientation of \(F\), let \(t\) denote the \(S^1\)-fiber, and put
\[
z=\#\{i:k_i=0\},\qquad
E=\sum_{i=1}^{r}\prod_{\ell\ne i}k_\ell.
\]

## 1. Complete invariant factors

Define the nonnegative integers
\[
\begin{aligned}
D_0&=1,\\
D_j&=\gcd_{\substack{J\subseteq\{1,\dots,r\}\\|J|=j}}
\left|\prod_{i\in J}k_i\right|,
&&1\le j\le r-2,\\
D_{r-1}&=|E|,
\end{aligned}
\]
where the gcd of an all-zero collection is zero. Set
\[
s=\max\{j: D_j\ne0\}.
\]

Then for **every** integer twist vector,
\[
\boxed{
H_1(M(k);\mathbb Z)
\cong
\mathbb Z^{\,2h+r-1-s}
\oplus
\bigoplus_{j=1}^{s}
\mathbb Z/(D_j/D_{j-1})\mathbb Z .
}
\]
The displayed cyclic orders are in invariant-factor order; factors of order one may be omitted.

### Proof

Before filling, the \(2h\) handle generators are free and independent of the boundary and fiber classes. The boundary classes satisfy \(\sum_i b_i=0\). Filling the genuine boundary tori kills precisely the slopes \(t+k_i b_i\). Consequently,
\[
H_1(M(k))
\cong\mathbb Z^{2h}\oplus
\frac{\langle b_1,\ldots,b_r,t\rangle_{\mathbb Z}}
{\langle\sum_i b_i,\ t+k_i b_i\ (1\le i\le r)\rangle}.
\]
The second summand has presentation matrix
\[
A=
\begin{pmatrix}
k_1&&0&1\\
&\ddots&&\vdots\\
0&&k_r&1\\
1&\cdots&1&0
\end{pmatrix}.
\]

Write \(\Delta_m\) for the gcd of its \(m\times m\) minors. Clearly \(\Delta_1=1\). We claim
\[
\Delta_{j+2}=D_j,\qquad 0\le j\le r-2.
\]

Indeed, every nonzero determinant term in a \((j+2)\)-minor uses at least \(j\) distinct diagonal entries \(k_i\), since at most two entries can come from the last row and column. Thus every such minor is an integral combination of \(j\)-fold products.

Conversely, given any \(j\)-element set \(J\), choose distinct \(p,q\notin J\). The minor with rows \(J\cup\{p,r+1\}\) and columns \(J\cup\{q,r+1\}\) equals
\[
\pm\prod_{i\in J}k_i.
\]
This proves the claim, including \(\Delta_2=1\).

Finally, expansion of the full determinant gives
\[
\det A=-\sum_i\prod_{\ell\ne i}k_\ell=-E,
\]
so \(\Delta_{r+1}=D_{r-1}\).

The integral Smith determinantal-divisor theorem now gives two initial unit factors, followed by \(D_j/D_{j-1}\) for \(1\le j\le s\), and \(r-1-s\) free generators. This proves the formula without any nonvanishing assumption.

## 2. Rank and torsion-free criteria

The free rank is
\[
\boxed{
b_1(M(k))=
\begin{cases}
2h+z-1,&z\ge1,\\
2h+1,&z=0,\ E=0,\\
2h,&z=0,\ E\ne0.
\end{cases}}
\]

For \(z\ge1\), this is particularly transparent: a zero twist kills \(t\), and one zero-twist boundary generator can be eliminated using \(\sum b_i=0\). Hence
\[
H_1(M(k))
\cong
\mathbb Z^{2h+z-1}
\oplus\bigoplus_{k_i\ne0}\mathbb Z/|k_i|\mathbb Z.
\]
This last cyclic decomposition is not necessarily in invariant-factor order; Section 1 supplies that order.

For \(z=0\), the determinant vanishes precisely when
\[
\sum_{i=1}^r\frac1{k_i}=0,
\]
and \(D_{r-2}>0\), giving the remaining rank cases.

### Torsion-free characterization

The group \(H_1(M(k);\mathbb Z)\) is torsion-free **if and only if** the applicable condition below holds:

| Case | Necessary and sufficient condition |
|---|---|
| \(z\ge1\) | Every nonzero \(k_i\) equals \(\pm1\). |
| \(z=0,\ E\ne0\) | \(|E|=1\). |
| \(z=0,\ E=0\) | No prime divides three distinct coefficients \(k_i\). |

Indeed, the torsion order is \(D_s\). In the final case it is \(D_{r-2}\), and a prime divides every \((r-2)\)-fold product exactly when it divides at least three of the coefficients. For \(r=2\), this condition is vacuous.

### Maximal rank

The maximum possible rank is \(2h+r-1\), the genus of \(H\). Precisely,
\[
\boxed{
b_1(M(k))=2h+r-1
\iff
\begin{cases}
k_1+k_2=0,&r=2,\\
k_1=\cdots=k_r=0,&r\ge3.
\end{cases}}
\]
In every maximal-rank case the homology is free abelian.

## 3. Actual topology when a twist vanishes

If \(z\ge1\), there is an actual connected-sum decomposition, not merely a homological splitting:
\[
\boxed{
M(k)\cong
\#^{\,2h+z-1}(S^1\times S^2)
\ \#\
\underset{|k_i|>1}{\#}\,L(|k_i|,1)
}
\]
as unoriented manifolds. The signed filling slopes determine the orientations of the lens-space summands.

**Proof.** Choose a distinguished boundary \(b_0\) with zero twist. Express \(F\) as a boundary connected sum of a once-bordered genus-\(h\) surface \(F_{h,1}\) and \(r-1\) annuli, with \(b_0\) the joined boundary and the other \(b_i\) the unused annular boundaries.

Each separating seam arc \(a\) of this boundary connected sum has both endpoints on \(b_0\). The zero-twist filling attaches \(b_0\times D^2\) with meridian \(t\). Thus
\[
(a\times S^1)\cup(\partial a\times D^2)
\]
is an embedded separating sphere. Cutting along this sphere and capping each side by \(a\times D^2\) gives exactly the separate fiber-filled pieces. The remaining torus fillings are disjoint from these spheres.

The genus-\(h\) piece is
\[
\partial(F_{h,1}\times D^2)
\cong \#^{2h}(S^1\times S^2),
\]
because \(F_{h,1}\times D^2\) is a four-dimensional 1-handlebody with \(2h\) handles.

Each annular piece, after its first fiber filling, is a solid torus with meridian \(t\) and longitude \(b_i\). Filling its remaining boundary along \(t+k_i b_i\) gives
\[
\begin{cases}
S^1\times S^2,&k_i=0,\\
S^3,&|k_i|=1,\\
L(|k_i|,1)\text{ up to orientation},&|k_i|>1.
\end{cases}
\]
There are \(z-1\) additional zero-twist annular pieces. Combining these summands proves the asserted decomposition. \(\square\)
