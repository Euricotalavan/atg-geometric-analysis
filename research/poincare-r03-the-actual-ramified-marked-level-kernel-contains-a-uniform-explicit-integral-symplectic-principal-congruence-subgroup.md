# The actual ramified-marked level kernel contains a uniform explicit integral symplectic principal congruence subgroup

**R584 — actual fixed bridge level, uniform explicit depth at both remaining primes.** In every supplied actual simple threefold bridge chart of \(b\ge3\) bridges, the genuine both-lift symplectic image \(T\) of the ramified-marked identity kernel contains
\[
                       \boxed{\ \Gamma(2^{37}\,3^5)\subseteq T\ } .
\]
Here the congruence is the actual integral homology action on the ordinary double level of genus \(g=b-1\). Both exponents are upper bounds, not asserted minimal. The integer level is independent of the actual knot, the actual threefold source, and \(g\ge2\). Thus the [fixed-bridge signed determinant construction](poincare-r03-every-actual-normalized-threefold-homology-sphere-source-has-fixed-bridge-presentations-with-cyclic-prime-regular-homology.md), when its supplied actual integral-homology-sphere source and post-three-primary-elimination hypotheses hold, can use that explicit level (but still only makes a signed determinant-three target conditional on its residue). No universal determinant-three normalization preserving the genuine ramification knot follows from the present result.

## 1. Exact two-adic quadratic value from the genuine global kernel element

Use the actual global symplectic action of [the finite-index double-level theorem, §2](poincare-r03-the-actual-ramified-marked-kernel-of-every-simple-threefold-bridge-presentation-has-a-finite-index-double-level-symplectic-image.md):
\[
 A=\mathcal T_v^6\mathcal T_{v'}^{-6}\in T,\quad
 v'=\mathcal T_w^2v=v+4\varepsilon w,\quad
 \omega(v,w)=2\varepsilon,\quad \varepsilon\in\{1,-1\}.
\]
We use its actual convention \(E_z(x)=\omega(x,z)z\), \(\mathcal T_z=I+E_z\). Then \(\omega(v,v')=8\), exactly as integers, independent of \(\varepsilon\). The actual doubled curve representing \(v\) is primitive: it is the simple core of the actual annulus over a two-puncture downstairs disk, and the double branch of the complementary disk with the remaining \(2b-2\ge4\) marks is connected. Thus removing that annulus's core from the actual closed double surface leaves a connected surface. The actual nonseparating simple curve is primitive in its genuine integral lattice. Choose an actual integral lattice vector \(z\) with \(\omega(v,z)=1\) using unimodularity.

The displayed actual matrix gives the precise integer action
\[
  A v=v-48v'+6\,\omega(v-48v',v)v
       =2257v-192\varepsilon w.
\]
Put \(Y=\operatorname{Ad}(A)E_v-E_v=E_{Av}-E_v\). By the true transvection formula,
\[
 \omega(Yz,z)
    =1-\bigl(2257-192\varepsilon\omega(w,z)\bigr)^2 .
\]
Indeed \(\omega(E_u z,z)=-\omega(u,z)^2\) for any \(u\). With \(h=\omega(w,z)\in\mathbb Z\), the difference of \(2257-192\varepsilon h\) from \(1\) is \(16(141-12\varepsilon h)\), with odd parenthesis, and its sum with \(1\) is \(2\bmod16\). Hence the rational-integer valuation of this actual coefficient is exactly
\[
                              v_2(\omega(Yz,z))=5.
\]
This computation does not infer that the mod-two Lie algebra is simple; in fact the argument below explicitly avoids using such an inference.

## 2. Isolated two-primary commutators and all depth-37 directions

Take an arbitrary finite simultaneous reduction modulus \(M\) divisible by six, and let \(2^d\Vert M\). We prove that the actual image of \(T\) modulo \(M\) contains every matrix in the two-primary factor congruent to identity modulo \(2^{37}\), embedded as identity in all other factors. This is vacuous if \(d\le37\); otherwise all the precision below is visible. For any integral vector \(u\) and integer \(k\ge1\), choose an integral transvection \(I+cE_u\) with \(c\equiv2^k\pmod{2^d}\) and \(c\equiv0\pmod{M/2^d}\) by CRT. Its parameter is a multiple of six (since \(M\) is), so it lies in the **actual** group \(\Gamma(6)\subseteq S\). Denote its actual finite reduction by \(t_u(2^k)\). It is isolated in the indicated factor. The normality \(T\lhd S\) from the genuine level theorem applies to all these commutators, not just to the Lie algebra of a closure.

Here is the exact error rule we need. Write \(O(2^r)\) for matrices whose entries are all multiples of \(2^r\). If a matrix \(H=I+2^aU+O(2^{a+r})\) is a genuine finite-ring element and \(t=I+2^kE\) with \(E^2=0\), \(a,k\ge r\ge1\), then
\[
         [t,H]=I+2^{a+k}[E,U]+O(2^{a+k+r}).
\]
The group commutator convention is \([t,H]=tHt^{-1}H^{-1}\), and the bracket on the right is \(EU-UE\). In fact \(tH-Ht=2^{a+k}[E,U]+O(2^{a+k+r})\), and multiplying by \(t^{-1}H^{-1}=I+O(2^{\min(a,k)})\) gives the formula. This works with any specified visible finite modulus and does not divide by an unverified entry. If \(H\equiv I+2^aU\pmod{2^{a+1}}\) with \(a\ge2\), then
\[
            H^2\equiv I+2^{a+1}U\pmod{2^{a+2}}
\]
by the binomial formula because \(2a\ge a+2\). Repeated squares therefore raise any such leading direction one depth at a time.

First take the actual commutator \([A,t_v(2^7)]\) modulo \(M\). It lies in the actual \(T\)-image and is identity in all prime-to-two factors, since the second factor is so. At the two-primary factor the exact symplectic conjugation of a transvection gives
\[
 [A,t_v(2^7)]=(I+2^7 E_{Av})(I-2^7 E_v)
             =I+2^7Y+O(2^{14}).
\]
Take two more group commutators with the actual isolated \(t_z(2^7)\). Applying the error rule twice with \(r=7\) gives a genuine isolated element of the \(T\)-image with two-primary matrix
\[
 I+2^{21}[E_z,[E_z,Y]]+O(2^{28})
       =I+2^{21}(-2\omega(Yz,z)E_z)+O(2^{28}).
\]
Here the equality follows from \(E_z^2=0\) and \(E_zYE_z=\omega(Yz,z)E_z\). By the exact valuation five from §1 the leading term has depth \(21+6=27\), and its coefficient modulo two is \(1\) times \(E_z\). The reduced \(z\) is nonzero. We have obtained an isolated actual element
\[
                         H_z=I+2^{27}U_z,\qquad U_z\bmod2=E_z\bmod2
\]
where the quotient notation at the visible modulus means choosing an integral representative; no division of the actual group is asserted.

More generally suppose an isolated actual element has the form \(H_u=I+2^iU_u\) with \(i\ge27\) and \(U_u\equiv E_u\bmod2\) for a nonzero residue vector \(u\). Choose \(y\) with \(\omega(y,u)\) odd and use two actual commutators with \(t_y(2^2)\), using the error rule with \(r=2\) (the displayed form of \(H_u\) is exact on the finite matrix level). Their actual leading formula is
\[
 \begin{split}
 I+2^{i+4}[E_y,[E_y,U_u]]+O(2^{i+6})
   &=I+2^{i+4}(-2\omega(U_u y,y)E_y)+O(2^{i+6})\\
   &\equiv I+2^{i+5}E_y \pmod{2^{i+6}} .
 \end{split}
\]
Indeed \(\omega(U_u y,y)\equiv\omega(E_u y,y)=-\omega(u,y)^2\equiv1\bmod2\). The exact integral double bracket contributes the additional factor two; the unknown even part of \(U_u\) therefore disappears at the asserted precision. This is why a double bracket in the mod-two Lie algebra alone would not suffice.

It follows that from the first actual rank-one direction at depth 27 we obtain every \(E_y\) with \(\omega(y,z)\) odd at depth 32. Every other nonzero \(y\bmod2\) can be reached in two such steps: choose \(w\bmod2\) pairing nontrivially with both \(z\) and \(y\), by avoiding the union of their two proper hyperplanes (two proper linear hyperplanes do not cover a vector space, also if they coincide). We first obtain \(E_w\) at depth 32 and then \(E_y\) at depth 37. Lift these residue vectors to any actual integer vectors in the fixed lattice, as permitted by the true integral transvection lifts. Repeated squaring brings each earlier leading direction to depth 37 while maintaining isolation in all other factors.

These rank-one directions span the entire symplectic Lie algebra over \(\mathbb F_2\). The map \(U\mapsto((x,y)\mapsto\omega(Ux,y))\) identifies that Lie algebra with the symmetric bilinear forms even in characteristic two: the symplectic tangent condition is exactly symmetry of that form. The rank-one \(E_y\) correspond to the squares of linear forms under this identification. In a basis, the squares of the individual coordinate linear forms give the diagonal basis matrices, and subtracting the two individual squares from the square of their sum gives the off-diagonal symmetric basis matrix, also in characteristic two. Thus multiplying the genuine elements at depth 37 realizes every leading direction, and successive squaring realizes those same directions at every visible depth above 37. For a genuine matrix in the finite-ring symplectic group congruent to \(I\) modulo \(2^{37}\), its leading term belongs to the corresponding Lie algebra by expanding the symplectic identity. Multiply by the inverse of a matching isolated actual \(T\)-image element to correct that term, and repeat at each later depth. After finitely many corrections the residual matrix is exactly identity in the simultaneous finite group. This proves the desired entire isolated two-primary depth-37 subgroup for every such finite modulus.

## 3. Combine the three genuine finite-primary registers

The finite-index theorem gives an actual \(\Gamma(M_0)\subseteq T\) for some positive \(M_0\). Enlarge \(M_0\) to a finite multiple \(M\) divisible by \(6\cdot2^{37}3^5\), so that both indicated depths are visible. In the same actual reduction modulo \(M\), §2 gives the full isolated subgroup at two of depth 37, the [explicit three-primary theorem](poincare-r03-the-actual-ramified-marked-level-kernel-has-a-uniform-explicit-three-primary-symplectic-congruence-depth.md) gives the full isolated subgroup at three of depth 5, and the [independent prime-support theorem](poincare-r03-the-actual-ramified-marked-level-kernel-has-no-double-level-symplectic-congruence-obstruction-at-any-prime-at-least-five.md) gives each full embedded primary factor at primes at least five. The actual kernel of reduction \(\Gamma(M)\) is already contained in \(T\). Therefore every actual integral symplectic matrix congruent to identity modulo \(2^{37}3^5\) belongs to \(T\), as its simultaneous reduction is a product of just those already attained embedded subgroups.

By the actual definition and realization of \(T\), each such matrix is the ordinary-double-level action of a genuine ramification-marked identity lift of the supplied simple threefold bridge level. The signed determinant progression obtained by realizing it at the fixed bridge sphere is still subject to its stated residue condition. This is a congruence-depth bound and not an arbitrary topological recognition theorem. \(\square\)