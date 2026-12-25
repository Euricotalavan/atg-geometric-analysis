# A collapsing actual Seifert leaf passes a primitive polynomial meridian with controlled handedness

Keep an actual compact orientable Seifert piece with a specified torus boundary \(T_0\) which is not yet filled. Supply a family of actual fillings on every other boundary, carried by primitive integral polynomial vectors in fixed genuine integral torus bases at integer parameters \(t\). Assume that the genuine fibration extends across all these fillings for all sufficiently large integers, and that its resulting base is a disk with at most one exceptional fibre. Thus the actual filled piece is a fibred solid torus and \(T_0\) has a genuine meridian. This includes the actual collapsing pieces of the [fixed-link JSJ first-leaf theorem](poincare-r03-persistent-finite-restoration-on-a-fixed-level-link-twist-ray-requires-a-true-seifert-solid-torus-leaf.md). No recognition from homology alone is used.

That true meridian is a primitive integral polynomial vector in a genuine section/fibre basis on \(T_0\). For affine inputs its degree is at most two. Moreover if at least one input slope varies and all varying input slopes have the same strict sign of oriented slope variation, the meridian on \(T_0\) has the opposite variation sign. After carrying it across an actual oriented gluing, it therefore has the **same** variation sign as the inputs, and is not stationary. This is a marked propagation rule for a piece already known to collapse, not a test that an arbitrary filling collapses.

## 1. True sections and the actual primitive meridian

The old base is planar, since all we did to get the disk base was cap its other boundary circles. Remove small disks around the actual old cone points, leaving a genuine oriented planar base with boundary. The nonsingular orientable circle bundle over this surface has a section: such a surface retracts to a graph, so the oriented bundle is trivial. Choose this section on the actual nonsingular piece. Denote by \(s_0,s_i\) the genuine section slopes along the surviving boundary and the filled old exterior boundaries, and by \(x_j\) its true section circles around the omitted old cone neighborhoods. Orient them by the corresponding boundary directions of the punctured base. Choose the regular fibre \(f\) so the chosen base orientation followed by \(f\) is the piece orientation. Then on every true torus the ordered section/fibre basis is positive for the outward boundary orientation. The boundary relation of the actual section is
\[
                       s_0+\sum_i s_i+\sum_j x_j=0
\]
in the homology before capping. This equality simply follows by viewing the genuine oriented section as a relative chain. Using a different section changes all these coordinates by an actual integral basis change; none is chosen independently from an unmarked filling.

By a fixed change to these indicated bases, write the true variable input on the \(i\)-th torus as \(A_i(t)s_i+B_i(t)f\), with integral polynomials \(A_i,B_i\). The nonzero actual fibre distances for all late integers imply polynomial \(A_i\) is not zero; orient that slope so \(A_i(t)>0\) after a common threshold. Then \(A_i\) is the actual cone multiplicity (one denotes a regular fibre). For each already present genuine exceptional fibre let \(\alpha_j x_j+\beta_j f\) be its own oriented solid-torus meridian when the actual omitted neighborhood is replaced, with \(\alpha_j>1\) and \(\gcd(\alpha_j,\beta_j)=1\). These are the true local filling coordinates, not abstract normalized surgery choices.

Put
\[
 d(t)=\prod_i A_i(t)\prod_j\alpha_j,\qquad
 B(t)=\sum_i\frac{B_i(t)}{A_i(t)}+
                 \sum_j\frac{\beta_j}{\alpha_j}.
\]
The true eventual filled vertex has at most one exceptional fibre, so at most one factor of \(d(t)\) can be nonunit. This choice is eventually stable because each positive polynomial is constant or tends to infinity. The actual meridian on \(T_0\) is
\[
                              d(t)s_0-d(t)B(t)f.                 
\]
Indeed the actual filled relations \(A_i s_i+B_i f=0\), \(\alpha_j x_j+\beta_j f=0\) and the section boundary relation annihilate exactly this vector in the filled solid torus. It is integral as a polynomial vector because \(d\) is the whole product of denominators. It is primitive at each late integer: if \(d=1\) this is immediate; if there is one nonunit denominator \(d\), the coefficient \(dB\) is congruent modulo \(d\) to its own numerator, coprime to \(d\) by primitivity of that actual filling or old cone. In the genuine solid torus the only primitive kernel slope is the actual meridian, proving the claim. With affine initial vectors, all unit \(A_i\)'s are constant, while the lone possible nonunit denominator is affine or constant. Its product with any of the remaining affine numerators gives degree at most two.

## 2. Orientation under actual gluing

For an actual varying slope \(u(t)\) on an oriented torus, measure its variation sign by \(\det(u(t),u'(t))\) in an oriented basis. Reversing the representative of the unoriented slope changes both factors' signs and leaves this determinant unchanged. Fixed changes of positive basis preserve its sign, and an actual orientation-reversing boundary identification reverses it.

In the positive section/fibre basis on an input, the determinant is
\[
 A_i B_i'-B_i A_i'=A_i^2(B_i/A_i)'.
\]
For the actual meridian on \(T_0\) just obtained, the determinant is
\[
       \det\bigl((d,-dB),(d',(-dB)')\bigr)
                               =-d^2 B'
                               =-d^2\sum_i(B_i/A_i)' .
\]
The old fixed cones contribute no derivative. Thus if all varying inputs have one strict sign for sufficiently large real \(t\), and at least one varies, the outgoing actual meridian has the opposite strict sign on \(T_0\). Under the actual gluing to its neighboring oriented piece it has the original strict sign. It is consequently a nonconstant polynomial vector there, with no actual stationary exceptional-slope assumption needed to pass this one moving slope. The fixed-basis map on the adjacent boundary is its true integral unimodular gluing map; it preserves both polynomial form and primitivity. This does not decide whether the adjacent piece itself collapses.