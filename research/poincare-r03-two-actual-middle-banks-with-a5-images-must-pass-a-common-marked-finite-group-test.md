# Two actual middle banks with A5 images must pass a common marked finite-group test

Keep a genuine marked Heegaard splitting of an original integral homology sphere \(M\), with its actual old closed level \(\Sigma\). Let \(C,C'\) be two genuine auxiliary handlebodies marked on that **same actual** \(\Sigma\), and assume that each of their individual original middle quotients has an epimorphism onto \(A_5\). If the original fundamental group is finite, the actual auxiliary gluing \(C\cup_\Sigma(-C')\) must also have an epimorphism onto \(A_5\); the maps from the two individual quotients come from one original kernel. In addition, the unique actual binary lifts from the two charts must give the same central sign on every shared true meridian. Either test rules out finite original group if it fails.

In genus two with a supplied common actual nonseparating meridian, let \(p\ge0\) be the distance between the two **actual capped complementary meridians** on the compressed old torus. If \(p>0\) and \(\gcd(p,30)=1\), the common auxiliary test fails, so the original group is infinite. This is a criterion on two supplied actual marked charts, not a statement that either pair of charts necessarily exists.

## 1. Compare the two actual kernels before any cap

Use \(\Gamma=\pi_1(\Sigma)\), \(G=\pi_1(M)\), and the true kernels \(K_C,K_{C'}\) of the two level-to-handlebody group maps. Write \(N,N'\) for their images in \(G\). All these images are normal since \(\Gamma\to G\) is onto. The two supplied epimorphisms of \(G/N\) and \(G/N'\) give epimorphisms \(\rho,\rho':G\to A_5\).

If \(G\) is finite, the [pre-geometrization integral homology sphere group dichotomy](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md) forces \(G\) to be the binary icosahedral group, since it has a nontrivial quotient. Each epimorphism onto \(A_5\) has the same order-two kernel, the center of \(G\). Hence both projective representations kill \(NN'\). The genuine van Kampen quotient
\[
                 \Gamma/(K_CK_{C'})=\pi_1(C\cup_\Sigma(-C'))
\]
is formed on the old named level, with no rematching of the curves. It surjects onto \(G/(NN')\), so the common projective representation yields the required epimorphism of the actual auxiliary. If two chosen charts already give projective orders differing on one named old loop, their maps cannot differ only by an automorphism of \(A_5\), which is another way for the finite original hypothesis to fail.

The [true unique binary lifts](poincare-r03-actual-a5-middle-representations-have-a-unique-binary-lift-and-a-marked-arm-parity-register.md) from the original group are epimorphisms onto \(2I\). If \(G\) is finite they are isomorphisms by its order \(120\), so they both carry the same central element of \(G\) to the nontrivial binary sign. In particular every shared actual \(C,C'\) disk rim gives the same central sign in their two marked arm registers, regardless of any choices of lifts or based access. This comparison is distinct from requiring that either binary lift factors through its own middle quotient.

## 2. The genuine one-meridian genus-two comparison

Let \(u\) be the common true nonseparating meridian. Glue its actual two disks to form a real two-sided sphere in \(C\cup_\Sigma(-C')\). Cutting each genus-two handlebody on its own disk gives a connected solid torus, and the compressed old level outside the two actual scars remains connected. Thus the sphere is nonseparating. Capping the two boundary spheres after cutting gives precisely the genus-one gluing of the two true solid tori along that compressed old torus, in the induced cap markings. Conversely restoring the actual nonseparating sphere adds an \(S^1\times S^2\) summand. The resulting group is
\[
        \mathbb Z*C_p,\quad p=\Delta(\text{two true capped meridians}),
\]
where \(C_0=\mathbb Z\) and \(C_1=1\). This also follows directly by the literal sphere free-product formula and the solid-torus meridian slope calculation; no recognition of the original manifold is needed.

For \(p>0\) this auxiliary group has an epimorphism onto \(A_5\) if and only if \(p\) is divisible by at least one of \(2,3,5\). If none divides \(p\), the cyclic factor must map trivially and the image is cyclic. Conversely \((12)(34)\) and \((135)\) generate \(A_5\): they have respective orders two and three, their product is a five-cycle, and a subgroup whose order is divisible by \(2,3,5\) is all of \(A_5\) by simplicity. Either of those generators, or their product of order five, has a single complementary generator. This supplies the requisite epimorphism when the corresponding order divides \(p\), and when \(p=0\) the two free generators suffice. This is an exact test for the common auxiliary to have an \(A_5\) epimorphism, not a sufficient criterion for finite original group.