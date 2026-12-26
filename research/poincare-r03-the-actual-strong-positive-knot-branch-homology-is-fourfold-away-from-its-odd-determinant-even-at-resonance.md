# The actual strong-positive knot branch homology is fourfold away from its odd determinant, even at resonance

**R569 — genuine all-degree integral torsion refinement, including prime two.** For an actual integral homology-sphere knot with a supplied smooth orientation-reversing involution free on the actual knot, keep the genuine meridional deck marking and actual involutive lift \(U\) as in the [integral resonance theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). Put \(d=|\Delta(-1)|\), its actual nonzero odd determinant. For every true full cyclic branched degree \(m\ge1\), the genuine integral homology has group type
\[
 H_1(W_m;\mathbb Z)\ \cong\
     \mathbb Z^{4r_m}\oplus
     D_{m,\det}^{\oplus2}\oplus
     E_{m,\mathrm{cop}}^{\oplus4},
\]
where \(D_{m,\det}\) is supported only at primes dividing \(d\), and the finite \(E_{m,\mathrm{cop}}\) is supported at primes not dividing \(d\). In particular every genuine prime-power elementary divisor away from the determinant has multiplicity divisible by four, even at prime two and at actual Alexander-root resonance. No claim of fourfold multiplicity at the determinant primes or of a geometric decomposition is made.

## 1. The genuine local torsion half and its perfect pairing

Fix a prime \(\ell\nmid d\) and put \(O=\mathbb Z_{(\ell)}\). Use \(M=A\otimes O\), the actual localized Alexander module; write \(B=M^U\), and \(s=t+t^{-1}\). The [actual marked determinant-localized descent](poincare-r03-the-actual-alexander-module-descends-to-the-real-deck-subring-after-inverting-its-determinant.md) localizes further to this \(O\). Its actual degree-\(m\) relation is
\[
    L=H_1(W_m;O)=M/(t^m-1)M
       =M/P_m(s)M,\qquad
    L=(B/P_mB)\oplus t(B/P_mB).
\]
Here \(B/P_mB=L^U\) is the actual fixed module; the preceding theorem gives that identification even in characteristic two and at resonance. All assertions use the genuine projection of Alexander cycles into the actual cyclic branch. If \(T_\ell=\operatorname{Tor}_O L\), its actual finite torsion subgroup is therefore \(D\oplus tD\) with \(D=(T_\ell)^U\). Both copies are actual \(O\)-modules: the two-coefficient \(O\)-linear isomorphism restricts to their torsion subgroups.

Use the genuine nonsingular symmetric linking form \(b:T_\ell\times T_\ell\to\mathbb Q/O\), namely the \(\ell\)-primary part of the genuine integral torsion linking form of the closed oriented \(W_m\). This exists and is nonsingular whether or not \(W_m\) has positive first Betti number. The actual deck translation \(t\) is orientation preserving, and the actual \(U\)-lift is orientation reversing, so
\[
        b(tx,ty)=b(x,y),\qquad b(Ux,Uy)=-b(x,y).
\]
By the real descent theorem, \(t-1\) and \(t+1\), hence \(w=t-t^{-1}\), are invertible as actual endomorphisms on \(M,L,T_\ell\). Define \(v=t/w\) and \(\bar v=-t^{-1}/w\) as genuine endomorphisms (the fractions denote compositions with the actual polynomial inverse to \(w\)). They obey \(v+\bar v=1\), \(U v U^{-1}=\bar v\). For fixed \(x,y\in D\) we obtain, without dividing by two,
\[
 b(x,\bar v y)=b(Ux,Uv y)=-b(x,v y),
          \qquad
 b(x,y)=b(x,v y)+b(x,\bar v y)=0 .
\]
Thus the genuine fixed torsion half is isotropic also at prime two.

Define \(c:D\times D\to\mathbb Q/O\) by \(c(x,y)=b(x,t y)\). If \(c(x,D)=0\), then \(x\) is orthogonal to \(tD\) and to \(D\), hence to the whole actual torsion \(T_\ell\). So \(x=0\), and finite-group duality gives perfection. The actual orientation/deck identities give
\[
 c(y,x)=b(t x,y)=b(x,t^{-1}y)
                    =-b(x,t y)=-c(x,y).
\]
This proves skew symmetry. The diagonal at two is not implied by this identity; we establish it by genuine localized chain transfer next.

## 2. Actual diagonal linking transfer on the localized cyclic branch

Take any \(u\in D\). By the actual fixed-module quotient \(L^U=B/P_mB\), choose a lift \(x\in B\). For some \(N=\ell^a>0\) the class \(u\) is killed by \(N\), so the actual quotient gives the relation
\[
                         Nx=P_m(s)y \quad\text{in }M
                         \quad\text{with }y\in B .
\]
Let \(\mathcal B\) denote the genuine integral Blanchfield pairing localized to \(O[t,t^{-1}]\), with value group \(\mathbb Q(t)/O[t,t^{-1}]\). The actual integral alternating transform \(\mathcal B(z,Uz)\) is zero for all localized \(z\), by the [integral alternating theorem](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md#1-actual-integral-alternating-form-including-its-diagonal). Thus \(\mathcal B(x,x)=\mathcal B(y,y)=0\), since \(x,y\) are fixed. Furthermore
\[
          N\mathcal B(y,x)=\mathcal B(y,Nx)
              =P_m(s)\mathcal B(y,y)=0.
\]
The value \(\mathcal B(y,x)\) is annihilated by the actual primitive integral Laurent determinant \(\Delta\). Its value subgroup has no nonzero integer-torsion element over \(O\): if both \(\Delta h=0\) and \(Nh=0\) in that group, write \(h=a/\Delta\bmod O[t,t^{-1}]\). The UFD \(O[t,t^{-1}]\) has no common irreducible factor of the nonzero integer \(N\) and \(\Delta\), because \(\Delta\) is primitive. Thus \(\Delta\mid Na\) implies \(\Delta\mid a\). Hence \(\mathcal B(y,x)=0\).

Write \(f=t^m-1=g P_m(s)\) as in the genuine marked descent; here \(g=t^k(t-1)\) for \(m=2k+1\), and \(g=t^k(t-t^{-1})\) for \(m=2k\). Its inverse as an endomorphism on \(M\) is given by an actual Laurent polynomial over \(O\) (the inverses modulo \(\Delta\) in the marked descent proof). Put \(y'=g^{-1}y\). Then \(Nx=f y'\) in \(M\). Sesquilinearity and the preceding vanishings give
\[
                   \mathcal B(x,t x)=0,\qquad
                   \mathcal B(y',t x)=0 .
\]
These are statements about the actual localized Alexander pairing, with no division by a root-vanishing function in a cyclic quotient.

We transfer these vanishings to actual torsion linking, spelling out the denominators. The localization \(O\) is flat over \(\mathbb Z\), so \(x,y'\) have actual finite-support \(O\)-coefficient cycle representatives in the true infinite cyclic exterior. Their relation supplies an actual finite-support \(O\)-chain \(J\) satisfying \(\partial J=Nx-fy'\). As in the genuine integral resonance proof, select compact \(O\)-chains \(D_x,D_y\) bounding \(\Delta x,\Delta y'\), respectively. Their assertions about actual equivariant intersection apply over \(O\) by linearity: each finite list of \(O\)-chains can be multiplied by an integer prime to \(\ell\) to make it integral, and its original intersection coefficients are recovered in \(O\) by the corresponding scalar division. No new noncompact chains or rational Laurent-denominator projections are used. In particular
\[
         I(J,z)=\sum_{j\in\mathbb Z}(J\cdot t^jz)t^j
                      \in O[t,t^{-1}]
\]
is the same actual equivariant intersection, linear in the chain and conjugate-linear in the cycle. Its projected coefficient of exponent zero modulo \(f\) counts precisely the actual covering intersections with all translates divisible by \(m\). The quotient projection of \(J\) to the genuine branch bounds \(Nu\). Therefore the definition of the genuine localized torsion linking gives
\[
         b(u,t u)=\frac1N\,\operatorname{coef}_0
                         ( I(J,t x)\bmod f )
                                     \pmod O .
\]
This is the localization of the integral definition, with any cleared denominators prime to \(\ell\) units of its coefficient ring.

The actual compact chain \(P=\Delta J-N D_x+fD_y\) is a two-cycle. Its equivariant intersection with \(t x\) is zero: the actual cycle \(\Delta t x\) bounds a compact chain, so actual transverse oriented intersection with that boundary is zero; sesquilinearity then implies \(\overline\Delta I(P,t x)=0\) and the Laurent domain permits cancellation. The same actual Blanchfield linking formula used in the integral resonance proof, now over \(O\) by the same finite clearing of coefficients, identifies
\[
          I(D_x,t x)/\Delta=\mathcal B(x,t x),\qquad
          I(D_y,t x)/\Delta=\mathcal B(y',t x)
                    \quad\bmod O[t,t^{-1}].
\]
Both values vanish. Thus the two intersection numerators are respectively \(\Delta h_x,\Delta h_y\) with genuine \(h_x,h_y\in O[t,t^{-1}]\). Applying linearity to the actual cycle \(P\) and cancelling \(\Delta\ne0\) gives
\[
                          I(J,t x)=N h_x-f h_y .
\]
Its constant residue modulo \(f=t^m-1\) is a multiple of \(N\) over \(O\); hence \(b(u,t u)=0\) in \(\mathbb Q/O\). This proves alternation of the actual perfect \(c\) on \(D\), including at two and at arbitrary root resonance.

## 3. Exact primary multiplicities and the actual free rank

A finite group with a perfect alternating linking pairing over \(\mathbb Q/O\) has each \(\ell\)-primary elementary divisor occurring with even multiplicity, by the genuine maximal-order orthogonal two-generator splitting used in the integral resonance theorem. Apply it to \(D,c\). Since \(T_\ell=D\oplus tD\), every \(\ell\)-primary elementary divisor of the actual \(H_1(W_m;\mathbb Z)\) occurs four times in each such paired block, proving the off-determinant claim. This separate transfer argument is needed to determine multiplicity at each exponent, rather than only the mod-prime vector-space dimension.

For the free rank one can argue independently of the new localized real-form theorem. The actual rational alternating Alexander form of the arbitrary-source theorem gives paired elementary divisors over \(\mathbb Q[t,t^{-1}]\). Thus the actual rational cyclic quotient \(H_1(W_m;\mathbb Q)\) is a direct double as a marked deck module. Its deck action over \(\mathbb C\) is semisimple because \(t^m-1\) has simple roots there; each eigenspace has even dimension by the direct double. The genuine involution \(U\) interchanges the \(z,z^{-1}\) eigenspaces, and neither \(+1\) nor \(-1\) can occur because \(\Delta(\pm1)\ne0\). Thus they occur in distinct reciprocal pairs of equal even dimensions. Their total dimension is divisible by four, including at resonance.

For primes dividing \(d\) we use only the exact twofold multiplicities of the integral resonance theorem. Combining the genuine free rank and all finite prime-power elementary factors gives exactly the displayed integral group type. It is a constraint on actual full branched homologies of the supplied real action, not a general integral Laurent-module decomposition or a sphere recognition. \(\square\)
