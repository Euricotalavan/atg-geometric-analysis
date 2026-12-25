# The actual genus-three \(\Phi_6\Phi_{12}\) fibre has only two reduction-block patterns and an exchanged-block signature screen

Supply an actual connected once-bordered genus-three fibre of a knot in an oriented integral homology sphere, with actual monic Alexander polynomial \(D(t)=\Phi_6(t)\Phi_{12}(t)\). For **any supplied invariant essential nonperipheral multicurve**, every curve separates. For the nonzero handle summands of the actual cut fibre, the only possibilities are:

1. a fixed genus-one summand of characteristic \(\Phi_6\) and a fixed genus-two summand of characteristic \(\Phi_{12}\);
2. three genus-one pieces, one fixed with characteristic \(\Phi_6\), the other two exchanged. The return acting on either exchanged handle summand has characteristic \(\Phi_6\). The two upper-unit-circle \(\Phi_{12}\) roots have **opposite** signed half jumps of the genuine knot signature.

If in case 2 the actual old ambient is \(SU(2)\)-cyclic and this knot has infinitely many actual \(SU(2)\)-cyclic fillings, their unique finite marked slope limit has absolute value \(15\). This is a necessary screen conditional on the supplied reduction pattern, not a guarantee of reducibility, a periodicity test, or a realization claim.

## 1. Genuine symplectic cut blocks

Use the actual intersection form on \(H=H_1(F;\mathbb Q)\) and the genuine monodromy \(A\), permitting its inverse if the deck orientation is reversed. As in the [irreducible fibre register, §1](poincare-r03-an-actual-fibred-knot-with-irreducible-alexander-polynomial-and-nonzero-next-coefficient-has-no-reduction-multicurve.md#1-the-actual-fibre-and-all-possible-invariant-multicurves), the actual characteristic polynomial is the monic Alexander polynomial. Its factors are distinct, self-reciprocal and irreducible over \(\mathbb Q\), so
\[
             H=U_6\oplus U_{12},\qquad U_i=\ker\Phi_i(A),
\]
and any rational \(A\)-invariant subspace is the direct sum of a subset of these two simple summands. Indeed the coprime primary idempotents are rational polynomials in \(A\), and each restriction is an irreducible module. In the complex diagonalization, eigenlines of eigenvalues \(\gamma,\delta\) have zero symplectic pairing unless \(\gamma\delta=1\), by invariance of the form; the distinct self-reciprocal factors therefore give orthogonal summands. Each summand is nondegenerate by nondegeneracy on their full sum. It follows that a nonzero rational invariant subspace cannot be isotropic. A nonseparating reduction curve would generate, with the other curves of the genuine disjoint invariant multicurve, a nonzero invariant isotropic span, so none occurs.

Consequently the actual cut handle summands \(H_i\) form an orthogonal symplectic direct sum, as proved in the cited once-bordered argument. At least two have positive genus; the positive genera sum to three. If their genera are \(1,2\), the monodromy must fix each, and their characteristic factors must be \(\Phi_6,\Phi_{12}\), respectively. If there are three genus-one pieces and they are all fixed, the characteristic polynomial would split into three quadratic polynomials, impossible. If they form a 3-cycle, the trace would be zero, whereas the trace is \(1\) from \(\Phi_6\Phi_{12}=t^6-t^5+t^3-t+1\). Thus there is precisely one fixed genus-one summand, with characteristic \(\Phi_6\), and one exchanged pair with characteristic \(\Phi_{12}\). On the exchanged pair write \(A(x,y)=(Qy,Px)\) using the actual symplectic inter-bank maps. The characteristic polynomial of the pair is \(\det(t^2 I-QP)\) (block elimination over \(\mathbb Q(t)\)). Since \(\Phi_{12}(t)=t^4-t^2+1\), the genuine return \(QP\) has characteristic \(s^2-s+1=\Phi_6(s)\).

## 2. Exact relative signs of the real Hermitian crossing

Here the Seifert form and monodromy must use the same actual fibre coordinates. Choose an oriented homology basis \(e_i\) of \(F\), and set \(V_{ij}=\operatorname{lk}(e_i,(e_j)_+)\) in the actual homology sphere. On the product cut exterior identify a cycle with its vector of linking numbers against the genuine \(e_i\). The positive and negative face matrices are respectively \(V,V^{\mathsf T}\): the negative statement follows by pushing the other cycle positively and using symmetry of linking. This linking map is a rational isomorphism: it is Alexander duality for the complement of \(F\) in the actual homology sphere, and the complement retracts up to the boundary collar onto the cut exterior. The two face inclusions are isomorphisms in the genuine bundle cut. Thus the actual monodromy on the same \(e_i\), or its inverse depending on suspension convention, is \(A=V^{-1}V^{\mathsf T}\). Because the invariant-cut conclusion and the exchanged pattern are unchanged by inverse, use that convention. The skew matrix \(J=V-V^{\mathsf T}\) is the actual intersection form up to the common orientation sign (the difference of push-off links is the signed intersection). In particular \(V(I-A)=J\), and \(J\) is both preserved by \(A\) and block orthogonal on the true cut handle decomposition.

For an actual simple unit eigenvalue \(\lambda\ne1\), let \(Az=\lambda z\) and set \(c(z)=-i\,z^*Jz\), which is nonzero real: the reciprocal eigenline is spanned by \(\bar z\) and pairs nontrivially with \(z\). For \(\omega=e^{i\theta}\), the Levine–Tristram Hermitian matrix \(B_\omega=(1-\omega)V+(1-\bar\omega)V^{\mathsf T}\) gives
\[
   z^*B_\omega z
       = i\,c(z)\frac{(1-\bar\omega)(\lambda-\omega)}{1-\lambda}.
\]
The \(\theta\)-derivative at \(\omega=\lambda\) is \(-c(z)\). Distinct unit eigenlines are \(J\)-orthogonal in the sesquilinear pairing (apply \(A\)-invariance and \(\bar\lambda\delta\ne1\)); since \(V=J(I-A)^{-1}\), the same holds for \(B_\omega\). Thus the displayed scalar determines the exact signed half jump \(-\operatorname{sgn}c(z)\) in this convention. A global opposite signature convention reverses all signs and does not affect the assertion.

Now choose \(u\) in the \(\beta=e^{\pi i/3}\) eigenline of \(QP\) on the first exchanged piece, and put \(\lambda=e^{\pi i/6}\). The two \(A\)-eigenvectors
\[
                   z_\pm=(u,\ \pm\lambda^{-1}Pu)
\]
have eigenvalues \(\pm\lambda\), respectively. Their \(c\)-values are equal, since the true blocks are symplectically orthogonal, \(P\) preserves their forms and \(|\lambda|=1\) (both equal twice the first-block value). The upper \(\Phi_{12}\) roots are \(\lambda\) and \(-\bar\lambda=\overline{-\lambda}\). Complex conjugation negates \(c\), so the jumps of these two roots are opposite. This is an actual Seifert-form calculation, not a choice of arbitrary independent jump signs or an identification of the cut with a cable.

Finally the genuine infinitude hypotheses of the [actual small-genus limit table, §2](poincare-r03-an-actual-positive-genus-at-most-three-knot-over-an-su2-cyclic-homology-sphere-has-only-integral-cyclic-accumulation-limits.md#2-exact-jump-arithmetic-at-the-actual-limit) give the marked limit formula with numerator \(4(\Delta''(1)/2)=20\). The relevant weights \(1-2u_i\) at \((1/12,1/6,5/12)\) are \((5/6,4/6,1/6)\); writing the first jump \(a=\pm1\) and the middle jump \(b=\pm1\), the last jump is \(-a\). Their weighted sum is \(2(a+b)/3\). It must be nonzero for an actual finite limit, hence has absolute value \(4/3\), and the actual limit has absolute value \(15\).
