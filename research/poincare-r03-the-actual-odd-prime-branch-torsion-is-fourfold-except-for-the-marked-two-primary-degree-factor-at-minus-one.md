# The actual odd-prime branch torsion is fourfold except for the marked even prime-power degree factor at minus one

**R569 — exact localization at an arbitrary odd coefficient prime, including determinant primes.** Let \(K\) and its true smooth strong positive knot action in an integral homology sphere be as in the [actual resonance homology theorem](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). Write \(W_m\) for the actual full cyclic degree-\(m\) branch, \(t\) for its genuine meridional deck generator, and \(U\) for the genuine descended involution inverting \(t\). Fix **any odd prime** \(\ell\), including primes dividing the knot determinant, and let \(T_m=\operatorname{Tor}H_1(W_m;\mathbb Z)_\ell\) be its actual \(\ell\)-primary torsion with the genuine \(t,U\) actions. For sufficiently large \(a\), it has the intrinsic finite Fitting decomposition
\[
           T_m=T_m^{\rm nil}\oplus T_m^{\rm inv},
 \qquad
           T_m^{\rm nil}=\ker(t+1)^a,\qquad
           T_m^{\rm inv}=\operatorname{im}(t+1)^a.
\]
Then the actual invertible summand is fourfold as a finite abelian group, including at root resonance; the nilpotent summand is twofold and has this exact marked determination:
* If \(m\) is odd, the nilpotent summand is zero.
* If \(m\) is even, put \(m_0=2\ell^{v_\ell(m)}\). The actual cyclic branched projection \(W_m\to W_{m_0}\) identifies \(T_m^{\rm nil}\), with its genuine deck and \(U\) actions, with \(\operatorname{Tor}H_1(W_{m_0};\mathbb Z)_\ell\).

In particular for even \(m\) prime to \(\ell\), the only possible failure of fourfold multiplicity at this prime is exactly the torsion from the actual double branch \(W_2\), split off by the genuine branched projection. No assumption of finite total homology, no determinant-unit hypothesis at \(\ell\), and no geometric splitting are used.

## 1. Actual finite deck Fitting summands and their linking forms

Write \(O=\mathbb Z_{(\ell)}\), \(L_m=H_1(W_m;O)\). The genuine meridional cap gives the actual quotient \(L_m=(A\otimes O)/(t^m-1)(A\otimes O)\), with the actual deck and symmetry marks. The true Alexander order annihilates \(A\), and \(\Delta(1)=1\) gives an actual Laurent polynomial inverse to \(t-1\) on \(A\) and all of these quotients. Hence \(t-1\) acts invertibly on every \(T_m\).

Because \(T_m\) is finite, the kernels and images of powers of \(h=t+1\) stabilize. For large \(a\), \(h^a\) acts surjectively, hence bijectively, on its stable image; the intersection of that image with its stable kernel is zero. The direct sum is the whole group by the order formula for the homomorphism \(h^a\). On the first summand \(h\) is nilpotent, and on the latter \(h\) is an automorphism. Both are invariant under the genuine \(t\) and \(U\), since \(UhU^{-1}=t^{-1}h\) and \(t\) commutes with \(h\).

The actual nonsingular symmetric torsion linking pairing \(b\) of the oriented closed branch, restricted to \(T_m\), takes values in the \(\ell\)-primary part of \(\mathbb Q/\mathbb Z\). It is invariant under the positive deck \(t\), and anti-preserved by the negative lift \(U\). The two Fitting summands are orthogonal: the adjoint of \(h^a\) for \(b\) is \((t^{-1}+1)^a=t^{-a}h^a\). Thus an element of \(\ker h^a\) pairs to zero with each \(h^a z\). Nonsingularity of \(b\) implies nonsingularity of each actual restricted summand. The genuine alternating perfect form \(b(x,Uy)\) proved by the integral resonance theorem restricts to each, because they are actual \(U\)-invariant, \(b\)-orthogonal summands. In particular every \(\ell\)-primary elementary divisor of the nilpotent summand occurs with even multiplicity, with no invocation of a rational homology sphere.

On \(T_m^{\rm inv}\) the two genuine operators \(t-1,t+1\) are invertible, so \(w=t-t^{-1}=t^{-1}(t-1)(t+1)\) is an actual automorphism. Here \(\ell\) is odd, so \(U\) splits this finite module into \(C^+\oplus C^-\) by the idempotents \((1\pm U)/2\) taking values in the actual finite \(\ell\)-group. Each is isotropic for \(b\) by the actual orientation sign, also when \(m\) is even. The two eigenspaces are therefore perfectly cross-paired: nonsingularity gives an injection of either into the other's finite character dual, and their cardinalities give isomorphisms. The actual \(w\) anti-commutes with \(U\), so maps the two eigenspaces isomorphically onto each other. On \(C^+\) form
\[
                         c(x,y)=b(x,w y).
\]
This is perfect by the cross pairing and the genuine \(w:C^+\to C^-\) isomorphism. It is alternating: \(w\) is skew-adjoint by actual \(t\)-invariance, and its diagonal vanishes exactly since \(b(x,t x)=b(x,t^{-1}x)\) by symmetry and deck invariance. In particular no claim about arbitrary lifts of fixed finite cycles, or additional chain transfer, is needed at these odd primes; the exact finite linking form already suffices. The usual maximal-order alternating splitting shows that every prime-power elementary divisor of \(C^+\) occurs twice in a paired block; \(C^-\cong C^+\) by the actual \(w\). Thus the invertible summand has fourfold multiplicity at every odd prime, whether or not the prime divides the determinant.

## 2. Exact true degree factor carrying the nilpotent part

If \(m\) is odd, the actual quotient relation \(f_m(t)=t^m-1=0\) has \(f_m(-1)=-2\), a unit in \(O\). Its polynomial division by \(t+1\) gives an inverse polynomial for \(t+1\) acting on the actual \(L_m\). Hence \(T_m^{\rm nil}=0\).

If \(m\) is even, write \(m_0=2\ell^{v_\ell(m)}\), \(m=m_0 e\) with \(e\) a positive integer prime to \(\ell\). Let
\[
            f_0=t^{m_0}-1,\qquad
            g=f_m/f_0=\sum_{j=0}^{e-1}t^{jm_0}.
\]
In characteristic \(\ell\), \(\bar f_0=(t^2-1)^{\ell^{v_\ell(m)}}\), and \(g(1)=g(-1)=e\) is a unit. Thus the two monic polynomials have coprime reductions. Their Sylvester determinant is consequently a unit in \(O\), which supplies a polynomial Bézout identity over \(O[t]\) (if \(e=1\), \(g=1\) and the identity is immediate). Since \(f_0g=0\) on the actual \(L_m\), the Bézout identity splits the **entire** actual module into the annihilated summands:
\[
                  L_m=\ker f_0\oplus\ker g .
\]
For example if \(a f_0+b g=1\), then \(a f_0 x\in\ker g\), \(b g x\in\ker f_0\); their common intersection is zero by the same identity. As \(U\) inverts \(t\), each of these ideals is preserved up to a Laurent unit by inversion, so both summands are invariant under the actual \(U\) as well as \(t\).

On \(\ker g\) the endomorphism \(t+1\) is invertible by dividing \(g(t)-g(-1)\) by \(t+1\). On the finite \(\ell\)-primary torsion of \(\ker f_0\), the congruence \(f_0\equiv(t-1)^q(t+1)^q\pmod\ell\), where \(q=\ell^{v_\ell(m)}\), and the genuine automorphism \(t-1\) imply
\[
                      (t+1)^q T_0\subset\ell T_0 .
\]
Here \(T_0=\operatorname{Tor}_O(\ker f_0)\); apply the polynomial congruence on this actual finite submodule and then the actual inverse of \((t-1)^q\), which preserves \(\ell T_0\). Iterating until the finite exponent is killed shows \(t+1\) is nilpotent on \(T_0\). Thus \(T_0\) is exactly \(T_m^{\rm nil}\), not merely a subquotient of it.

The actual cyclic branched map \(W_m\to W_{m_0}\) exists since \(m_0\mid m\). At the level of genuine Alexander cycles it sends a representative to the same actual representative modulo \(f_0\), by the true covering and marked meridional cap construction. Its actual localized homology map is consequently the quotient \(L_m\to L_m/f_0L_m=L_{m_0}\). On \(\ker g\), \(f_0\) acts invertibly by the Bézout identity; on \(\ker f_0\) it is zero. Hence this true quotient identifies \(\ker f_0\) equivariantly with \(L_{m_0}\), including any free part. Restricting to its actual \(\ell\)-torsion gives exactly the claimed identification of \(T_m^{\rm nil}\) with \(\operatorname{Tor} H_1(W_{m_0};\mathbb Z)_\ell\). This is why one must split the full localized homology before identifying the finite nilpotent part: resonance can leave a free summand in the indicated smaller branch. No map of unrelated unmarked groups is used. \(\square\)
