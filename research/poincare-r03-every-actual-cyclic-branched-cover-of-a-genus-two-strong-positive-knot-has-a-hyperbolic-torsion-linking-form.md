# Every actual cyclic branched cover of a genus-two strong-positive knot has a hyperbolic torsion linking form

**R571 — integral low-genus transfer, including actual resonance.** Let \(K\) be a supplied knot of Seifert genus at most two in an oriented integral homology sphere, with a supplied orientation-reversing smooth involution preserving the actual knot and acting freely on it. For every actual full cyclic branched cover \(W_m\), its ordinary symmetric torsion linking pairing
\[
 b_m:\operatorname{Tor}H_1(W_m;\mathbb Z)\times
 \operatorname{Tor}H_1(W_m;\mathbb Z)\longrightarrow\mathbb Q/\mathbb Z
\]
is hyperbolic: it has two complementary self-annihilating subgroups, each preserved by the actual lifted involution and the deck generator. The complementary subgroups need not be canonical. This is the ordinary linking pairing, not just the alternating pairing obtained by composing it with the involution. It does not require \(W_m\) to have finite first homology. No geometric splitting, slice property or realization of the supplied symmetry is claimed.

## 1. Preserve the actual integral halves upon taking the marked branch

Write \(\Lambda=\mathbb Z[t^{\pm1}]\), and let \(A\) be the actual integral Alexander module, with the primitive reciprocal order \(\Delta\), \(\Delta(1)=1\), and the genuine anti-semilinear involutive lift \(U\) fixing a lifted exterior point. The [integral low-genus hyperbolic Blanchfield theorem](poincare-r03-the-actual-integral-blanchfield-pairing-of-a-genus-two-strong-positive-knot-action-is-hyperbolic.md) supplies **actual integral Laurent submodules**
\[
 A=L_1\oplus L_2,\qquad B(L_i,L_i)=0,\qquad U(L_i)=L_i,
\]
where \(B\) is the genuine integral Blanchfield pairing. This is the original lattice, not just a rational direct sum. If the actual Alexander order is one then \(A=0\), and all the conclusions hold trivially.

Fix \(m\ge1\), put \(f=t^m-1\), and use the actual cycle projection of the [resonant branch transfer](poincare-r03-every-actual-cyclic-branch-of-a-strong-positive-knot-action-has-doubled-integral-homology-even-at-alexander-root-resonance.md). The actual ordinary exterior has its integral meridian summand, and the genuine meridional branch cap kills exactly that summand. Thus
\[
 H_1(W_m;\mathbb Z)=A/fA=(L_1/fL_1)\oplus(L_2/fL_2).
\]
Taking the torsion subgroups gives a genuine direct sum \(T_1\oplus T_2\); both summands are preserved by the actual deck action and the anti-semilinear descended \(U_m\), since \(U(f)=-t^{-m}f\) as a coefficient transformation. This conclusion includes positive first Betti number.

## 2. Exact isotropy for the ordinary torsion linking pairing

Take \(u,v\in T_i\). Lift them to \(x,z\in L_i\). Since \(u\) is torsion, some integer \(N>0\) satisfies \(Nx\in fA\). The direct sum of the actual Laurent submodules implies \(fA=fL_1\oplus fL_2\), so choose \(y\in L_i\) with \(Nx=fy\) in \(A\). There are actual compact cycle representatives of \(x,y,z\) in the infinite cyclic exterior and actual finite-support integral chains \(L,D_x,D_y\) with
\[
 \partial L=Nx-fy,\qquad \partial D_x=\Delta x,\qquad
 \partial D_y=\Delta y .
\]
Use the genuine equivariant intersection polynomial \(I(D,z)=\sum_j(D\cdot t^jz)t^j\) from the resonant transfer. The chain \(P=\Delta L-ND_x+fD_y\) is a closed integral 2-cycle. Because \(\Delta z\) bounds, the actual compact intersection boundary formula gives \(I(P,\Delta z)=0\), hence \(\overline\Delta I(P,z)=0\). In the integral Laurent domain this implies \(I(P,z)=0\), or
\[
 \Delta I(L,z)=N I(D_x,z)-f I(D_y,z).
\]
The genuine integral Blanchfield definition gives
\[
 \frac{I(D_x,z)}{\Delta}=B(x,z)=0\pmod\Lambda,\qquad
 \frac{I(D_y,z)}{\Delta}=B(y,z)=0\pmod\Lambda.
\]
Here both vanish integrally by the actual isotropy of \(L_i\); no division by \(N\) in a torsion module or rational Bézout inverse of \(f\) is used. Thus \(I(D_x,z)=\Delta k\), \(I(D_y,z)=\Delta k'\) for \(k,k'\in\Lambda\). Cancellation gives \(I(L,z)=Nk-fk'\).

In the true branched cap the projected compact chain \(L\) has boundary \(Nu\). Its intersection with the projected comparison cycle \(z\) is the sum of the genuine upstairs intersections for translates indexed by multiples of \(m\). Consequently, by the actual torsion linking definition,
\[
 b_m(u,v)=\frac{1}{N}\operatorname{coef}_0
       \bigl(I(L,z)\bmod(t^m-1)\bigr)=0\pmod{\mathbb Z}.
\]
The residue coefficient belongs to \(N\mathbb Z\) even if \(f\) has common factors with \(\Delta\), and in particular the proof is integral at the prime two. This establishes \(b_m(T_i,T_i)=0\) for each half and for the **ordinary**, unmodified pairing.

The actual closed oriented \(W_m\) has a nonsingular symmetric torsion linking pairing even when its first Betti number is positive, by ordinary integral Poincaré duality and the rational Bockstein. If an element \(w=w_1+w_2\in T_1\oplus T_2\) annihilates \(T_1\), then \(w_2\) annihilates both halves since \(T_2\) is isotropic, so perfectness forces \(w_2=0\). The reverse inclusion is isotropy. Hence \(T_1=T_1^\perp\), and likewise \(T_2=T_2^\perp\). The cross-pairing identifies \(T_2\) with \(\operatorname{Hom}(T_1,\mathbb Q/\mathbb Z)\), and realizes the ordinary linking pairing as the hyperbolic evaluation form on the two actual finite halves. It is not a claim that a geometric splitting of the cap exists. This completes the integral low-genus transfer for every genuine degree. \(\square\)
