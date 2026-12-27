# Actual equal-run branch cuts have exact based difference words and divided class-two obstructions

**R627 — lower marked word calculation, not an upper geometric occurrence statement.** Take two actual simple joining arcs \(I_0,I_1:x\to y\) in the actual oriented closed genus-two lower surface, with the same integral relative class and a positive geometric minimum of interior crossings, realized in the same order. Use the [actual equal-run theorem](poincare-r03-actual-integrally-matched-minimal-same-order-branch-cuts-have-only-equal-length-alternating-sign-runs.md), normalize the initial crossing sign positive by interchanging the arcs if needed, and write \(m=a+1\) where \(a\) is the common positive run length. For the genuine based difference \(D=I_0I_1^{-1}\), the following are the actual word forms and their true class-two consequences:

1. On \(+^a\), \(D=u^m\), where \(u\) is the oriented actual separating annular core, based by a true access path. Its class is \(\pm m\,\omega_R\) for one genuine punctured-torus side of the core.
2. On \(+^a-^a\), \(D=[v,u^{-m}]\) inside the actual once-punctured torus carrying both arcs. The true \(u,v\) form a free basis there, and the class is again \(\pm m\,\omega_R\) for this actual torus side.
3. On \(+^a-^a+^a\), there are actual oriented core classes \(u,w\) of the two disjoint complementary annuli and paths \(t,v\) crossing, respectively, just the \(u\)-annulus and just the \(w\)-annulus once. With the genuine sign conventions in the proof, the class of \(D\) is
\[
                         m[w]\wedge[v]+\binom m2[u]\wedge[w]
          \pmod{\mathbb Z\omega}\, .
\tag{1}
\]
The first coefficient is exact and the two core classes pair trivially. Reversing the global order gives the inverse track up to the harmless choice of its basepoint.

Here \(\omega\) denotes the actual boundary bivector of the closed genus-two surface group and \(\omega_R\) the symplectic bivector of the indicated genuine genus-one subsurface. If the two arcs also have actual supplied opposite strengthened band charts of the [rank-three matching obstruction](poincare-r03-two-actual-supplied-folded-band-charts-have-an-exact-rank-three-class-two-obstruction-to-a-common-compatible-branch-cut.md), then in the first two rows the actual mixed obstruction is divisible by \(m\) and its unique integral quotient has odd diagonal difference. In the third row it is divisible by \(m\) if \(m\) is odd (again with odd divided diagonal difference); if \(m\) is even it is divisible by \(m/2\) and this divided diagonal difference is even. In that final row, actual vanishing of the mixed obstruction forces **both** actual pure bank projections of the plane spanned by \(w\) and \(2v-(m-1)u\) to be integral isomorphisms. This is a necessary condition, not a sufficiency test or an assertion that any of the rows admits actual upper cut witnesses.

## 1. Actual based lobe walks for every run length

Use the actual directed \(A_i,B_i\), \(0\le i\le n\), on the two arcs from the equal-run theorem. Collapse the full genuine \(A\)-arc tree of their embedded graph to compute its actual based group. Set \(r_i\) to be the based lobe carried by the negative \(B_i\) edge, with its actual access along that \(A\) tree; the positive \(B_i\) represents \(r_i^{-1}\). The traversal of the reverse \(B\) arc reads
\[
                          D=r_n r_{n-1}\cdots r_0 .
\tag{2}
\]
This is a based graph identification before any complementary caps are attached. The boundary walks use the actual predecessor next-edge rule with crossing orders \((A_i,B_i,-A_{i-1},-B_{i-1})\) for \(+\) and \((A_i,-B_{i-1},-A_{i-1},B_i)\) for \(-\). At a pair of neighboring lobe indices \(i-1,i\) lying in one of the explicit background ranges below, the signs at the common crossing \(z_i\) and at the two outside crossings \(z_{i-1},z_{i+1}\) agree, omitting an outside sign if that vertex is the actual first or last endpoint. For positive signs the four-edge cuff is \((-B_{i-1},A_{i-1},B_i,-A_i)\); for negative signs it is \((-A_{i-1},B_{i-1},A_i,-B_i)\), using the natural order-two endpoint rotation when needed. Apply the displayed predecessor rule at its four successive ends to get these literal walks. Every such actual cuff is capped by a genuine complementary disk, whose based word identifies \(r_{i-1}=r_i\).

More explicitly, in an all-positive row all neighboring indices \(i-1,i\), \(1\le i\le a\), give those four-edge cuffs, with the endpoint rotations of order two substituted at \(x,y\). At a first \(+\) to \(-\) switch at lobe index \(a\), the left background indices \(0,\ldots,a-1\) are identified with each other; the next background indices \(a+1,\ldots\) inside the negative run are identified with each other. The exceptional literal six-edge walk (when there is no adjacent switch on its right) is
\[
               (A_{a-1},\,B_a,\,A_{a+1},\,-B_{a+1},\,-A_a,\,-B_{a-1})
\]
with word \(r_a^{-1}r_{a+1}r_{a-1}\). At the second switch, for \(a\ge2\) in the three-run case, the six-edge walk is
\[
               (-A_{2a-1},\,B_{2a-1},\,A_{2a},\,B_{2a+1},\,-A_{2a+1},\,-B_{2a}),
\]
with word \(r_{2a-1}^{-1}r_{2a+1}^{-1}r_{2a}\). These follow by applying the displayed cyclic predecessor rule at each listed end, using the endpoint rotation if a listed edge meets \(x\) or \(y\). When \(a=1\) in the three-run case the two exceptional walks have merged into one literal eight-edge cuff
\[
                           (A_0,B_1,A_2,B_3,-A_3,-B_2,-A_1,-B_0),
\]
with word \(r_1^{-1}r_3^{-1}r_2r_0\). In addition to these exceptional cuffs, the complete four-edge cuff index sets are: all adjacent pairs in the only positive background range in row 1; all adjacent pairs within \(0,\ldots,a-1\) and \(a+1,\ldots,2a\) in row 2; all adjacent pairs within \(0,\ldots,a-1\), \(a+1,\ldots,2a-1\), \(2a+1,\ldots,3a\) in row 3. Each listed pair gives one actual walk by the same predecessor rule, and distinct pairs use distinct oriented edge sides. Along with the two, three or four leaf walks and the listed exceptional walks these account for all \(n+2\) cuffs of the real planar neighborhood, including \(a=1\). This verifies the words on the actual cap rims and not only their abelianizations.

In row 1, (2) now gives \(u^m\) where \(u=r_0\); the genuine complementary punctured tori lie at its two ends. Hence \(u\) is the actual separating annular core and represents the positive or negative product of the single commutator bounding one real punctured torus, proving the class stated.

In row 2 put \(u=r_0,\ p=r_a,\ w=r_{2a}\). The six-edge disk says \(p=wu\). The genuine annulus joins the endpoint cuffs, which have the same signed orientations \(-u,-w\) as boundary cycles of the planar bank. With a suitable genuine path \(v\) crossing that annulus once and closing along the true planar access paths, its attachment says \(w=v u^{-1}v^{-1}\). The switch cuff stays as the one real boundary of the torus-side R; attaching the other disk caps and this annulus gives the ordinary van Kampen presentation \(\langle u,p,w,v\mid p=wu,\ w=v u^{-1}v^{-1}\rangle\). Thus \(u,v\) freely generate this actual torus-side group. Its integral intersection form is unimodular, so their homology classes pair once with sign. By (2),
\[
                        D=w^a p u^a=w^m u^m=[v,u^{-m}].
\tag{3}
\]

In row 3 label the background lobes \(u,z,w\) in order and switch lobes \(p=r_a,\ q=r_{2a}\). For \(a\ge2\) the two six-edge disk cuff words give \(p=zu,\ q=wz\); for \(a=1\) the eight-edge cuff gives the same formulas by defining the auxiliary word \(z=pu^{-1}=w^{-1}q\). These are equalities before taking nilpotent classes. The actual oriented leaf cuffs are \(-u,+p,-q,+w\). Their actual two annular attachments pair the first and third and pair the second and fourth. By genuine van Kampen cylinder attachments the resulting exact relations are \(q=t u^{-1}t^{-1}\) and \(p=v w^{-1}v^{-1}\); the actual access choices for \(t\) and \(v\) run in the planar bank apart from their indicated single annulus traverse. The disk/cylinder relations, eliminating \(p,q,z\), give \([w,v]=[t,u^{-1}]\) in the actual genus-two presentation. In particular their four abelianizations form a genuine integral basis of \(H_1\), and \(\Omega(w,v)=\pm1,\ \Omega(w,u)=0\): \(w,u\) are the two disjoint genuine cores, and \(v\) traverses the \(w\)-annulus exactly once and misses the \(u\)-core. In the based surface group,
\[
                         D=w^a q z^{a-1} p u^a=w^m z^m u^m,
                      \qquad z=[v,w^{-1}]\,w^{-1}u^{-1}.
\]
In the class-two quotient use centrality of commutators to collect:
\[
                         D=[v,w^{-1}]^m[u,w]^{\binom m2}.
\]
With \([a,b]=aba^{-1}b^{-1}\) this is exactly (1).

## 2. Quotient to the actual mixed register

Use the actual path-track prism of the [one-crossing class-two parity proof](poincare-r03-an-actual-integrally-matched-one-crossing-folded-cut-pair-forces-two-even-mixed-coordinates-and-a-two-mod-four-diagonal-gap.md). Its actual capped peripheral kills precisely the boundary bivector \(\omega\), and the mixed quotient additionally kills \(\bigwedge^2L_0+\bigwedge^2L_1\) for the true two bank meridian lattices. This gives the torsion-free rank-three mixed register of the referenced matching theorem, in mutually dual bases. Symplectic contraction modulo two is well-defined on it: it vanishes on the two pure isotropic lines and sends \(\omega\) to \(2\) with a common sign. In charts it equals the mixed diagonal difference modulo two. An actual torus-side primitive bivector contracts to \(\pm1\), so the first two rows give the stated divisibility and odd divided diagonal difference. In row 3, if \(m\) is odd then both coefficients in (1) have common divisor \(m\), and contraction of the displayed quotient is \(\pm1\). If \(m\) is even, division by \(m/2\) gives the actual bivector
\[
                         w\wedge(2v-(m-1)u),
\]
of contraction \(\pm2\), proving the even divided parity. The divided elements are unique in the free integral mixed quotient; no division of an element of a torsion group or after reducing modulo two was used.

In the even row the lattice plane generated by those two indicated classes is primitive, since \(u,w,t,v\) are an actual integral basis and \(\gcd(2,m-1)=1\). If the mixed obstruction vanishes, its normalized actual mixed matrix must be a scalar integer matrix \(kI_2\). The genuine contraction \(\pm2\) forces \(k=\pm1\). Write \(A_0,A_1\) for the two pure wedge coefficients of this actual decomposable bivector. Squaring it in the full fourth exterior power gives the exact Plücker identity \(A_0A_1=\det(kI_2)=1\) (orient the full basis as the first bank's two vectors followed by the second bank's two). Thus each coefficient is a signed unit, precisely saying that each actual plane projection to the appropriate integral bank lattice is an isomorphism. No claim of such a projection at the group level, or of actual chart occurrence in this remaining even row, follows. \(\square\)
