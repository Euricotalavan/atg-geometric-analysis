# R823 — Group-exceptional distance eight, extracted from the actual geometric proof

**Scope.** This is a proof-inspection derivative of published rigorous computations, not a rerun of the entire six-dimensional interval computation and not an assertion that the post-filling geometrization theorem is independent of Poincaré. Let M be a genuine compact orientable connected 3-manifold with one torus boundary and already known complete finite-volume hyperbolic interior. Call a slope group-bad if its actual closed filling has finite fundamental group or contains a subgroup isomorphic to Z². Then two group-bad slopes have distance at most eight. The relevant group-bad criterion is weaker than being nonhyperbolic, and we verify exactly the steps in the proof of Lackenby–Meyerhoff which suffice for this weaker conclusion without recognizing any unknown simply connected closed manifold. In particular, this is not using the bare statement of their post-geometrization exceptional-slope theorem as an independent theorem.

## 1. The enhanced slope length bound has an independent group conclusion

Lackenby–Meyerhoff, *The maximal number of exceptional Dehn surgeries*, arXiv:0808.1176, https://arxiv.org/pdf/0808.1176, §4, printed pp.6–13: Theorem 4.1 uses a critical length L(e2), where e2 is their genuine maximal horocusp orthodistance parameter. For our purpose their proof yields
\[
\mathop{\rm length}(s)>L(e_2)\ \Longrightarrow\
 \pi_1(M(s))\text{ is infinite and word-hyperbolic}.
\]
This statement does not invoke the final closed hyperbolization conclusion.

Indeed, the authors describe the three independent ingredients of the 6-theorem proof on printed pp.7–8. For infinitude they suppose the actual filled meridian dual core has a finite-order power and use a singular planar surface with boundary running along that core power and nonzero multiples of the genuine filling slope. To prove word hyperbolicity they use Gabai's ubiquity criterion in Lackenby, *Word hyperbolic Dehn surgery*, Invent. Math. 140 (2000), Theorem 2.1: remove the cap disks from a nullhomotopy of any loop in M that becomes null in the actual filling, minimize boundary components, and bound their number linearly in that loop length. The required area argument is the one in the cited 2000 proof. Lemma 4.2 of LM recalls precisely its area estimate; their Proposition 4.3 replaces the area coefficient π/3 by the larger function I(e2) without any change to the planar surface or ubiquity hypothesis. Their proof of Theorem 4.1 on p.8 imports those arguments unchanged with the stronger coefficient. In formulas,
\[
 I(e)=\begin{cases}
 2\arcsin(e/2)/e,&e\le\sqrt2,\\
 (2\arcsin\sqrt{1-e^{-2}}+e^2-2\sqrt{e^2-1})/e,&e>\sqrt2,
 \end{cases}
 \qquad L(e)=2\pi/I(e).
\]
The positive margin when \(\mathrm{length}(s)>L(e_2)\) is enough for the core-power contradiction and the uniform linear bound for every nullhomotopic loop. We do not need the exact equality endpoint. An infinite word-hyperbolic group cannot contain Z². Thus every group-bad slope lies among the short slopes of LM: length at most L(e2). At e2=1 this is length at most 6. Their further inference of a closed hyperbolic metric is not used here. For several cusps filled together we use the original independent theorem of Agol, *Bounds on exceptional Dehn filling*, Geom. Topol. 4 (2000), Theorem 6.2 (hyperbolike conclusion, including infinite word-hyperbolic group), and Lackenby 2000, not the post-PC interpretation of the 6-theorem.

## 2. Outside nine explicit parent manifolds, the geometric interval certificate is already a group-bad certificate

The LM maximal cusp area and packing results in §§3,5,6 are statements about the **known hyperbolic** manifold M: lengths, horoball orthocenters, the Euclidean cusp lattice, and the presence of actual embedded geometric Mom structures. Their §3 Theorems 3.3–3.4, applying Gabai–Meyerhoff–Milley, reduce the small-orthodistance Mom exceptions to the nine parents of Figure 1:
\[
m412,\ s596,\ s647,\ s774,\ s776,\ s780,\ s785,\ s898,\ s959.
\]
Here M is genuinely a Dehn filling of a listed parent, rather than a group associated to such a parent. This reduction is independent of closed geometrization: the GMM inputs are the embedded-complex/Mom classification in a known hyperbolic ambient manifold (https://arxiv.org/pdf/math/0606072, Theorems 4.1 and 5.1, and https://arxiv.org/pdf/0705.4325, §§6–8). The elementary solid torus complement argument is carried out in the already hyperbolic ambient; the recognized geodesic pieces and triangulations are genuine. In particular the use of geometrization in the latter paper's later volume corollaries is not an input to the embedding and classification part cited by LM.

The decisive point about LM §§6–7 is that their slope-distance computation is purely a geometric inequality for **every short primitive lattice vector**. In a normalized Euclidean cusp basis \((m,0),(mt,h)\), the length constraint on a vector \((p,q)\) is
\[
m^2(p+tq)^2+h^2q^2\le L(e_2)^2.
\]
Tool 1 bounds the number and determinant distances of all these possible lattice vectors. Tools 2 and 3 rule out horoball configurations by circumradius and actual Mom incidence, not by the topology of a closed filling. The computations on printed pp.21–26 successively restrict h,m,t,e2,e3,e4 by area, circumradius, and absence of the small Mom structures, and apply interval-safe CrudeIntBound/FancyIntBound to the possible short vectors. They establish that outside the nine-parent alternatives, any two allowed short primitive slopes have determinant at most 8. This is exactly the geometric conclusion of the published rigorous certificate (programs slopes1–slopes5, reference [22]); no post-filling hyperbolicity recognition is an input to these interval tests. We rely on that published certificate, and did not independently rerun its full interval subdivision. By §1 the group-bad slopes are a subset of its tested short vectors, giving the desired distance bound in this case.

## 3. Eight two-cusp parents: re-use the finite superset, not closed recognition

For each of eight two-cusp parents N, LM §8 printed pp.26–29 and Appendices A–G prints a set E of pairs of filled slopes. Its construction continues to contain every pair yielding a finite group or a group containing Z² on the genuine closed double filling. The proof is as follows, using the very same slopes and verified hyperbolic structures underlying Table E:

* If the two lengths on the two equal-volume disjoint horocusps are both greater than 6, the original 2000 simultaneous 6-theorem gives infinite word-hyperbolic group. Thus every group-bad pair has one short slope in the finite list of slopes of length at most 6.1 used by LM.
* For candidate short partial fills, the authors either verified the actual hyperbolic structure with Snap's rigorous algebraic verification, or established that the partial manifold is not hyperbolic by explicit group obstructions. In the latter case the entire line is included in E. These partial nonhyperbolic obstructions are listed on printed pp.28–29 (nontrivial free product, nontrivial center, inappropriate commuting subgroup, proper cyclic amalgam, and the last special Klein bottle calculation for s780). No assertion about an unknown simply connected closed manifold occurs.
* For verified hyperbolic one-cusp partial fills, slopes of length greater than 6.1 are safe by the original group 6-theorem alone. Among the short list, LM discards the actual closed double fillings for which the hyperbolic structure is rigorously verified; the others are retained. In the s785((4,1),(3,1)) example the indirect exclusion explicitly uses the marked isometry of the actual partial fill with m222 and a slope whose length exceeds 6.1—again group 6 suffices. The authors describe this as a superset, not an exact recognition of all exceptional surgeries (pp.27,28). We do not use their theoretical algorithm 8.2 or a presumed full closed-metric classification.
* On restricting to a fixed partial slope giving the given hyperbolic M, none of the fully retained line labels in the fixed direction can be that slope: those lines were introduced by the proved nonhyperbolic partial cases. Other full-line labels in the remaining direction are possible slopes and must be included. Thus the restriction of E is precisely contained in the printed coordinate base plus the marked entries in a row or column. The actual basis may differ by GL₂(Z) when identifying M, but distance is invariant under this change.

To remove any need to recognize which one-cusp exceptional large-distance manifolds arise, here is a direct exact determinant check of every such slice. The data are transcribed from the actual tables (m412 p.29, other seven pp.31–33) using visual PDF pages. Entries p:q mean the primitive vector (p,q); base is the full-line list, cols/rows the finite labels in printed order, null rows means identical to columns, and each mark string is the set of zero-based column indices in hexadecimal. The data themselves, rather than a presumed symmetric exception set, handle both directions of the partial fill.

```javascript
const tables = [
 [
  "m412",
  "1:0 -1:1 0:1 1:1",
  "-2:1 2:1 3:1 4:1 5:1 -1:2 -1:3",
  null,
  [
   "56",
   "1234",
   "12",
   "1",
   "1",
   "0",
   "0"
  ]
 ],
 [
  "s596",
  "1:0 -1:1 0:1 -1:2",
  "-2:1 1:1 -2:3 -1:3",
  null,
  [
   "02",
   "13",
   "0",
   "1"
  ]
 ],
 [
  "s647",
  "1:0 -1:1 0:1 1:1",
  "-7:1 -6:1 -5:1 -4:1 -3:1 -2:1 2:1 -1:2 1:2 -2:3",
  null,
  [
   "5",
   "5",
   "5",
   "5",
   "45",
   "012345",
   "79",
   "68",
   "78",
   "6"
  ]
 ],
 [
  "s774",
  "1:0 -1:1 0:1",
  "-5:1 -4:1 -3:1 -2:1 1:1 2:1 3:1 -1:2 -1:3",
  null,
  [
   "3",
   "3",
   "23",
   "0123",
   "478",
   "7",
   "7",
   "456",
   "4"
  ]
 ],
 [
  "s780",
  "1:0 1:1",
  "-7:1 -6:1 -5:1 -4:1 -3:1 -2:1 -1:1 0:1 2:1 3:1 4:1 5:1",
  null,
  [
   "7",
   "7",
   "67",
   "567",
   "4567",
   "34567",
   "234567",
   "01234567",
   "89ab",
   "89",
   "8",
   "8"
  ]
 ],
 [
  "s785",
  "1:0 -1:1 0:1 1:1",
  "-2:1 2:1 3:1 -1:2 1:2",
  "-2:1 2:1 -1:2 1:2 2:3",
  [
   "124",
   "12",
   "3",
   "0",
   "0"
  ]
 ],
 [
  "s898",
  "1:0 -1:1 0:1 1:1",
  "-3:1 -2:1 2:1 -1:2 1:2",
  null,
  [
   "1",
   "012",
   "123",
   "2",
   "4"
  ]
 ],
 [
  "s959",
  "1:0 -1:1 0:1",
  "-3:1 -2:1 1:1 -1:2 1:2 -2:3",
  null,
  [
   "3",
   "135",
   "234",
   "012",
   "2",
   "1"
  ]
 ]
];
const split=s=>s.split(" ").map(x=>x.split(":").map(Number));
const det=(a,b)=>Math.abs(a[0]*b[1]-a[1]*b[0]);
const find=m=>[...m].map(d=>parseInt(d,16));
for(const [name,base0,cols0,rows0,marks] of tables) {
 const b=split(base0),c=split(cols0),r=split(rows0??cols0);
 const slices=[...marks.map(m=>[...b,...find(m).map(i=>c[i])]),
 ...c.map((_,i)=>[...b,...r.filter((_,j)=>find(marks[j]).includes(i))])];
 let D=0, size=0;
 for(const s of [...slices,b]) { size=Math.max(size,s.length);
 for(const a of s) for(const q of s) D=Math.max(D,det(a,q)); }
 if(D>8) throw Error(name);
 console.log(name,D,size);
}
```

Fresh exact replay gives the (max determinant, max slice size) pairs m412 (6,8), s596 (4,6), s647 (8,10), s774 (5,7), s780 (8,10), s785 (5,7), s898 (5,7), s959 (4,6). Labels not in the finite list or in the prohibited fixed-direction base have only the remaining-direction base as a slice. This includes every possible group-bad pair on every actual hyperbolic one-cusp fill from these parents; it does not require checking the homeotype of the filled closed manifold.

## 4. Three-cusp parent: use the original 2002 pre-PC negative-curvature theorem

Here there is an especially direct independent register. Martelli–Petronio, *Complexity of geometric three-manifolds*, original April 2002 preprint, https://arxiv.org/pdf/math/0204228v1, Theorem 1.13 printed p.11 and Proposition 6.4 printed p.68, explicitly classifies the closed fillings of the actual three-chain-link exterior which do not admit a metric of negative sectional curvature. These are the conclusions **in the original version**, before Perelman's papers; no closed geometrization used. The later version https://arxiv.org/pdf/math/0204228, *Dehn filling of the "magic" 3-manifold*, Theorems 1.1 and 1.2 and the explicit Table 1 classify the actual nonhyperbolic one- and two-port partial fills by Seifert and graph banks. We use only the actual topological identifications of the listed partial fills. The forbidden fixed single set is ∞,−3,−2,−1,0; the three forbidden pairs are (1,1),(−4,−1/2),(−3/2,−5/2). Those partial fillings are explicitly known not to be hyperbolic and so cannot equal the present actual hyperbolic M. In particular these guards do not invoke the classification of any unknown closed simply connected manifold.

**Rigorous computational supplement (essential).** The original MP proof used numerical SnapPea, so its pre-2002 date alone is not a certificate of the numerical exclusions. Use Martelli–Petronio–Roukema, *Exceptional Dehn surgery on the minimally twisted five-chain link*, arXiv:1109.0903v2, https://arxiv.org/pdf/1109.0903v2, §§2.1–2.3 printed pp.18–21, §§3.1,3.3,3.4 printed pp.24–29. Their actual HIKMOT-based verification reran the M2 and M3 classifications, with explicit rigorously enclosed cusp-shape and area values, lower interval length endpoints selecting a superset of every slope of length at most six, and Krawczyk-test verified geometric triangulation solutions. Section 3.4 confirms the original MP pattern list (after the overall sign for the opposite mirror-link convention); they print all candidate exceptional lists and the intermediate undecided hyperbolic lists, all of the latter closed only, for M2 and M3. Their geometric-solution search resolves every such remaining list-II closed case, including by actual finite covers where used (printed pp.25,29; §§2.2–2.3). We need not descend a hyperbolic metric through an unknown closed-manifold quotient: a finite-index subgroup with infinite group and no Z² implies the same of the whole group, since any subgroup Z² in the whole group would meet the finite-index subgroup in a finite-index Z². Positive geometric structures verified directly already give the required group fact. The only omitted infinite classes in the recursive search are all-long slopes: the authors use the 6-theorem at that step, and we use instead exactly its original Agol–Lackenby infinite word-hyperbolic group conclusion (closed use), with its standard nonempty-boundary Haken hyperbolization consequence for partial long fills. Thus the rigorous positive certificates and long-slope steps exclude all group-bad slopes not in the printed candidate list, without the closed geometrization interpretation. Neither the original MP numerical exclusions alone nor a post-PC classification without proof inspection is used. The comparison of conventions is explicit on p.29 of MPR: overall sign, and the excluded -1 filling is the real Whitehead-link exterior M2 with remaining coordinates shifted up by one (blow-down Fig.5). Their raw lists together with this Whitehead list confirm the 5-single, 3-pair and 14-triple original register below. The extra identifications by actual peripheral symmetries only reorganize this same complete list; we use the original coordinate list, not the smaller quotient by symmetries. 

The original 2002 Proposition 6.4 states the complete patterns for non-negatively-curved closed fillings: one of the five single entries, one of the three pairs above, or one of the 14 unordered triples in its Table 3 (printed p.14). Closed negative sectional curvature gives an infinite word-hyperbolic group directly by Cartan–Hadamard and compactness. Hence all group-bad slopes occur in this exact pattern register. Here is an independent one-cusp slice calculation of that original table. Fixed labels not in any pair or triple have the same status as a single formal outside symbol in this enumeration.

```javascript
const base=["1:0","-3:1","-2:1","-1:1","0:1"];
const pairs=[["1:1","1:1"],["-3:2","-5:2"],["-4:1","-1:2"]];
const triples=[
 [
  "-5:1",
  "-5:1",
  "-1:2"
 ],
 [
  "-4:1",
  "-4:1",
  "-2:3"
 ],
 [
  "-4:1",
  "-3:2",
  "-3:2"
 ],
 [
  "-4:1",
  "-1:3",
  "1:1"
 ],
 [
  "-8:3",
  "-3:2",
  "-3:2"
 ],
 [
  "-5:2",
  "-5:2",
  "-4:3"
 ],
 [
  "-5:2",
  "-5:3",
  "-5:3"
 ],
 [
  "-7:3",
  "-7:3",
  "-3:2"
 ],
 [
  "1:1",
  "2:1",
  "2:1"
 ],
 [
  "1:1",
  "2:1",
  "3:1"
 ],
 [
  "1:1",
  "2:1",
  "4:1"
 ],
 [
  "1:1",
  "2:1",
  "5:1"
 ],
 [
  "1:1",
  "3:1",
  "3:1"
 ],
 [
  "2:1",
  "2:1",
  "2:1"
 ]
];
const key=(a,b)=>[a,b].sort().join("|");
const vals=[...new Set([...pairs.flat(),...triples.flat()]),"outside"];
function slice(a,b) {
 const w=new Set(base);
 for(const [p,q] of pairs) {
   if(a===p||b===p) w.add(q); if(a===q||b===q) w.add(p);
 }
 for(const tri of triples) for(let i=0;i<3;i++) {
   const rest=tri.filter((_,j)=>i!==j);
   if(key(...rest)===key(a,b)) w.add(tri[i]);
 }
 return [...w];
}
function det(s,t) {
 const [a,b]=s.split(":").map(Number),[c,d]=t.split(":").map(Number);
 return Math.abs(a*d-b*c);
}
let D=0;
for(let i=0;i<vals.length;i++) for(let j=i;j<vals.length;j++) {
 let a=vals[i],b=vals[j];
 if(pairs.some(([p,q])=>key(p,q)===key(a,b)))continue;
 const v=slice(a,b);
 for(const s of v)for(const t of v)D=Math.max(D,det(s,t));
}
if(D!==8)throw Error(D);
console.log(D);
```

The fresh maximum is 8. For example the fixed actual coordinate labels 1 and −4 give possible remaining slopes ∞,−3,−2,−1,0,1,−1/2,−1/3; determinants cannot exceed 8. The other possible determinant-8 slices include the figure-eight coordinate pair 1 and 2. This original theorem plus direct finite replay suffices; no later identification of unknown filling homeotypes is needed.

This completes the group-distance conclusion through all alternatives. It is acceptable to cite this as a derivative of LM's published rigorous geometric computation, not as a new computational verification of their entire article. The independent contribution here is isolating its purely group-bad consequence, including the original negative-curvature register and direct finite slices.

Scope: the independent graph/geometry application to a particular marked annular restoration is separate. The finite determinant slices above were replayed, not the full interval program.
