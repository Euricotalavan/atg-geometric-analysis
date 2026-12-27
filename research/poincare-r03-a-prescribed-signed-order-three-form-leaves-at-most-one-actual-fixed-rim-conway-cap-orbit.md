# A prescribed signed order-three form leaves at most one actual fixed-rim Conway cap orbit

**R628 — signed refinement of the [actual fixed-rim finite cap decision](poincare-r03-an-actual-transitive-conway-interface-has-at-most-two-twist-orbit-tests-for-a-fixed-ramified-meridian-and-determinant-three.md).** Retain the same actual transitive Conway interface, genuine retained ordinary rational homology solid torus \(V\), prescribed lower endpoint pairing, and an exact specified upper ramified-tangle separating-meridian isotopy class \(\gamma\). If one also prescribes either signed nonsingular oriented linking form on \(C_3\), then at most **one** of that theorem's genuine lower twist orbits can remain. The genuine upper orbit test for \(\gamma\) is unchanged. There is a finite exact decision, not an assertion that the slope exists for a given \(\gamma\), or that prescribing a signed form determines a unique filling slope within a passing orbit.

## 1. Actual torsion and boundary row

Use the original notation \(t=|\operatorname{Tor}H_1(V;\mathbb Z)|\), \(g\) the positive content of the actual boundary free row, \(\lambda\) its true primitive rational longitude, and \(d=\Delta(\lambda,s)\) for the actual filling slope. The genuine sequence of the pair \(V,T\) gives
\[
 \operatorname{coker}\big(H_1(T;\mathbb Z)\to H_1(V;\mathbb Z)\big)
     \ \cong\ H_1(V,T;\mathbb Z),
\]
since \(H_0(T)\to H_0(V)\) is an isomorphism. The right group has order \(t\): by oriented Poincaré–Lefschetz duality it is \(H^2(V;\mathbb Z)\); by the universal coefficient sequence it is the finite \(\operatorname{Ext}(H_1(V;\mathbb Z),\mathbb Z)\), since \(H_2(V;\mathbb Z)\) has zero rank. Projecting to the real free quotient \(H_1(V)/\operatorname{Tor}\cong\mathbb Z\), its boundary cokernel surjects onto \(\mathbb Z/g\). Thus \(g\mid t\). Together with \(tgd=3\) from the actual Mayer–Vietoris filling formula, the two rows refine to
\[
               d=3:\quad t=g=1;\qquad
               d=1:\quad t=3,\quad g=1 .
\tag{1}
\]
In particular no torsion-free, content-three row occurs in an actual orientable rational homology solid torus. The exact character and endpoint pairing restrictions of the parent theorem still apply.

## 2. Exact signed type in each real filling row

If \(d=1\), the actual meridional relation has free coordinate \(\pm1\) in \(H_1(V)\). Thus its quotient identifies the entire true \(C_3\) group with the actual inclusion of \(\operatorname{Tor}H_1(V)\); it kills no nonzero torsion in \(V\). Choose torsion-cycle representatives in the interior of \(V\). An integral multiple of one bounds a genuine integral chain in the same \(V\), so its paired value with the other is computed by the very same oriented chain-intersection before or after any such actual meridional cap. Consequently the signed nonsingular form on the resulting \(C_3\) is determined by the retained \(V\) alone, and is the same on the one possible lower orbit of the parent decision. One computes it on an actual generator using a torsion bounding chain, or using any one actual candidate filling if the orbit is nonempty. If the desired type disagrees, no cap in this row passes. This is an equality of the full marked pairing on the old carried torsion, not an assumed invariance of arbitrary surgery pairings.

For \(d=3\), \(H_1(V)=\mathbb Z\) with primitive genuine free row. On the actual oriented torus \(T=\partial V\), choose \((\lambda,\mu)\) positive with free value of \(\mu\) equal to \(+1\) (choose the orientations of the primitive \(\lambda,\mu\) accordingly). Write the actual candidate slope \(s=u\lambda+3\mu\), with \(3\nmid u\). Choose an actual companion \(f=v\lambda+w\mu\) of exact slope intersection determinant \(uw-3v=1\). Then in \(H_1(T)\),
\[
                           3f-ws=-\lambda .
\tag{2}
\]
The true filled \(C_3\) generator \(z\) carried by \(i_*(\mu)\) satisfies \(i_*(f)=wz\), the marked actual cap core oriented by \(f\). To evaluate its pairing, let the genuine oriented cap meridian disk \(D_s\) have boundary \(s\). The oriented slope \(\lambda\) bounds an integral chain in \(V\) because the actual row is primitive and torsion-free with kernel \(\lambda\). By (2), \(wD_s\) minus that chain, completed with an actual boundary chain implementing the torus homology identity, bounds three times the \(f\)-parallel. The chain in \(V\) and the boundary correction miss the actual cap core. The signed self-pairing of the core is therefore \(\epsilon w/3\), where \(\epsilon=D_s\cdot(\text{actual core})=\pm1\) is the common orientation convention determined by the real boundary and cap orientations, independent of \(s\). Concretely with the outward-first induced orientation of \(\partial V\), positive \((s,f)\), and the pairing given by oriented bounding-chain intersection divided by the multiplicity, the orientation-reversing gluing to the oriented cap makes \((s,f)\) negative on its own boundary, hence \(\epsilon=-1\). Alternatively one can fix this one sign via an actual oriented cap chart; changing the linking convention changes both rows together. We have not made a sign choice that can vary with the slope.

Thus
\[
                      \ell_{V(s)}(z,z)
                    =\epsilon\,w^{-1}/3
                    =\epsilon\,u/3\pmod{\mathbb Z},
\]
where inverses are units modulo three, and the last equality is \(uw\equiv1\bmod3\). This is an actual meridian/companion computation in the supplied bank. The two candidate \(u\bmod6\) of a fixed admissible endpoint parity reduce to the two different nonzero residues modulo three, so carry the two opposite oriented \(C_3\) forms. On the whole true lower twist orbit \(u\) changes by multiples of six and the signed form remains the corresponding one. On \(C_3\) changing the generator has square one modulo three, so these two forms really are distinct oriented isometry types. Selecting the desired signed form leaves exactly one of these two candidate orbits when the endpoint parity permits the row, and no candidate otherwise.

In either case apply the actual upper full-twist test to the remaining orbit, using the same supplied \(\gamma\). A passing test produces the genuine rational cap with the stated signed pairing and actual upper meridian. This finite test is only for the given interface, boundary character, lower pairing and upper marked rim; it does not infer that a general disk-preserving Conway descent has such a representative. \(\square\)
