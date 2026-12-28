# The actual invariant least-area primary-contact sphere has a strict stability area lower bound and a degree-uniform upper bound

**R669.** Supply the actual invariant embedded ordinary least-area representative \(F\subset W_a\) and its genuinely marked quotient sphere \(S^\ast=F/A_a\) of @05:03:43.340329Z, \(a\ge3\), with \(b=2m\ge4\) actual singleton cone marks, all order \(2a\), and no ramified contacts. In its actual lifted hyperbolic metric the quotient has the induced intrinsic Riemannian orbifold metric. Write
\[
                              c_a=b\bigl(1-\tfrac1{2a}\bigr)-2>0.
\]
Then its intrinsic area is bounded by
\[
                  \boxed{\qquad \pi c_a<\operatorname{Area}(S^\ast)
                                    \le2\pi c_a.\qquad}
\tag{1}
\]
In particular the right side is strictly less than \(2\pi(b-2)\), uniformly in \(a\) on any supplied actual family with the same original \(b\). The upper equality in (1) holds exactly when the actual upstairs least-area representative is totally geodesic. There is no equality case at the lower endpoint. This is an intrinsic area and stability bound on the actual constructed marked sphere, **not** the minimization of area over arbitrary known-ball representatives, not a statement that its underlying side is a known ball containing the actual ramified disk, and not a decrease of the integer contact minimum. No limiting surface as \(a\to\infty\) is asserted.

## 1. Exact ordinary parallel variation and Gauss–Bonnet

The least-area immersion already proved embedded is a smooth two-sided ordinary minimal surface in the genuine closed constant-curvature \(-1\) manifold \(W_a\), since a smooth variation of it is still in its ordinary homotopy class. Let its two principal curvatures at \(x\) be \(k(x),-k(x)\), with \(k^2\) smooth (even where the eigenline is not chosen). Write
\[
                       A=\operatorname{Area}(F),\qquad
                       I=\int_F k^2\,dA .
\]
Its intrinsic Gaussian curvature is \(K_F=-1-k^2\) by the Gauss equation. Hence ordinary Gauss–Bonnet gives the exact equality
\[
                              -2\pi\chi(F)=A+I .
\tag{2}
\]

We obtain the stability inequality directly, so no separate regularity or equivariant variation assumption is needed. Because \(F\) is genuinely compact embedded and two-sided with its global unit normal, for all sufficiently small real \(t\) its actual normal parallel \(F_t\) is an embedded surface in the same ordinary homotopy class. The Jacobi fields along each unit-speed normal geodesic, with initial vectors the two principal eigenvectors, solve \(J''-J=0\) in curvature \(-1\). Their initial derivatives are the corresponding signed shape-operator eigenvalues; up to the choice of normal convention this gives the two normal-parallel stretch factors \(\cosh t+k\sinh t,\ \cosh t-k\sinh t\). They are both positive for sufficiently small uniform \(t\). Their product is the actual area-element factor
\[
                   \cosh^2t-k^2\sinh^2t=1+(1-k^2)\sinh^2 t.
\]
Thus
\[
                           \operatorname{Area}(F_t)=A+(A-I)\sinh^2t .
\tag{3}
\]
The actual \(F\) minimizes area in its ordinary homotopy class among all maps, in particular these actual parallel embeddings, so (3) gives \(I\le A\). Since \(I\ge0\), (2) yields
\[
                            -\pi\chi(F)\le A\le -2\pi\chi(F).
\tag{4}
\]
The right equality is equivalent to \(I=0\), namely \(k=0\) everywhere by smoothness, exactly total geodesy.

## 2. The left inequality is strict for an actual least-area surface

If \(I=A\), equation (3) gives constant area \(A\) for every sufficiently small \(t\). Then each \(F_t\) is a genuine least-area map in that same homotopy class and is minimal. The vanishing mean curvature for these actual parallels forces \(k(x)^2=1\) at every point of the original \(F\). Indeed the local normal-parallel area multiplier above, differentiated in \(t\), has derivative \(2(1-k(x)^2)\sinh t\cosh t\); the logarithmic derivative of area density under unit normal variation is the trace of the shape operator up to sign, by the ordinary first variation formula. At any sufficiently small nonzero \(t\), the trace is zero for the genuinely minimal \(F_t\), and the multiplier is positive, so this derivative is zero **pointwise**. Thus \(k^2=1\) everywhere.

This is impossible already locally for a smooth minimal surface in constant curvature \(-1\). On a local principal orthonormal frame \(e_1,e_2\) the shape operator would have distinct constant eigenvalues \(1,-1\). Let its connection form be \(\omega\), with \(\nabla_X e_1=\omega(X)e_2,\ \nabla_X e_2=-\omega(X)e_1\). The Codazzi equation in a constant-curvature ambient manifold yields
\[
        (\nabla_{e_1}\mathcal A)e_2=2\omega(e_1)e_1,\qquad
        (\nabla_{e_2}\mathcal A)e_1=2\omega(e_2)e_2,
\]
where \(\mathcal A\) is the shape operator. Their equality implies both real coefficients vanish. Since the two frame vectors span, \(\omega=0\) on that patch; the tangent frame is parallel and its intrinsic curvature is zero. On the other hand the Gauss equation would give \(K_F=-1-1=-2\). This contradiction proves \(I<A\). (If using the opposite sign convention for \(\mathcal A\), both Codazzi expressions change sign and the same conclusion holds.) The left inequality in (4) is therefore strict.

## 3. The genuine orbifold quotient area

The actual \(C_{2a}\) finite quotient action preserves the intrinsic induced metric on \(F\). Its actual quotient is the embedded marked sphere of the preceding theorem, with every singleton isotropy of order \(2a\) and no ramified contacts. Away from its finite fixed points the genuine map \(F\to S^\ast\) is the ordinary local isometry of degree \(2a\); fixed points have area zero. Thus the intrinsic area satisfies
\[
                       \operatorname{Area}(S^\ast)=A/(2a).
\]
Its actual Euler characteristic registration, checked by the same genuine branched restriction, is
\[
                   -\chi(F)/(2a)=b(1-1/(2a))-2=c_a.
\]
Dividing the strict version of (4) and its upper equality condition proves (1). This conclusion makes no equating of the new genuine least-area sphere's underlying known-ball status with that of the original supplied primary minimum, and no claim about a uniform higher-layer Heegaard rate. \(\square\)
