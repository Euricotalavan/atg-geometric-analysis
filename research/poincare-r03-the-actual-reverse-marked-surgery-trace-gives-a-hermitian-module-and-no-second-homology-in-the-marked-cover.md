# The actual reverse marked surgery trace gives a Hermitian presentation and no second homology in the marked cover

Supply a genuine circle-free marked top-cell extension, with actual exterior \(W\), genuine first bank \(A\), and pointwise rose map inducing the onto marked \(q:\pi_1(W)\to F_g=\pi_1(A)\). Write \(\Lambda=\mathbb Z[F_g]\) and \(K=\ker q\). Use a genuine relative framed surgery link to the first bank as in the [actual relative surgery theorem](poincare-r03-every-actual-circle-free-marked-exterior-has-a-relative-q-null-integer-surgery-link-to-its-first-bank.md), and reverse its actual \(2\)-handle bordism. If it has \(m\) handles, its genuine reverse nullhomotopic attaching link in \(A\), with its actual integer framings and selected lifts, gives a Hermitian \(m\)-by-\(m\) matrix \(Q\) over \(\Lambda\). Its integral augmentation is unimodular. For the true regular marked cover \(\widetilde W\) corresponding to \(K\),
\[
 H_2(\widetilde W;\mathbb Z)=0,\qquad
 0\longrightarrow\Lambda^m\xrightarrow{\,Q\,}\Lambda^m
             \longrightarrow K_{\mathrm{ab}}\longrightarrow0.
\]
In particular \(K\) is perfect exactly when this actual equivariant linking matrix is invertible over \(\Lambda\). The original forward \(W\)-side attaching link normally generates exactly \(K\), not just a submodule of its abelianization. The matrix is attached to the supplied trace, with its chosen lifts and framings; it is not asserted to be independent of this surgery choice, nor to recognize the actual domain sphere after surgery.

## 1. The precise two actual relative chain bases

Orient the marked trace \(X\) from \(A\) to \(W\), reversing the original relative surgery trace so that the incoming link is the actual dual link in \(A\). Each incoming attaching circle is nullhomotopic in that genuine \(A\) by the relative surgery theorem. Therefore \(\pi_1(X)=F_g\) via the inclusion of \(A\). The bordism map to \(A\) is the identity on this genuine incoming bank and has the given \(q\)-reading on \(W\), so the actual inclusion of \(W\) induces precisely \(q\) under this identification. Seen from \(W\), the same bordism (with reversed direction for this purpose) attaches only its \(m\) actual forward \(2\)-handles. Its fundamental group is therefore the quotient by the normal closure of their very attaching circles. Comparing the two genuine inclusion maps gives the asserted exact normal generation.

Take the universal cover \(\widetilde X\); its restrictions are the actual universal cover \(\widetilde A\) and the actual connected \(K\)-cover \(\widetilde W\). Use the right deck module convention \(e\cdot h=h^{-1}e\), with the displayed \(h^{-1}\) acting as a left deck transformation. Each of the pairs \((\widetilde X,\widetilde A)\) and \((\widetilde X,\widetilde W)\) has only the true translates of the \(m\) relative \(2\)-handles. Its relative group in degree two is therefore free of rank \(m\) over \(\Lambda\), and its other relative homology groups vanish. Since the actual \(\widetilde A\) is contractible, the absolute \(H_2(\widetilde X)\) maps isomorphically to \(H_2(\widetilde X,\widetilde A)\). To represent its basis \(\alpha_i\), choose an oriented lift \(\widetilde\delta_i\) of each genuine reverse attaching curve, cap it by a compact oriented integral \(2\)-chain in \(\operatorname{int}\widetilde A\), and attach the associated real reverse core with matching opposite boundary. For \(H_2(\widetilde X,\widetilde W)\) take the associated reverse cocore classes \(\beta_j\), with signs calibrated so that \(\alpha_i\) meets \(\beta_j h\) algebraically once if \(i=j,h=1\), and zero otherwise. The original vertical boundary is unchanged throughout the trace. The cap chains can be placed wholly in the incoming collar, so the stated intersections with the dual cocores are exactly the ordinary single core–cocore intersections, not pairings with auxiliary handles.

The absolute-to-relative map \(H_2(\widetilde X)\to H_2(\widetilde X,\widetilde W)\) thus has columns given by the framed pairings of the \(\alpha_i\). Explicitly, its entry in row \(j\), column \(i\) is
\[
            Q_{ji}=\sum_{h\in F_g}
                \operatorname{lk}_{\widetilde A}
                 \bigl(\widetilde\delta_i,\ h^{-1}\widetilde\delta_j^{\,\mathrm{fr}}\bigr)\,h,
\]
where \(\mathrm{fr}\) is the physical attaching push-off (also usable in the off-diagonal positions). The linking is computed by a compact chain bounding the first loop. It is unambiguous because \(H_2(\widetilde A)=0\), and only finitely many terms occur by proper discontinuity of the actual deck action on compact sets. This is the equivariant reverse linking interpretation of [Garoufalidis–Levine, §2 and Remark 2.7, physical p. 4](https://people.mpim-bonn.mpg.de/stavros/publications/surgery.pdf#page=4), here in the actual marked relative bordism.

For the sign and indexing, \(\alpha_i\cdot(\alpha_j h)\) is the coefficient of \(\beta_j h\) in this relative image, by the dual basis. Compute it in the incoming collar by putting the pushed cap for \(\alpha_j h\) at a lower height than the cap for \(\alpha_i\). Their cores are parallel framed copies when they are in the same handle, and disjoint in different handles. Thus the intersection is that of the cap for \(\alpha_i\) with the upward product annulus over \(h^{-1}\widetilde\delta_j^{\mathrm{fr}}\). In the trace orientation \(dt\) followed by the incoming bank orientation, moving \(dt\) past the oriented \(2\)-chain crosses two dimensions, so the intersection sign is the incoming linking sign. This gives the displayed entry. In the right-module convention a class \(\sum_i\alpha_i a_i\) has image \(\sum_{j}\beta_j\bigl(\sum_i Q_{ji}a_i\bigr)\); this is ordinary matrix multiplication on coordinate columns with entries multiplying on the left. Finally, the real symmetric intersection pairing in dimension four and its deck invariance give \(Q_{ij}=\overline{Q_{ji}}\), with \(\overline h=h^{-1}\). This is Hermitian in the actual coordinates just specified.

## 2. Augmentation, injection, and the marked kernel

The long exact sequence of the true pair \((\widetilde X,\widetilde W)\) gives
\[
 0\longrightarrow H_2(\widetilde W;\mathbb Z)\longrightarrow\Lambda^m
 \xrightarrow{Q}\Lambda^m\longrightarrow
 H_1(\widetilde W;\mathbb Z)\longrightarrow0,
\]
since there are no relative \(3\)-cells and \(H_1(\widetilde X)=0\). The final group is \(K_{\mathrm{ab}}\), with the genuine marked deck action expressed in the stated right convention.

In the ordinary pair \((X,W)\), the same bases are the projected real core and cocore bases. The ordinary matrix of the absolute-to-relative map is the augmentation \(\varepsilon(Q)\); for each actual handle it sums all translates of its lifted coefficient, equivalently computes the ordinary linking number using the projected compact chain. Now \(H_1(W;\mathbb Z)\to H_1(X;\mathbb Z)\cong H_1(A;\mathbb Z)\) is the integral isomorphism induced by the true \(q\): the \(g\) actual proper-tube meridians form a basis by Mayer–Vietoris in the original domain ball, and their genuine exponent matrix is unimodular, as in the [circle-free meridian theorem, §1](poincare-r03-a-circle-free-actual-top-cell-tangle-has-the-same-nilpotent-quotients-as-its-marked-free-bank.md). Exactness gives surjectivity of the square integer absolute-to-relative map, so \(\varepsilon(Q)\) is unimodular.

Use the **group-ring** Magnus–Fox embedding proved in [Ara–Dicks, Theorem 2.11, physical p. 6](https://mat.uab.cat/~dicks/PowerSeries.pdf#page=6):
\[
   \mathbb Z[F_g]\ \hookrightarrow\
          \mathbb Z\langle\!\langle X_1,\ldots,X_g\rangle\!\rangle,
                   \qquad x_i\longmapsto 1+X_i .
\]
This is the integral ring injection (their proof gives separation of the powers of the augmentation ideal), not only the injectivity of the free group into units. The constant matrix of the series image of \(Q\) is precisely \(Q_0=\varepsilon(Q)\). Writing that series image as \(Q_0(1+R)\), each entry of \(R\) has strictly positive degree. The noncommutative geometric series \(\sum_{n\ge0}(-R)^n\) is a well-defined two-sided inverse of \(1+R\) in the degree-completed matrix ring; at every degree only finitely many powers contribute. Thus the series image of \(Q\) is invertible. Because the underlying integral group-ring map is injective, a group-ring column in the kernel of \(Q\) must itself be zero. This is injectivity on the uncompleted module, **not** surjectivity or invertibility over that module from the power-series calculation.

The exact sequence now proves \(H_2(\widetilde W)=0\) and the asserted actual module presentation for every supplied circle-free comparison. The cokernel is zero exactly when the already injective \(Q\) is surjective, in which case it has a two-sided \(\Lambda\)-matrix inverse. In particular the perfectness equivalence is an uncompleted integral statement. A perfect marked kernel need not be trivial, and this calculation, ordinary unimodularity, and the normal-generation statement by themselves do not replace the unresolved true sphere-returning repair.
