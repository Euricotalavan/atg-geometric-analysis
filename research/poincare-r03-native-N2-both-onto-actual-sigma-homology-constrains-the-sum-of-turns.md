# Actual sigma homology constrains the total turn in the both-onto N2 reference

Keep the genuine **both-onto** reduced \(N2\) chart and its double zero-phase reference with the inherited-cuff turns absorbed, as in [the both-reference marked construction](poincare-r03-native-N2-both-onto-matched-reference-turns-have-a-symmetric-original-fill.md), §1. Its actual separating disk \(D\subset X_{\rm ref}\) with boundary \(\Gamma\) cuts \(X_{\rm ref}\) into two genuine solid tori. The two once-holed torus lids \(Q_+,Q_-\) of \(\Gamma\) are identified in homology using the genuine orientation-cover deck map \(j:Q_+\to Q_-\). Write \(n_+,n_-\) for the true two remaining phase twists, with their signed transvection convention on the **same oriented capped surface** as specified below, and set \(N=n_++n_-\).

There is an exact linear determinant test for \(N\) in the two true marked cut-meridian slopes. It does not assume the marked reflection or the meridian match of the [separate side-swap criterion](poincare-r03-native-N2-both-onto-a-marked-side-swap-allows-unequal-turns.md), and does not force either individual turn. No assertion about the original \(\mu\)-completion is deduced here.

## 1. The real median and cut-meridian classes in the common oriented lid basis

Orient the genuine median rim \(c\) and its two actual arcs \(d_+,d_-\) in the \(\Gamma\)-cut lids by this traversal. Close each arc by an interval of \(\Gamma\); either choice gives the same homology class in its lid because the boundary of a once-holed torus is zero in its homology. Let \(a\) be that class for \(d_+\), and let \(b\) be the class for \(d_-\) transported by \(j^{-1}\) to the common \(Q_+\) group. These are the signed components of the actual median class \([c]=(a,b)\) in
\[
 H_1(\Sigma;\mathbb Z)=H_1(Q_+;\mathbb Z)\oplus H_1(Q_-;\mathbb Z).
\]
Indeed cutting the actual rim at its two cap-centre crossings and closing both sides on the separating circle computes precisely this direct-sum decomposition. The two cap-disjoint turn fronts are parallel to \(c\) **after capping** (the protected cap pockets were the reason to distinguish their pre-cap positions). Hence either such front gives that same pair of components after choosing the corresponding orientation. For the actual lower front the [marked width calculation](poincare-r03-native-N2-cap-disjoint-twist-rim-meets-only-one-characteristic-lift.md), §§1–2, reads \(C^{-1}(u^{-1}T^{-1})C u^{-1}\) with actual bases and caps. Its two parts between the identical lifted-width crossings, closed along the two physical strip banks, have classes \(u^{-1}T^{-1}\) and \(u^{-1}\) in the two real torus lids. Closing instead on \(\Gamma\) only extends the genuine collars of those lids; it does not change their homology. Thus \(a,b\) form an integral basis in the common actual \(Q_+\), even after possible interchange of lid names or consistent choice of orientation. Write \(s=\omega_{Q_+}(a,b)\in\{1,-1\}\) for the sign in the actual surface orientation. In the common \(Q_+\) marking the full intersection form is \(\omega_{Q_+}\oplus(-\omega_{Q_+})\), since \(j\) reverses orientation.

Let the actual cut-solid-torus meridians in the respective lids, expressed in these common \(a,b\) coordinates, be
\[
             \nu_+=p_1a+q_1b,\qquad \nu_-=p_2a+q_2b .
\]
These curves are the meridian slopes on the real \(Q_\pm\) capped by their copies of \(D\). They can be oriented arbitrarily; they give the two generators \((\nu_+,0),(0,\nu_-)\) of the true reference meridian kernel \(K_{\rm ref}\) in the genus-two boundary. Indeed the actual disk sewing of the two solid tori gives their direct sum in \(H_1(X_{\rm ref})\), and the two genuine lid inclusions are their usual boundary-torus quotients (capping their boundary disks does not change the lid homology). The formula below is independent of the arbitrary signs of the two cut meridians.

## 2. Exact marked determinant in the actual sigma completion

Use the positive twist convention \(T_c(x)=x+\omega(x,[c])[c]\) on the oriented capped boundary identified with the **fixed actual \(W^*\) face**; the signed phase comparison is from reference meridian kernel to actual meridian kernel in these coordinates. The two real turn supports are disjoint old annuli with distinct cap-relative markings, but their curves become isotopic to the same \(c\) after capping the old tube. Hence their action on this reference meridian kernel is exactly \(T_c^N\). This is solely a calculation on the capped boundary for the actual \(\sigma\) fill, not the identification of two twist annuli in the original \(E\). For \(w=(a,b)\), the pairings with the two meridians are \(-s q_1\) and \(-s p_2\) respectively. Consequently the two generators of the **actual** meridian kernel are
\[
               (\nu_+,0)-sN q_1\,w,\qquad
               (0,\nu_-)-sN p_2\,w .
\]

The free part of \(H_1(W^*;\mathbb Z)\) is literally \(H_1(Q_+;\mathbb Z)\) in the common coordinates. The actual capped Dyck base decomposes into the true once-holed torus and the Möbius neighbourhood of the projected characteristic circle. Its attaching rim is zero in \(H_1(Q_+)\) and twice the Möbius core on the other side, so the base (and its actual interval bundle) has homology \(H_1(Q_+)\oplus\mathbb Z/2\) in that splitting. On the two actual lid summands the free projection of the inclusion is the **sum** in the stated common coordinates: both project to the very same orientable complement of the Möbius strip, with their identifications given by \(j\). In particular no freestanding homology equivalence of the two lids or unmarked change of slope is used. The two actual meridian-kernel generators therefore have free projected columns
\[
   \begin{pmatrix}p_1-sN q_1\\ q_1-sN q_1\end{pmatrix},
       \qquad
   \begin{pmatrix}p_2-sN p_2\\ q_2-sN p_2\end{pmatrix}.
\]

Mayer–Vietoris in the real \(\sigma\) cap identifies its first homology with \(H_1(W^*)\) modulo the actual meridian-kernel image: the inclusion of the genuine genus-two boundary onto the handlebody homology is surjective. The actual old \(\sigma=\ell\pm2\lambda\) cap has \(H_1=\mathbb Z/2\), from the genuine old integral homology-sphere filling and actual longitude. Thus the two projected columns have nonzero determinant (otherwise this quotient would have infinite free rank). In particular their span upstairs contains no torsion element, since the two free columns are independent; the order of the quotient upstairs is exactly twice the absolute determinant, regardless of either generator's torsion coordinate. The determinant equation is
\[
      \left|\,p_1q_2-q_1p_2
                 -sN(p_1p_2+q_1q_2-2q_1p_2)\,\right|=1 .
\]
For fixed genuine reference meridians, when the coefficient \(p_1p_2+q_1q_2-2q_1p_2\) is nonzero this allows at most two total turns \(N\). If that coefficient is zero the test only requires the first term to have absolute value one; it gives no bound on \(N\).

If the actual additional **side-swap and meridian match** hold, its reflection takes the oriented \(a\)-arc to the corresponding oriented \(b\)-arc in common coordinates, and conversely by involutivity. Orient the two cut meridians so that \(p_2=q_1,\ q_2=p_1\). The equation becomes
\[
               |(p_1-q_1)(p_1+q_1-2sN q_1)|=1 .
\]
Thus \(|p_1-q_1|=1\), and \(q_1(1-sN)\) is zero or has absolute value one. In particular \(|q_1|\ge2\) implies \(N=s\), while \(q_1=0\) simply gives \(|p_1|=1\) with no restriction on \(N\) from this equation. These are constraints in the actual named reference and phase convention, not a proof of a reflection or of phase matching in the remaining chart.


## 3. Exact normal form of the coefficient-zero residual

Set \(x=p_1-q_1\), \(y=q_2-p_2\), and \(A=xp_2+q_1y\). The coefficient of \(-sN\) in the signed determinant in §2 is \(A=p_1p_2+q_1q_2-2q_1p_2\), while its constant term is \(xy+A\). Thus that exact determinant is
\[
                             xy+(1-sN)A.
\]
If \(A=0\), the actual homology condition forces \(|x|=|y|=1\). Orient the two genuine cut meridians independently so that \(x=y=1\); this changes neither the vanishing of \(A\) nor the test with absolute value. In this orientation \(p_1=q_1+1\) and \(p_2=-q_1,\ q_2=1-q_1\). Equivalently the entire coefficient-zero family of permitted meridian pairs is
\[
                     \nu_+=a+q_1(a+b),\qquad
                     \nu_-=b-q_1(a+b)\qquad(q_1\in\mathbb Z).
\]
For these pairs the determinant test is insensitive to \(N\), not a source of a turn bound. If the specific median-preserving side-swap from §2 is proposed, its oriented reflection takes \(\nu_+\) to \(b+q_1(a+b)\). This agrees with the actual second slope up to sign exactly when \(q_1=0\): the positive equality gives \(2q_1(a+b)=0\), and the negative equality would give \(2b=0\). So the nonzero members of this coefficient-zero family obstruct that particular marked meridian match, not arbitrary symmetries.

Separately, if \(x=0\) then \(p_1=q_1=\pm1\) by the genuine first meridian's primitivity and \(A=q_1y\); if \(y=0\) then \(q_2=p_2=\pm1\) and \(A=xp_2\). In either case the exact determinant condition forces the other member of \(x,y\) to have absolute value one and \(|1-sN|=1\), hence \(N\in\{0,2s\}\). The two zeros cannot occur together. These statements retain the actual fixed reference, primitive meridians and signed total-turn convention; there is still no restriction on the difference of the two individual turns from this capped-homology test.
