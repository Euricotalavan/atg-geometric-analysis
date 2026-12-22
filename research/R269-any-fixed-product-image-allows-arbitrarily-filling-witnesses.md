# Fixed marked product images do not control the geometry of a supplied witness

Let \(\Gamma=\pi_1(\Sigma_g)\), \(g\ge2\), and \(K\lhd\Gamma\) be nontrivial. For every coset \(\gamma K\) there are \(w_n\in\gamma K\) with
\[
     \inf_{d\ {\rm essential\ simple}} i(w_n,d)\ \longrightarrow\ \infty .
                                                               \tag{1}
\]
Here \(i\) is geometric intersection of the conjugacy class with a simple curve; a power is counted with its traversal multiplicity. In particular, for the actual \(K=\ker(\alpha,\beta)\), **any one attained marked product value** is also attained by witnesses with arbitrarily large intersection with every actual meridian, in every complete disk system. For \((x_i,1)\) where \(x_i\) is a free basis element, the \(w_n\) cannot be proper powers. This is a control on a *supplied* witness, not a lower bound on the minimum over its coset.

Fix a marked hyperbolic metric and a filling closed geodesic \(f\). Existence of a single filling closed class in every genus follows, for example, from [Gao–Wang–Wang, Theorem 1.1](https://arxiv.org/pdf/2506.12465#page=1); filling is topological, and geodesic representatives realize its intersection tests in any marked hyperbolic metric. Equivalently one can use the metric of their explicit construction, since (1) concerns geometric intersection alone. Lift to the upper half-plane with \(f=\operatorname{diag}(\lambda,\lambda^{-1})\) for \(\lambda>1\). Choose \(k\in K\) with upper-right entry \(b\ne0\) and \(h\in\gamma K\) with lower-left entry \(r\ne0\). Indeed the respective zero entries describe the stabilizers of \(0\) and of \(\infty\). A nontrivial normal subgroup of a closed hyperbolic surface group cannot be contained in one endpoint stabilizer. Such stabilizers are cyclic, and a nontrivial normal cyclic subgroup would make the whole surface group preserve the associated pair of endpoints. If the entire coset fixed \(\infty\), dividing by its first representative would put \(K\) in that stabilizer.

Set \(w_n=f^n kf^{-n}h\in\gamma K\), using normality. Write
\[
 k=\begin{pmatrix}a&b\\c&d\end{pmatrix},
 \quad
 h=\begin{pmatrix}p&q\\r&s\end{pmatrix},
 \qquad
 w_n=\begin{pmatrix}
 ap+br\lambda^{2n}&aq+bs\lambda^{2n}\\
 cp\lambda^{-2n}+dr&cq\lambda^{-2n}+ds
 \end{pmatrix}.
\]
Thus \({\rm tr}(w_n)\sim br\lambda^{2n}\), and the translation length is
\[
       2\operatorname{arcosh}(|{\rm tr}(w_n)|/2)
               =4n\log\lambda+O(1)\ \longrightarrow\ \infty.
\]
Let \(m=\lfloor n/2\rfloor\). Dividing \(f^{-m}w_nf^m\) by its trace gives a matrix tending to \(\operatorname{diag}(1,0)\): its top-right entry is \(O(\lambda^{-2m})\), bottom-left \(O(\lambda^{-2(n-m)})\), and bottom-right \(O(\lambda^{-2n})\). Since the unscaled determinant is one, its inverse divided by the same trace tends to \(\operatorname{diag}(0,1)\). The large-eigenvalue lines of these normalized matrices therefore converge respectively to \(\infty\) and \(0\). The axes of these conjugates converge with tangent direction on every fixed compact segment of the true \(f\)-axis. Their projections are the closed geodesics of \(w_n\) themselves, with their lengths above.

To see the uniformity in (1), suppose there are a fixed integer \(J\), a subsequence, and essential simple geodesics \(d_n\) with at most \(J\) intersections. The sets of their unoriented unit tangent lines lie in the compact projectivized tangent bundle and have a nonempty subsequential Hausdorff limit. It is tangent to a geodesic lamination: geodesic flow invariance passes to the limit (or first take the two oriented lifts), and distinct limiting geodesics cannot cross transversely, since then nearby arcs of the same \(d_n\) would also cross. No leaf of this lamination can coincide with the nonsimple \(f\). Nor can every leaf avoid crossing \(f\): each such complete leaf would then lie in a complementary disk of the filling graph. A lift of such a disk is a bounded polygon, cut out by finitely many geodesic boundary segments of finite length, and cannot contain a complete hyperbolic geodesic. Thus there is a transverse crossing between \(f\) and a limit leaf.

On a fixed compact segment of the \(f\)-axis choose \(J+1\) disjoint parameter windows about distinct period copies of that crossing. For all sufficiently large \(n\) their nearby conjugate-axis segments each intersect \(d_n\) transversely: the local arcs of \(d_n\) converge in direction near the chosen leaf arc, and transverse crossings persist under the two local geodesic perturbations. These give distinct parameter occurrences on \(w_n\), since its length tends to infinity while the lifted windows lie in one fixed bounded-length interval. Geodesic representatives attain geometric intersection with a simple curve (equivalently, their lifted geodesic arcs cannot cobound a bigon), so there are at least \(J+1\) intersections, contradiction.

For a Heegaard pair the actual \(K\) is nontrivial: each handlebody kernel is a nontrivial normal subgroup of the surface group, and we can choose one nontrivial element in each that do not commute (otherwise one entire normal subgroup would be confined to a cyclic centralizer). Their nontrivial commutator is in \(K\). Consequently a formal pure lift, even of a primitive basis element in the other handlebody, cannot be assumed low-crossing or simple. One needs a separate mechanism to choose the *right* representative or to extract a true disk with specified geometry. Nothing here excludes such a choice, and nothing is asserted about shortest lifts.
