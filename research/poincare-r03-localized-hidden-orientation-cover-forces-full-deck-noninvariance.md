# A localized hidden orientation cover forces full relative deck noninvariance

Use the actual original full twisted \(A\) over \(F_A=N_{\nu,1}\) and the actual order-two absorption on the B side. Thus the unfilled exterior is \(E=A\cup_S B_Q\), with \(S\) the genuine horizontal orientation cover of the twice-bounded B base \(Q=N_{\nu-1,2}\), also the true original horizontal surface \(C_A\) cut at the remaining B-bridge annulus \(J\). Denote this B deck map by \(\tau\). The two true peripheral tori of \(E\) each consist of one A and one B annulus: the A annuli are its original vertical \(T_d\) and the actual \(J\), respectively. Write the four boundary cuffs of \(S\) as \(d_0,d_1,e_0,e_1\), paired by \(\tau\) within each label. Both tori are filled by the actual specified solid tori, giving \(M\).

Let \(H\subset\operatorname{int}F_A\) be a genuine connected compact **nonorientable** base subsurface whose full horizontal cover \(F_H\subset C_A\) lies in the interior of \(S\), away from both actual annular collars. This includes a genuine compact core of a nonorientable hidden cut face of the actual projected \(j\). At each boundary cuff of \(H\), choose either one of its two actual horizontal lifts on \(\partial F_H\). Let \(P\subset S\) be the disjoint union of those chosen true lifts. Then
\[
 H_1(M;\mathbb F_2)=0 \quad\Longrightarrow\quad
                  [P]+\tau_*[P]\ne0
                    \quad\text{in }H_1(S;\mathbb F_2).
\tag{1}
\]
This is imposed for **every** choice of one lift per true cuff. It uses full boundary homology of \(S\), not just the capped surface. It does not require making the two deck translates of the cutoffs disjoint. The proof applies for any actual filling slopes of the two tori in this genuine architecture.

## 1. A true localized cover and its exact horizontal sheet marking

On \(H\) take its genuine orientation double cover. On \(\overline{F_A-H}\), regardless of how many components it has, take the **trivial** two-cover, labelled \(0,1\) on each component. Glue along every boundary cuff of \(H\), assigning either identification of the two sheets independently per actual cuff. This gives a two-cover of \(F_A\), nontrivial since its restriction to the actual \(H\) is the connected orientation cover. Pull it back to the real \(A\) bundle.

On \(F_H\), the pullback of the orientation cover of \(H\) is canonically trivial: a horizontal point of \(F_H\) already specifies one orientation lift of its base point, and the two states in the pullback are agreement or disagreement with that lift. On the complement of \(F_H\) use the labels inherited from the true trivial two-cover of \(\overline{F_A-H}\). Each cuff gluing now toggles between these trivializations on exactly **one** of the two genuine lifts of its boundary circle; it preserves the state on the other. Indeed the two points of the horizontal fibre correspond to opposite orientations of \(H\). The choice of which one toggles is precisely the choice of gluing; arrange it to be the named component of \(P\). Thus the restricted two-cover of the actual \(S\) is the concrete cut-and-toggle cover defined by mod-two transverse intersection with \(P\), with its indicated ordinary labels near **all** four actual cuffs. It is trivial with those labels on the two A annuli: \(T_d\) projects into the actual old collar outside \(H\), and \(J\) is genuinely disjoint from \(F_H\) in the original horizontal \(C_A\). The labels agree on both ends of each of these whole annuli, not just on their core curves.

## 2. If full invariance held, both actual peripheral tori would have trivial covers

Suppose \(P+\tau P\) bounds a mod-two surface chain in \(S\). Use an actual finite subdivision respecting the two multicurves (or a tiny cutoff-relative transverse perturbation, carrying all marked collars). This chain is the sum of the two-cells with coefficient one. Its region coefficient \(f\) is locally constant off the two curves, jumps by one at a bank of their mod-two sum, and is zero on collars of **every** boundary circle because the chain boundary has no boundary-circle term. Equivalently the discrepancy between intersections of any actual path with \(P\) and with \(\tau P\) is \(f\) at its start plus \(f\) at its end. If two banks coincide their contributions cancel and the same statement applies.

On the cut-and-toggle cover of \(S\), lift \(\tau\) by mapping the sheet label \(t\) over \(x\) to \(t+f(x)\) over \(\tau x\). The discrepancy identity proves compatibility across every bank: the two label changes from crossing the source cut and from the change in \(f\) sum to the target cut change. The square adds \(f(x)+f(\tau x)\), which is constant because its jump is zero at every bank and \(S\) is connected. The constant is zero on its boundary collars. This is therefore a free deck lift of order two. Its quotient gives a two-cover of the literal B base \(Q=S/\tau\); pulling back through the actual \(B_Q\) interval bundle restores exactly the prescribed horizontal cover on \(S\). The identification with the A restriction uses the ordinary labels outside \(F_H\), so in particular it is the **same** identification on all four old/native horizontal cuffs.

Because \(f=0\) near every cuff, this quotient identifies the two actual horizontal sides of each B vertical annulus with the same labels. The B cover on each annulus is a trivial labelled two-cover. Gluing the A and B covers across their actual \(S\) therefore gives two labelled copies of each complete peripheral torus: going once around either real cuff preserves the label, and every true transverse traverse through the A annulus and back through the B annulus also preserves it. These two checks are on the actual glued torus, so any longitudinal phase in the transverse comparison and the actual meridional slope cause no ambiguity. Extend across each real filling by two copies of that solid torus. The resulting cover of the actual \(M\) is nontrivial, indeed connected since its restriction to \(A\) is connected. This contradicts \(H_1(M;\mathbb F_2)=0\), proving (1).

## 3. Exact capped refinement in the actual even-\(\nu\) architecture

Cap the four literal cuffs of \(S\), giving the closed orientation cover \(\overline S\) of \(\overline Q=N_{\nu-1}\). Here \(\nu\) is even and \(\overline Q\) has odd crosscap genus. If \(P+\tau P\) vanishes in \(H_1(\overline S;\mathbb F_2)\), choose its region coefficient \(f\) on the capped surface. The same construction on the cut-and-toggle cover now lifts \(\tau\) with square adding the constant \(\kappa=f+f\tau\). If \(\kappa=1\), this is an order-four action, whose square is the original sheet flip, acting simply transitively on each four-point fibre over \(\overline Q\). Its monodromy to \(C_4\) lifts the orientation character of \(\overline Q\): reduction modulo two is exactly the orientation cover. But in a standard crosscap presentation each generator must have an odd value in \(C_4\). The product-of-squares relation then has value two modulo four because the number of crosscaps is odd. This is impossible. Thus \(\kappa=0\).

The chain coefficient near \(d_0,d_1\) in the punctured cover is therefore the same, and likewise near \(e_0,e_1\). Removing the four cap disks shows that \([P]+\tau_*[P]\) in full homology is a combination of \(D=[d_0]+[d_1]\) and \(E'=[e_0]+[e_1]\). Here \(D=E'\ne0\), by the single total boundary relation of the true connected four-cuff surface. Combining with (1) gives the exact alternative
\[
 [P]+\tau_*[P]\ne0\text{ in }H_1(\overline S;\mathbb F_2)
 \quad\text{or}\quad
 [P]+\tau_*[P]=D=E'\text{ in }H_1(S;\mathbb F_2).
\tag{2}
\]
In the latter case the old and native B cuff sheet phases differ by one; one cannot normalize away their **relative** discrepancy by relabelling the entire cover.

There is a stronger capped conclusion when the localized A character \(\chi_H\) is not the **global** A base orientation character \(\xi_A\). In the capped-invariant case \(\kappa=0\) has already supplied the actual two-cover of the unfilled exterior \(E\), even if the region labels are now \(s_d\) on both old cuff collars and \(s_e\) on both native cuff collars. Its two actual longitudinal values are zero; its transverse values are \((s_d,s_e)\) because the true B vertical fibres carry precisely those label changes and both true A annuli preserve the localized outside labels.

There are two additional actual two-covers of \(E\). For \(a\), use the global orientation cover of the original A base and the trivial B cover. On the true A horizontal cover the labels are agreement/disagreement with the actual horizontal orientation point, so they glue to the trivial labelled B cover over all of \(S\). The actual old A vertical fibre exchanges those horizontal reference points, causing a flip, whereas the true \(J\) lies entirely within the original horizontal surface, causing no flip. For \(b\), use trivial A and the global B base orientation cover, with the analogous agreement labels on the actual B horizontal \(S\). Both real B vertical fibres exchange those points. Each entire actual longitudinal cuff traversal has value zero. Thus the real transverse table is
\[
\begin{array}{c|cc|c}
\text{cover character on }E & \text{old torus} & \text{native torus}
& \text{restriction to }A\\ \hline
a &1&0&\xi_A\\
b &1&1&0\\
\ell\ \text{from the capped invariant }P &s_d&s_e&\chi_H
\end{array}
\]
These are values on any actual transverse torus basis element: changing the integer longitudinal phase adds zero. Add \(s_e b+(s_d+s_e)a\) to \(\ell\). Its restrictions to **both whole peripheral tori** are then trivial, so it extends over the actual two fills. The resulting restriction to \(A\) is either \(\chi_H\) or \(\chi_H+\xi_A\). Therefore a nontrivial localization different from \(\xi_A\) cannot have been capped-invariant at all. This argument eliminates the second alternative in (2) in that scope.

In particular \(\chi_H\ne\xi_A\) if the actual outside of \(H\) has a nonorientable component: the first character is trivial and the second nontrivial there. A genuine one-cuff nonorientable hidden core has this property in the present marked residual. Its true outside is connected. If that outside were orientable, the actual \(j\) lies entirely in one of its two horizontal lids and projects to a simple two-sided closed curve in the original A base. If the complementary component at \(d\) were an annulus about that curve, \(j\) would be old-peripheral and \(S=C_A\) cut \(j\) would be disconnected. Otherwise a genuine essential proper return at \(d\) in that complementary component gives an A vertical disk missing \(j\): for a nonseparating projected curve one can return around either real cut cuff, and for a separating nonannular component use its handle/crosscap or another real cuff. This contradicts actual \(j\)-diskbusting. Thus the outside is nonorientable, as required. No capped conclusion of this form is asserted for an arbitrary localization equal to the global orientation.

The same proof works simultaneously for any finite collection of pairwise disjoint genuine nonorientable \(H_i\) with full horizontal supports disjoint from the collars. Choose a true multicurve \(P_i\) for each. Every nonempty sum gives a nontrivial localized A cover by restriction to a chosen \(H_i\), and all compatibility arguments above apply to its disjoint union. Thus \(1+\tau_*\) is injective on their full shadow class span, the classes \([P_i]\) are independent, and passing to capped shadow discrepancies loses at most one rank. The only possible nonzero kernel combination is the one whose actual localization is the global orientation \(\xi_A\), by the two-cover correction above. In particular there is no capped rank loss if the actual outside of their union has a nonorientable component. These are necessary real marking conditions, not a claim that any particular side's geometric overlap is forced to be invariant.


## 4. The complete capped character obstruction and complementary Lagrangians

In the same actual even-\(\nu\), twisted–twisted architecture, assume the actual \(S=C_A\setminus\operatorname{int}J\) is connected. The surface \(\overline{C_A}\) obtained by capping the two old cuffs is the closed orientation cover of \(N_\nu\). Compressing it along the actual core \(j\) of \(J\) gives \(\bar S\), of genus \(\nu-2\). Define
\[
 V=\{\ell\in H^1(A;\mathbb F_2):\ell(j)=0\},\qquad
 r:V\longrightarrow H^1(\bar S;\mathbb F_2),\qquad
 L=\operatorname{Fix}(\tau^*:H^1(\bar S;\mathbb F_2)\to H^1(\bar S;\mathbb F_2)).
\]
Here \(r\) is actual restriction to \(S\) followed by its unique cap extension: the old cuff \(d\) is zero in \(H_1(A;\mathbb F_2)\) by the one-boundary base relation, and the other two cuffs are copies of \(j\). In particular \(\xi_A\in V\) and \(r(\xi_A)=0\), since \(\xi_A\) already vanishes on the entire genuine horizontal \(C_A\).

**Theorem.** If both actual filling windings are odd, restriction identifies
\[
 H^1(M;\mathbb F_2)\ \cong\ r^{-1}(L)/\langle\xi_A\rangle.
\tag{3}
\]
For arbitrary filling slopes, \(H_1(M;\mathbb F_2)=0\) forces both windings odd. Under \(H_1(M;\mathbb F_2)=0\), the actual conclusions are
\[
 [j]\ne0\text{ in }H_1(A;\mathbb F_2),\qquad
 \ker r=\langle\xi_A\rangle,\qquad
 H^1(\bar S;\mathbb F_2)=r(V)\oplus L,
\tag{4}
\]
and the two summands are Lagrangians for the true mod-two surface intersection form.

**The fixed subspace.** Write \(p:\bar S\to\bar Q=N_{\nu-1}\) for the actual closed orientation cover. An invariant character \(\lambda\) of its index-two subgroup \(\pi_1\bar S\) extends to \(\pi_1\bar Q\). Indeed, choose an odd coset element \(s\). For each odd crosscap generator \(x_i=h_i s\), with \(h_i\in\pi_1\bar S\), invariance gives \(\lambda(x_i^2)=\lambda(s^2)\). Applying \(\lambda\) to the product-of-squares relation for the odd number \(\nu-1\) of crosscaps thus gives \(\lambda(s^2)=0\). The character extends by setting its value on \(s\) arbitrarily: invariance checks multiplication across one odd factor and the square condition checks multiplication across two. This also proves the absence of any characteristic-two descent defect without assuming semisimplicity. It follows that \(L=p^*H^1(\bar Q;\mathbb F_2)\); the kernel of \(p^*\) is exactly the span of the base orientation character, so \(\dim L=\nu-2\).

**Actual exterior and filling.** For \(\ell\in r^{-1}(L)\), choose a descended character on \(\bar Q\); it restricts through the actual \(B_Q\) bundle to the same character of \(S\) as \(\ell\). Glue them across the connected actual \(S\) to an \(E\) character. Its two longitudinal values are zero. Irrespective of its two transverse values, subtracting the unique appropriate combination of \(a,b\) in the table of §3 makes both whole peripheral restrictions trivial. It extends over both physical fills, changing its A restriction only by a possible \(\xi_A\). Thus restriction modulo \(\xi_A\) is onto \(r^{-1}(L)/\langle\xi_A\rangle\), with no slope assumption for this surjectivity.

Conversely any \(M\) character restricts to \(E\). Its old longitude vanishes on A, and on \(B_Q\) the two true base cuff classes are equal mod two by the twice-bounded base relation, so the native longitude vanishes as well. Both restrictions thus cap, and the A restriction lies in \(r^{-1}(L)\). If this A restriction is \(0\) or \(\xi_A\), the capped B restriction pulls back to zero on \(\bar S\), hence is also zero or the B orientation character. Since \(A,B_Q,S\) are connected, the compatible pair determines the whole \(E\) character uniquely, and the resulting \(E\) character must lie in the span of \(a,b\). The algebraic transverse coefficient of each actual meridian has the parity of that solid torus's cuff winding: up to sign it is its intersection with the true longitudinal cuff. For odd windings, extension forces both transverse values to vanish, and the phase table forces the zero combination. Restriction \(H^1(M)\to H^1(E)\) is injective because filling only imposes meridian relations. This proves (3). For even winding at either end the phase table gives a nonzero \(E\) character supported transversely just on that end; it kills both actual meridians and extends. This proves the winding necessity.

If \(H_1(M;\mathbb F_2)=0\), surjectivity in (3) gives \(r^{-1}(L)=\langle\xi_A\rangle\). Since \(r(\xi_A)=0\), this gives the exact kernel and transversality. As \(\dim H^1(A;\mathbb F_2)=\nu\), an A-nullhomologous \(j\) would imply \(\dim r(V)=\nu-1\), which cannot avoid the \((\nu-2)\)-dimensional \(L\) in a \((2\nu-4)\)-dimensional space. Hence \(j\) is nonzero mod two in A, \(\dim r(V)=\nu-2\), and (4) follows.

**Cup products.** The \(L\)-pairing vanishes because its classes pull back through the degree-two cover \(p\), whose degree is zero mod two. For \(r(V)\), attach one actual three-dimensional 2-handle to \(\overline{C_A}\times I\) along \(j\) at the outgoing end. This gives the genuine compression cobordism to \(\bar S\), with no extra component since \(j\) is nonseparating on \(C_A\). The pullbacks to \(\overline{C_A}\) of two A classes in \(V\), viewed on the capped A base, extend across this handle because both classes vanish on \(j\). On the outgoing cap their restrictions are exactly the classes defined by \(r\): they agree on \(S\), and restriction from \(\bar S\) to \(S\) is injective. Modulo two the two boundary fundamental classes are homologous in the cobordism, so evaluate the cup product on the incoming cover instead. That evaluation is zero by the degree-two cover \(\overline{C_A}\to N_\nu\). Thus \(r(V)\) is isotropic too, and their equal half-dimensions prove the Lagrangian assertions.

In particular, the capped localized-shadow obstruction of §3 is the special case \(\ell=\chi_H\) (or a sum of such localizations) of (4), because its mod-two dual on \(\bar S\) is the actual chosen cutoff class \([P]\). The only possible capped-invariant localization is the global A orientation character, which has zero horizontal restriction. No geometric equality of individual cutoff paths is asserted by this linear result.


### The alternate deck Lagrangian and its cross-pairing

Put \(W=r(V)\) in the homology-sphere case and \(N=1+\tau^*\). Then \(\operatorname{im}N=\ker N=L\), by \(N^2=0\) and the dimensions just proved. In particular \(N:W\to L\) is an isomorphism. Also \(W\cap\tau^*W=0\): if \(x=\tau^*y\) with \(x,y\in W\), then \(x+y=Ny\in W\cap L\), hence \(Ny=0\) and \(y=0\). Thus \(W\) and \(\tau^*W\) are another pair of complementary Lagrangians.

The true cross-pairing \((x,y)\mapsto\langle x,\tau^*y\rangle=\langle x,Ny\rangle\) on \(W\) is perfect and alternating. Perfection follows from the isomorphism \(N:W\to L\) and the complementary Lagrangian pairing. Symmetry follows because the involution preserves the mod-two surface form. For the diagonal, the transfer \(p_!\) satisfies \(p^*p_!=N\) and is adjoint to pullback for the two surface forms. For \(z=p_!x\), the mod-two surface identity \(z^2=z\,w_1(\bar Q)\) and \(p^*w_1(\bar Q)=0\) give
\[
 \langle x,Nx\rangle=\langle z,z\rangle
 =\langle p_!x,w_1(\bar Q)\rangle
 =\langle x,p^*w_1(\bar Q)\rangle=0.
\]
This controls the total intersection parity of actual supported classes and their B-deck images; it does not prescribe individual intersections or isotopies.


## 5. Actual setwise invariance is impossible

There is a separate geometric consequence in the full, uncapped marking. Let \(F_H\) be the genuine entire horizontal preimage of a nonorientable hidden core, or the disjoint union of such horizontal supports as in §3. It cannot be carried **setwise onto itself** by the actual B deck \(\tau\).

Suppose otherwise. The original A deck \(\sigma_A\) pairs the two actual cutoff circles of each real hidden cuff. The B deck also permutes all boundary circles of \(F_H\), with no invariant individual circle: its restriction to a preserved boundary circle would reverse the boundary orientation induced from the orientable \(F_H\), and hence would have a fixed point, whereas the actual deck acts freely. Thus \(\sigma_A\) and \(\tau\) are two genuine perfect matchings of the same finite set of boundary circles. Their union is a disjoint union of alternating even cycles (an identical matched edge is the two-edge case). Choose one bipartition class in each component. Its union \(P\) of actual circles chooses exactly one cutoff per \(\sigma_A\)-pair, and \(\tau P\) is exactly the complementary collection. Consequently
\[
                    [P]+\tau_*[P]=[\partial F_H]=0
                    \quad\text{in }H_1(S;\mathbb F_2).
\]
This contradicts the actual full relative obstruction of §§1–2 (or its disjoint union version). The argument does not require cap noninvariance, and does not claim that the relative gluing can be isotoped to preserve a support from algebraic information alone.
