# R168 supercritical refinement: collapse of the actual six-point exterior diameter

In the actual balanced \(2+2+2+2\), 27-wire sector with \(a\to\infty\), \(b=o(a)\), and all six limiting folded longitude ratios interior, the common exterior cluster is **microscopic in the literal metric**: all six exterior-exterior distances tend to zero, and all Fermi signs are eventually equal. The bounded-\(p=b^2/a\) case follows from the literal bounded-transverse proof: bounded Fermi transverse parameter, same signs, common height limit, and longitudinal spread tending to zero give this directly by the Fermi cosine law. Here we prove the additional supercritical refinement \(p\to\infty\), using \(\texttt{atg-r168-literal-balanced-supercritical-ultrametric-collapse.md}\), which already gives signs common, \(D_{ij}=o(p)\), common interior ratio \(\xi\), \(J_i/p\to\kappa/2\), and \(|t_i-t_j|\le e^{-\kappa p/2+o(p)} D_{ij}\). Here \(\kappa=(1-\xi^2)^{-1}>0\), \(J=\log\cosh v\); the latter relative bound follows directly from its exact identity (1) and \(D_{ij}=o(p)\).

## Relative reduction to a horizontal horocycle

Let \(M\) be the maximum of the actual distances on the retained exterior-exterior rows only, positive for distinct marks. All exterior distances, including an omitted one, are \(\le2M\) in either metric by a two-edge route through retained rows. On each retained edge, \(|\Delta Y|\le D/b\) because the exact folded book formula has nonnegative cross correction. The exact Fermi feed C¹ bounds give \(|\Delta x|\le2|\Delta t|+Cp|\Delta Y|\) and \(|\Delta v|\le Cp(|\Delta x|/a+|\Delta Y|)\) at common sign; thus \(|\Delta x|+|\Delta v|=o(D)\) on each retained edge, uniformly over these finitely many edges, since \(p/b\to0\). It follows by the retained graph that all \(|\Delta x|+|\Delta v|=o(M)\) and all \(|\Delta J|=o(M)\) (the map \(v\mapsto\log\cosh v\) is 1-Lipschitz). The scaled book depths \(b h_i/M\) stay bounded: every depth difference is \(O(M/b)\) by the retained height bound and \(\nu=O(1/a)\), and one retained cross gives \(h_i h_j=O(M^2/b^2)\).

For retained edges the half-angle identity is
\[
 \sinh^2(D/2)=\sinh^2(\Delta v/2)+e^{J_i+J_j}\sinh^2(\Delta t/2).
\]
Here \(\sinh(|\Delta v|/2)/\sinh(D/2)\le|\Delta v|/D=o(1)\) using the monotonicity of sinhc. Also \(\Delta t\to0\). Hence uniformly on retained edges
\[
 2\sinh(D/2)=(1+o(1))e^{(J_i+J_j)/2}|\Delta t|.
\tag{1}
\]
Introduce \(S_i=e^{J_0}(t_i-t_0)\) with any fixed reference label, where \(J_0/p\to\kappa/2\). Assume toward contradiction that \(M\) does not tend to zero and choose a subsequence with \(M\to M_0\in(0,\infty]\).

## Finite positive diameter limit

If \(M_0<\infty\), all \(J_i-J_0=o(1)\), hence \(S_i\) are bounded by (1) and connectivity. Extract limits \(S_i^*\), \(\eta_i=\lim b h_i\ge0\). The exact Fermi cosine identity (also on an omitted edge) gives the state metric
\[
 d(i,j)=F(|S_i^*-S_j^*|),\qquad F(r)=2\operatorname{arsinh}(r/2).
\]
It is increasing and strictly concave on positive \(r\), with \(F(0)=0\), so has strict triangle on three distinct states. The retained book rows give \(d(i,j)=|\eta_i-\eta_j|\) within and \(d(i,j)=\eta_i+\eta_j\) across: \(|\Delta x|=o(M)=o(1)\), \(\nu\Delta x\,b=o(1)\), and \(1+b^2\nu^2\to1\).

For an intact collapsed double \(i,j\) at the same state we have \(D_{ij}\to0\), and by exact within geometry and (1)
\[
 |\Delta S|=(1+o(1))D_{ij}=(1+o(1))b|\Delta Y|,\qquad
 |\Delta x|+|\Delta v|=o(b|\Delta Y|).
\tag{2}
\]
In particular \(\Delta Y\ne0\) eventually. If an exterior \(k\) at a distinct state is fully fed, the hyperbolic distance to it, along the coordinate segment connecting \((t_i,v_i)\) and \((t_j,v_j)\), has longitudinal derivative
\[
 \partial_S D=e^{-J_0}\frac{e^{J+J_k}\sinh(t-t_k)}{\sinh D}.
\]
On this segment it converges uniformly in magnitude to \(F'(|S_i^*-S_k^*|)<1\) because \(J-J_0\to0\), \(t-t_k=e^{-J_0}(S-S_k)\), and the limiting \(D>0\). The transverse derivative has absolute value at most 1 (a vertical Fermi segment has unit speed). Thus its two endpoint distances differ by at most \((F'+o(1))b|\Delta Y|\).

On the actual folded coordinate segment from \((x_i,Y_i)\) to \((x_j,Y_j)\), the book distance to \(k\) is the square root of \(\Delta x^2+b^2\Delta Y^2+4b^2h h_k/(1+b^2\nu^2)\). Its derivative in \(Y\), divided by \(b\), tends uniformly to 1, since its numerator before division by the distance is \(b[\Delta Y+2h_k/(1+b^2\nu^2)]\to\eta_i+\eta_k=d(i,k)>0\). Its \(x\) derivative is bounded (indeed tends to zero). With (2) its endpoint difference is \(b|\Delta Y|(1+o(1))\), contradicting both cross rows. Hence an intact collapsed double cannot feed to a distinct state. The complete-cross argument from the finer proofs forces all states identical: two noncollapsed fully connected doubles would have to share their same two states by strict triangle and would then have zero depths at both states, impossible for the within rows; if one collapses this derivative contradiction forces the other at its state. Then the one-omission incidence connects all six marks. This would give \(M_0=0\), a contradiction.

## Diverging but sub-\(p\) diameter

If \(M\to\infty\), still \(M=o(p)\). Extract limits \(\lambda_{ij}=\lim M^{-1}\log|S_i-S_j|\) in the extended reals with \(-\infty\) at a zero gap; the upper bounds are finite by (1), \(J_i-J_0=o(M)\), and connectivity. The ordinary real triangle yields a strong triangle inequality for \(\lambda\). The exact Fermi identity, \(|\Delta v|=o(M)\), and \(J_i+J_j-2J_0=o(M)\) give on every pair, including a possibly unretained wire,
\[
 d_{ij}=\lim D_{ij}/M = \max(0,2\lambda_{ij}).
\]
Thus \(d\) is an ultrametric pseudodistance. On retained rows it equals \(|\eta_i-\eta_j|\) within and \(\eta_i+\eta_j\) across for \(\eta_i=\lim b h_i/M\), using the elementary relative folded and spine bounds above.

If an intact double collapses in this state metric, \(D_{ij}=o(M)\) and (1) gives \(|\Delta S|\le e^{o(M)}D_{ij} =e^{o(M)}b|\Delta Y|\) and \(|\Delta S|\le e^{o(M)}\). Suppose a fully fed mark \(k\) has \(d_{ik}=d_0>0\); ultrametricity gives \(d_{jk}=d_0\). Then \(|S_i-S_k|=e^{d_0M/2+o(M)}\), so \(S_i-S_j\) is negligible relative to this gap. On the Fermi coordinate segment \((t_i,v_i)\) to \((t_j,v_j)\), the exact identity then gives \(D/M\to d_0\) uniformly. The longitudinal derivative displayed above has magnitude \(\le e^{-d_0M/2+o(M)}\): use \(\sinh(t-t_k)\sim e^{-J_0}(S-S_k)\), \(J+J_k-2J_0=o(M)\), and \(\sinh D=e^{d_0 M+o(M)}\). The transverse derivative is at most 1, so the two hyperbolic cross distances differ by \(o(b|\Delta Y|)\). On the folded segment the argument of the bounded case applies at scale \(M\): \(D_B/M\to d_0=\eta_i+\eta_k\), \(\partial_Y D_B/b\to1\), and \(\partial_x D_B=o(1)\). The endpoint difference is therefore \(b|\Delta Y|(1+o(1))\), again a contradiction.

As in the \(p\)-scale ultrametric proof, each fully cross-connected pair of intact doubles must now have all its rows at ultrametric limit zero. Otherwise if one within distance is positive, its triangle with either external mark is a triangle equality, forcing a zero distance from the smaller-depth endpoint to that mark. Thus the other pair has both depths zero; it collapses but fully feeds to the larger-depth endpoint at positive distance, contrary to the preceding derivative result. If both within distances are zero, any positive cross is already such a forbidden feed. Connecting all doubles using the sole-omission incidence makes all exterior \(d_{ij}=0\), inconsistent with \(M\) being a maximum of retained distances.

This proves \(M\to0\) in the supercritical branch. Combined with the bounded-\(p\) branch it is a literal necessary condition throughout \(b=o(a)\) and interior folded ratios. No exclusion is claimed inside the resulting microscopic cluster or near endpoint ratios.
