# An actual odd-prong hyperbolic lens surgery has an exact downstairs regular-orbit zeta from the anti-Alexander polynomial

**R596 — exact all-period ordinary and signed orbit constraints.** Use the actual capped fibre, true pseudo-Anosov map \(\phi:F\to F\) and genuine branched orientation double \(\pi:\widetilde F\to F\) of [the actual odd-prong orientation-cover theorem](poincare-r03-an-actual-odd-prong-hyperbolic-lens-surgery-has-an-exact-orienting-double-anti-alexander-and-mod-two-primary-register.md). In particular some actual singular point has odd stable-prong order, and the genuine lift \(\widetilde\phi_+\) preserves coherent orientations of its two lifted invariant foliations. Let \(A\) be the true downstairs integral action and \(B\) its actual lifted integral anti-lattice action, and set
\[
                P_A(t)=\det(I-tA),\qquad P_B(t)=\det(I-tB).
\]
Here \(P_B\) is an additional true geometric polynomial, not determined integrally by the downstairs Alexander polynomial. Its exact modulo-two and spectral constraints are the preceding theorem.

Index **all** the actual singular orbits (including the real capped boundary point) by \(j\). For each let \(m_j\) be its length, \(r_j\) its stable-prong count, \(u_j\bmod r_j\) the actual cyclic shift of stable rays under return along that orbit, and \(\ell_j=r_j/\gcd(r_j,u_j)\) the order of the actual permutation (equal to one for zero shift). At even \(r_j\) write \(\epsilon_j=(-1)^{u_j}\), the sign of the actual stable orientation transport under return at that singularity. At the capped point \(m_0=1\), \(r_0=n\), \(u_0=\pm1\), \(\ell_0=n\). These are actual cyclic permutations, not choices of unmarked coefficients.

For the actual **regular** periodic points of the downstairs map, let \(R_k\) count all those fixed by the \(k\)-th iterate. Let \(S_k^{\rm sign}\) count those preserving their local stable orientation under that iterate minus those reversing it. Then the exact formulas, with all quotient singularity corrections retained, are
\[
\begin{split}
 R_k&=\operatorname{Tr}(B^k)
       +\sum_{j:r_j\ {\rm even},\,m_j\mid k}m_j\epsilon_j^{\,k/m_j}
       -\sum_{j:m_j\ell_j\mid k}m_jr_j,\\
 S_k^{\rm sign}&=\operatorname{Tr}(A^k)-2
        +\sum_{j:m_j\mid k}m_j
        -\sum_{j:m_j\ell_j\mid k}m_jr_j .
\end{split}                                                       \tag{1}
\]
In particular the actual ordinary and signed regular-point zeta functions are the following genuine rational formal series:
\[
\begin{split}
 Z(t)&=\exp\left(\sum_{k\ge1}R_k t^k/k\right)
       =\frac{1}{P_B(t)}
            \prod_{r_j\ {\rm even}}\frac1{1-\epsilon_j t^{m_j}}\,
            \prod_{j}(1-t^{m_j\ell_j})^{r_j/\ell_j},\\
 Z_{\rm sign}(t)&=\exp\left(\sum_{k\ge1}S_k^{\rm sign} t^k/k\right)
       =\frac{(1-t)^2}{P_A(t)}
            \prod_j\frac{(1-t^{m_j\ell_j})^{r_j/\ell_j}}{1-t^{m_j}} .
\end{split}                                                       \tag{2}
\]
The ordinary downstairs count depends on the actual anti action and singularities, with the downstairs Alexander trace cancelling exactly. The signed count depends instead on the actual ordinary downstairs action. These give a common nonnegative **signed-orbit** consistency test: uniquely write the formal Euler-product exponents of \(Z\) and \(Z_{\rm sign}\) as \(U_d,V_d\), respectively. The numbers \(N_d^\pm\) of actual regular orbits of least period \(d\) preserving or reversing stable orientation upon return satisfy
\[
   U_d=N_d^++N_d^-,\qquad
   V_d=N_d^+-N_d^-+\mathbf 1_{2\mid d}N_{d/2}^- ,
   \qquad
   N_d^-=\frac{U_d-V_d+\mathbf 1_{2\mid d}N_{d/2}^-}{2}.           \tag{3}
\]
Thus every \(U_d\) is a nonnegative integer, the recurrence gives an integer with \(0\le N_d^-\le U_d\) at every period, and its complement \(N_d^+\) is nonnegative as well. The actual signed exponents \(V_d\) may be negative. A failure of any of these exact integer conditions precludes that particular actual polynomial/singularity-return roster. No arbitrary polynomial sufficiency, actual prescribed realization, or closed three-manifold recognition follows.

## 1. True singular return lifts and downstairs fixed indices

The genuine branched orientation cover is the two-sheeted cover of local orientations off the odd-prong singularities, with its actual square completion at those points. Its two genuine lifts commute with the positive deck involution \(\tau\), which reverses coherent stable orientation. Return to any point of one true singular orbit downstairs. The actual rays are permuted in their cyclic order, as the genuine surface map preserves orientation. The shift \(u_j\) is preserved up to the consistent cyclic labeling convention at the other points of that orbit. At even \(r_j\), the orientation of incoming/outgoing stable rays alternates around their actual local chart, so the return changes the local stable orientation by exactly \((-1)^{u_j}\). This does not require coherent orientation on the whole base surface.

If \(r=r_j\) is odd, its actual unique lifted singular point has \(2r\) stable rays, as in the actual square cover. Their cyclic image is the downstairs set of \(r\) rays. The \(\widetilde\phi_+\) return preserves coherent orientation upstairs, hence the lifted cyclic shift is the unique **even** residue in \(\{u_j,u_j+r\}\) modulo \(2r\). Its order is \(\ell_j\), since an even representative of a residue modulo odd \(r\) has gcd with \(2r\) equal to twice the gcd of that residue with \(r\). Thus this actual lifted orbit has length \(m_j\), prong count \(2r_j\), and prong return order \(\ell_j\). For the other lift \(\widetilde\phi_-=\tau\widetilde\phi_+\), the \(m_j\)-return is composed with \(\tau^{m_j}\); the true branch-point deck map rotates stable rays by \(r_j\), an odd shift, so its return order is unchanged for even \(m_j\) and doubles for odd \(m_j\). No hypothetical branched lift different from the actual orientation double is used.

If \(r=r_j\) is even, the singularity is not a branchpoint and has two actual ordinary elevations. The true \(\widetilde\phi_+\) return in \(m_j\) steps preserves each elevation when \(u_j\) is even, and exchanges them when \(u_j\) is odd, by its actual orientation-transport definition. In the first case it gives two lifted orbits, each length \(m_j\), order \(r_j\) and return permutation order \(\ell_j\). In the second case it gives one orbit, length \(2m_j\), order \(r_j\) and return order \(\ell_j/2\): after two returns the actual ordinary charts have shift \(2u_j\), and \(\ell_j\) was even since \(u_j\) was odd and \(r_j\) even. The local ordinary maps identify rays with their genuine downstairs rays. For the other lift the selection between preserved and exchanged elevations is the parity of \(u_j+m_j\), while the actual doubled-return order in an exchanged case is again \(\ell_j/2\) whenever \(\ell_j\) is even, or \(\ell_j\) when \(\ell_j\) is odd (in general the order of the double shift is \(\ell_j/\gcd(2,\ell_j)\)). In either preserved case it is exactly \(\ell_j\). The latter description is useful but only the actual orientation-preserving lift is needed below.

We now verify the index of every actual downstairs fixed singularity, without presuming the nonorientable case of a global oriented-foliation index theorem. On the genuine orienting double the local index rule for the actual lifted map and any iterate is the primary [Lanneau–Thiffeault, Proposition 2.7 and Corollary 2.8, printed pp.114–116 / physical pp.11–13](https://www.numdam.org/article/AIF_2011__61_1_105_0.pdf#page=11), checked in the [actual all-even periodic register, §1](poincare-r03-an-actual-all-even-prong-hyperbolic-lens-surgery-has-an-exact-alexander-periodic-orbit-zeta-and-coefficient-register.md#1-the-genuine-oriented-singular-return-map-and-its-index). It gives index \(1-r'\) at a fixed lifted \(r'\)-prong singularity with all rays fixed, and \(+1\) at a nontrivially rotated ray set (including a foliation-orientation-reversing map). It also gives index \(-1\) at an ordinary orientation-preserving-foliation regular fixed point, \(+1\) if reversing. These are local rules for the genuine surface homeomorphism with its actual invariant foliations.

For an actual fixed even-prong downstairs point under an iterate \(\phi^k\), one of the two genuine lifts of \(\phi^k\) fixes its actual lifted ordinary chart; it is either \(\widetilde\phi_+^k\) or \(\tau\widetilde\phi_+^k\). The latter is still the genuine lifted pseudo-Anosov map with the same stretch factor of the iterate, and its coherent foliation orientations reversed. The actual projection is an ordinary homeomorphism on this chart, so the fixed point index downstairs is the same. It is \(1-r_j\) precisely when all its actual rays are fixed, otherwise \(+1\).

For an actual fixed odd-prong downstairs point, let \(w=z^2\) be its genuine local double chart with positive complex coordinates. Write \(f(w)\) for the actual downstairs iterate and \(F(z)\) for its orientation-preserving-foliation lift, so \(f(z^2)=F(z)^2\), and the other true local lift is \(-F(z)\). Choose a sufficiently small actual circle about \(0\) on which there are no fixed points of any of these maps. This is possible by the isolated fixed point property of the true pseudo-Anosov local models. On this real lifted circle the complex identity
\[
                       f(z^2)-z^2=(F(z)-z)(F(z)+z)
\]
is an identity of continuous nonzero displacements. Its winding number on the left is twice the genuine downstairs fixed point index, since the real \(z\)-circle covers the \(w\)-circle twice. On the right winding is the sum of the two lift displacement winding numbers; replacing \(F(z)+z\) with \(-F(z)-z\) changes none of its winding, so these are the actual two local fixed-point indices. This argument needs no holomorphicity of the maps. For the orientation-preserving-foliation lift, all \(2r_j\) actual rays are fixed exactly when all downstairs \(r_j\) rays are fixed, by the even-shift lift calculation above applied to the actual iterate. The other lift reverses coherent orientation and has index \(+1\). Thus the average of the two real lifted indices is \(1-r_j\) in the fully fixed-prong case, \(+1\) otherwise. The exact base local index formula is therefore identical for even and odd \(r_j\).

Consequently the actual sum of all downstairs singular fixed-point indices under \(\phi^k\) is
\[
                \mathcal S_k=\sum_{j:m_j\mid k}m_j
                                  -\sum_{j:m_j\ell_j\mid k}m_jr_j .
                                                               \tag{4}
\]
For the actual orientation-preserving-foliation lift write its corresponding index sum \(\widetilde{\mathcal S}_k\). The just established true orbit splitting gives the difference from the base without any arbitrary sign assignments:
\[
       \widetilde{\mathcal S}_k-\mathcal S_k
            =\sum_{j:r_j\ {\rm even},\,m_j\mid k}
                           m_j\epsilon_j^{k/m_j}
                       -\sum_{j:m_j\ell_j\mid k}m_jr_j .            \tag{5}
\]
Indeed an odd-prong orbit lifts to one orbit of doubled prong count and same point-period and ray-return order; its change is solely \(-m_jr_j\mathbf 1_{m_j\ell_j\mid k}\). An even-prong orbit of positive sign lifts to two copies, so its change is exactly its former base index sum. An even-prong orbit of negative sign lifts to a doubled point-period orbit with unchanged prong count and halved ray-return order. Its change is \(2m_j\mathbf1_{2m_j\mid k}-m_j\mathbf1_{m_j\mid k}-m_jr_j\mathbf1_{m_j\ell_j\mid k}\), giving the signed first term in (5). This checks every actual orbit, including the true boundary point.

## 2. Exact genuine point census and the two rational series

At an actual regular downstairs fixed point the derivative-free local invariant product chart is contracting in one real foliation direction and expanding in the other. If the local stable orientation is preserved, so is the unstable one because the ambient surface map is positive; the local displaced vector index is \(-1\). If both reverse, it is \(+1\). Equivalently take the actual appropriate ordinary orientation lift of this fixed-point chart and use the same oriented local index rule as in §1. Thus the contribution to the downstairs Lefschetz sum from the regular fixed points is minus \(S_k^{\rm sign}\). On the actual closed fibre its Lefschetz number is \(2-\operatorname{Tr}(A^k)\), so (4) gives the second formula of (1).

The actual orientation-preserving-foliation lift fixes both elevations of a base regular fixed point exactly when that point preserves its actual orientation under the \(k\)-th iterate, and fixes neither otherwise. Let \(\widetilde R_k\) be its true number of regular fixed points. Then
\[
                 \widetilde R_k=R_k+S_k^{\rm sign}.
\]
Every actual point counted here is isolated and the counts are finite by the same compact pseudo-Anosov argument as in the all-even register. For the genuine orientation-preserving-foliation lift all its regular fixed points have index \(-1\), and its actual homology trace is \(\operatorname{Tr}(A^k)+\operatorname{Tr}(B^k)\) by the rational splitting of the real involution lattices. Applying the actual lifted Lefschetz theorem thus gives
\[
       \widetilde R_k=\operatorname{Tr}(A^k)+\operatorname{Tr}(B^k)
                                   -2+\widetilde{\mathcal S}_k .
\]
Subtract the known expression for \(S_k^{\rm sign}\): the real downstairs trace cancels, leaving \(R_k=\operatorname{Tr}(B^k)+\widetilde{\mathcal S}_k-\mathcal S_k\). Equation (5) proves the first formula of (1).

Ordinary characteristic determinants give \(\sum_{k\ge1}\operatorname{Tr}(A^k)t^k/k=-\log P_A(t)\) and the identical \(B\) formula. The ordinary logarithmic substitutions for each actual orbit in (1) are
\[
 \sum_{m\mid k}\frac{m\epsilon^{k/m}t^k}{k}=-\log(1-\epsilon t^m),
 \qquad
 -\sum_{m\ell\mid k}\frac{mr\,t^k}{k}
                             =\frac r\ell \log(1-t^{m\ell}).
\]
The unsigned first case gives \(-\log(1-t^m)\) when \(\epsilon=1\), and the constant \(-2\) in the signed point formula contributes \(2\log(1-t)\). Exponentiation in the ordinary ring of formal series over \(\mathbb Q\) gives exactly (2). The term \(r/\ell\) is a genuine positive integer. In particular the unknown anti action enters the ordinary point function explicitly, and its permitted arithmetic reductions are those of the preceding orienting-cover theorem; we do not replace it by the ordinary Alexander polynomial.

## 3. Genuine least periods and the consistency test

Each actual regular orbit of least period \(d\) contains \(d\) genuine points. At a multiple \(k\) of \(d\), these \(d\) points are fixed, and their actual orientation character of the \(k\)-th iterate is the \((k/d)\)-th power of their genuine return sign. Hence
\[
 R_k=\sum_{d\mid k}d(N_d^++N_d^-),\qquad
 S_k^{\rm sign}=\sum_{d\mid k}d\bigl(N_d^++(-1)^{k/d}N_d^-\bigr).
\]
This proves the ordinary and signed orbit identities
\[
     Z(t)=\prod_{d\ge1}(1-t^d)^{-(N_d^++N_d^-)},\qquad
     Z_{\rm sign}(t)=\prod_{d\ge1}
                        (1-t^d)^{-N_d^+}(1+t^d)^{-N_d^-}.
\]
These are formal identities with only finitely many factors affecting each degree. Rewrite \(1+t^d=(1-t^{2d})/(1-t^d)\), and use uniqueness of the Euler-product exponents of a series of constant coefficient one (determine the first remaining factor recursively, or use ordinary Möbius inversion on the logarithm). This gives (3) with precisely the indicated additional \(d/2\) term, and all the nonnegative integer conditions stated there. The test is necessary for the actual downstairs map at every integer period, not just at finitely many periods or a numerical stretch range.

For comparison, the two actual orientation-double lifts satisfy a ratio identity with their anti characteristic polynomial eliminated. If \(Z_+(t)\) and \(Z_-(t)\) are their genuine regular periodic orbit zeta functions, an orientation-preserving downstairs orbit of length \(d\) lifts under \(\widetilde\phi_+\) to two ordinary orbits of length \(d\), while a reversing one lifts to one orbit of length \(2d\). For \(\widetilde\phi_-\) these choices are exchanged when \(d\) is odd and unchanged when \(d\) is even, by the real deck factor \(\tau^d\). Thus
\[
                  \frac{Z_+(t)}{Z_-(t)}
                    =\prod_{d\ {\rm odd}}
                        \left(\frac{1+t^d}{1-t^d}\right)^{N_d^+-N_d^-}.
\]
Also \(Z_+(t)=Z(t)Z_{\rm sign}(t)\) by the genuine point-count identity above. The stronger full-period formulas (1)–(3) recover both classes of true downstairs regular orbit when the actual anti action and singularity return data are supplied. They do not classify the possible integral anti actions, infer that the genuine orientation cover is a particular known three-manifold, or recognize a hypothetical source that passes the test. \(\square\)
