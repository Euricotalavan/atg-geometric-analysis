# An actual strong positive knot involution over an integral homology sphere doubles the rational Alexander module

**R568 — actual arbitrary integral homology-sphere version of Hartley–Kawauchi.** Let \(K\) be an actual smooth knot in a closed oriented integral homology sphere \(Y\), with a supplied smooth orientation-reversing involution preserving its actual core and acting freely on that core. Write \(\Lambda_{\mathbb Q}=\mathbb Q[t^{\pm1}]\) and let \(H=H_1(\widetilde E;\mathbb Q)\) be the rational Alexander module of the genuine infinite cyclic exterior cover. Then
\[
                   H\cong P\oplus P
               \quad\text{as }\Lambda_{\mathbb Q}\text{-modules}
\]
for a finite torsion \(\Lambda_{\mathbb Q}\)-module \(P\); in particular every primary elementary divisor of \(H\) occurs with even multiplicity. The actual normalized symmetrized Alexander polynomial is the square of an integral symmetric Laurent polynomial with value one at \(t=1\). Hence its nonzero breadth is divisible by four. If the actual knot has Seifert genus at most one, its **integral** Alexander module is zero; its genuine full cyclic branched caps of every positive degree are integral homology spheres.

For the known-sphere case the rational double and reciprocal-square theorem is classical, [Hartley–Kawauchi, *Polynomials of Amphicheiral Knots*, Math. Ann. 243 (1979), pp.63–70, Theorem (2) and proof on p.67](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0243/PPN235181684_0243.pdf#page=70). Here we use its alternating Blanchfield mechanism in the actual arbitrary integral homology-sphere setting with genuine preferred marks and spell out the necessary manifold pairing and integral conclusion; we do not apply a known-sphere classification to the arbitrary source or assert occurrence of such an action.

## 1. Genuine cyclic action and the actual manifold Blanchfield pairing

By the [actual smooth action theorem](poincare-r03-a-genuine-smooth-isolated-negative-knot-involution-has-automatic-peripheral-signs-and-smooth-double-branch-lifts.md), choose the genuine invariant preferred tube \(S^1_\theta\times D^2_z\) in which
\[
                 \tau(\theta,z)=(f(\theta),a(\theta)\overline z),
\]
where \(f\) is orientation preserving and \(a\) has winding zero, since the actual meridian and longitude have signs \((-,+)\). The ordinary Lefschetz number of the supplied orientation reversal on the actual \(Y\) is two, so there is a genuine fixed point outside the core (which is free), and consequently outside a small invariant tube. At this point the induced exterior map preserves the kernel of the meridional degree while negating the degree. It has an actual lift to the genuine infinite cyclic exterior cover fixing a chosen preimage of this point. The square of the lift is an actual deck element fixing a point, hence identity. The corresponding involution \(U:H\to H\) has the true deck relation
\[
                         U(tx)=t^{-1}U(x),\qquad U^2=1.
\]
This supplies anti-semilinearity on the actual Laurent module, not just on an abstract group of the same Alexander order.

Take the genuine preferred-zero filling \(Z=E(\lambda)\). Its first homology is \(\mathbb Z\) with the actual meridional degree, and the infinite cyclic cover of the new solid torus is \(D^2\times\mathbb R\). Its actual common boundary with the lifted exterior is \(S^1\times\mathbb R\), where the circle is a lift of the true preferred longitude. This longitude is zero in the first homology of the actual infinite cyclic exterior, because a genuine connected Seifert surface with that one peripheral boundary lifts (its interior loops have meridional degree zero). In Mayer–Vietoris the new solid torus and common boundary are both connected, the solid torus cover has zero first homology, and the latter circle image in the exterior cover is zero. Thus the genuine inclusion gives an actual \(\Lambda_{\mathbb Q}\)-isomorphism \(H_1(\widetilde E;\mathbb Q)\cong H_1(\widetilde Z;\mathbb Q)\). This uses the true zero framing, not an arbitrary level-framed filling.

The actual exterior involution extends over this genuine cap as an orientation-reversing map, since its boundary map preserves the filling slope; explicitly the cap interchanges the old angular meridian and longitude. Its boundary action in the new disk and circle angular coordinates is
\[
                       (\theta,\zeta)\longmapsto
                            (f(\theta),a(\theta)\overline\zeta).
\]
Extend \(f\) to a disk homeomorphism \(F\) preserving orientation and extend the winding-zero \(a\) to a disk-valued circle map \(A:D^2\to S^1\); for the latter use its real angular lift and radially interpolate to a constant. The cap homeomorphism \((u,w)\mapsto(F(u),A(u)\overline w)\) realizes exactly the genuine boundary action and reverses orientation. The extension need not be chosen involutive on the new solid torus, because its action on \(H_1(\widetilde Z;\mathbb Q)\) is already the specified involution by the actual inclusion isomorphism. Indeed choose the lift to \(\widetilde Z\) fixing the same true preimage of the exterior fixed point; its restriction to the exterior cover is the precise lift above, so its induced map on the whole module is \(U\). The extension still negates the true meridional degree.

Put \(\mathbb F=\mathbb Q(t)\), the fraction field of \(\Lambda_{\mathbb Q}\). The actual \(H\) is a finitely generated torsion Laurent module by the integral Seifert presentation with determinant nonzero at \(t=1\). On the true closed oriented \(Z\) the \(\mathbb F\)-homology vanishes: \(H_0=0\) since the primitive meridional local system is nontrivial over this field, \(H_1=0\) by torsion and the inclusion identification, and \(H_2,H_3=0\) by closed Poincaré duality with the involution \(t\mapsto t^{-1}\). Therefore its genuine Blanchfield pairing is the nondegenerate hermitian pairing
\[
 \mathcal B:H\times H\longrightarrow
                            \mathbb F/\Lambda_{\mathbb Q}.
\]
For exact source and hypotheses, [Powell, *Twisted Blanchfield pairings and symmetric chain complexes*, Theorem 1.2 and its closed-manifold remark, arXiv physical pp.2–3](https://arxiv.org/pdf/1605.06800#page=2) gives this pairing on the actual closed oriented manifold, with the unitary meridional representation into \(\Lambda_{\mathbb Q}\), and with empty boundary pieces. Its nonsingularity condition is automatic here: \(\Lambda_{\mathbb Q}\) is a PID, and \(\mathbb F/\Lambda_{\mathbb Q}\) is divisible hence injective. The actual usual homological definition is the composition of inverse Poincaré duality, inverse Bockstein of \(0\to\Lambda_{\mathbb Q}\to\mathbb F\to\mathbb F/\Lambda_{\mathbb Q}\to0\), and evaluation, as also written in [Friedl–Powell, *A calculation of Blanchfield pairings of 3-manifolds and knots*, §2.4, physical pp.7–8](https://arxiv.org/pdf/1512.04603#page=7). The Bockstein is invertible here by the actual field homology vanishing. Thus no identification of \(Y\) as a known sphere is needed for the form.

Use the convention that the first variable of \(\mathcal B\) is linear and the second is conjugate-linear, with the involution \(\overline t=t^{-1}\). Its defining maps are natural under the actual extended homeomorphism, with a sign from the inverse Poincaré map (the actual fundamental class is reversed) and coefficient conjugation from the reversed meridional degree. Consequently the exact marked symmetry identity is
\[
               \mathcal B(Ux,Uy)=-\overline{\mathcal B(x,y)}.
\]
Equivalently this sign can be read directly in the equivariant linking definition: lift the actual map to the infinite cyclic cover, take the actual rational torsion bounding chain, reverse its oriented intersection numbers and replace each deck exponent by its negative. Changing the lift by a common deck translate does not alter a Blanchfield pairing, so this is the same true identity in the chosen marked lift. The hermitian identity is \(\mathcal B(y,x)=\overline{\mathcal B(x,y)}\).

## 2. The actual alternating torsion pairing and its elementary divisors

Define
\[
                              C(x,y)=\mathcal B(x,Uy).
\]
The anti-semilinearity of \(U\) makes \(C\) bilinear over \(\Lambda_{\mathbb Q}\), since the conjugation in the second variable of \(\mathcal B\) is canceled. Nonsingularity follows from that of \(\mathcal B\) and the actual bijective \(U\). Moreover
\[
  C(y,x)=\mathcal B(y,Ux)
     =\overline{\mathcal B(Ux,y)}
     =-\mathcal B(x,Uy)=-C(x,y),
\]
by \(U^2=1\) and the precise anti-conjugate sign. Since \(\mathbb F/\Lambda_{\mathbb Q}\) is a rational vector space, \(C(x,x)=0\) for every actual module element. This is an alternating perfect torsion pairing with values in the quotient field modulo the actual rational Laurent ring.

For completeness, over the PID \(\Lambda_{\mathbb Q}\) a torsion module with such a pairing is a direct double by the following explicit induction. Distinct prime-primary summands are orthogonal: a value pairing them is annihilated by two coprime prime powers and hence zero by Bézout. The restriction to each primary summand is nonsingular. Fix a primary module \(M_p\) and choose an element \(x\) of largest order \(p^k\), where \(p\) is an irreducible Laurent polynomial, and “order” means the generator of its annihilator ideal. The functional \(C(x,-)\) has exactly the same annihilator \(p^k\) by perfectness. Hence for some \(y\) its value \(C(x,y)\) has exact order \(p^k\): if all values were killed by \(p^{k-1}\), so would be the functional. That \(y\) also has order \(p^k\) by the maximality and bilinearity. Its span with \(x\) is a direct sum of two copies of \(\Lambda_{\mathbb Q}/(p^k)\), since pairing a relation \(a x+b y=0\) with \(x,y\) forces both coefficients divisible by \(p^k\). The value \(C(x,y)\) generates the \(p^k\)-torsion of \(\mathbb F/\Lambda_{\mathbb Q}\), which is the cyclic group \(p^{-k}\Lambda_{\mathbb Q}/\Lambda_{\mathbb Q}\) as Laurent module. Every other module element can therefore have multiples of \(x,y\) subtracted to make its two pairings with them zero. The two-copy span splits off orthogonally, has trivial intersection with its complement by its nondegenerate two-by-two alternating matrix, and the orthogonal complement again has a perfect alternating pairing. The primary module's finite composition length decreases. Repeating this gives an orthogonal sum of such paired elementary divisors. This proves every elementary-divisor multiplicity is even, hence \(H=P\oplus P\).

## 3. Integral Alexander normalization and the genus-one actual branch

Let \(D(t)\in\mathbb Z[t]\) be a representative of the actual integral Alexander polynomial with nonzero constant coefficient (remove the monomial unit from the genuine integral Seifert determinant), and \(D(1)=1\). It is primitive in \(\mathbb Z[t]\) because its value at one is one. The preceding rational double shows that, after ignoring a rational leading factor and monomial Laurent unit, every irreducible factor has even multiplicity. Thus \(D(t)=cF(t)^2\) for a primitive integral polynomial \(F\) with nonzero constant coefficient and \(c\in\mathbb Q^\times\), by Gauss's lemma. Both integral primitive polynomials \(D,F^2\) have content one, so \(c=\pm1\); the value at one gives \(c=1,F(1)=\pm1\). Choose the sign \(F(1)=1\). If its degree is \(r\), reciprocity of the actual Alexander polynomial gives \(F(t)^2=(t^rF(t^{-1}))^2\), hence \(F(t)=t^rF(t^{-1})\) (the sign is fixed by evaluation at one). An odd-degree reciprocal integral polynomial has even value at one since its coefficients pair with no middle coefficient; thus \(r\) is even. The actual normalized symmetrization of \(D\) is therefore
\[
                    \Delta_K(t)=\bigl(t^{-r/2}F(t)\bigr)^2 ,
\]
with the stated integral symmetric Laurent square and breadth \(2r\) divisible by four.

The genuine genus bound on the Alexander breadth is at most twice the actual Seifert genus, by the actual square Seifert matrix of that genus. For genus at most one this is at most two, so the divisibility forces \(\Delta_K=1\). The **integral** Alexander module is consequently zero, not just rational zero: its genuine square integral Laurent Seifert presentation has unit determinant and is invertible by its adjugate. For every actual ordinary degree \(m>0\) exterior cover, its first homology is the actual cyclic module coinvariants under \(t^m-1\) plus the split integral summand generated by the genuine covered meridian. The actual full cyclic branch cap kills that summand, leaving zero since the whole integral module is zero. Actual closed orientable integral duality gives the asserted homology-sphere property in every degree.

In particular an actual supplied separating central genus-one level knot in the hypothetical residual, with a genuine negative core-free symmetry of the indicated type, has \(a=0\) in the [actual central symplectic Alexander register](poincare-r03-the-actual-separating-central-heegaard-knot-has-a-marked-symplectic-alexander-register.md). Its true determinant is one, so the nonunit-det Borsuk argument is not automatically a witness in that low-genus row. No recognition of the old residual, no existence of this symmetry, and no density at its actual numerator-one original cap is inferred. ∎
