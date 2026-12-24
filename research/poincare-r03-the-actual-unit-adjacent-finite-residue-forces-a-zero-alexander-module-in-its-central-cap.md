# The actual unit-adjacent finite residue forces a zero Alexander module in its central cap

Use the supplied actual generic odd opposite-lid finite branch, \(p\ge7\) odd, with actual equivariant cap \(H\), actual opposite order \(n>1\), and \(q=2\). Keep the original boundary-fixed product-bank marking and the actual loops \(C,D\) in its four-holed interface. The same statement also applies to \(2q\equiv1\pmod p\) after reversing the marked choice of product lids as described below. With the precise variables and marked coefficient pair \(c(s),d(s)\) of the [actual generic integral factorization](poincare-r03-the-actual-generic-odd-opposite-lid-exterior-has-a-marked-integral-alexander-factorization.md), the full Laurent equations forced by a finite original are
\[
                 c(s)\in\{\,\pm s^j:j\in\mathbb Z\,\},
                 \qquad
                 \frac{d(s)}{c(s)}=s^{(n-1)/2}(s-1).
\]
In particular the genuine central stage \(M=H[C]\) has zero integral Alexander module. Its commutator subgroup is perfect and all its finite cyclic covers have integral first homology \(\mathbb Z\). If this actual stage fibers, then it is a true solid torus. No implication from Alexander polynomial one to solid-torus topology is asserted without that extra hypothesis.

## 1. Compare the actual three Laurent residue blocks, not just roots of unity

The [genuine critical surgery comparison](poincare-r03-a-finite-generic-odd-equivariant-daughter-satisfies-an-exact-critical-charge-and-alexander-gate.md) and [actual cable exclusion](poincare-r03-the-actual-generic-odd-critical-alexander-register-excludes-every-cable-comparator.md) leave the ordinary torus comparator \(T(p,n)\). Here \(n\) is odd and coprime to \(p\) by the actual two-lens theorem. At \(q=2\), the fixed product-bank word really is \(b=xy^{(p+1)/2}xy^{(p-1)/2}\): the second \(x\) occurs after exactly \(\lceil p/2\rceil\) old \(y\)-steps. Thus the actual upper access \(D=x^{-1}b\), in the variables \(u=t^n,\ s=t^p\), has coefficient \(B(u)=u^{(p+1)/2}\), since \(J(u)=(u^{q-1}-1)/(u-1)=1\). Write \(L=n(p+1)/2\). Cancelling the same symmetric torus Alexander factor in the two exact polynomial identities leaves
\[
  1+t^{-(p+n)/2}(s-1)(u-1)
       =\eta t^h\bigl((1-u)d(s)-t^L c(s)\bigr)
          \quad\text{in }\mathbb Z[t^{\pm1}]
\]
for some actual Laurent unit \(\eta t^h\), \(\eta=\pm1\). This is cancellation of polynomials before evaluation; the two sides are not being identified only modulo \(t^p-1\).

Separate Laurent exponents by residues modulo \(p\). The left has exactly the three nonzero blocks at \(0,-n/2,+n/2\); in these residue labels division by two means multiplication by its inverse modulo \(p\). The two correction blocks are nonzero because \(s-1\ne0\) as a polynomial. The right has the translated possible residues \(h,h+n,h+n/2\), since \(L\equiv n/2\pmod p\), so all three do occur. The three residues in each set are distinct. Moreover their arithmetic-progression center is unique: a second center in \(\{0,\pm n/2\}\) would give \(3n/2\equiv0\pmod p\), impossible for \(p\ge7\) and \(\gcd(p,n)=1\). Therefore \(h+L\equiv0\bmod p\); write \(h=-L+pj\). Comparison in the center block gives \(1=-\eta s^j c(s)\). Removing that block leaves the two correction blocks. Cancel the nonzero \(1-u\) in their exact Laurent equality to obtain
\[
           c(s)=-\eta s^{-j},\qquad
           d(s)=-\eta s^{(n-1)/2-j}(s-1).
\]
The common unknown Laurent unit cancels in their ratio. The sign of this ratio depends on using the actual \(C=[x,y]\) and \(D=x^{-1}b\) choices of the stated factorization; no relabeling of those loops was used in the coefficient comparison.

For the reciprocal case, the same supplied physical \(R\) can be read from the opposite lid. Use the old upper directed foot \((q,p)\) first. Choose a new second vector with determinant \(-1\) in the old basis; the old lower \((1,0)\) then has coordinates \((q',p)\) with \(q'\equiv q^{-1}\pmod p\). For example if the second vector is \((A,B)\) with \(qB-pA=-1\), these coordinates are \((-B,p)\); adding an integral multiple of the first vector to the second normalizes \(q'\) as needed. This determinant change paired with reversing the interval is an orientation-preserving rechart of the same product, and the literal \(W\) feet merely exchange names. The same odd involution preserves both lids and restricts to the elliptic map in either torus basis; reversing the transverse \(W\) coordinate reads the same odd joining of fixed arcs backwards. Nothing about the actual cap is replaced. The boundary-fixed construction of the marked \(x,C,D\) is then used in that new chart with \(q'=2\). The consequence for the actual central 2-handle \(H[C]\) is unchanged, since its attaching rim is the same common vertical-boundary circle.

## 2. Transfer the unit to the genuine central 2-handle stage

The actual rim \(C\) is nonseparating on the closed old genus-two level: its two pants sides in the four-holed interface reconnect through each of the two true strip annuli. Attaching its true 2-handle therefore gives one real torus boundary. In the genuine \(H\)-basis \(E,F\) of the factorization, \(C_H\) has primitive homology \(\pm[E]\); the primitive map for the new \(M=H[C]\) sends \(F\) to one and \(E\) to zero. Its associated connected infinite cyclic cover starts with the actual lifted graph of \(H\). Its first homology is free of rank one over \(\mathbb Z[s^{\pm1}]\) on the zero-weight \(E\)-edge, because the \(F\)-edge has boundary \(s-1\). The truly attached 2-handle and its translates add precisely the one Laurent relation \(c(s)E=0\), the marked Fox chain of its actual attaching word. Therefore
\[
                  H_1(M_\infty;\mathbb Z)
                     =\mathbb Z[s^{\pm1}]/(c(s))=0 .
\]
This gives the full module, not just its order polynomial. The kernel of the primitive map is the commutator subgroup because \(H_1(M)=\mathbb Z\); the displayed vanishing makes that kernel perfect. In any actual cyclic cover corresponding to \(m\mathbb Z\), the quotient by this same perfect subgroup is \(m\mathbb Z\), so its own abelianization is \(\mathbb Z\).

If \(M\) has a bundle map over the circle with connected fibre, its associated primitive integral character is the preceding one up to sign because \(H_1(M)=\mathbb Z\). The associated actual infinite cyclic cover is then a product of the compact fibre with \(\mathbb R\). Its vanishing first homology forces that connected orientable fibre with nonempty boundary to be a disk. The orientable disk mapping torus is an actual solid torus. This is only a consequence for a supplied fibration of the true central stage, and does not supply that fibration or settle either residual slope.
