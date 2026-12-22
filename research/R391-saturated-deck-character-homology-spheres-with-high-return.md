# The deck-character map can be saturated in the actual high-return homology-sphere controls

For every \(r\ge1\) and every \(N\ge0\), there is a genuine full-twisted A exterior and Type L B exterior (base genus \(r\), coprime odd leaf windings \(m,n=m+2\), \(m\ge3\)) with actual winding-three filling an integral homology sphere, both \(C\)-inclusions injective, and the joint bridge map
\[
  (\chi,\chi\circ\sigma):H_1(C;\mathbb Z)\longrightarrow\mathbb Z^2
\]
onto. At the same time every B meridian has filling projection and each projected return has more than \(N\) self-crossings in the same sense as the [high-return control](R383-homology-sphere-full-twisted-type-l-with-all-opposite-projections-filling.md). Thus even the integral saturated condition from the actual projective obstruction does not remove the homology-sphere/high-return control. No claim is made that these fillings are simply connected, or that they are strong/minimum-genus original marked splittings. In particular the earlier specific \(A_5\) certificate for the anti-eigencharacter construction is not asserted to persist under the homology-changing twist below.

## 1. A genuine collar-fixing twist with unchanged marked exterior homology

Start with the actual assembly in §1 of the cited high-return control. Write \(\alpha,\beta\) for the integral \(C\)-inclusions, \(h=[\eta_1\eta_2^{-1}]\) for the true bridge comparison, and \(e_1,e_2\) for its two inner cuff classes. Thus \(\alpha(h)=z_1-z_2\), \(\alpha(e_i)=2z_i\), \(\beta(e_1)=mu,\ \beta(e_2)=nv\), and \(\beta(h)=-t_1u+t_2v\), where \(t_1=(1-m)/2,\ t_2=(-1-n)/2\). Orient the bridge character by \(\chi(h)=1\). It is zero on the lid handles and on \(e_1,e_2\). The old cuff is \(e_1+e_2\) up to overall orientation; this class is radical for the actual intersection pairing \(I\) of \(C\). Choose \(C\)'s orientation so \(I(h,e_1)=1\): the true bridge comparison runs once across the first inner annulus; its complementary passage gives \(I(h,e_2)=-1\). The bridge and cuff rows are orthogonal to all lid handle cycles, which are supported away from the stems. The original deck is anti-symplectic and satisfies \(\chi\sigma_0=-\chi\): it interchanges the two lids, and reverses the traversal through each binding annulus. Top and bottom geometric orientations are opposite in the common \(P_0\) coordinates.

Use one native handle block of the original assembly. For column coordinates \(s\in\mathbb Z^2\) its bottom and top inclusions on A are respectively \(s\) and \(H s\), while on B they are both \(s\), with
\[
 H=\begin{pmatrix}0&-1\\1&1\end{pmatrix}.
\]
The actual top registration is chosen with this direction (use the inverse surface homeomorphism if expressing the gluing the other way). This handle block is a separate summand in each side's abelianization. Let \(b=2-mn\), \(g_0=(0,-b)\) on the bottom copy and \(g_1=(1,b)\) on the top. Define the integral surface class
\[
 v=v_0+g_0+g_1,\qquad v_0=h+\frac{m+1}{2}(e_1+e_2).
\]
The two lid terms refer to distinct actual sublattices. The class \(v\) is primitive after capping the old cuffs (its chosen top handle coordinate is \(1\)). It has an oriented embedded nonseparating representative in the interior of the actual \(C\). To see the boundary qualification explicitly, realize the primitive capped class by a simple nonseparating curve, as in [Farb–Margalit, Prop. 6.2](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=183), and isotope it off both caps. The only outstanding difference is an integer multiple of the old cuff class. For a dual curve crossing the chosen representative once, connect the dual to one old cuff through the complement of the representative. The regular neighbourhood of the dual, the connecting arc and the cuff is a pair of pants; its two other boundary curves are disjoint, homologous modulo the cuff, and each crosses the original representative once algebraically. Opposite twists on these two curves change the representative's class by one old cuff (with either sign) by the transvection formula. Iterate to obtain the specified \(v\), keeping all boundary collars fixed.

Let \(f\) be the twist with action \(z\mapsto z+I(z,v)v\). Re-register the A inclusion by \(f\) on the fixed B-labelled \(C\). This changes neither actual pieces nor collars. Put
\[
 w=mn h+n t_1e_1-m t_2e_2 .
\]
The listed actual relations give
\(\beta(w)=0\) and \(\alpha(w)=nz_1+mz_2=\alpha(v_0)\).
For \(s=g_0+g_1=(1,0)\), set \(t=(H-I)^{-1}s+g_1=(1,b-1)\). In the bottom and top handle summands of \(H_1(C)\) take coefficients \(-t,t\). Their B image cancels and their A image is \((H-I)t=g_0+H g_1\). Consequently, for the exact Mayer–Vietoris map \(L=(\alpha,-\beta)\),
\[
 k=w-t_{\rm bottom}+t_{\rm top},\qquad L(k)=(\alpha(v),0).
\]
Take bottom orientation \(I=\det\) and top \(I=-\det\) in the displayed native coordinates. Then
\[
 I(k,v)=\underbrace{-nt_1-mt_2}_{mn-1}
            -\underbrace{\det(t,g_0+g_1)}_{\,1-b}=0 .
\]
Thus \(L_f=L\circ (1+kI(\,\cdot\,,v))\), and the latter domain transvection is an integral automorphism with inverse \(1-kI(\,\cdot\,,v)\). The old and new marked \(H_1(E)\) are therefore literally the same quotient of the sum of the original side homologies. The actual relative path \(f(\eta_1)\) differs in homology from \(\eta_1\) by an integral multiple of \(v\) (twisting a proper arc counts its signed intersections). The corresponding new transverse class differs by a multiple of \(\alpha(v)\), already killed by \(L(k)\). So the genuine \(\tau\) and old cuff still have classes \(-T,-4T\) in that quotient. The same literal slope \(d\tau^{-3}\) again kills its generator. This avoids prescribing any relative phase of \(f\).

## 2. The actual integral pair is saturated

The new deck on the B-labelled surface is \(f^{-1}\sigma_0 f\). In the old A coordinates the conjugate character is \(\chi'=\chi f^{-1}=\chi-I(\,\cdot\,,v)\), because \(\chi(v)=1\). The desired image is unchanged by this integral coordinate change. On the old paired handle block the actual deck exchanges bottom and top with coordinate transformations \(H^{-1}\) and \(H\), since it exchanges the two A sheets over the same underlying handle. Thus the bottom coordinate vectors of \(v+\sigma_0 v\) and \(\sigma_0 v-v\) are respectively
\[
  H g_1+g_0=(-b,1),\qquad H g_1-g_0=(-b,1+2b).
\]
They are primitive (the second has \(\gcd(b,1+2b)=1\)). By anti-symplecticity, on the bottom handle sublattice \(\chi'\sigma_0-\chi'\) and \(\chi'\sigma_0+\chi'\) are the intersection pairings with these respective vectors. In particular neither signed congruence \(\chi'\sigma_0\equiv\pm\chi'\pmod p\) is possible at any prime \(p\). Since \(\chi'\) is itself primitive, rank loss of the pair over \(\mathbb F_p\) would give \(\chi'\sigma_0=c\chi'\) with \(c\ne0\), and \(\sigma_0^2=1\) gives \(c^2=1\). This is excluded, including \(p=2\) where both signs coincide. Smith normal form now gives the exact asserted surjectivity onto \(\mathbb Z^2\).

## 3. Simultaneous high return

After this one twist, continue with a relative Torelli re-registration as in §§2–3 of the cited high-return theorem, now starting from the actual fixed-point-free deck \(f^{-1}\sigma_0f\). Its conjugation preserves the two character rows on integral homology, and the actual exterior and filling homology on both absolute and relative homology. The relative Torelli pseudo-Anosov can be chosen with an attracting lamination not fixed by this new deck: conjugate the old choice of a non-fixed test curve by \(f^{-1}\), and apply the same relative Torelli normality and twist convergence argument. Taking high powers yields unbounded \(d_{\mathcal C(C)}(j,\sigma j)\) for the fixed genuine B bridge core \(j\). The intrinsic B disk-projection diameter bound uses only its actual Type L piece and the old cuff, unchanged throughout. Thus the literal projection filling and individual self-crossing conclusions of the high-return proof hold with the saturated pair as well.
Independent analytic review checked the literal simple primitive twist class and boundary correction, the integral transvection preserving the entire marked exterior homology quotient, the transverse filling class, Smith saturation, and the further relative Torelli registration. No nontrivial projective representation is claimed for this new registration and no simply connected or marked-strong hypothesis is asserted.
