# The actual diagonal phase has one explicit integral homology prefilter before the two meridian words

Keep the [actual even winding phase register](poincare-r03-winding-the-actual-canonical-diagonal-changes-its-only-far-extension-candidate-by-an-even-seam-twist.md) on the old genuine opposite genus-two handlebody \(H\). Write \(s_m=D^{2m}s_0\), \(D=T_{\ell_1}T_{\ell_2}^{-1}\), for the actual far candidate class of the integer winding \(m\), with the two genuinely marked lobe seams and their coherent pants orientations. Let \(\mathcal M\) be the actual integral meridian lattice of \(H\), and choose an integral basis \(e_1,e_2\). With the actual common symplectic intersection \(\omega\), set
\[
 u_i=\omega(e_i,\ell_1),\qquad v_i=\omega(e_i,\ell_2),\qquad
 d=\det\begin{pmatrix}u_1&v_1\\u_2&v_2\end{pmatrix},\qquad
 b=\omega(e_1,s_0 e_2).
\]
Use the twist convention \(T_\ell(x)=x+\omega(x,\ell)\ell\) (if twists are named oppositely reverse the sign of the phase integer). Then the necessary condition that the actual far candidate preserve the actual meridian lattice is **exactly**
\[
                                    b+2md=0 .
\]
If \(d\ne0\), the only possible rational phase is \(-b/(2d)\), and there is no genuine winding phase unless this is integral. If it is integral, the two genuine free meridian words decide extension at this single phase. If \(d=0\), all or no winding phases pass this homology prefilter according as \(b=0\) or not. For actual opposite cuff columns forming an integral basis (in particular the genuine unit-opposite-charge case where those two columns are a basis), \(d=\pm1\) and an integer candidate exists exactly when \(b\) is even. Passing the homological test by itself does not give disk-system invariance.

## 1. Use the genuine integral meridian lattice and its duality

The kernel of \(H_1(\partial H;\mathbb Z)\to H_1(H;\mathbb Z)\) is the primitive Lagrangian \(\mathcal M\) of rank two. In detail, the two actual rims of a complete disk pair, each with a true dual curve once through its scar in the cut ball, give a symplectic basis of the full level homology: one may adjust the returning paths of the dual curves on the spotted sphere or correct their mutual pairing by an integral meridian class. The true dual curves map to the free handlebody homology basis, so their quotient by the meridian span maps isomorphically onto \(H_1(H)\). Equivalently \([y]\mapsto(x\mapsto\omega(x,y))\) induces an integral identification \(H_1(H)\cong\mathcal M^*\), since the perfect integral intersection pairing sends those dual classes to the coordinate functionals. Thus \(u,v\) are the two actual lobe columns in this genuine quotient, expressed in the basis dual to \((e_1,e_2)\); in particular their determinant does not depend on any free-group guessing about the two actual cores.

For any symplectic involution \(s\) on the level, \(B_s(x,y)=\omega(x,sy)\) on \(\mathcal M\) is alternating: \(s^2=1\) gives \(\omega(x,sy)=\omega(sx,y)=-\omega(y,sx)\), and the integral values make the diagonal zero. It is identically zero exactly when \(s\mathcal M=\mathcal M\), since the integral annihilator of the genuine primitive Lagrangian is \(\mathcal M\) itself and \(s\) has order two. In this rank-two lattice, the single off-diagonal value \(B_s(e_1,e_2)\) therefore decides this homology condition.

## 2. The actual phase shift changes the alternating scalar by the determinant

The actual \(s_0\) exchanges the two lobe classes with their coherent orientations, and the genuine lobe seams are disjoint. Thus on actual integral level homology
\[
\begin{aligned}
  s_m y
    &=s_0 y+2m\bigl(\omega(s_0y,\ell_1)\ell_1-
                     \omega(s_0y,\ell_2)\ell_2\bigr)\\
    &=s_0 y+2m\bigl(\omega(y,\ell_2)\ell_1-
                     \omega(y,\ell_1)\ell_2\bigr).
\end{aligned}
\]
This is the transvection formula for the two disjoint genuine twists. The actual exchange also gives \(s_0Ds_0^{-1}=D^{-1}\), so every phase is an involution, as already true in the geometric construction. Pairing the preceding exact identity with \(x=e_1,y=e_2\) yields
\[
               B_{s_m}(e_1,e_2)=b+2m(v_2u_1-u_2v_1)=b+2md.
\]
Reversing the common orientation convention, or exchanging the chosen ordered meridian basis, changes the corresponding signed coordinates but leaves the same geometric condition. This proves the prefilter and all the signed integral alternatives stated above. After it, only the two actual freely trivial image words of a genuine complete disk pair decide whether the chosen candidate extends across the actual opposite bank. The result imposes no new requirement on an original not having the prescribed canonical diagonal chart, and no extension is asserted from homology alone.
