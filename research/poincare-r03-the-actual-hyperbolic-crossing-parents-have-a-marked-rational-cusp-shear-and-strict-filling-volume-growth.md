# The actual hyperbolic crossing parents have a marked cusp shear register and strict filling-volume growth

Keep an actual \(M_{m,k,q_0}\) of [the intrinsic four-type crossing-parent theorem](poincare-r03-the-actual-hyperbolic-crossing-parents-have-an-intrinsic-cusp-marking-and-four-unoriented-types.md), with true crossing cusp basis \((\mu_C,\lambda_C)\) and \(q=q_0+2n\). For fixed \(m=1\), on any actual Euclidean horotorus the marked shear is exactly \(\langle\mu_C,\lambda_C\rangle/\|\lambda_C\|^2=q_0/2\); the even parent is rectangular in the actual marked basis, while the odd parent has genuine centered slope in that basis. For \(m=2\) the two opposite-label mirror parents have shear values adding to \(q_0\) and the same normalized longitude length, with no claim of a self-reflection or rectangular basis for either chiral parent. In every actual parent the volumes of the true \(J_{q_0+2n}\) knot exteriors are strictly increasing for all sufficiently large positive \(n\), with the marked asymptotics below.

## 1. True symmetry and its affine action at the crossing cusp

Any orientation-preserving self-homeomorphism of the actual parent preserves the real crossing cusp and its preferred longitude line by the intrinsic theorem. It acts on its reciprocal slopes by some \(n\mapsto\epsilon n+b\). After all sufficiently large true fillings of this fixed parent, it induces orientation-preserving maps of the actual knot exteriors. These extend over the true meridians in the known sphere and lift to the actual capped double covers as in that theorem. Exact long-slope rigidity gives \(q'=q\) and hence \(n'=n\) for every sufficiently large \(n\). This forces the affine map to be the identity on the entire reciprocal slope set. In particular its actual peripheral lattice matrix is \(\pm I\).

For the genuine mirrors between the prescribed augmented parents the same argument, now reversing orientation, gives \(q'=-q\), so \(n'=-n-q_0\). Accordingly the orientation-reversing map of their genuine crossing cusp lattices is, up to a simultaneous sign, exactly
\[
             \mu_C\longmapsto\mu_C'-q_0\lambda_C',
             \qquad \lambda_C\longmapsto-\lambda_C'.
\]
The equality holds on the genuine affine meridian-longitude marks, not merely in an unspecified cusp basis. Take the complete hyperbolic isometric representative by Mostow. Horotori in the source and target cusps can be chosen isometrically corresponding; their normalized Euclidean forms are then identified by the displayed actual lattice map. Put \(a=\|\lambda_C\|^2/\operatorname{Area}>0\) and \(x=\langle\mu_C,\lambda_C\rangle/\|\lambda_C\|^2\). The two mirrors therefore have \(a'=a\) and
\[
                            x+x'=q_0.
\]
For degree one the actual mirror is a self-map of its same parent, so \(x=q_0/2\); equivalently the real eigenline of the reflection is spanned by \(\mu_C-(q_0/2)\lambda_C\), perpendicular to the \(\lambda_C\)-direction. In degree two the two mirrors are distinct oriented chiral parents by the intrinsic theorem and this does not produce an orientation-reversing self-isometry.

The normalized quadratic form of the true reciprocal slope in either case is
\[
                Q(1,n)=a(n+x)^2+\frac1a .
\]
Indeed the area is the product of the real \(\lambda_C\) length and the perpendicular component of the actual \(\mu_C\) length; decompose \(\mu_C+n\lambda_C\) into these two orthogonal parts. For \(m=1\) this specializes to the exact formula \(Q(1,n)=a q^2/4+1/a\) in the true native reciprocal parameter.

## 2. Genuine one-cusp-at-a-time volume loss

Use the actual parent hyperbolicity and perform just the actual \(C\)-filling, leaving the genuine \(J\)-cusp complete. The hyperbolic filling recipients are the true \(J_{q_0+2n}\) knot exteriors, not the closed double branched covers. By [Neumann–Zagier, *Volumes of hyperbolic three-manifolds*, Theorem 1A and equation (2), printed pp.307–308](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=1), with the unfilled cusp kept complete,
\[
\begin{aligned}
 \operatorname{Vol}(M_{m,k,q_0})-\operatorname{Vol}(E(J_{q_0+2n}))
      &=\frac{\pi^2}{a(n+x)^2+1/a}+O(n^{-4}),\\
 \ell_{\rm core}(n)&=\frac{2\pi}{a(n+x)^2+1/a}+O(n^{-4}).
\end{aligned}
\]
Here \(\ell_{\rm core}(n)\) is the true geodesic length of the actual newly attached crossing-circle core in this long filling. The two formula errors are for the fixed parent. The marked denominator satisfies
\[
        Q(1,n)^{-1}-Q(1,n+1)^{-1}=\frac{2}{a n^3}+O(n^{-4}).
\]
Subtracting the two separate uniform order-four volume errors preserves order four, so the actual successive knot-exterior volume difference is \(2\pi^2/(a n^3)+O(n^{-4})>0\) for all sufficiently large positive \(n\). For the degree-one family the exact self-mirror gives equality between the volumes at \(n\) and \(-n-q_0\); this does not equate two successive large positive powers. The statement is geometric for the genuine filled knot exteriors and places no symmetry claim on an arbitrary cusp.
