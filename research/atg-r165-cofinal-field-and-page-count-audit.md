# R165: audit of cofinal page counts and all-field book existence

**Decision: ACCEPT as new existence statements.** The finite-prime-field
restriction belongs to the R135 marked construction, not to the resulting
metric-existence assertion. No arbitrary previously prescribed price is
retained, and independently chosen finite book prices are not claimed to
agree. The two limiting operations below have different indices and are
not a characteristic-changing pointed spectral ultralimit.

Primary verification: [OpenAI, Euclidean geometry, §2.2](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=9)
defines physical scales, bounds the binary diagonal by diameter and tree
length, normalizes true subsets of a spectral point, and gives the tensor
transport bound; [§2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=10)
gives the fixed-field limit and completion. [Lemma 2.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=12)
extends a joint character evaluation on base-field tensors along a field
embedding; the first half of [Lemma 7.1's proof](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf#page=31)
does the finite rational reduction for an exact distance array. The latter
is stated for Euclidean flats; its first half uses only the finite array,
whereas its final countable Euclidean exhaustion is replaced below.

## I. Transfer one finite set, before taking a geometric limit

Let F be a fixed tagged finite metric set of positive diameter, with no two
distinct tags at distance zero. On each supplied prime-field model restrict
to precisely these physical sites by trivial-slot normalization. Write
its physical price as P_p(T)=d_p log_2 F_p(T), where F_p is a genuine
normalized character on **all** parties of F and d_p=P_p(Delta_F(2)).
Then diam(F) <= d_p <= tree(F) for a predetermined spanning tree in
the given metric. These bounds concern the finite marked set, not the
possibly much larger ambient host. The binary wire values and d_p are
coordinatized on the same labeled F for every p.

For target characteristic p>0, only the F_p witness for that p is needed.
By Lemma 2.3 extend the spectral point along F_p into the target field,
retaining the joint evaluation of the base-field tensors (pairwise binary
wires suffice here). Keep the same one d_p. The output is a single finite
physical price, not separately extended binary prices.

For characteristic zero, it suffices to have F along an unbounded
sequence of primes, which may depend on F. Take a common subsequence on
which d_p and the evaluations of all rational coefficient arrays in
standard finite tensor formats converge. The array reductions are defined
outside finitely many primes for each tensor; nonzero tensors stay nonzero
outside finitely many primes. A fixed exact rational local restriction,
basis equivalence, product or full direct sum survives reduction at all
sufficiently large primes. For each nonzero array its normalized
evaluation is bounded below by 1 and above by a finite format bound
(the sum of simple basis tensors suffices). The limits give a genuine
character on the same tagged F over Q. The limiting scale stays positive,
and binary wire values recover the original entire table. Apply the same
Lemma 2.3 along Q into the target field. A singleton needs no division;
zero tensors are kept at spectral value zero, not assigned a finite log.

Thus if the whole finite metric table has a simultaneous spectral
realization over every prime field, it has one over every field. This
does not assert that each possible larger-field price of a tensor lifting
a rational coefficient array was independently prescribed or transferred.

## II. Coherently assemble arbitrary labeled pages over one fixed field

Fix a set I of Euclidean book page indices. Before choosing witnesses
distinguish all tags (i,x,h) with h>0 and identify precisely the genuine
spine tags (x,0). To witness any finite subset F, only finitely many page
indices occur. Relabel those pages arbitrarily by a finite index set
and use the R135 finite-page book over each relevant prime field; one
page or just spine needs only a genuine Euclidean price. Use Section I
to obtain one exact witness on F in the now fixed target field. The
physical metric formulas and tags, not a policy of reusing independently
chosen prices, identify the old finite labels across witnesses.

Direct finite subsets by inclusion after adjoining the same two distinct
spine anchors O and O1. Choose one witness per F and one ultrafilter
containing all tails. For each fixed finite placement x of a fixed
nonzero tensor T (with leg dimensions q_i), record its physical price
at the witness when all its tags are present; missing tags can have
dummy value zero off that tail. The transport bound with the actual O
bounds these values, uniformly on the tail, by
0 <= P_F(T;x) <= sum_i d(O,x_i) log_2(q_i).
Thus the one ultrafilter gives a compatible physical placement limit.
For any fixed finite support S of positive diameter, the subset binary
normalizers d_F(S)=P_F(Delta_S(2)) are bounded below by diam(S) and
above by an S-tree length independently of the size of F. Divide by
their positive limit to verify the character on S: for each finite
axiom, the normalized evaluations before taking the limit are genuine
spectral valuations on S by §2.2, and the axiom or inequality passes
to the pointwise limit. All S use the same unnormalized physical
placement limit, so trivial-slot insertion and true coincident-label
grouping remain compatible. All binary wires retained exact coordinates
and distances. There is no sequential countable exhaustion assumption
when I or the field is uncountable.

The resulting whole book is metrically complete: a Cauchy sequence that
visits different pages arbitrarily late must have heights tending to
zero and then converges to a common spine point; a sequence staying in
one page has the standard half-plane limit. For homogeneous full prices,
take one radial tangent at the actual common O of this whole price as
in R132, not different tangents on different pair planes. Within each
unfolded pair the geometric transport, convexity and mean-width steps
are unchanged. Countably or arbitrarily many pages are therefore allowed
as a set-sized metric model under this existence formulation. This
coherent new choice is not a promise to extend an independently chosen
full m-page character, jointly prescribe full pair-plane prices, or be
invariant under page permutations.

No repo changes and no formalization claim.