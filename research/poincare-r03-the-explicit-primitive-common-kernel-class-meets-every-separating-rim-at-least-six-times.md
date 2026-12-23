# The explicit primitive common-kernel class meets every separating rim at least six times

On every actual genus-\(g\ge2\) integral homology sphere level, the [explicit primitive filling common-kernel class](poincare-r03-one-explicit-primitive-actual-common-kernel-class-fills-every-integral-homology-sphere-level.md) has geometric intersection at least six with **every essential separating simple closed curve** on that same level. This uses the physical split at a separating rim and a rank-one obstruction for its degree-two operator. It gives no new contact bound for an arbitrary nonseparating rim and no metric length bound.

## 1. True cut arcs bound the rank of the mixed side-to-side block

Let \(d\) be an actual essential separating rim, and write \(V_1\oplus V_2=H_1(\Sigma;\mathbb Q)\) for the orthogonal symplectic decomposition by its two actual positive-genus sides \(S_1,S_2\). Use a transverse representative of the specified \(c\) with \(2m\) contacts with \(d\), counted with its actual parameter. The number is even since at a transverse contact the path changes sides; the existing filling theorem excludes zero. You may perturb to ensure distinct contacts on the rim without changing their count. Fix one actual basepoint on \(d\), and a path in \(d\) from it to each contact. Orient the curve and cyclically start at a contact so its genuine cut arcs alternate between the sides. Close each of these cut arcs using the two chosen rim paths, one forward and one back. These are genuine based loops \(u_1,v_1,\ldots,u_m,v_m\), with \(u_i\) in \(S_1\) and \(v_i\) in \(S_2\) (including their boundary). Their alternating product is a based representative of the free class of \(c\), since each successive pair of auxiliary rim paths cancels.

Write \(U_i=[u_i]\in V_1\) and \(W_i=[v_i]\in V_2\) for the actual abelianizations. Both \(\sum_i U_i=0\) and \(\sum_i W_i=0\), since \(c\) has zero total abelianization and the two true side homologies form a direct sum. Work modulo the third lower central term of the original surface group. Its commutators are central, so commuting each \(v_i\) to the right past each later \(u_j\) expresses the word as the product of the two side words and the commutators \([v_i,u_j]\) for \(i<j\). Both side words are themselves in the commutator group of their own side, by the two zero-sum equations and injection of the side homologies. They therefore contribute only to the two pure side exterior squares. The mixed side-to-side bivector of \(c\) is the cross contribution from \(\sum_{i<j} W_i\wedge U_j\), up to the single overall commutator convention. The relation \(\omega=\omega_1+\omega_2\) has no cross component. This tensor has rank at most \(m-1\): its \(V_1\) coordinates belong to the span of \(m\) vectors with a zero-sum relation. Via the symplectic pairing this is exactly the rank of the \(V_2\)-to-\(V_1\) block of the degree-two operator \(T\). The argument is unchanged by basing \(c\) away from the rim, since free conjugation acts trivially in degree two on an element with zero abelianization.

## 2. A rank-zero or rank-one cross block is impossible for this operator

The actual operator in the singleton construction is symplectically self-adjoint with characteristic polynomial \(f(t)^2\), where \(f(t)=t^g-2\) is irreducible over \(\mathbb Q\). Write its matrix for the present genuine side decomposition as
\[
                          T=\begin{pmatrix} A&C\\ D&B\end{pmatrix}.
\]
Here \(A,B\) are symplectically self-adjoint on their respective sides and \(D\) is the symplectic adjoint of \(C\). These properties follow directly from the orthogonal split of the original surface pairing. Suppose \(\operatorname{rank} C\le1\). In rank zero \(D=0\). In rank one write \(Cw=\phi(w)u\) with \(u\in V_1,\ \phi\in V_2^*\). Then over the rational function field,
\[
              D(tI-A)^{-1}C=0 .
\]
Indeed \(\langle D x,w\rangle_2=\langle x,Cw\rangle_1
=\phi(w)\langle x,u\rangle_1\), and \(\langle (tI-A)^{-1}u,u\rangle_1=0\) because the inverse remains self-adjoint while the pairing is alternating in characteristic zero. The Schur determinant identity therefore gives
\[
                  \det(tI-T)=\det(tI-A)\det(tI-B).
\]
Each diagonal characteristic polynomial is a square over \(\mathbb Q[t]\): in a symplectic basis with pairing matrix \(J\), the matrix \(J(tI-A)\) is skew-symmetric because \(A^{\mathsf T}J=JA\), has determinant \(\det(tI-A)\) since \(\det J=1\), and its determinant is the square of its Pfaffian. The same reasoning applies to \(B\). Both actual sides have positive genus, so both square factors are nonconstant. They cannot factor \(f(t)^2\) this way when \(f\) is irreducible: each nonconstant square divisor would have to contain the whole \(f^2\). This contradiction proves \(\operatorname{rank} C\ge2\). By §1, \(m\ge3\), which gives the asserted six real contacts. Shifting the degree-two representative by \(\omega\) only adds a scalar operator; the argument used the actual singleton's specified representative.
