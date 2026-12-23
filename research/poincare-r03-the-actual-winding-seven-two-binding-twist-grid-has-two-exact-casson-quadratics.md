# The actual winding-seven two-binding twist grid has two exact Casson quadratics

Keep the supplied simply connected genus-two winding-seven branch, its [actual marked open book](poincare-r03-the-actual-winding-seven-original-has-a-marked-genus-one-two-binding-open-book.md), its [actual two-binding link exterior](poincare-r03-the-actual-winding-seven-pure-rims-give-a-marked-hyperbolic-two-cusp-link-parent.md), and the [signed exchange mark](poincare-r03-the-actual-winding-seven-open-book-has-a-signed-hyperelliptic-framing-gate.md). As there, the actual framed linking matrix in the coherent page orientations is
\[
              \ell\begin{pmatrix}-1&1\\1&-1\end{pmatrix},\qquad \ell\in\{2,-2\},
\]
the actual exchange defect is \(k\), and the regular fibre at the retained \(A\)-torus after filling the actual \(\alpha_B\) is \(4\mu_A+\kappa_A\alpha_A\), with \(\kappa_A\) odd. Let \(r\in\{1,-1\}\) be the representative of \(\kappa_A\bmod4\), and \(n_0=(\kappa_A-r)/4\). On the two actual integral-homology-sphere lines in the transverse twist grid, parametrized by \(m=n_A\) and \(n_B=s_\epsilon-m\), where \(s_+=0,\ s_-=2/\ell\), the doubled Casson invariant is exactly
\[
 \boxed{\begin{aligned}
  \lambda_W(M^+_m)&=\ell\,m(m+k),\\
  \lambda_W(M^-_m)&=-\ell m^2+(2-\ell k)m-2n_0 .
 \end{aligned}}
\]
Thus the full fixed grid has at most four simply connected marked slope pairs. On the plus line there are exactly the supplied pair and its actual deck-exchange partner (one pair if \(k=0\)). A zero of the minus-line polynomial is only a necessary test. This is not a universal exclusion of the original winding-seven branch.

## 1. Use one actual filling exterior and its old character on both lines

Write \(W\) for the actual binding exterior and use its genuine oriented meridians \((\mu_A,\mu_B)\) as the integral homology basis. The old page boundary classes are \(\alpha_A=(-\ell,\ell)\) and \(\alpha_B=(\ell,-\ell)\). Here the time directions give positive meridians in the orientation obtained from the oriented page and positive time: in an oriented binding chart the boundary orientation of a page is the core orientation. Both genuine slope frames therefore have the same meridian-longitude sign convention. The real filling determinant is \(1-\ell(n_A+n_B)\), so \(\epsilon=\pm1\) gives precisely the two indicated lines.

First actually fill torus \(A\) along \(\mu_A+m\alpha_A\), leaving the same compact one-cusp manifold \(N_m\) on both lines. Its ordinary first homology is infinite cyclic, since the killed vector \((1-\ell m,\ell m)\) is primitive. Its primitive character on the old basis may be written
\[
                    d(m)=(-\ell m,1-\ell m).
\]
It is the same character up to sign on both lines. The true remaining meridian for \(M^\epsilon_m\) is \(\mu'_B=\mu_B+(s_\epsilon-m)\alpha_B\), of character value \(\epsilon\). The true page slope \(\alpha_B\) has character value \(-\ell\) and forms a basis with \(\mu'_B\). In the knot exterior \(N_m\subset M^\epsilon_m\) of the actual retained filling core at \(B\), the primitive zero-longitude is therefore the complementary vector \(\lambda'_B=\alpha_B+\ell\epsilon\mu'_B\), oriented compatibly with the real torus basis. Thus \(\alpha_B\) is actual signed integral surgery of coefficient \(-\ell\epsilon=\pm2\) on that core, and its closed output is the same \(Y_m=W(\mu_A+m\alpha_A,\alpha_B)\) for both lines. The normalized symmetric Alexander polynomial of the core, denoted \(\Delta_m\), is the same on both lines because the two required primitive characters of the same genuine exterior differ only by sign.

## 2. The actual two-variable torsion fixes the quadratic coefficient of \(\Delta_m''(1)\)

Use the old meridian variables \(X,Y\) of \(W\). The full abelian torsion has a Laurent polynomial representative \(P(X,Y)\) up to signs and monomials. One can see the needed polynomial and specialization directly from a finite actual spine with one vertex: collapse tetrahedra along a dual tree rooted on the boundary, and then a spanning tree of the one-skeleton. In the free abelian cellular chain complex, \(d_1\) is a row of deck monomials minus one. Its entries have greatest common divisor one in the Laurent ring, since the identities for deck words put both \(X-1\) and \(Y-1\) in their generated ideal. Euler characteristic zero makes \(d_2\) an \(a\)-by-\((a-1)\) matrix if there are \(a\) edges. Its signed maximal-minor vector is a rational multiple of the transpose of that row, since their product is zero and there is an acyclic specialization as below. The common multiplier is a Laurent polynomial by unique factorization and the gcd-one property; deleting any nonzero \(d_1\) slot gives exactly that torsion \(P\) up to the common sign and a deck unit. This calculation also specializes to any one-variable character for which one entry and one minor are nonzero.

Along the genuine page-time character \((1,1)\), the mapping-torus chain complex is the mapping cone of the page return map times \(t\) minus the identity. The torsion in this convention is \(\det(t\phi_*-I\mid H_1)/\det(t\phi_*-I\mid H_0)\): split the rational page chains into boundaries, homology and complementary lifts, and cancel the boundary and lift determinant factors in the mapping cone. The true rank-three page homology has eigenvalue one on its boundary line, and quotient the exact order-four matrix of the [actual capped return](poincare-r03-the-actual-winding-seven-pure-rim-handles-give-seifert-pieces-and-one-flat-torus-bundle.md), of characteristic polynomial \(t^2+1\). Thus the specialization is acyclic over \(\mathbb Q(t)\), and \(P(t,t)\doteq t^2+1\), where \(\doteq\) allows a Laurent unit \(\pm t^a\). Choose the overall sign so \(P(1,1)=\ell\). In particular, for some integer \(j\),
\[
                    P(e^x,e^x)/\ell=e^{jx}\cosh x .
\]

In the actual filling defining \(N_m\), a complementary core longitude on \(T_A\) is \(\alpha_A\) and has character value \(\ell\), independent of \(m\). Over \(\mathbb Q(t)\) this true filling torus has acyclic boundary, with torsion one up to units; its solid torus has torsion \((t^\ell-1)^{-1}\) by the single core one-cell. The required specialization of \(P\) is nonzero since its value at \(t=1\) is \(\ell\). The acyclic gluing sequence gives
\[
       \tau(N_m)\doteq P(t^{-\ell m},t^{1-\ell m})/(t^\ell-1).
\]
Here multiplicativity uses the actual torus attaching map and its old character, not a specialization at a formal independently chosen knot variable. The standard cyclic-chain torsion of an integral-homology-sphere knot exterior is its Alexander polynomial divided by \(t-1\), up to units: over the one-variable Laurent PID, the orders of the cyclic-cover modules are the normalized Alexander polynomial in degree one and \(t-1\) in degree zero (degree two has no torsion and its rank is zero by acyclicity). Splitting that cellular complex over the fraction field yields their quotient. Reversing the sign of the primitive knot character leaves the symmetric Alexander polynomial unchanged. It follows that, for the normalized \(\Delta_m\),
\[
 \Delta_m(e^x)=e^{c_m x}\,
 \frac{\sinh(x/2)}{\sinh(\ell x/2)}\,P(e^{-\ell mx},e^{(1-\ell m)x})
\]
for an appropriate real monomial exponent \(c_m\). The displayed quotient has value one at zero; this fixes its sign even for \(\ell=-2\). The linear exponent corrects only a Laurent unit or the half-integer shifts from writing hyperbolic sines.

Put \(L(x,y)=\log(P(e^x,e^y)/\ell)\) in a real neighborhood of the origin. Its second directional derivative in direction \((1,1)\) is one by the time specialization. The second derivative at zero of \(\log\Delta_m(e^x)\) is \(\Delta_m''(1)\): its first derivative is zero by symmetry and its value is one. The logarithm of the hyperbolic-sine ratio divided by its constant \(1/\ell\) contributes an \(m\)-independent constant; the correction \(c_m x\) contributes zero. The remaining contribution is the Hessian of \(L\) in direction \(d(m)=(0,1)-\ell m(1,1)\). Therefore \(\Delta_m''(1)\) is a polynomial of degree two in \(m\), with leading coefficient exactly \(\ell^2\). No symmetry is assumed for the two-variable representative before removing its unit in this computation.

## 3. The real intermediate Casson variation and exchange fix the remaining terms

The page filling on \(T_B\) kills \(\alpha_B=-\alpha_A\) in \(H_1(W)\). Consequently \(\alpha_A\) is null in \(H_1(W(\alpha_B))\). In the actual \(Y_0=W(\mu_A,\alpha_B)\), the core of the \(A\)-filling is a genuine null-homologous knot (its longitude \(\alpha_A\) is null already in its exterior). Thus \(Y_m\) is actual \(1/m\) surgery on this same core in its true zero framing. By [Lescop, Lemma 13.1, PDF p. 50](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=50), the doubled Walker–Casson invariant \(\lambda_W(Y_m)\) is affine in \(m\): the lens term for numerator one is zero and the remaining fixed factor is multiplied by \(m\). This includes zero by the genuine meridian filling. Apply the same surgery formula to the true \(-\ell\epsilon\) integral surgery of §1. Those lens terms are zero as well, since a lens space of order two is \(L(2,1)\) up to orientation and its Dedekind term is zero. With \(\lambda_W=2\lambda_{\rm Casson}\) on an integral homology sphere, the exact sign and coefficient are
\[
                  \lambda_W(M^\epsilon_m)
                   =\lambda_W(Y_m)+\frac{\Delta_m''(1)}{\ell\epsilon}.
\]
By §2 the leading quadratic coefficient is therefore \(\ell\epsilon\).

The actual orientation-preserving cusp exchange sends the filled pair \((m,s_\epsilon-m)\) to \((s_\epsilon-k-m,k+m)\), using the true slopes in the signed framing gate. Thus its Casson polynomial is symmetric under \(m\mapsto s_\epsilon-k-m\). On the plus line its value at \(m=0\) vanishes by original simple connectivity, giving the displayed \(\ell m(m+k)\); the second pair \(m=-k\) is genuinely simply connected because the actual exchange extends between the corresponding fillings. On the minus line the leading coefficient and symmetry force the linear coefficient to be \(\ell(s_--k)=2-\ell k\). Averaging the two polynomials recovers exactly \(\lambda_W(Y_m)\) by the signed surgery formula, so its slope is one. At \(m=n_0\), the true regular fibre \(4\mu_A+\kappa_A\alpha_A\) has distance one from \(\mu_A+m\alpha_A\) because \(\kappa_A-4m=r\). The actual Seifert filling therefore has base \(S^2(2,4)\), and with its true first homology \(\mathbb Z/2\) it is \(L(2,1)\) up to orientation, of Walker–Casson value zero. Hence \(\lambda_W(Y_m)=m-n_0\), proving the minus constant \(-2n_0\) and the two formulas. The argument only excludes other marked pairs in this one actual grid.
