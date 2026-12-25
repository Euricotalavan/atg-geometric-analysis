# The actual rank-one rational instanton rank function is linear on a finite exact slope fan

Let \(Y\) be an actual oriented integral homology sphere with \(\dim_{\mathbb C}I^\#(Y)=1\), and \(K\subset Y\) an actual positive-genus knot with irreducible compact exterior. Fix one genuine Li--Ye surgery sign. Write \(g=g(K)\), \(a=2g-1\), and \(S=\sum_{-g<i<g}\dim H(A_i)\) for the actual signed middle bent terms. For every primitive pair of positive integers \(u,v\), put
\[
                              R(u,v)=\dim I^\#(Y_{-u/v}(K)).
\]
There is a finite rational subdivision of the actual positive ratio range \(u/v>0\) such that \(R(u,v)\) is the restriction, on primitive pairs, of a continuous homogeneous piecewise-linear function of \((u,v)\), with integral linear forms on its pieces.

Concretely, inside \(1\le u/v\le a\) one may take as walls all reduced fractions \(j/k\) with \(1\le k\le j\le a\). Some walls can be redundant. On the smaller slope region \(0<u/v\le1\) the [actual small rational affine law](poincare-r03-the-actual-rank-one-instanton-cone-has-an-exact-affine-rank-law-at-every-small-rational-slope.md) supplies the one linear form; for \(u/v\ge a\) the true large-cone formula supplies the other line. This result does not equate the two actual surgery signs: repeat it in the reversed ambient orientation with the corresponding actual bent data.

In particular, given \(g\), the genuine ranks at the finitely many primitive slope magnitudes \(1/2\), all the displayed wall values, and \(a+1\) determine the ranks for every nonzero rational slope in this sign by homogeneous linear interpolation. This is a finite exact evaluation register for a fixed supplied knot, not an algorithm for obtaining the sampled gauge ranks without their actual topology.

## 1. The actual residue paths above slope one

The [actual finite graph of the rank-one rational cone](poincare-r03-the-small-rational-instanton-cone-is-an-actual-finite-graph-in-rank-one-and-detects-the-critical-ray.md) gives, for primitive positive \(u,v\),
\[
                R(u,v)=u+v(S-a)+2c_{u,v}
\]
where \(c_{u,v}\) is the number of unanchored components of the genuine middle gap graph, and is zero when \(u\ge va\). In the slope range \(v\le u\le va\), translate its actual middle source columns to the integer interval \([0,va)\). Give the actual \(a\) successive grade types indices \(j=0,\ldots,a-1\), so grade \(j\) is precisely \([jv,(j+1)v)\). These are the genuine centered intervals including even denominators. Each grade type records the ranks of its two actual projections and of their genuine pair: both zero, only plus, only minus, two independent, or one line with both nonzero, just as in the small affine theorem. It is constant over the \(v\) actual source occurrences of that grade. The one-dimensional target identifications can have different nonzero scalars but do not alter anchoring or the count, because the genuine gap relation graph is a union of paths.

For each integer residue \(r\) with \(0\le r<u\), list the actual source columns
\[
                              r+ku,\qquad k\ge0,\qquad r+ku<av.
\]
Their genuine middle target vertices are exactly the junctions between consecutive columns in this residue, and absent outside the first and last columns. The columns spell a path with the actual consecutive grade types, treating the missing end junctions by the true clipping rule. The unanchored count of this residue is determined by this finite ordered sequence of types, as in the actual graph construction. The entire \(c_{u,v}\) is the sum of these counts over the \(u\) residues. At \(u=av\) each such list has one source and no target vertex; all counts are zero, agreeing with the empty gap.

Since \(u\ge v\), any fixed grade can occur at most once in this residue. More importantly, the list has at most \(a\) columns: \(k\ge a\) would give \(r+ku\ge av\). For each \(0\le k\le a-1\), whether the indexed source lies in grade \(j\) is the exact condition
\[
                       jv-ku\le r<(j+1)v-ku .
\]
An index \(k\) that is absent entirely is detected by the same tests for all actual grades. Thus the residue's full ordered grade list is controlled by a finite family of integral linear forms in the two actual parameters, namely the endpoints
\[
             E_{j,k}=jv-ku,\qquad 0\le j\le a,\ 0\le k\le a-1,
\]
together with the two clipping endpoints \(0,u\). A residue cannot omit an interior index \(k\) in its increasing source list, since the full source interval is connected in this arithmetic progression. This procedure reads the actual rank data and gap paths, not an arbitrary choice of independent column labels.

## 2. Exact integer endpoint multiplicities, even on coincident walls

For a given integral pair in this intermediate region, retain the \(E_{j,k}\) lying between \(0\) and \(u\), include those two clipping endpoints, and sort them. Between consecutive **distinct** resulting endpoints \(e<e'\), every real \(r\) in the half-open interval \([e,e')\) satisfies the same grade conditions above. The choice of weak lower and strict upper inequalities is important: it works at the lower endpoint as well as in the interior. Therefore all integer residues in that interval have exactly the same actual ordered grade list, and hence the same unanchored count, some integer \(c(e,e')\). As both endpoints are integral, the exact number of residues in that interval is \(e'-e\), with no added endpoint term. These intervals partition the actual residue set \(0,\ldots,u-1\). Consequently
\[
                       c_{u,v}=\sum_{[e,e')}(e'-e)c(e,e').
\]
The formula automatically includes isolated target vertices and paths with only one source, because those are part of the original actual unanchored count.

An endpoint's position relative to another, or relative to either clipping endpoint, can change only when two of those homogeneous linear forms coincide. Include \(0=E_{0,0}\) and represent \(u\) by \(E_{0,-1}\) for the purpose of comparing them. Nonidentical forms can coincide in the positive region only at ratios \(u/v=(j-j')/(k-k')\) with nonzero denominator; the absolute numerator is at most \(a\) and the absolute denominator at most \(a\). For ratios in \([1,a]\) the reduced numerator and denominator therefore satisfy the asserted bounds. Equality with identical forms imposes no extra wall. On any open interval of ratios between consecutive wall values, the endpoint order and clipping status are fixed, and every nonempty consecutive-endpoint interval has a fixed sequence of grades and actual types. Each coefficient \(c(e,e')\) in the displayed sum is thus constant on that entire region. Its multiplier \(e'-e\) is one integral homogeneous linear form in \(u,v\). This proves linearity of the exact count on each genuine open region.

For a wall ratio, group coincident endpoints and use the same half-open intervals between distinct values. There is no separate residue at a shared endpoint: it belongs to the interval starting there, if it is below \(u\). Intervals in a neighboring open region that shrink to zero length contribute zero on the wall. For an interval whose length stays positive, its interior lies strictly on the same side of each endpoint outside its two bounding coincident groups, and its actual membership in the half-open grade conditions agrees with that at the wall; the endpoint itself still uses the identical membership by the lower-closed convention. Thus its fixed grade list and unanchored count remain valid, including when several unused or actual endpoints become coincident. Clipping endpoint coincidences merely delete zero-width intervals at \(0\) or \(u\), with the terminal residue \(u\) always excluded. Evaluating either neighboring integral linear expression on the wall therefore gives the same exact count. This proves the matching of the linear forms on all walls, not just generic ratio arithmetic. The count construction itself is meaningful homogeneously for all positive integer pairs; the actual surgery rank identity is asserted only where the pair is primitive.

## 3. Completion of the fan and finite interpolation

On \(0<u/v\le1\) the exact small rational affine law is
\[
             R(u,v)=u(1+2c_{1,1}-2Z)+v(S-a+2Z)
\]
with \(Z\) the number of actual middle grades with both projections zero. At \(u=v\) each true residue sequence in §1 contains each grade exactly once and has count \(c_{1,1}\), so the intermediate formula agrees with this one on that wall. On \(u\ge va\) the actual large formula is \(R(u,v)=vS+u-va\). At its wall \(u=va\), the gap is empty, so the two formulas also agree there. When \(a=1\), the intermediate range has no interior, but the same endpoint checks cover this case.

Substitute the linear count of §2 into \(u+v(S-a)+2c_{u,v}\). This gives the asserted homogeneous linear forms and their exact agreement on all intervening rays. Every rational wall value is represented by a unique primitive positive pair. In an intermediate open region, a homogeneous linear function on the two coordinates is determined by its values at the two distinct bounding primitive rays. The small-slope function is determined by its values at \(1/2\) and \(1\), and the large-slope function by its values at \(a\) and \(a+1\). These evaluations are all genuine primitive slopes of the knot. This proves the stated finite register for the actual ranks at every nonzero rational slope in the fixed sign, without asserting any measured result about the opposite sign, nonprimitive slopes, or arbitrary ambient recognition.
