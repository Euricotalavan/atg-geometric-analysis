# A genuine twisted-homology-trivial pure bridge regluing preserves all actual cyclic branched-cover homology and finite linking forms

**R654 — exact finite specialization of the genuine marked bridge comparison.** Retain the genuine oriented lower knot in the known sphere with its actual bridge sphere, actual marked endpoints and their signs, actual two fixed lower tangle banks, ordinary punctured seam \(P\), and genuine new pure marked regluing \(\phi\) as in [the actual integral Alexander and rational Blanchfield comparison](poincare-r03-a-genuine-meridian-character-trivial-pure-bridge-regluing-preserves-the-actual-integral-alexander-module-and-rational-blanchfield-form.md) @21:23:56.256299Z. That comparison assumes a genuine lift \(\widetilde\phi\) to the actual connected meridian infinite cyclic seam cover \(P_\infty\), acting identically on \(H_1(P_\infty;\mathbb Z)\) over \(\Lambda=\mathbb Z[t,t^{-1}]\). Keep exactly this lift condition and the pure hypothesis, including representative equality to the identity on the small genuine marked endpoint disks.

For every integer \(N\ge2\), let \(Y_N,Y^\phi_N\) be the genuine connected cyclic degree-\(N\) branched covers of the old and new actual lower knot in the known sphere, with their marked positive deck generators. Their actual first homology modules are isomorphic over \(\mathbb Z[C_N]\) by the same-bank coker identification. In any degree in which the old actual \(Y_N\) is a rational homology sphere, so is the new one, and their genuine finite homology linking forms are isometric for that very identification:
\[
\boxed{\quad
 H_1(Y_N;\mathbb Z)\cong H_1(Y^\phi_N;\mathbb Z)
 \quad\text{as deck modules},\qquad
 (H_1(Y_N;\mathbb Z),\lambda_{Y_N})
    \cong (H_1(Y^\phi_N;\mathbb Z),\lambda_{Y^\phi_N})
 \quad\text{in those finite degrees}.
 \quad}
\tag{1}
\]
No assumption of integral homology of the genuine lower global branched cover is made; the second assertion uses genuine finiteness. No claim of homeomorphism of the old and new branched covers, a particular upper irregular source, or an existence theorem for the regluing is made.

## 1. Exact finite cyclic seam specialization, not an unproved scalar extension

The actual punctured bridge seam is a compact planar surface with \(2b>0\) marked boundary components. Each genuine peripheral loop has meridian character \(+1\) or \(-1\); the genuine oriented endpoint signs sum to zero. Choose a basepoint on one of the boundary circles fixed by \(\phi\). The punctured sphere has a based deformation retract to a wedge of \(2b-1\) circles, with loops going around all but one marked boundary component, connected by genuine access arcs. The character on each wedge loop is therefore \(+1\) or \(-1\); at least one loop exists. The genuine meridian cyclic cover of this graph has the elementary equivariant cellular chain complex
\[
 C_1=\Lambda^{2b-1}\xrightarrow{\partial} C_0=\Lambda,\qquad
 \partial(e_j)=t^{\chi_j}-1,\quad\chi_j=\pm1 .
\tag{2}
\]
This is the actual chain model of \(P_\infty\) by the lifted deformation retract, whose lifts preserve the chosen deck generator. No ordinary group homology of the full lower knot is being substituted for the genuine seam module.

The genuine map \(\widetilde\phi\) on the seam cover induces an equivariant map on this graph model (compose the actual lifted inclusion, homeomorphism and retract, and use a based cellular representative of the graph map). Its cellular chain map \((F_1,F_0)\) is a Laurent-integral chain map computing its actual action in degree one. The graph has one base vertex downstairs and the actual lift may send our chosen lifted vertex to a deck translate \(t^k\) of it, so \(F_0=t^k\) on \(\Lambda\). Our hypothesis that the genuine \(\widetilde\phi\) acts identically on \(H_1(P_\infty;\mathbb Z)\) means exactly that \(F_1\) is the identity on \(\ker\partial\), since (2) has no degree-two cellular chains. Also
\[
                         F_1\equiv I\pmod{t-1}.
\tag{3}
\]
Indeed reducing the equivariant cellular map modulo \(t-1\) gives the actual ordinary based graph map on cellular chains. Its ordinary differential is zero, so its ordinary degree-one chains are exactly its ordinary first homology. That ordinary action is the identity, because \(\phi\) is pure and fixes each of the genuine peripheral homology generators of the planar surface. Its choice of lifted base vertex does not affect this reduction.

Choose \(c\in C_1\) with \(\partial c=t-1\): one can use a loop with \(\chi_j=1\), or \(-t e_j\) for a loop with \(\chi_j=-1\). All entries of the differential are multiples of \(t-1\); thus
\[
                     C_1=\ker\partial\oplus \Lambda c .
\tag{4}
\]
Indeed for any vector \(v\) the ratio \(\partial v/(t-1)\) lies in \(\Lambda\), and subtracting that multiple of \(c\) gives the first summand, with trivial intersection because \(\Lambda\) is an integral domain.

Define a degree-one chain homotopy on the degree-zero module by
\[
      s(1)=\frac{F_1(c)-c}{t-1}\in C_1 .
\tag{5}
\]
This is a Laurent-integral vector by (3). The chain map identity gives
\(\partial s(1)=(t^k-1)\) after canceling the nonzero \(t-1\) in the integral domain. Thus \(\partial s=F_0-I\). On \(\ker\partial\) we have \(F_1-I=0=s\partial\), while on \(c\) the definition gives \((F_1-I)(c)=(t-1)s(1)=s\partial c\). By (4) we obtain \(F_1-I=s\partial\) on the whole chain group. This proves an actual chain homotopy to the identity over \(\Lambda\), in the chosen graph chain model. In particular we did not merely tensor an abstract infinite cyclic homology isomorphism, which would not in general justify the finite specialization.

The actual unbranched degree-\(N\) cyclic seam cover \(P_N\) is the quotient of \(P_\infty\) by the genuine subgroup generated by \(t^N\). Its actual graph-chain model is (2) reduced modulo \(t^N-1\), and the actual descended lift \(\widetilde\phi_N\) is represented by the corresponding reduced chain map. The chain homotopy (5) also reduces modulo \(t^N-1\), so that map acts identically on the actual integral \(H_1(P_N)\) over \(\mathbb Z[C_N]\). This addresses, in particular, the possible extension between the infinite cyclic homology specialization and the extra ordinary meridional cycle in the finite cover. Our use of (3) is essential here; action on infinite cyclic \(H_1\) alone without the pure ordinary marking would not give the displayed chain homotopy by this argument.

## 2. Genuine closure at every marked branch endpoint

Each original endpoint has character \(\pm1\), so the genuine finite ordinary cyclic seam cover has exactly one degree-\(N\) rim lift over each genuine lower puncture boundary. Cap this actual rim by the genuinely associated branched disk of its local model: the ordinary degree-\(N\) boundary covering is completed by the real transverse order-\(N\) disk around that actual marked branch point. These disks are the disks of the full actual inverse of the lower bridge sphere in the true degree-\(N\) cyclic branched cover. Denote that genuine closed oriented surface by \(S_N\). It is connected because its ordinary punctured cover is connected. No arbitrary circle filling slope is chosen.

The representative of \(\phi\) is the identity on each actual small marked base disk and its boundary. Thus the genuine lift on its one corresponding boundary rim is a deck rotation over the identity boundary map. In the local branched disk model it extends by the same rotation to the genuine branched disk, commuting with the prescribed deck generator (with the local orientation sign accounted for by the actual character). These genuine finite rotation extensions fit the existing boundary map on every component precisely, so they extend \(\widetilde\phi_N\) to a genuine oriented deck-equivariant surface homeomorphism \(\overline\phi_N:S_N\to S_N\). The actual homology map \(H_1(P_N;\mathbb Z)\to H_1(S_N;\mathbb Z)\) is surjective by capping its boundary circles by disks. The extension therefore acts identically on the actual capped sphere-lift homology as well, by the genuine commutative cap inclusion diagram.

The original actual cyclic branched covers of the two fixed lower trivial-tangle balls are fixed compact orientable bank manifolds \(A_N,B_N\), constructed by taking the genuine character covers of their fixed ordinary exteriors and filling each genuine interval-tube piece by its actual order-\(N\) transverse branched product. Their boundary is the common actual \(S_N\). These covers are connected because the original actual ordinary tangle group character is onto \(C_N\), and the local caps do not disconnect that genuine connected cover. The full true cyclic branched cover \(Y_N\) is now the actual gluing of these fixed banks along \(S_N\) in the original markings. The actual \(Y_N^\phi\) is the gluing of exactly the same fixed branched banks using the true extended lift \(\overline\phi_N\). This follows by the actual covering gluing in the ordinary region and by the same genuine transverse finite local models at the old branch endpoints and arc tubes; all fillings retain the actual marked primitive meridians. One can equivalently place a genuine product collar between the two closed boundary seam copies. Neither gluing is asserted to be equivalent by a homeomorphism of the banks.

## 3. Actual finite homology and linking comparison

The genuine ordinary Mayer–Vietoris sequence over \(\mathbb Z\), with its deck action, gives the first homology of the old branched cover as
\[
 \operatorname{coker}\bigl(
 H_1(S_N;\mathbb Z)\xrightarrow{((i_A)_*,-(i_B)_*)}
 H_1(A_N;\mathbb Z)\oplus H_1(B_N;\mathbb Z)\bigr),
\tag{6}
\]
because the next \(H_0\) seam-to-bank arrow is injective: all three spaces are connected. In the new actual cover the only change of the map in (6) is composing its second inclusion with the induced homology map of \(\overline\phi_N\). This induced map was proved to be exactly identity, so the actual coker maps agree. They are equivariant for the same genuine deck generator, giving the first assertion of (1) by the marked identification of classes of cycles in the same banks. In particular if the old actual branched cover is a rational homology sphere, its \(H_1\) is finite, as is the new one's by this exact comparison; since both are genuine closed oriented connected 3-manifolds, the new one is then a rational homology sphere as well by ordinary Poincaré duality.

In such a finite degree the actual classical finite linking forms can be compared directly by the same geometric collar-chain method as in the actual rational Blanchfield comparison. For clarity we carry it out here in these finite **capped** covers. Represent any two classes in the common finite coker by actual integral cycles \(x_A+x_B\) and \(y_A+y_B\), all chosen off the true seam collars in the interiors of the fixed banks via their ordinary boundary collars. Fix a nonzero integer \(m\) killing the class of \(x_A+x_B\). The exact coker in (6) provides an actual seam cycle \(z\) in the closed actual \(S_N\) with actual homology image
\((m[x_A],m[x_B])=((i_A)_*,-(i_B)_*)[z]\).
Thus there are finite integral bank chains \(C_A,C_B\) with
\[
       \partial C_A=mx_A-i_A z,\qquad
       \partial C_B=mx_B+i_B z .
\]
In the original actual branched cover the collar prism on \(z\) between the two original seam embeddings has boundary \(i_Az-i_Bz\); adding it gives an actual integral chain \(C\) bounding \(m(x_A+x_B)\). In the new actual cover the same prism attaches with boundary \(i_Az-i_B\overline\phi_N z\). The genuine map \(\overline\phi_N\) acts identically on actual integral seam homology, so \(\overline\phi_N z-z=\partial D\) for an actual integral 2-chain \(D\) on \(S_N\). Adding \(i_B D\) to the same actual \(C_B\) corrects its seam boundary, and the new prism then gives the genuine bounding chain \(C'\) in the new cap. All changed chains are on the actual seam or its geometric collars and hence disjoint from the \(y\)-cycles; the interior bank chains and orientations are unchanged. Perturb their interiors into general position if necessary, using the same perturbation in the two actual fixed banks. Thus the ordinary intersection numerator of the finite linking form is exactly the same on these two actual bounding chains, and division by the same integer \(m\) modulo \(\mathbb Z\) gives identical actual linking values. The homology identification respects the deck actions as proved above, and so also compares the forms with those actual markings.

This uses the genuine actual capped bank geometry at every endpoint, and an integral seam chain homotopy before the finite specialization. It does not assert that tensoring arbitrary infinite cyclic homology data alone suffices, nor claim an isometry of arbitrary branched covers which do not meet the genuine pure regluing condition. \(\square\)
