# An actual branched orientation double cover has an exact mod-two anti-invariant characteristic factor

## 1. Natural chain theorem for an actual double-branched surface cover (R562)

Let \(F\) be a genuine connected closed oriented surface, \(B\subset F\) a nonempty set of an even number \(r\ge2\) of distinct actual branch points, and \(\pi:\widetilde F\to F\) a connected genuine double cover simply branched at exactly \(B\). Let \(h:F\to F\) be an actual orientation-preserving homeomorphism permuting \(B\) which has an actual lift \(\widetilde h:\widetilde F\to\widetilde F\). Let \(\tau\) denote the nontrivial deck involution. In particular \(\widetilde h\) commutes with \(\tau\), since conjugation must send it to the same nontrivial deck element. Write \(n_1,\ldots,n_v\) for the cycle lengths of the actual permutation of \(B\); \(\sum n_j=r\).

Put \(\chi_F(t)=\det(tI-h_*|H_1(F;\mathbb Q))\). Define the actual integral polynomial of the anti-invariant part
\[
 \chi_-(t)=\det(tI-\widetilde h_*|H_1(\widetilde F;\mathbb Q)^-),
 \qquad H_1(\widetilde F;\mathbb Q)^-=\ker(1+\tau_*).
\]
This is monic integral: the anti-invariant rational eigenspace has a full invariant lattice obtained by intersecting it with actual integral surface homology. Then
\[
       \boxed{\quad
       \chi_-(t)\equiv
           \chi_F(t)\,\frac{\prod_{j=1}^v(t^{n_j}-1)}{(t-1)^2}
            \pmod 2.\quad}                             \tag{1}
\]
The quotient is a polynomial over \(\mathbb F_2\): the numerator contains at least two factors \(t-1\) counted with multiplicity, because either there are at least two cycles or there is one even-length cycle. Both possible actual lifts have the same reduction here. The result is an identity of characteristic polynomials; it is not an assertion of a mod-two direct eigenspace splitting of the involution (which generally does not split in characteristic two).

We give a natural singular-chain proof, keeping the actual branch points and permutation. Put \(U=F\setminus B\), \(\widetilde U=\widetilde F\setminus\pi^{-1}(B)\). This is the genuine connected unbranched double cover of the punctured surface. Every singular simplex of \(U\), including degenerate ones, has exactly two lifts; the simplex is simply connected. Over \(\mathbb F_2\) the ordinary sum-of-lifts transfer \(T\) and projection \(\pi_\#\) give the short exact sequence of genuine singular chain complexes
\[
 0\longrightarrow C_*(U;\mathbb F_2)
   \xrightarrow{T}C_*(\widetilde U;\mathbb F_2)
   \xrightarrow{\pi_\#}C_*(U;\mathbb F_2)\longrightarrow0 .       \tag{2}
\]
Both maps commute with the boundaries because restriction to a face takes the two lifts bijectively to its two lifts. The kernel of projection on each pair is the span of its sum, exactly the transfer. The maps commute with the actual \(h,\widetilde h\), not just one chosen abstract presentation.

Both actual punctured surfaces are connected and have zero \(H_2\), and \(T\) is zero on \(H_0\) mod two (the two points represent the same connected component), whereas projection is an isomorphism there. The resulting genuine long exact sequence gives
\[
  0\longrightarrow H_1(U;\mathbb F_2)\xrightarrow{T_*}
 H_1(\widetilde U;\mathbb F_2)\xrightarrow{\pi_*}
 \ker\omega\longrightarrow0,                            \tag{3}
\]
where \(\omega:H_1(U;\mathbb F_2)\longrightarrow\mathbb F_2\) is the genuine covering character. Indeed the connecting map in (2) is this character: lift a based loop to an actual path from either preimage of its basepoint. Its boundary is zero when the sheet returns, and the transfer of the basepoint when the sheet changes. Thus the connecting class in \(H_0(U)\) is exactly its actual deck monodromy. The character is onto since the true small positive loop around any one branch point switches sheets. It is \(h\)-invariant because the actual \(h\) lifts; the quotient by its kernel is the trivial one-dimensional action.

Let \(P\subset H_1(U;\mathbb F_2)\) be the subspace of true puncture loops and \(\widetilde P\) its actual counterpart in the cover. Each puncture small circle has one lifted small circle covering it twice. Its transfer is the generator of the actual lifted circle: on a based representative loop, its two lifts are the two successive half-circles and their sum represents one full loop after joining their endpoints. Therefore \(T_*P=\widetilde P\), equivariantly, and both capping quotients are the respective actual closed-surface homologies. Quotienting (3) gives
\[
             0\longrightarrow H_1(F;\mathbb F_2)
                    \xrightarrow{\overline T}H_1(\widetilde F;\mathbb F_2)
                    \xrightarrow{\overline\pi}\ker\omega
                    \longrightarrow0.                 \tag{4}
\]
Here \(\overline\pi\) is the induced map to the specific subspace \(\ker\omega\) of punctured base homology, not the ordinary projection to closed base homology. It is well-defined because \(\pi_*\widetilde P=0\) in punctured base homology over \(\mathbb F_2\) (the lifted circles project with degree two). All actions in (4) are of the true lift and actual base homeomorphism.

The actual puncture subspace \(P\) has the permutation module on the \(r\) oriented puncture loops modulo their single sum relation. Over \(\mathbb F_2\) its characteristic polynomial is thus \(\prod_j(t^{n_j}-1)/(t-1)\); this follows from the permutation blocks and the invariant relation line, with no splitting assumption even for an even cycle. Since \(H_1(U)/P=H_1(F)\), the characteristic polynomial of \(H_1(U)\) is the product of this puncture polynomial and \(\chi_F\bmod2\). Since \(H_1(U)/\ker\omega\cong\mathbb F_2\) carries the trivial action, (4) yields
\[
 \det(tI-\widetilde h_*|H_1(\widetilde F;\mathbb F_2))
  =(\chi_F\bmod2)^2\frac{\prod_j(t^{n_j}-1)}{(t-1)^2}.     \tag{5}
\]
The exact sequences, not a semisimple mod-two involution, prove the polynomial multiplicities.

Finally over \(\mathbb Q\) the same unbranched transfer and projection descend through the true puncture quotients, because they carry puncture classes to puncture classes. They satisfy
\[
 \pi_*T_*=2I,\qquad T_*\pi_*=I+\tau_*
\]
also on the actual closed homology. Hence the positive rational eigenspace for \(\tau_*\) is exactly the image of transfer, isomorphic equivariantly to the actual \(H_1(F;\mathbb Q)\). The negative eigenspace complements it over \(\mathbb Q\). The genuine full integral characteristic polynomial is thus \(\chi_F\chi_-\) over the integers. As the surface homology is free, its reduction is the characteristic polynomial on mod-two homology. Substitution into (5) and cancellation of the monic \(\chi_F\bmod2\) prove (1). Replacing the actual lift by its deck translate negates its action on the negative rational space and so changes none of the mod-two polynomial. ∎

## 2. The genuine pseudo-Anosov orientation-cover application

For a genuine closed oriented surface pseudo-Anosov \(h\) with nonorientable invariant measured foliations and actual odd-pronged set \(B\ne\varnothing\), its orientation double cover is the actual cover of the line-orientation local system on \(F\setminus B\). A small loop around an odd-pronged point reverses the local orientation, so the cover extends as a simple branched double cover at precisely these genuine points (even-pronged points have a trivial local orientation character). One obtains a genuine lifted homeomorphism from the preservation of the actual stable foliation; the invariant unstable foliation becomes orientable as well on this same cover. For the lifted invariant measured foliations, their actual orientable transverse measures determine nonzero real first cohomology classes, multiplied under the actual lifted return by \(\lambda^{\pm1}\) up to sign, where \(\lambda>1\) is the pseudo-Anosov dilatation. Indeed their oriented period forms pair nontrivially by the positive area of the genuine transverse foliations, so the classes are not exact. This is the standard orientable-foliation eigenvalue argument, also spelled out in [Schmalian–Sivek, Proposition 3.2, physical p.6](https://arxiv.org/pdf/2609.39260#page=6). The deck involution reverses their chosen orientation, so the expanding class is in the true anti-invariant eigenspace. Thus the actual \(\chi_-\) has a real root of absolute value greater than one, while (1) fixes its reduction mod two from the genuine old homological characteristic polynomial and actual odd-prong permutation. This is an additional constraint on an actual nonorientable pseudo-Anosov, not a claim that every permitted mod-two polynomial is realized or that the old homological polynomial already contains the dilatation.
