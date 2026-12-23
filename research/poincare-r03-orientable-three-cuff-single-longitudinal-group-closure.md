# The three-attachment longitudinal torus is excluded for an orientable window

Use the marked winding-three residual in an irreducible simply connected ambient manifold with the original minimum Heegaard genus. On one side let the actual window be \(P\times I\), where the orientable base \(P\) has the old cuff \(d\) and exactly three other cuffs \(e_1,e_2,e_3\). Suppose all three attach along their actual vertical annuli \(T_i\) to the **same literal solid torus \(U\)**, and each attaching slope has absolute winding one there. There are no other leaves. The actual common \(C\) consists of the two genuine product lids and U's three other annuli. The opposite exterior \(A_C\) is an arbitrary genuine handlebody with the marked injective C-face. Then this residual is impossible. In particular this removes the longitudinal three-attachment torus exception of a maximal old-two window when that window is orientable. No twisted-window conclusion is asserted by this parity argument.

## 1. The sole potentially short weighted disk

Use the [cuffwise opposite-ownership theorem](R421-multi-annulus-handlebody-stars-by-opposite-ownership.md), §§2–3: every actual A meridian has old-core geometric minimum at least two, and meets **each actual attaching pair** \(\partial T_i\), seen as two genuine circles in \(C\subset\partial A_C\), at least twice in total. The pairwise statement allows the same U to be incident at other cuffs. It does not assert that the two circles of one attaching pair are isotopic in \(A_C\).

The four actual pieces are \(A_C,P\times I,W,U\). Their genuine faces inject, as in that theorem. Give A weight \(\pi/6\) at every old or inner triple circle, the product weight \(\pi/2\), and W and U weight \(\pi/3\) on their respective triple circles. All literal triple sums are \(\pi\). The actual product meridian minimum total is at least four by the horizontal lid injection and the even number of lid switches; W has at least six old-triple hits; U has at least six triple hits because its six seam circles are parallel longitudinal curves. Thus only the A bound is in question.

Put any actual A meridian simultaneously in minimum position with all the old and inner circles. The old pair has count \(2a\), \(a\ge2\). The sum of inner counts is at least six by the cuffwise lower bounds, and is even since the full inner multicurve bounds the whole other face of U in C (alternatively count the two parallel circles of each U bridge annulus together). For its weight to be strictly below \(2\pi\), necessarily \(a=2\) and the inner count is exactly six. In that case every true attaching pair has count exactly two.

## 2. The actual cyclic switches rule out that disk

The six frontier circles on \(\partial U\) are parallel; enumerate the real attaching annuli in cyclic order so the physical sequence along a transverse circle is
\[
                  T_1,J_1,T_2,J_2,T_3,J_3 ,
\]
where each \(J_i\) is the actual complementary annulus in \(C\) between \(T_i\) and \(T_{i+1}\) (indices modulo three). Let \(x_i\) be the geometric intersection minimum of the disk boundary with a core of \(J_i\). The two boundary circles of this actual \(J_i\) are isotopic in \(\partial A_C\), so each has the same simultaneous minimum \(x_i\). Thus the minimum count with the actual pair \(\partial T_i\) is \(x_{i-1}+x_i\), and the three equations
\[
                        x_{i-1}+x_i=2
\]
give \(x_1=x_2=x_3=1\). The boundary therefore genuinely spans each \(J_i\) once. A returning arc on any such annulus would be a removable annular bigon in simultaneous minimum. Likewise there are precisely two true spans of the old A annulus; each joins the two distinct old B lids.

Orient the transverse circle of U. Let \(\epsilon_i=+\) if one follows the actual fibres of \(T_i\) from bottom B lid to top in the increasing transverse direction, and \(-\) otherwise. This records only the order of the two named ends of the physical attachment; winding along a cuff does not change it. Along that circle \(J_i\) joins the terminal end of \(T_i\) to the initial end of \(T_{i+1}\). It joins **opposite** B lids exactly when \(\epsilon_i=\epsilon_{i+1}\): if the signs are both positive these ends are respectively top and bottom, and if both negative they are bottom and top; unequal signs give the same lid. Around any signed three-cycle the number of changes is even, hence the number of agreements is odd. The three actual \(J_i\) spans together make an odd number of lid switches. Adding the two old spans still gives an odd number, impossible for a closed curve whose remaining portions lie in the two genuine product lids.

Thus every actual A meridian has weight at least \(2\pi\). Apply the [verified weighted disk injection](R406-order-two-leaf-closure-by-weighted-disk-injection.md), §2, with the weights of §1: seam sums are exactly \(\pi\), all faces are the actual injective pieces, and there are no higher strata. This injects the actual nontrivial \(A_C\) group in the filled group, contradiction.
