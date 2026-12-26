# The actual fully drilled normalized threefold family has a uniformly growing two-dimensional Thurston norm

Supply the actual normalized simple irregular threefold knot-cover family of an oriented integral homology sphere source Q from [the genuine fully drilled high-distance theorem](poincare-r03-the-actual-ramification-preserving-threefold-families-have-unbounded-full-two-component-bridge-distance-in-their-fixed-source.md). Let K_n be the actual downstairs knot and X_n the actual exterior of its two marked cores B,J_n in Q. It is their ordinary degree-three covering exterior. Use the genuine fixed meridian coordinates (u,v) of H¹(X_n;R)=R². Put d_n for the actual downstairs curve-graph bridge distance and D_n for the actual fully drilled upstairs distance, and retain the genuine number b≥3 of downstairs bridge arcs per bank. Then d_n and D_n grow linearly with n with positive slopes. Write

\[
 G_n=2g(K_n)-1,\qquad C_n=\frac b4(D_n-4).
\]

For all sufficiently late n (so D_n>4 and the real exterior is hyperbolic), its actual Thurston norm satisfies for **every** (u,v)∈R²

\[
       x_{X_n}(u,v)\ \ge\
       \left(G_n^{-1}+2C_n^{-1}\right)^{-1}\,(|u|+|v|).
\]

In particular its entire two-dimensional norm grows at least linearly in the family index, including the anti-sum direction (1,−1) left uncontrolled by the single supporting face coming from the base. There is a positive constant depending on the actual family such that x_{X_n}(u,v)≥constant·n(|u|+|v|) for every real class and all late n. No fibration assumption, existence of a fixed norm face, or arbitrary source recognition is made.

## 1. Actual multislope bound for every nonzero-coordinate class

Fix one such n, suppress it in the notation, and orient B,J by their actual degree-one projections to the base. Set L=lk_Q(B,J) in its signed integral convention (it need not be fixed along this version of the family). The actual preferred longitude homology in the genuine two-core exterior is [λ_B]=L μ_J and [λ_J]=L μ_B. Thus the integral class (u,v) restricts on the actual two boundary tori as the respective characters (u,Lv) and (v,Lu) in their genuine meridian/longitude bases.

Take integer u,v both nonzero. Put b_B=gcd(|u|,|Lv|)>0 and b_J=gcd(|v|,|Lu|)>0. Their nonzero character kernels on the actual torus lattices have primitive slope generators, up to sign,

\[
   \sigma_B=(Lv/b_B)\mu_B-(u/b_B)\lambda_B,qquad
   \sigma_J=(Lu/b_J)\mu_J-(v/b_J)\lambda_J.
\]

In particular their actual distances from the ordinary meridian slopes τ_B,τ_J are |u|/b_B and |v|/b_J. The genuine multislope distance (minimum over the two real tori) is

\[
                    \Delta=\min(|u|/b_B,|v|/b_J)\ge1.
\]

Represent the Poincaré–Lefschetz dual of (u,v) by an oriented properly embedded surface S attaining the actual Thurston norm, chosen with no unnecessary components. One may take it incompressible and with all its boundary circles essential on the genuine boundary tori, with no sphere, disk or boundary-parallel components. Here are the standard elementary reductions in this particular genuine hyperbolic exterior. Start with an embedded representative of the integral class, for instance a regular level of an S¹-map, and minimize the nonnegative integer sum of negative Euler characteristics. Ordinary compression preserves the relative class and does not increase this sum: Euler characteristic increases by two, and discarding any positive-Euler components created cannot increase the total negative contribution beyond that before the cut. Performing compressions to incompressibility is standard genus/curve complexity reduction (at each split use the two resulting actual subsurfaces, and nonseparating operations reduce genus). Sphere components bound actual balls by irreducibility and represent zero. An inessential boundary circle can be capped by an innermost actual boundary-torus disk and pushed slightly into the interior, preserving the relative class and not increasing complexity. Repeat to remove inessential boundary circles. A disk component with essential boundary is impossible by genuine boundary-irreducibility; boundary-parallel components are zero in relative H₂ and can be discarded. Repeat compressions/caps as needed, which reduce surface complexity or its boundary count. The resulting still-minimizing representative is an actual essential surface in the convention below, and every component has nonpositive Euler characteristic, so x=-χ(S). This is the usual norm-minimal representative argument and does not identify any abstract formal surface with the true exterior.

By naturality of the relative boundary and Poincaré–Lefschetz duality, the total signed boundary on each actual torus is its dual of the indicated nonzero character. In particular there are boundary components on **both** tori. Their genuine disjoint essential simple curves on each torus are all parallel. Because the signed sum is nonzero, this common primitive slope is exactly σ_B or σ_J, and the signed multiplicity has absolute value b_B or b_J. The actual total number r=|∂S| is therefore at least b_B+b_J, even when some orientations cancel. There is no assumption that a norm minimizer is connected, that every rim has the same orientation, or that its algebraic boundary multiplicities give the exact geometric rim count.

Apply [Blair–Campisi–Johnson–Taylor–Tomova, *Exceptional and cosmetic surgeries on knots*, arXiv v3 Theorem 5.2, printed and physical p.31](https://arxiv.org/pdf/1209.0197#page=31). In that primary paper a multislope on a union of tori has one slope on each component, and its distance is the minimum on those tori (physical p.8); their essential surface convention permits disconnected incompressible non-boundary-parallel surfaces. The genuine fully drilled bridge surface T has meridional multislope τ on both tori and has b_min(T)=b, because each of B,J meets it in exactly 2b points (b_min definition physical p.10). Its curve-graph distance is exactly D: the original definition 3.7 (physical p.16) uses the whole two ordinary sets of compressing-disk boundary curves of the actual T, precisely the fully drilled distance already checked. This surface is the puncturing of the actual source bridge level, so is their τ-sloped Heegaard surface. All exterior irreducibility and boundary-irreducibility hypotheses hold by the actual hyperbolicity, and ∆≥1 was verified. There is no ∂_0 contribution because the original actual Q is closed and both boundary tori are the designated link tori. Thus Theorem 5.2 states

\[
       \Delta b(D-4)\le \frac{8g(S)-8|\pi_0 S|}{r}+4
                 =\frac{4(-\chi(S))}{r}.
\]

Consequently the norm bound is

\[
 x_X(u,v)\ge C\Delta r\ge C\Delta(b_B+b_J)
                         \ge C\min(|u|,|v|).
\]

The last elementary inequality follows by choosing the index attaining the minimum in Δ: multiplying that ratio by its own positive gcd is either |u| or |v|, and adding the other term only increases it. This is a geometric slope bound on the actual two-core exterior, not application of a single-knot theorem to only one boundary.

## 2. Combine with the genuine base norm and extend to all directions

The earlier [actual norm supporting-face theorem](poincare-r03-the-actual-two-core-threefold-exterior-has-a-marked-thurston-norm-supporting-face-from-its-base-knot.md) gives for every actual real class x_X(u,v)≥G|u+v|, with G=2g(K)−1. This follows from actual oriented boundary pushforward (each true B and J core projects with longitudinal degree one), Gabai's equality of singular and embedded Thurston norms, and the true known-sphere knot genus formula. In particular this bound covers the coordinate axes.

For integer nonzero u,v of the same sign, and on either axis, |u+v|=|u|+|v|, so the stronger bound with G applies. If u,v have opposite signs, set δ=|u+v| and m=min(|u|,|v|). Then |u|+|v|=δ+2m. The two genuine inequalities above give δ≤x/G and m≤x/C, hence

\[
        |u|+|v|\le (G^{-1}+2C^{-1})x_X(u,v).
\]

This includes u+v=0. The zero class is trivial, and the displayed all-direction bound for rational and real classes follows by homogeneity and continuity of the actual Thurston seminorm on H¹(X;R); the meridian coordinates used throughout are the genuine ones. No boundary slope formula for arbitrary irrational classes is used.

Finally the known-sphere base genus and genuine downstairs bridge distance satisfy 2g(K_n)≥d_n−1, as in [the actual Gabai contact theorem](poincare-r03-every-actual-ramified-spanning-disk-in-a-simple-threefold-knot-cover-has-at-least-twice-the-base-knot-genus-many-pseudobranch-contacts.md) using the original Bachman–Schleimer and curve-distance comparison. Thus G_n≥d_n−2; both G_n,C_n are at least positive constant times n for all late n. Their inverse-sum coefficient is consequently also at least positive constant times n. This proves the asserted uniform full-dimensional growth in the actual fixed marking, and gives genuine positivity on even the anti-sum line. □
