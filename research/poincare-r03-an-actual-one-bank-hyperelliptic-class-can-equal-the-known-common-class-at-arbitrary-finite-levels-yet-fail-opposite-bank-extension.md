# An actual one-bank hyperelliptic class can equal the known common class at arbitrary finite levels yet fail opposite-bank extension

**R610 — exact opposite-meridian failure at every odd first degree, on a fixed genuinely known sphere.** Fix any \(g\ge3\). There is a fixed actual standard genus-\(g\) Heegaard splitting \(S^3=A\cup_S B\), a fixed genuine common hyperelliptic class \(h\), and a fixed actual meridian \(\beta_3\) of \(B\) such that for every odd integer \(m\ge1\) there is an actual hyperelliptic class \(h_m\) extending over the same actual \(A\) but **not** over the actual \(B\). The actual two-class product \(t_m=h h_m\) lies in
\[
                    J_m^c-J_{m+1}^c
\]
of the ordinary closed outer Johnson filtration. In particular \(h,h_m\) give the same outer automorphism modulo \(\Gamma_{m+1}\pi_1(S)\). Nevertheless the single fixed opposite-bank meridian \(\beta_3\) already witnesses failure, in the ordinary nilpotent quotient of the true opposite handlebody at the next level: its image by \(h_m\) is nontrivial in \(\pi_1(B)/\Gamma_{m+2}\pi_1(B)\). These examples can be made beyond any prescribed finite truncation, while the actual splitting still has the reference common involution \(h\). Unlike the separate both-common examples, these are actual nonextendible candidates for the other bank.

## 1. Actual fixed marked meridians and integral first Johnson images

Use the standard split sphere as an equivariant connected sum of \(g\) genuine genus-one split spheres (as in the actual both-common control). It has genuine common surface hyperelliptic class \(h\), realized as an ambient involution on both original banks. Choose the ordinary actual complementary meridian systems, one pair on each genus-one summand, with oriented homology bases
\[
 a_i\ \text{from }A,\qquad b_i\ \text{from }B,\qquad
 \langle a_i,b_j\rangle=\delta_{ij},\quad
 \langle a_i,a_j\rangle=\langle b_i,b_j\rangle=0 .
\]
These are actual meridian systems, not merely transverse lattices. On the genus-one summands an \(A\)-meridian is a longitude for the opposite solid torus. Connecting the based accesses through the genuine sum regions identifies their homology images as a basis of \(H_1(B)\); the actual \(B\)-meridian loops are nullhomotopic in \(B\).

Let \(D\subset S\) be a small actual invariant disk centered at a fixed point of \(h\), taken disjoint from the chosen meridian curves (isotope the chosen curves off the disk if needed). Put \(S^\partial=S-\operatorname{int}D\), choose a basepoint on its boundary, and let \(P=\pi_1(S^\partial)\). Its ordinary lower central graded Lie ring is the free Lie ring \(\mathbb L(H)\) on the actual integral \(H=H_1(S;\mathbb Z)\), because \(P\) is free. Take the actual inclusion homomorphism
\[
               j_B:P\longrightarrow F_B=\pi_1(B),
\]
defined by capping and inclusion based at the indicated point. It sends the chosen based \(B\)-meridian \(\beta_3\) to \(1\), and on \(H\) sends \(b_i\) to zero and \(a_i\) to an integral basis \(A_i\) of \(H_1(B)\). Any choices of based connecting arcs leave those two facts unchanged. The corresponding graded Lie map is the free Lie map sending these indicated degree-one vectors to their actual images in \(\mathbb L(H_1(B))\).

For the bordered mapping classes let \(\tau_k^\partial\) denote their ordinary degree-\(k\) Johnson homomorphism, as an integral degree-\(k\) derivation of \(\mathbb L(H)\). Its value on \(z=[\zeta]\in H\) for \(f\in J_k^\partial\) is represented by \(f(\zeta)\zeta^{-1}\) in \(\Gamma_{k+1}P/\Gamma_{k+2}P\). In degree one identify \(\Lambda^3H\) with its derivations via
\[
 D_{x\wedge y\wedge z}(v)
 =\langle v,x\rangle[y,z]+\langle v,y\rangle[z,x]+\langle v,z\rangle[x,y].
\]
This is exactly the integral first Johnson map in [Birman–Brendle–Broaddus, arXiv:0708.3861, §2.2 equation (4), p. 3](https://arxiv.org/pdf/0708.3861#page=3) after replacing wedges of two letters by their free Lie commutators (the actual second lower central graded lattice). Their first factor of the second Johnson–Morita representation is this map on Torelli.

The genuine integral handlebody-image theorem of [Morita, Lemma 2.5](https://margalit.droppages.net/classes/math8803/references/MoritaI.pdf), explicitly re-stated in [Birman–Brendle–Broaddus, Props. 3.2 and 3.4, pp. 8–9](https://arxiv.org/pdf/0708.3861#page=9), identifies the bordered first Johnson image of actual handlebody-extendible Torelli classes on \(A\) as
\[
              \ker\bigl(\Lambda^3H\to\Lambda^3(H/L_A)\bigr),
 \qquad L_A=\langle a_1,\ldots,a_g\rangle.
\]
In their notation the letters \(b_i\) are the meridians of the bank under consideration (Prop. 3.2); the invariant statement above uses our chosen actual \(A\)-meridian notation \(a_i\). In particular this gives actual bordered \(A\)-extendible Torelli preimages \(u,v\) of the two **integral** wedges
\[
             \tau_1^\partial(u)=d=a_1\wedge a_2\wedge b_2,\qquad
             \tau_1^\partial(v)=e=a_1\wedge a_2\wedge a_3 .
\]
The signs can be chosen as displayed by the genuine full image theorem. Their cappings extend over the supplied \(A\), not a different unmarked handlebody. The same fixed \(u,v\) suffice for all following degrees.

## 2. Exact iterated Johnson coefficient on one actual opposite meridian

Define the actual bordered mapping words \(f_1^\partial=v\) and \(f_{k+1}^\partial=[u,f_k^\partial]\), where \([u,w]=uwu^{-1}w^{-1}\). The ordinary lower-central Andreadakis/Johnson filtration is strongly central, and its Johnson map on the associated graded preserves the Lie brackets of derivations: [Habiro–Massuyeau, arXiv:1707.07428, Prop. 3.1, Thm. 6.4 pp. 15–16 and §9.1](https://arxiv.org/pdf/1707.07428#page=15) gives the exact integral group-action formula, specializing to the ordinary lower central series of the actual bordered free group. Consequently
\[
 f_k^\partial\in J_k^\partial,\qquad
 \tau_k^\partial(f_k^\partial)=E_k=\operatorname{ad}_{D_d}^{\,k-1}(D_e).
\]
Every capped \(f_k\) actually extends over \(A\), by forming the same word of actual extensions over that bank.

Compute the following exact values in the integral free Lie ring:
\[
 D_d(a_1)=0,\qquad D_d(a_2)=[a_1,a_2],\qquad
 D_d(b_3)=0,\qquad D_e(b_3)=-[a_1,a_2].
\]
Using \([D_d,E](b_3)=D_d(E(b_3))-E(D_d(b_3))\), the second term always vanishes. By the derivation rule, \(D_d\) applied to \(\operatorname{ad}_{a_1}^{\,k}(a_2)\) is \(\operatorname{ad}_{a_1}^{\,k+1}(a_2)\). Induction therefore gives
\[
                 E_k(b_3)=-\operatorname{ad}_{a_1}^{\,k}(a_2).
\]
This is nonidentity even after the actual \(B\) graded projection:
\[
    \operatorname{gr}(j_B)E_k(b_3)
                =-\operatorname{ad}_{A_1}^{\,k}(A_2)
                 \ne0\quad\text{in }\mathbb L_{k+1}(H_1(B)).
\]
For the nonvanishing use the usual inclusion of the integral free Lie ring into the free associative tensor algebra via the commutator. In the displayed nested bracket the coefficient of the word \(A_1^kA_2\) is \(-1\), because in the expansion only the all-left multiplication term can put the sole \(A_2\) at the far right. No cancellation or surface relation is being assumed away: the target is the lower central graded Lie ring of the actual **free handlebody group**. It follows already that \(f_k^\partial\) has exact first bordered degree \(k\).

## 3. The actual two-class product and nonextension of the new involution

Take a genuine disk-fixing bordered lift \(\widetilde h\) of the closed \(h\): modify the actual surface half-turn to identity on \(D\) by a smooth angular cutoff in an invariant narrow surrounding collar, leaving its closed mapping class unchanged. Its homology action is \(-I\); a period-two bordered lift is neither needed nor asserted. Put
\[
       t_m^\partial=[\widetilde h,f_m^\partial],\qquad
       t_m=\operatorname{cap}(t_m^\partial)=[h,f_m].
\]
Since \(f_m^\partial\in J_m^\partial\), by equivariance and normality \(t_m^\partial\in J_m^\partial\), and its degree-\(m\) Johnson derivation is
\[
       \tau_m^\partial(t_m^\partial)=((-1)^m-1) E_m .
\]
Indeed the \(-I\) action on the graded free Lie ring has sign \((-1)^j\) in degree \(j\); conjugating a derivation from \(H\) to degree \(m+1\) gives the factor \((-1)^m\). Now choose odd \(m\), so this is \(-2E_m\). In particular
\[
 \operatorname{gr}(j_B)\tau_m^\partial(t_m^\partial)(b_3)
                      =2\operatorname{ad}_{A_1}^{\,m}(A_2)\ne0 .
\]
The actual loop \(\beta_3\) on the bordered surface based by our chosen access is a true \(B\)-meridian loop, with \(j_B(\beta_3)=1\). Because \(t_m^\partial\) acts trivially modulo \(\Gamma_{m+1}P\), its error \(t_m^\partial(\beta_3)\beta_3^{-1}\) lies in that subgroup. Its actual image in \(F_B\) has the indicated nonzero class of \(\Gamma_{m+1}F_B/\Gamma_{m+2}F_B\). Therefore the actual based image of the meridian itself is nontrivial in \(F_B/\Gamma_{m+2}F_B\), not merely its unrestricted surface Johnson value nonzero. Capping leaves this computation unchanged because \(j_B\) factors through the capped surface. In particular \(t_m\) fails to preserve the nullhomotopy of this actual meridian and cannot extend over the original \(B\).

Capping also gives \(t_m\in J_m^c\). If \(t_m\) were in \(J_{m+1}^c\), an automorphism representative of its actual capped outer action would be inner modulo \(\Gamma_{m+2}\pi_1(S)\). The image of \(\beta_3\) in the quotient \(F_B/\Gamma_{m+2}F_B\) under such an inner conjugate of \(\beta_3\) must still be \(1\), because the original image is \(1\) and the map factors through that surface quotient. This contradicts the actual nonzero projection just computed, independently of any adjustment by inner automorphisms. Thus \(t_m\in J_m^c-J_{m+1}^c\), an **exact** first closed outer degree.

Finally set \(h_m=f_m h f_m^{-1}\) with the actual capped \(A\)-extendible \(f_m\). Conjugating the genuine original \(A\)-involution by an actual extension of this map over \(A\) supplies a genuine \(A\)-hyperelliptic action with class \(h_m\) there. Its boundary class satisfies \(t_m=h h_m\). If \(h_m\) were extendible over \(B\), so would \(t_m\), because the reference \(h\) genuinely extends there. Moreover its image of \(\beta_3\) is already nontrivial in the actual next opposite-bank nilpotent quotient: composing with the genuine \(B\)-extension of \(h^{-1}=h\) cannot turn the computed nontrivial conjugacy class into the identity (the induced group automorphism preserves the lower central terms). This proves the promised failure of a fixed genuine opposite meridian for all indicated odd degrees.

For any prescribed finite truncation choose odd \(m\) at least that high. The two exact closed classes then agree in its outer action but the new candidate genuinely fails opposite-bank extension and the original common candidate remains. This example does not claim absence of *another* common class, nor does it construct an arbitrary source-retaining symmetry. It separates actual extension failure from the earlier example of two distinct classes that both individually extend to both banks, using the exact integral opposite free-group word rather than a mere boundary commutator signal. \(\square\)
