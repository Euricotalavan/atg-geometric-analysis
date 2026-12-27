# The seven-conjugate hidden row has an outer six-letter simple branch cover with a marked pair of degree-six ordinary covers

**R623 — genuine conditional outer six-letter comparison, with explicit finite replay.** Keep the actual sufficiently long reciprocal hidden row with exactly seven conjugate manifold groups of [the actual seven-conjugate theorem](poincare-r03-the-seven-conjugate-hidden-axis-row-forces-a-marked-six-sheet-paired-branch-cover-and-an-a-six-quotient.md), its genuine upper hyperbolic integral homology sphere \(W\), its true selected reflection quotient \(Q\), and the actual knot branch \(J\) of that sign double. Thus in the true six other letters
\[
 \rho(C_\sigma)=S_6,\qquad \rho(\Gamma)=A_6,
 \qquad \rho(\mu_J)\text{ acts as three disjoint transpositions}.
\]
Here \(C_\sigma\) is the actual sign-double orbifold group, \(\Gamma=\pi_1(W)\), and \((\mu_J,\lambda_J)\) is the true preferred boundary basis of the branch knot exterior.

The exceptional six-letter action on the six actual one-factorizations of the complete abstract graph on those six letters gives a second genuine degree-six branched cover of \(Q\), now **simple**: one transverse ramified pair and four transverse singleton sheets. The regular orbifold kernel closure is the same as for the original all-paired sixfold cover, because this exceptional action is faithful. In particular, by intersecting the respective actual letter-stabilizer preimages with \(\Gamma\), both sixfold diagrams have a genuine ordinary connected degree-six hyperbolic manifold cover of \(W\), with image an \(A_5\) subgroup in the actual \(A_6\).

In the exceptional simple sixfold cover the actual ramified pair has one connected elevation of \(J\), of longitudinal degree one, while the four singleton sheets divide into the cycle orbits of the actual longitude permutation of those four letters. If that permutation is \(\pi\in S_4\), and \(\epsilon\in\{0,1\}\) denotes the flip of the ramified pair by the actual longitude, then \(\operatorname{sign}(\pi)=(-1)^\epsilon\). The true peripheral lattices are
\[
 \langle 2\mu_J,\ \epsilon\mu_J+\lambda_J\rangle
       \quad\text{at the ramified elevation},\qquad
 \langle \mu_J,\ b\lambda_J\rangle
       \quad\text{for each singleton cycle of length }b .
\]
The actual degree-six ordinary cover of \(W\) associated with this exceptional action is the genuine ordinary sign double of the sixfold branched underlier, branched exactly along its singleton elevations. It is a hyperbolic manifold, but that branched underlier is not asserted to be hyperbolic or simply connected. No occurrence of this seven-conjugate row, nor inequivalence of the two ordinary covers as unmarked manifolds, nor recognition of \(Q\), is inferred.

## 1. The exact finite six-letter action

For completeness number the fifteen perfect matchings of the six elements \(1,\ldots,6\) as follows (each entry consists of three unordered pairs):
\[
\begin{array}{c|ccc@{\quad}c|ccc@{\quad}c|ccc}
1&12&34&56&6&13&26&45&11&15&24&36\\
2&12&35&46&7&14&23&56&12&15&26&34\\
3&12&36&45&8&14&25&36&13&16&23&45\\
4&13&24&56&9&14&26&35&14&16&24&35\\
5&13&25&46&10&15&23&46&15&16&25&34
\end{array}
\]
A one-factorization is a set of five of these matchings in which each of the fifteen unordered pairs occurs exactly once. In these indices the complete six one-factorizations are
\[
\begin{array}{c|ccccc}
1&1&5&9&11&13\\
2&1&6&8&10&14\\
3&2&4&8&12&13\\
4&2&6&7&11&15\\
5&3&4&9&10&15\\
6&3&5&7&12&14 .
\end{array}
\]
The list can be checked directly by examining the \(\binom{15}{5}=3003\) increasing five-tuples of matching indices and keeping precisely those whose union contains fifteen different pairs. The following self-contained finite replay constructs the two lists, verifies the six rows, and computes the permutations on them; no external group table is required.

```javascript
const pm = v => !v.length ? [[]] :
  v.slice(1).flatMap(y => pm(v.filter(z => z !== v[0] && z !== y))
    .map(m => [String(v[0])+String(y), ...m].sort()));
const ms = pm([1,2,3,4,5,6]).sort((a,b) =>
  a.join(",").localeCompare(b.join(",")));
const rows = [];
for (let a=0;a<15;a++) for (let b=a+1;b<15;b++)
for (let c=b+1;c<15;c++) for (let d=c+1;d<15;d++)
for (let e=d+1;e<15;e++) {
  const row=[a,b,c,d,e];
  if (new Set(row.flatMap(i=>ms[i])).size===15) rows.push(row);
}
const idx = new Map(ms.map((r,i)=>[r.join(","),i]));
function action(p) {
  const f = q => q.split("").map(x=>p[Number(x)-1])
    .sort().join("");
  return rows.map(row => rows.findIndex(r=>r.join(",")===
    row.map(i=>idx.get(ms[i].map(f).sort().join(",")))
      .sort((a,b)=>a-b).join(","))+1);
}
if(ms.length!==15 || rows.length!==6) throw Error("roster");
const s=action([2,1,3,4,5,6]), h=action([2,1,4,3,6,5]);
if(s.join(",")!=="2,1,4,3,6,5" || h.join(",")!=="2,1,3,4,5,6")
  throw Error("action");
```

The honest action of \(S_6\) on these one-factorizations is a homomorphism \(\Xi:S_6\to S_6\). The indicated finite check gives
\[
                    \Xi((12))=(12)(34)(56),\qquad
      \Xi((12)(34)(56))=(12)
\]
in the numbered factorization set. It is an automorphism: its kernel is normal, and by simplicity of \(A_6\) its intersection with \(A_6\) is either trivial or all of \(A_6\). In the latter case the two odd permutations just tested would have the same image, contrary to the check. In the former case its order is at most two, because it injects into \(S_6/A_6\); a normal subgroup of order two would be central, while the centre of \(S_6\) is trivial. Thus the kernel is trivial, and equality of the two finite group orders gives an automorphism. It preserves sign (it carries the alternating commutator subgroup to itself), and is not inner because it interchanges the two distinct indicated cycle types. This is the explicit classical exceptional outer action, not an assumption about which six-letter image of the actual orbifold occurs.

## 2. Actual branched-cover and peripheral charts

Compose the genuine orbifold homomorphism \(\rho|_{C_\sigma}\) of the seven-conjugate row with \(\Xi\). It is surjective, has exactly the same kernel as the original homomorphism, and sends the actual meridional inertia to a single transposition by §1 and conjugacy of the triple-transposition cycle type. Pulling back a letter stabilizer gives an actual index-six subgroup of the genuine orbifold \(C_\sigma\). Thus its hyperbolic orbifold cover has the usual ordinary local model of a simple sixfold branched cover of the actual underlier \(Q\): the meridional pair has transverse degree two and no local orbifold inertia upstairs on its elevation; the four singleton sheets have transverse degree one and retain the actual order-two orbifold inertia. The ordinary underliers are genuine manifolds in these cyclic local rotation charts. There is no other actual branch downstairs.

The genuine preferred longitude \(\lambda_J\) has even sign and commutes with the true meridional generator. In this exceptional action the centralizer of the indicated single transposition consists exactly of its own pair flip and an arbitrary permutation \(\pi\) of the other four letters. Its sign is \((-1)^\epsilon\operatorname{sign}(\pi)\), so the relation in the statement follows. The peripheral orbit of the two ramified letters is connected of size two; the longitude may flip this pair, and the full stabilizer lattice of a chosen actual pair sheet is generated by \(2\mu_J\) and \(\epsilon\mu_J+\lambda_J\). This follows directly because the exponent of \(\mu_J\) must cancel the actual flip parity of the longitude exponent. On a singleton orbit of length \(b\), the meridian acts trivially and the longitude requires exponent divisible by \(b\), giving precisely the other displayed lattice. These sublattices have the actual respective indices \(2,b\), not just containment in a candidate subgroup. Filling along the primitive indicated lifted meridians gives the actual transverse branch degrees two and one, respectively, and the second generators give the true longitudinal degrees one and \(b\) on the inserted cores.

For the pure covering comparison, intersect each of the original and exceptional true index-six subgroups of \(C_\sigma\) with the actual \(\Gamma\triangleleft C_\sigma\). Its index in \(\Gamma\) is six, since the genuine \(A_6=\rho(\Gamma)\) acts transitively in the usual six letters and so does \(\Xi(A_6)=A_6\) on the six factorization labels. In both cases the subgroup image is a genuine point stabilizer \(A_5\) in that image (up to applying the exceptional automorphism). These are therefore actual ordinary degree-six manifold covers of \(W\) and are genuinely hyperbolic. The covering group between each of these manifold covers and its respective orbifold cover has order two, from restricting the original sign quotient. In the exceptional case this is the ordinary sign double branched exactly over the singleton elevations, which have the actual remaining order-two inertia. In the original all-paired case every elevation was ramified and the sixfold orbifold cover had no local inertia, so its sign double is free. This comparison uses the actual subgroups in the original reflection extension, not allegedly new symmetry groups of an unrelated branched source.

The unchanged full regular kernel lies in \(\Gamma\) and is still the actual degree-\(360\) regular cover of \(W\), as in the seven-conjugate theorem. Thus the two sixfold comparisons have a common genuine regular closure. None of these marked finite group constructions implies a homeomorphism or non-homeomorphism of their ordinary quotients beyond the stated covering and branching data. \(\square\)
