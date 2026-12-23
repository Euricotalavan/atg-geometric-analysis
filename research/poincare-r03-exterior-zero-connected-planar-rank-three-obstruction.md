# The exterior-zero connected planar rank-three chart is impossible

Retain the same genuine connected planar rank-three chart and notation of the [four-sector construction](poincare-r03-connected-planar-rank-three-cap-gives-length-four-free-product-quotient.md), and assume the actual cuff slope satisfies \([c]_Z=0\) in \(H_1(Z;\mathbb Z)=\mathbb Z\). The genuine original \(M\) is simply connected in this chart. By the [cyclic-cap theorem](poincare-r03-connected-planar-rank-three-cap-forces-cyclic-or-even-lens-sum.md), §§4–5 and 7, one actual cap, say \(N_A\), is the standard sphere, and the other \(N_B\) is irreducible, has \(H_1(N_B;\mathbb Z)=\mathbb Z\), and has noncyclic fundamental group. In particular these conclusions use the actual longitudinal filling and previously verified no-nonseparating-sphere argument; they are not assumptions about an arbitrary zero-surgery manifold.

The [actual paired angle argument](poincare-r03-deep-planar-cap-forces-opposite-two-bank-disk.md), §§3–6, gives a genuine meridian \(E\) of the old genus-two \(W_B\) with type \((2,2)\): its true boundary meets each actual annular bank core exactly twice in geometric minimum. Use only the paired sum argument at the start of §6, not its different exterior-unit conclusion. We prove directly that no such \(E\) can occur here.

## 1. The group restrictions and the separating disk case

Put \(G=\pi_1N_B\). Since \(N_B\) is actual closed orientable irreducible with infinite fundamental group, it is aspherical: the Sphere Theorem gives \(\pi_2=0\), and the simply connected noncompact universal cover then has no positive homology (Hurewicz in degree two, noncompactness in degree three, and dimension in higher degrees). The simply connected cover is thus contractible by the CW Whitehead theorem. In particular \(G\) is torsion-free: otherwise a subgroup of prime order would give a finite-dimensional aspherical cover, contradicting the nonzero mod-prime cohomology of a cyclic prime-order group in arbitrarily high degrees. Also
\[
                            H_3(G;\mathbb Z)=\mathbb Z .
\]
The same degree-three assertion holds for every finite-index subgroup, using its genuine closed orientable manifold cover. A cyclic group or a group with a two-dimensional aspherical CW model cannot satisfy this assertion. These checks use neither Geometrization nor recognition of a general closed simply connected \(3\)-manifold.

If \(E\) separates the genuine \(W_B\), cut along it to the two actual solid tori. Each true attaching core cuts into one arc on each actual side, and the actual spot paths described in the exterior-unit theorem give the two conjugacy words \(x^p y^q,\ x^r y^s\) in the genuine free product of the solid-torus groups. The two real sector attachments and closing ball impose just these relations. This uses the two actual spots at the separating disk, not an independent choice of conjugacy phases at the four cuffs.

Since \(H_1(G)=\mathbb Z\), the two integral relation vectors \((p,q),(r,s)\) span a primitive rank-one subgroup of \(\mathbb Z^2\). Write them as \(a(u,v),b(u,v)\), with \((u,v)\) primitive and \(\gcd(a,b)=1\), including the case that one multiple is zero. The relations say that the \(a\)-th powers and the \(b\)-th powers of \(x^u,y^{-v}\) agree. A Bezout combination, multiplying powers of the same element on each side, shows \(x^u=y^{-v}\). Conversely that equality gives both true relators. If one of \(u,v\) is zero, the other has absolute value one and the group is cyclic. Otherwise the group is an amalgam of two infinite cyclic groups over an infinite cyclic group with the indicated nonzero embeddings. It has a two-dimensional classifying complex: take the two actual group circles with a cylinder attached to them by the prescribed degree maps, whose universal cover is the tree of lines and lifted strips. The cylinder edge inclusions are injective, and finite subtree gluings of their contractible lifts are contractible; equivalently this is the ordinary aspherical graph-of-spaces construction. This contradicts \(H_3(G;\mathbb Z)=\mathbb Z\). Thus a genuinely separating \(E\) is impossible.

## 2. The exact two-transition words after a nonseparating disk cut

If \(E\) is nonseparating, its actual cut handlebody is one solid torus \(U\) with two actual disk spots. Choose a true product coordinate for the restoring handle, a center and endpoint paths in each real spot, and one comparison path between the centers in \(U\). Let \(x\) generate the actual \(\pi_1(U)\), and let \(t\) be the genuine stable generator following the restored handle in one direction and returning by the comparison path. This gives \(\pi_1(W_B)=F(x,t)\) by restoring the actual single handle.

Both actual bank curves can be taken transverse to the rim of (E) on the boundary of a small disk collar in their minimum against \(E\). In a sufficiently thin genuine restoring chart, each contact counts one signed traverse of the true handle. Close the intervening arcs in \(\partial U\) using the indicated real spot paths and the **same** comparison path. An intervening arc, after these comparison paths, represents an integer power of \(x\), since the only cut vertex is the actual solid torus. The small handle traversals compare rel ends to the true handle core with their short paths in the contractible spots. Thus each whole attaching word is, up to overall conjugation,
\[
                       t^{\epsilon_1}x^p t^{\epsilon_2}x^q .
\]
There are precisely two traverse occurrences because this is the genuine \((2,2)\) disk. Changing the start point cyclically conjugates the word, and reversing a bank orientation inverts it, which leaves its actual normal relation unchanged. With opposite signs start at the positive traverse, giving \(t x^p t^{-1}x^q\). With coherent signs orient the whole bank positively, giving \(t x^p t x^q\). This gives both words in one single actual free-product-with-handle basis; no second unregistered vertex conjugator is introduced. Both intervening windings may a priori be zero; they will not be assumed nonzero in the cases below.

## 3. Both opposite, or at least one coherent

**Both opposite.** The two actual relations are
\[
             t x^p t^{-1}x^q=1,\qquad
             t x^r t^{-1}x^s=1 .
\]
Put \(A=t x t^{-1}\) and \(B=x^{-1}\) as elements of this same group. If \(ps-qr\ne0\), equality of the indicated powers gives \(A^{ps}=B^{qs}=A^{rq}\), so \(A\) and \(x\) have finite order. Torsion-freeness makes \(x=1\), and \(G\) would be cyclic. If \(ps-qr=0\), write the exponent pairs as \(a(u,v),b(u,v)\) with primitive \((u,v)\); they are not both zero because the cap homology has rank one, not two. More precisely the integral abelian rows only affect the \(x\) coordinate, by \(p+q,r+s\), and \(H_1(G)=\mathbb Z\) forces \(\gcd(p+q,r+s)=1\). Hence \(\gcd(a,b)=1\) and \(|u+v|=1\). The same Bezout multiplication of equal powers reduces the relators exactly to
\[
                           t x^u t^{-1}=x^{-v}.
\]
If one exponent is zero the other has absolute value one, so this again kills \(x\). If both are nonzero this is a cyclic HNN extension, with a two-dimensional classifying complex given by one circle and a cylinder glued by the two nonzero degree maps. Its universal cover has the same contractible tree-of-spaces description as above, contradicting \(H_3(G;\mathbb Z)=\mathbb Z\). Thus both-opposite signs cannot occur.

**At least one coherent.** Arrange the first true relator as \(t x^p t x^q\), and put \(u=t x^p\) and \(d=p-q\), so it is equivalent to \(u^2=x^d\). If the other bank is opposite, its relation is \(t x^r t^{-1}x^s\). Its abelian row is \((r+s,0)\) in the basis \(x,t\); the coherent row is \((p+q,2)\). Rank one forces \(r+s=0\), and primitivity of the relation row makes \(p+q\) odd. Hence \(d\) is odd and nonzero, and the second actual relator becomes \([u,x^r]=1\).

If the second bank is coherent, choose its positive orientation and write its word \(t x^r t x^s\). The two integral abelian rows \((p+q,2),(r+s,2)\) must be equal because their span has rank one. Primitivity again makes their common first entry odd. Put \(k=r-p\); as \(r-s=d+2k\), the second relator becomes \((u x^k)^2=x^{d+2k}\). In the presence of \(u^2=x^d\) this is precisely \([u,x^k]=1\): the displayed relation is equivalent to \(u x^k u=x^{d+k}=x^k u^2\), and conversely commuting gives it. This covers the second coherent orientation as well because each bank was oriented independently. Thus either way the actual presentation has the form
\[
                  G=\langle u,x \mid u^2=x^d,\ [u,x^k]=1\rangle
                   \qquad(d\ \text{odd and nonzero}),
\]
where \(k=r\) in the mixed case. No nonzero hypothesis on \(k\) is imposed.

Let \(g=\gcd(|d|,|k|)\), so \(g>0\) even if \(k=0\). Both \(x^d=u^2\) and \(x^k\) commute with \(u\), so \(x^g\) is central by Bezout. It has infinite order: the abelian presentation \(2[u]=d[x]\) with \(d\) odd makes the image of \(x\) twice a generator of the true infinite cyclic homology, in particular nonzero. Quotienting the displayed **actual group presentation** by this central cyclic subgroup gives exactly
\[
                          G/\langle x^g\rangle=C_2*C_g ,
\]
where \(C_1\) is trivial. Indeed \(x^g=1\) makes \(x^d=x^k=1\), leaving just the two indicated factor order relations. The kernel is exactly the central subgroup since its normal closure is itself.

The free product \(C_2*C_g\) has a finite-index free subgroup, for instance the kernel of its map into the direct product of its factors: it intersects all conjugate vertex cyclic groups trivially and acts freely on the genuine Bass–Serre tree. This includes the trivial free subgroup when \(g=1\). Pull it back to a finite-index subgroup of \(G\). Its central extension by \(\langle x^g\rangle\cong\mathbb Z\) splits by freely lifting a basis of that free subgroup; the resulting group is \(\mathbb Z\times F\). It has the two-dimensional classifying space given by a circle times a graph, contradicting the nonzero \(H_3\) of the actual closed orientable aspherical cover. This eliminates every coherent case.

Consequently the true forced \((2,2)\) disk leads to a contradiction in every actual disk-cut and sign case. The connected planar rank-three chart therefore does **not** occur when the genuine exterior cuff is zero in integral homology. This is separate from the exterior-unit result and leaves the other exterior slopes, higher-rank charts, and general recognition open.