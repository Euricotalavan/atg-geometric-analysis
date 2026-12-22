# Hilbert padding sharpens native diagonal bounds on tree products

This is a shared-label upper bound on a single genuine full price. It is not an existence claim with a prescribed tripod or crossed width. Infinite-factor hypotheses are intentional: the price must already be one compatible price on the specified metric product, or arise from one compatible cofinal family retaining the target pure restrictions. Independent choices or rotation averages of tensor prices are not used.

Write \(\phi,\Phi,\bar\Phi\) for the standard normal density, distribution, and upper tail. For any finite set E in the Euclidean factor containing 0, \(H=h_E(G_E)\) is its nonnegative Gaussian support random variable. For \(b>0\) set
\[
 A_b(H)=\sqrt{2\pi}\,\mathbb E(bZ-H)_+ ,
\]
where Z is independent standard normal. Throughout, each displayed Gaussian vector is a convenient computation of the mean width on an actual convex Euclidean patch. The random variables are not prices or a mixing of spectral points.

## 1. Native star width in T_m×Hilbert

Let \(v_i\), \(1\le i\le m\), have radii \(b_i>0\) on distinct arms of \(T_m\), with Euclidean coordinate zero. Place E in the common fiber above the branch junction O. Each pair of arms forms a real line. Its actual product with the span of E is a convex Euclidean flat, in which the values of \(v_i,v_j\) in the new coordinate are \(b_i Z,-b_j Z\). Their positive advantages over H are mutually exclusive since H≥0. Thus the exact mean widths are
\[
 \delta(E+v_i)=\delta(E)+A_{b_i}(H),\qquad
 \delta(E+v_i+v_j)=\delta(E)+A_{b_i}(H)+A_{b_j}(H).
\]
Fix one common tip \(v_1\) and unite the padded pairs \((v_1,v_i)\) by submodularity over their exact common base \(E+v_1\). Monotonicity and cancellation give
\[
 \delta(\{v_1,\ldots,v_m\})\le \delta(E)+\sum_i A_{b_i}(H)
 =\sqrt{2\pi}\,\mathbb E\left[H+\sum_i f_{b_i}(H)\right],
 \qquad f_b(T)=b\phi(T/b)-T\bar\Phi(T/b).
 \tag{1}
\]

Suppose one genuine compatible price is given on \(T_m\times\ell_2\). Take E to be arbitrarily fine finite nets of the centered n-ball of radius \(T/\sqrt n\) in an actual n-dimensional Euclidean factor. For fixed n the support functions converge in mean to \(T|G_n|/\sqrt n\) (an ε-net gives an error bounded by \(\epsilon|G_n|\)); 0 can always be included. As n→∞, this support converges in mean to T, since \(|G_n|^2/n\to1\) in mean square. The functions f_b are 1-Lipschitz, so (1), applied to the SAME native star in this full price, gives
\[
 \delta(\{v_i\})\le
 \sqrt{2\pi}\left[T+\sum_i (b_i\phi(T/b_i)-T\bar\Phi(T/b_i))\right].
\]
The right side is minimized by the unique \(T>0\) satisfying \(\sum_i\bar\Phi(T/b_i)=1\) for \(m>2\) (for m=2 use T=0). At that value the T terms cancel:
\[
 \delta(\{v_i\})\le \sum_i b_i e^{-T^2/(2b_i^2)}. \tag{2}
\]
This is the best right-hand side in this common-pad submodular family: averaging any nonnegative H cannot give less than the minimum of the deterministic expression, and high-dimensional balls approach the minimizing deterministic H. It does not assert equality in (2) for any compatible star price. For an equal-radius tripod the bound is \(3b e^{-(\Phi^{-1}(2/3))^2/2}\), approximately \(2.7342284\,b\). It is strictly better than the one-Euclidean-line diamond bound \(2\sqrt2\,b\). In particular the native tripod maximum \(3b\) is incompatible with such an extension, while the standalone minimum \(8b/3\) is not rejected.

## 2. Both factors: six-site width in (T₃×T₃)×Hilbert

Now assume one compatible price on the full metric product \(T_A\times_2 T_B\times_2\ell_2\). Take X and Y to be the three radius-a and three radius-b tips in the two factors, with the other coordinates at their roots. Keep the same common Euclidean pad E above the joint root. Every 2×2 chosen set with E lies in the actual full Euclidean flat given by one two-arm line in each tripod and the pad's Euclidean span. Independent normals U,V to those two lines' directions and a Gaussian on E compute its exact support. Put
\[
 B_{a,b}(H)=\sqrt{2\pi}\,\mathbb E\min\{(a|U|-H)_+,(b|V|-H)_+\}.
\]
A diamond plus pad has width \(W(E)+2A_a(H)+2A_b(H)-B_{a,b}(H)\), by max = sum minus min for the two positive advantages. A three-tip overlap with only one X arm has width \(W(E)+A_a(H)+2A_b(H)-B_{a,b}(H)/2\): conditionally on |U|, its sign is independent and gives that one advantage half the time. The analogous statement holds when only one Y arm is present. These are flat computations with a common probability law because the Euclidean pad always has exactly the same actual coordinates and each perpendicular Gaussian is standard and independent; no identification of different full prices is made.

Join the same three padded diamonds as in the six-site submodularity proof. Subtract the two padded overlaps, obtaining
\[
 \delta(X\cup Y)\le W(E)+3A_a(H)+3A_b(H)-2B_{a,b}(H). \tag{3}
\]
The same genuine-ball limit replaces H by any deterministic T. With \(p_a(s)=\bar\Phi(s/a)\), independence and the tail formula for expectation of a positive variable give
\[
 \delta(X\cup Y)\le \sqrt{2\pi}\left[T+3f_a(T)+3f_b(T)
                    -8\int_T^\infty p_a(s)p_b(s)\,ds\right]. \tag{4}
\]
All integrals converge; the minimum expression and tails are Lipschitz under the L¹ support limit.

For unit a=b=1 the derivative of the bracket is
\[
 1-6\bar\Phi(T)+8\bar\Phi(T)^2
   =(1-2\bar\Phi(T))(1-4\bar\Phi(T)).
\]
Therefore the optimum occurs at \(T=\Phi^{-1}(3/4)\). Evaluation by integration by parts gives the explicit upper bound
\[
 2e^{-T^2/2}+16\sqrt{2\pi}\int_T^\infty\phi(s)^2\,ds
 \ \simeq\ 3.5172640\ <\ 4\sqrt2-2.
\]
Strict improvement follows analytically from the negative derivative over \(0<T<\Phi^{-1}(3/4)\), since zero pad recovers the unpadded width 4√2−2. It is an upper bound only. In particular it does not reject the nonadditive six-star folded width 10/3 as a width-only candidate before the crossing.

The same proof for m and n arms adds \(m-2\) X tips and \(n-2\) Y tips using two-arm diamonds sharing one tip of the newly added family and both tips of the other. In (3) this gives \(mA_a+nA_b-(m+n-2)B_{a,b}/2\). All attachments here are inequalities in an already compatible price, not steps for constructing one. With equal unit radii and \(k=m+n>4\), the optimizing deterministic pad satisfies \(\bar\Phi(T)=1/(k-2)\) and the resulting upper bound is
\[
 (k-4)e^{-T^2/2}+4(k-2)\sqrt{2\pi}\int_T^\infty\phi(s)^2\,ds .
\]
An actual crossed product price without a compatible Euclidean-factor extension only has the unpadded bounds. In particular the extension used for these inequalities must not be presumed from bare existence of the crossed price.
