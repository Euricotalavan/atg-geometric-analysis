# Concurrent page rays: a small-scale non-affine Lorentz cut obstruction

Consider a balanced \(2+2+2+2\) Euclidean-book table. Normalize physical lengths by a scale \(\varepsilon\to0\). In the common raw chart of the four open pages, suppose the two marks on page \(i\) have limiting positions
\[
 O+t_i e_i,\qquad O+s_i e_i,\qquad 0<t_i<s_i,\qquad |e_i|=1,
\]
where all four rays share a point \(O\) and \(t_i s_i=p>0\) is independent of \(i\). The common point need not lie on the spine. Choose spine coordinates, with the raw chart above the horizontal spine, and write \(e_i=(\cos\theta_i,\sin\theta_i)\) with representatives ordered \(\theta_1<\theta_2<\theta_3<\theta_4\). Assume \(\theta_4-\theta_1<\pi/2\) and \(\cos(\sum_i\theta_i)\ne0\). Then no 27-wire hyperbolic match is possible for all sufficiently small members of this convergent family. The limiting shape conditions do not need to be exact at a finite member; the proof uses current affine circuits before taking limits. The scale can be genuinely non-thin.

## Exact leading coefficient of a four-by-four crossed cut

Let \(P_i,Q_j\in\mathbb R^2\), \(i,j=1,\dots,4\), be the current bounded normalized positions of a folded bank cut, the second bank already reflected into the opposite half-plane. Each bank affinely spans the plane in the limit. Reorder so the first three positions are noncollinear in each bank. Let \(A_P\) be the \(4\)-by-\(3\) matrix with rows \((1,P_i^T)\), and define the oriented cofactor vector by \(\lambda_i=(-1)^i\det A_P[\widehat i]\) (delete row i). Define \(A_Q,\mu\) analogously. Their affine moments vanish by expansion of a determinant with a repeated column. Define
\[
 U=\sum_i\lambda_i P_iP_i^T,\qquad
 V=\sum_j\mu_j Q_jQ_j^T .
\]
Both are unchanged by translations of their own banks.

Let \(M_{ij}=\cosh(\varepsilon|P_i-Q_j|)\) and remove the positive row/column factors
\(\exp(\varepsilon^2|P_i|^2/2),\ \exp(\varepsilon^2|Q_j|^2/2)\), obtaining \(K\). With \(D_{ij}=|P_i-Q_j|^2\), uniformly on bounded positions the Taylor expansion is
\[
 K_{ij}=1-\varepsilon^2 P_i\cdot Q_j+
       \varepsilon^4\left[\tfrac12(P_i\cdot Q_j)^2-D_{ij}^2/12\right]
       +O(\varepsilon^6).
\]
This follows from \(\log\cosh\sqrt z=z/2-z^2/12+O(z^3)\). Contract the fourth-order term with \(\lambda^T,\mu\): the affine moments eliminate all \(D_{ij}^2\) terms except \(2|P_i|^2|Q_j|^2+4(P_i\cdot Q_j)^2\). Hence
\[
 \lambda^T K\mu
   =\frac{\varepsilon^4}{6}
        \big(\operatorname{tr}(UV)-\operatorname{tr}(U)\operatorname{tr}(V)\big)
        +O(\varepsilon^6).
\tag{1}
\]

For explicit orientation, keep the first three rows and columns and replace the last row/column by those cofactor combinations. These changes multiply the determinant by
\(\lambda_4\mu_4=\det A_P[1,2,3]\det A_Q[1,2,3]\).
The upper \(3\)-by-\(3\) block is
\[
 A_P[1,2,3]\operatorname{diag}(1,-\varepsilon^2,-\varepsilon^2)
             A_Q[1,2,3]^T+O(\varepsilon^4);
\]
it has determinant \(\varepsilon^4\lambda_4\mu_4(1+O(\varepsilon^2))\) and inverse \(O(\varepsilon^{-2})\), because the first-three affine determinants stay bounded away from zero. The two off-diagonal blocks incident to a circuit combination are \(O(\varepsilon^4)\), so their Schur correction is \(O(\varepsilon^6)\). The explicit orientation factors cancel. Restoring the positive removed scales, which are \(1+O(\varepsilon^2)\), gives the signed formula
\[
 \det M
 =\frac{\varepsilon^8}{6}
     \big(\operatorname{tr}(UV)-\operatorname{tr}(U)\operatorname{tr}(V)\big)
      +O(\varepsilon^{10}).
\tag{2}
\]
Thus a nonzero limiting coefficient excludes a fully retained cut, by the Lorentz rank-three bound in H².

## Compute the circuit sign at a concurrent-ray limit

For a raw two-page bank \((i,j)\), \(i<j\), order the two marks of each page by their radii before concatenating the pages. Translate to \(O=0\). An affine circuit with page sums \(1,-1\) has weights
\[
 \frac{(s_i,-t_i)}{s_i-t_i},\qquad
 -\frac{(s_j,-t_j)}{s_j-t_j}.
\]
Its covariance is \(p(-e_ie_i^T+e_je_j^T)\). The row cofactor circuit in (2) is this circuit multiplied by
\[
 L_{ij}=(s_i-t_i)(s_j-t_j)\det(e_i,e_j)>0 .
\]
For example the first cofactor is \(s_i(s_j-t_j)\det(e_i,e_j)\), as follows by subtracting the first row of its three-row minor from the other two. The reflected bank \((k,l)\) has the reflected dyads and has multiplier \(-L_{kl}\), since reflection reverses orientation. Its translation after reflection does not change covariance. Both circuit covariances have trace zero.

Let \(f_{ij}=\sin^2(\theta_i+\theta_j)\), the squared sine of the angle between \(e_i\) and the reflected \(e_j\). For the ordered cut \(ij\mid kl\), formula (2) now has limiting coefficient
\[
 \frac{p^2 L_{ij}L_{kl}}6
          \big(f_{ik}-f_{il}-f_{jk}+f_{jl}\big).
\tag{3}
\]
Indeed the trace pairing of two unit dyads is the squared cosine, and the alternating four-term sum converts the squared cosines to minus the squared sines, canceling the reflected-bank orientation sign.

Define the three opposite-pair sums \(S_{ij\mid kl}=f_{ij}+f_{kl}\). The finite differences in (3) over the three whole-page cuts are the three pairwise differences of these sums. If \(g_\nu=\theta_{\nu+1}-\theta_\nu>0\), then the absolute differences of the two angle sums in these opposite pairs, in order \(12\mid34,13\mid24,14\mid23\), are
\[
 g_1+2g_2+g_3,\qquad g_1+g_3,\qquad |g_1-g_3|.
\]
They are strictly ordered, all in \([0,\pi)\) by the angular width guard. Using
\(\sin^2 A+\sin^2 B=1-\cos(A+B)\cos(A-B)\), the \(S\)'s are pairwise distinct since \(\cos(\sum_i\theta_i)\ne0\). All three whole-page cut determinants therefore have nonzero leading coefficient. Every possible single omission leaves at least one of those cuts fully retained (put both its endpoints in one bank), so none is compatible.

## A book control passing all six local planar incidence checks

Take spine y=0 and \(O=(0,-1)\); choose ray vectors \((1,m)\) for \(m=1,2,3,4\). Measured in horizontal parameters, choose the inner positions
\[
 11/10,\quad 3/5,\quad 3/8,\quad 4/15
\]
in that order, and the outer position \(10/[(1+m^2)\,\text{inner}]\) on each ray. All marks are in their open pages, and the products of unit-ray radii are exactly \(10\). The angular width is less than \(\pi/2\), and the real part of \(\prod_{m=1}^4(1+\mathrm i m)=-10-40\mathrm i\) shows \(\cos(\sum\theta_i)\ne0\).

For a pair \(m_i>m_j\), unfolding the j page reflects its support line to \(y=1-m_j x\), whereas the i support is \(y=-1+m_i x\). Their intersection has \(x=2/(m_i+m_j)\). This is strictly inside the i segment, by the displayed endpoints, and strictly outside the j segment (it lies before j's raw spine crossing). The nearer j vertex is consequently strictly inside the triangle formed by its mate and the two i vertices. Thus every one of the six unfolded two-page quartets has a strict interior vertex, passing the local planar convexity exclusion test. Nevertheless the three cut determinants are nonzero for sufficiently small physical dilations. No hyperbolic realization of the remaining local data, and no unrestricted four-page capacity bound, is asserted.

## Generic normalized shapes and mask-dependent polynomial walls

For arbitrary raw normalized four-double coordinates, there are three whole-page balanced cuts. For each cut define the coefficient \(W=(\operatorname{tr}UV-\operatorname{tr}U\operatorname{tr}V)/6\) by the reflected-bank affine cofactors above. It is a polynomial in the sixteen real position coordinates. Formula (2) holds uniformly even on compact sets containing affine-rank-degenerate banks: the coefficients in the Taylor series in \(\varepsilon\) are polynomials in the position variables, the coefficients below order eight vanish on the open set of full-affine-rank banks, and the order-eight coefficient equals \(W\) there. These polynomial identities therefore hold everywhere; the analytic entry series gives the uniform remainder on bounded sets. In particular this extension makes no choice of noncollinear triple at a degenerate limit.

The concurrent control makes all three cut coefficients nonzero simultaneously, so their product is not the zero polynomial. Its nonzero set is open and dense in the ordinary normalized open-page position space. Every shape in this set, and every convergent normalized sequence with this limiting shape, rules out every 27 mask at sufficiently small physical scale. Conversely a normalized limit of a shrinking 27 sequence must lie on the union of the three explicit polynomial zero sets. More precisely, after a fixed-mask subsequence, an omission inside a page leaves all three cuts fully retained and forces all three coefficients to vanish. An omission between pages forces at least the coefficient of the unique whole-page partition putting both those pages in one bank to vanish. These are finite leading-order necessary conditions on normalized shape, not a claim of feasibility on the algebraic walls or a global capacity bound.

The density statement also holds if normalization fixes a common positive homogeneous length (for example, book diameter one). Each (W) is homogeneous of degree eight in the position coordinates, so a relatively open set of zeros on such a normalization would generate an open conical set of zeros in the unconstrained chart. This observation does not assert density in an additional constrained subvariety of book shapes.

### Direct nonzero test from raw planar incidence

For a cut, suppose each bank's four raw planar positions consist of a nondegenerate triangle and one point \(z\) in its strict interior. This hypothesis is on the two **same-side raw charts**, not on the two-page physical unfoldings. Orient an affine circuit to have positive weights \(w_i\) on the triangle vertices \(v_i\), with \(\sum_i w_i=1\), and weight \(-1\) on \(z=\sum_i w_i v_i\). Its covariance equals \(\sum_i w_i(v_i-z)(v_i-z)^T\) and is positive definite because the vertices span the plane and all weights are positive. The oriented cofactor convention can change its nonzero scalar, but not definiteness up to sign. Reflection of the second bank preserves this property. The two-by-two identity
\[
 6 W=-\operatorname{tr}\big(U\operatorname{adj}V\big)
\]
now gives \(W\ne0\): changing the signs of \(U,V\) as needed makes both positive definite, as is \(\operatorname{adj}V\), and the trace of their product is strictly positive. Thus this strict raw-incidence condition excludes the cut at small scale independently of any concurrent-ray assumptions, whenever all its crossing wires are required to match. It does not use or imply the separate physical unfolding incidences.


### An all-scale finiteness consequence for a fixed shape

Fix the normalized raw book marks, and vary only their common physical dilation \(r>0\). For a whole-page cut write \(d_{ij}=|P_i-Q_j|\). Its exact determinant is the even exponential polynomial
\[
 F(r)=\frac1{16}\sum_{\pi\in S_4}\operatorname{sgn}(\pi)
          \sum_{\sigma\in\{-1,1\}^4}
                \exp\!\left(r\sum_{i=1}^4\sigma_i d_{i,\pi(i)}\right).
\]
After collecting equal frequencies and removing zero coefficients, there are at most \(4!\,2^4=384\) frequencies. A nonzero sum of \(N\) real exponentials of distinct frequencies has at most \(N-1\) real zeros counted with multiplicity: divide by the exponential of the least frequency, differentiate to remove the constant term, and induct using Rolle's theorem, including multiplicities. The argument can be applied to any finite list of zeros, so does not assume their finiteness beforehand.

If \(W\ne0\), \(F\) is nonzero and vanishes to order exactly eight at zero. In fact a non-identically-zero \(F\) still vanishes to order at least eight when \(W=0\). Because \(F\) is even, it has at most \(\lfloor(383-8)/2\rfloor=187\) positive zeros counted with multiplicity. In particular for a shape on which all three leading coefficients are nonzero, even allowing the omission mask to change with scale, at most 561 positive dilation factors pass a necessary whole-page cut determinant test. An omission in a page requires a common zero of all three determinants; an omission between pages requires a zero of its routed cut. No sufficiency is asserted at any exceptional scale.

For completeness, at each fixed physical scale \(r>0\), each exact determinant is real analytic in all sixteen raw position variables, including arbitrarily small same-page gaps, by the entire series in squared distances. None of the three determinants vanishes identically on the unconstrained raw open-page shape space: apply a sufficiently small dilation to the rational concurrent witness. Hence their product is also nonzero as an analytic function, and its nonzero set is open dense on that full chart. This fixed-scale statement is for the full chart, not an extra normalization or constrained incidence stratum; the small-scale polynomial density statement above has its own homogeneous normalization argument.


A useful alternative that avoids computing \(W\): if a cut has a unique permutation maximizing \(\sum_i d_{i,\pi(i)}\), its largest exponential frequency has coefficient \(\operatorname{sgn}(\pi)/16\). All crossing distances are strictly positive in the open-page setting, so a negative sign in \(\sigma\) cannot produce that maximum. Thus \(F\) is nonzero and the same 187 bound applies, even if this shape lies on the leading polynomial wall.
