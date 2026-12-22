# Two specified central feet with further distant compact normal fibres

**Theorem.** Bound finitely many signed normal intervals by \([-T,T]\), and fix two specified base feet \(x_a,x_b\) in a curvature \(-1\) hyperbolic plane. If their half-separation \(r=d_B(x_a,x_b)/2\) exceeds a threshold depending only on \(T\) and the number of additional intervals, one can realize the whole two prescribed compact segments at these **unchanged feet**, together with any additional finite roster of compact normal intervals at chosen distant feet. All distances are the original ambient curvature \(-1\) H³ distances in one compatible fixed-field price. The distant feet lie in a narrow angular cluster about a perpendicular direction from the midpoint of the original two feet. No old independently given full price is retained. This does not assume the two given feet can be moved, but it does require their actual separation to be large.

The construction uses the audited [hinge correction and exact finite tree-product limit](R190-fixed-many-compact-normal-segments-by-hinge-tree-products.md). The new geometry preserves two central stems, giving their difference a definite finite quadratic bound while the distant group block grows. Throughout use the same symmetric hinge \(F(\tau,t)=S|\tau-t|\), with \(\mathbb E_\mu F=A(t)-b\), \(A(t)=\log\cosh t\), \(v=1-S^2>0\), after enlarging all offset intervals to the common symmetric \([-T,T]\).

## 1. Target feet, means, and desired mixed shifts

Use the midpoint of \(x_a,x_b\) as base origin, so their radii are exactly \(r\) on opposite rays. For \(m\ge1\) additional feet use radius \(R\), and bearings \(\delta u_j\) from a fixed perpendicular to the diameter \(x_ax_b\), where the real \(u_j\in[1,2]\) are distinct. The small number \(\delta>0\) is fixed before \(R\) tends to infinity. Write
\[
 c_{ij,R}=d_{ij}-(R_i+R_j),\qquad
 R_a=R_b=r,\quad R_j=R\ (j\text{ outside}).
\]
For the central pair \(c_{ab,R}=0\). For two outside feet,
\[
 c_{ij,R}=2\log\delta+e_{ij}(\delta)+O(e^{-2R}), \qquad
 e_{ij}(\delta)=2\log\!\left(\frac{\sin(\delta|u_i-u_j|/2)}{\delta}\right).
\]
For \(\delta\le1/4\), the \(e_{ij}\) are bounded by a finite \(E\) depending only on the pattern \(u_j\), not on \(\delta\). For a central foot \(i=a,b\) and an outside foot \(j\),
\[
 c_{ij,R}=\log\big(\cosh r-\sinh r\cos(\theta_j-\theta_i)\big)-r+O(e^{-2R})
          =c_*+O(\delta)+O(e^{-2R}),\quad c_*=\log\cosh r-r .
\]
This follows by factoring the exact hyperbolic cosine law along the going-out ray. The \(O(\delta)\) bound is uniform in \(r\): the angular derivative of the log is at most 2 near the perpendicular because \(\sinh r\le\cosh r\). The coefficient in the \(O(e^{-2R})\) term is finite for fixed data; it is also uniform in \(r\) near the perpendicular as the ratios of positive coefficients are bounded.

Choose \(H>mE/2+1\), \(K_0\ge2H\), and a constant \(\lambda_0=1\). Set the central gain \(K_c=1\). The central model stems will share a deterministic trunk of length \(L>0\), chosen large later. Let
\[
 k=L-K_c/2+K_0-c_*-2\lambda_0,\qquad
 \delta=\exp(H-k),\qquad
 \bar z_a=\bar z_b=L+b-K_c/2,\qquad
 \bar z_j=b-k .
\]
The physical whole model stem lengths are \(R_i+z_i\), with prescribed means \(\bar z_i\) for the shift. The additional topology below has mean shared prefix
\[
 \lambda_{ab}=L,\qquad
 \lambda_{ij}=0\ (i,j\text{ both outside}),\qquad
 \lambda_{ij}=\lambda_0+(c_*-c_{ij,R})/2\ (i\text{ central},\,j\text{ outside}).
 \tag{1}
\]
The mean tree shift from the true base distance will then be \(A(t)+A(s)-\Delta_{ij}\), where
\[
 \Delta_{ij}=c_{ij,R}+2b-\bar z_i-\bar z_j+2\lambda_{ij}.
\]
By the exact choices above,
\[
 \Delta_{ab}=K_c,\qquad \Delta_{aj}=\Delta_{bj}=K_0,\qquad
 \Delta_{ij}=2H+e_{ij}(\delta)+O(e^{-2R})\ (i,j\text{ outside}).
 \tag{2}
\]
Thus all gains stay uniformly bounded independently of the preliminary large \(L\), for \(R\) sufficiently large after \(L\) and \(\delta\) have been fixed. This is the key order of choices.

## 2. Actual independent tree topology and positive stems

Every topology has the common central trunk of length \(L\), and two separate central suffixes. For outside foot \(j\), put \(\lambda_{\min,j}=\min(\lambda_{aj},\lambda_{bj})\), and \(\omega_j=|\lambda_{aj}-\lambda_{bj}|\). Only one outside stem ever joins the central trunk on a topology type; all other outside stems branch separately from the root. Use two types for each \(j\):
- with probability \(p_j=1/(4m)\) share the trunk with both central stems up to length
  \[
  h_j=(\lambda_{\min,j}-\omega_j L)/p_j;
  \]
- with probability \(\omega_j\) share the entire trunk and then length 1 of the side with larger \(\lambda_{ij}\), before the outside stem departs from that central suffix.

An unused probability is the ordinary trunk type with no outside stem joining it. These choices give exactly (1). They are feasible for sufficiently large \(L\) and then \(R\): require \(\max|c_{ij,R}-c_*|<\min(1/4,1/(4L),1/(16m))\) over central/outside pairs. The exponential decay of \(\delta\) with \(L\), followed by the large-\(R\) estimate, permits this. It gives \(\lambda_{\min,j}>7/8\), \(\omega_jL<1/4\), \(\sum_j\omega_j<1/16\), and \(0<h_j<5m<L\) once \(L>5m\). The physical central suffixes are required to have length greater than 1, and the outside whole stems greater than \(L+1\); the next section verifies both. The topology is sampled independently of the hinge tuple. All actual groups get one complete true line attached at their own stem end, with signed positions \(S(t-\tau_i)\). No tree branch length is chosen as a separate metric after evaluating an individual wire.

## 3. Exact hinge equations; choosing the separation and the physical shifts

The exact Fermi formula gives \(D_{ij}(t,s)=d_{ij}+A(t)+A(s)+O_{C^{2,2}}(e^{-d_{ij}})\) on the fixed compact rectangles. For \(d_{ab}=2r\) sufficiently large and then \(R\) large, its double-centered squared error supplies the small signed pair densities from the audited hinge inverse, hence one strictly positive selector probability, with exact single marginals. The independent topology prefixes do not affect the double-centered hinge contribution. They affect the exact conditional curvature equation only through their means in (1).

More precisely, after subtracting the prescribed means, the directed conditional equation for \(i,j\) has right side
\[
 A(t)-1-b+\Delta_{ij}+O((d_{ij}+1)e^{-d_{ij}})
\]
uniformly: this is the exact Fermi derivative quotient minus the nominal stem sum with its exact expected prefix and the conditional zero hinge. By (2), these right sides have a common bound depending on \(T,m,H,K_0,E\), not on \(L\), \(R\), or \(r\) once \(2r\) is above the small-error threshold. The conditional operator is the identity at the independent law, and its perturbation norm is bounded by the finite pair-density error times the fixed centered-extension norm. Take \(r\) above a fixed threshold and \(R\) large so this operator has perturbation norm below \(1/2\). The exact simultaneous Neumann solve gives
\[
                  |z_i-\bar z_i|\le Z
\]
with \(Z\) independent of \(L,R,r\) in this regime. Thus the central physical suffix lengths are at least \(r+b-K_c/2-Z>1\), enforced by another lower threshold on \(r\). The outside stems are at least \(R+b-k-Z>L+1\) for sufficiently large \(R\). This verifies the actual topology and shows that all choices of the two specified feet with sufficiently large separation work, not just one sought separation.

The exact residual is therefore \(v(t-s)^2\) on each group, and \(a_{ij}+\ell_{ij}t+\ell_{ji}s+v(t^2+s^2)\) on every cross rectangle. Squaring the true tree lengths with the independent prefix, the leading residual is \(2d_{ij}\Delta_{ij}\) plus bounded terms and minus four times the prefix variance. The cap-variance part is constant in \(t,s\) and does not affect \(\ell_{ij}\). All linear coefficients are uniformly bounded by a constant depending on the bounded fluctuations, hinge data and gains (2), but not on \(L,R,r\); compare \(t=\pm T,s=0\) so both the leading constant and variance cancel. On the central pair the prefix is deterministic, so particularly
\[
                  a_{ab}=2K_c(2r)+O(1)
\]
with its error independent of \(r,L,R\). For fixed choices before \(R\), all cap variance terms are bounded as \(R\to\infty\), even if their bounds are large in \(L\).

## 4. The central difference direction and all continuum rows

Take finitely supported real coefficients with group masses \(g_a,g_b,g_j\) of sum zero and group first moments \(p_i\). Write \(s=\sum_{j\text{ outside}}g_j\) and \(u=(g_a-g_b)/2\), so \(g_a+g_b=-s\). The order-\(R\) leading mass quadratic divided by \(R\) is
\[
 (8H-4K_0)s^2-8H\sum_{j\text{ outside}}g_j^2
       +4\sum_{i\ne j\text{ outside}}e_{ij}(\delta)g_i g_j
       \ \le\ (-8H+4mE)\|g_{\mathrm{out}}\|^2 .
\]
This follows from \(a_{aj},a_{bj}=2R K_0+O(1)\) and \(a_{ij}=4R(2H+e_{ij})+O(1)\) on the outer block. The leading expression leaves only the central difference \(u\) uncontrolled. The actual central pair supplies
\[
               2a_{ab}g_ag_b=(a_{ab}/2)s^2-2a_{ab}u^2 .
\]
Its negative coefficient of \(u^2\) is \(8K_c r+O(1)\), with uniform error as just proved. All other bounded mass-matrix terms are \(O(\|g_{\mathrm{out}}\|^2+|u|\|g_{\mathrm{out}}\|)\) for the fixed choices before large \(R\); there is no other uncontrolled constant term in \(u^2\).

All second moments cancel by total mass zero. The internal first-moment term is \(-2v\|p\|^2\), and the mixed contribution is bounded by \(C (|u|+\|g_{\mathrm{out}}\|)\|p\|\) with \(C\) independent of \(r,R,L\), by the uniform \(\ell_{ij}\) bound. Absorb it with \(v\|p\|^2+C' (u^2+\|g_{\mathrm{out}}\|^2)\). Choose the lower threshold on \(r\) so the central negative term still dominates \(C' u^2\) with a strict margin, and then enlarge \(R\) to absorb the bounded outer term and the central/outer cross term against the order-\(R\) outer block. This proves CND uniformly over every finite signed menu of the fixed compact intervals.

The centered Hilbert correction, positive joint quadrature of the actual trees (including the finite topology variable), and the reviewed finite tree product and fixed-field cofinal price construction give one price for the entire continuum union with every actual mixed and unmixed distance. The existing two-central-segment geometry is included in this single price, but an arbitrary preassigned price on it is not an input. Neither arbitrary close central feet, arbitrary preassigned outside bearings, entire unbounded lines, nor a dense H³ neighborhood is asserted.
