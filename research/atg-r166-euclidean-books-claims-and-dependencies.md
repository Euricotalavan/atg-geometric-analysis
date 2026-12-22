# Simultaneous spectral prices on Euclidean books

## Claims and conventions

For a set \(I\) of pages, write \(B_I\) for the Euclidean book obtained
by identifying the boundary lines of the closed half-planes
\(\mathbb R\times[0,\infty)\), one for each \(i\in I\). For two sites
\((x,h)\) and \((y,k)\) the squared distance is
\((x-y)^2+(h-k)^2\) on the same page and
\((x-y)^2+(h+k)^2\) on different pages. Height-zero labels refer to the
same actual spine. This is an ordinary metric statement; no tensor price
enters its definition or any independent proof that a metric embeds
in this book.

A compatible physical price over a field \(K\) assigns one log price
to each finite placement of a \(K\)-tensor. Adjoining unused sites
does not change that price, and the price of a binary wire is its
metric length. On a finite support \(S\) of positive diameter
the prices are \(\delta\(S\)\log_2\phi_S\) for a single normalized
spectral point \(\phi_S\), where \(\delta\(S\)>0\) is the physical price
of the binary shared label on all of \(S\). The normalizer generally
depends on \(S\). The physical units do not. Zero tensors have price
\(-\infty\); nonzero singleton placements have price zero.

**Marked finite construction (R68/R70/R135).** Fix a finite prime
field, an admitted Euclidean price \(J\), and a fixed integer \(m\ge 2\).
There is one normalized spectral point, with one physical scale,
on the marked unit \(m\)-book consisting of the two spine ends,
their midpoint and the \(m\) unit tips. The full price on each
individual marked page agrees with the corresponding restriction
of \(J\). In particular all tip distances are simultaneously 2.

**Book existence.** For every ordinary field \(K\) and every set \(I\)
of page indices, \(B_I\) admits one compatible physical price over
\(K\). No finite cross-page prices are preassigned in this statement.
At infinite page count the assertion is compatibility for every finite
placed tensor, not a single finite-arity spectral point on an infinite
list of parties.

**Homogeneous refinement.** The book existence statement can be
satisfied by one price obtained as an ordinary one-sided radial limit from
an actual common spine origin. This price is positively homogeneous
under common radial dilation. On each unfolded pair plane its prices
are convex and translation-invariant, and its shared-label widths
are the usual Euclidean mean widths. The pair-plane systems are
restrictions of this one book price, not independent choices. Neither
the existence nor this refinement requires invariance under
permutations of pages or equality to any given collection of full
pair-plane characters.

## Proof and dependent inputs

**One marked point, not a mean.** The marked input is proved in
[R135](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1b98da644a7129fac9e018863513c68ce5869c78/research/R135-any-finite-page-priced-book.md).
There are \(m-1\) independently permuted tip lists. For a complete-graph
edge layout with \(e=\binom{m}{2}\) and degree \(d=m-1\), fixing a tag
and the ordered local tuple determines exactly \(d\) incident variables.
The remaining \(e-d\) variables give precisely the needed multiplicity.
The resulting lower bound is for the joint product of all tip wires
and every power of that product. The same ordinary-twist argument gives
the unchanged pure-page values. The primary simultaneous-bounds lemma
and equality-in-Jensen step in [OpenAI §16.1.2](https://4unitmaths.com/erh-openai.pdf#page=101)
then yield a measure, not yet a point. Its page multiplicative factors
are equal because the shared spine has positive width. Every tip-wire
deficit against its spine-through upper bound is nonnegative, and the
sum has zero integral. Hence one point with positive common page
scale saturates every tip and retains every prescribed page value
after one rescaling. The general complete-graph bookkeeping is distinct
from the older cyclic \(m=3\) and edge-colored \(m=4\) proofs.

**The compact actual book.** Embed the marked price into its
price-preserving complete geodesic CAT(0) extension by
[Euclidean Geometry, Corollary 3.4 and Theorem 4.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=17).
Each pair of tips and the spine ends has exact square distances.
The square filling of [§4.4](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=23)
gives an actual Euclidean square. A page triangle appearing in two
of these squares is the same convex hull of the same three actual
vertices; unique geodesics give the same flat coordinates. Thus the
half-square triangles, one on each page, form the genuine compact
book with all pairwise distances, inside one priced space. This is
not an inference from a family of separately selected squares.

**Finite tags, field transfer, fixed-field limit.** Any finite tagged
set \(S\) of the standard book uses finitely many pages and fits into
a single dilation of the compact unit construction above: choose
\(L>\max_S(|x|+h)\), use coordinates divided by \(L\) in the compact
page triangles, then multiply all prices and distances by \(L\).
There is one exact entire metric table over each finite prime field.
Over a field of characteristic \(p>0\), preserve joint spectral
evaluations from its prime subfield using
[Euclidean Geometry, Lemma 2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=12)
and keep the original scale. For characteristic zero, carry out the
finite-support reduction argument of
[Lemma 7.1](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=31):
the supported physical diagonal scales lie in a common compact
positive diameter-to-tree interval, and rational coefficient arrays
and each algebraic restriction survive reduction at all sufficiently
large primes. A common subsequence yields a normalized point over
\(\mathbb Q\) and the same physical metric after normalization.
Extend it along \(\mathbb Q\to K\) by Lemma 2.3. This step transfers a
whole finite table, not a tensor spectrum changing characteristic
inside a metric ultralimit.

Now fix \(K\). Direct finite labeled subsets by inclusion and include
a common spine basepoint. Choose one exact physical witness per
subset and an ultrafilter containing all cofinal tails, as in
[Euclidean Geometry §§2.2–2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=9).
For any fixed placement of one nonzero tensor, transport to the
basepoint gives a uniform finite bound. Take the physical price
limits on the same tails; for each fixed distinct finite support
normalize by the limiting positive binary-diagonal price. The
spectral axioms and trivial-slot compatibility pass to these
limits, and the metric is exact because every relevant finite wire
was exact on its tail. No countable exhaustion of the page set or
of an uncountable field is assumed. The ordinary book is already
complete: if a Cauchy sequence visits distinct pages arbitrarily late,
its heights tend to zero and it converges on the spine. Otherwise it
converges in one Euclidean closed half-plane.

**One homogeneous choice.** Put the origin at a common spine point and
apply the single radial construction of
[R132](https://github.com/Euricotalavan/atg-geometric-analysis/blob/1b98da644a7129fac9e018863513c68ce5869c78/research/R132-compatible-three-page-price-tangent.md):
\(P_\star(T;x)=\lim_{\lambda\downarrow0}P(T;\lambda x)/\lambda\)
for nonzero \(T\). The quotient is monotone in \(\lambda\) by geodesic
convexity from collapse and bounded by transport from the origin;
all placed tensors have this ordinary limit using the same \(P\).
Positive finite-support diagonal scales pass as above, so the
limit is again a compatible price. On each unfolded two-page flat,
convexity passes to the limit. Translation invariance follows directly
by translating along a line: the price is convex in the translation
parameter and uniformly bounded by moving every leg to a translated
basepoint. The same argument in fact shows common spine-translation
invariance for any compatible price on the whole book, with any
number of pages in a placement. Theorem 5.3 of Euclidean Geometry
gives the mean width on each actual pair plane. No prescribed full
pre-limit price is claimed to remain unchanged by radial scaling.

## What depends on what

- Pure metric geometry: comparison-quartet obstructions, page capacity,
  recognition, and the certified seven-point/four-page hyperbolic
  metric in R147 do not use spectral pricing or a ground field.
- Spectral lifting of a finite book metric: the compact actual book,
  followed by one dilation, is enough. The four-page R147 lift can
  rely on the independently matched marked R70 case, plus square
  filling, without the general-m balancing or the homogeneous limit.
  Partial fixtures keep their original omissions: a genuine book
  price makes the book table simultaneous, not the nonmatching
  hyperbolic wires equal.
- One all-field book on an arbitrary set of pages: use the marked
  prime-field input only for each finite number of represented pages;
  then apply the field transfer and the fixed-field cofinal limit.
  Independent smaller-book prices are not being amalgamated.
- Homogeneous planar input for relative selection: this is an optional
  strengthening of the book existence statement. A selection still
  needs a genuine common folded planar chart and the proper retained
  full finite price; book existence alone supplies no arbitrary
  gluing theorem.
- The long optical planar-bank cross results use ordinary Euclidean
  input, true adjacent relay wires, relative selection and same-field
  completion. They do not depend on manufacturing a standard book
  of arbitrarily many pages. They also do not supply a cofinal
  full-hyperbolic-plane realization.

Only the stated geometric source hypotheses are used. No general
compatibility of preselected cross-page characters, quantitative
computability, or formal verification of the analytic proofs is
asserted.