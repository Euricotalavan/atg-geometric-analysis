# The actual double-page-framing has exact odd-torus instanton rank

Keep the genuine high-framing six-hit figure-eight chart, \(2\le q=|k|\le14\) and \(p=|f|\ge1001\), with \(\mu=\lambda+k\ell\). Let
\[
Q_* = P_{BD}(\eta_B,\eta_D),\qquad S_i=Q_*(\lambda+i\ell)\quad(i\in\mathbb Z),
\]
using the [true double-page-framing identification](poincare-r03-native-double-page-framing-is-exact-torus-bundle-fibre-surgery.md), §§1–3. Thus \(S_k=R(\eta_B,\eta_D)\) is the actual original two-core exterior after its **two page slopes**, not after its original two meridians. Let \(T\subset Q_*\) be a genuine closed torus fibre away from the drilled page circle, retained in each filling. For **every** admissible determinant marking \(w\) on \(S_k\) odd on this actual \(T\),
\[
\dim_{\mathbb C} I_*(S_k)_w=2q,\qquad
\dim_{\mathbb C} I_*(S_k\mid T)_w=q,\qquad
\dim_{\mathbb C} I^\#(S_k;w)=2q .                         \tag{1}
\]
The last group is the **twisted** framed group of that same marking, not unmarked \(I^\#(S_k)\). No original \(M\) or unrelated filling is recognized. The proof also describes the actual \(\lambda\)-closure as a concrete lens space connected sum \(S^1\times S^2\).

## 1. The actual zero endpoint and the odd-torus bundle endpoint

Cut \(Q_*\) on \(T\); the genuine resulting piece is \(S^1_x\times P_3\) for \(P_3\) the base pair of pants. The old cusp is one of its three tori. The true \(\lambda\) is \(S^1_x\) there, while \(\ell\) is the ordinary tube meridian. A proper base arc joining an outer lid boundary to the old cusp yields a vertical annulus. Capping its old-cusp rim by the true \(\lambda\) meridian disk gives a compressing disk for the actual re-sewn \(T\) in \(S_0\). Compressing the torus along this disk makes an embedded sphere homologous to \(T\); the latter is nonseparating by the actual return loop, which survives this fill. Thus any marking odd on \(T\) is odd on that sphere. Such an adjoint bundle has no flat connection, and its instanton homology is zero; compare the explicit odd-sphere vanishing in [Chen–Scaduto, §1](https://www.math.miami.edu/~cscaduto/papers/nilpotency.pdf#page=2).

For the exact unmarked topology of this endpoint, choose instead a proper base arc from the old cusp boundary back to itself, separating the two lid boundaries. Its vertical annulus caps by two disjoint true \(\lambda\)-disks to a separating sphere in the **cut block**. Cut on this sphere before sewing the lids and cap each of its copies with a ball. The two resulting pieces are solid tori whose meridians are the actual \(x\)-fibres on their corresponding lids: on either annulus-base side, the cap ball completes the adjoining real \(D^2_x\times I\) half of the filling solid torus across the other interval of its outer circle, giving \(D^2_x\times S^1\) attached to the outer boundary of \(S^1_x\times(\text{annulus})\). The inner lid markings are untouched. Gluing their actual lid tori by \(F\) gives the concrete genus-one lens \(L_F\) whose marked meridians are \(x,Fx\); it has order \(p\) in homology. Omitting the two cap balls and sewing the resulting sphere boundaries adds \(S^1\times S^2\), since the lid gluing has already connected the two pieces. Therefore \(S_0\cong L_F\#(S^1\times S^2)\) with \(L_F\) specified by this actual oriented torus gluing. This does not use a group-only lens identification.

The other endpoint \(Y_F=Q_*(\ell)\) is the actual torus bundle of return \(F\). It has \(H_1\cong\mathbb Z\), since trace three and determinant one give \(\det(F-I)=-1\). Accordingly it has just one admissible adjoint bundle mod two odd on \(T\). Its true odd-torus instanton group has dimension two. To see this, take the disjoint union of the actual bundles with returns \(F\) and \(F^{-1}\) and odd fibre markings chosen with Chern evaluation one; the inverse bundle has the same first homology calculation. Cut each on its own torus fibre and apply [Kronheimer–Mrowka, Theorem 7.7](https://arxiv.org/pdf/0807.4891#page=57) with matching fibre coordinates. The crossed gluing gives the connected torus bundle with product return, \(T^3\): the two actual product cylinders traverse \(F\) and \(F^{-1}\) successively. It has the odd fibre marking, possibly tensored with a class dual to a fibre-tangent circle, which does not change the rank by their Proposition 7.8 (up to an even class these are all choices). The two marked fibres in this product are homologous as oriented surfaces, so its simultaneous \(I(\cdot\mid T)\) group is the same as for a single fibre. By their Proposition 7.4/7.8 it has dimension one. The two incoming \(I(\cdot\mid T)\) groups tensor to it by genuine genus-one excision and hence each has dimension one. This excision starts with fibres in **distinct components**, as required.

For an admissible marking odd on an embedded torus, the relation \(u^2=64\), \(u=4\mu(\mathrm{pt})\), holds by [Scaduto, §9.8](https://arxiv.org/pdf/1401.2093#page=62); in genus one \(I(\cdot\mid T)\) is the \(+2\) point eigenspace by the proof of KM Theorem 7.7. The two point eigenspaces have equal dimension: the degree-four point operator in the relative mod-eight grading is conjugated to its negative by multiplying each grade \(j\) by \(e^{\pi i j/4}\). Thus the full odd unframed rank on \(Y_F\) is exactly two.

## 2. Actual signed Farey triads and matching decorations

For each integer \(i\), the three actual slopes
\[
          \ell,\quad \lambda+i\ell,\quad \lambda+(i+1)\ell
\]
are a determinant-one Farey triad (take the cyclic order giving the surgery signs). Indeed their pairwise distances are one; viewed as surgeries on the real core after any adjacent filling, choose the second primitive slope as its chosen framing and the remaining slope as framing plus meridian up to the compatible signs. Use the [admissible instanton triangle, Scaduto Theorem 2.1 and Fig. 1](https://arxiv.org/pdf/1401.2093#page=5), equivalently [Baldwin–Sivek I, Theorem 2.26](https://arxiv.org/pdf/1910.13374#page=18). A multicurve in the true unfilled \(Q_*\) supplies the common marking; the triangle's specified additional loop at the zero vertex can be the usual boundary push-off in its actual surgery collar. It misses the retained \(T\). These three pairs are admissible whenever the common cycle meets \(T\) oddly. Conversely, given an arbitrary desired odd marking at one of the \(S_i\) vertices, lift its mod-two Poincaré-dual cycle through the surjection \(H_1(Q_*;\mathbb F_2)\to H_1(S_i;\mathbb F_2)\); if that is the decorated vertex subtract the boundary push-off before taking the common representative. The actual pushed-off loop is disjoint from \(T\), so the chosen common cycle and each resulting vertex are still odd on that same \(T\). A representing multicurve can be chosen in the interior disjoint from the filling collars. This proves the rank inequality for every desired marking, rather than tacitly identifying all markings on neighboring fillings.

Start with the zero rank at \(S_0\) and use the true bundle endpoint \(Y_F\) of rank two in each of these adjacent triads, going toward positive or negative \(i\) as needed. Exactness gives
\[
             \dim I_*(S_i)_w\le 2|i|
\]
for every odd-\(T\) marking. It is not asserted that the slopes \(\lambda,\lambda+i\ell,\lambda+(i+1)\ell\) themselves form a triangle for large \(i\).

## 3. The true binding zero-surgery gives the matching lower bound at \(i=k\)

The manifold \(S_k\) is also the **actual zero surgery** on the preferred mixed binding \(A\) in the rational homology sphere \(Y_0\): making the first real \(\eta_D\) replacement gives the actual binding exterior, and the other \(\eta_B\) is its actual fibre-rim longitude \(v\). Use [the verified binding chart and its two-variable torsion](poincare-r03-native-preferred-mixed-binding-exact-knot-floer-ranks.md), §§1–2, together with [the genuine relative core swap](poincare-r03-native-single-page-framing-original-link-exterior-is-hyperbolic-from-winding-three.md), §1, identifying that same \(\eta_B\) with \(v\). In the actual finite coordinate \(z\) and free coordinate \(h\), that meridional relative torsion is \(J_d(z)+S_k(z)(h+h^{-1}-2)\), up to one deck unit, where \(d=|f-k|\) and \(J_d(1)=d,\ S_k(1)=k\). Its augmentation on torsion \(z=1\) is the ordinary single-variable Alexander polynomial with the rational-ambient normalization
\[
           \Delta_{A\subset Y_0}(h)=d+k(h+h^{-1}-2).
\]
Here augmentation of the relative torsion keeps the \(h\) variable, so it is exactly the single-variable Alexander order (equivalently use the meridional annulus torsion factor over \(\mathbb Q(h)\)). Symmetry and the value \(d>0\) at one fix the Laurent unit after augmentation. This \(\Delta\) is normalized at one by \(|H_1(Y_0)|\), not by one. The binding is integrally nullhomologous, so actual zero-surgery gives \(b_1(S_k)=1\) and the same torsion order \(d\).

[Poudel, Theorem 1.1 and equation (4.1)](https://ms.mcmaster.ca/~ppoudel/Research/Lescop.pdf#page=1) give the admissible Euler characteristic in this rational-ambient zero surgery. In his normalization
\(\lambda_L(S_k)=\Delta''(1)/2-d/12\) and
\(\chi(I_*(S_k)_w)=-2\lambda_L(S_k)-d/6\) for **every** admissible bundle. Thus this Euler characteristic has absolute value \(2q\). This uses the full Theorem 1.1, rather than the preliminary Prop. 4.1 which has a triviality-on-exterior marking hypothesis. The upper bound of §2 must be equality. The odd torus gives the equal \(+2,-2\) point eigenspace ranks \(q\) as above. Finally Scaduto's §9.8 identifies the full admissible and twisted framed total ranks when an embedded odd surface has genus at most two; our actual \(T\) has genus one. This proves (1).
