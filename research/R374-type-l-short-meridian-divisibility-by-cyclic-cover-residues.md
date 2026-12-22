# True Type L winding constraints on low-contact meridians

Let \(B_C\) be the actual Type L exterior handlebody: an orientable product lid with two actual annular solid-torus leaves of absolute windings \(m,n\ge2\), with \(\gcd(m,n)=1\). Let \(d\) be its actual old cuff. For any genuine meridian \(D\subset B_C\) write \(p=i(\partial D,d)\) and \(a=\langle\partial D,d\rangle\) with any orientation choices. Then
\[
                        p<n\ \Longrightarrow\ m\mid a,\qquad
                        p<m\ \Longrightarrow\ n\mid a.
\]
In particular any signed-one disk has \(p\ge\max(m,n)\). These are geometric intersection bounds, not bounds on a chosen unreduced diagram. In the actual simply connected mixed full-twisted/Type L case, coprimality is automatic by the [old triangle quotient](R276-actual-winding-three-triangle-quotient-and-cuff-homology.md), since the full twisted opposite cuff has divisibility two.

## 1. The actual relator and the cyclic track

Write the product base as an orientable genus \(r\) surface with three cuffs. Choose the actual based peripheral loops by disjoint stems to the two leaf annuli and use a standard handle basis \(a_1,b_1,\ldots,a_r,b_r\). The actual side group is the tree amalgam of the base free group and the two leaf solid tori. In its presentation the two interior cuffs equal \(u^m,v^n\) respectively (orient the true transported leaf core generators \(u,v\) as needed). Eliminate those two base generators; \(a_i,b_i,u,v\) are a genuine free group basis of the side. In these markings the oriented old cuff or its inverse, up to a based conjugacy, reads
\[
               R=\left(\prod_{i=1}^r[a_i,b_i]\right)u^mv^n .
\]
This is the actual three-cuff surface relation followed by the literal annular inclusions; no freeness assumption on an independently baselined old span is used. Reordering the peripheral stems, reversing orientations, or reversing the old boundary word does not change the divisibility statements.

Use the integral character \(\phi(a_i)=\phi(b_i)=0\), \(\phi(u)=n,\phi(v)=-m\). In particular \(\phi(R)=0\). First take a nonseparating actual \(D\), extend it to a complete meridian system, and let \(t\) be its dual letter in the actual cut-ball basis. For any based word \(U\) in this basis, let \(f_t(U)(z)\in\mathbb Z[z^{\pm1}]\) be its signed \(t\)-edge track in the cyclic cover for \(\phi\): each positive or negative \(t\)-crossing contributes one signed monomial at the height where the fixed positively oriented lifted edge starts (also for a backwards traversal). This is the cellular path rule underlying [Fox's derivation](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/fox1.pdf#page=2). Directly following the start heights gives
\[
  f_t(UV)=f_t(U)+z^{\phi(U)}f_t(V),\qquad
  f_t(U^{-1})=-z^{-\phi(U)}f_t(U).
\]
Thus the formula remains true when the actual old based generators are written in this completely different cut-ball basis. Each height-zero handle commutator has zero track, and
\[
  f_t(R)
   =\left(\sum_{j=0}^{m-1}z^{jn}\right) f_t(u)
     +z^{mn}\left(\sum_{j=0}^{n-1}z^{-jm}\right) f_t(v).             \tag{1}
\]
A conjugation of the zero-height relator multiplies this track by a Laurent monomial, and inversion changes its sign. The track for a minimizing geometric representative of \(d\), read through the actual disk system, therefore has support size at most \(p\), and evaluates at \(1\) to \(a\) up to sign. A separating disk needs no basis argument: \(a=0\), so both implications already hold.

## 2. Residues of the Laurent coefficients force the divisor

Let \(\zeta\) be any nonidentity \(m\)-th root and \(\xi\) any nonidentity \(n\)-th root. At \(z=\zeta\xi\), both geometric sums in (1) vanish: \(z^{mn}=1\), whereas \(z^n=\zeta^n\ne1\) and \(z^m=\xi^m\ne1\) by coprimality. The possible Laurent unit from changing the based word preserves all these zeros.

Write \(f(z)=\sum c_jz^j\) for the resulting \(t\)-track. Suppose \(p<n\). Group exponents modulo \(n\) into \(C_i(z)=\sum_{j\equiv i\pmod n}c_jz^j\) for \(0\le i<n\). Fewer than \(n\) monomials guarantee one \(C_i\) is identically zero. At every fixed \(\zeta\ne1\) with \(\zeta^m=1\), the degree-at-most-\((n-1)\) polynomial
\[
                         \sum_{i=0}^{n-1} C_i(\zeta)x^i
\]
vanishes at all nonidentity \(n\)-th roots. Thus it is a constant multiple of \(1+x+\cdots+x^{n-1}\); the missing coefficient makes it identically zero. Every \(C_i\) consequently vanishes at every nonidentity \(m\)-th root. After multiplying by a power of \(z\), each integral coefficient polynomial is divisible by the monic \(1+z+\cdots+z^{m-1}\): the polynomial remainder has degree less than \(m-1\) and vanishes at its \(m-1\) distinct roots. Evaluation at \(1\) gives \(m\mid C_i(1)\), hence \(m\mid f(1)=\pm a\). Interchanging \(m,n\) gives the symmetric implication. No coefficient sign or positivity assumption is used.

## 3. Sharp scope of the diagram consequence

Any true orientable Type L B window supplies a genuine **opposite-sign two-hit** meridian over a proper orientation-preserving base return based at the old cuff (see the [actual sign-safe construction](R295-old-cuff-window-sign-safe-opposite-meridian.md)). If \(m,n\ge3\), the two divisibilities above prohibit **every** coherent two-hit meridian: \(a=\pm2\) is impossible when \(p=2\). More generally all meridians with \(p<\min(m,n)\) have signed pairing zero, since the coprime \(m,n\) both divide a number of magnitude at most \(p\). In particular if \(m,n\ge6\), the usual unsigned disk-condition witness \(p\le5\) is forced to have two or four geometric contacts, with equally many of each sign.

Thus in this structural branch the route is to an **opposite-sign** actual disk with low projected complexity, as in the [arbitrary-sign at-most-two theorem](R364-all-opposite-sign-two-hit-at-two-projected-crossings.md), rather than to a coherent disk that the true winding data already exclude. There is no claim that the vertical B meridians automatically project with few crossings under the *different* actual A orientation cover.
Independent analytic review checked actual three-cuff word registration, arbitrary cut-ball basis tracks, coprime cyclotomic residues, and the precise low-contact sign consequences.
