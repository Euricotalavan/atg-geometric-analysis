# A true twisted equality star has an odd marked torus cycle and slope

Use the genuine [support-equality torus star](poincare-r03-native-support-equality-sews-a-genuine-torus-star-around-the-twisted-cap.md), §1, in the original integral homology sphere. Thus
\[
                    Q=H_0\cup_U C_B^*
\]
is the actual central piece with capped twisted base \(N_{n,f}\), each actual outside piece \(P_j\) meets \(Q\) along its one actual separating torus \(T_j\), and \(T_j\) is the alternating cycle of two genuine annular pairings. Denote by \(\ell_j\) the number of \(B\)-vertical annuli in this cycle. Let \(c_j\) be its genuine annular-core slope, and let \(\eta_j\) be the true primitive **homology kernel slope** of \(H_1(T_j;\mathbb Z)\to H_1(P_j;\mathbb Z)\).

Then for at least one \(j\), both \(\ell_j\) and \(\Delta(\eta_j,c_j)\) are odd. In particular a torus-star pairing with all cycle lengths \(\ell_j\) even is impossible, including the case of just one cycle and even \(f\). The assertion does not use injectivity of \(U\) into \(H_0\), and the slope \(\eta_j\) is not asserted to bound a disk in a general exterior. When there are no extra support handles the actual \(P_j\)'s are solid tori, and \(\eta_j\) is their genuine meridian. If additionally \(f=1\), its actual meridional winding against \(c_j\) is an odd integer at least three.

## 1. The actual orientation character on the central piece

Define a character \(\omega_Q:\pi_1(Q)\to\mathbb F_2\) by zero on \(H_0\) and by the actual base orientation character on the capped twisted bundle \(C_B^*\). The two assignments agree on the genuine connected horizontal \(U\), since its projection is the orientation double. Van Kampen defines the homomorphism even if the map from the lid into \(H_0\) has kernel. It is nonzero because some genuine core of the nonorientable base has orientation character one, and its image in the pushout still evaluates to one by this homomorphism.

On every genuine torus \(T_j\), its annular core \(c_j\) is represented by an actual horizontal rim and has \(\omega_Q(c_j)=0\). Take a transverse circuit \(t_j\) crossing each annular panel once, with the true relative rim paths as in the torus construction. Use paths in the genuine \(U\) to base these sections in the same marking. Every \(A\)-panel span evaluates zero in \(H_0\). A real \(B\)-vertical interval span joins the two different lifts of its base point in the horizontal orientation double; closing it by the designated paths in the horizontal lid therefore yields a base loop of orientation character one. The small rim adjustments have character zero. Thus \(\omega_Q(t_j)=\ell_j\bmod2\). Since \((c_j,t_j)\) is an actual torus basis, for every slope \(u c_j+v t_j\) the evaluation is \(v\ell_j\bmod2\), with \(|v|=\Delta(u c_j+v t_j,c_j)\). Only the parity is used, so choosing opposite representatives of a slope makes no difference.

## 2. The actual homology solid tori and the obstruction to extending

Each true \(T_j\) separates the original integral homology sphere. Let \(\overline P_j\) be the other side of this one torus, including the central piece and any other outer pieces, so both sides are connected compact orientable manifolds with one torus boundary. Mayer–Vietoris for the actual two sides gives an isomorphism
\[
              H_1(T_j;\mathbb Z)
                 \longrightarrow H_1(P_j;\mathbb Z)\oplus
                                   H_1(\overline P_j;\mathbb Z)
\]
because the original \(H_1,H_2\) vanish. Both summands are torsion-free. Each has rank at least one: an orientable compact connected 3-manifold with one torus boundary has Euler characteristic zero by doubling, and its third homology vanishes. Hence the two summands have rank one each, and the second Betti numbers vanish. Their actual second homology is torsion-free by Poincaré–Lefschetz duality and universal coefficients, so each side is an integral homology solid torus. In particular the actual map from \(H_1(T_j)\) onto \(H_1(P_j)\) is surjective with primitive rank-one kernel. Its kernel generator \(\eta_j\) is the claimed actual slope; no disk has been inferred from homology.

If \(\omega_Q(\eta_j)=0\) for every \(j\), its restriction to \(T_j\) extends to a mod-two character on the actual \(P_j\), because the primitive kernel just computed is exactly the kernel also after reduction modulo two. The central character and all these exterior characters would then glue to a character on the original \(M\) by van Kampen on the true star. It would be nonzero on the original central character, impossible since \(H_1(M;\mathbb F_2)=0\). Thus \(\omega_Q(\eta_j)=1\) for at least one \(j\). Section 1 computes this as the product of the cycle-length parity and the transverse-distance parity, proving the claim.

If there are no extra support handles, the actual exterior pieces were independently shown to be solid tori from the real cut-and-collar geometry. Only then does \(\eta_j\) equal a meridian slope. In the single-frontier case the one actual outside \(B'\) is a solid torus before the harmless product collar enlargement as well. Its frontier annulus in \(B\) is non-boundary-parallel by normalization. If the actual core winding in \(B'\) were one, a genuine solid torus with that longitudinal annulus on its boundary is a product collar on the annulus, by a meridian-preserving parametrization. The complementary annulus there lies in the actual old Heegaard surface, since this is the sole frontier. That would make the specified \(B\) frontier boundary-parallel, a contradiction. The odd slope distance is therefore at least three. This does not identify a different filling or force recognition at the true original one.
