# Six hyperbolic sites detect geometric dimension greater than two in CAT(0)

Take the vertices of a regular side-1 tetrahedron in curvature −1 hyperbolic three-space, and the two midpoints of opposite edges. No complete CAT(0) space of geometric dimension at most two realizes these six distances to entrywise absolute error at most 10⁻⁵. This is a metric statement about that host class, including branched two-dimensional CAT(0) spaces. It does not require planarity, and is not a spectral nonrealizability claim for the six-point table. It is distinct from the earlier obstruction to topologically planar hosts without imposing CAT(0).

Let the four vertices be v₁,…,v₄ and the two midpoint marks p,q lie on v₁v₂ and v₃v₄. Set C=cosh 1. Existence follows for example by taking Euclidean radial tetrahedral unit vectors of pairwise dot product −1/3 and setting their common hyperboloid spatial radius squared to 3(C−1)/4. In hyperboloid coordinates the midpoints are (v₁+v₂)/√(2+2C) and (v₃+v₄)/√(2+2C), so

    cosh d(p,q) = 2C/(1+C) > 6/5 > cosh(3/5).

The first strict bound uses C>3/2. For the second bound the even series gives cosh(3/5)≤1+(9/50)/(1−3/100)=115/97<6/5, since after the first nonconstant term each next ratio is at most 3/100.

Now suppose six labels lie in a complete CAT(0) host with error ε≤10⁻⁵. Denote by P,Q the actual midpoints of the corresponding opposite edges. For the attempted label p′, the CAT(0) midpoint inequality and the three target distances 1/2, 1/2, 1 give d(p′,P)²≤4ε. Indeed every relevant target distance is ≤1, each attempted distance ≤2, and the total absolute coefficient sum in the squared midpoint inequality is 5/4; thus the error is at most 15ε/4. The same applies to q′ and Q. Consequently

    d(P,Q) > 3/5 − ε − 4√ε > 7/12,

using √ε<1/300 for ε≤10⁻⁵. For any host point z the midpoint inequality on the two opposite edges, followed by the ordinary triangle inequality between P,Q, gives

    (1/4) Σ_i d(z,v_i′)²
         ≥ (1/8)[d(v₁′,v₂′)² + d(v₃′,v₄′)²] + d(P,Q)²/4
         > (1−ε)²/4 + 49/576.

This is a lower bound on the squared circumradius of the four attempted vertex labels, since their maximal squared distance to z bounds their mean; more precisely the bound with the fixed actual d(P,Q) can be taken before the strict estimate. By [Caprace–Lytchak, At infinity of finite-dimensional CAT(0) spaces, Theorem 1.3](https://perso.uclouvain.be/pierre-emmanuel.caprace/papers_pdf/FinitDimCAT0.pdf#page=2), geometric dimension at most two gives a circumradius squared at most one-third the squared diameter, here at most (1+ε)²/3. But

    (1−ε)²/4 + 49/576 − (1+ε)²/3 = (1−672ε−48ε²)/576 > 0.

This proves the floor, including approximate tables whose actual midpoint labels are not themselves on the corresponding segment. No pricing hypothesis or construction enters.