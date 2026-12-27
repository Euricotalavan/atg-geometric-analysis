# Actual homology-sphere Heegaard normalization and its even Johnson hyperelliptic commutator

**R609 — exact genuine marked Torelli normalization, followed by a conditional obstruction in a nonstandard simply connected source.** Let \(Q\) be an oriented integral homology 3-sphere with a supplied actual oriented genus-\(g\) Heegaard splitting, \(g\ge3\). There is an actual genus-\(g\) Heegaard splitting of the independently known oriented sphere with a common genuine boundary hyperelliptic involution \(\tau\) on its oriented reference surface \(S\), and ordinary orientation-compatible identifications of the two supplied handlebodies with those reference handlebodies, such that \(Q\) is the actual result of a **Torelli** relative gluing \(f\in\mathcal I_g\) of the two reference banks. This is an ordinary normalization by actual handlebody homeomorphisms preserving the same supplied splitting genus and oriented source type, not a new Heegaard splitting after stabilization.

Choose the actual standard hyperelliptic actions on those transported two handlebodies from this normalization. Their carried mapping classes on the same \(S\) are \(\tau\) and \(f\tau f^{-1}\). Thus in the indicated order their product is the actual mapping class
\[
                       T=\tau f\tau f^{-1}=[\tau,f]\in\mathcal I_g .
\]
For the classical closed-surface Johnson homomorphism
\[
       \mathcal J:\mathcal I_g\longrightarrow
            \Lambda^3 H/(\omega\wedge H),\qquad H=H_1(S;\mathbb Z),
\]
where \(\omega\) is the integral oriented symplectic form element in \(\Lambda^2H\), this carried product satisfies the exact signed integral identity
\[
                             \mathcal J(T)=-2\,\mathcal J(f).
\]
This statement concerns the specific normalized choice of the two boundary involutions, not arbitrary independent other choices. If the original \(Q\) is also simply connected and genuinely nonstandard, the preceding all-Heegaard theorem gives \(T\ne1\) and infinite order, for **every actual such normalized gluing** relative to this common standard hyperelliptic model. Thus \(f\) cannot commute with \(\tau\). A nonzero \(\mathcal J(f)\) certifies a nonzero even Johnson class of this commutator, but no such nonvanishing is asserted and the commutator need not be detected at the Johnson first level. The homological normalization and Johnson identities are classical in nature; no novelty is claimed for those inputs. This is not a recognition of an arbitrary simply connected source.

## 1. Actual orientation-preserving handlebody homology normalizations

Choose a genuine genus-\(g\) Heegaard model of the known oriented sphere in which the same actual hyperelliptic involution extends over both reference handlebodies. One may use the ordinary double of the actual unknot in a bridge presentation with \(g+1\) bridges (take its true trivial one-bridge position and introduce \(g\) small ordinary bridge perturbations), whose genuine ordinary double is the known sphere; each of its two actual trivial ball tangles has genuine genus-\(g\) handlebody double. Thus its actual global double deck provides the same hyperelliptic boundary action on the two reference banks. Equivalently one can use the ordinary standard symmetric genus-\(g\) Heegaard model. Call the reference banks \(A,B\), with common genuinely oriented surface \(S\). Use the reference boundary identifications between them to express all subsequent gluing changes by orientation-preserving self-maps of \(S\) (the original and reference manifold boundary gluing maps both use the opposite-boundary orientation convention).

Write \(L_A,L_B\) for the actual meridian-kernel sublattices of \(H=H_1(S)\) induced by the two reference handlebodies. Each is a rank-\(g\) primitive Lagrangian for the actual boundary symplectic pairing: the actual complete proper meridian disk systems generate the kernels, with genuine dual core loops providing the complementary generators. The integral Mayer–Vietoris isomorphism for this actual known sphere says \(H=L_A\oplus L_B\). Thus we may choose an integral symplectic basis \((a_1,\dots,a_g,b_1,\dots,b_g)\) with \(L_A=\langle a_i\rangle\), \(L_B=\langle b_i\rangle\); the cross pairing is unimodular because the two Lagrangians are complementary in this integral unimodular lattice. This is a coordinate choice on the actual reference surface.

Choose ordinary orientation-compatible homeomorphisms between the supplied actual handlebody banks of \(Q\) and the corresponding reference banks, initially arbitrary. This describes the supplied \(Q\) as \(A\) joined to \(B\) by an actual orientation-preserving relative gluing change \(f_0\) on \(S\): the original \(A\)-side meridian lattice is \(L_A\), the incoming \(B\)-side lattice is \(f_{0*}(L_B)\). Mayer–Vietoris in the actual \(Q\), an integral homology sphere, yields the integral direct-sum condition
\[
                           H=L_A\oplus f_{0*}(L_B).
\]
Write the actual symplectic matrix of \(f_{0*}\) in the chosen reference basis in block form
\[
                    \begin{pmatrix}A_0&B_0\\ C_0&D_0\end{pmatrix}.
\]
Projection onto the \(b\)-coordinate lattice in the above direct sum shows \(D_0\) is unimodular. The incoming lattice is the graph of the integral matrix \(E=B_0D_0^{-1}\) from the \(b\)- to the \(a\)-coordinates; its genuine symplectic isotropy makes \(E=E^{\mathsf t}\). In fact the block column isotropy is \(B_0^{\mathsf t}D_0=D_0^{\mathsf t}B_0\), giving this symmetry after multiplication by the two inverse matrices. Hence the symplectic shear
\[
                  P_A=\begin{pmatrix}I&-E\\0&I\end{pmatrix}
\]
fixes \(L_A\) and sends \(f_{0*}(L_B)\) exactly to \(L_B\). It follows that \(P_B=(P_Af_{0*})^{-1}\) is another integral symplectic map, preserving \(L_B\).

These are realized by real handlebody homeomorphisms, not merely automorphisms of their homology groups. The exact primary statement is J. Birman, D. Johnson and A. Putman, *Symplectic Heegaard splittings and linked abelian groups*, Advanced Studies in Pure Mathematics 52 (2008), Lemma 1.8, arXiv author version physical p. 8, https://arxiv.org/pdf/0712.2104#page=8. It identifies the integral symplectic image of orientation-preserving boundary mappings extending over a standard handlebody with the whole stabilizer of its meridian lattice (their block convention puts the meridian generators in the other block). Apply this on each actual reference handlebody, with its indicated symplectic meridian marking. Its underlying elementary realizations can also be seen directly: permutations and orientation choices of a true complete disk system, and band slides of one real meridian disk over another along a disjoint boundary arc, realize the elementary unimodular changes on the meridian lattice. The new actual disk system is again complete, since cutting on the unchanged other disks gives a true solid torus in which the slid disk differs from its former meridian by a small band to a boundary scar, hence is still a meridian. Matching the two true complete systems and their disk-face pairs in the cut known ball extends an oriented handlebody comparison. The remaining unipotent symmetric shears are generated by actual disk twists about meridians with classes \(a_i\) and \(a_i+a_j\) (or the corresponding \(b\)-classes on \(B\)); the latter are realized by genuine band-sum disks. Their boundary transvections give the symmetric rank-one matrices, and these generate every integral symmetric matrix with arbitrary integer powers. The ordinary disk twist extends over its actual disk product. Thus the stabilizers are actual handlebody maps, in agreement with the exact primary lemma; merely preserving a lattice is not being confused with extending a particular boundary homeomorphism.

Take actual orientation-preserving handlebody homeomorphisms with boundary maps \(p_A,p_B\) inducing the indicated \(P_A,P_B\), respectively. Composing \(f_0\) on left and right by these true extensions changes only the chosen identifications of the two original real handlebodies. Therefore
\[
                             f=p_A f_0 p_B
\]
gives the actual same oriented source and the same Heegaard splitting up to its actual whole-bank comparisons, with no changes of genus. Its integral action on \(H\) is \(P_Af_{0*}P_B=I\), so its actual mapping class is Torelli. We have normalized by genuine topological extensions; we have not assumed that the original attaching map extending over the other handlebody follows from homology alone.

## 2. The two actual transported hyperelliptic maps and their Johnson class

Choose on \(A\) and \(B\) the reference hyperelliptic actions that coincide on \(S\) in the known-sphere comparison. In the new true attaching marking \(f\) of \(B\) its carried boundary action is \(f\tau f^{-1}\), while the one on \(A\) is the genuine \(\tau\). On the common oriented \(S\) their two classes are actual order-two hyperelliptic boundary classes. Their product in the indicated order is exactly \(T=\tau f\tau f^{-1}=\tau f\tau^{-1}f^{-1}\). It lies in the genuine \(\mathcal I_g\), since \(f\) does and \(\tau_*\) is \(-I\). This is the product of the chosen actual cap classes, not an arbitrary commutator substituted for the gluing.

Use the original primary D. Johnson, *An abelian quotient of the mapping class group \(\mathcal I_g\)*, Math. Ann. 249 (1980), 225–242, §6 printed pp. 237–238 / physical pp. 13–14, in particular Lemma 7A, https://nsalter.science.nd.edu/teaching/torelli/johnsontorelli.pdf#page=13. In this section the author constructs the closed-surface homomorphism into the quotient \(V=\Lambda^3H/u(H)\), with \(u(x)=\omega\wedge x\), and explicitly states that it commutes with conjugation by the whole mapping class group and the symplectic action on that quotient. (His open-surface Lemmas 2D and 3 establish the same equivariance before passage to the closed quotient.) This is the conventional closed-surface first Johnson homomorphism, written here as \(\mathcal J\); choosing its opposite overall sign would not change our identity. The quotient is precisely the indicated integral lattice \(\Lambda^3H/(\omega\wedge H)\), not the open-surface target without that quotient.

In the actual lattice \(H\), \(\tau_*=-I\). Its third exterior-power action is therefore \(-I\) on \(\Lambda^3H\) and on this quotient (the symplectic form element \(\omega=\sum_i a_i\wedge b_i\) is fixed). Using the genuine equivariance and homomorphism laws, and the selected order of the original two involutions,
\[
 \mathcal J(T)
    =\mathcal J(\tau f\tau^{-1})+\mathcal J(f^{-1})
    =\tau_*\mathcal J(f)-\mathcal J(f)
    =-2\mathcal J(f).
\]
There is no residual sign from swapping the two handlebody labels because their order in this displayed product was explicitly fixed. The target is torsion-free: in the displayed symplectic basis each vector \(\omega\wedge a_i\) or \(\omega\wedge b_i\) is a sum with coefficients \(\pm1\) of basis three-fold monomials containing one complete pair \(a_j,b_j\) and that indicated different basis vector. Each such monomial has just one complete pair, so these supports are disjoint for the different indicated third vectors. For \(g\ge2\) each is nonempty. Thus the sublattice \(u(H)\) is the direct sum of primitive single-vector sublattices in disjoint coordinate blocks of the free exterior lattice. It is primitive, and its quotient is a free abelian lattice. This proves the asserted integral even-class consequence, including nonvanishing of the product's Johnson class if \(\mathcal J(f)\ne0\).

If the source is the hypothesized nonstandard simply connected \(Q\), apply [the actual two-handlebody noncommuting class theorem](poincare-r03-the-two-actual-handlebody-hyperelliptic-boundary-classes-in-a-nonstandard-simply-connected-heegaard-source-generate-an-infinite-dihedral-group.md) to these genuine transported choices. It forces the two involution classes distinct with infinite-order product \(T\). Thus this actual homologically normalized gluing \(f\) is outside the centralizer of the reference \(\tau\), and every normalization of the stated kind has the same necessary noncommutation. Its first Johnson class can nevertheless be zero; the theorem concerns an exact relation in a chosen normalization and does not make the Johnson class an invariant distinguishing arbitrary simply connected sources. It is also not an assertion that a nonzero Johnson class implies a nonstandard source. \(\square\)
