# A short actual packet needs two bank-projected witness lines or a pure exception

Use an actual integral-homology-sphere Heegaard splitting with genus \(g\ge2\), and its true common kernel \(K\). For a finite actual packet normally generating \(K\), suppose each nontrivial packet class is supplied with an essential **nonseparating** witness \(b\) it misses on the original level. Write \([b]=u+v\) in the actual complementary rational meridian lattices \(L_A\oplus L_B\). Call the witness pure if exactly one of \(u,v\) is zero, and mixed otherwise. Then:

* On either bank, if **every** selected witness has nonzero projection into that bank's meridian lattice, those projected rational lines cannot all be the same line.
* If there are at most two actual nonzero homology lines of witnesses in total, there must be exactly two. They cannot both be mixed. Unless both are pure in the same old lattice, their two original homology lines must have nonzero symplectic pairing. In particular if the two witness classes have disjoint representatives on the original level, the only allowable two-line roster is both pure in the same bank.

For the actual short-packet situation of [the bilateral compression witness theorem](poincare-r03-actual-short-packets-force-bilateral-compression-witnesses-in-large-genus.md), these apply to any selection of nonseparating witnesses. Thus for genus at least seven, original distance exactly two and an actual full packet of lengths at most four base systoles, any selected roster of only mixed nonseparating middle witnesses needs at least three full homology lines and at least two projected lines on **each** bank. Nothing here supplies the metric packet, excludes separating witness choices, or forces a weak pair merely from distance two.

## 1. The original cut and the true mixed linear quotient

Let \(V=H_1(\Sigma;\mathbb Q)\), with its original intersection form \(\omega\). Identify \(L_B\) with the dual of \(L_A\) by writing
\[
         \omega((u,v),(u',v'))=v'(u)-v(u').
\]
The [actual mixed degree-two theorem](poincare-r03-degree-two-mixed-kernel-spanning-forces-actual-filling-traces.md) gives the rank-\((g^2-1)\) quotient \((L_A\wedge L_B)/\langle\omega_{\rm rel}\rangle\), where \(\omega_{\rm rel}\) is the true surface-relator bivector. The operators of its actual packet span this entire quotient. More explicitly, send \(u\wedge v\) to the operator \(w\mapsto\omega(w,v)u-\omega(w,u)v\). For mixed bivectors the result has block \((X,X^*)\) on \(L_A\oplus L_B\), in which \(X\) ranges over the whole \(\operatorname{End}(L_A)\) and \(X^*(v)=v\circ X\); the genuine relator gives the scalar line. This uses the primitive original two-bank homology splitting and makes no choice of an unmarked cap basis.

If a class is supported off an actual nonseparating rim \(b\), it has a representative in the true level cut on \(b\). The inclusion of that cut surface is injective in first homology, with image \([b]^\perp\): its two rim classes have just their one boundary relation before inclusion, and adjoining one transverse handle class recovers the full level basis. A \(K\)-class has zero original first homology, hence lies in the commutator of that genuine cut surface group in such a representative. Its degree-two bivector in the level is consequently carried by \(\bigwedge^2([b]^\perp)\), up to the actual relation. Every such carried bivector kills \([b]\) under the operator formula above. The representative in the mixed block differs from this operator at most by a scalar, so it preserves the line and satisfies
\[
                Xu=\rho u,\qquad vX=\rho v
\]
for the **same** scalar \(\rho\), with the corresponding equation vacuous if a component vanishes. Conjugacy from moving a basepoint changes neither the degree-two class nor this line-preserving condition.

If every \(u\ne0\) is in the same projected line, every packet block preserves that line, a proper linear constraint on \(\operatorname{End}(L_A)/\mathbb Q I\) when \(g\ge2\). The \(v\)-line proof uses \(X^*\) and is identical. A single full witness line always has a nonzero projection on at least one side, so is impossible for a full packet.

## 2. Two real lines and the test on their cross positions

Suppose there are exactly two witness lines with representatives \(b_i=(u_i,v_i)\). If both are mixed and one pair of their respective projected lines agrees, §1 already forbids the roster. Otherwise \(u_1,u_2\) are independent, and \(v_1,v_2\) are independent. Consider the two linear forms on \(\operatorname{End}(L_A)\)
\[
                 X\longmapsto
                 \big(v_2 X u_1,\ v_1 X u_2\big).
\]
They are independent (specify \(Xu_1\), \(Xu_2\) independently). For any block belonging to either witness, the displayed vector is a scalar multiple of \((v_2u_1,v_1u_2)\). Indeed if the witness is \(b_1\), use its \(Xu_1\) equation in the first entry and its \(v_1X\) equation in the second; if it is \(b_2\), use the other equation in each entry. A nonzero linear form on \(\mathbb Q^2\) annihilating \((v_2u_1,v_1u_2)\) exists also when that vector is zero. Its pullback is a nonzero linear constraint annihilating both packet subspaces and the scalar identity. It contradicts full mixed span. Thus two mixed lines never suffice, even if their actual witnesses need not be disjoint.

For the remaining roster suppose \(\omega(b_1,b_2)=0\), and consider the functional on mixed operators \(T\) given by \(\omega(Tb_1,b_2)\). It is well defined modulo scalars by the assumed pairing zero. It vanishes on blocks from the first witness by preservation of \(b_1\); it also vanishes on blocks from the second, since the actual mixed operator \(T=(X,X^*)\) is self-adjoint for \(\omega\), and it preserves \(b_2\). If one line is pure and the other is mixed or pure in the opposite bank, this functional is nonzero: exchange the names if needed so that \(b_1=(u_1,0)\) with \(u_1\ne0\) and \(b_2=(u_2,v_2)\) with \(v_2\ne0\). Its value is \(v_2 Xu_1\), which is not identically zero on \(\operatorname{End}(L_A)\). Thus a full packet is impossible in these cases as well. If both lines are pure in the same bank this functional is identically zero, and this proof makes no exclusion. Actual disjointness gives the required pairing zero, but the result needs only that homological condition.
