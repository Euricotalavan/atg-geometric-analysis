# The actual circle-free marked kernel abelianization is torsion-free and is large whenever nonzero in genus at least two

Supply the genuine circle-free marked top-cell comparison, with actual tangle exterior \(W\), marked onto \(q:\pi_1(W)\to F_g\), and \(K=\ker q\). Then the underlying **integral abelian group** \(K_{\mathrm{ab}}\) is torsion-free. For any free basis \(x_1,\ldots,x_g\) of the marked \(F_g\), and the genuine right deck action \(m\cdot x=x^{-1}m\), the map
\[
       (K_{\mathrm{ab}})^g\longrightarrow K_{\mathrm{ab}},
             \qquad (m_i)\longmapsto\sum_i m_i(x_i-1)
\]
is an isomorphism of abelian groups. Consequently if \(g\ge2\) and \(K\) is nonperfect, then \(\dim_{\mathbb Q}(K_{\mathrm{ab}}\otimes\mathbb Q)=\infty\). These are restrictions on the actual abelianization. In particular the finite normal generation by a real surgery link does not bound this rational dimension, and a perfect kernel is not asserted to be trivial.

## 1. All prime reductions of the exact actual trace are injective

Take the actual matrix of the [reverse marked surgery trace](poincare-r03-the-actual-reverse-marked-surgery-trace-gives-a-hermitian-module-and-no-second-homology-in-the-marked-cover.md), with \(\Lambda=\mathbb Z[F_g]\). Its ordinary augmentation is an integral unimodular matrix, and its actual universal trace map gives the free **right** \(\Lambda\)-module resolution
\[
     0\longrightarrow \Lambda^m\xrightarrow{Q}\Lambda^m
             \longrightarrow K_{\mathrm{ab}}\longrightarrow 0.
\]
For each prime \(p\), reduce \(Q\) over \(\mathbb F_p[F_g]\). The augmentation is still invertible, and the [Magnus–Fox ring injection for arbitrary coefficient rings, Ara–Dicks Theorem 2.11, physical p. 6](https://mat.uab.cat/~dicks/PowerSeries.pdf#page=6) applies separately over this very \(\mathbb F_p\). The noncommutative geometric series inverse of the augmented-unit matrix in the formal power series ring gives injectivity of the reduced matrix over \(\mathbb F_p[F_g]\). It does not claim its surjectivity over that ring. The same relative core and cocore bases compute the actual long exact sequence of \((\widetilde X,\widetilde W)\) with \(\mathbb F_p\) coefficients: \(\widetilde A\) is contractible, \(\widetilde X\) simply connected, and both relative pairs have only genuine translates of the \(2\)-handles. Thus \(H_2(\widetilde W;\mathbb F_p)=\ker(Q\bmod p)=0\).

Integral \(H_2(\widetilde W)\) was already zero in the genuine trace theorem. The universal coefficient short exact sequence for the actual cover, whose singular chain groups are free over \(\mathbb Z\), therefore gives
\[
            0=H_2(\widetilde W;\mathbb F_p)
                 \ \cong\ \operatorname{Tor}^{\mathbb Z}_1
                                   \bigl(H_1(\widetilde W;\mathbb Z),\mathbb F_p\bigr).
\]
The latter is precisely the subgroup of \(H_1(\widetilde W;\mathbb Z)=K_{\mathrm{ab}}\) killed by \(p\). This applies to every prime, so there is no nonzero element of finite integral order. Equivalently, in the given cokernel, \(p v=Qw\) implies \(w\equiv0\bmod p\) by the reduced injection, and division by \(p\) in the free integral coordinate modules gives \(v\in\operatorname{im}Q\). The assertion is not that \(K_{\mathrm{ab}}\) is free abelian or that its specializations in finite covers have no torsion.

## 2. The actual marked free-basis map on the abelianization

View \(\mathbb Z\) as a trivial **left** \(\Lambda\)-module by the augmentation. Applying \(-\otimes_\Lambda\mathbb Z\) to the displayed free right resolution computes \(\operatorname{Tor}^{\Lambda}_i(K_{\mathrm{ab}},\mathbb Z)\). The resulting matrix on the two terms is \(\varepsilon(Q):\mathbb Z^m\to\mathbb Z^m\), so its kernel and cokernel both vanish. To calculate those same Tor groups in the other variable, use the length-one free **left** resolution of \(\mathbb Z\) from the universal tree of the actual marked free rose. With the chosen free basis its boundary sends the \(i\)-th oriented edge to \((x_i-1)\) times the vertex. Tensoring over \(\Lambda\) with the actual right \(K_{\mathrm{ab}}\) gives precisely the asserted right-multiplication sum. Its kernel and cokernel are the two vanishing Tor groups, proving the isomorphism integrally. No commutativity of the group ring or interchange of right and left coefficients is assumed.

After tensoring this abelian-group isomorphism over \(\mathbb Z\) with \(\mathbb Q\), a finite rational dimension \(d\) would satisfy \(gd=d\). When \(g\ge2\), this forces \(d=0\). Torsion-freeness injects any nonzero \(K_{\mathrm{ab}}\) into that rational vector space, so in the nonperfect case its dimension cannot be finite. The argument supplies neither a sphere-returning repair nor any contradiction to a nontrivial perfect kernel in a genuine marked extension.
