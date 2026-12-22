# Fixed compact normal segments in hyperbolic three-space

**Theorem.** In curvature \(-1\) hyperbolic three-space, prescribe finitely many bounded signed-offset intervals, one per prospective foot in a common totally geodesic plane. Fix any pairwise distinct ray directions in that plane and arbitrary real radial shifts \(r_i\). For every sufficiently large \(R\), put the feet on the chosen rays at radii \(R_i=R+r_i\). The **entire compact union of the resulting normal segments**, with its ambient hyperbolic metric and all mixed distances, admits one compatible price over one fixed admitted field.

The feet are fixed once \(R\) has been chosen; they do not change when finite sampling menus become dense. The sources are finite products of actual real trees and a real Hilbert correction, followed by the existing fixed-field completion. This gives a new compatible price, not retention of an arbitrary preassigned old price. It does not assert a price for an open three-dimensional neighborhood, full unbounded normal lines at fixed feet, or all of hyperbolic three-space.

One foot is a true geodesic segment, so assume there are \(m+1\ge2\) feet, indexed by \(i=0,\ldots,m\). Enlarge the intervals to \(I_i=[-T_i,T_i]\) with \(T_i>0\). Write \(A(t)=\log\cosh t\), let \(\theta_i\) be the chosen ray angles, and put
\[
 c_{ij}=2\log\sin\bigl(|\theta_i-\theta_j|/2\bigr)\qquad(i\ne j).
\]
Write \(x_i\) for the actual foot and \(D_{ij}(t,s)\) for the ambient distance. The base cosine law gives \(d_B(x_i,x_j)=R_i+R_j+c_{ij}+O(e^{-2R})\). The exact Fermi cosine formula is
\[
 \cosh D_{ij}(t,s)
 =\cosh t\,\cosh s\,\cosh d_B(x_i,x_j)-\sinh t\,\sinh s .
\]
Consequently
\[
 D_{ij}(t,s)=R_i+R_j+c_{ij}+A(t)+A(s)+O_{C^{2,2}}(e^{-2R}). \tag{1}
\]
Here \(C^{2,2}\) includes all partial derivatives up to order two in each of \(t,s\). To see the bound, factor the leading positive exponential term, whose remaining factor \(\cosh t\cosh s\) is bounded below on these fixed intervals. The relative error and its indicated derivatives are \(O(e^{-2R})\); replacing \(\operatorname{arcosh}\) by \(\log(2\cdot)\) contributes a faster-decaying error by its expansion in the reciprocal argument. The constants below may depend on the fixed angles, shifts, intervals, and number of feet, but not on a sampling mesh.

## 1. Exact hinge features and the signed inverse

Fix \(S_i\) with \(\tanh T_i<S_i<1\), and let \(v_i=1-S_i^2>0\). The compact selector space \(\Omega_i\) consists of \(I_i\) and two isolated atoms \(\tau_i^-=-T_i-1\), \(\tau_i^+=T_i+1\). The probability \(\mu_i\) has interval density
\[
 \rho_i(t)=\frac{A''(t)}{2S_i}
\]
and divides the remaining positive mass equally between the two atoms. In particular every atom has positive mass and \(\inf_{I_i}\rho_i>0\). Define
\[
 F_i(\tau,t)=S_i|\tau-t|,\qquad
 \mathbb E_{\mu_i}F_i(\tau,t)=A(t)-b_i .
\]
The mean identity follows because the second derivative of the interval contribution is \(2S_i\rho_i=A''\), the two equal outer masses add a constant, and the mean and \(A\) are even. The constant \(b_i\) is determined by this identity.

Let \(a_i^-=-T_i\), \(a_i^+=T_i\). For \(f\in C^2(I_i)\) define the signed measure \(\mathscr L_i f\) by its interval density \(f''/(2S_i)\), atom mass \(f'(a_i^-)/(2S_i)\) at \(\tau_i^-\), and atom mass \(-f'(a_i^+)/(2S_i)\) at \(\tau_i^+\). This measure has zero total mass. The integral against \(F_i(\tau,t)\) has second derivative \(f''\) in the interval; at its left endpoint the right derivative is twice \(S_i\) times the left atom mass, because all other masses have the opposite sign of the derivative and the total mass is zero. Thus
\[
 \int_{\Omega_i}\bigl[F_i(\tau,t)-F_i(\tau,0)\bigr]\,d(\mathscr L_i f)(\tau)
 =f(t)-f(0). \tag{2}
\]
The relative density of \(\mathscr L_i f\) with respect to \(\mu_i\) has sup norm bounded by \(C_i\max(\|f'\|_\infty,\|f''\|_\infty)\), where \(C_i\) is the maximum of the reciprocals of \(2S_i\) times the two atom masses and the minimum interval density. Applying the operators successively to a function in \(C^{2,2}\) gives the product bound for the two-coordinate measure: only partial derivative orders one or two in each variable occur. That measure has both marginals zero.

## 2. An exact positive probability controlling the mixed terms

Let \(\mathcal Dg(t,s)=g(t,s)-g(t,0)-g(0,s)+g(0,0)\). For each distinct pair set
\[
 E_{ij}=\mathcal D\!\left[D_{ij}^2-\bigl(R_i+R_j+c_{ij}+A(t)+A(s)\bigr)^2\right],
 \qquad q_{ij}=\tfrac12(\mathscr L_i\otimes\mathscr L_j)E_{ij}.
\]
By (1), each \(q_{ij}\) has both marginals zero, and its density relative to \(\mu_i\otimes\mu_j\) has sup norm \(O(Re^{-2R})\). On the compact selector product put
\[
 dp=\left[1+\sum_{i<j}\frac{dq_{ij}}{d(\mu_i\otimes\mu_j)}(\tau_i,\tau_j)\right]\,
       d\bigotimes_i\mu_i .
\]
For large enough \(R\) the bracket is at least \(1/2\), so this is a positive probability. The one-coordinate marginals remain exactly \(\mu_i\), and the \(ij\) marginal is exactly \(\mu_i\otimes\mu_j+q_{ij}\). The densities are continuous on all interval and isolated-atom pieces, including their one-sided endpoint values.

For each selector tuple \(\tau\), use the following actual real tree. From one common root run one separate stem per foot, of length \(R_i+z_i(\tau)>0\), with a complete real line attached at its zero to each stem end. The mark at offset \(t\) is the point of signed line coordinate \(S_i(t-\tau_i)\) in the \(i\)-th line. The exact same-foot distance in this tree is \(S_i|t-s|\). The exact cross-foot distance is
\[
 R_i+R_j+z_i(\tau)+z_j(\tau)+F_i(\tau_i,t)+F_j(\tau_j,s). \tag{3}
\]
The real bounded functions \(z_i\) will be chosen below and will ensure strictly positive stems for every selector tuple.

Let \(C\) be the target squared-distance table minus the \(p\)-integral of the true tree squared distances. Its exact within-foot entry is \(v_i(t-s)^2\). The only term surviving double centering in the integral of (3) squared is
\(2\mathbb E_p[(F_i(t)-F_i(0))(F_j(s)-F_j(0))]\).
Under independent marginals this is \(2A(t)A(s)\), and (2) makes the \(q_{ij}\) correction exactly \(E_{ij}\). This is precisely \(\mathcal D D_{ij}^2\). Hence, regardless of the later choices of the stems,
\[
                   \mathcal D C_{ij}=0 . \tag{4}
\]
This identity holds on the entire closed two-interval rectangle.

## 3. Conditional shifts set the exact quadratic coefficients

Choose a positive \(K\) as in §4 and prescribe the mean shifts
\[
 \bar z_0=b_0,\qquad \bar z_j=b_j+c_{0j}-K\quad(j>0).          \tag{5}
\]
For each ordered pair \(j\to i\) let \(u_{j\to i}\in C(I_i)\). Extend it to a mean-zero function \(\widetilde u_{j\to i}\) on \(\Omega_i\): keep the interval values, set the left atom value to zero, and set the right atom value to minus the interval integral under \(\mu_i\) divided by the right atom mass. This is a bounded linear extension. Set
\[
 z_j(\tau)=\bar z_j+\sum_{i\ne j}\widetilde u_{j\to i}(\tau_i).
\]
The mean constraints (5) are exact for every such choice by the single-coordinate marginals.

We impose \(\partial_t^2 C_{ij}(t,0)=2v_i\) for all \(i\ne j\). To compute this equation, in the square of (3) use \(\partial_t^2 F_i(\tau_i,t)^2=2S_i^2\). The other \(t\)-dependent term is a hinge integral with a continuous conditional coefficient, whose second derivative is \(2S_i\rho_i(t)\) times that coefficient at \(\tau_i=t\). The resulting exact equation is
\[
 \mathbb E_p[z_i+z_j\mid\tau_i=t]
 =\frac{\partial_t^2 D_{ij}(t,0)^2-2}{4S_i\rho_i(t)}
     -(R_i+R_j)-\mathbb E_p[F_j(\tau_j,0)\mid\tau_i=t].         \tag{6}
\]
Use the continuous conditional coefficient given by the explicit joint density and the exact marginal; this specifies it pointwise on the interval and continuously up to its endpoints. The right-hand side is uniformly bounded. In fact \(4S_i\rho_i=2A''\), and \(A'^2=1-A''\) in (1) gives
\[
 \frac{\partial_t^2 D_{ij}(t,0)^2-2}{2A''(t)}
 = R_i+R_j+c_{ij}+A(t)-1+O(Re^{-2R}) .
\]

Subtract the prescribed means (5). Then (6) is a linear system on the finite direct sum of spaces \(C(I_i)\) indexed by \(j\to i\), equipped with the maximum sup norm. Under the independent selector probability its operator is exactly the identity: only the \(i\)-coordinate term in \(z_j\) survives the conditional expectation, and \(z_i\) has no such term. Under \(p\), the conditional density differs from the independent one in sup norm by \(O(Re^{-2R})\). Since the centered extension is bounded and the number of groups is finite, the new operator differs from the identity in norm by \(O(Re^{-2R})<1/2\) for sufficiently large \(R\). The Neumann inverse therefore solves all of (6) simultaneously and exactly, with a uniform bound on the solutions. In particular all \(z_i\) are uniformly bounded, and after enlarging the one threshold for \(R\), all stems \(R_i+z_i(\tau)\) are strictly positive for every selector tuple. These are actual root-to-line stems, not pair-dependent detours.

The equations for both orders, (4), and continuity now give, for every pair of distinct feet, the exact formula
\[
 C_{ij}(t,s)=a_{ij}+\ell_{ij}t+\ell_{ji}s+v_i t^2+v_j s^2.     \tag{7}
\]
This is valid on both closed intervals. No mesh limit is involved in the coefficient identities.

## 4. Uniform negative type of the entire residual

Take any finitely supported real coefficients \(d_i(t)\) with total sum zero. Let \(g_i=\sum_t d_i(t)\), \(p_i^{(1)}=\sum_t t\,d_i(t)\), and \(p_i^{(2)}=\sum_t t^2d_i(t)\). Within foot \(i\), the residual quadratic form is
\(2v_i g_i p_i^{(2)}-2v_i(p_i^{(1)})^2\).
The cross-foot quadratics in (7) cancel every second-moment term: the coefficient of \(2v_i p_i^{(2)}\) becomes \(\sum_j g_j=0\). All that remains is a form in the finitely many group masses and first moments.

Equations (1), (3), and (5) give
\[
 C_{ij}(t,s)=2(R_i+R_j)\Delta_{ij}+O(1)
            =4R\Delta_{ij}+O(1),
 \qquad
 \Delta_{0j}=K,\quad
 \Delta_{ij}=2K+c_{ij}-c_{0i}-c_{0j}\quad(i,j>0,\ i\ne j).
\]
The outer error is uniform since the shifts and hinge terms are uniformly bounded, while \(r_i\) are fixed. Thus \(a_{ij}=4R\Delta_{ij}+O(1)\) and \(\ell_{ij}=O(1)\); for the latter compare the two \(t=\pm T_i,s=0\) rows of (7), where the quadratic term cancels. Choose \(K>m\max_{i,j>0,\,i\ne j}|c_{ij}-c_{0i}-c_{0j}|\), using zero if that maximum is empty. On the zero-sum group masses,
\[
 \sum_{i\ne j}\Delta_{ij}g_ig_j
 =-2K\sum_{j>0}g_j^2
   +\sum_{i,j>0,\,i\ne j}(c_{ij}-c_{0i}-c_{0j})g_i g_j
 \le -K\sum_{j>0}g_j^2 .
\]
So the mass block has a strictly negative order-\(R\) bound on its zero-sum subspace. The internal first-moment block is exactly \(-2\sum_i v_i(p_i^{(1)})^2\), with every \(v_i>0\). The mixed block is bounded independently of \(R\). Completing the square thus makes the full form nonpositive for all sufficiently large \(R\). The constants do not depend on the number of sampled labels or separation between their offsets. The true zero-mass, zero-first-moment dependencies within each segment give exact bilinear nulls.

## 5. One price on the fixed continuum union

The centered Gram of \(C\) is positive semidefinite on every finite set, so it defines a real Hilbert correction on the fixed union by the usual Gram completion. The tree contribution is the \(p\)-integral of the genuine squared distances (3) and their exact same-foot counterparts. For any finite target menu, approximate this finite list of integrals by a positive weighted finite quadrature on the compact selector product. The appropriate squared distances are continuous on that product with its isolated-atom pieces. Keep the actual real tree for every quadrature tuple, scaling its metric by the square root of its quadrature weight. The finite \(\ell^2\) product then gives exactly all the quadrature squared distances, in one model. Include the real Hilbert correction; the full product distances approximate the joint target table to arbitrary accuracy, in the same physical scale.

The reviewed [registered real-tree product theorem](R186-stabilized-registered-real-tree-factors-via-incident-ray-relays.md) supplies a compatible price for each finite product with the required Hilbert reserve over one fixed admitted field. The fixed-field joint finite-menu completion supplies one price on the whole fixed union at those feet. Independent fitting of mixed pairs, infinite-dimensional warping, and prescribed old full-price amalgamation are not used.

The proof is uniform when the number of feet and interval caps are fixed, the shifts \(r_i\) are bounded, and the chosen rays have a fixed positive minimum angular separation. In particular, for any finite base configuration choose an origin off its pairwise geodesic lines and move each foot outward by the same sufficiently large \(R\) along its ray. The original directions and relative radii are unchanged, and one open family of bounded radial and angular perturbations is allowed at that scale. Once any such feet have been chosen, the entire interval union is priced with those feet kept fixed. The threshold need not stay bounded when intervals grow without bound or feet crowd at a fixed location.
