# A first-variation test for the true opposite-meridian commutator product

Use the [exact Fricke angle target and relative filling barrier](R230-fricke-angle-target-and-relative-filling-area-barrier.md). The new calculation gives an explicit twist direction for strictly decreasing the commutator product of a fixed actual opposite pair in many marked metrics, and identifies a genuine orthogonal stationary case. It does not prove that the strongest lower threshold can be crossed, and does not assume any crossing-angle freedom independent of the metric.

## 1. Twist derivative at a registered crossing

Let \(u,v\) be actual distinct simple geodesics, with \(n\ge1\) transverse intersections. Twist about \(u\) by a real signed arclength \(\tau\); choose its overall sign and use the corresponding unsigned \(\theta_j\in(0,\pi)\) convention at the intersections so that the positive derivative of \(\ell(v)\) is the sum of cosines. The ascent sign can be replaced simultaneously by its negative. Fix one actual crossing \(i\), orient \(v\), and write \(s_j\in[0,2t)\) for forward arclength from \(i\) to \(j\) on \(v\), \(t=\ell(v)/2\), where \(s_i=0\). All lifts of \(u\) crossed by this one marked period are distinct: a geodesic in the plane meets another geodesic at most once. Define
\[
 c_t=\tfrac12\coth t,\qquad K_{ij}=\frac{\cosh(t-s_j)}{\cosh t},\qquad
 J_i=\sinh(\ell(u)/2)\sinh t\sin\theta_i .
\]
Then at the reference metric
\[
 \frac{\partial}{\partial\tau}\log J_i
  =c_t\left(\sum_j\cos\theta_j-\cot\theta_i\sum_jK_{ij}\sin\theta_j\right).
 \tag{1}
\]

Here is direct marked holonomy derivation. On the universal plane cut along the lifts of \(u\), normalize the twist comparison to be the identity in the component just before crossing \(i\) along the chosen lift of \(v\). Crossing a cut changes the comparison by a translation of length \(\tau\) along that cut, with the cut axis oriented consistently relative to the forward crossing. The two sides of the starting cut differ by translation along it, so the lift of \(u\) at \(i\) remains the same line. Following the marked period from this component to its \(v\)-translate composes these translations; conjugating the translations by preceding comparisons has no first-order effect at \(\tau=0\). The holonomy \(B(\tau)\), with \(B(0)=\operatorname{diag}(e^t,e^{-t})\), therefore has derivative \(\dot B=(\sum_j X_j)B\). In the upper half-plane choose the intersection points on its axis as \(i_{\mathbb C}e^{s_j}\). Conjugating the infinitesimal diagonal translation by the rotation \(R_{\theta_j/2}\) at \(i_{\mathbb C}\) and translation up to \(i_{\mathbb C}e^{s_j}\) gives
\[
 X_j=\tfrac12\begin{pmatrix}
  \cos\theta_j&-\sin\theta_j\,e^{s_j}\\
  -\sin\theta_j\,e^{-s_j}&-\cos\theta_j
 \end{pmatrix}.
\]
An equally valid convention changes both off-diagonal signs throughout, without altering the computations of cosines. The orientation of each twist translation is dictated by the direction in which \(v\) crosses the cut, so the same signed convention is used across all \(j\). This is the ordinary actual earthquake / cut-and-reglue comparison, not moving angles independently. Taking the trace gives \(2\dot t=\sum_j\cos\theta_j\), the [Wolpert cosine formula](https://gdz.sub.uni-goettingen.de/download/pdf/PPN358147735_0056/LOG_0014.pdf#page=4).

The selected cut axis is fixed, hence so is its infinitesimal unit translation \(X_i\). For every sufficiently small marked \(\tau\), the angle between that lift and the axis of \(B(\tau)\) satisfies \(\cos\theta_i(\tau)=\operatorname{tr}(X_i B(\tau))/\sinh t(\tau)\): conjugate \(B(\tau)\) to diagonal at its actual axis crossing and use the displayed diagonal entries of \(X_i\) in that frame. Continuity keeps the chosen orientation. Differentiate at the reference metric; the diagonal contribution cancels the denominator derivative. The two off-diagonal entries give
\[
 (\cos\theta_i)'=
 \frac{(X_i)_{12}\dot B_{21}+(X_i)_{21}\dot B_{12}}{\sinh t}
 =c_t\,\sin\theta_i \sum_j K_{ij}\sin\theta_j.
\]
Equivalently \(\theta_i'=-c_t\sum_jK_{ij}\sin\theta_j\). Differentiating \(\log J_i\) proves (1); in particular its diagonal \(j=i\) terms cancel because \(K_{ii}=1\). For distinct crossings \(0<K_{ij}<1\).

## 2. Consequences and a real local obstruction

* If \(\cot\theta_j>K_{ij}\cot\theta_i\) for all \(j\ne i\), the derivative in (1) is positive, after writing \(\cos\theta_j=\sin\theta_j\cot\theta_j\). The opposite twist strictly shortens this actual commutator. The sign-reversed inequality gives the opposite descent. For example if \(n\ge2\) and all angles are equal and nonright, one of these strict tests holds.
* If \(\partial_\tau(\ell(u)+\ell(v))=0\), then \(\sum\cos\theta_j=0\); by (1) any nonright crossing has nonzero commutator-product derivative, with sign opposite to \(\cot\theta_i\). Thus there is an actual strict commutator shortening, while the *sum* of meridian lengths is fixed to first order. If at least one crossing is nonright, the least-product crossing of this pair is nonright because the two lengths are common to all intersections. This is not a claim that a fixed length level set is preserved beyond first order.
* If all the \(J_i\) are stationary in this twist direction, all crossings are right. Indeed write \(S=\sum_j\cos\theta_j,\ w_i=\sum_jK_{ij}\sin\theta_j\). Stationarity gives \(S=w_i\cot\theta_i\) for each \(i\); for \(n\ge2\) each \(w_i<\sum_j\sin\theta_j\). If \(S\ne0\), summing \(S\sin\theta_i/w_i=\cos\theta_i\) gives \(1=\sum_i\sin\theta_i/w_i>1\), a contradiction. If \(n=1\), every twist preserves its boundary commutator and this stationarity conclusion is not asserted. A local minimum over *marked crossings* only forces stationarity at its active least-product crossings; it does not force right angles at all the others. In particular if active nonright angles include both signs of \(\cot\), they cannot all be stationary since \(S\) would have opposite signs.
* If **all** actual angles are right and \(n\ge2\), every \(J_i\) has a strict local minimum along this twist. Differentiate when the first derivatives of the length and of \(\log\sin\theta_i\) vanish:
\[
  (\log J_i)''=c_t^2
  \left(\sum_{j,k}K_{jk}-\left(\sum_jK_{ij}\right)^2\right)>0.
\]
For the strict inequality the matrix \(c_t K\) is positive definite: its kernel on the period-\(2t\) arclength circle is \(\cosh(t-s)/(2\sinh t)\), \(0\le s<2t\), the positive Green kernel of \(1-d^2/ds^2\). For distinct marked points and real coefficients \(b_j\), put \(F=\sum b_j G(\cdot-s_j)\); the quadratic form is \(\int(F^2+F'^2)\), vanishing only when the distributional source \(\sum b_j\delta_{s_j}\) is zero. Therefore \(K\) is strictly positive definite, and Cauchy–Schwarz for \(e_i\) and the all-ones vector, which are not proportional for \(n\ge2\), proves the displayed inequality. This is only an obstruction to decreasing by a small pure twist about a member of this same pair, not a minimum over all metric directions.

## 3. Attained fixed-cuff problems and the remaining gap

On an essential carrier \(R\) of globally least complexity among carriers of **any** nontrivial common-kernel class (or assuming directly that all such classes carried by \(R\) fill it relatively), fix its positive geodesic cuff lengths. The least sum of lengths of opposite essential disk geodesics in \(R\), with the metric also variable, is attained under the strong hypothesis. For any such opposite pair there is an intersection, and their commutator at that intersection is a nontrivial \(K\)-class filling \(R\) relatively. Thus their union fills \(R\): an extra essential curve disjoint from both would miss this genuine based commutator. In a minimizing sequence of bounded length sum, each interior essential cuff is bounded away from zero by the collar inequality and this union-filling property. The usual [marked compactness via doubling and finite bounded-length classes](R194-minimal-carriers-and-marked-metric-forcing.md) applies to the **two** classes simultaneously, with the old disk identities preserved by pulling back through one actual marking after their common subsequence. We never assume the disk sets invariant under arbitrary re-marking. At the attained metric each fixed pair giving the minimum is stationary for all permitted twists, so the second bullet yields a genuine shortening of its least commutator if it has a nonright crossing.

Likewise minimize \(J_i\) over actual marked metrics and all realized opposite pairs and their crossings in \(R\), with cuff lengths still fixed. Bounded products bound the length of their actual commutator classes by Fricke. These classes fill \(R\), so the same compactness gives a common re-marked **commutator** class along a subsequence. Pull back by one chosen original marking and retain the pair and distinguished crossing from just that member. Its class is valid at the limit metric: the original pair of axes is registered by a double coset of their cyclic stabilizers, and the linked endpoints stay linked throughout the marked deformation (a discrete faithful surface group cannot acquire axes with exactly one shared endpoint, and coincident axes would imply the same algebraic cyclic stabilizer at every metric). Thus this genuine crossing supplies the same commutator class in the limiting metric. No control of the separate meridian lengths is needed in this second compactness argument.

The first minimum gives a real local direction or its orthogonal exception; the second minimum is subjected to (1) at its actual active crossings and to the relative filling lower bound. Neither establishes a metric below that lower threshold. In particular orthogonal pairs provide an honest second-order barrier to a naive pure-twist descent argument, and an argument requiring independent changes of angle and lengths would not follow from these calculations.


## 4. Collars give effective intersection bounds at a stationary product

The following actual collar estimate is due to the independent peer of the Fricke target. Put \(s=\ell(u)/2\) and \(w(s)=\operatorname{arsinh}(\operatorname{csch}s)\). Inside the embedded collar about \(u\) of any width less than \(w(s)\), the true crossing at \(\theta_j\) follows a passage whose signed normal coordinate satisfies \(\sinh r=\sin\theta_j\sinh q\) in oriented arclength \(q\) from the crossing, up to global signs. This is the right-triangle formula, or follows by taking the Lorentz normal coordinate along a geodesic. Hence at the limiting collar width the half-passage length is
\[
 a_j=\operatorname{arsinh}\bigl(1/(\sinh s\,\sin\theta_j)\bigr)\ \ge\ w(s).
\]
These passages are pairwise disjoint along \(v\): each crosses the collar from one boundary to the other and crosses its core only once, as the signed \(r\) formula shows. One may take a strictly smaller collar then pass to the limit to avoid coincidences at its outer boundaries. Thus \(t=\ell(v)/2\ge\sum_j a_j\), and
\[
 J_i=\frac{\sinh t}{\sinh a_i},\qquad
 \log J_i\ge t-a_i\ge \sum_{j\ne i}a_j\ge(n-1)w(s).
 \tag{2}
\]
The first inequality follows from \(\sinh(A+B)/\sinh A\ge e^B\) for \(A>0,B\ge0\). By exchanging the pair we also have \(\log J_i\ge(n-1)w(t)\), **at the same actual crossing**. In particular no score bound survives pinching either of these two meridians for \(n\ge2\), even with a vanishing actual intersection angle.

There is a quantitative additional conclusion at a product-stationary crossing for the twist about \(u\). Suppose \(J_i\le J_0\) with \(J_0>1\), and \(n\ge2\). Equation (1) cancels the diagonal contribution. If \(|\cos\theta_i|>0\), taking absolute values gives
\[
 |\cot\theta_i|\sum_{j\ne i}K_{ij}\sin\theta_j
   =\Big|\sum_{j\ne i}\cos\theta_j\Big|\le n-1.
\]
Since \(K_{ij}\ge\operatorname{sech}t\), the mean of \(z_j=\sinh s\,\sin\theta_j\) over \(j\ne i\) is at most \(J_i\coth t/|\cos\theta_i|\). The function \(\operatorname{arsinh}(1/z)\) is positive decreasing and convex for \(z>0\) (its derivative is \(-1/(z\sqrt{1+z^2})\), which increases). Jensen and (2) yield
\[
 \log J_i\ \ge\
 (n-1)\operatorname{arsinh}\!\bigl(|\cos\theta_i|\tanh t/J_i\bigr).
 \tag{3}
\]
If \(|\cos\theta_i|\ge1/2\), (2) gives \(\tanh t\ge \operatorname{sech}(\log J_0)\), so (3) bounds \(n-1\) by
\[
 \frac{\log J_0}{\operatorname{arsinh}(1/(J_0^2+1))}.
\]
If \(|\cos\theta_i|<1/2\), no division by it is needed. Then \(\sin\theta_i\ge\sqrt3/2\) and the two collar gates (2) give
\[
 J_0\ \ge\ \frac{\sqrt3}{2}\operatorname{csch}^2\!\left(\frac{\log J_0}{n-1}\right),
 \qquad
 n-1\ \le\ \frac{\log J_0}{\operatorname{arsinh}\!\sqrt{\sqrt3/(2J_0)}}.
\]
In particular an attained fixed-cuff globally minimal score has an opposite pair with effectively bounded geometric intersection number, in terms of the score of *any single true trial crossing*. This caps the topology of the **selected meridian pair**, not the number of self-crossings of its commutator or of the common-kernel systole; a uniform trial bound or a general small-score construction remains missing.


## 5. An actual low-crossing comparator from that selected pair

Another observation of the independent peer: for a pair with \(n=i(u,v)\) and any chosen true crossing \(x\), the marked class \([u_x,v_x]\) has an explicit representative with exactly \(4(n-1)\) ordinary double points (not a claim of minimality or a bound on the shortest \(K\)-projection). Away from a tiny disk at \(x\) use two narrow parallel copies of each oriented curve, the second copy traversed in reverse, creating a \(2\times2\) grid only at each of the other \(n-1\) transverse sites. At \(x\) orient coordinates so \(u\) runs from left to right and \(v\) from bottom to top, using the reflected chart if necessary. Keep the forward \(u\) lane above the reverse one, and the forward \(v\) lane left of the reverse one. Returning from each outside traversal, connect respectively left-upper \(u\) to top-left \(v\), bottom-left \(v\) to left-lower \(u\), right-lower \(u\) to bottom-right \(v\), and top-right \(v\) to right-upper \(u\). These four arcs are disjoint in the four separate sectors; they realize the literal traversal \(uvu^{-1}v^{-1}\) after collapsing the marked disk. No additional double points are introduced on the uniformly thin lanes by compactness away from the actual sites. Thus the effective bound on optimal \(n\) in §4 also bounds the self-crossings of one displayed actual \(K\)-competitor. Selecting a metric where this comparator is shortest in \(K\), or bounding crossings of the unrelated shorter \(K\)-competitor, still requires separate work.
