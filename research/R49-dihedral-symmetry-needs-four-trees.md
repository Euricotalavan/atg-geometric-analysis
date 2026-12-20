# R49: Dihedral symmetry increases the minimum tree count from three to four

For the fixed \(r=1\) hyperbolic nine-point table, [R46](R46-sharp-three-tree-representation.md) gives a three-tree model in a Hilbert–tree \(\ell_2\) product. Here we require the labeled geodesic hull of a model in such a product to carry the dihedral isometries of the cross (sign flips and exchange of axes). With this stronger **metric** requirement the minimum is four trees. The theorem concerns finite products with an arbitrary Hilbert factor. It neither classifies general spectral hulls nor proves a product lifting rule.

Use the notation \(k_1,k_2,k_3,A,B,\mu,C,S,w\) of R46. For radii \(s,t\in[0,2]\), each product projection of either axis has constant speed, fixed by its endpoints. For tree \(j\) the two speeds are \(a_j,b_j\); a sign pair that shares a positive initial length \(\ell_j\) has fork thresholds \(\alpha_j=\ell_j/a_j,\ \beta_j=\ell_j/b_j\). Zero speeds do not contribute. On this pair,
\[
F_{\ell_j}(a_js,b_jt)
=a_jb_jst-a_jb_j(s-\alpha_j)_+(t-\beta_j)_+,
\]
where \(F\) is the squared-distance correction from R46 and \(u_+=\max\{u,0\}\). Consequently the squared cross distance for a sign pair \(p=(\sigma,\tau)\) is
\[
 d_p(s,t)^2=s^2+t^2+2st\,\chi_p
       +4\sum_{j\ {\rm overlapping\ on}\ p}
                  a_jb_j(s-\alpha_j)_+(t-\beta_j)_+,
\quad
 \chi_p=\sum_j a_jb_j-\sigma\tau\gamma
       -2\sum_{j\ {\rm overlapping\ on}\ p}a_jb_j.
\]
Here \(\gamma\) is the Hilbert dot product of the two axial velocities. Thresholds at or beyond 2 are invisible on the whole closed square, including its boundary.

Dihedral hull symmetry makes the four radial functions equal and symmetric under transposition of \(s,t\). Since the number of positive thresholds is finite, evaluating sufficiently close to 0 shows \(\chi_p=\chi\) for all four pairs. Averaging over the signs eliminates \(\gamma\) and gives \(\chi=\sum_j a_jb_j(1-N_j/2)\ge0\), because each real-tree factor shares a positive initial segment for at most \(N_j=2\) sign pairs. Taking the distributional derivative \(\partial_s^2\partial_t^2\) on \((0,2)^2\) identifies the nonnegative atomic measure with masses \(4a_jb_j\) at the visible fork thresholds. The equality of radial functions therefore gives the same measure for each sign pair, invariant under swapping coordinates. Equivalently centered second differences in each variable isolate individual atoms without distribution notation.

There must be a visible atom since otherwise the three \(k\) values would coincide. If there were just one distinct visible atom, transposition would place it at \((\tau,\tau)\). Its contribution to \(k_{st}=(d_p(s,t)^2-s^2-t^2)/(2st)\) would give
\[
k_{st}=\chi+p(1-\tau/s)_+(1-\tau/t)_+,\quad p>0.
\]
A threshold \(\tau\ge1\) would give \(k_2=k_1\). For \(\tau<1\) we obtain \(A=p\tau(1-\tau)/2\) and \(\mu=p\tau^2/4\). In particular \(\chi=k_1-A^2/\mu<0\), since \(k_1\mu-A^2=k_1k_3-k_2^2<0\) by R46. This contradicts the sign-average bound. Thus each sign pair has at least two distinct visible atoms. Counting at least eight factor–sign incidences, with at most two per tree, proves the lower bound four.

## Four factors with actual dihedral isometries

Set \(\ell=\sqrt\mu\) and choose positive \(a,b\) such that \(a+b=C/\ell\), \(4ab=S\). They exist and exceed \(\ell\): the squared root discriminant \(2w^2-S\) is positive and at most \(0.0554\), so the smaller root exceeds \((.878-.236)/2>.233>\ell\), using R46's rational brackets. Use four trees indexed by the sign matching \(\epsilon\in\{+1,-1\}\) and the order of the two speeds \((a,b)\) or \((b,a)\). Every trunk has length \(\ell\). For each tree, label trunks with signs \(\sigma\), assigning a horizontal ray \(X_\sigma\) to trunk \(\sigma\) and a vertical ray \(Y_\tau\) to trunk \(\epsilon\tau\). Fork those two rays at the end of the trunk, and place their marks by their assigned radial speeds. Use a plane with orthogonal velocities of common square length \(\rho^2=1-4w^2+S>0\).

The squared axis speeds contributed by the trees are \(2(a^2+b^2)=4w^2-S\). The cross baseline uses \(P=4ab=S\), with zero Hilbert dot product. Each sign pair has two overlapping factors with exchanged speeds, so the squared-distance correction at marked radii is \(4[C(s+t)-2\mu]\), the same exact value as R46. All 36 distances therefore agree. The dihedral generators act by isometries of the entire product: flipping \(Y\) swaps the matching sign and preserves the trunk signs; flipping \(X\) swaps the matching and reverses the trunk signs; swapping the axes swaps the speed orders and reverses the trunk signs precisely in the opposite-sign matching. The plane uses the usual sign flips and coordinate exchange. The maps preserve the marked hull, on which the group relations hold because any composition fixing the generating four outer points fixes every iterated segment and its closure.

This proves sharpness for the symmetric metric problem, not a spectral realization. In particular the asymmetric three-tree construction does not contradict the theorem: its nine distances are symmetric but its marked hull fails the small-radius symmetry tests of R47.
