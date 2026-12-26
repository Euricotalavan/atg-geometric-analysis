# Actual unmarked-identity threefold level moves have an exact ramified and pseudobranch total-track divisibility law

## 1. Marked statement

Fix the actual connected simple threefold restriction p:Σ_g→S² of a genuine bridge presentation, g≥2. Let P be the n=2g+4 actual branch marks below, R the n actual degree-two preimage marks upstairs and J the n actual degree-one pseudobranch marks upstairs. Let f be a pure liftable downstairs mapping class and h its unique actual lift, which is stipulated to be isotopic to the identity on the unmarked Σ_g. The lift fixes R and J pointwise because f fixes P and the two local degrees differ. Choose an unmarked isotopy h_t from id to h. For a mark x fixed by h, the path t↦h_t(x) is a based loop; orient it by increasing t. Let r and j in H1(Σ_g;Z) be the sums of the homology classes of these actual loops for R and J, respectively. These sums are independent of the unmarked isotopy.

**Theorem.** For a uniquely determined integral class c∈H1(Σ_g;Z), the actual total track classes satisfy
```
                 r = 2c,     j = 2g c .
```
In particular j=g r, the total ramified track is divisible by 2, and the total pseudobranch track is divisible by 2g. This gives an explicit fixed-level obstruction in addition to the prior pseudobranch lift-injectivity and infinite-index statements. For instance the class that pushes only one actual R mark (respectively only one actual J mark) around a nonseparating simple loop cannot occur as the actual ramified-marked (respectively pseudobranch-marked) lift of any such pure f with unmarked-identity lift: its true total track is primitive and nonzero.

## 2. Genuine mapping-torus branched cover and the two integral identities

Represent f by a smooth map that is the identity on small disjoint disks about its fixed marks (isotope a local oriented disk chart about each fixed mark, then extend the finitely many disjoint local isotopies; this is also the usual capping construction of a pure punctured mapping class). Its unique lift is smooth: near an actual degree-one mark it is the identity, and in the degree-two branching chart it is either z↦z or z↦−z. The actual level lift homomorphism and uniqueness were established in [poincare-r03-the-actual-pseudobranch-marked-threefold-heegaard-level-has-an-injective-lift-map-and-an-isometric-teichmuller-embedding.md](poincare-r03-the-actual-pseudobranch-marked-threefold-heegaard-level-has-an-injective-lift-map-and-an-isometric-teichmuller-embedding.md).

Form the actual mapping tori using the convention (x,1)∼(h(x),0) upstairs and (y,1)∼(f(y),0) downstairs. The equality p h=f p defines a genuine fibrewise simple branched covering F between the resulting oriented three-manifolds M_h→M_f. The downstairs n marks give section circles P*, each with one actual degree-two section above it in R* and one actual degree-one section above it in J*. All section circles receive the positive base-circle orientation.

For an integral class α dual to the union of the section circles P*, the normal Thom class pulls back with multiplicity the actual normal disk degree, exactly two at R* and one at J*. Equivalently use small disk charts p(z)=z² and p(z)=z and the degree of their maps on oriented local normal disks. Hence in H²(M_h;Z),
```
             PD(2[R*]+[J*]) = F* PD([P*]).
```
Here brackets denote the whole oriented union of circles and PD is integral Poincaré duality.

There is a second identity from the actual differential along fibres. To justify it smoothly, choose a compatible complex structure downstairs on the sphere, and a smooth path of complex structures from it to its pullback under f, constant near the actual marked disks and stationary near the endpoints of the path. Such a path is obtained, for instance, from a convex interpolation between positive definite metrics identical near those disks; oriented conformal structures follow. The path is compatible with the chosen mapping-torus gluing. Pull these structures to the actual covering fibres; the fixed branching charts extend them smoothly at R. The equation p h=f p makes the pulled-back structures compatible with the upstairs gluing as well. Thus both actual vertical tangent bundles are complex line bundles, and the fibrewise derivative d^vF is a section of the complex line bundle Hom_C(T^v M_h,F* T^v M_f). On each fibre it is nonzero off R and has a simple zero at every ramified mark by the actual degree-two chart, with positive complex orientation on the transverse disk. Its total zero locus is exactly R*, with the section-circle orientation. The Euler class of this complex line is dual to this simple zero set by the local Thom class, and is the difference of the two first Chern classes (additivity for complex line bundles). Hence
```
             PD([R*]) = F* e(T^v M_f) − e(T^v M_h).
```
This is the integral Euler relation for the actual simple branched mapping-torus cover; no nonintegral divisor coefficients or abstract branched cover are substituted.

## 3. Extract the horizontal integral classes

Unmarked, f is isotopic to the identity on S², while h is isotopic to the identity by hypothesis. An isotopy h_t trivializes M_h as Σ_g×S¹ by (x,t)↦(h_t(x),t), similarly for the sphere isotopy. These are genuine fibre-preserving orientation-preserving identifications. Under them each section circle over a fixed mark has Künneth component equal to one positive base circle plus the actual horizontal track defined above. Since H1(S²;Z)=0, the n positive downstairs section circles have PD equal to n A, where A∈H²(S²×S¹;Z) is pulled back from the positive sphere generator. The downstairs vertical Euler class is 2A. Upstairs denote the corresponding surface generator by B∈H²(Σ_g×S¹;Z). The actual vertical tangent under the product identification is the pullback of TΣ_g; thus its Euler class is (2−2g)B, with no mixed component. The restriction of F to a fibre has degree three, so write uniquely
```
F*A = 3B + x,  x∈H¹(Σ_g;Z)⊗H¹(S¹;Z).
```
Let I:H1(Σ_g;Z)→H¹(Σ_g;Z)⊗H¹(S¹;Z) be the isomorphism taking a horizontal 1-cycle to its integral PD in this oriented product. This fixes the same geometric orientation convention for R and J. In particular PD([R*])=nB+I(r) and PD([J*])=nB+I(j). Substitute into the two identities. The coefficient of B in the Euler identity is 6−(2−2g)=n, as required. Comparing mixed terms yields
```
I(r)=2x,                 2I(r)+I(j)=n x.
```
Therefore I(j)=(n−4)x=2g x, and c=I^{-1}(x) is an integral class. Integral surface homology is torsion-free, so c is uniquely determined by r (and by j).

Finally the track classes do not depend on the choice of isotopy. Two isotopies with the same endpoints differ by a loop of unmarked homeomorphisms based at the identity. For any x, the evaluation track of such a loop represents a central element of π1(Σ_g,x): tracing any based surface loop through the loop of homeomorphisms supplies the homotopy square proving commutation. The closed genus g≥2 surface group has trivial centre, so this evaluation track is null-homotopic. Isotopies fixing the relevant marks during a change of representative contribute constant tracks for those marks; thus the sums are also invariants of the indicated marked lift classes, with the chosen unmarked identity class. A lone nonseparating push has primitive nonzero homology, contrary to the respective divisibility by 2 or 2g.

This constrains actual pure branch moves on a fixed simple threefold level with unmarked-identity lift. It places no direct restriction on changing the actual cover, permitting different bridge presentations, changing the level by stabilization, or arbitrary ambient isotopies and HMT normalization moves in the 3-manifold.
