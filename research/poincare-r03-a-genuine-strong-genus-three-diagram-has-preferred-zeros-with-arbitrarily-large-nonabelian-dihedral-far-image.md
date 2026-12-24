# A genuine strong genus-three diagram has preferred zeros with arbitrarily large nonabelian dihedral far image

Keep a genuine strongly irreducible genus-three Heegaard diagram of an integral homology sphere, any actual near nonseparating disk, and the corresponding real transferred \(M=V\cup_F H\). Use the actual near order-two cable slope \(c_0\) selected with **odd** far determinants in the [dense odd construction](poincare-r03-a-genuine-strong-genus-three-diagram-has-a-genus-one-preferred-zero-with-a-dense-odd-projective-image.md), and the same genuine near meridian disk twist \(T_D\) of that construction. For every integer \(m\ge2\) there is an actual odd twist exponent \(j\) such that the original preferred zero of the old lift of \(c_j=T_D^j c_0\) has an exact odd \(SO(3)\) representation whose genuine far group maps onto the dihedral rotation group of order \(2^{m+1}\). Both true seams are incompressible. For \(m\ge3\) the full image on that zero is dense. These are nonabelian **far** sectors in different actual attachments, not perturbations of the rigid abelian sector. None supplies an identity value of the actual inverse core in the constructed sector.

## 1. A genuine twisted winding detects the two parity regimes

Use the same actual capped near fibre and section classes throughout, transported by the genuine disk twist. Modulo two the two genuine far fibre classes \(f_0,f_1\) are independent in \(H_1(V;\mathbb F_2)\) and are fixed by that twist. Let \(\chi\) be the genuine sign character of \(V\) sending both \(f_i\) to \(-1\). The actual \(\partial D\) represents \(f_0+f_1\) modulo two in the old surface, so \(\chi(\partial D)=+1\) and the actual twist preserves the pulled-back sign there. Every separating \(c_j\) has zero ordinary homology and sign \(+1\), so \(\chi\) extends to the true far \(W_j=V[c_j]\). Both torus signs are nontrivial because the actual fibre curve on either torus has sign \(-1\). The far homology in degree one remains \(H_1(V;\mathbb Z)=\mathbb Z^2\) for all these attachments.

Write \(L=H_1(V;\mathbb Z_\chi)\). The [actual twisted Bockstein computation](poincare-r03-a-mod-two-isomorphic-actual-torus-makes-the-far-klein-four-character-adjoint-acyclic.md#1-the-actual-torus-accounts-for-the-only-mod-two-slot-in-each-twisted-line) gives \(\dim_{\mathbb F_2}L/2L=1\). Also \(\chi_{\mathrm{Euler}}(V)=-1\) is the Euler characteristic of this genuine homology genus-two handlebody. For the nontrivial real sign \(H_0=0\), and \(H_3=0\) by the boundary, so the real twisted \(b_1-b_2=1\). Hence \(L\) has free rank exactly one and no even torsion. Fix the orientation of its free quotient \(L/\mathrm{Tor}\cong\mathbb Z\).

The actual new 2-handle gives
\[
                H_1(W_j;\mathbb Z_\chi)
                    = L/\langle[c_j]_\chi\rangle .
\]
The free coordinate of this single actual twisted curve class is \(A+jB\) with fixed integers \(A,B\). To see the signed linearity, fix a based access outside the \(D\)-twist collar. At every actual passage of \(c_0\) through that collar a \(j\)-fold twist inserts \(j\) signed copies of the same directed \(\partial D\). Each inserted loop has sign \(+1\), so the prefix sign at every subsequent passage is unchanged, and the twisted chain contributions add linearly, with a fixed sign at each passage. True scar placement uses an isotopy of \(F\) and collar extension and does not alter this class. If \(A+jB\ne0\), the twisted module above is finite and its 2-primary summand is cyclic of order \(2^{v_2(A+jB)}\), since the only old torsion was odd.

We give the boundary test on this finite twisted group, with no freeness assumption on the fundamental groups. In any such \(W_j\), both genuine tori have
\[
 H_1(T_i;\mathbb Z_\chi)=\mathbb Z/2,\qquad
 H_0(T_i;\mathbb Z_\chi)=H_0(W_j;\mathbb Z_\chi)=\mathbb Z/2.
\]
The two \(H_0\) inclusions are isomorphisms. Integral local coefficient duality and the universal coefficient sequence identify
\[
 H_2(W_j,\partial W_j;\mathbb Z_\chi)
    \cong H^1(W_j;\mathbb Z_\chi)
    \cong \operatorname{Ext}^1(H_0(W_j;\mathbb Z_\chi),\mathbb Z)
    \cong \mathbb Z/2 ,
\]
where the \(\operatorname{Hom}(H_1,\mathbb Z)\) term vanishes by the just-stated finiteness. The sign system is self-dual. In the pair sequence the boundary map to \(H_1(\partial W_j;\mathbb Z_\chi)=(\mathbb Z/2)^2\) is dual to restriction of \(H^1\). Naturality of the universal coefficient isomorphisms with the two genuine \(H_0\) inclusions makes this the diagonal nonzero map. Hence the two actual order-two torus classes have the **same nonzero** order-two image in \(H_1(W_j;\mathbb Z_\chi)\).

At \(j=0\) the two genuine torus inclusions are mod-two isomorphisms. As in the rigidity proof the actual sign group is finite, so \(A\ne0\), and the common nonzero order-two element has nonzero reduction modulo two. Thus \(v_2(A)=1\). At odd \(j\) the two far determinants are even by the exact actual transvection. Each actual mod-two torus image has rank one, since it contains the unchanged nonzero fibre of sign \(-1\). Its torus sign kernel therefore maps to zero in far mod-two homology. For \(A+jB\ne0\), naturality of reduction sends the common order-two integral image to zero, so that element is divisible by two in the finite twisted far group. The cyclic 2-primary then has order at least four, i.e. \(v_2(A+jB)\ge2\). There is at least one odd \(j\) with \(A+jB\ne0\) since the affine function has nonzero value at zero. Applying this divisibility at that odd \(j\), and using \(A\equiv2\bmod4\), proves \(B\equiv2\bmod4\).

For each \(m\ge2\) now choose \(j\) satisfying
\[
                       A/2+j B/2\equiv 2^{m-1}\pmod {2^m}.
\]
Since \(A/2,B/2\) are odd, this has an integer solution, necessarily odd, and it gives the **exact** \(v_2(A+jB)=m\). Any such \(j\) is an actual power of the same disk twist; no formal slope unrelated to the embedded level is used.

## 2. Construct the genuine nonabelian far image and close its actual frames

For the chosen \(j\), let a homomorphism \(H_1(W_j;\mathbb Z_\chi)\to\mathbb R/\mathbb Z\) map its cyclic 2-primary injectively and its odd part to zero. This homomorphism is represented by an actual twisted circle-valued 1-cocycle \(u\) of the group: the cellular chain complex is integral free in each degree, the circle as an abelian coefficient group is injective, and the unitary sign-twisted cochain complex identifies with \(\operatorname{Hom}_{\mathbb Z}(C_*(W_j;\mathbb Z_\chi),\mathbb R/\mathbb Z)\). Degree-one cellular and group cohomology coincide. The cocycle satisfies
\[
                        u(gh)=u(g)+\chi(g)u(h).
\]
Take a fixed axis \(z\) and a half-turn \(S_0\) about a perpendicular axis. With \(R_z(\theta)\) the rotation about \(z\), define
\[
             \rho_W(g)=R_z(2\pi u(g))S_0^{(1-\chi(g))/2}.
\]
The cocycle law is exactly the multiplication law since \(S_0\) inverts the axial circle.

The values of \(u\) on \(\ker\chi\) are precisely the image of the homology homomorphism. For verification collapse a maximal tree in a genuine cellular presentation and use based generator loops. Each twisted chain cycle is a sum of even-sign generator loops and differences of odd-sign generator loops: the latter alone contribute \(-2\) to the degree-zero boundary. Such a difference has the same evaluation as the even-sign word \(g h^{-1}\) of those two odd loops, by the cocycle law, and every even-sign loop is itself a twisted cycle. Consequently the axial subgroup of the actual image has order \(2^m\), and any odd-sign image is a perpendicular half-turn. The exact far image is the dihedral rotation group of order \(2^{m+1}\). On each true torus choose actual primitive generators of signs \((-,+)\); the second represents the order-two local homology class, so maps to the axial half-turn, and the first maps to a perpendicular half-turn. Both torus restrictions are therefore genuine odd Klein-four pairs, with the **same** axial half-turn on the two true sides. The physical fibre \(f_i\) is odd-sign and has its axis perpendicular to \(z\).

On the actual near cable \(H[c_j]\) use the transported marked representation sending its second-band generator to a quarter-turn about the regular fibre, and its section to a perpendicular half-turn. Its two genuine near Klein-four images meet in precisely the common fibre half-turn; the other axes differ by \(\pi/4\) by the actual section \(ba_0\). They are both preserved by conjugation by the near dihedral group. The far Klein images each contain the common axial half-turn, also preserved by every far access. Match the genuine first seam by conjugation and the actual ordered second seam by an HNN closing conjugator, which exists for any two ordered perpendicular half-turn pairs. The [actual co-core paths](poincare-r03-the-actual-preferred-zero-core-crosses-both-old-seams-once-and-marks-the-product-hnn-relator.md#1-the-two-real-half-handles-and-their-drilled-recovery) allow this stable letter to be the real inverse core up to direction, even though the near piece here is a cable and not that source's product. This gives an exact representation of the actual zero. The odd restrictions already imply neither torus compresses on the far side: a primitive torus slope cannot map to the identity in an ordered Klein-four pair. The Loop Theorem and the true near boundary injections then make both actual seams incompressible.

If \(m\ge3\), the full image contains a rotation of order at least eight about \(z\), and a quarter-turn from the actual near \(b\) about a perpendicular axis. No finite rotation group or axis-preserving normalizer has both, by the [classical finite rotation classification, Scott §1, physical pp. 12–13](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=12) and the single axis for order-greater-than-two elements of a circle normalizer. The proper positive-dimensional compact subgroups of \(SO(3)\) lie in such a normalizer, hence the full image is dense. The inverse core cannot be the identity in this sector: otherwise both near Klein pairs would agree with their corresponding based far pairs. The common far axial half-turn would have to be the common near fibre half-turn, whereas the physical far fibre explicitly has odd sign and its axis is perpendicular to that axial axis. This argument is unchanged by the genuine additional near or far access paths. Thus the result supplies actual nonabelian far sectors of unbounded finite dihedral order, not a core-killing representation or an original-group veto.
