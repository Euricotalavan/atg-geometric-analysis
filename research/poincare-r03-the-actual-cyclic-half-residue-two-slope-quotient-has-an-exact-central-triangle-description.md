# At the actual cyclic half-residue the two-slope quotient has an exact central triangle description

Keep the actual cyclic opposite \(G=C_N\) and actual marked length-four two-slope quotient of the [four-plate theorem](poincare-r03-the-actual-opposite-lid-common-two-slope-quotient-is-one-marked-length-four-relator-product.md), with its original actual integral homology sphere and true \(C_p\) generator \(A\). Assume \(N>1\) and \(2s\equiv1\bmod N\) in that real cyclic normalization \(b=B^{1-s},d=B^s\). Thus \(N\) is odd, and both actual plate entries literally equal the same cyclic generator \(C=B^s\), with \(B=C^2\). Put \(r=\gcd(p,q+1)\).

Then the genuine quotient \(\Omega_\rho\) is trivial if \(r=1\). If \(r>1\) and \(\{r,N\}\ne\{3,5\}\), it is an exact central extension of the infinite triangle \(\Delta(r,N,2)\) with central kernel of order \(p/r\), and both actual \(C_p,C_N\) factors inject. The original group in this branch is infinite. Finally if \(\{r,N\}=\{3,5\}\), the actual quotient is exactly \(A_5\), unconditionally. This is complementary to the [abstract negative-one-foot result](poincare-r03-the-actual-exceptional-opposite-lid-quotient-with-cyclic-opposite-is-an-exact-central-triangle-extension.md) because \(q\) here need not equal \(p-1\); the actual restriction is instead on the other two plate entries.

## 1. Exact marked change of letters and central exponent lattice

The real presentation is
\[
             \langle A,C \mid A^p=C^N=1,\; A^q C A^{-1} C=1\rangle.
\]
Indeed the actual left and right entries are \(C\) itself, not one \(C^{-1}\). Let \(D=A^{-1}\) and \(e=q+1\). Multiplying the real relation gives precisely \((DC)^2=D^e\). Put \(z=D^e=(DC)^2\); it is central since it commutes with \(D\) and \(DC\), which generate the quotient. Conversely adjoining \(z\) with these equations and its consequently valid centrality adds no new restriction.

Choose integers \(u,v\) with \(ue+vp=r\). Before any further relations, the two commuting \(D,z\) exponent rows are \((e,-1),(p,0)\). Apply the integral row matrix with rows \((u,v),(-p/r,e/r)\): its determinant is \(1\), and its new rows are \((r,-u),(0,p/r)\). Thus the exact signed presentation is
\[
             Q=\langle D,C,z\mid z\text{ central},\
             D^r=z^u,\ C^N=1,\ (DC)^2=z,\ z^{p/r}=1\rangle .
\]
The quotient by \(\langle z\rangle\) is exactly the triangle \(\Delta(r,N,2)\). When \(r=1\) this triangle is trivial because \(N\) is odd, so \(Q\) is cyclic and hence trivial by perfection (it is still a quotient of the genuine IHS group).

## 2. Exact kernel order, and the unconditional spherical case

For \(r>1\), the odd coprime \(r,N\) make this triangle hyperbolic unless \(\{r,N\}=\{3,5\}\), the usual spherical \(A_5\) case; see [Bridson–Conder–Reid, §8, physical p. 18](https://people.maths.ox.ac.uk/bridson/papers/BCR/BCR2013.pdf#page=18). In the hyperbolic case use the real central circle-lift extension constructed in [the negative-one-foot proof, §2](poincare-r03-the-actual-exceptional-opposite-lid-quotient-with-cyclic-opposite-is-an-exact-central-triangle-extension.md#2-the-full-central-order-in-the-hyperbolic-case): lift the genuine faithful triangle circle action to maps of the line, then push out integer translations to real central shifts. Choose lifts of the marked triangle \(D,C\), whose \(r\)-th, \(N\)-th and product-square powers are central shifts \(k_D,k_C,k_L\in\mathbb Z\), with \(k_L\) odd since the product downstairs is the elliptic half-turn. Add real shifts \(t_D,t_C\) to these lifts and use the shift \(t_z\) for \(z\). The exact required equations are
\[
 t_D=(u t_z-k_D)/r,\qquad t_C=-k_C/N,\qquad
 (1-2u/r)t_z=k_L-2k_D/r-2k_C/N .
\]
The denominator is nonzero because \(r\) is odd, and multiplying the right side by \(rN\) gives an odd integer. Thus \(t_z\ne0\). Quotienting the real center by \((p/r)t_z\mathbb Z\) gives an image of the exact presentation with \(z\) of order \(p/r\), proving the full central order in the actual \(Q\). The faithful non-elementary triangle has trivial center, so this is the full center of \(Q\).

The genuine \(D=A^{-1}\) projects to order \(r\). If its order in \(Q\) is \(d\mid p\), then \(r\mid d\) and \(\gcd(d,e)=r\); hence the exact order of \(z=D^e\) is \(d/r=p/r\), giving \(d=p\). The genuine \(C\), and hence \(B=C^2\) since \(N\) is odd, projects to order \(N\) and satisfies the \(N\)-th power relation, so the two marked factors both survive exactly. The infinite triangle quotient gives the original infinitude in this branch.

In the spherical case \(Q\) is a perfect central extension of \(A_5\) with kernel of odd order dividing \(p/r\). The classical universal central extension \(2I\to A_5\) has kernel of order \(2\) [Weibel, Example 6.9.1, physical p. 40](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf#page=40). Its map to \(Q\) is surjective because its image together with the central kernel generates \(Q\), so its image contains every commutator. Thus the kernel of \(Q\to A_5\) has order dividing \(2\) as well, and is trivial. This proves \(Q=A_5\) without any finite-original or lens recognition inference. In particular the \(r=1\) conclusion refers only to the genuine double-slope quotient, not to the full original group.
