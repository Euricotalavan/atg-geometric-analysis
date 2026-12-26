# The actual finite-cover homology diagonal matches first homology and cohomology with every fixed finite-image local system

**FINAL R580.** Retain exactly the actual normalized high-distance trefoil diagonal and its uniform marked finite-target relative level comparison, from [the actual integral finite regular-cover homology theorem](poincare-r03-one-actual-normalized-high-distance-family-matches-integral-homology-of-all-fixed-finite-regular-covers-in-every-marked-base-cap.md). For every fixed finite target \(F\), at all sufficiently late stages, all corresponding actual homomorphisms of the ordinary exteriors and of **all actual ordinary marked caps** into \(F\) have the same first homology and first cohomology with any common finite-image local coefficient module, and the same degree-zero groups. Here the underlying module may be arbitrary, even integral or in positive characteristic, and is not presumed finite, flat or semisimple. The stage is uniform over the true marked slopes and all modules factoring through the fixed finite target. This is not a comparison of representations of infinite image or of arbitrary higher-degree twisted homology, and no powered orbifold coefficient convention is needed.

## 1. Keep the actual relative filled deck module and its boundary map

Use a fixed target in the finite prefix and one corresponding actual exterior homomorphism, with common actual finite image \(H\). Let \(\widehat E_i\) be its actual image-kernel regular exterior cover on row \(i\) (with \(i=0\) denoting the true trefoil anchor), and let \(P_i\) be the full actual lifts of the selected base level-rim objects. Both \(P_i\) are finite sets of genuinely marked points with the same \(H\)-action, identified sheet by sheet. The previous theorem's relative Mayer–Vietoris computation identifies
\[
 H_1(\widehat E_i,P_i;\mathbb Z),\qquad
 H_0(P_i;\mathbb Z),\qquad
 \partial:H_1(\widehat E_i,P_i;\mathbb Z)\longrightarrow H_0(P_i;\mathbb Z)
\]
as integral deck modules with the identical indicated map. Every corresponding actual closed lifted peripheral word has its class identified, including true primitive preferred-longitude corrections as actual integers.

For a specified true ordinary cap through which these actual exterior maps factor, attach the genuine upper smooth solid tori along their actual corresponding marked slopes to obtain the ordinary regular image-kernel manifold covers \(\widehat M_i\). Retain the same actual object sets \(P_i\subset\widehat E_i\subset\widehat M_i\); the attachment does not identify different old objects. Excision gives \(H_1(\widehat M_i,\widehat E_i;\mathbb Z)=0\) and \(H_2(\widehat M_i,\widehat E_i;\mathbb Z)\) the free group on the upper relative meridian disks, from the actual solid-torus/boundary pairs. The exact sequence of the triple \((\widehat M_i,\widehat E_i,P_i)\) therefore identifies
\[
 H_1(\widehat M_i,P_i;\mathbb Z)
    = H_1(\widehat E_i,P_i;\mathbb Z)/
       \langle\text{actual upper meridian cycle classes}\rangle .
\]
All the cycle classes are identified by the preceding theorem in the genuine relative module as well as absolutely. These identical equivariant quotients also have the identical boundary map into \(H_0(P_i;\mathbb Z)\): meridian cycles close and hence have zero boundary there, and the pair sequence is natural for the actual inclusion. Thus in the filled case, too, the relative deck module and its boundary map agree. The deck action remains free in these ordinary manifold covers.

## 2. An elementary relative chain argument, without flatness

For either of the actual ordinary manifolds \(X_i\) above (unfilled or filled), use a finite cellular model of the genuine pair \((X_i,\overline P_i)\), placing the finitely many base objects \(\overline P_i=P_i/H\) among its vertices. Lift to the genuine regular covering pair \((\widehat X_i,P_i)\). Write \(R=\mathbb Z[H]\) and use consistent right deck-module convention for cellular chains \(C=C_*(\widehat X_i,P_i;\mathbb Z)\); for cohomology use the corresponding left convention, or equivalently invert deck elements. Each chain module is free over \(R\), since cells are ordinary lifted cells in a genuine regular unbranched cover. Relative \(H_0(C)=0\) because \(\widehat X_i\) is connected and \(P_i\) nonempty. Therefore \(d_1:C_1\to C_0\) surjects and splits over \(R\) since \(C_0\) is free. Write \(C_1=\ker d_1\oplus C_0\) by this splitting. The second differential lands in \(\ker d_1\) and the last summand is the contractible pair \(C_0\to C_0\). Removing this pair leaves a chain complex with zero degree-zero chain group, and with degree-one homology \(\operatorname{coker}(d_2:C_2\to\ker d_1)\).

For any left \(R\)-module \(V\) defining the actual local system via the given homomorphism to \(H\), tensoring this split chain equivalence gives the natural isomorphism
\[
 H_1(X_i,\overline P_i;V)
       \simeq H_1(\widehat X_i,P_i;\mathbb Z)\otimes_R V .
\]
Indeed the contractible pair stays contractible, and the remaining first homology is the tensor of a cokernel by right exactness, with no flatness. The canonical comparison is independent of the chosen splitting, since it sends a relative integral cycle tensored with its coefficient to that local-coefficient cycle. Likewise, with left deck convention, applying \(\operatorname{Hom}_R(-,V)\) to the same split chain complex gives
\[
 H^1(X_i,\overline P_i;V)
       \simeq \operatorname{Hom}_R(H_1(\widehat X_i,P_i;\mathbb Z),V)
\]
by the defining universal property of the cokernel; again no injectivity or semisimplicity of \(V\) is required.

Both identifications respect the true pair boundary/coboundary maps. Explicitly for homology, a relative cycle in the lifted pair has an absolute chain representative whose boundary is a zero-chain supported on the actual \(P_i\). Tensoring sends precisely that boundary to the marked-object chain with its corresponding coefficient. The degreewise split exact sequence of lifted chains for the pair stays exact after tensoring, so its connecting map is exactly \(\partial\otimes 1\). For cohomology, an actual zero-cochain on the lifted object set paired with an integral relative cycle evaluates on its lifted boundary, so the relative coboundary is precisely precomposition by \(\partial\). Also \(H_0(\overline P_i;V)\) and \(H^0(\overline P_i;V)\) are obtained from the free module of the actual lifted objects by tensoring or applying Hom respectively, and those groups are identified as well.

Because the object set is discrete, its own first homology and cohomology vanish. The pair sequences then give the absolute twisted first homology as the kernel of the indicated relative-to-object boundary, and its absolute degree-zero homology as the cokernel. Dually they give the absolute twisted first cohomology as the cokernel of the indicated object-to-relative coboundary, and its absolute degree-zero cohomology as the kernel. The actual module and boundary-map identities of §1 hence prove all the asserted integral or arbitrary-module comparisons, for both unfilled and ordinary filled cases. This specializes to the earlier real adjoint-cohomology comparison for corresponding finite images but does not compare dense representations. One stage per fixed target works for all true slopes and every such coefficient module. \(\square\)