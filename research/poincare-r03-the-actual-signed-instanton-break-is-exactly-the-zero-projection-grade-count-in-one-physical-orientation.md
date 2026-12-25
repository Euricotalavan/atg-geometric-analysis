# The actual signed instanton break is exactly the zero-projection grade count in one physical orientation

Supply an actual oriented integral homology sphere Y of framed instanton rank one and an actual positive-genus knot K with irreducible compact exterior. Let a=2g(K)−1, and (ν,r) be the true signed pair of the [portable signed rational law](poincare-r03-the-actual-rank-one-instanton-surgery-ranks-have-one-signed-integral-break-and-an-exact-reciprocal-law.md), so dim I#(Y_{p/q}(K))=q r+|p−qν| for nonzero primitive p/q.

For each physical sign ε=±1, apply the [actual rank-one Li–Ye rational cone](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md) to the actual orientation in which its **negative** surgery coefficient −u/v represents the original ε u/v: namely the original oriented pair if ε=−1 and the real orientation reverse if ε=+1 (ranks unchanged under that reversal). Write S_ε for the sum of the actual middle bent homology dimensions in that orientation, c^ε_{u,v} for its actual unanchored path component count, and Z_ε for the number of genuine middle grades s with both projections π_s^−=π_s^+=0. The grades lie in the actual interval 1−g≤s≤g−1. Then the following exact identities hold:

    S_ε−a = r−εν,
    c^ε_{u,v} = max(0,v εν−u)  for every primitive u,v>0,
    Z_ε = max(0,εν),
    c^ε_{1,1} = max(0,εν−1).

In particular at most one of the two physically realized orientations can have any completely zero-projection middle grades. They determine the whole signed pair by

    ν = Z_+−Z_- = (S_-−S_+)/2,
    r = (S_++S_-)/2−a.

Thus the bent-grade counts themselves determine the actual full nonzero rational law; no scalar choices in the actual rational projection identifications or scan through nonintegral fan chambers is needed. This is a necessary identity for actual rank-one data, not a sufficiency/realization theorem for arbitrary formal sequences of grades.

## Proof

The true cone formula in the cited predecessor is dim I#(Y_{εu/v}(K))=u+v(S_ε−a)+2c^ε_{u,v}, where c^ε_{u,v}=0 for u≥va by its genuine large-slope calculation. Since |ν|≤a, the signed law equals u+v(r−εν) throughout this same actual genus-threshold ray. Taking for example the primitive u=a,v=1 and equating the two expressions proves S_ε−a=r−εν (at u=a the signed absolute value has nonnegative inner argument, including equality). Subtracting the cone expression without its gap count from the signed law at each u,v gives

    2c^ε_{u,v}=|u−v εν|−(u−v εν),

exactly the claimed component law. The equality also respects the actual empty-gap convention for u≥va.

Use now the [actual small-fraction duplicate-column law](poincare-r03-the-actual-rank-one-instanton-cone-has-an-exact-affine-rank-law-at-every-small-rational-slope.md), in that same physical orientation: for 0<u≤v it gives c^ε_{u,v}=u c^ε_{1,1}+(v−u)Z_ε. With the exact primitive samples (1,1),(1,2),

    Z_ε = c^ε_{1,2}−c^ε_{1,1}
        = max(0,2εν−1)−max(0,εν−1)
        = max(0,εν),

where the last equality uses integrality of εν: it is zero when εν≤0 and otherwise the difference of the two nonnegative displayed linear expressions, equal to εν. This comparison holds also at genus one with empty (1,1) gap. It supplies c^ε_{1,1} directly from the exact component law and gives ν,r by adding/subtracting the two physical identities. No assumption is made that the two actual oriented bent complexes admit simultaneous scalar normalizations or are abstractly identified.