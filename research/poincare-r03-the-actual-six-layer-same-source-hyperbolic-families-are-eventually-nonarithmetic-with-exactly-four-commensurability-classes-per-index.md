# The actual six-layer same-source hyperbolic families are eventually nonarithmetic with exactly four commensurability classes per index

**R620 — a stronger global necessary geometric reduction using classical lattice finiteness and the marked cusp expansion.** Let \(Q\) be a hypothetical nonstandard closed oriented irreducible simply connected three-manifold and keep the genuine fixed hyperbolic two-exterior parent \(\widetilde M\to M\) and all six actual marked recipient families of [the verified same-source six-layer theorem](poincare-r03-every-hypothetical-nonstandard-simply-connected-prime-has-one-hyperbolic-two-layer-parent-with-infinite-six-layer-signed-reciprocal-families.md). In its actual preferred universal cusp basis the ordinary cover lattice is \((\widetilde\mu,\widetilde\lambda)\mapsto(3\mu,\lambda)\). With the same true notations, for every sufficiently large signed \(|n|\) all six actual hyperbolic recipients
\[
\begin{array}{c|c|c}
&\text{ordinary layer}&\text{upper degree-three layer}\\ \hline
\text{nonfree}&Z_n=M(\mu+n\lambda)&Z_{3,n}=\widetilde M(\widetilde\mu+3n\widetilde\lambda)\\
\text{free sign }+&Y_{n,+}=M(3\mu+(3n-1)\lambda)&X_{n,+}=\widetilde M(\widetilde\mu+(3n-1)\widetilde\lambda)\\
\text{free sign }-&Y_{n,-}=M(3\mu+(3n+1)\lambda)&X_{n,-}=\widetilde M(\widetilde\mu+(3n+1)\widetilde\lambda)
\end{array}
\]
are nonarithmetic. Among these six at that same actual \(n\) there are **exactly four commensurability classes**, even when commensurability allows reversal of orientation. They are
\[
        \{Z_n\},\quad\{Z_{3,n}\},\quad
              \{Y_{n,+},X_{n,+}\},\quad\{Y_{n,-},X_{n,-}\}.
\]
Moreover all upper recipients \(\widetilde M(\widetilde\mu+q\widetilde\lambda)\) with sufficiently large positive \(q\) are pairwise noncommensurable, and similarly for sufficiently large negative \(q\) separately. Lower nonfree recipients \(Z_n\) are likewise pairwise noncommensurable on either sufficiently long fixed sign. There is an infinite subsequence of positive indices (and separately negative indices) for which the four classes at one index are all distinct from the four classes at every other chosen index. This strengthens the genuine earlier positive-homeomorphism distinction. All true covering and source-quotient markings of the six-layer theorem are unchanged; no forcing of arithmeticity, finiteness of the source group, or recognition of \(Q\) is asserted.

## 1. Actual bounded-volume families and the commensurability ratio gap

Write \(V=\operatorname{vol}(M)>0\). These are the true complete finite-volume hyperbolic manifolds of the earlier theorem. Because their actual ordinary cover has degree three, \(\operatorname{vol}(\widetilde M)=3V\). The genuine six recipient sequences are all hyperbolic beyond a fixed threshold, have volumes strictly below the corresponding parent volume, and converge to \(V\) or \(3V\) on their respective levels. In addition all these actual closed recipients over all sufficiently large \(|n|\) are pairwise distinct up to positive homeomorphism by the previous actual short-core and slope result. In particular each actual isometry conjugacy class in \({\rm PSL}_2(\mathbb C)\) occurs at most once in that indexed set.

Use Armand Borel, [*Commensurability classes and volumes of hyperbolic 3-manifolds*, Ann. Sc. Norm. Sup. Pisa (4) 8 (1981), Theorem 8.2, printed p.26 / physical p.27](https://www.numdam.org/article/ASNSP_1981_4_8_1_1_0.pdf#page=27). It proves finiteness, up to conjugacy, of arithmetic lattices of a given bounded covolume in the specified Lie group; take here the actual group \({\rm PSL}_2(\mathbb C)\) (equivalently \({\rm PGL}_2(\mathbb C)\) as a complex Lie group). Its Haar covolume in a fixed normalization is a fixed constant times the genuine three-dimensional hyperbolic orbifold volume. Our entire genuine long family has that common bound \(3V\). Therefore only finitely many of these pairwise positive-distinct recipients can be arithmetic. Enlarging their common slope threshold excludes these exceptions, proving nonarithmeticity of all six rows.

For a nonarithmetic lattice \(\Gamma<{\rm PSL}_2(\mathbb C)\), the Margulis commensurator theorem makes its full orientation-preserving commensurator a discrete lattice containing \(\Gamma\) with finite index. This exact application to hyperbolic 3-manifold groups is recalled in [Borel, §1, printed p.4 / physical p.5](https://www.numdam.org/article/ASNSP_1981_4_8_1_1_0.pdf#page=5), which also records the resulting unique biggest group in its concrete commensurability class. For a pair of commensurable actual oriented hyperbolic manifolds one may conjugate their lattices into a common concrete class, using hyperbolic rigidity for their common cover. If the comparison allows reversal of orientation, conjugate one lattice by an orientation-reversing hyperbolic isometry first, which does not change its volume or arithmetic status. Both then lie in the same discrete orientation-preserving commensurator, both with finite index. The common quotient orbifold has volume at least a fixed \(\upsilon>0\) by the Kazhdan--Margulis positive covolume bound for this Lie group, also explicitly recalled in [Borel, §8.8, printed p.28 / physical p.29](https://www.numdam.org/article/ASNSP_1981_4_8_1_1_0.pdf#page=29). Accordingly, if the two actual nonarithmetic manifolds \(P,P'\) have volumes at most \(3V\), commensurability implies
\[
                    \frac{\operatorname{vol}(P)}{\operatorname{vol}(P')}
                    \in\left\{\frac{a}{b}:\
                            1\le a,b\le \left\lfloor 3V/\upsilon\right\rfloor\right\}.
\]
Indeed the numerator and denominator are their actual covering indices over that common orbifold. The set is finite, uniformly over all the actual recipients. Thus for recipients on the same level whose volumes are sufficiently near the fixed positive parent volume, commensurability forces the volume ratio to be **exactly one**; for a genuine upper versus lower comparison sufficiently near their limits \(3V,V\), it forces the upper/lower ratio to be **exactly three**. This is a norm gap for the actual bounded-volume nonarithmetic families, not a claim that arbitrary close-volume hyperbolic manifolds are distinct without controlling their volumes or arithmeticity.

## 2. The marked Neumann--Zagier expansion distinguishes the actual close slopes

Use the actual lower cusp torus of \(M\). Choose its Euclidean complex coordinate up to similarity so its true meridian is the vector \(1\) and its true longitude the vector \(\tau\), with \(\operatorname{Im}\tau>0\) after choosing the orientation of the Euclidean coordinate consistently with this basis. The actual area is then \(\operatorname{Im}\tau\). This choice concerns the real metric torus similarity and changes neither length nor the underlying preferred slopes. The true ordinary covering lattice in it is generated by \(3,\tau\), so the upper cusp shape in its indicated preferred basis is exactly \(\widetilde\tau=\tau/3\), not an independently chosen cusp shape. Set
\[
           C=\pi^2\operatorname{Im}\tau>0,\qquad D(x)=|1+x\tau|^2
                    \quad (x\in\mathbb R).
\]

The primary Neumann--Zagier, [*Volumes of hyperbolic three-manifolds*, Topology 24 (1985), Theorem 1A, printed p.307 / physical p.1](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1), defines the genuine normalized quadratic slope length \(Q(p,q)=|p+q\tau|^2/\operatorname{Im}\tau\) and proves for genuine long primitive surgeries
\[
         \operatorname{vol}(M(p\mu+q\lambda))
              =V-\frac{\pi^2\operatorname{Im}\tau}{|p+q\tau|^2}
                         +O((p^4+q^4)^{-1}).
\]
In particular the error for these true fixed-first-coordinate long rows is \(O(|q|^{-4})\), not merely an unquantified \(o(|q|^{-2})\). Apply the theorem in each fixed actual parent, so its constants are fixed once and for all for these comparisons. Substitution of the genuine upstairs shape \(\tau/3\) gives
\[
\begin{aligned}
      Z(n):=\operatorname{vol}(Z_n)
             &=V-\frac{C}{D(n)}+O(|n|^{-4}),\\
      U(q):=\operatorname{vol}\bigl(\widetilde M(\widetilde\mu+q\widetilde\lambda)\bigr)
             &=3V-\frac{C/3}{D(q/3)}+O(|q|^{-4}).
\end{aligned}
\]
There is no hyperbolic orbifold surgery expansion needed here: these are the ordinary primitive **manifold** surgeries on the two actual parent exteriors.

First, the three upper recipients at the same \(n\) have exact slopes \(q=3n-1,3n,3n+1\). In fact \(U(q)\) is strictly increasing for all large positive integers \(q\), and \(U(-q)\) is strictly increasing for all large positive integers \(q\). Here is the explicit estimate justifying this despite the error. The positive quadratic \(G(q)=D(q/3)\) has leading coefficient \(|\tau|^2/9>0\), so \(G(q+1)-G(q)\) is asymptotic to \(2|\tau|^2q/9>0\) as \(q\to+\infty\), while \(G(q+1)G(q)\) is asymptotic to \(|\tau|^4q^4/81\). The leading difference
\[
       \frac{C}{3}\left(\frac1{G(q)}-\frac1{G(q+1)}\right)
\]
is thus strictly positive of order \(q^{-3}\). The difference of the two error terms is \(O(q^{-4})\), so the claimed strict inequality holds beyond a uniform threshold. Replacing \(q\) by \(-q\) changes the linear coefficient of the quadratic but not its positive leading coefficient, giving the same result on the negative side. Exactly the same proof for \(D(n)\) gives strict monotonicity of \(Z(n)\) on sufficiently large positive \(n\), and of \(Z(-n)\) on sufficiently large positive \(n\). By the finite ratio gap from §1 this proves pairwise noncommensurability of all the upper recipients on either fixed long sign, independently of their residue row, and of all the lower nonfree recipients on either fixed long sign. In particular the three upper recipients at each large signed \(|n|\) are in three distinct commensurability classes.

Second, at that same \(n\) compare its genuine nonfree lower recipient to any of the three upper recipients, writing \(q=3n+s\) with \(s\in\{-1,0,1\}\). Since \(D\) is a fixed quadratic with positive leading coefficient,
\[
          D(n+s/3)=D(n)+O(|n|),\qquad
          \frac1{D(n+s/3)}=\frac1{D(n)}+O(|n|^{-3}).
\]
These estimates are uniform over the three \(s\)'s and both signs. Therefore
\[
               U(3n+s)-3Z(n)=\frac{8C}{3D(n)}+O(|n|^{-3})>0
\]
for all sufficiently large \(|n|\), since the positive leading term is of order \(n^{-2}\). This comparison uses the exact true branch-cover marking: the loss of upper volume at the corresponding primitive slope is one third of the downstairs primitive leading decrease, not three times that decrease. In particular the nonfree lower recipient cannot be commensurable with any of these three upper recipients, because their upper/lower volume ratio tends to three and §1 would force exact equality \(U(3n+s)=3Z(n)\).

The two genuine free pairs, however, are literally commensurable by their actual ordinary degree-three covering maps. Their actual volume equalities \(\operatorname{vol}(X_{n,\pm})=3\operatorname{vol}(Y_{n,\pm})\) also follow by that genuine cover. Thus all six manifolds at this \(n\) split into precisely the four claimed classes: the three distinct upper classes, with the two true free partners, and the separate nonfree lower class. Transitivity of commensurability rules out any other comparison. No cross-index nonfree-lower versus upper volume identity is presumed or needed.

## 3. Infinite choice with no commensurability overlap between indices

Each fixed nonarithmetic commensurability class contains only finitely many oriented hyperbolic manifolds of volume at most \(3V\). Indeed all their orientation-preserving lattices embed up to conjugacy in its fixed discrete commensurator, with index bounded by \(3V\) divided by that orbifold's positive volume. It is finitely generated (in our case it has a genuine compact hyperbolic manifold finite-index subgroup, with finitely generated fundamental group), hence has only finitely many subgroups of any bounded finite index. Allowing orientation reversal adds at most the corresponding conjugate class, and rigidity then gives only finitely many actual homeomorphism types in the given bound.

The original genuine six-layer theorem makes the total collection for all long signed \(|n|\) pairwise positive-homeomorphism-distinct. Starting with any sufficiently large positive index, each of its four commensurability classes therefore excludes only finitely many further indices in this true collection. Inductively discard those finitely many at each finite stage and choose a larger positive index. This constructs infinitely many indices with their respective four classes all pairwise disjoint across different chosen indices; the same argument works on the negative side. There is no assertion that the original all-index collection has this stronger cross-index property without thinning. The actual same-source sphere quotients, free or branched top-layer relationships, homology signs and preferred slopes are precisely those of the earlier genuine six-layer construction throughout. This is an infinite nonarithmetic same-source conditional reduction, not a general recognition of the hypothetical \(Q\). \(\square\)
