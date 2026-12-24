# A fixed actual shared-binding symmetry can fail for standard sphere caps

There is an actual genus-two parent \(P\) of the [two-foot one-binding type](poincare-r03-two-actual-annular-feet-on-one-solid-torus-give-a-conditional-genus-two-solid-torus-quotient.md), with its fixed actual boundary involution \(\tau\) and solid-torus quotient, for which infinitely many actual genus-two handlebody attaching markings give the standard \(S^3\) but do **not** preserve the cap disk set under \(\tau\). The obstruction is already on the actual integral meridian lattice. This does not rule out a different involution on those same simply connected outputs.

## 1. Keep one actual parent, annular attachment, and boundary symmetry

Take \(X\) as the genuine boundary connected sum of two solid tori \(X_1,X_2\) by one old connecting 1-handle. In the two once-holed boundary arms choose the actual longitude cuffs, one in each, away from the old connecting disk feet. They are nonparallel, nonseparating on the genus-two boundary, and have disjoint marked annular neighborhoods. Glue both to two parallel **longitudinal** annuli of one actual solid torus \(V\), orientably. Each actual \(X_i\) is an annulus collar along its attaching annulus: in coordinates \(S^1\times I\times I\) that annulus is \(S^1\) times one disk-square side. Thus the two added true arms only enlarge the two marked boundary collars of \(V\). The two original 1-handle feet stay distinct in those collars, so after transport the actual \(P\) is \(V\) with one genuine connecting 1-handle, a genus-two handlebody. Fix the action \(\tau_P\) of the cited shared-binding theorem on this same attached \(P\), and write \(\tau\) for the induced action on \(F=\partial P\). Its boundary has exactly two isolated fixed points of rotation type.

The rational symplectic space \(W=H_1(F;\mathbb Q)\) has \(+1\) and \(-1\) eigenspaces of dimension two for \(\tau_*\): the Lefschetz number is two from the two local rotation indices, so the trace on \(H_1\) is zero. The planes are orthogonal to each other by symplectic invariance, and each is symplectic by nondegeneracy on the whole space. The actual meridian Lagrangian \(L_P\) is invariant since \(\tau_P\) extends over \(P\). Its rational space therefore has one line in each eigenplane: each eigenspace intersection is isotropic and hence has dimension at most one, and their direct sum is this two-dimensional invariant Lagrangian.

## 2. A true disk twist makes the cap lattice fail invariance

Choose a genuine complete disk system of \(P\). Among its two oriented rim classes and their sum, at least one has nonzero components in both eigenplanes: if both basis classes are pure they must lie on the two distinct eigenlines of \(L_P\). The sum is represented by a real disk slide along a boundary band between the two genuine disk rims, choosing the indicated sum orientation. Thus there is an actual meridian rim \(a\) with \(\mathbb Q[a]\) not a \(\tau_*\)-invariant line. Its actual boundary twist \(T_a\) extends over the true \(P\)-disk.

Choose any genuine standard sphere cap \(H_0\) of the fixed \(P\), for example by identifying this actual genus-two handlebody with one bank of the known stabilized standard splitting. Let \(L_0\) be its actual meridian lattice. On the same \(F\), attach \(H_j\) by moving only the cap marking by \(T_a^j\). Every closed output is the same actual standard sphere type, since this disk twist extends on the original \(P\) side. By the actual sphere Mayer–Vietoris sequence \(L_{P,\mathbb Q}\) and \(L_{0,\mathbb Q}\) are complementary. In this direct sum the new rational cap lattice is the graph over \(L_{0,\mathbb Q}\) of \(jR\), where
\[
                         R(v)=\epsilon\,\omega(v,[a])[a]
\]
is the rank-one shear for the fixed transvection convention \(\epsilon=\pm1\). It is nonzero because the two Lagrangians are complementary. Its image is exactly the noninvariant line \(\mathbb Q[a]\).

In the same decomposition write \(\tau_*=\begin{pmatrix}U&W_0\\0&V_0\end{pmatrix}\). The graph of \(jR\) would be invariant only if
\[
                             W_0+j(UR-RV_0)=0 .
\]
The operator \(UR-RV_0\) is nonzero: if it vanished then \(U\) would preserve the image line of \(R\), already excluded. The displayed equation can therefore hold for at most one integer \(j\). Also the graphs are distinct because \(R\ne0\). Thus infinitely many actual distinct cap lattices on the fixed marked boundary are noninvariant, despite every resulting manifold being the known standard sphere. A preserved disk set would preserve its homology-span lattice, so the actual disk-set hypothesis of the shared-binding recognition theorem is not automatic from simple connectivity.
