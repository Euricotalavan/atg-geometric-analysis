# The actual ramified-marked level kernel has a uniform explicit three-primary symplectic congruence depth

**R584 — explicit exponent, still an unknown two-primary level.** In every supplied actual simple threefold bridge chart of \(b\ge3\) bridges, use the genuine both-lift symplectic groups \(T\lhd S\leq\mathrm{Sp}(2g,\mathbb Z)\), \(g=b-1\), from [the actual ramified-meridian-marked finite-index theorem](poincare-r03-the-actual-ramified-marked-kernel-of-every-simple-threefold-bridge-presentation-has-a-finite-index-double-level-symplectic-image.md). There is an integer \(a\ge1\) (not computed here) with
\[
                      \Gamma(2^a\,3^5)\ \subseteq\ T .
\]
More precisely, at every finite simultaneous modulus \(M\) divisible by \(6\), the three-primary identity-congruence subgroup at exponent \(5\), embedded as the identity in every other primary factor, is contained in the actual image of \(T\). Exponent \(5\) is an upper bound on the necessary three-primary depth; no optimality or unrestricted mod-three homology target is asserted.

## 1. Actual global kernel element and isolated small congruence directions

The exact global identity lift in the preceding theorem acts on the actual double-level symplectic lattice via
\[
 A=\mathcal T_v^6\mathcal T_{v'}^{-6}\in T,\qquad
 v'=\mathcal T_w^2v,\qquad \omega(v,w)=\pm2.
\]
Here \(v,w\) are the actual doubled lifted-core classes, and \(\mathcal T_z=I+E_z\) with \(E_z(x)=\omega(x,z)z\). Since \(E_z^2=0\), in characteristic three the leading term is
\[
           A\equiv I+3X\pmod9,\qquad
           X=2(E_v-E_{v'})\quad\text{over }\mathbb F_3.
\]
This \(X\) is nonzero: the actual reduced vectors \(v,v'\) have symplectic pairing \(\pm8\), a unit, so their rank-one endomorphisms have distinct nonzero images. Also \(X\) belongs to the symplectic Lie algebra
\[
  \mathfrak s=\{Y\mid \omega(Yx,y)+\omega(x,Yy)=0\}
\]
on the genuine \(2g\)-dimensional integral symplectic module reduced modulo three.

Fix any actual finite reduction modulus \(M\) divisible by six, and write its prime-power decomposition with factor \(3^d\). When \(d\le5\), the asserted embedded subgroup at depth five is trivial, so it suffices to consider \(d\ge6\). In the simultaneous finite image \(\bar S\) each desired leading direction \(E_z\) over \(\mathbb F_3\) is represented by an element supported only at the three-primary factor and of the form \(I+3E_z\bmod9\) there. Indeed lift \(z\) to an integral vector \(\widehat z\), take its integral symplectic transvection with integer parameter \(c\equiv3\pmod{3^d}\) and \(c\equiv0\pmod{M/3^d}\) by CRT. That transvection is identity modulo six, so it lies in \(\Gamma(6)\subseteq S\) by the exact actual double-level theorem. The leading direction can also be multiplied by any element of \(\mathbb F_3\) by altering \(c\). This obtains **actual finite images of elements of \(S\)**, independently of all other primary factors.

For matrices \(U\equiv I+3^iU_0\pmod{3^{i+1}}\), \(V\equiv I+3^jV_0\pmod{3^{j+1}}\), \(i,j\ge1\), their group commutator \(UVU^{-1}V^{-1}\) satisfies
\[
 [U,V]\equiv I+3^{i+j}(U_0V_0-V_0U_0)\pmod{3^{i+j+1}}
\]
whenever the indicated modulus is visible. This follows by multiplication, or by using \(UVU^{-1}V^{-1}-I=(UV-VU)U^{-1}V^{-1}\). Also
\[
       U^3\equiv I+3^{i+1}U_0\pmod{3^{i+2}},
\]
by the binomial expansion, since \(2i+1\ge i+2\) and \(3i\ge i+2\) for \(i\ge1\). These statements do not require that \(U,V\) have infinite-order lifts or that some abstract Lie subgroup has been realized.

## 2. Four commutators give all the depth-five directions

For \(X\in\mathfrak s\) the bilinear function \((x,y)\mapsto\omega(Xx,y)\) is symmetric. If \(\omega(Xz,z)\) vanished for every \(z\), polarization in the odd field would make this entire bilinear function zero, hence \(X=0\) by nondegeneracy. Choose \(z\) with \(\omega(Xz,z)\ne0\).

Take the actual isolated small-congruence representative \(s_z\in\bar S\) of \(E_z\) from §1, and write the actual reduction of \(A\) in \(\bar T\). Since \(\bar T\lhd\bar S\), the two nested commutators
\[
             [s_z,[s_z,A]]
\]
belong to \(\bar T\), and are identity in all prime-to-three factors (already the first commutator is). At the three-primary factor their leading depth-three term is
\[
      [E_z,[E_z,X]]
          =-2E_zXE_z
          =-2\omega(Xz,z)E_z,
\]
where the first equality uses \(E_z^2=0\). Thus \(\bar T\) has an isolated depth-three element with leading term a nonzero scalar multiple of \(E_z\).

Now take any \(y\) with \(\omega(y,z)\ne0\). Two further commutators with the actual isolated depth-one \(s_y\in\bar S\) give an isolated depth-five element of \(\bar T\) whose leading term is a nonzero scalar multiple of
\[
             [E_y,[E_y,E_z]]
                 =-2E_yE_zE_y
                 =2\omega(y,z)^2E_y .
\]
All coefficients here are in the actual \(\mathbb F_3\); in particular \(2\ne0\). Raising such an element to an appropriate power makes any desired scalar multiple of its leading term, and multiplying depth-five elements adds their leading terms.

The directions \(E_y\) with \(\omega(y,z)\ne0\) span all of \(\mathfrak s\). To see this directly, if \(y\) is nonzero and orthogonal to \(z\), choose \(w\) nonorthogonal to \(z\). Then \(w,y+w,y-w\) are all nonorthogonal to \(z\), and the rank-one formula gives
\[
              E_{y+w}+E_{y-w}-2E_w=2E_y.
\]
Since two is invertible, every rank-one direction belongs to the span. Finally the linear identification \(Y\mapsto((x,y)\mapsto\omega(Yx,y))\) identifies \(\mathfrak s\) with all symmetric bilinear forms; the \(E_y\) correspond up to an irrelevant common sign to the squares of linear functionals \(\omega(-,y)\), which span that space by polarization. Hence **every** leading symplectic direction at depth five is realized by an isolated actual element of \(\bar T\).

By the cubing formula in §1 each of these elements can be raised to successive powers of three to realize the identical arbitrary leading direction at every visible depth \(j\ge5\). To conclude membership in the entire finite-ring subgroup, take any matrix \(C\in\operatorname{Sp}(2g,\mathbb Z/3^d)\) congruent to identity modulo \(3^5\), embedded identically in the other factors. Its first nonzero possible leading term lies in \(\mathfrak s\) by the symplectic identity. Multiply by the inverse of the matching actual isolated \(\bar T\) element to remove that term; repeat at depth six and then successively through the finitely many visible depths. The final residual is identity in every factor. Thus \(C\) itself belongs to \(\bar T\). This is a finite simultaneous reduction argument, not an assertion that individual surjectivities automatically give independently supported images.

## 3. Integral conclusion using the existing actual finite-index subgroup

The actual finite-index theorem supplies \(\Gamma(M_0)\subseteq T\) for some positive integer \(M_0\). Enlarge this integer by multiplying by \(6\cdot3^5\), so its new value \(M\) is divisible by six and has \(3\)-adic valuation at least six. Write \(M=2^a3^d m\), \(\gcd(m,6)=1\). The [actual independent congruence theorem at all primes at least five](poincare-r03-the-actual-ramified-marked-level-kernel-has-no-double-level-symplectic-congruence-obstruction-at-any-prime-at-least-five.md) gives every embedded prime-at-least-five factor in the same actual \(T\)-image modulo \(M\). Section 2 gives the whole embedded depth-five subgroup at the three-primary factor, independently of those factors and of the two-primary one.

An integral symplectic matrix congruent to identity modulo \(2^a3^5\) therefore has reduction modulo \(M\) in the actual image of \(T\): its two-primary component is identity, its three-primary component is in the just-proved embedded group, and the other components are arbitrary products of the preceding embedded prime factors. Since the kernel \(\Gamma(M)\) is already contained in \(T\), that very integral matrix belongs to \(T\). By the exact prior topological realization of \(T\), every such matrix is attained by a genuine ramification-marked identity lift of the supplied bridge sphere. This proves the explicit exponent with no reliance on an unknown congruence level at three. The remaining unknown two-primary level and the small three-primary residues still may obstruct any particular integral determinant target. No determinant-three normalization preserving the ramified knot follows from this exponent alone. \(\square\)