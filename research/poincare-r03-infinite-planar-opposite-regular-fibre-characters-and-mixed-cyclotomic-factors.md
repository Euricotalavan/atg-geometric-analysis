# The infinite Seifert opposite gives exact regular-fibre characters and genuine Alexander factors

Use the genuine connected four-cuff planar rank-three chart of original least Heegaard genus three, with simply connected \(M=Z(m)\), selected true lens \(N_A=L(5,2)\) and infinite noncyclic actual opposite \(N_B\). The [actual three-hit theorem](poincare-r03-infinite-opposite-order-five-planar-cap-has-marked-two-three-seifert-filling.md) gives its actual Seifert structure over \(S^2(2,3,p)\) with \(p\ge6\). The genuine cap filling is \(N=Z(c)=N_A\#N_B\), with \(H_1(N)=C_5\oplus C_s\) cyclic, \(s=|H_1(N_B)|\), and the old meridian projecting to a generator on each genuine factor. In particular \(\gcd(5,s)=1\). Let \(\Delta_K\) be the actual Alexander polynomial of the old \(m\)-filling core, normalized symmetrically. Then it contains the marked torus-polynomial factor
\[
 D_{5,s}^{\rm sym}(t)
      = t^{-2(s-1)}\frac{(t^{5s}-1)(t-1)}{(t^5-1)(t^s-1)} .
\]
If \(6\mid p\), it also contains the extra factor \(\Phi_6(t)\Phi_{30}(t)\), up to a centering power of \(t\), so that \(\Phi_{30}\) has total multiplicity at least two. This uses no Floer L-space, fibredness, or left-orderability assumption on \(N_B\) or \(N\).

## 1. Actual finite cyclic covers and the fibre character

Write \(G=\pi_1(N_B)\), let \(h\) be its actual regular fibre, and let \(H_B=H_1(N_B)\). The chosen fibration has coherent fibre orientation, since both the total space and the base are orientable. Killing \(h\) gives the actual triangle base group. Abelianizing that group gives
\[
              H_B/\langle[h]\rangle=C_d,\qquad d=\gcd(p,6).
\]
Indeed the order-two and order-three generators abelianize to generators of the two factors of \(C_2\oplus C_3\), their sum is a generator of \(C_6\), and the order-\(p\) generator is the negative of that sum. Its \(p\)-relation gives \(C_d\). The original rational Euler number is nonzero by finite \(H_1(N_B)\), as in the [actual Euler determinant](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md), §1.

Let \(\chi\) be a character of the actual finite cyclic \(H_B\) and take its honest connected cyclic cover (the kernel of \(\chi\) in \(G\)). Over \(\mathbb C\), twisted homology for \(\chi\) identifies with the corresponding character summand of that cover's homology (or its inverse summand under the opposite convention; this does not change the ensuing dimensions). This follows at the cellular-chain level by extending scalars and taking the idempotents of the finite abelian deck action.

If \(\chi(h)\ne1\), use the actual fibre rotation of the oriented Seifert fibration. Its smooth locally free circle action is the usual rotation of the local fibre models, compatible with the attaching maps; at a regular basepoint the loop of one full rotation traverses the true regular fibre once. Lift the resulting isotopy on \(N_B\) to its actual cyclic cover, starting at the identity. At the end it is the deck transformation determined by \(h\), up to choice of the deck convention, because its path at a lifted regular basepoint lifts the actual fibre loop. It induces the identity on homology since the lift is an isotopy. On the \(\chi\)-summand the same deck transformation acts by the scalar \(\chi(h)\) (or its inverse), so that summand is zero. In particular \(H_1(N_B;\mathbb C_\chi)=0\).

If \(\chi(h)=1\), the character factors through \(C_d\). For its order \(f\mid d\), the covering of \(N_B\) is the genuine pullback along the connected finite orbifold cover of the base corresponding to that character. This is the fibre-degree-one Seifert cover: the subgroup contains the actual entire fibre subgroup; ordinarily away from the exceptional fibres this is just the pullback covering, and at a cone of order \(\alpha\) with generator image of order \(e\) the local quotient has cone order \(\alpha/e\) over each of \(f/e\) actual preimages. This is the standard local Seifert quotient chart for the actual cyclic subgroup. The rational Euler number of the pulled-back fibration is \(f\) times the original nonzero number, by base-degree naturality ([Neumann, Proposition 3.1](https://www.math.columbia.edu/department/neumann/preprints/neumann_lectures%20on%20seifert%20manifolds.pdf#page=24)).

The images of the three original cone generators have orders \(\gcd(f,2),\gcd(f,3),f\), respectively: they are the residues coming from the order-two, order-three and generator elements in the displayed abelian quotient. Hence the Euler characteristic of the **underlying closed surface** of the actual cover is, by the branch-index count,
\[
 2f-\sum_{e\ \mathrm{in\ this\ list}} f(1-1/e)
    = f\big(-1+1/\gcd(f,2)+1/\gcd(f,3)+1/f\big).
\]
This is \(2\) for \(f=1,2,3\), and \(0\) for \(f=6\). A Seifert circle fibration over an orientable base of underlying genus \(q\), with nonzero rational Euler number, has \(b_1=2q\): in the ordinary abelianized Seifert presentation the cone relations eliminate the cone variables rationally, and the Euler relation kills the fibre variable, leaving the \(2q\) surface generators. Thus the relevant cyclic total-space covers of orders 1, 2 and 3 have \(b_1=0\). The order-six base cover, when it exists, has \(b_1=2\). Its deck eigenspaces of character orders 1, 2, 3 are zero by the same lower-order covers and the ordinary semisimple character decomposition. Its two remaining primitive order-six eigenspaces are conjugate over \(\mathbb C\), hence each one-dimensional. In summary,
\[
 \dim H_1(N_B;\mathbb C_\chi)
   =\begin{cases}
       1,& 6\mid p\ \text{and }\chi\text{ has order }6
             \text{ through the base quotient},\\
       0,&\text{otherwise}.
     \end{cases}
\]
As \(H_B\) is cyclic, if \(6\mid p\) its order-six characters are exactly the ones described (the quotient to \(C_6\) is then the unique such cyclic quotient).

## 2. The genuine old meridian and all nontrivial specialization dimensions

Write \(n=5s\). In the actual old exterior lattice the slope \(c\) is \(\pm nm+\lambda\) after orienting its true longitude \(\lambda\), because \(\Delta(c,m)=1\) and the cap homology has order \(n\). For any nontrivial \(n\)-th root \(\zeta\), the old rank-one local system given by \(m\mapsto\zeta\) therefore extends over the true cap filled torus. The actual torus and the attached solid torus are acyclic for that system: the meridian direction in the torus acts nontrivially, and the actual attached solid-torus core represents \(m\) up to sign since \(m\) crosses its true filling meridian once. Thus actual filling Mayer–Vietoris identifies \(H_1(Z;\mathbb C_\zeta)\) with \(H_1(N;\mathbb C_\zeta)\).

The local system on the actual splitting sphere is trivial. Puncturing either cap does not change its \(H_1\) with these coefficients. For \(N_A\), that group is always zero, by the actual universal finite lens cover and its character decomposition as in the [both-lens calculation](poincare-r03-both-lens-planar-cap-parity-and-genuine-mixed-cyclotomic-factor.md), §2. The sphere exact sequence injects the sum of the two punctured cap \(H_1\)'s into \(H_1(N;\mathbb C_\zeta)\), with cokernel the kernel of the actual \(H_0\) map from the sphere to the two sides. This kernel is one-dimensional exactly when the system is nontrivial on *both* factors. Denote this mixed case by \(I_{\rm mix}(\zeta)=1\), with \(I_{\rm mix}=0\) otherwise. Combining with §1 gives the exact formula at any nontrivial \(n\)-th root:
\[
 \dim H_1(Z;\mathbb C_\zeta)
    = I_{\rm mix}(\zeta)
      + \mathbf 1_{\{6\mid p,\ \operatorname{ord}(\zeta)\in\{6,30\}\}} .
\]
Here the CRT interpretation uses the actual projected generators and \(\gcd(5,s)=1\): restriction to the opposite cap has order six precisely when \(\operatorname{ord}(\zeta)=6\) or \(30\), and \(30\) is mixed while \(6\) is pure.

Finally, for \(\zeta\ne1\) this homology dimension is the specialization dimension of the actual infinite cyclic Alexander module; the extra universal-coefficient \(\operatorname{Tor}_1\) term from \(H_0\) vanishes since \(t-1\) is a unit at \(\zeta\). All mixed roots therefore divide the actual Alexander polynomial, yielding \(D_{5,s}^{\rm sym}\) by the same distinct-root and monic division argument as in the both-lens proof. If \(6\mid p\), the primitive sixth roots are additional roots and at each primitive thirtieth root specialization has dimension two. The latter means at least two invariant factors have a vanishing linear factor, hence algebraic multiplicity at least two; it does not assert exact multiplicity. Monic integral division gives the stated extra \(\Phi_6\Phi_{30}\), with the centered normalization understood. No conclusion about roots at \(1\), other non-roots of unity, or recognition of the original \(M\) is inferred.
