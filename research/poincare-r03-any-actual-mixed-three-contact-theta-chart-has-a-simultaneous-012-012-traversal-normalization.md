# Any actual mixed three-contact theta chart has a simultaneous 012/012 traversal normalization

Keep a supplied actual connected light mixed selected theta chart, with the two genuine selected meridian disks, their intersecting boundary curves \(a,b\), and the same real old two-bank collar and complementary arc systems. Orientations of the disk rims and of the local coordinate surface used to record the chart are marking choices. There is a simultaneous marking of this very chart in the **\(012/012\)** ordered old traversal pair. Therefore an exhaustive marked phase analysis in that one pair suffices for an **orientation-independent** exclusion of supplied physical charts, provided it includes all genuine old row types and relative identifications under its stated hypotheses. This does not identify separately labelled settings, equate their counts, or assert realization of any local row.

## 1. Normalize the actual three physical crossings once

Choose temporary orientations of \(a,b,\Sigma\). By the actual mixed hypothesis the three transverse intersection signs have a repeated sign and a minority sign. Choose the coordinate orientation of \(\Sigma\) so the repeated sign is positive. Name the actual minority crossing \(2\), and name the other two \(0,1\) in that order starting just after \(2\) along the oriented \(a\). The signed sequence in these actual names is \((+,+,-)\). The same three names on \(b\), going in its chosen direction, give either \(012\) or \(021\) up to starting point. If it is \(021\), reverse the coordinate orientation of \(\Sigma\) and reverse the direction of \(b\) together, leaving the direction of \(a\) unchanged. The signs at every crossing are unchanged by these two reversals. The \(a\) ordering and minority name are unchanged, and the \(b\) order is now \(012\). A reversal of coordinate orientation is not an isotopy or an alteration of the supplied manifold orientation.

In the actual narrow old-bank record, the names \(A,B\) in the local ribbon convention are the physical \(a,b\) in this coordinate orientation. Its \(A\) and \(B\) cycles are now \(012\), with signs \((+,+,-)\). In the actual wide old-bank record the same local names \(A,B\) are the physical \(b,a\), with the **opposite** coordinate surface orientation. This is the opposite boundary convention on the two old banks. Switching the two curve roles changes the ordered intersection sign, and reversing that surface orientation changes it back. Thus the same physical names \(0,1,2\) give exactly the two \(012\) cycles and \((+,+,-)\) in the wide local record as well. No independent sign change on a physical cuff, or independent relabelling of a crossing on the shared level, is used. The orientations of the remaining meridians are left as actual signed disk labels in the local atlases. The old width, root degree, cleanliness, actual boundary star and rank conditions are invariant under these marking choices.

## 2. The actual overlap uses the true reversed cuff corners

In the exact local ribbon convention for each vertex \(v\), the darts \(4v+0,4v+1\) are the two directions of its \(A\)-colour edge, and \(4v+2,4v+3\) those of its \(B\)-colour edge. The physical identity from the wide record to the narrow record exchanges colours and keeps the two oriented physical rim directions. Thus it is the actual dart map \(f(4v+j)=4v+(j+2\bmod4)\). If \(E\) is edge pairing and \(R\) the positive corner rotation, it intertwines the two \(E\)'s and takes the wide \(R\) to the inverse narrow \(R\). These identities express respectively the same two physical rim directions and the opposite orientation chosen for their local coordinate surfaces. In the [actual two-bank marked matcher](poincare-r03-a-bounded-both-clean-theta-pilot-finds-700-short-marked-phases-and-262-actual-weak-witnesses.md), this is the candidate with the identity permutation of the three **physical** vertices and no reversal of either physical rim direction. It is included by the exact \(E\) and \(R\) tests.

For the oriented boundary circuits the same side of a physical edge is read by the opposite dart in the other orientation. Thus the physical face-side map is \(g=E_{\rm narrow}f\), exactly the matcher's orientation-reversing branch. Its cycle rule is
\[
           g R_{\rm wide}E_{\rm wide}
              =(R_{\rm narrow}E_{\rm narrow})^{-1}g .
\]
In particular it carries the true eight-corner cuff to itself and sends each true two-corner cuff to its physical mate, recording any exchange of their order in the local lists. Along each reversed boundary edge the actual rung positions are read in reverse order. Hence the real endpoints, pairings, absolute contacts, and the original three peripheral markings are all carried into the \(012/012\) input, not merely their abstract word classes. The relative reference may change after re-marking. For a fixed actual endpoint match, the new marked pants reference differs from the supplied placement by its actual three integral boundary-collar phases, covered by the [exact relative cut polygon](poincare-r03-one-actual-cut-tile-gives-the-exact-relative-contact-test-for-every-phase-in-the-light-nine-ten-both-nonclean-register.md). A completeness claim must still test every applicable normalized pair and every applicable phase; it need not assert that preexisting numerical phase coordinates are the same.

Here is a direct replay of the normalized shared dart identities. It is supplementary to the actual orientation and endpoint argument.
~~~js
const E=[],R=[];
for(let i=0;i<3;i++){
  const a=4*i,b=4*((i+1)%3), P=i===2?[a,a+3,a+1,a+2]:[a,a+2,a+1,a+3];
  for(const j of [0,2]){E[a+j]=b+j+1;E[b+j+1]=a+j;}
  for(let k=0;k<4;k++)R[P[k]]=P[(k+1)%4];
}
const RI=[],f=E.map((_,i)=>4*(i>>2)+((i+2)&3)),g=f.map(i=>E[i]);
R.forEach((j,i)=>RI[j]=i);
if(!E.every((j,i)=>E[f[i]]===f[j])||!R.every((j,i)=>RI[f[i]]===f[j]))
  throw Error("actual normalized dart map");
if(!E.every((j,i)=>g[R[j]]===E[RI[g[i]]]))throw Error("actual reversed cuff successor");
const used=new Set,P=[];
for(let i=0;i<E.length;i++)if(!used.has(i)){
  const c=[];let j=i;
  do{used.add(j);c.push(j);j=R[E[j]];}while(j!==i);
  P.push(c);
}
if(P.map(q=>q.length).sort((a,b)=>a-b).join()!=="2,2,8"
 ||!P.every(q=>P.some(v=>v.length===q.length&&q.every(j=>v.includes(g[j])))))throw Error("three true cuff incidences");
return P.map(q=>P.findIndex(v=>v.includes(g[q[0]])));
~~~
