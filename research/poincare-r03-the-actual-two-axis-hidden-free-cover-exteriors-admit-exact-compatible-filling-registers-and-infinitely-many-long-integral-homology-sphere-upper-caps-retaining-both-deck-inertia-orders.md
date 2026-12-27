# The actual two-axis hidden free-cover exteriors admit exact compatible filling registers and infinitely many long integral-homology-sphere upper caps retaining both deck inertia orders

**R627 — actual two-boundary covering completion and signed homology, not source retention.** Retain the genuine free exterior covering \(f:\widetilde L\to L\) of degree \(N=|U|=a_xa_yh\) from [the actual marked two-axis lattice theorem](poincare-r03-the-actual-two-axis-abelian-hidden-cover-exterior-has-an-exact-meridian-lattice-cusp-index-and-longitudinal-pushforward-register.md), with its actual upstairs exteriors of \(c_K,c_y\) in the ordinary oriented IHS \(Z\), and downstairs exteriors of \(a,b\) in \(B=Z/U\). All actual axes and slopes retain that theorem's marked orientation conventions. Thus \(\widetilde L,L\) each has two boundary tori, each lower torus has a single connected upper inverse, \(H_1(\widetilde L)=\mathbb Z^2\) on its actual meridians, \(\ell\) is the upstairs actual oriented linking integer with \(\gcd(\ell,N)=1\), and the true peripheral matrices are
\[
\begin{array}{ll}
 f_*\widetilde\mu_a=a_x\mu_a,&
 f_*\widetilde\lambda_a=a_y(\kappa_a\mu_a+h\theta_a),\\
 f_*\widetilde\mu_b=a_y\mu_b,&
 f_*\widetilde\lambda_b=a_x(\kappa_b\mu_b+h\theta_b).
\end{array}
\]
Here the upper \(\widetilde\lambda_i\) are the actual preferred longitudes in the old IHS \(Z\), and the \(\theta_i\) are the fixed actual lower core-longitude representatives.

Choose any genuine primitive pairs \((p_i,q_i)\in\mathbb Z^2\), \(i=a,b\), and fill the actual upper exteriors on those slopes in their \((\widetilde\mu_i,\widetilde\lambda_i)\) coordinates. Put
\[
\begin{aligned}
 m_a&=\gcd(a_xp_a+a_y\kappa_a q_a,\ a_yh q_a)>0,&
 (P_a,Q_a)&=\frac1{m_a}(a_xp_a+a_y\kappa_a q_a,\ a_yh q_a),\\
 m_b&=\gcd(a_yp_b+a_x\kappa_b q_b,\ a_xh q_b)>0,&
 (P_b,Q_b)&=\frac1{m_b}(a_yp_b+a_x\kappa_b q_b,\ a_xh q_b).
\end{aligned}
\]
Use those true primitive \((P_i,Q_i)\) to fill \(L\) in \((\mu_i,\theta_i)\) coordinates. The resulting marked upper and lower caps \(Z',B'\) carry an actual regular degree-\(N\) branched covering extending \(f\), with the same finite deck group \(U\), and with genuine cyclic normal inertia of order \(m_i\) and longitudinal quotient degree \(N/m_i\) on the corresponding two actual new core circles. In particular each \(m_i\mid N\). No other new branch occurs.

The exact upper integral relation matrix is
\[
 R_Z=\begin{pmatrix}p_a&\ell q_b\\ \ell q_a&p_b\end{pmatrix},
 \qquad D=\det R_Z=p_ap_b-\ell^2 q_aq_b.
\]
The signed determinant of the lower relation matrix, in the genuine basis \((\mu_a,v)\) of the preceding theorem with \(\mu_b=t\mu_a+h v\), is
\[
 D_B=\frac{(hP_a-\kappa_aQ_a)(hP_b-\kappa_bQ_b)-\ell^2 Q_aQ_b}{h},
 \qquad m_a m_b D_B=ND.
\]
Thus whenever \(D\ne0\) the two homology group orders are \(|D|\) and \(|D_B|\), respectively; when \(D=0\) their actual first homology groups have positive rank. The full groups, not just orders, are the cokernels of those actual integral relation matrices.

If \(D=\pm1\), the upper cap is an actual IHS. In this row both new actual inertia subgroups \(U'_i\le U\) are nontrivial cyclic with respective orders \(m_i\), trivial intersection, and \(H_1(B';\mathbb Z)=U/(U'_aU'_b)\) exactly cyclic of order \(N/(m_a m_b)\). Each actual new axis image generates this cyclic group. With the genuine new oriented core conventions described below their upstairs linking is exactly \(\ell/D\); their lower rational linking is \((\ell/D)/(N/(m_a m_b))\).

There are in particular arbitrarily long actual simultaneous filling slopes on both genuine upper and lower boundary tori with \(D=1\), retaining the original two actual inertia subgroups \(U_x,U_y\), not just their orders. Namely take
\[
     (p_a,q_a)=(1,k),\qquad
     (p_b,q_b)=(1+\ell^2 k^2,k),\qquad k\in N^2\mathbb Z,\quad |k|\to\infty .
\]
Their upper caps have \(H_1=0\), their lower caps \(H_1=C_h\), and their actual core links have upstairs linking \(\ell\), downstairs rational linking \(\ell/h\). Long here means leaving every finite set of primitive slopes in the fixed genuine torus markings, equivalently tending to infinite length in any chosen fixed Euclidean torus metric. None of these new actual fillings is asserted homeomorphic to the original closed \(Z\) or \(B\), nor hyperbolic without a separately supplied geometric hypothesis on both exteriors. Nonzero finite branching does not by itself give ordinary source recognition.

## 1. Actual covering completion for every pair of primitive slopes

We explain the genuine topological extension at one boundary torus; since the two tori have disjoint collars it applies independently at both. The actual free torus covering has degree \(N\) and its image on the integral torus lattice has index \(N\). Given a primitive actual upper vector \(\widetilde s\), its true image has unique form \(m s\) with \(s\) primitive and \(m>0\) the gcd of its two coordinates in the chosen real lower basis. Using the above actual peripheral matrices gives exactly the displayed \(m_i,P_i,Q_i\). In the direction of \(s\), the least positive multiple belonging to the actual covering sublattice is \(m s\): if a smaller multiple belonged to that lattice, its generator on this rank-one line would make \(\widetilde s\) a nonprimitive vector in the original upper torus. Equivalently \(m\) is the exact order of the class of \(s\) in the quotient of the two torus lattices, which equals the genuine monodromy on this connected inverse torus. It therefore divides \(N\).

Complete \(\widetilde s\) and \(s\) to actual oriented torus bases with respective dual slopes \(\widetilde u,u\), choosing the orientations consistently with the original upper and lower torus bases. The actual torus covering sends
\[
       \widetilde s\mapsto m s,\qquad \widetilde u\mapsto c s+d u,
       \qquad d=N/m>0
\]
with integer \(c\), by its actual positive degree. By ordinary connected torus-cover classification the given restriction, with these marked lattices, is equivariantly identified with the boundary of the following explicit real solid-torus model: in meridian normal disk \(z\in D^2\) and oriented longitude parameter \(e^{i\phi}\), take
\[
     (z,e^{i\phi})\longmapsto
        (e^{ic\phi} z^m,e^{id\phi}).
\]
It maps the actual two torus basis directions as specified. This is not a choice of a different slope or different covering: the actual covering of the downstairs torus associated to its particular pushed sublattice is unique up to the actual marked covering equivalence by path lifting; the boundary identification used for the model sends the actual upper meridian to \(\widetilde s\), and the lower meridian to \(s\). Both attaching marked solid tori may thus be chosen with these identifications, or their boundary meridian-preserving equivalences extend over ordinary solid tori. On the model the real deck maps are rotations
\[
 (z,e^{i\phi})\longmapsto(e^{i\alpha}z,e^{i(\phi+\beta)}),
 \qquad d\beta=0,\quad m\alpha+c\beta=0 \pmod {2\pi}.
\]
They extend the full old degree-\(N\) boundary deck action, because there are exactly \(md=N\) such pairs and their boundary actions are precisely the real regular deck transformations of the model covering. For the actual off-core points they act freely. The core point stabilizer consists of the rotations with \(\beta=0\), a cyclic group of order \(m\) rotating the disk normally. The remaining degree \(d\) acts positively by translations of the core circle, with no extra fixed components. These actual deck extensions glue to the original action on the respective genuine exterior collars, extending the entire real covering. The pointwise stabilizer of the new core is generated by the genuine old residue monodromy of its lower filled meridian \(s\), by the above least-multiple computation and the actual local normal power chart. Both boundary components remain separately connected on top, so exactly the two indicated new cores account for all possible branch axes.

## 2. Exact marked determinant and the upper-IHS condition

On the actual upstairs complement the preferred longitude classes give \(\widetilde\lambda_a=\ell\widetilde\mu_b\) and \(\widetilde\lambda_b=\ell\widetilde\mu_a\) in H1, as already proved in the exact lattice theorem. Ordinary solid-torus filling imposes only the actual filled slope relation in first homology: the core generator from the attached torus is identified with the longitude image. Thus the upper integral presentation has the two genuine columns of \(R_Z\) as stated.

In the rational basis \((\mu_a,\mu_b)\) of the actual lower exterior H1 rationalization, the preceding real lattice relations are
\[
         \theta_a=(-\kappa_a\mu_a+\ell\mu_b)/h,\qquad
         \theta_b=(\ell\mu_a-\kappa_b\mu_b)/h.
\]
The genuine lower slopes therefore have columns
\((P_a-\kappa_a Q_a/h,\ \ell Q_a/h)\) and
\((\ell Q_b/h,\ P_b-\kappa_b Q_b/h)\) in that rational basis. The change of basis from those two actual meridians to the previous integral basis \((\mu_a,v)\) has determinant \(+h\) since the actual \(\mu_b=t\mu_a+hv\). Consequently the signed determinant of the actual integral lower presentation is precisely \(D_B\) displayed above. Its integrality is physical (the columns represent actual integral slopes in the genuine free lower H1 lattice); algebraically it also follows from \(\kappa_a\kappa_b\equiv\ell^2\bmod h\). The actual H1 pushforward \(f_*\) is injective with index \(N\), with determinant \(+N\) in the ordered bases because it sends the two actual upper meridians to \(a_x\mu_a,a_y\mu_b\) and their span determinant is \(a_xa_yh=N\). The same map takes the two true upper filling vectors to \(m_a,m_b\) times the two primitive lower vectors respectively. Taking determinants proves \(m_a m_b D_B=ND\). These are the promised marked integral surgery presentation identities, with the rank and absolute order conclusions from integer linear algebra.

## 3. Actual inertia, ordinary homology and signed linking in every IHS upper row

Suppose now \(D=\pm1\), so \(Z'\) is an ordinary closed oriented IHS by its exact homology and Poincaré duality. It carries the supplied actual locally linear positive action of the same \(U\), free outside the two new core circles, via the real solid-torus models in §1. Each core has cyclic pointwise stabilizer \(U'_i=\langle\rho(s_i)\rangle\) of order \(m_i\), where \(\rho\) is the genuine old monodromy on the lower free exterior, and the full group acts positively on that connected circle with quotient \(U/U'_i\) cyclic of order \(N/m_i\). Since \(U\) is noncyclic by the original rank-two hypothesis, neither inertia is trivial. Their intersection is trivial as well: any nontrivial common element would give an actual prime-order subgroup fixing both disjoint core circles in the IHS \(Z'\). Its positive locally linear fixed set is a one-dimensional manifold by the true local rotation charts (and every fixed point lies on a core), and Smith's prime-order fixed-set theorem in the mod-\(p\) homology sphere \(Z'\) makes the nonempty locus connected, impossible. In particular \(|U'_a U'_b|=m_a m_b\).

The exact ordinary homology of this newly filled base follows without claiming the old hyperbolic-lattice presentation for \(Z'\) persists. Let \(E=\pi_1(L)\), \(E_0=\ker(\rho:E\to U)\) the actual upstairs exterior group. The lower filled group is \(E/\langle\!\langle s_a,s_b\rangle\!\rangle\) by the actual solid-torus attachments. The image of its normal subgroup \(E_0\) is a quotient of the filled upstairs group: its actual filled meridians project to the powers \(s_a^{m_a},s_b^{m_b}\) of the two lower meridians and hence are killed, as are their conjugates. The filled upstairs group is perfect since \(Z'\) is an IHS. Thus its image is perfect. Quotienting further by that image gives the exact group
\[
   U/\langle\rho(s_a),\rho(s_b)\rangle=U/(U'_aU'_b).
\]
As this group is abelian, abelianization of the ordinary lower filled group is exactly this group (the perfect normal subgroup lies in and is precisely the remaining commutator quotient kernel). It is cyclic because \(U/U'_a\) is cyclic. This proves the claimed exact lower H1. The same argument applies to the genuine intermediate quotient of \(Z'\) by \(U'_aU'_b\): this actual finite action has both inertia subgroups and they generate its whole group, so the result is an IHS. More explicitly the preceding proof used only the true free complement cover and its filling meridians with powers of the corresponding lower ones; the same actual solid-torus rotation quotient models give this proof for that intermediate group with the same two filled-core branch chart. The final quotient of this actual intermediate IHS onto \(B'\) is free since all actual inertia subgroup is already killed. Its degree is \(h'=N/(m_am_b)\), and the full preimage of either lower new axis is a single connected image circle. Its monodromy therefore generates \(C_{h'}\), proving that both genuine lower axis images generate H1.

Fix the oriented new upper cores by choosing dual upper slopes \(\widetilde u_i=r_i\widetilde\mu_i+s_i'\widetilde\lambda_i\) with \(p_i s_i'-q_i r_i=1\), so that each new positive meridian followed by its chosen core-dual longitude has the same peripheral orientation as the old meridian-longitude pair. A preferred longitude of this new core in the actual upstairs IHS differs from its chosen dual by some integral multiple of the new meridian, which changes no coefficient at the opposite meridian. In the actual integral new meridian basis of the same upstairs complement (the columns of \(R_Z\), a basis because \(D=\pm1\)), the coefficient of the new \(b\)-meridian in the first chosen dual is
\[
   \frac{\det\begin{pmatrix}p_a&r_a\\ \ell q_a&\ell s_a'\end{pmatrix}}{D}
      =\frac{\ell(p_as_a'-q_ar_a)}{D}=\ell/D .
\]
By the same genuine preferred longitude intersection formula in an IHS this coefficient is the actual oriented linking of the two new cores. Orient the lower cores by their actual circle quotients. The true degrees at the two actual axes are now normal \(m_a,m_b\), longitudinal \(N/m_a,N/m_b\); hence the actual Thom-class pushforward chain argument from the global theorem gives rational linking of the true images equal to \((\ell/D)/h'\). This calculation is independent of any chosen framing shifts of the duals, with the new core orientation fixed as stated.

## 4. Genuine infinite slope families with the same inertia subgroups

Take the explicit integer choices in the statement. Both pairs are primitive, because \(\gcd(1,k)=1\) and \(\gcd(1+\ell^2k^2,k)=1\), and \(D=1+\ell^2k^2-\ell^2k^2=1\). Their actual peripheral image vectors are congruent to \((a_x,0)\) and \((a_y,0)\) respectively modulo \(N^2\), since \(k\in N^2\mathbb Z\). In particular since \(m_i\mid N\) and each \(a_i\mid N\), the gcd of each image vector with \(N\) is exactly \(a_i\); and because its coordinate gcd \(m_i\) divides \(N\), that gcd equals \(m_i\). Thus \(m_a=a_x\), \(m_b=a_y\) in these true completions. Dividing the displayed congruence by the respective \(a_i\) shows each primitive lower meridian vector is congruent to \((1,0)\) modulo \(N\), because \(a_i\mid N\). The actual fixed cover monodromy to the finite abelian group \(U\) has exponent dividing \(N\). Consequently the true lower filled meridian monodromies are exactly the old marked meridian monodromies, not just elements of the same order. Their generated normal-disk inertia subgroups are thus exactly the original \(U_x,U_y\) by §1. This gives upper \(H_1=0\), lower \(H_1=C_h\), and oriented new linkings \(\ell,\ell/h\) by §3.

As \(|k|\to\infty\) both genuine upper primitive slope vectors leave every finite set. Their primitive lower pushed vectors do too, since the actual peripheral lattice maps have invertible real matrices, and their division factors are fixed \(a_i\) here (more generally bounded by \(N\)). Thus this is an infinite family of distinct marked pairs of long simultaneous slopes and true equivariant completions, not a claim of distinct unmarked capped manifolds. Without a separate supplied hyperbolicity theorem on these particular actual exteriors or source-recognition theorem, none of these calculations implies a hyperbolic comparison or identifies any unknown closed underlier with a known sphere. \(\square\)
