# R158f: four full-feed exterior marks force a new spine-column gate

Let four marks in different open pages of a literal Euclidean book have longitudes \(x_i\) and heights \(h_i>0\), and suppose their complete six-wire table also occurs in curvature \(-1\) H². Assume the four H² marks are not all on one geodesic. Put \(a_i=\coth h_i\). Normalize their cosh Gram matrix by dividing entry \(ij\) by \(\sinh h_i\sinh h_j\), and call it \(C\). It has rank three, one positive and two negative eigenvalues. If an additional spine mark at longitude \(\lambda\) matches all four feeds, the normalized new column
\[
 b_i(\lambda)=\frac{\cosh\sqrt{(\lambda-x_i)^2+h_i^2}}{\sinh h_i}
\]
must satisfy \(v\cdot b(\lambda)=0\) for any \(v\in\ker C\). This follows directly by writing the old normalized columns as signed Gram products with four Lorentz vectors whose span is three-dimensional; their kernel vector is a linear relation among those actual vectors. This condition need not suffice, as the new norm still matters.

## Exact common longitude: no spine mark at any longitude

If all old \(x_i=x\), the literal book formula gives \(C=aa^\top+\boldsymbol1\boldsymbol1^\top-2I\). The basis-free rank-three condition forces \(2\sum_i a_i^2-(\sum_i a_i)^2=4\), using the \(2\times2\) Gram of \(a,\boldsymbol1\) and requiring one of its two nonzero eigenvalues to equal 2. In particular, with \(S=\sum_i a_i\),
\[
 v=a-\tfrac12 S\boldsymbol1,\qquad C v=0,\qquad v\cdot a=2.
\]
Exactly one \(a_i>S/2\): if each were at most \(S/2\), then \(\sum_i a_i^2\le S^2/2\), and two such entries cannot exist. Relabel that index as 1, so \(h_1\) is uniquely shortest, \(v_1>0\), and \(v_i<0\) for \(i>1\). At any \(s=\lambda-x\), write
\[
 b_i(\lambda)=a_iF_s(h_i),\qquad
 F_s(h)=\frac{\cosh\sqrt{s^2+h^2}}{\cosh h}.
\]
This function is nonincreasing in \(h\): with \(R=\sqrt{s^2+h^2}\), its logarithmic derivative is \(h(\tanh R/R-\tanh h/h)\le0\), since \(\tanh u/u\) decreases. Therefore
\[
 v\cdot b(\lambda)
 \ge F_s(h_1)\sum_i v_i a_i=2F_s(h_1)>0.
\]
No added full-feed spine mark is possible at **any** spine longitude. This is stronger than the earlier same-longitude fiber classification, which considered a spine mark at the common longitude itself. It excludes, in particular, the common-longitude exterior branch of the four-spine \(1+1+1+1\) screen: its two losses are internal to the spine, so all of those spine marks would need all four exterior feeds.

## Asymmetric finite test and a uniform neighborhood

For arbitrary \(x_i\), suppose the rank-three normalized kernel has the orthant \(v_1>0,v_i<0\) for \(i>1\), and \(h_1\le h_i\). The function \(\log F_s(h)\) is 1-Lipschitz in \(s\), by its derivative, and nonincreasing in \(h\) as above. Hence
\[
 b_i(\lambda)/a_i
 \le e^{|x_i-x_1|}F_{\lambda-x_1}(h_1).
\]
In particular the explicit strict condition
\[
 v_1a_1>\sum_{i>1}|v_i|a_i e^{|x_i-x_1|}
\]
rules out every full-feed spine mark globally, without compactifying or restricting \(\lambda\). At every exact common-longitude fiber this has a strict margin of 2 in the displayed normalization. Both the orthant and strict inequality persist for all exact four-site book/H² realizations sufficiently close to the fixed fiber. Indeed the unique rank-three kernel line varies continuously locally by solving using an independent old Lorentz triple (equivalently a nonsingular \(3\times3\) principal block), and the shortest height remains unique. The result is a uniform-in-\(\lambda\) neighborhood exclusion near any particular fiber, not a uniform neighborhood radius over all height profiles.

There is also a no-closeness **one-sided counting test** under the same orthant and shortest-height hypotheses. If \(x_1=\min_i x_i\), then for \(\lambda>x_1\) each \(b_i/b_1\) is nonincreasing. In fact
\[
 \partial_\lambda\log b_i
 = g(\lambda-x_i,h_i),\qquad
 g(z,h)=z\,\frac{\tanh\sqrt{z^2+h^2}}{\sqrt{z^2+h^2}}.
\]
For \(z\ge0\), \(g\) increases strictly in \(z\) (differentiate \(z/R\) times \(\tanh R\)) and decreases in \(h\) for \(z>0\). If some \(\lambda-x_i<0\), that derivative is negative whereas the derivative for \(i=1\) is positive. Thus \(v\cdot b/b_1\) strictly increases on the right half-line as long as at least one old coordinate pair \((x_i,h_i)\) differs from \((x_1,h_1)\). The only excluded degenerate input for this strictness, all four coordinate pairs identical, gives four equally distant H points, impossible from the rank-four cosh matrix. By continuity at \(x_1\), at most one full-feed spine mark lies in \([x_1,\infty)\). Reflect for \(x_1=\max_i x_i\). No statement about the other half-line or a different kernel orthant is asserted.

These are exact metric exclusions. They do not establish a global 26-wire no-go, the maximum book capacity, or any arbitrary non-book spectral statement.
The Lorentz kernel test and its monotonic refinements were independently reviewed. The nonconstant longitudes in the [finite construction](R158d-five-ideal-feeds-six-finite.md) do not satisfy the common-longitude hypothesis.
