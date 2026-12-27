# Every actual finite primitive axis cap quotient containing a nonfree involution has cyclic-index-at-most-two ordinary fundamental group

**R622 — exact centralizer epimorphism to the ordinary quotient group.** Keep a genuine hyperbolic upper primitive dihedral-axis cap \(W_\gamma\) over the hypothetical nonstandard oriented irreducible simply connected source \(Q\). Supply an actual finite positive isometry subgroup \(H\) of \(W_\gamma\) containing a genuine nonfree involution \(j\), and put
\[
 I_H=\langle\!\langle H_x:x\in W_\gamma\rangle\!\rangle_H,\qquad
 C_H=C_H(j),\qquad O_H=H\cap O_{2'}(\operatorname{Isom}^+(W_\gamma)).
\]
The subgroup \(I_H\) uses all actual point stabilizers. The genuine quotient \(Q_j=W_\gamma/\langle j\rangle\) is homeomorphic to the original \(Q\). Then the actual ordinary quotient map
\[
       W_\gamma/C_H
       = Q_j/(C_H/\langle j\rangle)
                             \longrightarrow W_\gamma/H
\]
has odd degree and induces an actual surjection
\[
 C_H/\langle j\rangle\ \cong\ \pi_1(|W_\gamma/C_H|)
        \ \longtwoheadrightarrow\
              \pi_1(|W_\gamma/H|)\cong H/I_H.
\]
The odd normal Hall subgroup \(O_H/(O_H\cap I_H)\) of the last group is cyclic, and the last group itself has a cyclic subgroup of index at most two; it is cyclic when the actual numerator \(u\) is odd, or when the actual \(C_H\) preserves each of the two actual branch components in the even row. This is a finite ordinary fundamental-group restriction, not a lens-space recognition or a claim of any particular resulting group.

## 1. Actual finite group calculation and the cyclic quotient

By [the actual normal odd Hall theorem](poincare-r03-every-actual-hyperbolic-primitive-dihedral-axis-cap-has-a-solvable-positive-isometry-group-with-normal-odd-hall-subgroup.md), \(O_H\) is the genuine normal odd Hall subgroup of \(H\). The genuine image of the supplied nonfree \(j\) in \(H/O_H\) is central: after inclusion in the full positive quotient two-group, it is conjugate to the central nonidentity image of the actual \(\sigma\), so is that very element. Hence \(O_H\langle j\rangle\) is a genuine normal subgroup of \(H\). It has order \(2|O_H|\). Every \(H\)-conjugate of \(j\) belongs to this subgroup, and any such involution is conjugate to \(j\) within it, by conjugacy of the Sylow two-subgroups of this group of twice odd order. The conjugating element may be chosen in \(O_H\): writing an element as \(o\) or \(oj\) has the same conjugation on \(j\). Thus for every \(h\in H\) some \(o\in O_H\) satisfies \(h j h^{-1}=o j o^{-1}\), and
\[
                              H=O_H C_H.
\]
In particular \([H:C_H]\) is odd.

By [the genuine ordinary universal-cover theorem](poincare-r03-a-genuine-positive-finite-quotient-containing-a-nonfree-involution-has-an-exact-ordinary-fundamental-group-and-universal-cover.md) we have the exact ordinary \(\pi_1(|W_\gamma/H|)=H/I_H\), with odd normal Hall subgroup \(O_H/(O_H\cap I_H)\). Since \(j\) has a true fixed point, \(j\in I_H\). Therefore conjugation by \(j\) is trivial on \(O_H/(O_H\cap I_H)\), so each actual coset of \(O_H\cap I_H\) within \(O_H\) is preserved as a set by the involution given by conjugation by \(j\). Each such set has odd cardinality: it is a coset of a subgroup of the odd \(O_H\). Hence that order-at-most-two permutation has a fixed element in every coset, that is, an element of \(C_{O_H}(j)\). We obtain a genuine surjection
\[
                     C_{O_H}(j)\ \twoheadrightarrow\
                                        O_H/(O_H\cap I_H).
\]
Together with \(H=O_H C_H\) this shows that the inclusion of \(C_H\) induces an epimorphism onto \(H/I_H\). It factors through \(C_H/\langle j\rangle\) since \(j\in I_H\).

The actual \(C_H/\langle j\rangle\) acts positively and freely on the true \(Q_j\): apply [the genuine centralizer descent and circle theorem](poincare-r03-the-actual-positive-isometry-quotient-has-only-order-two-even-inertia-and-an-exact-fixed-circle-centralizer-register.md) to this actual \(j\), which is conjugate to \(\sigma\). The branch link has one component at odd numerator and two otherwise, by the actual mod-two orbit-chain calculation and the genuine primitive cap homology. The stabilizer of an individual genuine circle in this free residual group is cyclic and has index at most two; if the action preserves each circle then the whole residual is cyclic. In particular the actual odd group \(C_{O_H}(j)\) injects into this residual group (its intersection with \(\langle j\rangle\) is trivial) and preserves each of the at most two actual branch circles, because its order is odd. It is therefore cyclic. Its displayed quotient, the normal odd Hall subgroup of the ordinary target group, is cyclic too. The full epimorphism from a group with a cyclic subgroup of index at most two proves that the target has such a subgroup (image of the cyclic subgroup), or is cyclic in the respective specified cases.

## 2. The epimorphism is the map of the genuine ordinary underliers

The actual free action of \(C_H/\langle j\rangle\) on the simply connected \(Q_j\) gives the ordinary regular universal covering \(Q_j\to W_\gamma/C_H\) and the true identification of its group with \(C_H/\langle j\rangle\). The inclusion \(C_H\le H\) gives the actual ordinary quotient map \(W_\gamma/C_H\to W_\gamma/H\); its degree is the actual index \([H:C_H]\), as is seen on a regular point outside all genuine finite isotropy strata. This is odd by the proven group equality. It need not be an unbranched or regular covering between these two particular underliers.

For completeness the induced ordinary fundamental-group homomorphism is exactly the quotient homomorphism already proved, not merely a possible epimorphism between abstract finite groups. Choose an ordinary basepoint in \(W_\gamma\) away from the finitely many genuine fixed strata of \(H\). For \(c\in C_H\), choose an actual path from that basepoint \(x\) to \(c(x)\) in \(W_\gamma\). Its projection to \(W_\gamma/C_H\) is an ordinary loop: its genuine lift to the universal cover \(Q_j=W_\gamma/\langle j\rangle\) runs from the image of \(x\) to the image of \(c(x)\), encoding exactly \(c\langle j\rangle\). Its projection to \(W_\gamma/H\) lifts along the actual universal cover \(W_\gamma/I_H\to W_\gamma/H\) to the corresponding path from the \(I_H\)-orbit of \(x\) to the \(I_H\)-orbit of \(c(x)\), encoding precisely \(c I_H\). Every deck-group element of the first universal covering occurs this way, and the second quotient map is hence the actual epimorphism of §1. This keeps the genuine covering markings and does not recognize a closed manifold merely from a finite cyclic or metacyclic fundamental group. \(\square\)
