# Winding two: an exact semisimple dihedral model excludes all but finitely many marked offsets

Use the genuine reciprocal figure-eight original-group compiler at \(k=2\epsilon\), \(\epsilon=\pm1\), in the physically [Casson-aligned chart](poincare-r03-native-figure-eight-single-page-framing-casson-sign-calibration.md), with \(n=4k\) and \(\psi=\operatorname{Ad}_{v_0^n}\phi_0\). In particular this chart is available for the high-norm branch under the putative original simple-connectivity premise. Define the integer marked offset \(b_0\) below. Put
\[
 Q(w)=w^8+w^7+2w^6+3w^5+3w^4+3w^3+2w^2+w+1,\qquad
 N=|b_0-48\epsilon|.
\]
The actual \(N\) is odd. If \(\left|\operatorname{Res}(Q,w^N-1)\right|>17\), there is a genuine nontrivial representation of the original group into \(\mathrm{PSL}_2\) of a finite field. Only finitely many \(N\) escape this test, effectively in principle. Sections 1–3 give the basic model and finiteness; §4 supplies the all-prime integral refinement. This is a finite set of **offsets**, not a finite set of primitive slopes or an upper bound on their norms. The [complete odd unipotent-dihedral test](poincare-r03-native-figure-eight-winding-two-unipotent-dihedral-forces-characteristic-seventeen.md) is used only at the remaining unipotent specialization.

## 1. Literal infinite-dihedral offset in the physical page

Work first in the abstract infinite dihedral group \(\langle r,S\mid S^2=1,\ SrS=r^{-1}\rangle\). Use the three initial page pairs \((r,S),(S,r),(S,rS)\) with the true fixed commutator \(v_0=r^2\). For an actual phase apply its same word to the lower evaluation and to the evaluated **untwisted** return inverse \(\phi_0^{-1}\). On the three nonzero parity types the untwisted return is a three-cycle, conjugated by the phase permutation. There is exactly one of the three seeds for which the two resulting first letters are reflections: an oriented three-cycle has precisely one directed edge between the two reflection-first parity types. If those first letters are \(r^i S,r^{i'}S\), put \(b_0=i'-i\). The difference is unchanged by simultaneous translation of all reflection offsets, so normalize the lower first letter to \(S\); the upper one is \(r^{b_0}S\). No congruence of the phase is assumed. A terminal companion shear does not change either first letter, and a boundary turn conjugates both pairs by the same power of \(v_0\), also leaving \(b_0\) unchanged.

The actual return inverse is the untwisted one followed on evaluations by simultaneous conjugation with \(r^{-2n}\). Thus the true upper offset in the normalized lower pair is \(b=b_0-4n=b_0-32\epsilon\). The two physical companion letters, as actual infinite-dihedral words, necessarily give one of
\[
   (S,r),\ (r^bS,r^{b+1}S)
   \quad\text{or}\quad
   (S,rS),\ (r^bS,r).
\]
Indeed they have opposite parity; the fixed commutator is \(r^2\) and compares twice the indicated rotation parameter or reflection-offset difference. These identities can therefore be specialized to any matrix pair realizing \(r,S\), including finite rotations of even order. Nothing here requires an algebraic characterization of all semisimple targets.

## 2. Exact semisimple algebraic witness

Over the ring with \(2,17\) inverted take \(a,c\) satisfying
\[
  P(a)=256a^8-448a^6+256a^4-48a^2+1=0,\qquad
  c^2-\epsilon\,\frac{2304a^6-2816a^4+848a^2-26}{17}\,c+1=0.
\]
In particular \(c\) is invertible, its inverse being the middle coefficient with positive sign minus \(c\). Set
\[
 S=\operatorname{diag}(1,-1),\quad
 r=\begin{pmatrix}a&1\\a^2-1&a\end{pmatrix},\quad
 R'=\begin{pmatrix}a&c\\(a^2-1)c^{-1}&a\end{pmatrix},\quad
 J=R' r S,\quad H=J^{2\epsilon}S,\quad A=H^2 .
\]
The exact polynomial reductions checked by the accompanying [replay](poincare-r03-native-figure-eight-winding-two-semisimple-dihedral-detects-all-but-finitely-many-offsets-check.py) are
\[
        A r=R'A,\qquad
        J(Hr^{-2})^2\ \text{is projectively equal to } A,\qquad
        A^{-1} S A=-r^{16\epsilon}S .
\]
For reproducibility these are just sequential division by the monic polynomial in \(c\) and then the monic multiple \(P(a)/256\) in \(a\); they verify polynomial identities away from \(2,17\) without an unverified characteristic-zero denominator clearing. The second identity checks all six cross products of matrix entries; the matrices are invertible. The two \(r,R'\) determinants are one, \(S,J,H\) have determinant \(-1\), and \(A\) has determinant one. All operations therefore make sense projectively; a finite residue field can be extended by a square root of \(-1\) to put the determinant-minus-one representatives in the projective special linear group.

For the actual phase \(b\), whenever \(r^{b-16\epsilon}\) is projectively trivial, the last displayed identity means that \(A\) conjugates its exact upper first letter \(r^bS\) to the lower \(S\). Then the true accessory equation in either parity case of §1 gives \(A t'A^{-1}t^{-1}=R' r S=J\). The formula \(H=J^k S\) is precisely the actual \(H\), and \(J(Hr^{-2})^2=A\) projectively is exactly the second square with its genuine \(v_0=r^2\). Thus every original relation is satisfied by the genuine stable \(A\), not by a page-only representation.

If \(u\) is an eigenvalue of \(r\), put \(w=u^2\). The identity \(Q(u^2)=u^8P((u+u^{-1})/2)\) is literal. For a prime \(p\ne2,17\) dividing the stated nonzero resultant, there is a root \(w\) of \(Q\) and \(w^N=1\) in a finite extension of \(\mathbb F_p\); for \(N=0\) one can take any \(p\ne2,17\) and a root of \(Q\). Take a square root \(u\), set \(a=(u+u^{-1})/2\), then adjoin a root \(c\) of the displayed quadratic. These are actual finite field extensions. Since \(Q(1)=17,\ Q(-1)=1\), neither \(w=1\) nor \(w=-1\) occurs. Thus \(r\) has distinct eigenvalues, \(r^{b-16\epsilon}\) is scalar, and its true commutator \(r^2\) is projectively nonidentity. The representation of the original group is nontrivial. In the aligned chart \(b-16\epsilon=b_0-48\epsilon\), as asserted.

## 3. Why the exceptional offset set is finite, and why the slope set need not be

The monic reciprocal \(Q\) is irreducible modulo \(3\) (the replay verifies the finite-field gcd and Frobenius criterion), hence irreducible over the rationals. It is not one of the cyclotomic polynomials of degree eight, and a root \(w\) is consequently a nontorsion algebraic unit. Let \(S_0\) be the infinite places and all finite places over \(2,17\) of \(\mathbb Q(w)\). For \(N>0\), the norm of \(1-w^N\) is the indicated resultant up to sign, and is nonzero. If this absolute norm has no prime factor outside \(2,17\), then \(1-w^N\) is an \(S_0\)-unit. The pair \((w^N,1-w^N)\) solves the classical effective \(S\)-unit equation \(x+y=1\) (see the theory and exact algorithm in [Alvarado–Koutsianas–Malmskog–Rasmussen–Roe–Vincent–West](https://arxiv.org/pdf/1903.00977), §§1–3). Non-torsion makes the solutions for different positive \(N\) distinct. This proves a finite exceptional offset set and gives an effective algorithm in principle. No all-range solution of that unit equation is represented as completed. The replay finds exactly the following offsets \(N\) in \(1\le N\le1000\) with no prime factor outside \(2,17\):
\[
   1,2,3,4,5,6,7,9,10,11,13,15,17,18,20,23,30 .
\]
This is a bounded arithmetic replay, not the claim that this is the whole finite exception set.

Finally \(L^2\) and \(R^2\) commute on **every** generating pair in the abstract infinite dihedral pair set with fixed commutator \(r^2\). The former changes only the reflection offset when the first letter is a rotation, and the latter changes only the reflection offset when the second letter is a rotation; they preserve the three types and shift disjoint types. The actual phase word \([L^2,R^2]\) therefore fixes both evaluated pairs and preserves \(b_0\) under every repetition. In sequential column convention its integral matrix is \(\bigl(\begin{smallmatrix}21&-8\\8&-3\end{smallmatrix}\bigr)\), of trace \(18\). Its eigenline slopes satisfy \(u^2-3u+1=0\), different from the null lines \(u^2+u-1=0\) of the genuine figure-eight quadratic \(\det(x,Fx)\). A primitive integral first column is not a stable eigenvector. Repeatedly appending this word therefore keeps the offset but sends the absolute page norm to infinity. This explains exactly why the effective finite offset theorem does not yet close winding two, even after the previously verified bounded page-norm exclusion.


## 4. Every nonunit geometric sum is detected, including primes above two and seventeen

In fact every actual \(b_0\) and \(N\) are odd, and the sufficient test strengthens to
\[
     \boxed{\quad \left|\operatorname{Res}(Q,w^N-1)\right|>17 .\quad}
\]
For parity pass to the abelian order-four quotient of the infinite dihedral group by \(\langle r^2\rangle\). Each initial pair gives an isomorphism from the mod-two page group to this quotient. The two first page vectors are independent modulo two: they are an actual primitive nonzero vector and its image under the true order-three return with no invariant nonzero vector. For the chosen reflecting pair they must therefore project to the two *different* reflection classes \(S,rS\). This says their offset difference is odd. The correction \(48\epsilon\) is even.

For the strengthened test take a prime ideal of \(\mathbb Q(w)\) dividing \(1+w+\cdots+w^{N-1}\), which exists when the boxed inequality holds since \(Q(1)=17\). Extend the prime to the field containing the chosen square root \(u^2=w\) and a root \(c\) of §2, as needed below. If \(w\equiv1\) at that prime then the residue characteristic is \(17\) and the geometric sum reduces to \(N\). Thus \(17\mid N\), and the [exact characteristic-seventeen unipotent solution](poincare-r03-native-figure-eight-winding-two-unipotent-dihedral-forces-characteristic-seventeen.md), §1, applies because its required offset \(b=\mp1\) equals \(16\epsilon\) modulo seventeen. If \(w\not\equiv1\), then \(w^N=1\) in the residue field and \(w\not\equiv-1\) by \(Q(-1)=1\). This is ideal for the genuine semisimple reduction. For residue characteristics other than two and seventeen §2 already proves it. The following two integrality checks show that no prime is lost in the remaining semisimple cases.

Put \(t=u+u^{-1}=2a\) and \(P_t(t)=t^8-7t^6+16t^4-12t^2+1\). At a prime above seventeen with \(w\ne1\) in the residue field, \(t^2-4=(u-u^{-1})^2\) is a unit. The exact integer polynomial identity modulo \(P_t\) is
\[
 (t^2-4)(36t^6-176t^4+212t^2-26)
    \equiv -34(t^2-2)(2t^4-6t^2+1).
\]
The apparently divided coefficient \(c+c^{-1}\) from §2 is therefore integral at this prime. Its monic quadratic makes \(c\) and \(c^{-1}\) integral there. All matrices in §2 are then integral and invertible at the prime, and their literal equalities and projective cross products reduce.

At a prime above two, use instead the actual eigenbasis of \(r\), whose coordinate vectors before reduction are \((1,\delta)\) and \((1,-\delta)\) with \(\delta=(u-u^{-1})/2\). The new \(r\) is \(\operatorname{diag}(u,u^{-1})\), and the new \(S\) swaps the two coordinates. Set
\[
                U=\epsilon(18t^6-88t^4+106t^2-13)/17,
                  \qquad c+c^{-1}=2U.
\]
Here \(U-1\) is in the ideal generated by \(2\) in the local valuation ring (all the nonconstant coefficients are even and the denominator is a unit). The transformed \(R'\) has diagonal entries \((t\pm(u-u^{-1})U)/2\), both integral since \(U\equiv1\pmod{2}\). Its off-diagonal entries are the opposite signed pair \(\pm (u-u^{-1})(c-c^{-1})/4\). The squared identity
\[
     (c-c^{-1})^2=4(U^2-1)
\]
and \(U-1,U+1\in 2\mathcal O\) imply \(c-c^{-1}\in 4\mathcal O\) by the valuation. Thus the transformed \(R'\), as well as \(r\) and \(S\), is integral and has unit determinant. The same exact original equations survive reduction in this chart. Here \(Q(1)=17\) is odd, so the reduced \(\gamma=r^2\) is not scalar. The argument is at the actual extended prime valuation ring; it does not formally divide by two in characteristic two.

This proves the strengthened all-prime criterion. For \(N\le1000\) the same exact replay now leaves only the **odd** values \(1,3,5,7,9,11,13,23\), each with resultant absolute value exactly \(17\). They are not asserted to be an exhaustive list for all \(N\), nor are they misses for other representations. The effective finite-exception argument of §3 still applies (it now only needs finite places above \(17\)), and the unbounded-norm offset-preserving kernel example is unchanged.