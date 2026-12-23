# All actual witness lines have an exact rank-two mixed-span certificate

Take the original actual nonseparating witness setup of [the projected-line obstruction](poincare-r03-a-short-actual-packet-needs-two-bank-projected-witness-lines-or-a-pure-exception.md). Thus \(V=H_1(\Sigma;\mathbb Q)=L_A\oplus L_B\) is the genuine rational homology splitting by the two actual banks, and \((u,v)\in L_A\oplus L_A^*\) is the original homology vector of a marked witness. The witness supplies a linear constraint on every mixed degree-two block of a class it misses. For **any nonempty roster** of such actual witness lines, the span of their associated allowable block subspaces is proper in \(\operatorname{End}(L_A)/\mathbb Q I\) if and only if the roster admits one of the following exact linear certificates:

1. There are nonzero \(x\in L_A,\lambda\in L_A^*\) with \(\lambda(x)=0\) such that every witness \(b=(u,v)\) has \(\mathbb Q u=\mathbb Q x\) with \(u\ne0\), **or** \(\mathbb Q v=\mathbb Q\lambda\) with \(v\ne0\). Either option can hold for the same witness. A zero projection does not satisfy that option.
2. There is a traceless rank-two endomorphism \(W\) of \(L_A\) such that every witness \(b=(u,v)\) is mixed and
\[
                u\in \operatorname{im}W,\qquad
                v\in \operatorname{row}W,\qquad
                \mathbb Q u=W(\ker v).
\]
Here \(\operatorname{row}W\) is the annihilator of \(\ker W\), and the last image is exactly a line. In these two actual projection planes a fixed projective correspondence sends each dual projected line to its required first projected line.

A full actual normal generating packet cannot have all its nontrivial elements assigned missed nonseparating witnesses from an obstructed roster. No opposite implication about existence of a topological normally generating packet follows when the **linear subspaces** span. This is not a statement about separating witnesses, nor a means of producing an original short packet.

## 1. The actual simultaneous annihilator and the two ranks

Write \(E=L_A\) and use the nondegenerate trace pairing \((W,X)\mapsto\operatorname{tr}(WX)\) on \(\operatorname{End}(E)\). An endomorphism \(W\) defines a functional on the quotient by scalars precisely when \(\operatorname{tr} W=0\). Use the true eigenspace equations from the projected-line proof: for \(b=(u,v)\) the allowable block space before quotient by scalars is
\[
 S_b=\{X:Xu=\rho u,\ vX=\rho v\text{ for one }\rho\ \}
     =\ker\!\left(X\longmapsto(Xu,vX)\right)+\mathbb Q I .
\]
If one component vanishes, its equation is vacuous; the same formula remains exact since a nontrivial witness has at least one nonzero component. By the ordinary annihilator-of-kernel formula for this displayed linear map, the annihilator of its kernel consists of all
\[
                         W=u\otimes\phi+w\otimes v .
\]
Indeed the corresponding functionals of \(X\) are exactly \(\phi(Xu)+v(Xw)\). Imposing also that the functional kills the scalar identity gives precisely \(\operatorname{tr}W=\phi(u)+v(w)=0\). The common annihilator of the allowable spaces for the whole roster is their intersection, so the span fails to be full exactly when a single such nonzero traceless \(W\) works for every witness. Its rank is at most two because either one selected witness already gives the displayed two rank-one terms; no rank greater than two needs to be searched. For a finite supplied roster the common annihilator is a rational linear system in the entries of \(W\).

For any \(u,v\), with the zero cases allowed, the condition that \(W=u\otimes\phi+w\otimes v\) is equivalent to
\[
                         W(\ker v)\subseteq\mathbb Q u .
\]
The forward implication is immediate. If \(v\ne0\), take \(e\) with \(v(e)=1\) and set \(w=W(e)\). Then \(W-w\otimes v\) has image in the line \(\mathbb Q u\), including the zero space if \(u=0\), and is of the required first form. If \(v=0\), the stated inclusion already says that \(W\) has the required first form. For rank one write \(W=x\otimes\lambda\) with both factors nonzero. Its trace condition is \(\lambda(x)=0\). If \(u\) is not a nonzero multiple of \(x\), the inclusion forces \(\lambda\) to vanish on \(\ker v\), so \(v\ne0\) and \(\lambda\) is a multiple of \(v\); the same argument proves the converse including either zero projection. This is certificate 1.

For rank two neither \(u\) nor \(v\) can vanish. The restriction to \(\ker v\), of codimension one, has rank at least one and at most one, hence its image is \(\mathbb Q u\) and its kernel has dimension \(\dim E-2\). This kernel is already contained in \(\ker W\), also of dimension \(\dim E-2\), so \(\ker W\subset\ker v\); equivalently \(v\in\operatorname{row}W\). Thus certificate 2 is necessary, and is sufficient by the same inclusion test and the trace condition. In particular \(W\) induces an isomorphism \(E/\ker W\to\operatorname{im}W\); on that two-plane quotient every row line \(v\) gives its kernel line, and the isomorphism maps that line to \(\mathbb Q u\). This explains the stated projective correspondence without changing any original witness marks.

## 2. Any number of witnesses in one nonpure isotropic plane

Let \(U\subset L_A\oplus L_B\) be a rational isotropic plane of dimension two. If all actual witness lines are in \(U\), the allowed blocks do not span unless \(U\) is entirely one of the two pure lattices. In fact for each block \(T=(X,X^*)\) with a witness line in \(U\), the alternating form \(\omega(T\cdot,\cdot)|_U\) has that line in its kernel: \(T b=\rho b\) and \(\omega(b,U)=0\). An alternating form on a two-space with a nontrivial kernel is zero. On a basis \(b_i=(u_i,v_i)\) of \(U\) its value is
\[
                     v_2(Xu_1)-v_1(Xu_2)
                     =\operatorname{tr}\big((u_1\otimes v_2-u_2\otimes v_1)X\big).
\]
The displayed certificate matrix has trace zero because \(U\) is isotropic. It is nonzero unless \(U\) is pure: if both simple tensors vanish, the two independent nonzero vectors must project only to the same one of the two lattices. If neither tensor vanishes, equality of the two rank-one tensors makes \(u_2=c u_1\) and \(v_2=c v_1\) with the same nonzero \(c\), contradicting independence. This handles arbitrarily many witness lines in the same nonpure isotropic plane, not merely two chosen lines.

If \(U\) is pure and the roster contains two distinct lines, its allowable block subspaces do span linearly. On the \(L_A\) side use the two independent lines as the first two basis directions of \(E\); the two restrictions concern different columns separately, so any matrix is a sum of one matrix with its first column zero and one with only its first column possibly nonzero. Each term then preserves the appropriate line. The \(L_B\) statement is the transpose version. This is again only about allowable block subspaces, not about actual realizable classes or normal generation.
