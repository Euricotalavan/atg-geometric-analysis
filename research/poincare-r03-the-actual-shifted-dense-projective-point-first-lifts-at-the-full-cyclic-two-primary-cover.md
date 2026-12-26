# The actual shifted dense projective point first lifts at the full cyclic two-primary cover

**R566 — the same specified point, in the genuine equal-old six-turn family.** Use the actual exterior \(E_*\), its ordinary native cyclic cover \(E_{*,m}\), its true \((\mu_m,\lambda_m)\) marks, and an actual primitive cap \(Z=Z_{m;p,q}\) with \(p>0\) even. Retain the ample nonzero equal-old integer coefficient and bounded-target subgroup condition of the [marked shifted-projective theorem, §§1–3](poincare-r03-every-actual-nonzero-numerator-cap-of-the-equal-old-six-turn-family-has-dense-projective-image-and-an-exact-compact-lift-test.md). Suppose \(4\mid n=mp/e\), where \(e=\gcd(mp,q)>0\). Fix the **specific** dense projective representation of \(\pi_1 Z\) built there from a genuine exterior representation \(\rho\) with \(\rho(\beta)=-I\) for \(\beta=\mu^{n}\lambda^{q/e}\).

Write \(s=v_2(p)\). For \(0\le k\le s\), the connected regular cyclic cover of \(Z\) of degree \(2^k\) is unique as a cover over \(Z\), and is actually
\[
                         Z_k=Z_{m2^k;\,p/2^k,q}.
\]
There is no such degree-\(2^k\) cover for \(k>s\). The pullback of **this same dense projective point** to each \(Z_k\) is dense in \(\mathrm{SO}(3)\). It lifts to \(\mathrm{SU}(2)\) exactly when \(k=s\), and then every lift is dense. No claim is made about other projective points or arbitrary noncyclic covers.

## 1. The actual two-primary homology and the covering of the marked cap

Let \(\phi\) denote the real base native meridional degree, and let \(\psi_m=\phi/m\) on the actual degree-\(m\) covering group. The [integral diagonal infinite cyclic module and exact cyclotomic order register](poincare-r03-the-actual-independent-six-turn-old-rim-fills-have-four-exact-cyclotomic-slope-rows-per-port.md) give, for the genuine equal integer old coefficients \(r\ne0\), orders \(1\pm6\epsilon r A(t)\) with no root of unity and with reduction \(1\bmod2\); equivalently one may use the [integral branched homology register, proof](poincare-r03-the-actual-independent-old-rim-fills-have-an-exact-integral-branch-homology-sphere-register.md#proof). The covering Wang sequence, with connected \(H_0=\mathbb Z\), gives
\[
 0\longrightarrow H_1(\widetilde E_*;\mathbb Z)/(t^m-1)
 \longrightarrow H_1(E_{*,m};\mathbb Z)
 \overset{\psi_m}{\longrightarrow}\mathbb Z\longrightarrow0 .
\]
The left group \(A_m\) is finite (tensor with \(\mathbb Q\) and use the absence of roots of unity; it is a quotient of a finite-rank free abelian group by the finite Laurent cellular presentation with \(t^m=1\)). Its reduction modulo two is zero by the exact diagonal presentation, so it has odd order. The sequence splits by the actual lifted \(\mu_m\) of degree one. The genuine preferred longitude \(\lambda_m\) is zero in integral homology: the native base spanning surface has \(\phi=0\) on its loops and thus lifts with its sole longitude boundary mapping homeomorphically onto \(\lambda\). The boundary is the true degree-one lift of \(\lambda\) on the marked peripheral cover. Therefore Dehn filling kills precisely \(p[\mu_m]\) in homology, and
\[
                      H_1(Z;\mathbb Z)=C_p\oplus A_m .
\]
The core of a solid torus adds no extra generator here, because the actual boundary map onto the solid-torus group is surjective. Every homomorphism of this homology group to a cyclic \(2\)-group annihilates \(A_m\); it is onto \(C_{2^k}\) precisely when \(2^k\mid p\) and the image of \([\mu_m]\) generates. All these onto maps have the same kernel for fixed \(k\).

For \(2^k\mid p\), pull back this actual cover to the exterior \(E_{*,m}\). It is the connected ordinary cover of degree \(2^k\) there, namely \(E_{*,m2^k}\), since the covering character is \(\psi_m\bmod2^k\) and is already onto on the exterior and its boundary. Its true peripheral map sends \((\mu_{m2^k},\lambda_{m2^k})\) to \((2^k\mu_m,\lambda_m)\). The marked slope \(p\mu_m+q\lambda_m\) lies in the boundary kernel and its actual primitive lift is \((p/2^k)\mu_{m2^k}+q\lambda_{m2^k}\). The lifted meridian maps **once** onto the real filling meridian. Equivalently, because the boundary character is onto while killing that meridian, it extends onto the filling solid-torus group and its connected solid-torus cover has the stated primitive meridian. This identifies the actual cap upstairs, not merely its fundamental group.

## 2. Precisely when the pullback point lifts

The genuine attaching word in the original exterior group is **unchanged**:
\[
 \mu^{(m2^k)(p/2^k)}\lambda^q
            = \mu^{mp}\lambda^q=\beta^e .
\]
Since \(p\) is even and \((p,q)=1\), both \(q\) and \(e\) are odd. Thus the fixed exterior lift \(\rho\) has value \(-I\) on the marked attachment at every stage. Its projection is the prescribed projective point downstairs and the actual pullback on \(Z_k\); compatible basepoints in the marked peripheral covers give the indicated restriction, and conjugating the representation does not change liftability. Dense projective image is retained on finite-index restriction by connectedness of \(\mathrm{SO}(3)\).

Every possible linear lift of this restricted point on the exterior differs from the restriction of \(\rho\) by a central sign character. The same Wang sequence in degree \(m2^k\) shows that the only sign choices are the trivial one and \((-1)^{\psi_{m2^k}}\); in particular the covered attaching degree is \(p/2^k\). For \(k<s\) both signs are \(+1\) on the attachment, so a lift of the cap representation is impossible. For \(k=s\) the nontrivial sign is \(-1\) there and multiplication gives an actual lift killing the genuine attaching word and hence its normal closure. Every lift that factors through the cap still projects densely. Its closed image cannot be a proper subgroup of \(\mathrm{SU}(2)\) projecting onto all of \(\mathrm{SO}(3)\): any such image would require full Lie dimension in the locally isomorphic double cover, and the connected source group has no proper full-dimensional closed subgroup. Thus every resulting linear lift is dense. \(\square\)