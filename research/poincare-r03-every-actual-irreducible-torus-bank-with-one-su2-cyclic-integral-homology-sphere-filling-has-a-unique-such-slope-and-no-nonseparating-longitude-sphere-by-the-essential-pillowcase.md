# R839 — Portable actual SU(2)-cyclic cap uniqueness and nonseparating longitude-sphere exclusion by the essential pillowcase

This directly closes the former reducible-longitude exception of the actual private-bank compression-slope theorem. It is a proof using only two specific instanton results and their verified proof methods, both valid independently of Poincaré/geometrization for arbitrary closed homotopy spheres. It makes no assertion that a hypothetical simply connected cap is standard.

## 1. Actual hypotheses and conclusions

Let U be an actual compact connected orientable irreducible 3-manifold with a single incompressible torus boundary. Suppose a genuine primitive slope s fills U to an actual integral homology sphere Y with trivial SU(2) character variety (every SU(2) representation of its fundamental group is trivial). In particular Y may be an actual homotopy sphere, whether or not its standardness is known. The actual filler core is a genuine knot with exterior U. Ordinary knot-exterior homology in this real IHS gives H₁(U;Z)=Z, and let l be its genuine preferred longitude, the primitive kernel on the actual boundary. For any other IHS filling, the actual primitive ray is s+n l up to sign, with integer n≠0. The two claims are:

(A) The true l-fill U(l) contains no nonseparating embedded sphere, and hence no actual S²×S¹ summand.

(B) Every actual nonmeridional IHS filling U(s+n l) for n≠0 has an irreducible SU(2) representation of its fundamental group. Thus s is the unique SU(2)-cyclic IHS cap ray of this actual U. In particular every genuine closed simply connected cap has this same ray, even if the actual longitude fill is reducible.

## 2. Exact nonvanishing and exclusion of nonseparating spheres

Primary Tye Lidman, Juanita Pinzón-Caicedo and Raphael Zentner (LPCZ), Toroidal integer homology three-spheres have irreducible SU(2)-representations, J. Topology 16 (2023) 344–367, Theorem 1.3 printed p346, proof §2.1 pp349–350, author arXiv:2101.02621v1 https://arxiv.org/pdf/2101.02621 pp3,6–7. Also freshly reopened the published author-institution PDF via
 https://pure.mpg.de/pubman/item/item_3500413_4/component/file_3500414/Lidman-Pinzon-Caicedo-Zentner_Toroidal%20integer%20homology%20three%E2%80%90spheres%20have%20irreducible%20SU%20%282%29%E2%80%90representations.pdf .
Theorem 1.3 says: for a knot in a genuine integer homology sphere Y with irreducible boundary-incompressible exterior and I_*(Y)=0 (ordinary Floer instanton homology), the unique admissible ordinary instanton group I_*^w(Y₀) is nonzero. The exact proof is independent of any general closed geometrization. Indeed if the twisted zero group vanished, Floer's true surgery exact triangles on 1/n, 1/(n+1),0 show every ordinary I_*(Y_{1/n}) vanishes, starting at n=0 with the actual Y. Gordon's genuine (2,1)-cable surgery identification Y_{1/4}(J)=Y_1(J_{2,1}) gives vanishing at unit surgery on that real cable. Another ordinary triangle with actual Y gives vanishing of the cable's admissible zero group. But that cable zero cap is a genuine irreducible boundary-injective Seifert cable bank attached to actual irreducible boundary-injective U, hence the resulting closed manifold is irreducible with b₁=1. The pre-PC logical ingredients are Gordon's explicit cable cap and the gauge/sutured nonvanishing theorem KM10 on this actual irreducible manifold, contradicted by the computed vanishing. No recognition of an arbitrary SC 3-manifold enters these steps.

Our actual Y has no irreducible SU(2) representations, so the ordinary instanton chain group is zero (LPCZ Prop2.1(3), direct from the ordinary Floer definition). Apply the exact Th1.3 to the genuine filler core. We obtain
 \[
 I_*^w(U(l))\ne0,
 \]
 where w is the unique nonzero class in H²(U(l);Z/2), dual mod2 to the actual zero filling core.

If U(l) contained an embedded nonseparating sphere, it would have primitive generator homology class in H₂(U(l);Z)=Z by the real crossing-once dual-loop argument (ordinary homology of genuine zero surgery). Thus w evaluates nontrivially on that sphere. There cannot exist a flat SO(3) connection on the actual admissible bundle: its restriction to the simply connected sphere would be a trivial flat bundle, with vanishing second Stiefel–Whitney class there. With no flat connection, the ordinary admissible instanton group vanishes (take sufficiently small perturbation, or the standard critical-point definition/compactness). This contradicts the exact nonvanishing. This proves (A) without needing zero-surgery irreducibility or any arbitrary nullhomotopic unknot theorem.

## 3. Explicit essential loop and integer denominator degree

Use the same LPCZ primary Lemma3.1 printed pp352–353 and Theorem3.5 printed pp354–355 (arXiv pp10,12), both freshly checked in published version as well. They are the essential pillowcase construction, based on holonomy perturbations of ordinary admissible instanton homology and their finite graph/Alexander-duality argument. The proof of Th3.3 preceding Th3.5 uses precisely the nonzero ordinary I_*^w of the actual zero filler to force every path between the distinguished pillowcase points to intersect the genuine boundary image. It does not assume that the actual Y₀ is irreducible, nor apply general geometrization. The additional actual SU(2)-cyclic hypothesis gives the boundary character restrictions needed for Th3.5. We use only these specific results, NOT the paper's separate global application to geometrization of arbitrary closed manifolds.

Write the real eigenangle coordinates (α,β) of the two actual peripheral curves s,l, with representative matrices diag(e^{iα},e^{-iα}), diag(e^{iβ},e^{-iβ}). They commute because they are actual torus peripheral elements. The cut-open pillowcase is the ordinary cylinder
 \[
 C=[0,\pi]\times(\mathbb R/2\pi\mathbb Z).
 \]
 Every actual abelian representation of π₁U sends l to identity since H₁U=Z and l is its kernel. Thus the reducible part of the actual restriction image lies in the horizontal segment β=0, which is indeed the exact abelian segment. Theorem3.5 gives an actual topologically embedded closed curve γ in the true restriction image in C whose H₁(C;Z) class is nonzero. Lemma3.1 says the actual irreducible representation image stays away from a neighborhood of both α=0 and α=π. Hence near either end of C the total restriction image is contained in just the abelian segment β=0. An embedded circle cannot contain the endpoint of such a segment: in a neighborhood of the endpoint the image only has a one-sided interval, while a circle has two distinct local directions and an embedding cannot traverse the same interval twice. Consequently this actual γ lies in 0<α<π, including any portions on the abelian β=0 segment. The degree k of its β-coordinate map into R/2πZ is nonzero by its genuine H₁(C) class. No smooth representative or continuous lift of representations on γ is needed.

For every integer n≠0 consider the continuous circle-valued map on this actual γ given by
 \[
 (\alpha,\beta)\longmapsto \alpha+n\beta\pmod{2\pi}.
 \]
 Its degree is n k, because the α-coordinate has a single-valued real lift on this cylinder. Thus it is surjective. At a genuine point of γ where this map is zero we have 0<α<π and β≠0 mod2π (if β=0 the equation would force α=0 mod2π). This actual point belongs to the restriction image, so choose one actual corresponding SU(2) representation of π₁U. Its true peripheral relation s+n l maps to identity by the diagonal eigenangle equation. It therefore factors through the actual genuine filling U(s+n l). It is irreducible since l maps nontrivially, whereas an abelian SU(2) representation of U must send l to identity. Thus the filled group's representation is nontrivial and irreducible, independently of the sign of n. This proves (B).

Notice that the argument uses the actual embedded essential curve of LPCZ, not an unverified assertion that all knots with a nonzero ordinary zero group have an arbitrary desired peripheral representation, and not a classification of the filled manifold. In particular we never invoke Ni's general nullhomotopic Property R theorem whose b₁=0 proof uses full geometrization, nor later theorems dependent on that step.

## 4. Actual three-core private-bank consequence

Apply to the precise genuine U of
 [poincare-r03-the-actual-private-three-core-jsj-bank-is-a-rational-solid-torus-killed-in-both-marked-product-caps-and-has-two-real-simply-connected-closed-fillings.md](poincare-r03-the-actual-private-three-core-jsj-bank-is-a-rational-solid-torus-killed-in-both-marked-product-caps-and-has-two-real-simply-connected-closed-fillings.md).
Its actual two primitive compression rims s_C,s_K yield genuine simply connected caps (known S³ or actual Q); take s=s_C. Actual U is irreducible and boundary-injective since it is the genuine compact side of an incompressible JSJ torus in actual irreducible X. It follows that s_C=s_K as ACTUAL primitive slope rays, not merely that their homology-sphere targets are homeomorphic. Every other actual homology-sphere slope has nontrivial irreducible representation, and the actual l-cap has no nonseparating sphere, whether or not it is irreducible. Thus the previous conditional KM common-rim theorem is strengthened unconditionally for these supplied real private banks. Equal slopes do not automatically give a common disk or actual same-source page deletion; the outside compressors lie in different filled banks. The no-nonseparating-sphere statement will separately permit exact geometric sphere clearance through every private bank.
