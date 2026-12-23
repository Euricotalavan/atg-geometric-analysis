# An actual infinite opposite cap has a pentagon and is Seifert fibred

Keep the actual strongly irreducible genus-three reciprocal four-rim chart with original \(\pi_1(E(\mu))=1\), in the residual case \(E(\mu)\not\cong S^3\). Suppose one named auxiliary cap has infinite group. Then the bank of that cap has a genuine pentagonal disk face in the same minimized original null disk and a true embedded meridian with exactly five actual panel contacts. The actual infinite cap is irreducible, of exact genus two, and Seifert fibred. Its two marked cap generators admit, after an explicit change of generating pair, an equality of a square and a cube. This gives an actual Seifert cap, not a Seifert description of the original filling or a classification of the base orbifold.

## 1. The genuine pentagon and its true embedded meridian

Use [the infinite-cap diagram theorem](poincare-r03-global-an-infinite-reciprocal-cap-forces-an-odd-lens-bank-with-an-exact-short-width.md), §§1–2. The infinite cap has finite cyclic first homology, is irreducible of exact genus two, and has torsion-free group \(G\). Its two actual marked cap spans generate \(G\). There are no nonempty cyclically reduced relations in these generators of length at most four. There are also no actual embedded meridians of at most four contacts on this bank, and no disk faces on it of at most four corners. These assertions include genuine freely trivial rim words via the actual common-meridian exclusion; that exception is not omitted. All triangles are on the opposite actual lens bank, where every disk face has at least three corners under the residual assumption.

Let \(D_\infty,D_L\) count these true disk faces, let \(v\) be the number of actual original meridian holes, and let \(t\) be the number of triangles. If the infinite bank also had no genuine pentagon, the two actual separate corner budgets and the planar Euler inequality would give
\[
 6D_\infty\le2v,\qquad 4D_L-t\le2v,\qquad v+1\le D_\infty+D_L.
\]
Thus \(t\ge 2v/3+4\), contradicting \(3t\le 2v\) on the lens bank. There is an actual pentagonal disk face on the infinite bank.

Its rim is essential in the full bank boundary by the true annular HNN normal form of [the original face theorem](poincare-r03-global-the-actual-reciprocal-null-disk-has-no-monogon-and-forces-a-two-or-three-contact-meridian.md), §1. Apply its actual unweighted Coffey–Rubinstein transfer to obtain a real embedded meridian with at most five contacts, hence exactly five by the infinite-bank lower bound. Independently read this embedded rim in the actual opposite auxiliary genus-two handlebody of this same infinite cap. The two actual sector co-cores give the free basis of its true marked transverse spans, as in [the exact common-meridian theorem](poincare-r03-global-the-actual-four-rim-reciprocal-filling-has-a-cyclic-cap-group.md), §2. The five contacts give a raw relation of length five in \(G\). Cyclic reduction cannot give the empty word because the raw length is odd, and any nonempty cyclically reduced length less than five was excluded. Hence it is cyclically reduced of length five. This is a readback of the chosen embedded disk, not sign or word preservation from the singular face.

## 2. The true short relation supplies an infinite central subgroup

Use the exact length-five orbit row in [the 372-word enumeration](poincare-r03-global-the-infinite-reciprocal-cap-forces-freely-trivial-quadrilaterals.md), §1, with [its reproducible exact checker](poincare-r03-global-the-infinite-reciprocal-cap-forces-freely-trivial-quadrilaterals-check.js). Only the word enumeration is imported; its other cap hypotheses are not used. Up to cyclic rotation, whole-word inversion, exchanging names and independently inverting the two genuine generator names, the row is
\[
 \texttt{AAAAA},\ \texttt{AAAAB},\ \texttt{AAABB},\
 \texttt{AABAB},\ \texttt{AABAb},\ \texttt{AABaB},\ \texttt{AABab},
\]
where capitals are inverses. The one-label and single-occurrence cases either give torsion or a cyclic group. Put \(q=a^{-1}\) and \(p=b^{-1}\). The relations and their consequences in the remaining cases are:
- \(\texttt{AAABB}\) is \(q^3p^2=1\), hence equality of a square and a cube in the true generating pair.
- \(\texttt{AABAB}\) rotates to \((qp)^2q=1\); both generators then lie in the cyclic group of \(qp\), impossible.
- \(\texttt{AABaB}\) rotates to \(p q^{-1}p q^2=1\), i.e. \((p q^{-1})^2q^3=1\). The pair \(p q^{-1},q\) is a genuine generating pair, giving the second square-cube possibility.
- \(\texttt{AABAb}\) and \(\texttt{AABab}\) give \(p q p^{-1}=q^r\) for \(r=-2\) and \(r=2\), respectively.

The last two equations cannot hold in this actual \(G\), not just in the corresponding abstract two-generator one-relator group. Indeed for \(r=\pm2\) the cyclic subgroups \(p^i\langle q\rangle p^{-i}\) are nested for all integers \(i\). Their union \(N\) is abelian, is normalized by \(p\), and contains \(q\), so it is normal in the actual group they generate. If \(p^m\in N\) for \(m>0\), it would centralize \(q\). But its actual conjugation sends \(q\) to \(q^{r^m}\). The nontrivial \(q\) has infinite order in the actual noncyclic torsion-free group, and \(r^m\ne 1\), a contradiction. Hence \(G/N\) is infinite cyclic, contrary to actual finite \(H_1(G;\mathbb Z)\).

Thus the remaining actual generating pair \(x,y\) satisfies \(x^2=y^{3}\) after a possible inversion. Both are nontrivial since they generate a noncyclic group, and both have infinite order. Their common nontrivial power commutes with each generator and therefore gives a genuinely infinite cyclic normal subgroup. [Gabai, *Convergence groups are Fuchsian groups*, Corollary 2, printed p. 395](https://scispace.com/pdf/convergence-groups-are-fuchsian-groups-48ipg9xzod.pdf#page=1) applies to this closed orientable irreducible cap with actual infinite fundamental group and such a normal subgroup. The actual cap is Seifert fibred. No part of this argument assumes that the original filled manifold is geometric or identifies its homeomorphism type.
