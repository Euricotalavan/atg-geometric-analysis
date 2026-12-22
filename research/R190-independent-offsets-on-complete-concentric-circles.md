# Independently offset complete concentric circles in hyperbolic three-space

**Theorem.** Fix a complete curvature \(-1\) plane \(P\) in \(\mathbb H^3\), a center \(o\in P\), distinct radii \(r_1,\ldots,r_m>0\), and \(a>0\). For each \(r_i\), take the two entire circles obtained by moving the base circle of radius \(r_i\) along its signed Fermi normals to heights \(t_{i,+}\) and \(t_{i,-}\). There is a single \(\delta>0\) such that all \(2m\) offsets can be chosen independently subject to
\[
 |t_{i,+}-a|<\delta,\qquad |t_{i,-}+a|<\delta.
\]
For each such choice the full union of circles, with all ambient \(\mathbb H^3\) distances, embeds in \(P\times\mathcal H\) for a real Hilbert space \(\mathcal H\), with the original Fermi projection onto \(P\) unchanged. Hence it has one compatible price over each fixed field in the admitted product theorem. This is not a preassigned tensor-price extension, nor uniform in a sequence of circle rosters becoming dense.

The inputs are the reviewed [even inverse-Laplacian](R189-symmetric-double-leaf-even-kernel-and-full-pricing.md) and [odd spherical-density](R189-symmetric-double-leaf-positive-odd-kernel.md) theorems, and the actual priced \(\mathbb H^2\times\mathcal H\) product. The point of the new argument is that controlling finitely many offset variables must protect an **infinite** sequence of Fourier modes. Strict negativity on each finite subset of points alone does not give this theorem.

## 1. Exact Fourier test

Index the circle labels by \(i=(r_i,t_i)\), allowing the same radius twice, once for each sign; the notation \(r_i\) now refers to the radius of that label. Write \(c_i=\cosh r_i,\ s_i=\sinh r_i,\ C_i=\cosh t_i,\ S_i=\sinh t_i\). For angular separation \(\theta\), the actual Lorentz formula reads
\[
 \cosh D_{ij}(\theta)=A_{ij}-B_{ij}\cos\theta,\quad
 A_{ij}=C_iC_j c_i c_j-S_i S_j,\quad B_{ij}=C_iC_j s_i s_j>0 .
\]
The base comparison \(d^0_{ij}\) is the same formula with every offset set to zero. Put \(K_{ij}(\theta)=D_{ij}(\theta)^2-d^0_{ij}(\theta)^2\) and denote complex Fourier coefficients (Haar probability) by \(\widehat K_{ij}(n)\). These coefficients are real and symmetric in \(i,j\), and even in \(n\).

For \(z\ge1\), integrating the elementary identity
\(\operatorname{arcosh}(z)/\sqrt{z^2-1}=\int_0^\infty (z+\cosh v)^{-1}\,dv\)
from 1 to \(z\) gives
\[
 (\operatorname{arcosh}z)^2=
 2\int_0^\infty\log\frac{z+\cosh v}{1+\cosh v}\,dv .
\]
The integrand is uniformly integrable for bounded \(z\ge1\). Write
\[
 u_{ij}(v)=\operatorname{arcosh}\frac{A_{ij}+\cosh v}{B_{ij}},
 \qquad A_n(i,j)=\int_0^\infty e^{-n u_{ij}(v)}\,dv
\]
and use \(u^0,A^0_n\) for the zero-offset base. The argument of arcosh is strictly above 1 since \(A_{ij}-B_{ij}=\cosh D_{ij}(0)\ge1\). Factoring
\[
 A_{ij}+\cosh v-B_{ij}\cos\theta
 =\tfrac12 B_{ij}e^{u_{ij}(v)}
       (1-2e^{-u_{ij}(v)}\cos\theta+e^{-2u_{ij}(v)})
\]
and expanding the last log proves the exact nonzero-mode formula
\[
        \widehat K(n)=-\frac2{|n|}\big(A_{|n|}-A^0_{|n|}\big).
        \tag{1}
\]
The complex Fourier coefficient of the last log at \(n\ne0\) is \(-e^{-|n|u}/|n|\). The factorization and absolute convergence follow since \(u(0)>0\) and \(u(v)\ge v-O(1)\).

If every \(\widehat K(n)\), \(n\ge1\), is negative semidefinite and \(\widehat K(0)\) is negative semidefinite on the zero-sum real subspace, \(K\) is CND on the whole union. Indeed represent a finite signed menu as a finite signed measure on each circle. The quadratic form is the mode sum of these matrix forms on its Fourier vectors, with the \(n=0\) vector having exactly total mass zero. Absolute uniform convergence follows from (1), or the bounds in §2. Real negative semidefinite matrices also have the required complex Hermitian sign. Conversely, a mode form is tested by densities that are constant or a real sine or cosine on each circle; continuity lets one approximate such signed measures by finite atomic menus with the same total mass.

## 2. All sufficiently high modes are stable under simultaneous offset variation

At the symmetric reference \(t_i=\pm a\) put \(b=\cosh^2 a>1\) and \(x_i=1/s_i\). Set \(U_{ij}=u_{ij}(0)\). For each diagonal,
\[
 U_{ii}=2\operatorname{arsinh}(x_i/\sqrt b).
\]
For equal signs and distinct radii,
\[
 \cosh U_{ij}=
 \sqrt{1+x_i^2}\sqrt{1+x_j^2}+(2/b-1)x_ix_j
 >\cosh\!\left(\frac{U_{ii}+U_{jj}}2\right).
 \tag{2}
\]
To see the sign, expand the right side as
\(\sqrt{1+x_i^2/b}\sqrt{1+x_j^2/b}+x_ix_j/b\).
Subtracting the two expressions gives precisely the positive Cauchy–Schwarz gap for the vectors
\[
 v_i=(\sqrt{1+x_i^2/b},\ \sqrt{1-1/b}\,x_i).
\]
Their normalized slopes are strictly increasing in \(x_i\), so the vectors are not proportional at distinct radii. For opposite signs the corresponding cosine is
\(\sqrt{1+x_i^2}\sqrt{1+x_j^2}+x_ix_j\), strictly greater than the comparison in (2) even at a repeated radius. Likewise the zero-offset base has
\(U^0_{ij}=\operatorname{arsinh}x_i+\operatorname{arsinh}x_j>(U_{ii}+U_{jj})/2\) for **every** pair, including the diagonals. These statements exhaust all pairs because the reference has at most one label of each sign at each radius.

There are finitely many of these strict inequalities. Consequently in a compact offset neighborhood of the symmetric reference there is a common \(\epsilon>0\) such that
\[
 u_{ij}(0)\ge\tfrac12(u_{ii}(0)+u_{jj}(0))+\epsilon\quad(i\ne j),\qquad
 u^0_{ij}(0)\ge\tfrac12(u_{ii}(0)+u_{jj}(0))+\epsilon \quad(\text{all }i,j).
 \tag{3}
\]
On this neighborhood positive constants \(c,C\) independent of \(i,j,n\) bound both the offset integrals and the base integrals by
\[
 c n^{-1/2} e^{-n u(0)}
 \ \le\ \int_0^\infty e^{-nu(v)}\,dv
 \ \le\ C e^{-n u(0)}\qquad(n\ge1).
 \tag{4}
\]
For the lower bound use \(u(v)\le u(0)+C'v^2\) on \(0\le v\le1\) by evenness and bounded second derivatives on the indicated compact parameter set, then integrate to \(n^{-1/2}\). For the upper bound, \(\int_0^\infty e^{-[u(v)-u(0)]}dv\) is uniformly finite since \(\operatorname{arcosh}z\ge\log z\) and \((A+\cosh v)/B\ge\cosh v/B\); here \(A>0\). Also \(u(v)-u(0)\ge0\), so the same bound works for all \(n\ge1\).

For sufficiently large \(n\), (3)–(4) imply
\[
 (A_n-A_n^0)_{ii}\ge(c/2)n^{-1/2}e^{-n u_{ii}(0)}>0.
\]
Divide row and column \(i\) by the square root of this actual diagonal entry. The resulting symmetric matrix has diagonal 1 and each off-diagonal entry has absolute value at most \(C''\sqrt n\,e^{-n\epsilon}\). Strict diagonal dominance now proves positive definiteness of \(A_n-A_n^0\) for all \(n\ge n_*\), uniformly over the compact perturbation box. The number \(n_*\) is finite and depends on this fixed roster. In particular no continuity argument was used for an unbounded collection of modes.

## 3. Strict low modes at the symmetric reference

Here is a strictness fact for the spherical inputs. Consider any finite collection of distinct circles described by radius \(r>0\) and signed height \(t\) in the same Fermi chart; each is given a continuous real trigonometric polynomial density with respect to its angular Haar measure. Let \(\nu\) be the resulting real signed measure. If \(\nu\ne0\), its energy against any radial kernel that is a positive mixture of the elementary \(\mathbb H^3\) spherical kernels with an everywhere positive continuous-frequency density on \((0,\infty)\) is strictly positive. An additional nonnegative mass at \(\lambda=0\) causes no problem.

Indeed the audited Lorentz boundary Gram for \(\phi_\lambda(d)=\sin(\lambda d)/(\lambda\sinh d)\) gives energy
\[
 \int_{S^2}\left|\int (X_0-X'\cdot\omega)^{-1-i\lambda}\,d\nu(X)\right|^2d\omega .
\]
If its positive-density mixture were zero, the inner integral would vanish for all \(\lambda>0,\omega\), by continuity, then for all real \(\lambda\) by reality and continuity. With fixed \(\omega\), this is the ordinary Fourier transform of the pushforward by \(X\mapsto\log(X_0-X'\cdot\omega)\) of the signed measure weighted by \((X_0-X'\cdot\omega)^{-1}>0\); this pushforward is compactly supported and must vanish.

For a contradiction choose \(\omega=(\sin\alpha\cos\varphi,\sin\alpha\sin\varphi,\cos\alpha)\), \(0<\alpha<\pi\). On a specific circle the positive scalar \(X_0-X'\cdot\omega\) has its unique maximum, at \(\theta=\varphi+\pi\), of value
\[
 \cosh t\cosh r-\sinh t\cos\alpha+\cosh t\sinh r\sin\alpha .
\]
As functions of \(\alpha\) these maxima are distinct for every pair of distinct circles: their triples of coefficients determine \(t,r\). Exclude the finite pairwise equality sets and take an \(\alpha\) with a unique overall maximal circle among those with nonzero density. Choose \(\varphi\) so that its density is not zero at its maximal point (a nonzero trigonometric polynomial has only finitely many zeros unless constant). A sufficiently small interval just below the overall maximal \(\log(X_0-X'\cdot\omega)\) then gets mass only from a neighborhood of that point and has a strict sign. This contradicts the vanishing pushforward. This proof also covers base circles with \(t=0\).

Now use the exact even and odd correction kernels \(\Psi_e,q\) of the symmetric-leaf theorem. Give the two signs on each base circle real mode densities, and denote their summed and differenced measures on the base by \(\mu_c,\mu_e\) respectively. Whenever total menu mass is zero the correction energy is
\[
 \iint \Psi_e\,d\mu_c\,d\mu_c-2\iint q\,d\mu_e\,d\mu_e .
 \tag{5}
\]
The odd energy is strictly positive for nonzero \(\mu_e\) by the just-proved fact: the odd kernel restricted to the base circles is the restriction of a radial \(\mathbb H^3\) PD kernel with explicit strictly positive spherical density. For the even energy, \(\mu_c\) has total mass zero. In the even proof, for each \(1<b'\le b\), the bounded PD kernel \(\Delta W_{b'}\) contains the positive summand
\[
 \tfrac12[J(w)+J(z)],\qquad
 w=b'\sinh^2(d/2),\quad z=b'(1+\sinh^2(d/2))-1 .
\]
Here \(J\) is the radial \(\mathbb H^3\) kernel in that proof and has strictly positive spherical density at every \(\lambda>0\). Its even transfer obtains by lifting the same density on both actual signs at height magnitude \(\operatorname{arcosh}\sqrt{b'}\), and all remaining summands are PD by the even proof. For \(\mu_c\ne0\) this symmetrized measure is nonzero and supported on finitely many distinct actual circles; the strictness fact shows its \(\Delta W_{b'}\) energy is positive.

Strict negativity of the \(W_{b'}\) energy follows from the same inverse radial Bochner–Godement formula as used for the even kernel. In that formula the zero spectral atom contributes a nonnegative multiple of \(2\log\cosh(d/2)\), and other \(\phi\) terms are integrated as \((1-\phi)/\lambda_\Delta\) where \(\lambda_\Delta>0\) is the Laplacian eigenvalue. On zero-mass measures the \(W_{b'}\) energy is nonpositive. If it were zero, every nonnegative contribution to its negative would vanish, hence the \(\Delta W_{b'}\) energy would vanish too; its constant spherical term gives zero on a zero-mass measure. These exchanges also hold for the signed compact circle measures: \(1-\phi\ge0\), the inverse integral is bounded on the compact distance range, and total variations are finite. Integrating the strictly negative \(W_{b'}\) energy with \(2\,db'/b'\) therefore gives strictly negative \(\Psi_e\) energy if \(\mu_c\ne0\).

If the original signed circle densities are nonzero, at least one of the sum and difference measures is nonzero, since the distinct radii support disjoint base circles. This proves strict negativity in (5). In particular, taking any nonzero real vector of cosine amplitudes tests a fixed mode \(n\ge1\); the total mass is automatically zero and its energy is one positive scalar times that vector's \(\widehat K(n)\) form. Taking arbitrary constant amplitudes of total sum zero similarly proves strict negativity of the zero mode on its required subspace.

## 4. Final uniform perturbation box and one price

The finite matrices \(\widehat K(n)\) depend continuously on all the offsets at once by continuity of the actual Lorentz distance formula on the compact angular domain. Section 3 gives strict negativity at the symmetric reference for each \(0\le n<n_*\) on its specified subspace. Their finitely many strict margins therefore persist on a common open box, which we intersect with the high-mode box of §2 and with \(\delta<a/2\). Equation (1) protects every remaining Fourier mode on that box. Thus the whole residual \(K\) is CND for each selected tuple of offsets, with diagonal zero, and the centered real Gram construction gives a single map \(\Phi\) to a real Hilbert space having squared distances \(K\) on the entire union. The map \(X=(x,t_i)\mapsto (x,\Phi(X))\) preserves every ambient distance exactly, with neither physical rescaling nor moved base projections. Its image lies in one admitted \(\mathbb H^2\times\mathcal H\) geometry over the fixed field, so restriction of that one price realizes all continuum pair rows.

This proves genuinely asymmetric full circular rosters near the symmetric one, rather than independent estimates on sampled points. The box may shrink with radii or roster size. In particular it proves no uniform independent perturbation of all circles in a whole annulus, no third full sheet over the same base, and no cofinal realization of a fixed H³ ball.