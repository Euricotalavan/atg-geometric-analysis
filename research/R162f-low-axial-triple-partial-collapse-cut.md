# R162f: a quantitative axial-triple gate for partial depth collapse

Suppose four book labels \(A,B,C,P\), in arbitrary pages or on the spine, have all six wires equal to distances of one four-label configuration in \(\mathbb H^2_{-1}\). Use true spine longitudes \(x_A<x_B<x_C\) for the first three labels. Let both adjacent longitudinal gaps be at least \(\delta>0\), all three heights be at most \(\eta\ge0\), and let \(P\) have height \(h>0\). Put \(R_0=\sqrt{M^2+h^2}\) where \(M\ge\max_{j=A,B,C}|x_j-x_P|\). A necessary condition is
\[
 \boxed{\quad \frac{h^2}{3}(1-\operatorname{sech}\delta)
              \ \le\ 4\eta\,\sinh(R_0+3\eta).\quad}                  \tag{1}
\]
No assumptions about the actual finite spine versus the other longitudes, which pages contain the low labels, or the omitted wires outside this quartet are made.

## 1. CAT(0) control of the actual marked middle station

Let \(D=x_C-x_A\), \(t=(x_B-x_A)/D\), and let \(K\) be the fraction \(t\) point of the hyperbolic geodesic from \(A\) to \(C\). All three small heights are nonnegative. Actual squared book distances of two of them are their squared longitudinal difference plus a squared height sum or difference at most \(4\eta^2\). In particular the exact hyperbolic \(d(A,C)\ge D\). The CAT(0) squared-distance inequality gives
\[
 \begin{split}
 d_H(B,K)^2&\le
  (1-t)d_H(B,A)^2+t\,d_H(B,C)^2-t(1-t)d_H(A,C)^2\\
 &\le 4\eta^2 ,
 \end{split}
\]
since the longitudinal terms cancel exactly. Independently each feed to \(P\) differs by at most \(\eta\) from its length to the corresponding virtual site on the book spine, by the triangle inequality.

## 2. The strict cosh-interpolation margin

For a continuous virtual spine coordinate \(x\in[x_A,x_C]\), set
\[
 g(x)=\cosh R(x),\qquad R(x)=\sqrt{(x-x_P)^2+h^2}.
\]
Direct differentiation gives
\[
 g-g''=\frac{h^2}{R^2}\left(\cosh R-\frac{\sinh R}{R}\right)\ge h^2/3 .
\]
The last inequality is the first nonzero even-power term \(R^2/3\) of the expression in parentheses, with all remaining terms nonnegative.

Let \(I\) be the function solving \(I''=I\) with the same endpoint values as \(g\) on \([x_A,x_C]\). It is their interpolation with weights
\[
 W_A(x)=\frac{\sinh(x_C-x)}{\sinh D},\qquad
 W_C(x)=\frac{\sinh(x-x_A)}{\sinh D}.
\]
By the elementary maximum principle for \(-\partial_x^2+1\) with zero endpoint data,
\[
 g-I\ge \frac{h^2}{3}(1-W_A-W_C).
\]
At \(x_B\), put \(p=x_B-x_A,\ q=x_C-x_B\), so \(p,q\ge\delta\). Here
\[
 W_A+W_C=\frac{\cosh((p-q)/2)}{\cosh((p+q)/2)}
 \le \operatorname{sech}(\min(p,q))\le\operatorname{sech}\delta ,
\]
since \((p+q)/2=|p-q|/2+\min(p,q)\) and \(\cosh(u+v)\ge\cosh u\cosh v\) for \(u,v\ge0\). This proves the lower bound on the left side of (1).

In \(\mathbb H^2\) the \(\cosh\) of the distance to \(P\) along the unit-speed geodesic \(AC\) satisfies \(Y''=Y\), e.g. by the hyperboloid geodesic parametrization and the Lorentz pairing with \(P\). Thus \(\cosh d_H(P,K)\) is the exact sinh interpolation of the actual endpoint coshes at the same fraction \(t\), now at length \(d_H(A,C)\ge D\). For \(u\in[0,1]\), the interpolation weight \(\sinh(uL)/\sinh L\) is nonincreasing in \(L>0\); for \(0<u<1\) this follows from the strict increase of \(v\coth v\), by the logarithmic derivative, and for \(u=0,1\) it is constant. Endpoint coshes are positive. The checks in §1 imply their errors from the ideal \(g\) are at most \(\eta\sinh(R_0+\eta)\). Thus
\[
 \cosh d_H(P,K)\le I(x_B)+\eta\sinh(R_0+\eta),
\]
using \(W_A+W_C\le1\). Also
\(\big|d_H(P,K)-R(x_B)\big|\le3\eta\) by the true \(P B\) wire and \(d_H(B,K)\le 2\eta\). Consequently
\[
 g(x_B)\le\cosh d_H(P,K)+3\eta\sinh(R_0+3\eta).
\]
Combine to obtain (1). In particular if \(\eta=0\), a height-positive witness to three exact distinct spine feeds and their complete axial triangle is impossible.

## 3. Mask consequences for an actual bounded partial-collapse sequence

Consider a sequence of one-spine seven-exterior configurations with a fixed mask of retained wires, with all seven spine feeds retained and all book coordinates bounded. Pass to subsequences with converging spine longitude and all exterior longitudes/heights. Let \(C'\) consist of the exterior labels whose depths tend to zero and whose limiting longitudes differ from that of \(S\). Let \(P_+\) be the exterior labels with positive limiting depth. Once \(i,j\in C'\) tend to different longitudes, their limiting axial triple \(S,i,j\) has a fixed positive longitudinal separation. Equation (1) prohibits a positive witness \(P\in P_+\) whenever \(ij,iP,jP\) are all retained. No convergence/injectivity of the hyperbolic realizations is needed.

In the principal 26/28 slate (two disjoint omitted within-page wires) this gives:
- If \(|P_+|\ge3\), every pair of \(C'\) at different limiting longitudes must itself be an omitted pair. A retained pair could miss at most two candidate positive witnesses. Because omitted edges form a matching, either all of \(C'\) share one longitude or \(C'\) consists of exactly two omitted mates.
- If \(|P_+|=2\) and \(C'\) includes two labels at different longitudes, then there are only two possibilities: \(C'\) consists of those two omitted mates, or it consists of a retained pair whose missing edges match its two endpoints bijectively to the two positive marks. Indeed a retained pair with no witness must use both omissions on different positive marks. A third label \(k\in C'\) would be untouched by either omission, and differs in longitude from at least one endpoint, so their retained pair would have a witness. If the original two were omitted mates, any third \(k\) makes a retained pair at different longitudes with one of them. An endpoint of that original omitted pair has no further missing incident edge, and \(k\) misses at most one of the two positive witnesses.
- If the singleton has positive depth, it has all exterior wires; the second bullet's retained-pair exception is impossible. If instead the singleton belongs to \(C'\) and \(|P_+|\ge2\), every other \(C'\) label shares its longitude: any different longitude would give a retained pair with the singleton and a shared positive witness.
- For \(|P_+|=1\), the following general counting rule describes the conclusion without suggesting a universal exclusion.

More generally for a 25/28 slate with three omissions (or any fixed omission count) and all spine feeds, fix \(P\in P_+\). Remove its omitted neighbors from \(C'\), and partition the remaining labels into classes by common limiting longitude. **Every** pair from two different classes must be omitted. Thus class sizes \(n_1,\ldots,n_q\) consume at least \(\sum_{\alpha<\beta}n_\alpha n_\beta\) omissions just within the low labels, in addition to any removed neighbors. This applies simultaneously for each surviving \(P\), with the same underlying fixed mask. The finite inequality (1) supplies the analogous test for separated low stations whenever its strict reverse holds for the quartet in question.

These cuts say nothing about all depths tending to zero together, low longitude differences tending to zero, collapse onto the literal spine label, unbounded book coordinates, or cases where all relevant witnesses lose a required feed. They do not rule out the underlying 25 or 26 target.


The geometric bounds and stated finite scope were independently checked.
